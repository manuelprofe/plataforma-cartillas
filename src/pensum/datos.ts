// Pensum de cada cartilla (public/cartillas/<id>/pensum.json) y el catálogo de todas
// (public/cartillas/catalogo.json). Los genera herramientas/pensum_a_json.py desde las mallas de
// docs/pedagogia/pensum/*.md; aquí solo se leen. Los usan el armador y la Biblioteca del docente.
import { jsonConComillas } from '../comillas';
import { useSyncExternalStore } from 'react';
import { esIdCartilla, rutaCartilla } from '../cartillas';
import type { Referentes } from '../materiales/datos';

export interface EntradaCatalogo {
  id: string;
  materia: string;
  grado: number;
  gradoNombre: string;
  guia: string;
  titulo: string;
  unidades: number;
}

export interface Unidad {
  id: string;
  numero: number;
  titulo: string;
  /** Periodo de la unidad con 4 y con 3 periodos. */
  periodo: { '4': number; '3': number };
  temas: string[];
  dba: string[];
  desempenos: string[];
  /** Tipos de actividad que sugiere la malla (en Artística no van: allí se ven solo los juegos que ya existen). */
  actividades?: string;
  /** Competencia ciudadana o socioemocional que se trabaja con el tema (docs/pedagogia/pensum/formacion-integral.md). */
  integral?: { competencia: string; grupo: string; eje: string; seNota: string };
  analogo?: string;
  nota?: string;
  /** Matemáticas: pensamientos de los Estándares. */
  pensamientos?: string[];
  /** Estándares Básicos de la unidad, con su enunciado textual: por factor (Español), pensamiento (Matemáticas) o habilidad (Inglés). */
  factores?: { id: string; nombre: string; texto: string }[];
  /** Inglés: el periodo es un módulo del MEN. */
  eje?: string;
  meta?: string;
  funciones?: string[];
  gramatica?: string;
  /** Inglés: 3 a 5 minutos al empezar, con palabras de todos los días que la malla del MEN no trae (ropa, días, clima…). */
  rutina?: { frase: string; suena: string; es: string; palabras: string[]; como: string };
  /** Inglés: palabras del tema que se reconocen con dibujo y voz, sin pedirlas de memoria. */
  reconocer?: string[];
  /** Inglés: recursos gratuitos del British Council para el docente (solo el enlace, nada copiado). */
  gratis?: { nombre: string; ruta: string; clase: string }[];
  fuente?: string;
  /** Artística: propósito de la unidad, lenguajes artísticos, competencias y puente con matemáticas. */
  proposito?: string;
  lenguajes?: string[];
  competencias?: string;
  refuerzaMatematicas?: string;
}

export interface Pensum {
  cartilla: string;
  materia: string;
  grado: number;
  gradoNombre: string;
  guia: string;
  titulo: string;
  fuente: string;
  proposito: string;
  dba: { id: string; texto: string }[];
  ebc: string;
  /** Español: nombre de cada periodo. */
  periodos?: Record<string, string>;
  unidades: Unidad[];
}

const cache = new Map<string, Promise<unknown>>();
function pedir<T>(url: string): Promise<T> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return jsonConComillas<T>(r);
    });
    p.catch(() => cache.delete(url));
    cache.set(url, p);
  }
  return p as Promise<T>;
}

export const cargarCatalogo = () =>
  pedir<{ cartillas: EntradaCatalogo[] }>(`${import.meta.env.BASE_URL}cartillas/catalogo.json`).then((c) => c.cartillas);

interface Jugable {
  id: string;
  nombre: string;
}
/** Lo que ya se puede jugar en una unidad: repasos, juegos cortos y juegos 3D (lo arma herramientas/indice_juegos.mjs). */
export interface JuegosUnidad {
  repasos: Jugable[];
  juegos: Jugable[];
  juegos3d: Jugable[];
}
const SIN_JUEGOS: JuegosUnidad = { repasos: [], juegos: [], juegos3d: [] };

/** Los juegos de cada unidad de una cartilla. Sin red devuelve vacío: el pensum se puede leer igual. */
export const cargarJuegosUnidad = (cartilla: string): Promise<(unidad: string) => JuegosUnidad> =>
  pedir<Record<string, Record<string, JuegosUnidad>>>(`${import.meta.env.BASE_URL}cartillas/juegos-unidad.json`)
    .then((j) => (u: string) => j[cartilla]?.[u] ?? SIN_JUEGOS)
    .catch(() => () => SIN_JUEGOS);

/** «Empatía y reconocimiento del otro. Se nota cuando llama a sus compañeros por su nombre.» */
export const textoIntegral = (u: Pick<Unidad, 'integral'>) => (u.integral ? `${u.integral.competencia}. Se nota cuando ${u.integral.seNota}.` : undefined);

