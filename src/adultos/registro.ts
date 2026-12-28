// Registro docente en la nube (migración 024): asistencia por día, bitácora privada por niño
// y notas del periodo para Web Colegios.
// Usa únicamente `leer` y `rpc` de cuenta.ts y las tablas/funciones de la migración 024.
// Incluye respaldo local y cola de subida automática cuando no hay señal, más degradación
// amable en una sola línea si la migración 024 todavía no está aplicada en Supabase.
import { useSyncExternalStore } from 'react';
import { alCerrarSesion, ErrorCuenta, leer, miId, rpc } from './cuenta';
import { cartillaDeGrupo, hoyCo, type GrupoDoc, type Nino } from './docente';

// ---------------------------------------------------------------- Tipos

export type EstadoAsistencia = 'presente' | 'ausente' | 'excusa';

export interface MarcaAsistencia {
  estudiante: string;
  estado: EstadoAsistencia;
}

export interface FilaAsistencia {
  estudiante_id: string;
  fecha: string;
  estado: EstadoAsistencia;
}

export interface ResultadoAsistencia {
  activoEnNube: boolean;
  filas: FilaAsistencia[];
}

export const ETIQUETAS_BITACORA = [
  'Colabora',
  'Mejoró',
  'Necesita apoyo',
  'Situación en casa',
] as const;

export type EtiquetaBitacora = (typeof ETIQUETAS_BITACORA)[number];

export interface NotaBitacora {
  estudiante_id: string;
  etiqueta: string | null;
  texto: string;
  creado_en: string;
  /** true mientras espera señal para subir a la nube. */
  pendiente?: boolean;
}

export interface ResultadoBitacora {
  activoEnNube: boolean;
  notas: NotaBitacora[];
}

export interface FilaNotaPeriodo {
  estudiante_id: string;
  periodo: number;
  materia: string;
  valor: number;
  observacion: string | null;
  publicada: boolean;
  actualizado_en: string;
}

export interface NotaEntrada {
  estudiante: string;
  valor: number;
  observacion: string;
}

export interface ResultadoNotasPeriodo {
  activoEnNube: boolean;
  notas: FilaNotaPeriodo[];
}

export interface SugerenciaNota {
  nota: number;
  misiones: number;
  calcomanias: number;
}

export interface RangoPeriodo {
  desde: string;
  hasta: string;
}

// ---------------------------------------------------------------- Periodos y materias compartidos

const LLAVE_PERIODOS = 'cuaderno.periodos';

export function periodosPorDefecto(ano: number): Record<string, RangoPeriodo> {
  return {
    '1': { desde: `${ano}-02-01`, hasta: `${ano}-04-15` },
    '2': { desde: `${ano}-04-16`, hasta: `${ano}-06-20` },
    '3': { desde: `${ano}-07-06`, hasta: `${ano}-09-15` },
    '4': { desde: `${ano}-09-16`, hasta: `${ano}-11-30` },
  };
}

export function leerPeriodos(ano = Number(hoyCo().slice(0, 4))): Record<string, RangoPeriodo> {
  const base = periodosPorDefecto(ano);
  try {
    const raw = JSON.parse(localStorage.getItem(LLAVE_PERIODOS) ?? '{}') as Record<string, RangoPeriodo>;
    return { ...base, ...raw };
  } catch {
    return base;
  }
}

export function periodoActual(periodos: Record<string, RangoPeriodo>, hoy = hoyCo()): number {
  const encontrado = Object.entries(periodos).find(([, p]) => p.desde <= hoy && hoy <= p.hasta)?.[0];
  const n = Number(encontrado ?? '1');
  return n >= 1 && n <= 4 ? n : 1;
}

export const MATERIAS_SUGERIDAS = [
  'Inglés',
  'Matemáticas',
  'Español',
  'Ciencias naturales',
  'Ciencias sociales',
  'Educación artística',
  'Tecnología e informática',
  'Ética y valores',
  'Educación física',
] as const;

export function materiaPorCartilla(cartillaId: string): string {
  const c = cartillaId.toLowerCase();
  if (c.startsWith('matematicas')) return 'Matemáticas';
  if (c.startsWith('espanol') || c.startsWith('lenguaje')) return 'Español';
  if (c.startsWith('ciencias')) return 'Ciencias naturales';
  if (c.startsWith('sociales')) return 'Ciencias sociales';
  return 'Inglés';
}

// ---------------------------------------------------------------- Detección de migración 024

export const faltaMigracion024 = (e: unknown): boolean =>
  e instanceof ErrorCuenta &&
  (e.status === 404 ||
    e.codigo === 'PGRST205' ||
    e.codigo === 'PGRST202' ||
    e.codigo === '42P01' ||
    e.codigo === '42883');

