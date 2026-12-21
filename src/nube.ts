// Supabase para el aparato del niño. Se importa bajo demanda (perfiles.ts) solo cuando hace
// falta: al usar una tarjeta, comprobar un PIN con red o subir la cola. Nunca en la primera
// carga de `/`. El aparato tiene una sesión anónima propia (no la del adulto, que vive en otra
// llave): con ella `entrar_estudiante` une a cada niño con este aparato (varios por aparato).
import { campo, ErrorCuenta, errorDe, pedir, renovarTokens, tokensDe, type Tokens } from './supabase';
import { anotarIntento, cartillaActual, leerCola, leerPelotasPendientes, mezclarNube, quitarDeCola, quitarPelotaPendiente, type AvanceNube } from './progreso';
import { esDisenoPelota } from './pelotas';
import type { Busqueda, Cara, Entrada, TareaNino } from './perfiles';
import { esFaltaMigracion, type DatosMiDiaFamilia, type MensajeBuzon } from './horarioEscolar';

const LLAVE = 'pc_aparato_v1';
/** Envíos que fallan por algo que no es la red: tras estos intentos salen de la cola (el avance sigue en el aparato). */
const MAX_INTENTOS = 5;

function leerSesion(): Tokens | null {
  try {
    const s = JSON.parse(localStorage.getItem(LLAVE) ?? 'null') as Tokens | null;
    return s && typeof s.access === 'string' && typeof s.refresh === 'string' ? s : null;
  } catch {
    return null;
  }
}

function guardarSesion(s: Tokens) {
  try {
    localStorage.setItem(LLAVE, JSON.stringify({ access: s.access, refresh: s.refresh, vence: s.vence }));
  } catch {
    // Sin almacenamiento: la sesión dura lo que dure la pestaña.
  }
}

let sesion = leerSesion();

/** Sesión anónima del aparato, creándola la primera vez o si la anterior ya no sirve. */
async function token(): Promise<string> {
  if (sesion && sesion.vence - Date.now() > 60_000) return sesion.access;
  if (sesion) {
    const r = await renovarTokens(sesion.refresh);
    if (r) {
      sesion = r.tokens;
      guardarSesion(sesion);
      return sesion.access;
    }
  }
  // Sesión nueva (la anterior no existe o Auth la rechazó): los niños tendrán que volver a entrar con su PIN y red para que lo jugado suba.
  const r = await pedir('/auth/v1/signup', { cuerpo: { data: {} } });
  if (!r.ok) throw new ErrorCuenta('otro', campo(r.datos, 'msg') || `HTTP ${r.status}`);
  sesion = tokensDe(r.datos);
  guardarSesion(sesion);
  return sesion.access;
}

async function rpc<T>(funcion: string, args: Record<string, unknown>): Promise<T> {
  const r = await pedir(`/rest/v1/rpc/${funcion}`, { cuerpo: args, token: await token() });
  if (!r.ok) throw errorDe(r);
  return r.datos as T;
}

async function leer<T>(tabla: string, consulta: string): Promise<T[]> {
  const r = await pedir(`/rest/v1/${tabla}?${consulta}`, { token: await token() });
  if (!r.ok) throw errorDe(r);
  return r.datos as T[];
}

const esRed = (e: unknown) => e instanceof ErrorCuenta && (e.falla === 'red' || e.falla === 'sin-config');

/** Caras del grupo de un código. Muchos códigos errados en una hora: 'espera'. */
export async function listaGrupo(codigo: string): Promise<Busqueda> {
  try {
    const caras = await rpc<Cara[]>('lista_grupo', { p_codigo: codigo });
    return { tipo: 'ok', caras: Array.isArray(caras) ? caras : [] };
  } catch (e) {
    if (esRed(e)) return { tipo: 'sin-red' };
    if (e instanceof ErrorCuenta && e.codigo === 'PC429') return { tipo: 'espera' };
    throw e;
  }
}

/** `entrar_estudiante`: 'ok', 'errado', 'descanso', 'ayuda' o 'no-existe'; 'red' si no se pudo preguntar. */
export async function entrar(codigo: string, estudiante: string, pin: string): Promise<Exclude<Entrada, 'sin-red'> | 'red'> {
  try {
    const r = await rpc<string>('entrar_estudiante', { p_codigo: codigo, p_estudiante: estudiante, p_pin: pin });
    return r === 'ok' || r === 'errado' || r === 'descanso' || r === 'ayuda' || r === 'no-existe' ? r : 'errado';
  } catch (e) {
    if (esRed(e)) return 'red';
    throw e;
  }
}

/** Lo que responde `entrar_por_codigo` (migración 030): solo con 'ok' trae al niño. */
export interface RespuestaCodigo {
  estado: 'ok' | 'errado' | 'descanso' | 'ayuda';
  estudiante_id?: string;
  apodo?: string;
  avatar?: string;
  grupo?: string;
  cartilla?: string;
  materias?: string[];
}

/** `entrar_por_codigo`: código único del niño (SNJ-7K4P) + PIN de tres imágenes; 'red' si no se pudo preguntar. */
export async function entrarPorCodigo(codigo: string, pin: string): Promise<RespuestaCodigo | 'red'> {
  try {
    const r = await rpc<RespuestaCodigo>('entrar_por_codigo', { p_codigo: codigo, p_pin: pin });
    return r && (r.estado === 'ok' || r.estado === 'descanso' || r.estado === 'ayuda') ? r : { estado: 'errado' };
  } catch (e) {
    if (esRed(e)) return 'red';
    throw e;
  }
}

