// Datos del docente: sus grupos, los niños de cada grupo, el paquete de personajes y las acciones
// sobre los niños. Todo pasa por cuenta.ts (rpc, leer, escribir); la seguridad por filas de
// Supabase decide qué ve y qué cambia. Nunca se guarda un PIN legible: se genera aquí, se manda
// a la base (que guarda solo su huella) y se conserva en memoria hasta imprimir la tarjeta.
import { CARTILLA_PREDETERMINADA, esIdCartilla, rutaCartilla } from '../cartillas';
import { guardarCartillasGrupos, olvidarCartillasGrupos } from '../materiales/datos';
import type { DisenoPelota } from '../pelotas';
import { alCerrarSesion, ErrorCuenta, escribir, leer, miId, rpc } from './cuenta';
import type { Motivo } from './estrellas';

export interface GrupoDoc {
  id: string;
  nombre: string;
  grado: string;
  colegio_id: string;
  codigo: string;
  /** Cartilla del grupo (migración 004). */
  cartilla_id?: string;
  /** Niños del grupo (solo el conteo: Inicio y Mis grupos nunca traen apodos). */
  ninos: number;
}

export interface Nino {
  id: string;
  apodo: string;
  avatar: string;
  /** Fecha (AAAA-MM-DD) en que se recibió la autorización; null si falta. */
  autorizacion: string | null;
  /** Desde cuándo está archivado (migración 019); los archivados no salen en el grupo. */
  archivado_en?: string | null;
  /** Diseño de pelota elegido por el niño en su aparato (migración 022). */
  pelota?: DisenoPelota | null;
}

export interface Heroe {
  id: string;
  nombre: string;
  imagen: string;
  anclas?: { cara?: { x: number; y: number } };
}

/** Lo que el docente toma del paquete de la cartilla: sus personajes y su identificador. */
export interface Paquete {
  cartilla: string;
  base: string;
  heroes: Heroe[];
}

/** Dirección pública a la que lleva el QR de la tarjeta (se puede cambiar con VITE_URL_PUBLICA). */
export const URL_PUBLICA = ((import.meta.env.VITE_URL_PUBLICA as string | undefined) || 'https://cuadernodegoma.pages.dev').replace(/\/+$/, '');

export const GRADOS = ['Preescolar', '1°', '2°', '3°', '4°', '5°'].map((g) => ({ valor: g, etiqueta: g === 'Preescolar' ? g : `Grado ${g}` }));

/** La cartilla de un grupo; la predeterminada si el grupo no la trae. */
export const cartillaDeGrupo = (g: Pick<GrupoDoc, 'cartilla_id'>) => (esIdCartilla(g.cartilla_id) ? g.cartilla_id : CARTILLA_PREDETERMINADA);

const paquetes = new Map<string, Promise<Paquete>>();
/** Personajes de una cartilla (los de la tarjeta y las estrellas de un grupo). */
export function cargarPaquete(cartilla: string = CARTILLA_PREDETERMINADA): Promise<Paquete> {
  let p = paquetes.get(cartilla);
  if (!p) {
    const base = rutaCartilla(cartilla);
    // Las cartillas de 1.° a 5.° no traen cartilla.json (sin juegos cortos): usan los personajes de la predeterminada.
    const traer = (b: string) =>
      fetch(`${b}cartilla.json`).then((r) => {
        if (!r.ok) throw r.status;
        return r.json() as Promise<{ id: string; heroes: Heroe[] }>;
      });
    p = traer(base)
      .then((c) => ({ cartilla: c.id, base, heroes: c.heroes }))
      .catch(async (e) => {
        // Sin archivo, el servidor responde 404 o devuelve la página de inicio (no es JSON).
        if (!(e === 404 || e instanceof SyntaxError) || cartilla === CARTILLA_PREDETERMINADA) throw e;
        const baseP = rutaCartilla(CARTILLA_PREDETERMINADA);
        const c = await traer(baseP);
        return { cartilla, base: baseP, heroes: c.heroes };
      })
      .catch(() => {
        paquetes.delete(cartilla);
        throw new ErrorCuenta('red');
      });
    paquetes.set(cartilla, p);
  }
  return p;
}

