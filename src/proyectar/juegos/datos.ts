// Datos de los juegos para proyectar: se arman solo con lo que ya trae la cartilla (palabras con dibujo y voz,
// unidades por periodo, pruebas y estrategias de la biblioteca). Aquí no hay vocabulario: si un tema no alcanza
// para un juego, ese juego simplemente no se ofrece.
import { TEMAS_INTRUSO } from './temasIntruso';
import { useEffect, useState } from 'react';
import { cargarIndice, cargarTema, type EntradaTema, type Indice, type TemaDoc } from '../../materiales/datos';
import { cargarPensum, type Pensum } from '../../pensum/datos';
import { rutaCartilla } from '../../cartillas';
import { cargarRepaso, type OpcionRepaso, type Repaso } from '../../repaso/datos';
import { rutaDibujo } from '../../dibujoColor';
import TEXTOS from './textos.json';

/** Una palabra con dibujo y voz de la cartilla. */
export interface Item {
  clave: string;
  texto: string;
  /** Traducción, si la cartilla la trae (inglés). */
  es: string;
  imagen: string;
  audio: string;
  tema: string;
}

/** Una pregunta de "escucha y señala" de la prueba de un tema. */
export interface Pregunta {
  tema: string;
  audio: string;
  opciones: { palabra: string; imagen: string }[];
  respuesta: number;
}

export interface Estrategia {
  id: string;
  nombre: string;
  materias: string[];
  grados: string;
  duracion: string;
  fases: { enactiva: string };
}

export type Alcance = 'tema' | 'periodo';
export type TipoJuego = 'ruleta' | 'bingo' | 'memoria' | 'secuencia' | 'carrera' | 'intruso' | 'semaforo';

export interface Contexto {
  cartilla: string;
  materia: string;
  grado: number;
  indice: Indice;
  tema: EntradaTema;
  /** Temas elegidos (uno solo o varios unidos con `+`). */
  temas: EntradaTema[];
  periodo?: number;
  temasPeriodo: EntradaTema[];
  /** Palabras del tema (o temas elegidos) y de todo el periodo (sin repetir). */
  items: Record<Alcance, Item[]>;
  preguntas: Record<Alcance, Pregunta[]>;
  docs: Map<string, TemaDoc>;
  /** Otros temas de la cartilla cargados aparte solo para el banco de intrusos (sin alterar el periodo). */
  otrosDocs?: Map<string, TemaDoc>;
  /** Repasos (ejercicios) de los temas cargados que ya los tienen. */
  repasos: Map<string, Repaso>;
  pensum?: Pensum;
  estrategias: Estrategia[];
}

/** Separa un identificador de tema simple (`a`) o compuesto (`a+b`) en ids únicos. */
export function partirTemas(temaParam: string): string[] {
  return [...new Set(temaParam.split(/[+\s]+/).map((s) => s.trim()).filter(Boolean))];
}

const MATERIAS: Record<string, string> = { matematicas: 'Matemáticas', espanol: 'Español', ingles: 'Inglés', artistica: 'Artística' };

export function gradoDe(cartilla: string): number {
  const g = Number(cartilla.split('-').pop());
  return Number.isFinite(g) ? g : 0;
}

/** «Transición a 3.°», «1.° a 5.°»: los grados (0 a 5) en que sirve una estrategia. */
export function gradosDe(texto: string): [number, number] {
  const partes = texto.split(' a ').map((p) => (/Transici/i.test(p) ? 0 : parseInt(p, 10)));
  const a = partes[0] ?? 0;
  return [a, partes[1] ?? a];
}