/**
 * Sube la cola en orden, una misión por llamada. Cada envío sale de la cola solo cuando el
 * servidor respondió; sin red se detiene y sigue la próxima vez. Las estrellas no se duplican al
 * reintentar: cada envío lleva su identificador y `registrar_mision` (migración 004) no suma
 * dos veces el mismo; además da completar, mejorar y autoevaluarse una sola vez por misión.
 */
export async function subir(): Promise<void> {
  const tocados = new Set<string>();
  for (const envio of leerCola()) {
    try {
      await rpc('registrar_mision', {
        p_estudiante: envio.estudiante,
        p_cartilla: envio.cartilla,
        p_mision: envio.mision,
        p_errores: envio.errores,
        p_autoeval: envio.autoeval ?? null,
        p_envio: envio.id,
      });
      quitarDeCola(envio.id);
      tocados.add(envio.estudiante);
    } catch (e) {
      if (esRed(e)) return;
      // El niño no está unido a esta sesión (sesión nueva): espera a que vuelva a entrar con red.
      // Cuenta como intento: tras MAX_INTENTOS sale de la cola y no bloquea "Quitar de este celular".
      if ((envio.intentos ?? 0) + 1 >= MAX_INTENTOS) quitarDeCola(envio.id);
      else anotarIntento(envio.id);
    }
  }
  await subirPelotas();
  for (const id of tocados) await traer(id).catch(() => undefined);
}

/** Sube los diseños de pelota elegidos por niños con tarjeta (migración 022). Sin la 022 se calla sin errores. */
export async function subirPelotas(): Promise<void> {
  const pendientes = leerPelotasPendientes();
  for (const [estudiante, pelota] of Object.entries(pendientes)) {
    try {
      await rpc('guardar_pelota', { p_estudiante: estudiante, p_pelota: pelota });
      quitarPelotaPendiente(estudiante);
    } catch (e) {
      if (esRed(e) || esFaltaMigracion(e)) return;
      quitarPelotaPendiente(estudiante);
    }
  }
}

/** Trae lo que la cuenta tiene en Supabase de una cartilla (por omisión, la cargada) y lo suma al progreso del aparato. */
export async function traer(estudiante: string, cartilla = cartillaActual()): Promise<void> {
  if (!cartilla) return;
  const filtro = `estudiante_id=eq.${encodeURIComponent(estudiante)}&cartilla_id=eq.${encodeURIComponent(cartilla)}`;
  const [misiones, estrellas, filaEst] = await Promise.all([
    leer<AvanceNube['misiones'][number]>('progreso_misiones', `select=mision_id,veces,mejor_errores,autoeval&${filtro}`),
    leer<AvanceNube['estrellas'][number]>('estrellas', `select=id,motivo,cantidad,mision_id,creado,otorgada_por&${filtro}`),
    leer<{ pelota?: string | null }>('estudiantes', `select=pelota&id=eq.${encodeURIComponent(estudiante)}`).catch(() => []),
  ]);
  const pelota = filaEst[0]?.pelota;
  mezclarNube(estudiante, { misiones, estrellas, ...(esDisenoPelota(pelota) ? { pelota } : {}) });
}

/** Tareas vigentes del grupo de un niño de este aparato (`mis_tareas`, migración 016). */
export async function misTareas(estudiante: string): Promise<TareaNino[]> {
  const filas = await rpc<{ id: string; cartilla: string; mision: string; hasta: string | null; hecha: boolean }[]>('mis_tareas', { p_estudiante: estudiante });
  return (Array.isArray(filas) ? filas : []).map((f) => ({ id: f.id, cartilla: f.cartilla, mision: f.mision, hasta: f.hasta, hecha: Boolean(f.hecha) }));
}

/** "Quitar de este celular": suelta al niño de la sesión del aparato. Sin red no hay nada que soltar; otro error se lanza. */
export async function soltar(estudiante: string): Promise<void> {
  try {
    await rpc('soltar_estudiante', { p_estudiante: estudiante });
  } catch (e) {
    if (!esRed(e)) throw e;
  }
}

/** Datos de "Mi día" y "Buzón" del niño (`mi_dia_familia`, migración 021). Devuelve `null` si aún no está aplicada. */
export async function miDiaFamilia(estudiante: string, fecha?: string): Promise<DatosMiDiaFamilia | null> {
  try {
    const args: Record<string, unknown> = { p_estudiante: estudiante };
    if (fecha) args.p_fecha = fecha;
    return await rpc<DatosMiDiaFamilia>('mi_dia_familia', args);
  } catch (e) {
    if (esFaltaMigracion(e)) return null;
    throw e;
  }
}

/** Confirma lectura de una novedad del muro para este niño (`marcar_novedad_leida`, migración 021). */
export async function marcarNovedadLeida(novedad: string, estudiante: string): Promise<void> {
  await rpc<void>('marcar_novedad_leida', { p_novedad: novedad, p_estudiante: estudiante });
}

/** Envía un mensaje privado al docente del grupo (`enviar_mensaje_buzon`, migración 021). */
export async function enviarMensajeBuzon(estudiante: string, mensaje: string): Promise<MensajeBuzon> {
  return await rpc<MensajeBuzon>('enviar_mensaje_buzon', { p_estudiante: estudiante, p_mensaje: mensaje });
}