/** Nombre de cada cartilla para el docente ("Inglés · 3° · El Cuaderno de Goma"). */
export async function titulosCartillas(ids: string[]): Promise<Record<string, string>> {
  const filas = await leer<{ id: string; titulo: string; materia: string | null; grado: string | null }>('cartillas', `select=id,titulo,materia,grado&id=in.(${ids.join(',')})`);
  return Object.fromEntries(filas.map((c) => [c.id, [c.materia, c.grado && `${c.grado}°`, c.titulo].filter(Boolean).join(' · ')]));
}

/** Hoy en Colombia, AAAA-MM-DD (misma cuenta de fechas que `hoy_co()` en la base). */
export const hoyCo = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());

// ---------------------------------------------------------------- Lecturas

// Lo último que se leyó queda en el aparato para abrir los grupos y dar estrellas sin red
// (esqueleto §2.6). Son apodos y personajes, nunca PIN. Se borra al salir.
const LLAVE_LECTURA = 'pc_docente_lectura_v1';
interface Lectura {
  /** Dueño de la copia: otra cuenta en el mismo aparato no la ve. */
  uid?: string;
  grupos?: GrupoDoc[];
  ninos?: Record<string, Nino[]>;
}
const leerLectura = (): Lectura => {
  try {
    const l = JSON.parse(localStorage.getItem(LLAVE_LECTURA) ?? '{}') as Lectura;
    return l.uid && l.uid === miId() ? l : {};
  } catch {
    return {};
  }
};
function guardarLectura(cambio: (l: Lectura) => void) {
  const uid = miId();
  if (!uid) return; // Sin sesión (salió o venció mientras la lectura estaba en vuelo): no se guarda nada.
  try {
    const l = leerLectura();
    l.uid = uid;
    cambio(l);
    localStorage.setItem(LLAVE_LECTURA, JSON.stringify(l));
  } catch {
    // Sin almacenamiento solo se pierde la lectura sin red.
  }
}
export function olvidarLecturas() {
  try {
    localStorage.removeItem(LLAVE_LECTURA);
  } catch {
    // Nada que borrar.
  }
}
alCerrarSesion(() => {
  olvidarLecturas();
  olvidarCartillasGrupos();
  pines.clear();
  // Observaciones del informe de periodo (texto sobre niños): no quedan en un computador compartido.
  try {
    localStorage.removeItem('cuaderno.observaciones');
  } catch {
    // Nada que borrar.
  }
});

/** Si la lectura falló por falta de red y hay una copia, la devuelve; si no, vuelve a lanzar el error. */
function conCopia<T>(e: unknown, copia: T | undefined): T {
  if (e instanceof ErrorCuenta && e.falla === 'red' && copia) return copia;
  throw e;
}

/** Los grupos del docente con su código y el número de niños. Sin grupos devuelve una lista vacía. */
export async function cargarGrupos(): Promise<GrupoDoc[]> {
  try {
    const grupos = await leerGrupos();
    guardarLectura((l) => (l.grupos = grupos));
    guardarCartillasGrupos(grupos.map(cartillaDeGrupo));
    return grupos;
  } catch (e) {
    const copia = conCopia(e, leerLectura().grupos);
    guardarCartillasGrupos(copia.map(cartillaDeGrupo));
    return copia;
  }
}

