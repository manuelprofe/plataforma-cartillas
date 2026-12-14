// Datos y utilidades para el informe descriptivo de transición, organizado en las seis
// dimensiones del desarrollo infantil (cognitiva, comunicativa, corporal, socioafectiva,
// estética y ética). Las frases base están en lenguaje positivo y sin calificativos que comparen.
// Incluye sincronización con `dimensiones_transicion` (migración 025), cola sin señal,
// migración única de registros locales previos y degradación amable si la tabla no responde.
import { useSyncExternalStore } from 'react';
import { alCerrarSesion, ErrorCuenta, escribir, leer, miId } from '../cuenta';
import type { NombreIcono } from '../Icono';

export type IdDimension =
  | 'cognitiva'
  | 'comunicativa'
  | 'corporal'
  | 'socioafectiva'
  | 'estetica'
  | 'etica';

export interface FraseDimension {
  id: string;
  texto: string;
}

export interface DimensionTransicion {
  id: IdDimension;
  nombre: string;
  descripcion: string;
  icono: NombreIcono;
  frases: readonly FraseDimension[];
}

export interface EntradaDimension {
  frases: string[];
  libre: string;
}

export type RegistroDimensiones = Partial<Record<IdDimension, EntradaDimension>>;

/** Largo máximo del campo libre por dimensión para garantizar que la hoja quepa en media carta. */
export const MAX_LIBRE_DIMENSION = 120;

