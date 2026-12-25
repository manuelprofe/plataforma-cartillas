// Tipos y carga de los materiales del docente (esqueleto §4). Los materiales son datos del
// paquete de la cartilla (public/cartillas/<id>/materiales/*.json, generados por
// herramientas/materiales_a_json.py desde docs/pedagogia/materiales/*.md). No tocan el
// almacenamiento ni Supabase: solo leen el paquete. Los usan el docente y el telón de proyectar.

import { jsonConComillas } from '../comillas';
import { useSyncExternalStore } from 'react';
import { CARTILLA_PREDETERMINADA, esIdCartilla, rutaCartilla } from '../cartillas';
import { actividadPorId, armarHojaActividad, parsearIdHojaActividad } from '../armador/hojaActividad';
import ranurasJson from './ranuras.json';

// ---------------------------------------------------------------- Cartilla que se está viendo

// El docente ve los materiales de una cartilla a la vez: la de su grupo, o la que elija si tiene
// grupos de cartillas distintas. Se recuerda en el aparato para que Proyectar (otra pestaña) abra
// la misma, y si aún no hay elección guardada se parte de la cartilla del grupo del docente.
const LLAVE_CARTILLA = 'pc_docente_cartilla_v1';
const LLAVE_GRUPOS_CARTILLAS = 'pc_docente_cartillas_grupo_v1';
const LLAVE_LECTURA_DOCENTE = 'pc_docente_lectura_v1';

function leerCartillasGrupos(): string[] {
  try {
    const crudo = localStorage.getItem(LLAVE_GRUPOS_CARTILLAS);
    if (crudo) {
      const lista = JSON.parse(crudo) as unknown;
      if (Array.isArray(lista)) {
        const unicas = [...new Set(lista.filter(esIdCartilla))];
        if (unicas.length > 0) return unicas;
      }
    }
    // Respaldo: si aún no se guardó la lista aparte, lee solo el id de cartilla de los grupos en caché.
    const lectura = JSON.parse(localStorage.getItem(LLAVE_LECTURA_DOCENTE) ?? '{}') as {
      grupos?: { cartilla_id?: unknown }[];
    };
    if (Array.isArray(lectura.grupos)) {
      return [...new Set(lectura.grupos.map((g) => g?.cartilla_id).filter(esIdCartilla))];
    }
  } catch {
    // Sin almacenamiento o formato distinto.
  }
  return [];
}

let actual = (() => {
  try {
    const v = localStorage.getItem(LLAVE_CARTILLA);
    if (esIdCartilla(v)) return v;
    const delGrupo = leerCartillasGrupos()[0];
    if (delGrupo) return delGrupo;
  } catch {
    // Sin almacenamiento.
  }
  return CARTILLA_PREDETERMINADA;
})();
const oyentes = new Set<() => void>();

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (ev) => {
    if (ev.key !== LLAVE_CARTILLA) return;
    const siguiente = esIdCartilla(ev.newValue)
      ? ev.newValue
      : (leerCartillasGrupos()[0] ?? CARTILLA_PREDETERMINADA);
    if (siguiente !== actual) {
      actual = siguiente;
      oyentes.forEach((f) => f());
    }
  });
}

export const cartillaMateriales = () => actual;
/** Ruta (con barra final) del paquete de la cartilla que se está viendo. */
export const base = () => rutaCartilla(actual);

/** Cartillas de los grupos del docente (solo ids, sin datos personales ni del colegio). */
export const cartillasGruposDocente = (): string[] => leerCartillasGrupos();

/** Guarda los ids de cartilla de los grupos del docente para priorizarlos sin exponer datos en el telón. */
export function guardarCartillasGrupos(ids: string[]) {
  const unicas = [...new Set(ids.filter(esIdCartilla))];
  try {
    if (unicas.length > 0) localStorage.setItem(LLAVE_GRUPOS_CARTILLAS, JSON.stringify(unicas));
    else localStorage.removeItem(LLAVE_GRUPOS_CARTILLAS);
    const guardada = localStorage.getItem(LLAVE_CARTILLA);
    if (!esIdCartilla(guardada) && unicas[0] && unicas[0] !== actual) {
      actual = unicas[0];
      oyentes.forEach((f) => f());
    }
  } catch {
    // Sin almacenamiento: dura lo que dure la pestaña.
  }
}