async function leerGrupos(): Promise<GrupoDoc[]> {
  const codigos = await rpc<{ grupo_id: string; codigo: string }[]>('mis_codigos', {});
  if (codigos.length === 0) return [];
  const ids = codigos.map((c) => c.grupo_id).join(',');
  const [grupos, filas] = await Promise.all([
    leer<Omit<GrupoDoc, 'codigo' | 'ninos'>>('grupos', `select=id,nombre,grado,colegio_id,cartilla_id&id=in.(${ids})&order=nombre.asc`),
    leerSinArchivo<{ grupo_id: string; archivado_en?: string | null }>('estudiantes', `select=grupo_id,archivado_en&grupo_id=in.(${ids})`, `select=grupo_id&grupo_id=in.(${ids})`),
  ]);
  return grupos.map((g) => ({ ...g, codigo: codigos.find((c) => c.grupo_id === g.id)?.codigo ?? '', ninos: filas.filter((f) => f.grupo_id === g.id && !f.archivado_en).length }));
}

/**
 * Lee con la columna archivado_en (migración 019). Si la base todavía no la tiene, lee sin ella:
 * así nada se rompe entre que se publica la app y se corre la migración.
 */
async function leerSinArchivo<T>(tabla: string, consulta: string, sinColumna: string): Promise<T[]> {
  try {
    return await leer<T>(tabla, consulta);
  } catch (e) {
    if (e instanceof ErrorCuenta && (e.falla === 'red' || e.falla === 'credenciales')) throw e;
    return leer<T>(tabla, sinColumna);
  }
}

/** Grupos del docente que están en el archivo (sin código: ya no dejan entrar). */
export async function gruposArchivados(): Promise<{ id: string; nombre: string; grado: string; archivado_en: string }[]> {
  try {
    return await leer('grupos', 'select=id,nombre,grado,archivado_en&archivado_en=not.is.null&order=nombre.asc');
  } catch {
    return [];
  }
}

/** Archiva un grupo (o lo saca del archivo): nada se borra y su avance sigue en los tableros. */
export async function archivarGrupo(id: string, archivar = true) {
  await rpc('archivar_grupo', { p_grupo: id, p_archivar: archivar });
}

const alfabetico = (a: Nino, b: Nino) => a.apodo.localeCompare(b.apodo, 'es', { sensitivity: 'base' });

export async function cargarNinos(grupo: string): Promise<Nino[]> {
  try {
    const g = encodeURIComponent(grupo);
    let filas: Nino[];
    try {
      filas = await leer<Nino>('estudiantes', `select=id,apodo,avatar,autorizacion,archivado_en,pelota&grupo_id=eq.${g}`);
    } catch (e) {
      if (e instanceof ErrorCuenta && (e.falla === 'red' || e.falla === 'credenciales')) throw e;
      filas = await leerSinArchivo<Nino>(
        'estudiantes',
        `select=id,apodo,avatar,autorizacion,archivado_en&grupo_id=eq.${g}`,
        `select=id,apodo,avatar,autorizacion&grupo_id=eq.${g}`,
      );
    }
    const ninos = filas.sort(alfabetico);
    guardarLectura((l) => ((l.ninos ??= {})[grupo] = ninos));
    return ninos;
  } catch (e) {
    return conCopia(e, leerLectura().ninos?.[grupo]);
  }
}

/** Niños del grupo que ya recibieron una estela hoy del docente (para el punto suave). */
export async function reconocidosHoy(ids: string[]): Promise<Set<string>> {
  if (ids.length === 0) return new Set();
  const filas = await leer<{ estudiante_id: string }>(
    'estrellas',
    `select=estudiante_id&creado=eq.${hoyCo()}&motivo=in.(participar,colaborar,buen_companero,superacion)&estudiante_id=in.(${ids.join(',')})`,
  );
  return new Set(filas.map((f) => f.estudiante_id));
}

export interface EstelasNinoHoy {
  total: number;
  porMotivo: Partial<Record<Motivo, number>>;
}

