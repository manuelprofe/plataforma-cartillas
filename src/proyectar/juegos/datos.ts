// Datos de los juegos para proyectar: se arman solo con lo que ya trae la cartilla (palabras con dibujo y voz,
// unidades por periodo, pruebas y estrategias de la biblioteca). Aquí no hay vocabulario: si un tema no alcanza
// para un juego, ese juego simplemente no se ofrece.
import { useEffect, useState } from 'react';
import { cargarIndice, cargarTema, type EntradaTema, type Indice, type TemaDoc } from '../../materiales/datos';
import { cargarPensum, type Pensum } from '../../pensum/datos';
import { rutaCartilla } from '../../cartillas';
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
  periodo?: number;
  temasPeriodo: EntradaTema[];
  /** Palabras del tema y de todo el periodo (sin repetir). */
  items: Record<Alcance, Item[]>;
  preguntas: Record<Alcance, Pregunta[]>;
  docs: Map<string, TemaDoc>;
  pensum?: Pensum;
  estrategias: Estrategia[];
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
  const tema = indice.temas.find((t) => t.id === temaId);
  if (!tema) return null;
  const periodoDe = (t: EntradaTema) => pensum?.unidades.find((u) => u.id === t.unidad)?.periodo['4'];
  const periodo = periodoDe(tema);
  const temasPeriodo = periodo === undefined ? [tema] : indice.temas.filter((t) => periodoDe(t) === periodo && t.archivo);
  const docs = new Map<string, TemaDoc>();
  await Promise.all(
    (temasPeriodo.some((t) => t.id === tema.id) ? temasPeriodo : [tema, ...temasPeriodo]).filter((t) => t.archivo).map(async (t) => {
      docs.set(t.id, await cargarTema(t, cartilla));
    }),
  );
  const delTema = docs.get(tema.id);
  const deTodos = temasPeriodo.map((t) => docs.get(t.id)).filter((d): d is TemaDoc => Boolean(d));
  const mat = cartilla.split('-')[0];
  return {
    cartilla,
    materia: MATERIAS[mat] ?? mat,
    grado: gradoDe(cartilla),
    indice,
    tema,
    periodo,
    temasPeriodo,
    items: {
      tema: delTema ? sinRepetir(itemsDe(delTema), (i) => i.texto.toLowerCase()) : [],
      periodo: sinRepetir(deTodos.flatMap(itemsDe), (i) => i.texto.toLowerCase()),
    },
    preguntas: { tema: delTema ? preguntasDe(delTema) : [], periodo: deTodos.flatMap(preguntasDe) },
    docs,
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

/** Se queda con las palabras de dibujo propio (sin dos palabras con el mismo dibujo, que confundirían una pareja). */
export const conDibujoUnico = (items: Item[]) => sinRepetir(items, (i) => i.imagen);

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

export function bingoItems(ctx: Contexto, a: Alcance) {
  return ctx.items[a].slice(0, BINGO_MAX);
}
export function memoriaItems(ctx: Contexto, a: Alcance) {
  return conDibujoUnico(ctx.items[a]);
}

/** Los juegos que este tema sí da para ofrecer. Sin material seguro, no se ofrece. */
export function ofertas(ctx: Contexto): Oferta[] {
  const res: Oferta[] = [];
  const r = alcanceCon(ctx, (a) => ctx.items[a].length >= 3 && retosPara(ctx).length >= 3);
  if (r) res.push({ tipo: 'ruleta', alcance: r });
  const b = alcanceCon(ctx, (a) => bingoItems(ctx, a).length >= BINGO_MIN);
  if (b) res.push({ tipo: 'bingo', alcance: b });
  const m = alcanceCon(ctx, (a) => memoriaItems(ctx, a).length >= MEMORIA_MIN);
  if (m) res.push({ tipo: 'memoria', alcance: m });
  return res;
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