export const DIMENSIONES_TRANSICION: readonly DimensionTransicion[] = [
  {
    id: 'cognitiva',
    nombre: 'Dimensión cognitiva',
    descripcion: 'Curiosidad, pensamiento lógico, observación y solución de situaciones cotidianas.',
    icono: 'buscar',
    frases: [
      { id: 'cog-1', texto: 'explora con curiosidad los objetos y situaciones de su entorno' },
      { id: 'cog-2', texto: 'agrupa, clasifica y ordena materiales según su forma, tamaño o color' },
      { id: 'cog-3', texto: 'cuenta elementos cotidianos y reconoce patrones sencillos en el juego' },
      { id: 'cog-4', texto: 'formula preguntas sobre lo que observa y busca soluciones con apoyo' },
      { id: 'cog-5', texto: 'mantiene la atención en las actividades guiadas hasta terminarlas' },
    ],
  },
  {
    id: 'comunicativa',
    nombre: 'Dimensión comunicativa',
    descripcion: 'Expresión oral, escucha atenta, disfrute de cuentos y acercamiento a la lectura y escritura.',
    icono: 'microfono',
    frases: [
      { id: 'com-1', texto: 'expresa sus ideas, gustos y emociones con claridad en las conversaciones del salón' },
      { id: 'com-2', texto: 'escucha con atención cuentos y canciones mientras comenta lo que llama su interés' },
      { id: 'com-3', texto: 'disfruta interpretar imágenes, reconocer letras conocidas y realizar trazos con intención' },
      { id: 'com-4', texto: 'amplía su vocabulario cotidiano al dialogar con sus compañeros y docentes' },
      { id: 'com-5', texto: 'comprende indicaciones sencillas y participa con entusiasmo en rondas y diálogos' },
    ],
  },
  {
    id: 'corporal',
    nombre: 'Dimensión corporal',
    descripcion: 'Movimiento, equilibrio, motricidad fina y cuidado del propio cuerpo.',
    icono: 'juegos',
    frases: [
      { id: 'cor-1', texto: 'se desplaza con seguridad al caminar, correr, saltar y mantener el equilibrio' },
      { id: 'cor-2', texto: 'coordina sus manos y dedos al rasgar, moldear, recortar y usar lápices o pinceles' },
      { id: 'cor-3', texto: 'participa con alegría en juegos de movimiento cuidando su espacio y el de los demás' },
      { id: 'cor-4', texto: 'reconoce las partes de su cuerpo y practica hábitos de higiene, alimentación y descanso' },
      { id: 'cor-5', texto: 'ajusta sus movimientos al ritmo de la música y a las consignas del juego' },
    ],
  },
  {
    id: 'socioafectiva',
    nombre: 'Dimensión socioafectiva',
    descripcion: 'Vínculos, manejo de emociones, juego compartido y autonomía en las rutinas.',
    icono: 'grupos',
    frases: [
      { id: 'soc-1', texto: 'comparte materiales y juegos con sus compañeros en un ambiente amable' },
      { id: 'soc-2', texto: 'identifica cómo se siente y busca palabras o compañía cuando necesita calma' },
      { id: 'soc-3', texto: 'construye lazos de confianza con sus pares y con los adultos del aula' },
      { id: 'soc-4', texto: 'espera su turno en las actividades grupales y celebra los logros compartidos' },
      { id: 'soc-5', texto: 'muestra autonomía creciente en las rutinas diarias del salón' },
    ],
  },
  {
    id: 'estetica',
    nombre: 'Dimensión estética',
    descripcion: 'Sensibilidad, creatividad, expresión plástica, musical y juego simbólico.',
    icono: 'estrella',
    frases: [
      { id: 'est-1', texto: 'explora colores, texturas, música y movimiento para crear producciones propias' },
      { id: 'est-2', texto: 'disfruta dibujar, pintar y modelar expresando su imaginación y sensibilidad' },
      { id: 'est-3', texto: 'aprecia las creaciones de sus compañeros y cuida los materiales artísticos' },
      { id: 'est-4', texto: 'participa con gusto en dramatizaciones, cantos y juegos simbólicos' },
      { id: 'est-5', texto: 'observa con asombro los detalles de la naturaleza y de su entorno cotidiano' },
    ],
  },
  {
    id: 'etica',
    nombre: 'Dimensión ética',
    descripcion: 'Respeto, empatía, acuerdos de convivencia y cuidado de la naturaleza.',
    icono: 'escudo',
    frases: [
      { id: 'eti-1', texto: 'trata con respeto y amabilidad a sus compañeros y a las personas de la escuela' },
      { id: 'eti-2', texto: 'cuida sus pertenencias, los materiales del aula y los espacios compartidos' },
      { id: 'eti-3', texto: 'participa en los acuerdos de convivencia y los recuerda durante el juego' },
      { id: 'eti-4', texto: 'muestra empatía cuando un compañero necesita ayuda o compañía' },
      { id: 'eti-5', texto: 'valora y protege las plantas, los animales y el agua de su entorno' },
    ],
  },
] as const;

/**
 * Determina si el grado de un grupo corresponde a transición o preescolar.
 * En `docente.ts` el valor de `GRADOS` es `'Preescolar'`, pero también se aceptan
 * variantes como `'Transición'`, `'Transicion'` o `'0'` / `'0°'`.
 */
export function esGradoTransicion(grado?: string | null): boolean {
  if (!grado) return false;
  const limpio = grado
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return (
    limpio === 'preescolar' ||
    limpio === 'transicion' ||
    limpio === '0' ||
    limpio === '0°' ||
    limpio === '0.' ||
    limpio.startsWith('preescol') ||
    limpio.startsWith('transic')
  );
}

/** Convierte la primera letra de una cadena en mayúscula respetando el español. */
export function capitalizar(texto: string): string {
  if (!texto) return '';
  return texto.charAt(0).toLocaleUpperCase('es-CO') + texto.slice(1);
}

/** Limpia una nota libre para integrarla de forma fluida en el párrafo de una dimensión. */
function limpiarLibre(texto: string): string {
  return texto
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.]+$/, '');
}

/**
 * Une las frases base elegidas y el campo libre de una dimensión en un único párrafo fluido
 * en español de Colombia, sin encadenar frases cortas cortadas con punto seguido.
 */