/** Cuenta las estelas del docente recibidas hoy por cada niño del grupo. */
export async function contarEstelasHoy(ids: string[]): Promise<Record<string, EstelasNinoHoy>> {
  if (ids.length === 0) return {};
  try {
    const filas = await leer<{ estudiante_id: string; motivo?: string; cantidad?: number }>(
      'estrellas',
      `select=estudiante_id,motivo,cantidad&creado=eq.${hoyCo()}&motivo=in.(participar,colaborar,buen_companero,superacion)&estudiante_id=in.(${ids.join(',')})`,
    );
    const mapa: Record<string, EstelasNinoHoy> = {};
    for (const f of filas) {
      if (!f.estudiante_id) continue;
      const entry = (mapa[f.estudiante_id] ??= { total: 0, porMotivo: {} });
      const cant = typeof f.cantidad === 'number' && f.cantidad > 0 ? f.cantidad : 1;
      entry.total += cant;
      if (f.motivo === 'participar' || f.motivo === 'colaborar' || f.motivo === 'buen_companero' || f.motivo === 'superacion') {
        entry.porMotivo[f.motivo] = (entry.porMotivo[f.motivo] ?? 0) + cant;
      }
    }
    return mapa;
  } catch {
    return {};
  }
}

export async function nombreColegio(id: string | null): Promise<string | null> {
  return (await identidadColegio(id))?.nombre ?? null;
}

/** Nombre, escudo (PNG en data URL) y colores del colegio, para el encabezado de sus impresos. */
export interface IdentidadColegio {
  nombre: string;
  escudo: string | null;
  color_1: string | null;
  color_2: string | null;
}
const identidades = new Map<string, Promise<IdentidadColegio | null>>();
export function identidadColegio(id: string | null, fresca = false): Promise<IdentidadColegio | null> {
  if (!id) return Promise.resolve(null);
  let p = fresca ? undefined : identidades.get(id);
  if (!p) {
    p = leer<IdentidadColegio>('colegios', `select=nombre,escudo,color_1,color_2&id=eq.${encodeURIComponent(id)}`).then((f) => f[0] ?? null);
    p.catch(() => identidades.delete(id));
    identidades.set(id, p);
  }
  return p;
}
/** Guarda escudo y colores (dueño, o coordinador de ese colegio: lo decide `identidad_colegio`). */
export async function guardarIdentidad(id: string, d: { escudo: string | null; color_1: string; color_2: string }) {
  await rpc('identidad_colegio', { p_colegio: id, p_escudo: d.escudo, p_color_1: d.color_1.toLowerCase(), p_color_2: d.color_2.toLowerCase() });
  identidades.delete(id);
}

// ---------------------------------------------------------------- Cambios

/** Crea el grupo del docente. La base lo permite solo a un docente, para sí mismo (`crear_grupo`). */
export const crearMiGrupo = (nombre: string, grado: string) => rpc<{ id: string }>('crear_grupo', { p_nombre: nombre.trim(), p_grado: grado });

/** PIN de tres imágenes (cifras 0 a 9) con el generador seguro del navegador. */
export function pinNuevo(): string {
  const b = crypto.getRandomValues(new Uint8Array(3));
  return [...b].map((x) => String(x % 10)).join('');
}

/** PIN de cada niño desde que se generó, solo en memoria: se pierde al recargar y nunca se pinta en pantalla. */
const pines = new Map<string, string>();
export const pinDe = (id: string) => pines.get(id);

/** Apodos de una lista pegada: uno por línea, o separados por coma o punto y coma; sin numeración ni repetidos. */
export function apodosDe(texto: string): string[] {
  const vistos = new Set<string>();
  return texto
    .split(/[\n;,]+/)
    .map((t) => t.replace(/^\s*(?:\d+\s*[.)\-:]|[-*•])\s*/, '').replace(/\s+/g, ' ').trim())
    .filter((t) => {
      const k = t.toLocaleLowerCase('es');
      if (!t || vistos.has(k)) return false;
      vistos.add(k);
      return true;
    });
}

export interface ResultadoAgregar {
  creados: string[];
  fallas: { apodo: string; motivo: string }[];
}

