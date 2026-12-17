// Plan por grupo (esqueleto §2.2, tanda 5 del calendario): el docente pone la fecha de la clase 1 y
// de la clase 2 de cada tema de su grupo. Vive en la tabla planes_tema (migración 002): la lee el
// docente, su coordinador y el dueño; solo el docente del grupo la escribe. Cambiar fechas nunca
// toca el progreso de los niños. La última lectura queda en el aparato para verla sin red.
import { alCerrarSesion, ErrorCuenta, escribir, leer, miId } from './cuenta';
import { hoyCo } from './docente';

export type EstadoPlan = 'por-hacer' | 'en-curso' | 'hecho';

/** Cómo cerró el docente la última clase de un tema (cierre de un toque en Hoy). */
export type ComoQuedo = 'listo' | 'a-medias' | 'no-se-dio';

export interface AjustesPlan {
  /** `fecha` es la clase que se cerró: si el tema se mueve, se vuelve a preguntar. */
  cierre?: { como: ComoQuedo; fecha: string };
  [otro: string]: unknown;
}

export interface PlanTema {
  grupo_id: string;
  cartilla_id: string;
  tema_id: string;
  clase1: string | null;
  clase2: string | null;
  estado: EstadoPlan;
  ajustes?: AjustesPlan;
}

export interface ProximaClase {
  tema: string;
  clase: 1 | 2;
  fecha: string;
  /** La fecha ya pasó y el tema no se ha marcado como hecho. */
  atrasada: boolean;
}

const LLAVE = 'pc_docente_planes_v1';
const COLUMNAS = 'grupo_id,cartilla_id,tema_id,clase1,clase2,estado,ajustes';
const llave = (grupo: string, cartilla: string) => `${grupo}|${cartilla}`;

function copia(): Record<string, PlanTema[]> {
  try {
    const c = JSON.parse(localStorage.getItem(LLAVE) ?? '{}') as { uid?: string; planes?: Record<string, PlanTema[]> };
    return c.uid && c.uid === miId() ? (c.planes ?? {}) : {};
  } catch {
    return {};
  }
}
function guardarCopia(grupo: string, cartilla: string, filas: PlanTema[]) {
  const uid = miId();
  if (!uid) return;
  try {
    const planes = { ...copia(), [llave(grupo, cartilla)]: filas };
    localStorage.setItem(LLAVE, JSON.stringify({ uid, planes }));
  } catch {
    // Sin almacenamiento solo se pierde la copia sin red.
  }
}

/** El plan del grupo para una cartilla (una fila por tema planeado). */
export async function cargarPlan(grupo: string, cartilla: string): Promise<PlanTema[]> {
  try {
    const filas = await leer<PlanTema>('planes_tema', `select=${COLUMNAS}&grupo_id=eq.${encodeURIComponent(grupo)}&cartilla_id=eq.${encodeURIComponent(cartilla)}`);
    guardarCopia(grupo, cartilla, filas);
    return conPendientes(grupo, cartilla, filas);
  } catch (e) {
    const c = copia()[llave(grupo, cartilla)];
    if (e instanceof ErrorCuenta && e.falla === 'red' && c) return conPendientes(grupo, cartilla, c);
    throw e;
  }
}

/** Estado que sale de las fechas, salvo que el docente ya lo marcó como hecho. */
export function estadoPorFechas(clase1: string | null, hoy = hoyCo()): EstadoPlan {
  return clase1 && clase1 <= hoy ? 'en-curso' : 'por-hacer';
}

const mismoTema = (a: PlanTema, b: PlanTema) => a.grupo_id === b.grupo_id && a.cartilla_id === b.cartilla_id && a.tema_id === b.tema_id;

/** Guarda varios temas en un solo envío: o quedan todos o no queda ninguno. */
async function guardarPlanes(filas: PlanTema[]): Promise<PlanTema[]> {
  if (filas.some((f) => f.clase1 && f.clase2 && f.clase2 < f.clase1)) throw new ErrorCuenta('otro', 'La clase 2 va después de la clase 1');
  const actualizado = new Date().toISOString();
  // PostgREST exige las mismas columnas en todas las filas de un envío.
  const todasConAjustes = filas.some((f) => f.ajustes);
  const cuerpo = filas.map((f) => ({ ...f, ...(todasConAjustes ? { ajustes: f.ajustes ?? {} } : {}), actualizado }));
  const guardadas = await escribir<PlanTema>(
    'planes_tema',
    'POST',
    `on_conflict=grupo_id,cartilla_id,tema_id&select=${COLUMNAS}`,
    cuerpo.length === 1 ? cuerpo[0] : cuerpo,
    true,
  );
  // Lo que se acaba de guardar es más nuevo que cualquier cambio en espera de los mismos temas.
  ponerCola(leerCola().filter((p) => !filas.some((f) => mismoTema(p, f))));
  return guardadas;
}

/** Guarda las fechas (o el estado) de un tema del grupo. Crea la fila si no existe. */
export async function guardarPlan(fila: PlanTema): Promise<PlanTema> {
  const [guardada] = await guardarPlanes([fila]);
  return guardada ?? fila;
}

// ---------------------------------------------------------------- Cola sin señal

const LLAVE_COLA = 'pc_cola_planes_v1';
const REINTENTO_MS = 15000;