export function armarParrafoDimension(
  apodo: string,
  dimension: DimensionTransicion,
  entrada?: EntradaDimension,
): string {
  const idsElegidos = new Set(entrada?.frases ?? []);
  const seleccionadas = dimension.frases
    .filter((f) => idsElegidos.has(f.id))
    .map((f) => f.texto);
  const libre = limpiarLibre(entrada?.libre ?? '');

  if (seleccionadas.length === 0 && !libre) return '';

  const nombre = apodo.trim() || 'El estudiante';

  if (seleccionadas.length === 0) {
    const terminaEnSigno = /[!?]$/.test(libre);
    return `${capitalizar(libre)}${terminaEnSigno ? '' : '.'}`;
  }

  let cuerpo: string;
  if (seleccionadas.length === 1) {
    cuerpo = `${nombre} ${seleccionadas[0]}`;
  } else if (seleccionadas.length === 2) {
    cuerpo = `${nombre} ${seleccionadas[0]}; además, ${seleccionadas[1]}`;
  } else if (seleccionadas.length === 3) {
    cuerpo = `${nombre} ${seleccionadas[0]}; también ${seleccionadas[1]}, y de igual manera ${seleccionadas[2]}`;
  } else {
    const resto = seleccionadas.slice(3).join('; igualmente, ');
    cuerpo = `${nombre} ${seleccionadas[0]}; también ${seleccionadas[1]}; asimismo, ${seleccionadas[2]}, y ${resto}`;
  }

  if (!libre) return `${cuerpo}.`;

  const empiezaConApodo = libre.toLocaleLowerCase('es-CO').startsWith(nombre.toLocaleLowerCase('es-CO'));
  const libreIntegrado = empiezaConApodo
    ? libre
    : libre.charAt(0).toLocaleLowerCase('es-CO') + libre.slice(1);
  const terminaEnSigno = /[!?]$/.test(libreIntegrado);
  return `${cuerpo}; en particular, ${libreIntegrado}${terminaEnSigno ? '' : '.'}`;
}

/** Lee el registro de dimensiones guardado como JSON dentro del mapa de observaciones local. */
export function leerRegistroDimensiones(valor?: string): RegistroDimensiones {
  if (!valor) return {};
  try {
    const crudo = JSON.parse(valor) as unknown;
    if (!crudo || typeof crudo !== 'object') return {};
    const limpio: RegistroDimensiones = {};
    for (const dim of DIMENSIONES_TRANSICION) {
      const item = (crudo as Record<string, unknown>)[dim.id];
      if (!item || typeof item !== 'object') continue;
      const frases = Array.isArray((item as { frases?: unknown }).frases)
        ? ((item as { frases: unknown[] }).frases.filter((x): x is string => typeof x === 'string'))
        : [];
      const libre = typeof (item as { libre?: unknown }).libre === 'string'
        ? (item as { libre: string }).libre.slice(0, MAX_LIBRE_DIMENSION)
        : '';
      if (frases.length > 0 || libre) {
        limpio[dim.id] = { frases, libre };
      }
    }
    return limpio;
  } catch {
    return {};
  }
}

/** Cuenta cuántas dimensiones tienen al menos una frase base seleccionada o texto libre. */
export function contarDimensionesConContenido(registro: RegistroDimensiones): number {
  return DIMENSIONES_TRANSICION.filter((dim) => {
    const e = registro[dim.id];
    return Boolean(e && (e.frases.length > 0 || e.libre.trim().length > 0));
  }).length;
}