/**
 * Agrega niños de uno en uno. Con `avatar` vacío el personaje alterna entre los del paquete,
 * siguiendo desde cuántos niños ya tiene el grupo (esqueleto §9, pregunta 1).
 */
export async function agregarNinos(grupo: string, apodos: string[], avatar: string, heroes: Heroe[], yaHay: number): Promise<ResultadoAgregar> {
  const r: ResultadoAgregar = { creados: [], fallas: [] };
  for (const [i, apodo] of apodos.entries()) {
    const personaje = avatar || heroes[(yaHay + i) % heroes.length]?.id;
    const pin = pinNuevo();
    try {
      const id = await rpc<string>('crear_estudiante', { p_grupo: grupo, p_apodo: apodo, p_pin: pin, p_avatar: personaje });
      pines.set(id, pin);
      r.creados.push(apodo);
    } catch (e) {
      if (e instanceof ErrorCuenta && (e.falla === 'red' || e.falla === 'credenciales')) throw e;
      const duplicado = e instanceof ErrorCuenta && (e.codigo === '23505' || /duplicate|unique/i.test(e.message));
      r.fallas.push({ apodo, motivo: duplicado ? 'ya está en el grupo' : e instanceof ErrorCuenta && e.message !== 'otro' ? e.message : 'no se pudo agregar' });
    }
  }
  return r;
}

export async function ponerAutorizacion(id: string, fecha: string | null) {
  await escribir('estudiantes', 'PATCH', `id=eq.${encodeURIComponent(id)}&select=id`, { autorizacion: fecha });
}

export async function ponerPersonaje(id: string, avatar: string) {
  await escribir('estudiantes', 'PATCH', `id=eq.${encodeURIComponent(id)}&select=id`, { avatar });
}

/** Genera un PIN nuevo, lo manda a la base y lo deja en memoria para la tarjeta impresa. */
export async function cambiarPin(id: string): Promise<void> {
  const pin = pinNuevo();
  await rpc('cambiar_pin', { p_estudiante: id, p_pin: pin });
  pines.set(id, pin);
}

/**
 * Código único de cada niño (SNJ-7K4P, migraciones 030 y 032), por `tarjetas_estudiantes`: lo ve el
 * docente del grupo o el coordinador. Se guarda en memoria como los PIN y se vuelve a pedir al abrir las tarjetas.
 */
const codigos = new Map<string, string>();
export const codigoDe = (id: string) => codigos.get(id);

export async function traerCodigos(grupo: string): Promise<void> {
  const filas = await rpc<{ estudiante_id: string; codigo_acceso: string | null }[]>('tarjetas_estudiantes', { p_grupo: grupo });
  for (const f of Array.isArray(filas) ? filas : []) {
    if (f.codigo_acceso) codigos.set(f.estudiante_id, f.codigo_acceso);
    else codigos.delete(f.estudiante_id);
  }
}

/** Da código a los niños del grupo que aún no lo tienen (`asignar_codigos_grupo`, migración 032); devuelve cuántos. */
export async function darCodigos(grupo: string): Promise<number> {
  const n = await rpc<number>('asignar_codigos_grupo', { p_grupo: grupo });
  await traerCodigos(grupo);
  return Number(n) || 0;
}

/** Renueva la tarjeta: código y PIN nuevos (distintos de los anteriores); cierra las sesiones del niño en otros celulares. */
export async function renovarTarjeta(id: string): Promise<void> {
  const pin = pinNuevo();
  const codigo = await rpc<string>('renovar_tarjeta_estudiante', { p_estudiante: id, p_nuevo_pin: pin });
  pines.set(id, pin);
  codigos.set(id, codigo);
}

/** Archiva al niño (o lo devuelve al grupo): sale del grupo y su avance queda para los informes. */
export async function archivarNino(id: string, archivar = true) {
  await rpc('archivar_estudiante', { p_estudiante: id, p_archivar: archivar });
  if (archivar) pines.delete(id);
}