export function olvidarCartillasGrupos() {
  try {
    localStorage.removeItem(LLAVE_GRUPOS_CARTILLAS);
  } catch {
    // Nada que borrar.
  }
}

export function elegirCartillaMateriales(id: string) {
  if (!esIdCartilla(id) || id === actual) return;
  actual = id;
  try {
    localStorage.setItem(LLAVE_CARTILLA, id);
  } catch {
    // Sin almacenamiento: dura lo que dure la pestaña.
  }
  oyentes.forEach((f) => f());
}

export function useCartillaMateriales(): string {
  return useSyncExternalStore(
    (f) => {
      oyentes.add(f);
      return () => oyentes.delete(f);
    },
    () => actual,
  );
}

export interface Palabra {
  tipo: 'palabra';
  palabra: string;
  es: string;
  suena: string;
  audio: string;
  imagen: string;
  /** Segunda imagen de la lámina: el objeto (colores) o la mano (números). */
  apoyo?: string;
  /** Numeral: la lámina dibuja esa cantidad de estrellas. */
  cantidad?: number;
  alt?: string;
}

/** Una línea de la letra con el segundo en que empieza (canciones/<tema>.letra.json). */
export interface LineaLetra {
  t: number;
  seccion: string;
  texto: string;
}

export interface Enlace {
  id: string;
  texto: string;
}

export interface Opcion {
  palabra: string;
  /** Falta cuando la opción solo se lee. */
  imagen?: string;
  apoyo?: string;
  cantidad?: number;
  /** Lo que lee el niño cuando no es la palabra misma: un número, una palabra sin su tilde. */
  texto?: string;
}

export type Ver = 'dibujo' | 'texto' | 'ambos';

/** Lo escrito en una opción de la evaluación. */
export const textoOpcion = (o: Opcion) => o.texto ?? o.palabra;

/** Si las opciones llevan escrito lo que son. */
export const verTexto = (ver: Ver | undefined) => ver === 'texto' || ver === 'ambos';

/** Si la pregunta también se ve escrita: cuando el niño ya lee, menos en inglés, donde se trata de oírla. */
export const leePregunta = (ver: Ver | undefined, cartilla = '') => Boolean(ver) && !cartilla.startsWith('ingles');

export interface ItemImagen {
  imagen?: string;
  palabra?: string;
  apoyo?: string;
  cantidad?: number;
}

interface Comun {
  /** `docente`: solo en la pantalla y la hoja del docente; nunca se proyecta ni va en la hoja del niño. */
  solo?: 'docente';
}

export type Bloque = Comun &
  (
    | { tipo: 'titulo'; texto: string; nivel?: number }
    | { tipo: 'parrafo'; texto: string }
    | { tipo: 'lista'; items: string[] }
    | { tipo: 'tabla'; columnas: string[]; filas: string[][] }
    | { tipo: 'consigna'; iconos: string[]; texto: string; audio?: string }
    | Palabra
    | { tipo: 'momento'; minutos: number; momento: string; ritmo: string; material: string; observar: string; sinProyector: string; enlaces?: Enlace[]; fase?: Fase }
    | {
        tipo: 'item-prueba';
        numero: number;
        fila: string;
        objetivo: string;
        audio: string;
        opciones: Opcion[];
        respuesta: number;
        /**
         * Para quien ya lee: la pregunta va escrita y cada opción muestra el dibujo, el texto o los dos. Sin este
         * campo la hoja lleva solo dibujos y el docente lee la pregunta.
         */
        ver?: Ver;
        /** La palabra que el niño debe leer: se ve escrita en grande y no se dice. */
        leer?: string;
        /** Cómo decir la pregunta (con voz brava, despacio). Solo la ve el docente. */
        nota?: string;
      }
    | { tipo: 'imagenes'; titulo?: string; columnas: number; items: ItemImagen[]; etiquetas: boolean; recortable?: boolean }
    /** Dibujo grande de trabajo de una ficha: trae lo que la consigna pide trazar, completar, contar o recortar. */
    | { tipo: 'lienzo'; imagen: string; alt: string }
    | { tipo: 'guion'; texto: string }
    | { tipo: 'clave'; texto: string }
    | { tipo: 'casillas'; columnas: string[]; filas: string[] }
    | { tipo: 'nota'; id: string; texto: string; etiqueta: string }
    | { tipo: 'hueco'; titulo: string; trae: string[]; imprime?: boolean }
    | { tipo: 'cancion'; audio: string; ingles: string[]; lineas: LineaLetra[] }
  );