const esFallaRed = (e: unknown): boolean =>
  (e instanceof ErrorCuenta && e.falla === 'red') || (typeof navigator !== 'undefined' && !navigator.onLine);

// ---------------------------------------------------------------- Almacenamiento local y cola sin señal

const LLAVE_COLA_ASIST = 'pc_cola_asistencia_v1';
const LLAVE_COLA_BITAC = 'pc_cola_bitacora_v1';
const LLAVE_COLA_NOTAS = 'pc_cola_notas_v1';
const LLAVE_CACHE_ASIST = 'pc_cache_asistencia_v1';
const LLAVE_CACHE_BITAC = 'pc_cache_bitacora_v1';
const LLAVE_CACHE_NOTAS = 'pc_cache_notas_v1';
const LLAVE_CACHE_ANO = 'pc_cache_notas_ano_v1';
const REINTENTO_MS = 15000;

interface PendienteAsistencia {
  id: string;
  grupoId: string;
  fecha: string;
  marcas: MarcaAsistencia[];
  creado: number;
}

interface PendienteBitacora {
  id: string;
  estudianteId: string;
  etiqueta: string | null;
  texto: string;
  creado_en: string;
}

interface PendienteNotas {
  id: string;
  grupoId: string;
  periodo: number;
  materia: string;
  notas: NotaEntrada[];
  creado: number;
}

export interface EstadoColaRegistro {
  asistenciaPorSubir: number;
  bitacoraPorSubir: number;
  notasPorSubir: number;
  totalPorSubir: number;
  falta024: boolean;
}