export const cargarPensum = (id: string) => pedir<Pensum>(`${rutaCartilla(id)}pensum.json`);

export const MATERIAS = ['Matemáticas', 'Español', 'Inglés', 'Artística'] as const;

/** "Matemáticas · Transición", "Español · 3.°". */
export const nombreCartilla = (p: Pick<Pensum, 'materia' | 'gradoNombre'>) => `${p.materia} · ${p.gradoNombre}`;

/** "U3 · Los números del 1 al 10"; en inglés, "Periodo 1 · Cuido mi cuerpo". */
export const nombreUnidad = (u: Unidad) => (u.eje ? `Periodo ${u.numero} · ${u.titulo}` : `U${u.numero} · ${u.titulo}`);

/** Las unidades agrupadas por periodo (con 4 periodos). */
export function porPeriodo(p: Pensum): { numero: number; titulo?: string; unidades: Unidad[] }[] {
  const grupos = new Map<number, Unidad[]>();
  for (const u of p.unidades) grupos.set(u.periodo['4'], [...(grupos.get(u.periodo['4']) ?? []), u]);
  return [...grupos.entries()].sort(([a], [b]) => a - b).map(([numero, unidades]) => ({ numero, titulo: p.periodos?.[numero] ?? unidades[0]?.eje, unidades }));
}

const esDba = (id: string) => /^(T-|\d)/.test(id);

const oracion = (t: string) => {
  const s = t.trim().replace(/\.$/, '');
  return `${s.charAt(0).toUpperCase()}${s.slice(1)}.`;
};

/**
 * Las filas de referentes del planeador para una unidad. Dice lo mismo que `referentes_de` en
 * herramientas/referentes_a_materiales.py, que las escribe en los planeadores de cada tema.
 */
export function referentesDe(p: Pensum, u: Unidad): Referentes {
  const arte = p.materia === 'Artística';
  const dba = u.dba.map((id) => {
    const texto = p.dba.find((x) => x.id === id)?.texto;
    if (!esDba(id)) return texto ?? id;
    return texto ? `DBA ${id}. ${texto}` : `DBA ${id}`;
  });
  const lenguajes = (u.lenguajes ?? []).map((x, i) => (i ? x.charAt(0).toLowerCase() + x.slice(1) : x)).join(', ');
  const ebc = arte
    ? [lenguajes && oracion(`Lenguajes: ${lenguajes}`), u.competencias && oracion(`Competencias: ${u.competencias}`)].filter((x): x is string => !!x)
    : p.grado === 0
      ? ['Transición no tiene Estándares Básicos de Competencias: se guía por los DBA de transición y las Bases curriculares de la educación inicial (MEN, 2017).']
      : (u.factores ?? []).map((f) => `${f.nombre}: ${f.texto}`);
  const fuente = arte
    ? 'Orientaciones del MEN para la educación artística.'
    : p.grado === 0
      ? 'DBA de transición (MEN, 2016).'
      : 'DBA (MEN, 2016) y Estándares Básicos de Competencias (MEN, 2006).';
  return {
    area: p.materia,
    grado: p.gradoNombre,
    dba,
    ebc,
    desempenos: u.desempenos.map(oracion),
    integral: textoIntegral(u),
    fuente: `${p.fuente}. ${fuente}`,
    ...(u.rutina ? { rutina: u.rutina.frase } : {}),
  };
}

// ---------------------------------------------------------------- Materia y grado elegidos

// El docente puede consultar y planear cualquier materia y grado, no solo la de sus grupos. Se
// recuerda en el aparato para que el armador y la Biblioteca abran en la misma.
const LLAVE = 'pc_docente_pensum_v1';
let elegida: string | null = (() => {
  try {
    const v = localStorage.getItem(LLAVE);
    return esIdCartilla(v) ? v : null;
  } catch {
    return null;
  }
})();
const oyentes = new Set<() => void>();

export function elegirPensum(id: string) {
  if (!esIdCartilla(id) || id === elegida) return;
  elegida = id;
  try {
    localStorage.setItem(LLAVE, id);
  } catch {
    // Sin almacenamiento: dura lo que dure la pestaña.
  }
  oyentes.forEach((f) => f());
}

/** La cartilla elegida para el pensum; si nunca eligió, la que trae (la de sus grupos). */
export function usePensumElegido(porDefecto: string): string {
  const v = useSyncExternalStore(
    (f) => {
      oyentes.add(f);
      return () => oyentes.delete(f);
    },
    () => elegida,
  );
  return v ?? porDefecto;
}