/** Arma el texto plano del informe descriptivo para copiar y compartir con la familia. */
export function textoDescriptivoParaFamilia({
  apodo,
  grupo,
  numero,
  desde,
  hasta,
  registro,
}: {
  apodo: string;
  grupo: string;
  numero: string;
  desde: string;
  hasta: string;
  registro: RegistroDimensiones;
}): string {
  const lineas = [
    `Informe descriptivo de transición · Periodo ${numero} · Grupo ${grupo}`,
    `Estudiante: ${apodo}`,
    `Periodo comprendido entre el ${desde} y el ${hasta}`,
    '',
  ];

  let agregoDimension = false;
  for (const dim of DIMENSIONES_TRANSICION) {
    const parrafo = armarParrafoDimension(apodo, dim, registro[dim.id]);
    if (!parrafo) continue;
    agregoDimension = true;
    lineas.push(`${dim.nombre}: ${parrafo}`);
  }

  if (!agregoDimension) {
    lineas.push('Aún no se han seleccionado descripciones para este periodo.');
  }

  lineas.push('', 'Este informe es descriptivo y no incluye calificación numérica.');
  return lineas.join('\n');
}

// ---------------------------------------------------------------- Persistencia en Supabase (`dimensiones_transicion`)

interface FilaDimensionNube {
  estudiante_id: string;
  dimension: IdDimension;
  frases: string[];
  texto_libre: string;
  actualizado_en: string;
}

interface PendienteDimension {
  clave: string;
  estudianteId: string;
  grupoId: string;
  anoEscolar: number;
  periodo: number;
  dimension: IdDimension;
  frases: string[];
  libre: string;
  actualizado_en: string;
}

export interface ResultadoDimensionesGrupo {
  activoEnNube: boolean;
  sinRed: boolean;
  porNino: Record<string, RegistroDimensiones>;
}

export interface ResultadoGuardarDimension {
  enNube: boolean;
  degradado: boolean;
  pendiente: boolean;
}

export interface EstadoColaDimensiones {
  porSubir: number;
  degradado: boolean;
  sinRed: boolean;
}

const LLAVE_CACHE_DIM = 'pc_cache_dimensiones_v1';
const LLAVE_COLA_DIM = 'pc_cola_dimensiones_v1';
const REINTENTO_MS = 15_000;

const IDS_DIMENSION = new Set<IdDimension>(DIMENSIONES_TRANSICION.map((d) => d.id));

const esIdDimension = (valor: unknown): valor is IdDimension =>
  typeof valor === 'string' && IDS_DIMENSION.has(valor as IdDimension);

const tablaNoDisponible = (e: unknown): boolean =>
  e instanceof ErrorCuenta &&
  (e.falla === 'sin-config' ||
    e.status === 404 ||
    e.status >= 500 ||
    e.codigo === 'PGRST205' ||
    e.codigo === 'PGRST202' ||
    e.codigo === '42P01' ||
    e.codigo === '42883');

const esFallaRed = (e: unknown): boolean =>
  (e instanceof ErrorCuenta && e.falla === 'red') ||
  (typeof navigator !== 'undefined' && !navigator.onLine);

const enLineaAhora = (): boolean => (typeof navigator === 'undefined' ? true : navigator.onLine);

const acotarAno = (ano: number): number => Math.min(2100, Math.max(2024, Math.round(ano || 2026)));
const acotarPeriodo = (periodo: number): number => Math.min(4, Math.max(1, Math.round(periodo || 1)));
const claveGrupoPeriodo = (grupoId: string, ano: number, periodo: number) =>
  `${grupoId}|${acotarAno(ano)}|${acotarPeriodo(periodo)}`;
const clavePendienteDim = (
  grupoId: string,
  ano: number,
  periodo: number,
  estudianteId: string,
  dimension: IdDimension,
) => `${grupoId}|${acotarAno(ano)}|${acotarPeriodo(periodo)}|${estudianteId}|${dimension}`;

function leerCacheDim(uid: string | undefined): Record<string, Record<string, RegistroDimensiones>> {
  if (!uid || typeof localStorage === 'undefined') return {};
  try {
    const crudo = JSON.parse(localStorage.getItem(LLAVE_CACHE_DIM) ?? '{}') as {
      uid?: string;
      datos?: Record<string, Record<string, RegistroDimensiones>>;
    };
    return crudo.uid === uid && crudo.datos ? crudo.datos : {};
  } catch {
    return {};
  }
}