function leerPorUid<T>(llave: string, uid: string | undefined): T[] {
  if (!uid) return [];
  try {
    const todo = JSON.parse(localStorage.getItem(llave) ?? '{}') as Record<string, T[]>;
    const lista = todo[uid];
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

function guardarPorUid<T>(llave: string, uid: string | undefined, lista: T[]) {
  if (!uid) return;
  try {
    const todo = JSON.parse(localStorage.getItem(llave) ?? '{}') as Record<string, T[]>;
    if (lista.length) todo[uid] = lista;
    else delete todo[uid];
    if (Object.keys(todo).length) localStorage.setItem(llave, JSON.stringify(todo));
    else localStorage.removeItem(llave);
  } catch {
    // Sin almacenamiento: las pendientes quedan en memoria durante la visita.
  }
}

function leerCacheMapa<T>(llave: string): Record<string, T> {
  const uid = miId();
  if (!uid) return {};
  try {
    const raw = JSON.parse(localStorage.getItem(llave) ?? '{}') as { uid?: string; datos?: Record<string, T> };
    return raw.uid === uid && raw.datos ? raw.datos : {};
  } catch {
    return {};
  }
}

function guardarCacheMapa<T>(llave: string, clave: string, valor: T) {
  const uid = miId();
  if (!uid) return;
  try {
    const actual = leerCacheMapa<T>(llave);
    localStorage.setItem(llave, JSON.stringify({ uid, datos: { ...actual, [clave]: valor } }));
  } catch {
    // Sin almacenamiento no detiene la clase.
  }
}

// Estado observable de colas del registro (asistencia, bitácora y notas).
let uidActual: string | undefined;
let colaAsist: PendienteAsistencia[] = [];
let colaBitac: PendienteBitacora[] = [];
let colaNotas: PendienteNotas[] = [];
let falta024Global = false;
let estadoSnapshot: EstadoColaRegistro = {
  asistenciaPorSubir: 0,
  bitacoraPorSubir: 0,
  notasPorSubir: 0,
  totalPorSubir: 0,
  falta024: false,
};
const oyentes = new Set<() => void>();

function emitir() {
  estadoSnapshot = {
    asistenciaPorSubir: colaAsist.length,
    bitacoraPorSubir: colaBitac.length,
    notasPorSubir: colaNotas.length,
    totalPorSubir: colaAsist.length + colaBitac.length + colaNotas.length,
    falta024: falta024Global,
  };
  oyentes.forEach((fn) => fn());
}

function sincronizarUid() {
  const uid = miId();
  if (uid === uidActual) return;
  uidActual = uid;
  colaAsist = leerPorUid<PendienteAsistencia>(LLAVE_COLA_ASIST, uid);
  colaBitac = leerPorUid<PendienteBitacora>(LLAVE_COLA_BITAC, uid);
  colaNotas = leerPorUid<PendienteNotas>(LLAVE_COLA_NOTAS, uid);
  emitir();
}

export function useColaRegistro(): EstadoColaRegistro {
  return useSyncExternalStore(
    (o) => {
      oyentes.add(o);
      return () => oyentes.delete(o);
    },
    () => estadoSnapshot,
  );
}

let subiendo = false;
let reloj: number | undefined;

function programarReintento() {
  window.clearTimeout(reloj);
  if (falta024Global) return;
  if (!colaAsist.length && !colaBitac.length && !colaNotas.length) return;
  reloj = window.setTimeout(() => void subirRegistro(), REINTENTO_MS);
}

export async function subirRegistro(): Promise<void> {
  sincronizarUid();
  if (subiendo || !uidActual || falta024Global) return;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return;
  subiendo = true;
  const uid = uidActual;
  try {
    // 1. Asistencia pendiente
    while (colaAsist.length > 0 && uid === miId()) {
      const item = colaAsist[0];
      try {
        await rpc<number>('guardar_asistencia', {
          p_grupo: item.grupoId,
          p_fecha: item.fecha,
          p_marcas: item.marcas,
        });
        if (uid !== uidActual) break;
        colaAsist = colaAsist.filter((x) => x !== item);
        guardarPorUid(LLAVE_COLA_ASIST, uid, colaAsist);
        emitir();
      } catch (e) {
        if (faltaMigracion024(e)) {
          falta024Global = true;
          emitir();
        }
        break;
      }
    }

    // 2. Bitácora pendiente
    while (colaBitac.length > 0 && uid === miId() && !falta024Global) {
      const item = colaBitac[0];
      try {
        await rpc<string>('anotar_bitacora', {
          p_estudiante: item.estudianteId,
          p_texto: item.texto,
          p_etiqueta: item.etiqueta,
        });
        if (uid !== uidActual) break;
        colaBitac = colaBitac.filter((x) => x !== item);
        guardarPorUid(LLAVE_COLA_BITAC, uid, colaBitac);
        emitir();
      } catch (e) {
        if (faltaMigracion024(e)) {
          falta024Global = true;
          emitir();
        }
        break;
      }
    }

    // 3. Notas pendientes
    while (colaNotas.length > 0 && uid === miId() && !falta024Global) {
      const item = colaNotas[0];
      try {
        await rpc<number>('guardar_notas', {
          p_grupo: item.grupoId,
          p_periodo: item.periodo,
          p_materia: item.materia,
          p_notas: item.notas,
        });
        if (uid !== uidActual) break;
        colaNotas = colaNotas.filter((x) => x !== item);
        guardarPorUid(LLAVE_COLA_NOTAS, uid, colaNotas);
        emitir();
      } catch (e) {
        if (faltaMigracion024(e)) {
          falta024Global = true;
          emitir();
        }
        break;
      }
    }
  } finally {
    subiendo = false;
    programarReintento();
  }
}

let vigilando = false;
export function iniciarColaRegistro() {
  if (!vigilando) {
    vigilando = true;
    window.addEventListener('online', () => {
      falta024Global = false;
      void subirRegistro();
    });
  }
  uidActual = undefined;
  falta024Global = false;
  sincronizarUid();
  programarReintento();
  void subirRegistro();
}

alCerrarSesion(() => {
  window.clearTimeout(reloj);
  uidActual = undefined;
  colaAsist = [];
  colaBitac = [];
  colaNotas = [];
  falta024Global = false;
  emitir();
  // Borra las cachés de lectura (apodos, notas, observaciones) para cuidar computadores compartidos.
  try {
    localStorage.removeItem(LLAVE_CACHE_ASIST);
    localStorage.removeItem(LLAVE_CACHE_BITAC);
    localStorage.removeItem(LLAVE_CACHE_NOTAS);
    localStorage.removeItem(LLAVE_CACHE_ANO);
  } catch {
    // Nada que borrar.
  }
});

// ---------------------------------------------------------------- 1. Asistencia

function fusionarAsistencia(grupoId: string, base: FilaAsistencia[]): FilaAsistencia[] {
  sincronizarUid();
  const mapa = new Map<string, FilaAsistencia>();
  for (const f of base) {
    mapa.set(`${f.fecha}|${f.estudiante_id}`, f);
  }
  for (const p of colaAsist) {
    if (p.grupoId !== grupoId) continue;
    for (const m of p.marcas) {
      mapa.set(`${p.fecha}|${m.estudiante}`, {
        estudiante_id: m.estudiante,
        fecha: p.fecha,
        estado: m.estado,
      });
    }
  }
  return [...mapa.values()];
}

/** La nube entrega máximo 1.000 filas por consulta, y un grupo de 30 niños las pasa en siete semanas. */
async function leerTodas<T>(tabla: string, consulta: string): Promise<T[]> {
  const filas: T[] = [];
  for (let desde = 0; desde < 40_000; desde += 1000) {
    const pagina = await leer<T>(tabla, `${consulta}&limit=1000&offset=${desde}`);
    filas.push(...pagina);
    if (pagina.length < 1000) break;
  }
  return filas;
}

/** Lee la asistencia del grupo desde una fecha dada (YYYY-MM-DD), fusionada con pendientes sin señal. */
export async function cargarAsistencia(grupoId: string, desde: string): Promise<ResultadoAsistencia> {
  const cache = leerCacheMapa<FilaAsistencia[]>(LLAVE_CACHE_ASIST)[grupoId] ?? [];
  try {
    const filas = await leerTodas<FilaAsistencia>(
      'asistencia',
      `select=estudiante_id,fecha,estado&grupo_id=eq.${encodeURIComponent(grupoId)}&fecha=gte.${encodeURIComponent(desde)}&order=fecha.desc,estudiante_id.asc`,
    );
    const combinadas = fusionarAsistencia(grupoId, filas);
    guardarCacheMapa(LLAVE_CACHE_ASIST, grupoId, combinadas);
    return { activoEnNube: true, filas: combinadas };
  } catch (e) {
    const locales = fusionarAsistencia(grupoId, cache).filter((f) => f.fecha >= desde);
    if (faltaMigracion024(e)) {
      falta024Global = true;
      emitir();
      return { activoEnNube: false, filas: locales };
    }
    if (esFallaRed(e)) {
      return { activoEnNube: true, filas: locales };
    }
    throw e;
  }
}

/** Lo que avisaron las familias («Hoy no va») para un día: niño y motivo. Sin señal no hay avisos y la lista funciona igual. */
export async function cargarAvisosAusencia(grupoId: string, fecha = hoyCo()): Promise<Record<string, string>> {
  try {
    const filas = await leer<{ estudiante_id: string; motivo: string | null }>(
      'avisos_ausencia',
      `select=estudiante_id,motivo&grupo_id=eq.${encodeURIComponent(grupoId)}&fecha=eq.${encodeURIComponent(fecha)}`,
    );
    return Object.fromEntries(filas.map((f) => [f.estudiante_id, f.motivo?.trim() || 'No va hoy']));
  } catch {
    return {};
  }
}

/** Mapa de asistencia de un solo día (por defecto hoy) para un grupo. */
export async function cargarAsistenciaDia(
  grupoId: string,
  fecha = hoyCo(),
): Promise<{ activoEnNube: boolean; porNino: Record<string, EstadoAsistencia> }> {
  const res = await cargarAsistencia(grupoId, fecha);
  const porNino: Record<string, EstadoAsistencia> = {};
  for (const f of res.filas) {
    if (f.fecha === fecha) porNino[f.estudiante_id] = f.estado;
  }
  return { activoEnNube: res.activoEnNube, porNino };
}

/** Guarda la asistencia de una fecha (nunca futura). Si no hay señal, queda en cola y sube sola al volver. */
export async function guardarAsistenciaDia(
  grupoId: string,
  fecha: string,
  marcas: MarcaAsistencia[],
): Promise<{ enNube: boolean; falta024: boolean; guardadas: number }> {
  if (fecha > hoyCo()) {
    throw new Error('No se puede registrar asistencia en una fecha futura.');
  }
  sincronizarUid();

  // Actualiza la caché local de inmediato para que Hoy y el grupo reflejen el cambio sin demora.
  const cacheActual = leerCacheMapa<FilaAsistencia[]>(LLAVE_CACHE_ASIST)[grupoId] ?? [];
  const mapa = new Map(cacheActual.map((f) => [`${f.fecha}|${f.estudiante_id}`, f]));
  for (const m of marcas) {
    mapa.set(`${fecha}|${m.estudiante}`, { estudiante_id: m.estudiante, fecha, estado: m.estado });
  }
  guardarCacheMapa(LLAVE_CACHE_ASIST, grupoId, [...mapa.values()]);

  // Si sabemos que falta la 024, conserva solo local sin encolar ni reintentar.
  if (falta024Global) {
    return { enNube: false, falta024: true, guardadas: marcas.length };
  }

  const encolarAsistencia = () => {
    // Reemplaza cualquier pendiente previa del mismo grupo+fecha para subir siempre el estado más reciente.
    const sinAnterior = colaAsist.filter((x) => !(x.grupoId === grupoId && x.fecha === fecha));
    colaAsist = [
      ...sinAnterior,
      { id: `${grupoId}|${fecha}`, grupoId, fecha, marcas, creado: Date.now() },
    ];
    guardarPorUid(LLAVE_COLA_ASIST, uidActual, colaAsist);
    emitir();
    programarReintento();
    return { enNube: false, falta024: false, guardadas: marcas.length };
  };

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return encolarAsistencia();
  }

  try {
    const guardadas = await rpc<number>('guardar_asistencia', {
      p_grupo: grupoId,
      p_fecha: fecha,
      p_marcas: marcas,
    });
    // Si había una pendiente previa del mismo grupo y fecha, ya quedó reemplazada en la nube.
    const filtrada = colaAsist.filter((x) => !(x.grupoId === grupoId && x.fecha === fecha));
    if (filtrada.length !== colaAsist.length) {
      colaAsist = filtrada;
      guardarPorUid(LLAVE_COLA_ASIST, uidActual, colaAsist);
      emitir();
    }
    return { enNube: true, falta024: false, guardadas: typeof guardadas === 'number' ? guardadas : marcas.length };
  } catch (e) {
    if (faltaMigracion024(e)) {
      falta024Global = true;
      emitir();
      return { enNube: false, falta024: true, guardadas: marcas.length };
    }
    if (esFallaRed(e)) {
      return encolarAsistencia();
    }
    throw e;
  }
}

// ---------------------------------------------------------------- 2. Bitácora privada por niño

function pendientesBitacoraDe(ids: Set<string>): NotaBitacora[] {
  sincronizarUid();
  return colaBitac
    .filter((b) => ids.has(b.estudianteId))
    .map((b) => ({
      estudiante_id: b.estudianteId,
      etiqueta: b.etiqueta,
      texto: b.texto,
      creado_en: b.creado_en,
      pendiente: true,
    }));
}

/** Lee las anotaciones privadas de uno o varios estudiantes (solo las del docente actual). */
export async function cargarBitacoraEstudiantes(estudianteIds: string[]): Promise<ResultadoBitacora> {
  if (!estudianteIds.length) return { activoEnNube: !falta024Global, notas: [] };
  const idSet = new Set(estudianteIds);
  const claveCache = estudianteIds.length === 1 ? estudianteIds[0] : `grupo:${estudianteIds.slice().sort().join(',')}`;
  const cache = leerCacheMapa<NotaBitacora[]>(LLAVE_CACHE_BITAC)[claveCache] ?? [];
  const pendientes = pendientesBitacoraDe(idSet);

  const filtro =
    estudianteIds.length === 1
      ? `estudiante_id=eq.${encodeURIComponent(estudianteIds[0])}`
      : `estudiante_id=in.(${estudianteIds.join(',')})`;

  try {
    const filas = await leer<NotaBitacora>(
      'bitacora_docente',
      `select=estudiante_id,etiqueta,texto,creado_en&${filtro}&order=creado_en.desc&limit=200`,
    );
    const todas = [...pendientes, ...filas].sort((a, b) => b.creado_en.localeCompare(a.creado_en));
    guardarCacheMapa(LLAVE_CACHE_BITAC, claveCache, filas);
    return { activoEnNube: true, notas: todas };
  } catch (e) {
    const locales = [...pendientes, ...cache].sort((a, b) => b.creado_en.localeCompare(a.creado_en));
    if (faltaMigracion024(e)) {
      falta024Global = true;
      emitir();
      return { activoEnNube: false, notas: locales };
    }
    if (esFallaRed(e)) {
      return { activoEnNube: true, notas: locales };
    }
    throw e;
  }
}

/** Agrega una observación privada al niño. Nunca se edita ni se borra; sin señal sube sola al volver. */
export async function anotarBitacoraNino(
  estudianteId: string,
  texto: string,
  etiqueta: string | null = null,
): Promise<{ enNube: boolean; falta024: boolean; nota: NotaBitacora }> {
  const limpio = texto.trim();
  if (!limpio) throw new Error('Escriba una línea corta antes de guardar la observación.');
  sincronizarUid();
  const ahoraIso = new Date().toISOString();
  const notaLocal: NotaBitacora = {
    estudiante_id: estudianteId,
    etiqueta: etiqueta || null,
    texto: limpio,
    creado_en: ahoraIso,
  };

  const guardarEnCacheNino = (nota: NotaBitacora) => {
    const prev = leerCacheMapa<NotaBitacora[]>(LLAVE_CACHE_BITAC)[estudianteId] ?? [];
    guardarCacheMapa(LLAVE_CACHE_BITAC, estudianteId, [nota, ...prev]);
  };

  if (falta024Global) {
    guardarEnCacheNino(notaLocal);
    return { enNube: false, falta024: true, nota: notaLocal };
  }

  try {
    await rpc<string>('anotar_bitacora', {
      p_estudiante: estudianteId,
      p_texto: limpio,
      p_etiqueta: etiqueta || null,
    });
    guardarEnCacheNino(notaLocal);
    return { enNube: true, falta024: false, nota: notaLocal };
  } catch (e) {
    if (faltaMigracion024(e)) {
      falta024Global = true;
      emitir();
      guardarEnCacheNino(notaLocal);
      return { enNube: false, falta024: true, nota: notaLocal };
    }
    if (esFallaRed(e)) {
      const pendiente: PendienteBitacora = {
        id: crypto.randomUUID(),
        estudianteId,
        etiqueta: etiqueta || null,
        texto: limpio,
        creado_en: ahoraIso,
      };
      colaBitac = [pendiente, ...colaBitac];
      guardarPorUid(LLAVE_COLA_BITAC, uidActual, colaBitac);
      emitir();
      programarReintento();
      return { enNube: false, falta024: false, nota: { ...notaLocal, pendiente: true } };
    }
    throw e;
  }
}

// ---------------------------------------------------------------- 3. Notas del periodo para Web Colegios

const claveCacheNotas = (grupoId: string, periodo: number, materia: string) =>
  `${grupoId}|${periodo}|${materia.trim().toLowerCase()}`;

function fusionarNotas(
  grupoId: string,
  periodo: number,
  materia: string,
  base: FilaNotaPeriodo[],
): FilaNotaPeriodo[] {
  sincronizarUid();
  const mapa = new Map<string, FilaNotaPeriodo>();
  for (const n of base) mapa.set(n.estudiante_id, n);
  for (const p of colaNotas) {
    if (p.grupoId !== grupoId || p.periodo !== periodo || p.materia !== materia) continue;
    for (const item of p.notas) {
      mapa.set(item.estudiante, {
        estudiante_id: item.estudiante,
        periodo,
        materia,
        valor: item.valor,
        observacion: item.observacion || null,
        publicada: false,
        actualizado_en: new Date(p.creado).toISOString(),
      });
    }
  }
  return [...mapa.values()];
}

/** Lee las notas de un grupo, periodo y materia desde `notas_periodo`. */
export async function cargarNotasPeriodo(
  grupoId: string,
  estudianteIds: string[],
  periodo: number,
  materia: string,
): Promise<ResultadoNotasPeriodo> {
  if (!estudianteIds.length) return { activoEnNube: !falta024Global, notas: [] };
  const clave = claveCacheNotas(grupoId, periodo, materia);
  const cache = leerCacheMapa<FilaNotaPeriodo[]>(LLAVE_CACHE_NOTAS)[clave] ?? [];
  try {
    const filas = await leer<FilaNotaPeriodo>(
      'notas_periodo',
      `select=estudiante_id,periodo,materia,valor,observacion,publicada,actualizado_en&estudiante_id=in.(${estudianteIds.join(',')})&periodo=eq.${periodo}&materia=eq.${encodeURIComponent(materia)}`,
    );
    const combinadas = fusionarNotas(grupoId, periodo, materia, filas);
    guardarCacheMapa(LLAVE_CACHE_NOTAS, clave, combinadas);
    return { activoEnNube: true, notas: combinadas };
  } catch (e) {
    const locales = fusionarNotas(grupoId, periodo, materia, cache);
    if (faltaMigracion024(e)) {
      falta024Global = true;
      emitir();
      return { activoEnNube: false, notas: locales };
    }
    if (esFallaRed(e)) {
      return { activoEnNube: true, notas: locales };
    }
    throw e;
  }
}

export interface ResultadoNotasAno extends ResultadoNotasPeriodo {
  /** true si es la última copia guardada en el aparato, porque no hay señal. */
  deCopia: boolean;
}

/** Todas las notas del año de un grupo: todas las materias y los cuatro periodos. Solo lee. */
export async function cargarNotasAno(grupoId: string): Promise<ResultadoNotasAno> {
  const clave = (n: Pick<FilaNotaPeriodo, 'estudiante_id' | 'periodo' | 'materia'>) => `${n.estudiante_id}|${n.periodo}|${n.materia}`;
  const conPendientes = (base: FilaNotaPeriodo[]) => {
    sincronizarUid();
    const mapa = new Map(base.map((n) => [clave(n), n]));
    for (const p of colaNotas) {
      if (p.grupoId !== grupoId) continue;
      for (const n of fusionarNotas(grupoId, p.periodo, p.materia, [])) mapa.set(clave(n), n);
    }
    return [...mapa.values()];
  };
  try {
    const filas = await leerTodas<Omit<FilaNotaPeriodo, 'valor'> & { valor: number | string | null }>(
      'notas_periodo',
      `select=estudiante_id,periodo,materia,valor,observacion,publicada,actualizado_en&grupo_id=eq.${encodeURIComponent(grupoId)}&order=estudiante_id.asc,periodo.asc,materia.asc`,
    );
    // Una fila sin valor es una nota que falta, nunca un cero.
    const notas = filas.filter((f) => f.valor !== null).map((f) => ({ ...f, valor: Number(f.valor) }));
    guardarCacheMapa(LLAVE_CACHE_ANO, grupoId, notas);
    return { activoEnNube: true, deCopia: false, notas: conPendientes(notas) };
  } catch (e) {
    const falta = faltaMigracion024(e);
    if (!falta && !esFallaRed(e)) throw e;
    // Sin señal: la copia del año, más lo que se haya guardado después desde la planilla.
    const mapa = new Map((leerCacheMapa<FilaNotaPeriodo[]>(LLAVE_CACHE_ANO)[grupoId] ?? []).map((n) => [clave(n), n]));
    for (const [llave, lista] of Object.entries(leerCacheMapa<FilaNotaPeriodo[]>(LLAVE_CACHE_NOTAS))) {
      if (!llave.startsWith(`${grupoId}|`)) continue;
      for (const n of lista) if (n.actualizado_en > (mapa.get(clave(n))?.actualizado_en ?? '')) mapa.set(clave(n), n);
    }
    return { activoEnNube: !falta, deCopia: true, notas: conPendientes([...mapa.values()]) };
  }
}

/** Guarda notas del periodo (1.0 a 5.0). Cambiar una nota ya publicada la deja sin publicar. */
export async function guardarNotasPeriodo(
  grupoId: string,
  periodo: number,
  materia: string,
  notas: NotaEntrada[],
): Promise<{ enNube: boolean; falta024: boolean; guardadas: number }> {
  sincronizarUid();
  const clave = claveCacheNotas(grupoId, periodo, materia);
  const prev = leerCacheMapa<FilaNotaPeriodo[]>(LLAVE_CACHE_NOTAS)[clave] ?? [];
  const mapa = new Map(prev.map((f) => [f.estudiante_id, f]));
  const ahora = new Date().toISOString();
  for (const n of notas) {
    const anterior = mapa.get(n.estudiante);
    const cambio =
      !anterior ||
      Number(anterior.valor) !== Number(n.valor) ||
      (anterior.observacion ?? '') !== (n.observacion ?? '');
    mapa.set(n.estudiante, {
      estudiante_id: n.estudiante,
      periodo,
      materia,
      valor: n.valor,
      observacion: n.observacion || null,
      publicada: cambio ? false : Boolean(anterior?.publicada),
      actualizado_en: ahora,
    });
  }
  guardarCacheMapa(LLAVE_CACHE_NOTAS, clave, [...mapa.values()]);

  if (falta024Global) {
    return { enNube: false, falta024: true, guardadas: notas.length };
  }

  const encolarNotas = () => {
    // Lo que ya esperaba señal de otros niños se conserva: el consolidado corrige de a una nota.
    const mismo = (x: PendienteNotas) => x.grupoId === grupoId && x.periodo === periodo && x.materia === materia;
    const juntas = new Map(colaNotas.filter(mismo).flatMap((x) => x.notas).map((n) => [n.estudiante, n]));
    for (const n of notas) juntas.set(n.estudiante, n);
    colaNotas = [
      ...colaNotas.filter((x) => !mismo(x)),
      { id: clave, grupoId, periodo, materia, notas: [...juntas.values()], creado: Date.now() },
    ];
    guardarPorUid(LLAVE_COLA_NOTAS, uidActual, colaNotas);
    emitir();
    programarReintento();
    return { enNube: false, falta024: false, guardadas: notas.length };
  };

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return encolarNotas();
  }

  try {
    const res = await rpc<number>('guardar_notas', {
      p_grupo: grupoId,
      p_periodo: periodo,
      p_materia: materia,
      p_notas: notas,
    });
    const subidas = new Set(notas.map((n) => n.estudiante));
    const toca = (x: PendienteNotas) => x.grupoId === grupoId && x.periodo === periodo && x.materia === materia;
    if (colaNotas.some(toca)) {
      colaNotas = colaNotas
        .map((x) => (toca(x) ? { ...x, notas: x.notas.filter((n) => !subidas.has(n.estudiante)) } : x))
        .filter((x) => x.notas.length > 0);
      guardarPorUid(LLAVE_COLA_NOTAS, uidActual, colaNotas);
      emitir();
    }
    return { enNube: true, falta024: false, guardadas: typeof res === 'number' ? res : notas.length };
  } catch (e) {
    if (faltaMigracion024(e)) {
      falta024Global = true;
      emitir();
      return { enNube: false, falta024: true, guardadas: notas.length };
    }
    if (esFallaRed(e)) {
      return encolarNotas();
    }
    throw e;
  }
}