let estrategias: Promise<Estrategia[]> | null = null;
function cargarEstrategias(): Promise<Estrategia[]> {
  estrategias ??= fetch(`${import.meta.env.BASE_URL}biblioteca/estrategias.json`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((j: { estrategias: Estrategia[] }) => j.estrategias)
    .catch(() => {
      estrategias = null;
      return [] as Estrategia[];
    });
  return estrategias;
}

function itemsDe(doc: TemaDoc): Item[] {
  return doc.palabras
    .filter((p) => p.en && p.imagen)
    .map((p) => ({ clave: `${doc.id}:${p.en}`, texto: p.en, es: p.es ?? '', imagen: p.imagen, audio: p.audio, tema: doc.id }));
}

function preguntasDe(doc: TemaDoc): Pregunta[] {
  const res: Pregunta[] = [];
  for (const m of doc.materiales) {
    if (m.tipo !== 'prueba') continue;
    for (const b of m.bloques) {
      if (b.tipo !== 'item-prueba' || b.opciones.length < 3 || b.respuesta < 1 || b.respuesta > b.opciones.length) continue;
      if (b.opciones.some((o) => !o.imagen || !o.palabra)) continue;
      res.push({ tema: doc.id, audio: b.audio, opciones: b.opciones.map((o) => ({ palabra: o.palabra, imagen: o.imagen ?? '' })), respuesta: b.respuesta });
    }
  }
  return res;
}

const sinRepetir = <T,>(lista: T[], clave: (x: T) => string) => {
  const vistos = new Set<string>();
  return lista.filter((x) => (vistos.has(clave(x)) ? false : (vistos.add(clave(x)), true)));
};

const minuscula = (t: string) => t.trim().toLowerCase();
/** Ruta real del dibujo visible (resuelve equivalencias a .webp en dibujosColor.json). */
const dibujoReal = (src: string) => rutaDibujo('', src);
const conDibujoRealUnico = (items: Item[]) => sinRepetir(items, (i) => dibujoReal(i.imagen));

/** Palabras claras de un tema para el intruso, sin repetir palabra ni dibujo; vacío si el tema no está en la lista. */
function clarosDe(cartilla: string, doc: TemaDoc): Item[] {
  const palabras = new Set(TEMAS_INTRUSO[cartilla]?.[doc.id]?.palabras.map(minuscula) ?? []);
  return conDibujoRealUnico(sinRepetir(itemsDe(doc).filter((i) => palabras.has(minuscula(i.texto))), (i) => minuscula(i.texto)));
}

/** Intrusos posibles: palabras claras de temas de otro grupo que no repiten palabra, traducción ni dibujo visible. */
function ajenosPara(cartilla: string, doc: TemaDoc, fuentes: Iterable<[string, TemaDoc]>): Item[] {
  const lista = TEMAS_INTRUSO[cartilla] ?? {};
  const grupos = lista[doc.id]?.grupos ?? [];
  const todos = itemsDe(doc);
  const textos = new Set(todos.map((i) => minuscula(i.texto)));
  const traducciones = new Set(todos.filter((i) => i.es).map((i) => minuscula(i.es)));
  const dibujos = new Set(todos.map((i) => dibujoReal(i.imagen)));
  const candidatos: Item[] = [];
  for (const [o, d] of fuentes) if (o !== doc.id && lista[o] && !lista[o].grupos.some((g) => grupos.includes(g))) candidatos.push(...clarosDe(cartilla, d));
  return conDibujoRealUnico(sinRepetir(candidatos, (i) => minuscula(i.texto))).filter(
    (i) => !textos.has(minuscula(i.texto)) && !dibujos.has(dibujoReal(i.imagen)) && !(i.es && traducciones.has(minuscula(i.es))),
  );
}

const cache = new Map<string, Promise<Contexto | null>>();

export function cargarContexto(cartilla: string, temaId: string): Promise<Contexto | null> {
  const clave = `${cartilla}/${temaId}`;
  let p = cache.get(clave);
  if (!p) {
    p = construir(cartilla, temaId).catch((e) => {
      cache.delete(clave);
      throw e;
    });
    cache.set(clave, p);
  }
  return p;
}

async function construir(cartilla: string, temaId: string): Promise<Contexto | null> {
  const [indice, pensum, estr] = await Promise.all([cargarIndice(cartilla), cargarPensum(cartilla).catch(() => undefined), cargarEstrategias()]);
  const ids = partirTemas(temaId);
  const seleccionados = ids
    .map((id) => indice.temas.find((t) => t.id === id))
    .filter((t): t is EntradaTema => Boolean(t));
  if (seleccionados.length === 0) return null;
  const tema = seleccionados[0];
  const periodoDe = (t: EntradaTema): number | undefined => {
    if (!pensum) return undefined;
    const encontrado = t.unidad ? pensum.unidades.find((u) => u.id === t.unidad)?.periodo['4'] : undefined;
    return encontrado ?? (t.archivo ? 1 : undefined);
  };
  const periodo = seleccionados.map(periodoDe).find((p) => p !== undefined);
  const temasPeriodo = periodo === undefined ? seleccionados : indice.temas.filter((t) => periodoDe(t) === periodo && t.archivo);
  const docs = new Map<string, TemaDoc>();
  const repasos = new Map<string, Repaso>();
  const vistosCargar = new Set<string>();
  const aCargar = [...seleccionados, ...temasPeriodo].filter((t) => {
    if (!t.archivo || vistosCargar.has(t.id)) return false;
    vistosCargar.add(t.id);
    return true;
  });
  await Promise.all([
    ...aCargar.map(async (t) => {
      docs.set(t.id, await cargarTema(t, cartilla));
    }),
    // Sin repaso (o sin red para traerlo) el tema sigue: solo no se ofrecen los juegos que lo necesitan.
    ...aCargar.map(async (t) => {
      const r = await cargarRepaso(cartilla, t.id).catch(() => null);
      if (r) repasos.set(t.id, r);
    }),
  ]);
  const otrosDocs = new Map<string, TemaDoc>();
  const listaIntruso = TEMAS_INTRUSO[cartilla] ?? {};
  if ([...docs.keys()].some((id) => listaIntruso[id] && !listaIntruso[id].soloPresta)) {
    // Los demás temas de la lista se traen solo para sacar intrusos.
    const extras = indice.temas.filter((t) => t.archivo && !docs.has(t.id) && listaIntruso[t.id]);
    await Promise.all(
      extras.map(async (t) => {
        const d = await cargarTema(t, cartilla).catch(() => null);
        if (d) otrosDocs.set(t.id, d);
      }),
    );
  }
  const deSeleccionados = seleccionados.map((t) => docs.get(t.id)).filter((d): d is TemaDoc => Boolean(d));
  const deTodos = temasPeriodo.map((t) => docs.get(t.id)).filter((d): d is TemaDoc => Boolean(d));
  const clavePregunta = (p: Pregunta) => `${p.audio}|${p.opciones.map((o) => minuscula(o.palabra)).join(',')}`;
  const mat = cartilla.split('-')[0];
  return {
    cartilla,
    materia: MATERIAS[mat] ?? mat,
    grado: gradoDe(cartilla),
    indice,
    tema,
    temas: seleccionados,
    periodo,
    temasPeriodo,
    items: {
      tema: sinRepetir(deSeleccionados.flatMap(itemsDe), (i) => i.texto.toLowerCase()),
      periodo: sinRepetir(deTodos.flatMap(itemsDe), (i) => i.texto.toLowerCase()),
    },
    preguntas: {
      tema: sinRepetir(deSeleccionados.flatMap(preguntasDe), clavePregunta),
      periodo: sinRepetir(deTodos.flatMap(preguntasDe), clavePregunta),
    },
    docs,
    otrosDocs,
    repasos,
    pensum,
    estrategias: estr,
  };
}

export function useContexto(cartilla: string, tema: string) {
  const [estado, setEstado] = useState<{ clave: string; ctx?: Contexto | null; error?: boolean }>({ clave: '' });
  useEffect(() => {
    let vivo = true;
    const clave = `${cartilla}/${tema}`;
    cargarContexto(cartilla, tema).then(
      (ctx) => vivo && setEstado({ clave, ctx }),
      () => vivo && setEstado({ clave, error: true }),
    );
    return () => {
      vivo = false;
    };
  }, [cartilla, tema]);
  return (estado.clave === `${cartilla}/${tema}` ? estado : {}) as { ctx?: Contexto | null; error?: boolean };
}

/** Se queda con las palabras de dibujo propio (sin dos palabras con el mismo dibujo visible, que confundirían una pareja). */
export const conDibujoUnico = (items: Item[]) => conDibujoRealUnico(items);

export const barajar = <T,>(lista: T[]): T[] => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const rutaImagen = (cartilla: string, imagen: string) => rutaCartilla(cartilla) + imagen;

/** Palabras que usa el bingo: las mismas en la balotera y en los cartones (hasta 16, con dibujo propio). */
export const BINGO_MIN = 9;
export const BINGO_MAX = 16;
export const MEMORIA_MIN = 6;
export const MEMORIA_MAX = 8;

export interface Oferta {
  tipo: TipoJuego;
  alcance: Alcance;
}

/** Menor alcance con material suficiente: el tema, y si no alcanza, todo el periodo. */
function alcanceCon(ctx: Contexto, hay: (a: Alcance) => boolean): Alcance | null {
  if (hay('tema')) return 'tema';
  if (ctx.periodo !== undefined && ctx.temasPeriodo.length > 1 && hay('periodo')) return 'periodo';
  return null;
}

export function bingoItems(ctx: Contexto, a: Alcance): Item[] {
  const unicos = conDibujoRealUnico(ctx.items[a]);
  if (unicos.length <= BINGO_MAX) return unicos;
  const porTema = new Map<string, Item[]>();
  for (const it of unicos) {
    const lista = porTema.get(it.tema) ?? [];
    lista.push(it);
    porTema.set(it.tema, lista);
  }
  const colas = [...porTema.values()];
  if (colas.length <= 1) return unicos.slice(0, BINGO_MAX);
  const res: Item[] = [];
  let idx = 0;
  while (res.length < BINGO_MAX) {
    let agrego = false;
    for (const cola of colas) {
      if (idx < cola.length) {
        res.push(cola[idx]);
        agrego = true;
        if (res.length >= BINGO_MAX) break;
      }
    }
    if (!agrego) break;
    idx++;
  }
  return res;
}
export function memoriaItems(ctx: Contexto, a: Alcance) {
  return conDibujoUnico(ctx.items[a]);
}

/** Comprueba si el contexto tiene material suficiente para un juego y alcance dados. */
export function tieneMaterial(ctx: Contexto, tipo: Exclude<TipoJuego, 'carrera'>, a: Alcance): boolean {
  switch (tipo) {
    case 'ruleta':
      return ctx.items[a].length >= 3 && retosPara(ctx).length >= 3;
    case 'bingo':
      return bingoItems(ctx, a).length >= BINGO_MIN;
    case 'memoria':
      return memoriaItems(ctx, a).length >= MEMORIA_MIN;
    case 'secuencia':
      return secuencias(ctx, a).length > 0;
    case 'intruso':
      return gruposIntruso(ctx, a).length > 0;
    case 'semaforo':
      return preguntasSemaforo(ctx, a).length >= SEMAFORO_MINIMO;
  }
}

/** Los juegos que este tema sí da para ofrecer. Sin material seguro, no se ofrece. */
export function ofertas(ctx: Contexto): Oferta[] {
  const orden: Exclude<TipoJuego, 'carrera'>[] = ['ruleta', 'bingo', 'memoria', 'secuencia', 'intruso', 'semaforo'];
  const res: Oferta[] = [];
  for (const tipo of orden) {
    const a = alcanceCon(ctx, (alc) => tieneMaterial(ctx, tipo, alc));
    if (a) res.push({ tipo, alcance: a });
  }
  return res;
}

// ---------------------------------------------------------------- Intruso, Semáforo y Secuencia

export const INTRUSO_RONDAS = 5;
export const SEMAFORO_RONDAS = 5;
/** Con un solo tema suele haber 3 o 4 preguntas: alcanza para una partida corta. */
const SEMAFORO_MINIMO = 3;
export const SECUENCIA_RONDAS = 5;

/** Temas que entran en el alcance: los elegidos, o todos los del periodo. */
const idsDe = (ctx: Contexto, a: Alcance) => (a === 'tema' ? ctx.temas.map((t) => t.id) : ctx.temasPeriodo.map((t) => t.id));
const ejerciciosDe = (ctx: Contexto, a: Alcance) =>
  idsDe(ctx, a).flatMap((id) => (ctx.repasos.get(id)?.ejercicios ?? []).map((e) => ({ ...e, id: `${id}/${e.id}` })));

export const nombreTema = (ctx: Contexto, id: string) => ctx.indice.temas.find((t) => t.id === id)?.nombre ?? id;

export interface GrupoIntruso {
  tema: string;
  nombre: string;
  /** Palabras del tema, sin repetir palabra ni dibujo. */
  propios: Item[];
  /** Palabras de otros temas que no comparten palabra, traducción ni dibujo con ninguna del tema. */
  ajenos: Item[];
}

/** Temas de la lista que pueden dar una ronda: 3 palabras claras o más con dibujo distinto y otro tema de dónde sacar el intruso. */
export function gruposIntruso(ctx: Contexto, a: Alcance): GrupoIntruso[] {
  const fuentes: [string, TemaDoc][] = [...ctx.docs.entries(), ...(ctx.otrosDocs?.entries() ?? [])];
  return idsDe(ctx, a).flatMap((id) => {
    const doc = ctx.docs.get(id);
    if (!doc) return [];
    const enLista = TEMAS_INTRUSO[ctx.cartilla]?.[id];
    if (!enLista || enLista.soloPresta) return [];
    const propios = clarosDe(ctx.cartilla, doc);
    if (propios.length < 3) return [];
    const ajenos = ajenosPara(ctx.cartilla, doc, fuentes);
    return ajenos.length ? [{ tema: id, nombre: nombreTema(ctx, id), propios, ajenos }] : [];
  });
}

/** Lo que se propone como respuesta en el semáforo: una palabra, unos dibujos o ambos. */
export interface Propuesta {
  texto?: string | undefined;
  dibujos?: string[] | undefined;
}

export interface PreguntaSemaforo {
  id: string;
  pregunta: string;
  /** En `completar` lleva `___` donde va la respuesta propuesta. */
  frase?: string | undefined;
  completar: boolean;
  dibujos: string[];
  tachados: number;
  corte?: number | undefined;
  correcta: Propuesta;
  equivocadas: Propuesta[];
  pista: string;
  pista2?: string | undefined;
  explica?: string | undefined;
}

const claveOpcion = (o: OpcionRepaso) => `${minuscula(o.texto ?? '')}|${(o.dibujos ?? []).map(dibujoReal).join(',')}`;
const mostrable = (o: OpcionRepaso) => Boolean(o.texto?.trim() || o.dibujos?.length);

/** Preguntas de escoger que comparan las opciones ocultas entre sí (sin conjunto de referencia en la pregunta). */
function esComparativaSinReferencia(pregunta: string, frase?: string): boolean {
  // Si la frase muestra explícitamente el conjunto completo (p. ej. "12, 45, 23"), sí hay referencia visible.
  if (frase && /[,;·]/.test(frase)) return false;
  const p = minuscula(pregunta);
  // Con referencia explícita («mayor que 16», «más de 3 lados», «más grande que…», «antes de…», «después de…»), sí se puede juzgar con una sola opción.
  if (/\b(?:mayor|menor|más|mas|menos)\s+(?:de\s+\d|que\b)/.test(p)) return false;
  if (/\b(?:más|mas|menos)\s+[a-záéíóúüñ]+\s+que\b/.test(p)) return false;
  if (/\b(?:antes|después|despues)\s+de(?:l)?\b/.test(p)) return false;
  return (
    /\b(?:el|la|los|las)\s+(?:mayor|menor|más|mas|menos|primer[oa]?|últim[oa]|ultim[oa])\b/.test(p) ||
    /\b(?:es|son|está|esta|están|estan)\s+(?:mayor|menor|mayores|menores|más|mas|menos)\b/.test(p) ||
    /\b(?:hay|tiene|tienen|pesa|pesan|mide|miden|dura|duran|vale|valen|cuesta|cuestan)\s+(?:más|mas|menos)\b/.test(p) ||
    /\b(?:va|viene|ocurre|pasa|sucede|sigue|queda)\s+(?:primero|primera|antes|después|despues|al\s+final|últim[oa]|ultim[oa])\b/.test(p) ||
    /\b(?:mayor|menor)\s+de\s+tod[ao]s\b/.test(p) ||
    /\bde\s+est[ao]s\b.*\b(?:más|mas|menos|mayor|menor)\b/.test(p)
  );
}

/** Ejercicios `escoger` y `completar` del repaso que se entienden con una sola respuesta a la vista. */
export function preguntasSemaforo(ctx: Contexto, a: Alcance): PreguntaSemaforo[] {
  const res: PreguntaSemaforo[] = [];
  for (const e of ejerciciosDe(ctx, a)) {
    if (e.tipo !== 'escoger' && e.tipo !== 'completar') continue;
    // Lo que solo se oye, lo que compara tamaños o lo que compara opciones ocultas no se entiende con una sola a la vista.
    if (e.oye || e.opciones.some((o) => o.tam)) continue;
    if (e.tipo === 'escoger' && esComparativaSinReferencia(e.pregunta, e.frase)) continue;
    const completar = e.tipo === 'completar';
    const buena = e.opciones[e.correcta];
    if (!buena || !mostrable(buena) || (completar && (!buena.texto?.trim() || !e.frase?.includes('___')))) continue;
    const malas = sinRepetir(
      e.opciones.filter((o, k) => k !== e.correcta && mostrable(o) && claveOpcion(o) !== claveOpcion(buena) && (!completar || Boolean(o.texto?.trim()))),
      claveOpcion,
    );
    if (!malas.length) continue;
    const aPropuesta = (o: OpcionRepaso): Propuesta => ({ texto: o.texto?.trim() || undefined, dibujos: o.dibujos?.length ? o.dibujos : undefined });
    res.push({
      id: e.id,
      pregunta: e.pregunta,
      frase: e.frase,
      completar,
      dibujos: e.dibujos ?? [],
      tachados: e.tachados ?? 0,
      corte: e.corte,
      correcta: aPropuesta(buena),
      equivocadas: malas.map(aPropuesta),
      pista: e.pista,
      pista2: e.pista2,
      explica: e.explica,
    });
  }
  return sinRepetir(res, (p) => p.id);
}

export interface PiezaSecuencia {
  /** Para comparar: dos piezas con la misma clave se ven iguales. */
  clave: string;
  texto?: string | undefined;
  dibujo?: string | undefined;
}

export interface Secuencia {
  id: string;
  pregunta: string;
  dibujos: string[];
  /** Sílabas o letras que arman una palabra: van pegadas, sin espacio. */
  junto: boolean;
  piezas: PiezaSecuencia[];
  pista: string;
  pista2?: string | undefined;
  explica?: string | undefined;
}

/** Se puede preguntar por la pieza `k` si quedan 3 o más y hay dos piezas distintas de ella entre las que faltan. */
export function huecoPosible(piezas: PiezaSecuencia[], k: number): boolean {
  if (k < 1 || piezas.length - k < 3) return false;
  return new Set(piezas.slice(k + 1).map((p) => p.clave).filter((c) => c !== piezas[k].clave)).size >= 2;
}

/** El próximo hueco desde `desde` (las piezas de antes entran solas); -1 si ya se completa sola. */
export function proximoHueco(piezas: PiezaSecuencia[], desde: number): number {
  for (let k = Math.max(1, desde); piezas.length - k >= 3; k++) if (huecoPosible(piezas, k)) return k;
  return -1;
}

const CONECTOR_COORD = /^(?:y|e|o|u|con|and|or|with)$/i;

/** Oraciones o listas de 5+ piezas con conector coordinante y sin modelo entre comillas pueden tener dos opciones válidas en un hueco intermedio. */
function esCoordinadaAmbigua(pregunta: string, piezas: PiezaSecuencia[], junto: boolean): boolean {
  if (junto || piezas.length < 5 || pregunta.includes('«')) return false;
  for (let c = 2; c <= piezas.length - 2; c++) {
    const txt = piezas[c].texto?.trim();
    if (txt && CONECTOR_COORD.test(txt) && piezas[c - 1].texto && piezas[c + 1].texto) return true;
  }
  return false;
}

/** Ejercicios `ordenar` de 4 piezas o más que dan al menos un hueco con tres opciones distintas. */
export function secuencias(ctx: Contexto, a: Alcance): Secuencia[] {
  const res: Secuencia[] = [];
  for (const e of ejerciciosDe(ctx, a)) {
    if (e.tipo !== 'ordenar' || e.oye || e.piezas.length < 4) continue;
    const piezas = e.piezas.map((p, i): PiezaSecuencia => {
      const cara = e.caras?.[i];
      const texto = cara?.texto ?? (cara?.dibujo ? undefined : p);
      const dibujo = cara?.dibujo;
      return { clave: texto ? `t:${minuscula(texto)}` : `d:${dibujo ? dibujoReal(dibujo) : p}`, texto, dibujo };
    });
    if (esCoordinadaAmbigua(e.pregunta, piezas, Boolean(e.junto))) continue;
    if (proximoHueco(piezas, 1) < 0) continue;
    res.push({ id: e.id, pregunta: e.pregunta, dibujos: e.dibujos ?? [], junto: Boolean(e.junto), piezas, pista: e.pista, pista2: e.pista2, explica: e.explica });
  }
  return sinRepetir(res, (s) => s.id);
}

/** Verdadero o falso al azar, sin más de dos iguales seguidas. */
export function verdades(n: number): boolean[] {
  const res: boolean[] = [];
  for (let i = 0; i < n; i++) {
    let v = Math.random() < 0.5;
    if (i >= 2 && res[i - 1] === res[i - 2] && res[i - 1] === v) v = !v;
    res.push(v);
  }
  return res;
}

/**
 * Qué opción equivocada se descarta en la segunda ayuda, sin dejar la respuesta sola: si quedan dos o más
 * equivocadas sin tocar, una de ellas; si no, la que se acaba de tocar (el salón ya sabe que no era).
 */
export function aDescartar<T>(equivocadas: T[], tocadas: T[], ultima: T): T {
  const sinTocar = equivocadas.filter((x) => !tocadas.includes(x));
  return sinTocar.length >= 2 ? barajar(sinTocar)[0] : ultima;
}

export interface Reto {
  id: string;
  estrategia: string;
  texto: string;
}

/** Retos de la ruleta cuya estrategia de la biblioteca sirve a la materia y al grado de esta cartilla. */
export function retosPara(ctx: Contexto): (Reto & { nombre: string })[] {
  const buenas = new Map(
    ctx.estrategias
      .filter((e) => e.materias.includes(ctx.materia) && ctx.grado >= gradosDe(e.grados)[0] && ctx.grado <= gradosDe(e.grados)[1])
      .map((e) => [e.id, e.nombre]),
  );
  return (TEXTOS.retos as Reto[]).filter((r) => buenas.has(r.estrategia)).map((r) => ({ ...r, nombre: buenas.get(r.estrategia) ?? '' }));
}