function leerCola(): PlanTema[] {
  const uid = miId();
  if (!uid) return [];
  try {
    const lista = (JSON.parse(localStorage.getItem(LLAVE_COLA) ?? '{}') as Record<string, PlanTema[]>)[uid];
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

/** Devuelve false si el aparato no dejó guardar (sin espacio o sin almacenamiento). */
function ponerCola(lista: PlanTema[]): boolean {
  const uid = miId();
  if (!uid) return false;
  try {
    const todo = JSON.parse(localStorage.getItem(LLAVE_COLA) ?? '{}') as Record<string, PlanTema[]>;
    if (lista.length) todo[uid] = lista;
    else delete todo[uid];
    if (Object.keys(todo).length) localStorage.setItem(LLAVE_COLA, JSON.stringify(todo));
    else localStorage.removeItem(LLAVE_COLA);
    return true;
  } catch {
    return false;
  }
}

function conPendientes(grupo: string, cartilla: string, filas: PlanTema[]): PlanTema[] {
  const mias = leerCola().filter((p) => p.grupo_id === grupo && p.cartilla_id === cartilla);
  return mias.length ? [...filas.filter((f) => !mias.some((p) => mismoTema(p, f))), ...mias] : filas;
}

let reloj: number | undefined;
let subiendo = false;

/** Guarda los temas; sin señal deja los cambios en el aparato y los sube cuando vuelva. */
export async function guardarPlanesConCola(filas: PlanTema[]): Promise<{ enNube: boolean }> {
  try {
    await guardarPlanes(filas);
    return { enNube: true };
  } catch (e) {
    if (!(e instanceof ErrorCuenta && e.falla === 'red')) throw e;
    if (!ponerCola([...leerCola().filter((p) => !filas.some((f) => mismoTema(p, f))), ...filas])) throw e;
    programar();
    return { enNube: false };
  }
}

function programar() {
  window.clearTimeout(reloj);
  if (leerCola().length) reloj = window.setTimeout(() => void subirPlanes(), REINTENTO_MS);
}

export async function subirPlanes(): Promise<void> {
  if (subiendo || !navigator.onLine) return;
  subiendo = true;
  try {
    for (const fila of leerCola()) {
      // Pudo cambiar o salir de la cola mientras subía la anterior.
      if (!leerCola().some((p) => JSON.stringify(p) === JSON.stringify(fila))) continue;
      try {
        await guardarPlan(fila);
      } catch (e) {
        // Solo un rechazo definitivo de la base (fila inválida o grupo ajeno) saca el cambio de la cola.
        if (!(e instanceof ErrorCuenta && e.falla === 'otro')) break;
        ponerCola(leerCola().filter((p) => !mismoTema(p, fila)));
      }
    }
  } finally {
    subiendo = false;
    programar();
  }
}

let vigilando = false;
export function iniciarColaPlanes() {
  if (!vigilando) {
    vigilando = true;
    window.addEventListener('online', () => void subirPlanes());
  }
  programar();
  void subirPlanes();
}

alCerrarSesion(() => window.clearTimeout(reloj));

/**
 * La próxima clase del grupo según su plan: la fecha más cercana desde hoy entre las clases de
 * los temas sin terminar. Si todas quedaron atrás, la más reciente que no se marcó como hecha.
 * Sin fechas, null.
 */
export function proximaClase(plan: PlanTema[], hoy = hoyCo()): ProximaClase | null {
  const clases = plan
    .filter((p) => p.estado !== 'hecho')
    .flatMap((p) => [
      p.clase1 ? { tema: p.tema_id, clase: 1 as const, fecha: p.clase1 } : null,
      p.clase2 ? { tema: p.tema_id, clase: 2 as const, fecha: p.clase2 } : null,
    ])
    .filter((c): c is { tema: string; clase: 1 | 2; fecha: string } => c !== null);
  const futuras = clases.filter((c) => c.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha) || a.clase - b.clase);
  if (futuras.length) return { ...futuras[0], atrasada: false };
  const pasadas = clases.sort((a, b) => b.fecha.localeCompare(a.fecha) || b.clase - a.clase);
  return pasadas.length ? { ...pasadas[0], atrasada: true } : null;
}

/** Farol de cada clase: encendido si ya se dio (fecha pasada o tema hecho), medio si es hoy. */
export function farolClase(p: PlanTema | undefined, clase: 1 | 2, hoy = hoyCo()): 'apagado' | 'medio' | 'encendido' {
  if (!p) return 'apagado';
  if (p.estado === 'hecho') return 'encendido';
  const f = clase === 1 ? p.clase1 : p.clase2;
  if (!f) return 'apagado';
  return f < hoy ? 'encendido' : f === hoy ? 'medio' : 'apagado';
}

/** "Hoy", "Mañana" o "Jueves 4 de febrero". */
export function diaDeClase(iso: string, hoy = hoyCo()): string {
  if (iso === hoy) return 'Hoy';
  const [a, m, d] = iso.split('-').map(Number);
  const fecha = new Date(a, m - 1, d);
  const [ha, hm, hd] = hoy.split('-').map(Number);
  const dias = Math.round((fecha.getTime() - new Date(ha, hm - 1, hd).getTime()) / 86400000);
  if (dias === 1) return 'Mañana';
  const t = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(fecha);
  return t.charAt(0).toUpperCase() + t.slice(1);
}