/** Momento de la clase en el formato del planeador. Si el contenido no lo dice, se deduce. */
export type Fase = 'inicio' | 'desarrollo' | 'cierre';

/**
 * Referentes de un planeador (los pone el contenido, con su fuente): área y grado para el
 * encabezado, DBA y estándares (EBC) citados del MEN, los desempeños de la clase y la formación integral.
 */
export interface Referentes {
  area?: string;
  grado?: string;
  dba?: string[];
  ebc?: string[];
  desempenos?: string[];
  /** Competencia ciudadana o socioemocional que se trabaja con el tema. */
  integral?: string;
  /** Inglés: la pregunta y la respuesta con que empieza cada clase del periodo. */
  rutina?: string;
  fuente?: string;
}

/** Cómo se llaman las dos primeras filas: Artística no tiene DBA ni Estándares Básicos, sino orientaciones del MEN. */
export const rotulosReferentes = (r: Pick<Referentes, 'area'>) =>
  r.area === 'Artística' ? { dba: 'Orientaciones del MEN', ebc: 'Lenguajes y competencias' } : { dba: 'DBA', ebc: 'Estándares (EBC)' };

export interface Impresion {
  nombre: string;
  /** Solo estos tipos de bloque (por omisión, todos). */
  incluye?: string[];
  /** Tipos de bloque (o `docente`, o `objetivo`) que esta hoja no muestra. */
  oculta?: string[];
  copias?: number;
  formato?: 'carta' | 'media-carta';
}

export interface Material {
  id: string;
  tipo: 'guia' | 'planeador' | 'laminas' | 'ficha' | 'decir' | 'prueba' | 'caritas' | 'casa' | 'cancion';
  /** La traen los materiales de la cartilla; las planeaciones que arma el docente, no. */
  cartilla?: string;
  tema: string;
  titulo: string;
  subtitulo: string;
  privacidad: 'publico' | 'con-datos';
  formatos: { proyectar: 'todo' | 'solo-consignas' | 'no'; imprimir: 'carta' | 'media-carta'; copias: number };
  impresiones?: Impresion[];
  editable?: string[];
  avisoColor?: string;
  /** Solo planeadores: lo que va en las filas de referentes del formato. */
  referentes?: Referentes;
  /** Planeación armada por el docente: ya trae su duración; no se reparte ni se elige otra. */
  duracionFija?: boolean;
  bloques: Bloque[];
}

export interface TemaDoc {
  id: string;
  nombre: string;
  titulo: string;
  territorio: string;
  palabras: { en: string; es: string; suena: string; imagen: string; audio: string; grupo: string }[];
  juegos: string[];
  materiales: Material[];
}

export interface TipoCatalogo {
  nombre: string;
  trae: string[];
  paraQue: string;
}

export interface EntradaTema {
  id: string;
  /** Unidad del pensum de la que sale el tema (materiales generados). */
  unidad?: string;
  nombre: string;
  titulo: string;
  territorio: string;
  estado: 'listo' | 'pendiente';
  archivo?: string;
  palabras?: number;
  juegos?: string[];
  /** Ranuras que aplican a este tema (ids de RANURAS); sin la lista, todas. */
  ranuras?: string[];
  /** Juegos de la cartilla del tema, para abrirlos al proyectar (/jugar/<cartilla>/<id>). */
  misiones?: { id: string; titulo: string }[];
  /** `archivo`: el material vive en su propio archivo (las canciones, también las de un tema pendiente). */
  materiales: { id: string; tipo: string; titulo: string; subtitulo: string; estado: 'listo'; proyectar: string; archivo?: string }[];
}