function guardarCacheDim(
  uid: string | undefined,
  clave: string,
  porNino: Record<string, RegistroDimensiones>,
) {
  if (!uid || typeof localStorage === 'undefined') return;
  try {
    const actual = leerCacheDim(uid);
    localStorage.setItem(LLAVE_CACHE_DIM, JSON.stringify({ uid, datos: { ...actual, [clave]: porNino } }));
  } catch {
    // Sin almacenamiento no detiene el informe.
  }
}

function leerColaDim(uid: string | undefined): PendienteDimension[] {
  if (!uid || typeof localStorage === 'undefined') return [];
  try {
    const todo = JSON.parse(localStorage.getItem(LLAVE_COLA_DIM) ?? '{}') as Record<string, unknown>;
    const lista = todo[uid];
    return Array.isArray(lista) ? (lista as PendienteDimension[]) : [];
  } catch {
    return [];
  }
}

function guardarColaDim(uid: string | undefined, lista: PendienteDimension[]) {
  if (!uid || typeof localStorage === 'undefined') return;
  try {
    const todo = JSON.parse(localStorage.getItem(LLAVE_COLA_DIM) ?? '{}') as Record<
      string,
      PendienteDimension[]
    >;
    if (lista.length > 0) todo[uid] = lista;
    else delete todo[uid];
    if (Object.keys(todo).length > 0) localStorage.setItem(LLAVE_COLA_DIM, JSON.stringify(todo));
    else localStorage.removeItem(LLAVE_COLA_DIM);
  } catch {
    // Sin almacenamiento: queda en memoria durante esta visita.
  }
}

let uidActual: string | undefined;
let colaDim: PendienteDimension[] = [];
let degradadoDim = false;
let subiendoDim = false;
let relojDim: number | undefined;
let vigilandoDim = false;
let snapshotColaDim: EstadoColaDimensiones = { porSubir: 0, degradado: false, sinRed: false };
const oyentesDim = new Set<() => void>();

function emitirDim() {
  snapshotColaDim = {
    porSubir: colaDim.length,
    degradado: degradadoDim,
    sinRed: !enLineaAhora(),
  };
  oyentesDim.forEach((fn) => fn());
}

function sincronizarUidDim(notificar = false) {
  const uid = miId();
  if (uid === uidActual) return;
  uidActual = uid;
  degradadoDim = false;
  colaDim = leerColaDim(uid);
  if (notificar) emitirDim();
  else {
    snapshotColaDim = {
      porSubir: colaDim.length,
      degradado: degradadoDim,
      sinRed: !enLineaAhora(),
    };
  }
}

function programarReintentoDim() {
  if (typeof window === 'undefined') return;
  window.clearTimeout(relojDim);
  if (degradadoDim || colaDim.length === 0) return;
  relojDim = window.setTimeout(() => void subirDimensionesPendientes(), REINTENTO_MS);
}

export function useColaDimensiones(): EstadoColaDimensiones {
  sincronizarUidDim(false);
  return useSyncExternalStore(
    (fn) => {
      oyentesDim.add(fn);
      return () => oyentesDim.delete(fn);
    },
    () => snapshotColaDim,
    () => ({ porSubir: 0, degradado: false, sinRed: false }),
  );
}

async function enviarUnaDimension(uid: string, item: PendienteDimension): Promise<void> {
  await escribir<FilaDimensionNube>(
    'dimensiones_transicion',
    'POST',
    'on_conflict=estudiante_id,ano_escolar,periodo,dimension&select=estudiante_id,dimension,frases,texto_libre,actualizado_en',
    {
      estudiante_id: item.estudianteId,
      grupo_id: item.grupoId,
      docente_id: uid,
      ano_escolar: item.anoEscolar,
      periodo: item.periodo,
      dimension: item.dimension,
      frases: item.frases,
      texto_libre: item.libre.slice(0, MAX_LIBRE_DIMENSION),
      actualizado_en: item.actualizado_en,
    },
    true,
  );
}

