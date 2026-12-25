// Repaso corto de un tema: ejercicios que llegan como datos del paquete de la cartilla
// (public/cartillas/<id>/repasos/<tema>.json). El motor no sabe de grados ni de materias.
import { jsonConComillas } from '../comillas';
import { rutaCartilla } from '../cartillas';

const ES = 'es-CO';
/** Lo que se dice: el texto y el idioma de la voz. */
export type Frase = [texto: string, idioma: string];

/**
 * Parte una frase para que cada voz diga lo suyo. En las cartillas de inglés, lo que va entre «» suena en inglés;
 * si la pregunta pide armar, ordenar o completar, esas comillas traen el significado y se quedan en español.
 */
export function porIdiomas(texto: string, idioma = ES): Frase[] {
  if (idioma.startsWith('es') || !texto.includes('«') || /^(Arma|Ordena|Completa:)/.test(texto)) return [[texto, ES]];
  return texto
    .split(/[«»]/)
    .map((t, k): Frase => [t.trim(), k % 2 ? idioma : ES])
    .filter(([t]) => /[\p{L}\d]/u.test(t));
}

export interface OpcionRepaso {
  /** Sin texto, la tarjeta es solo dibujo (para quien todavía no lee) y `voz` dice qué es. */
  texto?: string;
  dibujos?: string[];
  voz?: string;
  /** Para comparar tamaños con el mismo dibujo. */
  tam?: 'grande' | 'pequeno';
}

interface Comun {
  id: string;
  /** Qué se practica; sirve para saber qué conviene volver a ver. */
  habilidad: string;
  pregunta: string;
  dibujos?: string[];
  /** Primera ayuda, al fallar o al pedirla. Nunca dice la respuesta. */
  pista: string;
  /** Ayuda más concreta si vuelve a fallar. En ordenar y unir la arma el juego, según lo que lleve el niño. */
  pista2?: string;
  explica?: string;
  /** Se dice después de la pregunta, sin mostrarse escrito. */
  oye?: string;
  /** Al acertar no se dice la respuesta (son dibujos sin nombre). */
  mudo?: boolean;
  /** La frase se ve y no se dice (una cuenta en cifras). */
  mudaFrase?: boolean;
  /** Los últimos dibujos de la pregunta van tachados (restas). */
  tachados?: number;
  /** Tras tantos dibujos se deja un espacio (los dos grupos de una suma). */
  corte?: number;
}

export type Ejercicio = Comun &
  (
    | { tipo: 'escoger'; frase?: string; opciones: OpcionRepaso[]; correcta: number }
    /** `frase` lleva `___` donde falta la palabra. */
    | { tipo: 'completar'; frase: string; opciones: OpcionRepaso[]; correcta: number }
    /** `piezas` en el orden correcto; `junto` arma una palabra con sílabas o letras. */
    /** `caras` cambia lo que se ve en cada pieza (cifra o dibujo) y `sobran` son piezas de más que confunden. */
    | { tipo: 'ordenar'; piezas: string[]; junto?: boolean; caras?: { texto?: string; dibujo?: string }[]; sobran?: string[] }
    /** Una página de cuento, o algo para decir en voz alta: se mira, se oye y se sigue. No se califica. */
    | { tipo: 'pagina'; frase?: string }
    /** Con `oir`, a la izquierda suena la palabra y a la derecha va solo el dibujo. */
    | { tipo: 'unir'; oir?: boolean; parejas: { a: string; dibujo?: string; b: string; dibujoB?: string }[] }
  );

/** Explicación de una palabra clave para su lámina; en `ejemplo`, lo que va entre [corchetes] se resalta. */
export interface Explicacion {
  que: string;
  ejemplo: string;
  ejemploEs?: string;
  dibujos: string[];
}

export interface Repaso {
  tema: string;
  nombre: string;
  /** Idioma en que suenan frases, opciones y piezas; las preguntas siempre van en español. */
  idioma?: string;
  palabras?: Record<string, Explicacion>;
  ejercicios: Ejercicio[];
}

/** Lo que deja cada ejercicio: con esto una tarea se puede medir sin guardar nada del niño aquí. */
export interface ResultadoEjercicio {
  id: string;
  habilidad: string;
  aLaPrimera: boolean;
  fallos: number;
  pidioPista: boolean;
}

/** Mismo par que ya guardan las tareas en `tareas_resultados`: aciertos (a la primera) de un total. */
export interface ResultadoRepaso {
  aciertos: number;
  total: number;
  ejercicios: ResultadoEjercicio[];
}

export function resumir(ejercicios: ResultadoEjercicio[]): ResultadoRepaso {
  return { aciertos: ejercicios.filter((e) => e.aLaPrimera).length, total: ejercicios.length, ejercicios };
}

let catalogo: Promise<Record<string, string[]>> | null = null;

/** Temas de una cartilla que ya tienen repaso. Sin red, ninguno. */
export async function temasConRepaso(cartilla: string): Promise<string[]> {
  catalogo ??= fetch(`${import.meta.env.BASE_URL}cartillas/repasos.json`).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
  try {
    return (await catalogo)[cartilla] ?? [];
  } catch {
    catalogo = null;
    return [];
  }
}

/** Una tarea de repaso guarda solo a qué tema va, «cartilla/tema»: el contenido vive en la página. */
export function temaDeTarea(items: unknown): { cartilla: string; tema: string } | null {
  const m = Array.isArray(items) ? /^([a-z]+-[0-5])\/([a-z0-9-]{1,40})$/.exec(String(items[0])) : null;
  return m ? { cartilla: m[1], tema: m[2] } : null;
}

/** Temas con repaso de una cartilla, con el nombre que ve el docente y en el orden del año. */
export async function temasRepaso(cartilla: string): Promise<{ id: string; nombre: string }[]> {
  const con = await temasConRepaso(cartilla);
  if (!con.length) return [];
  const r = await fetch(`${rutaCartilla(cartilla)}materiales/indice.json`);
  if (!r.ok) throw new Error(String(r.status));
  const { temas } = (await r.json()) as { temas: { id: string; nombre: string }[] };
  return temas.filter((t) => con.includes(t.id)).map((t) => ({ id: t.id, nombre: t.nombre }));
}

/** Trae de una vez los dibujos de un repaso o de unas láminas: al pasar de pantalla ya están, aunque el internet falle. */
export function traerDibujos(rutas: Iterable<string | undefined>) {
  for (const r of new Set(rutas)) if (r) new Image().src = r;
}

/** Los dibujos que usa un ejercicio. */
export const dibujosDe = (e: Ejercicio): (string | undefined)[] => [
  ...(e.dibujos ?? []),
  ...('opciones' in e ? e.opciones.flatMap((o) => o.dibujos ?? []) : []),
  ...('caras' in e ? (e.caras?.map((c) => c.dibujo) ?? []) : []),
  ...('parejas' in e ? e.parejas.flatMap((p) => [p.dibujo, p.dibujoB]) : []),
];

/** Con esta vista queda marcado, en el avance del niño, que terminó el repaso de un tema. */
export const vistaRepaso = (cartilla: string, tema: string) => `repaso-${cartilla}-${tema}`;

export async function cargarRepaso(cartilla: string, tema: string): Promise<Repaso | null> {
  if (!(await temasConRepaso(cartilla)).includes(tema)) return null;
  const r = await fetch(`${rutaCartilla(cartilla)}repasos/${tema}.json`);
  return r.ok ? jsonConComillas<Repaso>(r) : null;
}