export interface Indice {
  cartilla: string;
  /** Imagen del guía que acompaña al proyectar (ruta dentro de la cartilla). */
  guia?: string;
  tipos: Record<string, TipoCatalogo>;
  temas: EntradaTema[];
}

/** Lo que cada tema trae, en orden fijo (catálogo §3.2). `tipo` apunta a `Indice.tipos`. Los textos viven en ranuras.json (regla 1). */
export const RANURAS: readonly { ranura: string; aqui: string; tipo: string; nombre: string }[] = ranurasJson;

// Las cachés van por cartilla: cambiar de cartilla no mezcla temas.
const cacheTemas = new Map<string, Promise<TemaDoc>>();
const cacheIndice = new Map<string, Promise<Indice>>();

async function pedir<T>(ruta: string, cartilla: string = actual): Promise<T> {
  const r = await fetch(rutaCartilla(cartilla) + ruta);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return jsonConComillas<T>(r);
}

export function cargarIndice(cartilla: string = actual): Promise<Indice> {
  const clave = esIdCartilla(cartilla) ? cartilla : actual;
  let p = cacheIndice.get(clave);
  if (!p) {
    p = pedir<Indice>('materiales/indice.json', clave).catch((e) => {
      cacheIndice.delete(clave);
      throw e;
    });
    cacheIndice.set(clave, p);
  }
  return p;
}

/** Índice de materiales de otra cartilla (sin cambiar la que se está viendo); null si no trae. */
export function indiceDe(cartilla: string): Promise<Indice | null> {
  return cargarIndice(cartilla).catch(() => null);
}

export function cargarTema(entrada: EntradaTema, cartilla: string = actual): Promise<TemaDoc> {
  if (!entrada.archivo) return Promise.reject(new Error('Tema sin materiales'));
  const idCartilla = esIdCartilla(cartilla) ? cartilla : actual;
  const clave = `${idCartilla}/${entrada.id}`;
  let p = cacheTemas.get(clave);
  if (!p) {
    p = pedir<TemaDoc>(entrada.archivo, idCartilla).catch((e) => {
      cacheTemas.delete(clave);
      throw e;
    });
    cacheTemas.set(clave, p);
  }
  return p;
}

/** Un material por su identificador (`escuela-ficha-1`) o, si no existe, la ranura que aún no tiene contenido. */
export async function cargarMaterial(temaId: string, materialId: string) {
  const indice = await cargarIndice();
  const entrada = indice.temas.find((t) => t.id === temaId);
  if (!entrada) return { indice, entrada: undefined, tema: undefined, material: undefined, ranura: undefined };
  const tema = entrada.estado === 'listo' ? await cargarTema(entrada) : undefined;
  const propio = entrada.materiales.find((m) => m.id === materialId)?.archivo;
  let material = propio ? await pedir<Material>(propio) : tema?.materiales.find((m) => m.id === materialId);
  if (!material && tema) {
    const actId = parsearIdHojaActividad(temaId, materialId);
    const act = actId ? actividadPorId(actId) : undefined;
    if (act) material = armarHojaActividad(act, tema, actual);
  }
  const ranura = RANURAS.find((r) => `${temaId}-${r.ranura}` === materialId);
  return { indice, entrada, tema, material, ranura };
}

export const TIPO_NOMBRE: Record<Material['tipo'], string> = {
  guia: 'Guía del tema',
  planeador: 'Planeador de clase',
  laminas: 'Láminas',
  ficha: 'Ficha de trabajo',
  decir: 'Decir en parejas',
  prueba: 'Prueba del tema',
  caritas: 'Hoja de caritas',
  casa: 'Nota para la casa',
  cancion: 'Canción',
};