/** Sube las dimensiones de transición pendientes en cola para la cuenta actual. */
export async function subirDimensionesPendientes(): Promise<void> {
  sincronizarUidDim(false);
  if (subiendoDim || !uidActual || degradadoDim || !enLineaAhora()) return;
  subiendoDim = true;
  const uid = uidActual;
  try {
    while (colaDim.length > 0 && uid === miId() && !degradadoDim) {
      const item = colaDim[0];
      try {
        await enviarUnaDimension(uid, item);
        if (uid !== miId()) break;
        colaDim = colaDim.slice(1);
        guardarColaDim(uid, colaDim);
        emitirDim();
      } catch (e) {
        if (tablaNoDisponible(e)) {
          degradadoDim = true;
          emitirDim();
          break;
        }
        if (esFallaRed(e)) {
          emitirDim();
          break;
        }
        // Error permanente de validación o pertenencia: no bloquea la cola.
        colaDim = colaDim.slice(1);
        guardarColaDim(uid, colaDim);
        emitirDim();
      }
    }
  } finally {
    subiendoDim = false;
    programarReintentoDim();
  }
}

export function iniciarColaDimensiones() {
  if (!vigilandoDim && typeof window !== 'undefined') {
    vigilandoDim = true;
    window.addEventListener('online', () => {
      degradadoDim = false;
      emitirDim();
      void subirDimensionesPendientes();
    });
    window.addEventListener('offline', () => {
      emitirDim();
    });
  }
  uidActual = undefined;
  degradadoDim = false;
  sincronizarUidDim(true);
  programarReintentoDim();
  void subirDimensionesPendientes();
}

alCerrarSesion(() => {
  if (typeof window !== 'undefined') window.clearTimeout(relojDim);
  uidActual = undefined;
  colaDim = [];
  degradadoDim = false;
  emitirDim();
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(LLAVE_CACHE_DIM);
    }
  } catch {
    // Nada que borrar.
  }
});

function aplicarPendientesGrupo(
  base: Record<string, RegistroDimensiones>,
  grupoId: string,
  ano: number,
  periodo: number,
): Record<string, RegistroDimensiones> {
  const resultado: Record<string, RegistroDimensiones> = {};
  for (const [estId, reg] of Object.entries(base)) {
    resultado[estId] = { ...reg };
  }
  for (const p of colaDim) {
    if (p.grupoId !== grupoId || p.anoEscolar !== ano || p.periodo !== periodo) continue;
    const reg = { ...(resultado[p.estudianteId] ?? {}) };
    if (p.frases.length > 0 || p.libre) {
      reg[p.dimension] = { frases: p.frases, libre: p.libre };
    } else {
      delete reg[p.dimension];
    }
    resultado[p.estudianteId] = reg;
  }
  return resultado;
}

function mezclarLocalesSinPisar(
  base: Record<string, RegistroDimensiones>,
  locales?: Record<string, RegistroDimensiones>,
): Record<string, RegistroDimensiones> {
  if (!locales) return base;
  const resultado: Record<string, RegistroDimensiones> = {};
  for (const [estId, reg] of Object.entries(base)) {
    resultado[estId] = { ...reg };
  }
  for (const [estId, regLocal] of Object.entries(locales)) {
    const reg = { ...(resultado[estId] ?? {}) };
    for (const dim of DIMENSIONES_TRANSICION) {
      const eLocal = regLocal[dim.id];
      if (!eLocal || (eLocal.frases.length === 0 && !eLocal.libre.trim())) continue;
      const eBase = reg[dim.id];
      if (!eBase || (eBase.frases.length === 0 && !eBase.libre.trim())) {
        reg[dim.id] = eLocal;
      }
    }
    resultado[estId] = reg;
  }
  return resultado;
}