/** Publica o retira las notas del periodo para que las familias las vean. */
export async function publicarNotasPeriodo(
  grupoId: string,
  periodo: number,
  materia: string | null = null,
  publicar = true,
): Promise<{ enNube: boolean; falta024: boolean }> {
  try {
    await rpc<unknown>('publicar_notas', {
      p_grupo: grupoId,
      p_periodo: periodo,
      p_materia: materia,
      p_publicar: publicar,
    });
    if (materia) {
      const clave = claveCacheNotas(grupoId, periodo, materia);
      const prev = leerCacheMapa<FilaNotaPeriodo[]>(LLAVE_CACHE_NOTAS)[clave] ?? [];
      guardarCacheMapa(
        LLAVE_CACHE_NOTAS,
        clave,
        prev.map((f) => ({ ...f, publicada: publicar })),
      );
    }
    return { enNube: true, falta024: false };
  } catch (e) {
    if (faltaMigracion024(e)) {
      falta024Global = true;
      emitir();
      return { enNube: false, falta024: true };
    }
    throw e;
  }
}

/**
 * Calcula una sugerencia orientativa (escala 1.0 a 5.0) a partir de las misiones y calcomanías
 * registradas en el periodo. El docente siempre decide y ajusta libremente la nota definitiva.
 */
