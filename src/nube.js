// Supabase para el aparato del niño. Se importa bajo demanda (perfiles.ts) solo cuando hace
// falta: al usar una tarjeta, comprobar un PIN con red o subir la cola. Nunca en la primera
// carga de `/`. El aparato tiene una sesión anónima propia (no la del adulto, que vive en otra
// llave): con ella `entrar_estudiante` une a cada niño con este aparato (varios por aparato).
import { campo, ErrorCuenta, errorDe, pedir, renovarTokens, tokensDe } from './supabase';
import { anotarIntento, cartillaActual, leerCola, mezclarNube, quitarDeCola } from './progreso';
const LLAVE = 'pc_aparato_v1';
/** Envíos que fallan por algo que no es la red: tras estos intentos salen de la cola (el avance sigue en el aparato). */
const MAX_INTENTOS = 5;
function leerSesion() {
    try {
        const s = JSON.parse(localStorage.getItem(LLAVE) ?? 'null');
        return s && typeof s.access === 'string' && typeof s.refresh === 'string' ? s : null;
    }
    catch {
        return null;
    }
}
function guardarSesion(s) {
    try {
        localStorage.setItem(LLAVE, JSON.stringify({ access: s.access, refresh: s.refresh, vence: s.vence }));
    }
    catch {
        // Sin almacenamiento: la sesión dura lo que dure la pestaña.
    }
}
let sesion = leerSesion();
/** Sesión anónima del aparato, creándola la primera vez o si la anterior ya no sirve. */
async function token() {
    if (sesion && sesion.vence - Date.now() > 60000)
        return sesion.access;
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
    if (!r.ok)
        throw new ErrorCuenta('otro', campo(r.datos, 'msg') || `HTTP ${r.status}`);
    sesion = tokensDe(r.datos);
    guardarSesion(sesion);
    return sesion.access;
}
async function rpc(funcion, args) {
    const r = await pedir(`/rest/v1/rpc/${funcion}`, { cuerpo: args, token: await token() });
    if (!r.ok)
        throw errorDe(r);
    return r.datos;
}
async function leer(tabla, consulta) {
    const r = await pedir(`/rest/v1/${tabla}?${consulta}`, { token: await token() });
    if (!r.ok)
        throw errorDe(r);
    return r.datos;
}
const esRed = (e) => e instanceof ErrorCuenta && (e.falla === 'red' || e.falla === 'sin-config');
/** Caras del grupo de un código. Muchos códigos errados en una hora: 'espera'. */
export async function listaGrupo(codigo) {
    try {
        const caras = await rpc('lista_grupo', { p_codigo: codigo });
        return { tipo: 'ok', caras: Array.isArray(caras) ? caras : [] };
    }
    catch (e) {
        if (esRed(e))
            return { tipo: 'sin-red' };
        if (e instanceof ErrorCuenta && e.codigo === 'PC429')
            return { tipo: 'espera' };
        throw e;
    }
}
/** `entrar_estudiante`: 'ok', 'errado', 'descanso', 'ayuda' o 'no-existe'; 'red' si no se pudo preguntar. */
export async function entrar(codigo, estudiante, pin) {
    try {
        const r = await rpc('entrar_estudiante', { p_codigo: codigo, p_estudiante: estudiante, p_pin: pin });
        return r === 'ok' || r === 'errado' || r === 'descanso' || r === 'ayuda' || r === 'no-existe' ? r : 'errado';
    }
    catch (e) {
        if (esRed(e))
            return 'red';
        throw e;
    }
}
/**
 * Sube la cola en orden, una misión por llamada. Cada envío sale de la cola solo cuando el
 * servidor respondió; sin red se detiene y sigue la próxima vez. Las estrellas no se duplican al
 * reintentar: cada envío lleva su identificador y `registrar_mision` (migración 004) no suma
 * dos veces el mismo; además da completar, mejorar y autoevaluarse una sola vez por misión.
 */
export async function subir() {
    const tocados = new Set();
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
        }
        catch (e) {
            if (esRed(e))
                return;
            // El niño no está unido a esta sesión (sesión nueva): espera a que vuelva a entrar con red.
            // Cuenta como intento: tras MAX_INTENTOS sale de la cola y no bloquea "Quitar de este celular".
            if ((envio.intentos ?? 0) + 1 >= MAX_INTENTOS)
                quitarDeCola(envio.id);
            else
                anotarIntento(envio.id);
        }
    }
    for (const id of tocados)
        await traer(id).catch(() => undefined);
}
/** Trae lo que la cuenta tiene en Supabase de una cartilla (por omisión, la cargada) y lo suma al progreso del aparato. */
export async function traer(estudiante, cartilla = cartillaActual()) {
    if (!cartilla)
        return;
    const filtro = `estudiante_id=eq.${encodeURIComponent(estudiante)}&cartilla_id=eq.${encodeURIComponent(cartilla)}`;
    const [misiones, estrellas] = await Promise.all([
        leer('progreso_misiones', `select=mision_id,veces,mejor_errores,autoeval&${filtro}`),
        leer('estrellas', `select=id,motivo,cantidad,mision_id,creado,otorgada_por&${filtro}`),
    ]);
    mezclarNube(estudiante, { misiones, estrellas });
}
/** Tareas vigentes del grupo de un niño de este aparato (`mis_tareas`, migración 016). */
export async function misTareas(estudiante) {
    const filas = await rpc('mis_tareas', { p_estudiante: estudiante });
    return (Array.isArray(filas) ? filas : []).map((f) => ({ id: f.id, cartilla: f.cartilla, mision: f.mision, hasta: f.hasta, hecha: Boolean(f.hecha) }));
}
/** "Quitar de este celular": suelta al niño de la sesión del aparato. Sin red no hay nada que soltar; otro error se lanza. */
export async function soltar(estudiante) {
    try {
        await rpc('soltar_estudiante', { p_estudiante: estudiante });
    }
    catch (e) {
        if (!esRed(e))
            throw e;
    }
}