/**
 * Carga las dimensiones descriptivas de un grupo de transición para un año escolar y periodo.
 * Si existen registros locales previos en el aparato, los sube una sola vez sin pisar datos
 * ya presentes en la nube y llama `alConfirmarLocales` solo cuando el servidor confirma.
 */
export async function cargarDimensionesGrupo(
  grupoId: string,
  anoEscolar: number,
  periodo: number,
  registrosLocales?: Record<string, RegistroDimensiones>,
  alConfirmarLocales?: (estudianteIds: string[]) => void,
): Promise<ResultadoDimensionesGrupo> {
  sincronizarUidDim(false);
  const uid = miId();
  const ano = acotarAno(anoEscolar);
  const per = acotarPeriodo(periodo);
  const clave = claveGrupoPeriodo(grupoId, ano, per);
  const cache = leerCacheDim(uid)[clave] ?? {};

  if (!uid) {
    return {
      activoEnNube: true,
      sinRed: !enLineaAhora(),
      porNino: mezclarLocalesSinPisar(cache, registrosLocales),
    };
  }

  try {
    const filas = await leer<FilaDimensionNube>(
      'dimensiones_transicion',
      `select=estudiante_id,dimension,frases,texto_libre,actualizado_en&grupo_id=eq.${encodeURIComponent(grupoId)}&ano_escolar=eq.${ano}&periodo=eq.${per}`,
    );
    degradadoDim = false;
    const porNino: Record<string, RegistroDimensiones> = {};
    for (const f of filas) {
      if (!esIdDimension(f.dimension)) continue;
      const frases = Array.isArray(f.frases)
        ? f.frases.filter((x): x is string => typeof x === 'string')
        : [];
      const libre = typeof f.texto_libre === 'string' ? f.texto_libre.slice(0, MAX_LIBRE_DIMENSION) : '';
      if (frases.length > 0 || libre) {
        const reg = (porNino[f.estudiante_id] ??= {});
        reg[f.dimension] = { frases, libre };
      }
    }

    // Migración única de dimensiones locales previas sin pisar lo que ya existe en la nube.
    if (registrosLocales && Object.keys(registrosLocales).length > 0) {
      const confirmados: string[] = [];
      let falloRedOMigracion = false;
      for (const [estId, regLocal] of Object.entries(registrosLocales)) {
        if (falloRedOMigracion || uid !== miId()) break;
        let todoConfirmado = true;
        for (const dim of DIMENSIONES_TRANSICION) {
          const entrada = regLocal[dim.id];
          if (!entrada || (entrada.frases.length === 0 && !entrada.libre.trim())) continue;
          const yaEnNube = porNino[estId]?.[dim.id];
          if (yaEnNube && (yaEnNube.frases.length > 0 || yaEnNube.libre.trim())) {
            // La nube ya tiene contenido para esta dimensión: no se pisa.
            continue;
          }
          try {
            const ahora = new Date().toISOString();
            await enviarUnaDimension(uid, {
              clave: clavePendienteDim(grupoId, ano, per, estId, dim.id),
              estudianteId: estId,
              grupoId,
              anoEscolar: ano,
              periodo: per,
              dimension: dim.id,
              frases: entrada.frases,
              libre: entrada.libre.slice(0, MAX_LIBRE_DIMENSION),
              actualizado_en: ahora,
            });
            const reg = (porNino[estId] ??= {});
            reg[dim.id] = {
              frases: entrada.frases,
              libre: entrada.libre.slice(0, MAX_LIBRE_DIMENSION),
            };
          } catch (e) {
            if (tablaNoDisponible(e)) {
              degradadoDim = true;
              falloRedOMigracion = true;
              todoConfirmado = false;
              break;
            }
            if (esFallaRed(e)) {
              falloRedOMigracion = true;
              todoConfirmado = false;
              break;
            }
            // Estudiante inválido o sin permiso: no bloquea la migración de los demás.
          }
        }
        if (todoConfirmado) confirmados.push(estId);
      }
      if (confirmados.length > 0) {
        alConfirmarLocales?.(confirmados);
      }
    }

    const combinadas = aplicarPendientesGrupo(porNino, grupoId, ano, per);
    guardarCacheDim(uid, clave, combinadas);
    emitirDim();
    return { activoEnNube: !degradadoDim, sinRed: false, porNino: combinadas };
  } catch (e) {
    const combinadas = aplicarPendientesGrupo(
      mezclarLocalesSinPisar(cache, registrosLocales),
      grupoId,
      ano,
      per,
    );
    if (tablaNoDisponible(e)) {
      degradadoDim = true;
      emitirDim();
      return { activoEnNube: false, sinRed: false, porNino: combinadas };
    }
    if (esFallaRed(e)) {
      emitirDim();
      return { activoEnNube: true, sinRed: true, porNino: combinadas };
    }
    return { activoEnNube: false, sinRed: false, porNino: combinadas };
  }
}