export async function cargarSugerenciasNotas(
  grupo: GrupoDoc,
  ninos: Nino[],
  rango: RangoPeriodo,
): Promise<Record<string, SugerenciaNota>> {
  const ids = ninos.map((n) => n.id);
  if (!ids.length) return {};
  const cartilla = cartillaDeGrupo(grupo);
  const c = encodeURIComponent(cartilla);
  const rangoHora = `creado=gte.${rango.desde}T00:00:00-05:00&creado=lt.${encodeURIComponent(
    new Date(Date.parse(`${rango.hasta}T00:00:00-05:00`) + 864e5).toISOString(),
  )}`;

  try {
    const [estrellas, progreso] = await Promise.all([
      leer<{ estudiante_id: string; motivo: string; cantidad: number; mision_id?: string | null }>(
        'estrellas',
        `select=estudiante_id,motivo,cantidad,mision_id&cartilla_id=eq.${c}&estudiante_id=in.(${ids.join(',')})&${rangoHora}`,
      ),
      leer<{ estudiante_id: string; mision_id: string; mejor_errores: number }>(
        'progreso_misiones',
        `select=estudiante_id,mision_id,mejor_errores&cartilla_id=eq.${c}&estudiante_id=in.(${ids.join(',')})`,
      ),
    ]);

    const primeraVez = new Set(
      estrellas
        .filter((e) => e.motivo === 'completar' && e.mision_id)
        .map((e) => `${e.estudiante_id}|${e.mision_id}`),
    );
    const progresoPeriodo = progreso.filter((p) => primeraVez.has(`${p.estudiante_id}|${p.mision_id}`));

    // Referencia relativa suave dentro del grupo (al menos 4 misiones y 4 calcomanías para tope 5.0).
    const maxMisiones = Math.max(
      4,
      ...ids.map((id) => progresoPeriodo.filter((p) => p.estudiante_id === id).length),
    );
    const maxCalcos = Math.max(
      4,
      ...ids.map((id) =>
        estrellas
          .filter((e) => e.estudiante_id === id && e.motivo !== 'completar')
          .reduce((acc, e) => acc + (e.cantidad || 1), 0),
      ),
    );

    const resultado: Record<string, SugerenciaNota> = {};
    for (const id of ids) {
      const misionesNino = progresoPeriodo.filter((p) => p.estudiante_id === id);
      const fluidas = misionesNino.filter((p) => p.mejor_errores <= 1).length;
      const calcos = estrellas
        .filter((e) => e.estudiante_id === id && e.motivo !== 'completar')
        .reduce((acc, e) => acc + (e.cantidad || 1), 0);

      // Si todavía no tiene registros en plataforma, no impone nota baja: sugiere 3.5 orientativo o solo cuando hay actividad.
      const totalActividad = misionesNino.length + calcos;
      if (totalActividad === 0) continue;

      const aporteMisiones = Math.min(1, misionesNino.length / maxMisiones) * 1.1;
      const aporteFluidez = misionesNino.length > 0 ? (fluidas / misionesNino.length) * 0.3 : 0;
      const aporteCalcos = Math.min(1, calcos / maxCalcos) * 0.6;
      const bruta = Math.min(5.0, Math.max(3.0, 3.0 + aporteMisiones + aporteFluidez + aporteCalcos));
      const nota = Math.round(bruta * 10) / 10;

      resultado[id] = { nota, misiones: misionesNino.length, calcomanias: calcos };
    }
    return resultado;
  } catch {
    return {};
  }
}

/** Convierte texto de nota colombiana (acepta coma o punto) a número entre 1.0 y 5.0, o null si inválido. */
export function parsearNota(texto: string): number | null {
  const limpio = texto.trim().replace(',', '.');
  if (!limpio) return null;
  const n = Number(limpio);
  if (!Number.isFinite(n) || n < 1 || n > 5) return null;
  return Math.round(n * 10) / 10;
}

export function formatearNota(valor: number, separador: '.' | ',' = '.'): string {
  const s = valor.toFixed(1);
  return separador === ',' ? s.replace('.', ',') : s;
}