/** Guarda una dimensión descriptiva de un niño en la nube o la encola si no hay señal. */
export async function guardarDimensionNino({
  estudianteId,
  grupoId,
  anoEscolar,
  periodo,
  dimension,
  entrada,
}: {
  estudianteId: string;
  grupoId: string;
  anoEscolar: number;
  periodo: number;
  dimension: IdDimension;
  entrada: EntradaDimension;
}): Promise<ResultadoGuardarDimension> {
  sincronizarUidDim(false);
  const uid = miId();
  const ano = acotarAno(anoEscolar);
  const per = acotarPeriodo(periodo);
  const frases = entrada.frases;
  const libre = entrada.libre.slice(0, MAX_LIBRE_DIMENSION);
  const ahora = new Date().toISOString();
  const claveGrupo = claveGrupoPeriodo(grupoId, ano, per);

  // Actualiza la caché local de inmediato para que la vista siga respondiendo sin demora.
  const actual = { ...(leerCacheDim(uid)[claveGrupo] ?? {}) };
  const regNino = { ...(actual[estudianteId] ?? {}) };
  if (frases.length > 0 || libre) regNino[dimension] = { frases, libre };
  else delete regNino[dimension];
  actual[estudianteId] = regNino;
  guardarCacheDim(uid, claveGrupo, actual);

  if (!uid || degradadoDim) {
    return { enNube: false, degradado: true, pendiente: false };
  }

  const item: PendienteDimension = {
    clave: clavePendienteDim(grupoId, ano, per, estudianteId, dimension),
    estudianteId,
    grupoId,
    anoEscolar: ano,
    periodo: per,
    dimension,
    frases,
    libre,
    actualizado_en: ahora,
  };

  const encolar = (): ResultadoGuardarDimension => {
    const sinAnterior = colaDim.filter((x) => x.clave !== item.clave);
    colaDim = [...sinAnterior, item];
    guardarColaDim(uid, colaDim);
    emitirDim();
    programarReintentoDim();
    return { enNube: false, degradado: false, pendiente: true };
  };

  if (!enLineaAhora()) {
    return encolar();
  }

  try {
    await enviarUnaDimension(uid, item);
    const filtrada = colaDim.filter((x) => x.clave !== item.clave);
    if (filtrada.length !== colaDim.length) {
      colaDim = filtrada;
      guardarColaDim(uid, colaDim);
      emitirDim();
    }
    return { enNube: true, degradado: false, pendiente: false };
  } catch (e) {
    if (tablaNoDisponible(e)) {
      degradadoDim = true;
      emitirDim();
      return { enNube: false, degradado: true, pendiente: false };
    }
    if (esFallaRed(e)) {
      return encolar();
    }
    return { enNube: false, degradado: true, pendiente: false };
  }
}
