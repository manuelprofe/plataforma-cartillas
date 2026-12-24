// Generador determinista de Evaluaciones del tema con versiones A y B (Parte 4).
// Todo el contenido sale de los bloques reales del tema (incluyendo `item-prueba` y `casillas`
// cuando existen) y del pensum. Esta evaluación es solo para imprimir y calificar en papel:
// nunca guarda ni publica notas en la plataforma.
import { verTexto } from '../../materiales/datos';
import { dibujoPropio } from '../../materiales/dibujosPropios';
import type { ContenidoTemaAdaptado, EjercicioRepasoTema, ItemPruebaAdaptado } from './adaptadorTema';
import { silabas } from './ejercicios';
import { normalizarGrado } from './estiloFicha';
import { buscarDibujoParaPalabra, DIBUJOS_OBJETOS } from './generador';
import { esTemaEspacialOMedida } from './guiaTema';
import type {
  ContextoTema,
  EscalaPuntajeEval,
  EvaluacionGenerada,
  GuionLecturaItem,
  ItemCompletarEval,
  MateriaFicha,
  ModoSalidaEval,
  OpcionesEvaluacion,
  OpcionMultipleEval,
  ParUnirEval,
  PreguntaEvalCompletar,
  PreguntaEvalOpcionMultiple,
  PreguntaEvalRespuestaCorta,
  PreguntaEvaluacion,
  PreguntaEvalUnir,
  PreguntaEvalVerdaderoFalso,
  ReglaCaritasEval,
  TipoPreguntaEval,
  VersionEvaluacion,
} from './tipos';

const PERSONAJES_EVAL: Record<MateriaFicha, string> = {
  Matemáticas: 'fichas/dibujos/personajes/cuadrito.webp',
  Español: 'fichas/dibujos/personajes/renglon.webp',
  Inglés: 'fichas/dibujos/personajes/postal.webp',
  Artística: 'fichas/dibujos/personajes/goma-bata.webp',
};

function etiquetaFilaOral(numero: number): string {
  return `Fila ${numero}`;
}

export const TIPOS_PREGUNTA_EVAL: { id: TipoPreguntaEval; nombre: string; descripcion: string }[] = [
  { id: 'opcion-multiple', nombre: 'Opción múltiple', descripcion: 'Marcar o encerrar la respuesta correcta.' },
  { id: 'unir', nombre: 'Unir con líneas', descripcion: 'Emparejar cada elemento con su pareja.' },
  { id: 'completar', nombre: 'Completar', descripcion: 'Escribir la palabra, sílaba o número que falta.' },
  { id: 'verdadero-falso', nombre: 'Sí / No · V / F', descripcion: 'Decidir si una afirmación es correcta o no.' },
  { id: 'respuesta-corta', nombre: 'Respuesta corta', descripcion: 'Responder o dibujar en un espacio guiado.' },
];

/** Tipos permitidos en grados orales (Transición y 1.°): solo audio, dibujos y trazo, sin lectura ni escritura. */
export const TIPOS_ORALES_PERMITIDOS: readonly TipoPreguntaEval[] = ['opcion-multiple', 'respuesta-corta'];

const OPUESTOS_ESPACIALES: [string, string][] = [
  ['arriba', 'abajo'],
  ['encima', 'debajo'],
  ['dentro', 'fuera'],
  ['delante', 'detrás'],
  ['cerca', 'lejos'],
];

const FORMAS_ARTISTICA: { nombre: string; pista: string; lados: string }[] = [
  { nombre: 'triángulo', pista: '3 lados', lados: '3' },
  { nombre: 'cuadrado', pista: '4 lados iguales', lados: '4' },
  { nombre: 'círculo', pista: 'sin esquinas', lados: '0' },
  { nombre: 'rectángulo', pista: '2 lados largos y 2 cortos', lados: '4' },
];

// ---------------------------------------------------------------- Utilidades deterministas

function crearAzar(semilla: number): () => number {
  let s = (semilla >>> 0) || 1;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function barajar<T>(lista: readonly T[], azar: () => number): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/** Permuta una lista garantizando un orden distinto al original cuando hay 2 o más elementos. */
function permutarDistinto<T>(lista: readonly T[], azar: () => number, clave: (x: T) => string): T[] {
  if (lista.length <= 1) return [...lista];
  const firmaOriginal = lista.map(clave).join('|');
  for (let intento = 0; intento < 12; intento++) {
    const cand = barajar(lista, azar);
    if (cand.map(clave).join('|') !== firmaOriginal) return cand;
  }
  return [...lista.slice(1), lista[0]];
}

function entero(azar: () => number, min: number, max: number): number {
  return min + Math.floor(azar() * (max - min + 1));
}

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function capitalizar(texto: string): string {
  const t = texto.trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : '';
}

function escaparRegExp(texto: string): string {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function contieneRespuestaEnTexto(texto: string, respuesta: string): boolean {
  const t = normalizar(texto);
  const r = normalizar(respuesta);
  if (!t || !r) return false;
  return t.includes(r);
}

/** Formatea puntajes usando coma decimal colombiana (ej. 5,0 · 0,5 · 1,25 · 10). */
export function formatearPuntos(valor: number, forzarUnDecimal = false): string {
  const redondeado = Math.round(valor * 100) / 100;
  if (forzarUnDecimal && Number.isInteger(redondeado)) {
    return `${redondeado},0`;
  }
  if (Number.isInteger(redondeado)) return String(redondeado);
  return String(redondeado).replace('.', ',');
}

function letraOpcion(idx: number): string {
  return ['A', 'B', 'C', 'D'][idx] ?? String(idx + 1);
}

// ---------------------------------------------------------------- Opciones por defecto

export function sugerirOpcionesEvaluacion(
  adaptado: ContenidoTemaAdaptado,
  prev?: Partial<OpcionesEvaluacion>,
): OpcionesEvaluacion {
  const nivel = normalizarGrado(adaptado.contexto.grado, adaptado.contexto.gradoNombre);
  const esTransicion = nivel === 0;
  const esOralInicial = nivel <= 1;
  const tiposPrevFiltrados = prev?.tiposActivos?.filter((t) =>
    esOralInicial ? TIPOS_ORALES_PERMITIDOS.includes(t) : true,
  );
  const tiposBase: TipoPreguntaEval[] =
    tiposPrevFiltrados && tiposPrevFiltrados.length > 0
      ? tiposPrevFiltrados
      : esOralInicial
        ? ['opcion-multiple', 'respuesta-corta']
        : ['opcion-multiple', 'unir', 'completar', 'verdadero-falso', 'respuesta-corta'];

  return {
    extension: prev?.extension ?? 'quiz',
    papel: prev?.papel ?? 'carta',
    ahorrarTinta: prev?.ahorrarTinta ?? true,
    tiposActivos: tiposBase,
    versionesAB: prev?.versionesAB ?? !esOralInicial,
    modoSalida: prev?.modoSalida ?? 'ambas',
    // Siempre apagada de entrada; en Transición nunca se activa puntaje numérico.
    mostrarPuntaje: esTransicion ? false : (prev?.mostrarPuntaje ?? false),
    escalaPuntaje: prev?.escalaPuntaje ?? '5',
    puntajeLibre: prev?.puntajeLibre,
    // Exclusiva de Transición y apagada de entrada.
    mostrarValoracionCaritas: esTransicion ? (prev?.mostrarValoracionCaritas ?? false) : false,
    lecturaGuiada: esOralInicial ? true : (prev?.lecturaGuiada ?? false),
    incluirRespuestas: prev?.incluirRespuestas ?? true,
    semilla: prev?.semilla ?? 1,
  };
}

// ---------------------------------------------------------------- Fuentes auxiliares por tema

interface PalabraUtil {
  en: string;
  es: string;
  dibujoRuta?: string;
}

function palabrasUtilesDelTema(contexto: ContextoTema): PalabraUtil[] {
  const salida: PalabraUtil[] = [];
  const vistos = new Set<string>();
  for (const p of contexto.palabras) {
    const en = (p.en || '').trim();
    const es = (p.es || '').trim();
    const clave = normalizar(`${en}|${es}`);
    if (!en && !es) continue;
    if (vistos.has(clave)) continue;
    vistos.add(clave);
    const dibujoRuta = buscarDibujoParaPalabra(en, es)?.ruta;
    salida.push({ en, es, dibujoRuta });
  }
  return salida;
}

function paresBilinguesDelTema(contexto: ContextoTema, azar: () => number): { en: string; es: string; ruta?: string }[] {
  const reales = palabrasUtilesDelTema(contexto)
    .filter((p) => p.en && p.es && normalizar(p.en) !== normalizar(p.es))
    .map((p) => ({ en: p.en, es: p.es, ruta: p.dibujoRuta }));
  if (reales.length >= 4) return barajar(reales, azar);

  const respaldo = barajar(DIBUJOS_OBJETOS, azar)
    .map((o) => ({ en: o.clavesEn[0] ?? '', es: o.es, ruta: o.ruta }))
    .filter((o) => o.en && o.es && !reales.some((r) => normalizar(r.en) === normalizar(o.en)));
  return [...barajar(reales, azar), ...respaldo];
}

function palabrasEspanolTema(contexto: ContextoTema, azar: () => number): { palabra: string; ruta?: string }[] {
  const reales = palabrasUtilesDelTema(contexto)
    .map((p) => ({ palabra: (p.es || p.en).toLowerCase(), ruta: p.dibujoRuta }))
    .filter((p) => p.palabra.length >= 4 && !/\s/.test(p.palabra) && /^[a-záéíóúüñ]+$/.test(p.palabra));
  const vistos = new Set(reales.map((r) => normalizar(r.palabra)));
  const respaldo = barajar(DIBUJOS_OBJETOS, azar)
    .filter((o) => o.es.length >= 4 && !vistos.has(normalizar(o.es)))
    .map((o) => ({ palabra: o.es, ruta: o.ruta }));
  return [...barajar(reales, azar), ...respaldo];
}

interface RecursoVisualOral {
  etiqueta: string;
  es: string;
  en: string;
  imagen: string;
}

/** Recolecta todos los dibujos reales del tema (de item-prueba y palabras) para preguntas visuales orales. */
function recursosVisualesDelTema(adaptado: ContenidoTemaAdaptado): RecursoVisualOral[] {
  const mapa = new Map<string, RecursoVisualOral>();
  const palabrasTema = palabrasUtilesDelTema(adaptado.contexto);

  const buscarTraduccion = (etiqueta: string): { es: string; en: string } => {
    const k = normalizar(etiqueta);
    const hit = palabrasTema.find((p) => normalizar(p.en) === k || normalizar(p.es) === k);
    if (hit) return { es: hit.es || etiqueta, en: hit.en || etiqueta };
    return { es: etiqueta, en: etiqueta };
  };

  for (const it of adaptado.itemsPrueba) {
    for (const o of it.opciones) {
      const img = buscarDibujoParaPalabra(o.palabra, o.palabra)?.ruta ?? o.imagen;
      if (!img) continue;
      const k = normalizar(o.palabra);
      if (!k || mapa.has(k)) continue;
      const tr = buscarTraduccion(o.palabra);
      mapa.set(k, { etiqueta: o.palabra, es: tr.es, en: tr.en, imagen: img });
    }
  }

  for (const p of palabrasTema) {
    if (!p.dibujoRuta) continue;
    const etiq = adaptado.contexto.materia === 'Inglés' ? (p.en || p.es) : (p.es || p.en);
    const k = normalizar(etiq);
    if (!k || mapa.has(k)) continue;
    mapa.set(k, { etiqueta: etiq, es: p.es || etiq, en: p.en || etiq, imagen: p.dibujoRuta });
  }

  return [...mapa.values()];
}

function buscarTraduccionEnTema(contexto: ContextoTema, palabra: string): string | undefined {
  const k = normalizar(palabra);
  const hit = contexto.palabras.find((p) => normalizar(p.en || '') === k && (p.es || '').trim() !== '');
  return hit?.es?.trim();
}

// ---------------------------------------------------------------- Constructores de los 5 tipos

/** Si el dibujo se hizo para la cartilla: no es un ícono genérico ni tiene equivalente en nuestros dibujos de línea. */
const dibujoDeLaPregunta = (ruta: string) => {
  const icono = ruta.slice(ruta.lastIndexOf('iconos/'));
  return !/^iconos\/[0-9a-f]{4,5}(?:-[0-9a-f]{4,5})*\.svg$/.test(icono) && !dibujoPropio(icono);
};

/**
 * Dibujos de las opciones de una pregunta del tema: los de línea negra si todas las palabras tienen el suyo;
 * si falta alguno se dejan las imágenes de la cartilla, para que la distinta no delate la respuesta.
 */
function imagenesDeOpciones(item: ItemPruebaAdaptado): (string | undefined)[] {
  // Un compás o la sombra de un perro se dibujaron para esa pregunta: la palabra sola traería otro dibujo.
  if (item.opciones.some((o) => o.imagen && dibujoDeLaPregunta(o.imagen))) return item.opciones.map((o) => o.imagen);
  const dibujos = item.opciones.map((o) => buscarDibujoParaPalabra(o.palabra, o.palabra)?.ruta);
  const completos = dibujos.every(Boolean) && new Set(dibujos).size === dibujos.length;
  return item.opciones.map((o, i) => (completos ? dibujos[i] : (o.imagen ?? dibujos[i])));
}

function convertirItemPrueba(
  item: ItemPruebaAdaptado,
  numero: number,
  esOralInicial: boolean,
  contexto: ContextoTema,
  iconoAsignado?: string,
): PreguntaEvalOpcionMultiple | null {
  let imagenes = imagenesDeOpciones(item);
  const indiceResp = Math.max(0, Math.min(item.opciones.length - 1, item.respuesta - 1));
  const conDibujo = imagenes.filter(Boolean);
  if (item.opciones.every((o) => /^[\d.,]+$/.test(o.palabra.trim()))) {
    // Los números van siempre escritos y del mismo modo en toda la hoja: ni teclas ni dibujos repetidos.
    imagenes = imagenes.map(() => undefined);
  } else if (esOralInicial) {
    // Con el dibujo de la respuesta repetido no se puede contestar, y quien aún no lee tampoco puede usar la palabra.
    if (conDibujo.length > 0 && imagenes.filter((img) => img === imagenes[indiceResp]).length > 1) return null;
  } else if (verTexto(item.ver) || new Set(conDibujo).size < conDibujo.length) {
    // Quien ya lee necesita las opciones escritas: un lápiz no dice «el autor».
    imagenes = imagenes.map(() => undefined);
  }
  const opciones: OpcionMultipleEval[] = item.opciones.map((o, idx) => ({
    id: `ip-${item.numero}-o${idx}`,
    etiqueta: o.palabra,
    imagen: imagenes[idx],
  }));
  if (opciones.length < 2) return null;

  const indiceCorrecto = Math.max(0, Math.min(opciones.length - 1, item.respuesta - 1));
  const correcta = opciones[indiceCorrecto];

  if (esOralInicial) {
    const guionDocente = item.objetivo.trim().length >= 12
      ? item.objetivo.trim()
      : `Encierra: ${item.objetivo.trim()}`;

    return {
      id: `q-ip-${item.numero}`,
      idBase: `ip-${item.numero}`,
      numero,
      tipo: 'opcion-multiple',
      consigna: 'Escucha y encierra la respuesta correcta.',
      enunciado: undefined,
      esVisualOral: true,
      filaIcono: iconoAsignado,
      guionDocente,
      opciones,
      indiceCorrecto,
      puntos: 0,
      respuestaTexto: `${indiceCorrecto + 1} (${correcta?.etiqueta ?? ''})`,
    };
  }

  // Desde 2.° en adelante: nunca repetir la respuesta en el enunciado junto a opciones en texto.
  // Si todas las opciones tienen dibujo, mostramos los dibujos como opciones (sin texto en la tarjeta)
  // y además guardamos un enunciadoSinDibujo por si algún ícono externo no carga.
  const todasConImagen = opciones.every((o) => Boolean(o.imagen));
  const objLimpio = item.objetivo.trim();
  const respuestaEtiq = correcta?.etiqueta ?? '';
  const fugaRespuesta = contieneRespuestaEnTexto(objLimpio, respuestaEtiq);

  let enunciadoDibujo = objLimpio;
  const mEncierra = /^encierra\s+(?:el|la|los|las)?\s*[:«"]?(.+?)["»]?\.?$/i.exec(objLimpio);
  if (mEncierra) {
    enunciadoDibujo = `Marca el dibujo que corresponde a «${mEncierra[1].trim()}».`;
  } else if (!/[.!?:]$/.test(enunciadoDibujo)) {
    enunciadoDibujo = `${enunciadoDibujo}.`;
  }

  // Construye un enunciado seguro para el caso sin dibujos (nunca contiene la palabra respuesta).
  let enunciadoSinDibujo: string | undefined;
  if (!fugaRespuesta) {
    // Sin dibujos se conserva la instrucción original: «Encierra el número mayor» pasa a «Marca el número mayor».
    enunciadoSinDibujo = mEncierra
      ? `${objLimpio.replace(/^encierra/i, 'Marca').replace(/\.$/, '')}.`
      : enunciadoDibujo;
  } else if (contexto.materia === 'Inglés') {
    const tradEs = buscarTraduccionEnTema(contexto, respuestaEtiq);
    if (tradEs && !contieneRespuestaEnTexto(tradEs, respuestaEtiq)) {
      enunciadoSinDibujo = `¿Cómo se dice «${tradEs}» en inglés?`;
    }
  } else if (!mEncierra && respuestaEtiq.length >= 2) {
    // Ej. "El pájaro está arriba del árbol" -> "Completa la idea: El pájaro está ______ del árbol."
    const re = new RegExp(escaparRegExp(respuestaEtiq), 'i');
    const enmascarado = objLimpio.replace(re, '______').trim();
    if (enmascarado !== objLimpio && !contieneRespuestaEnTexto(enmascarado, respuestaEtiq)) {
      const conPunto = /[.!?]$/.test(enmascarado) ? enmascarado : `${enmascarado}.`;
      enunciadoSinDibujo = `Completa la idea: ${conPunto}`;
    }
  }

  // Si no hay dibujos disponibles y no existe un enunciado libre de fuga, omitimos este ítem.
  if (!todasConImagen && !enunciadoSinDibujo) {
    return null;
  }

  return {
    id: `q-ip-${item.numero}`,
    idBase: `ip-${item.numero}`,
    numero,
    tipo: 'opcion-multiple',
    consigna: todasConImagen ? 'Marca el dibujo correcto.' : 'Marca la opción correcta.',
    enunciado: todasConImagen ? enunciadoDibujo : enunciadoSinDibujo,
    enunciadoSinDibujo,
    esVisualOral: false,
    esOpcionesConDibujo: todasConImagen,
    filaIcono: undefined,
    guionDocente: undefined,
    opciones,
    indiceCorrecto,
    puntos: 0,
    respuestaTexto: `${letraOpcion(indiceCorrecto)}) ${correcta?.etiqueta ?? ''}`,
  };
}

/** Construye una pregunta visual-oral (solo dibujos, sin texto que leer) para Transición y 1.°. */
function construirOpcionMultipleVisualOral(
  adaptado: ContenidoTemaAdaptado,
  numero: number,
  indiceExtra: number,
  azar: () => number,
  iconoAsignado: string,
  objetivosUsados: Set<string>,
): PreguntaEvalOpcionMultiple | null {
  const { contexto } = adaptado;
  // Un número no se pregunta con un dibujo: sus teclas y dibujos genéricos confunden.
  const visuales = recursosVisualesDelTema(adaptado).filter((v) => !/^[\d.,]+$/.test(v.etiqueta.trim()));
  if (visuales.length < 3) return null;

  // Prioriza palabras/dibujos del tema que todavía no fueron el objetivo de otra fila.
  const candidatos = barajar(
    visuales.filter((v) => !objetivosUsados.has(normalizar(v.etiqueta))),
    azar,
  );
  const objetivo = candidatos[0];
  if (!objetivo) return null;

  const dibujosUsados = new Set([objetivo.imagen]);
  const distractores = barajar(
    visuales.filter((v) => normalizar(v.etiqueta) !== normalizar(objetivo.etiqueta)),
    azar,
  )
    .filter((v) => !dibujosUsados.has(v.imagen) && Boolean(dibujosUsados.add(v.imagen)))
    .slice(0, 2);
  if (distractores.length < 2) return null;

  objetivosUsados.add(normalizar(objetivo.etiqueta));

  const mezcladas = barajar(
    [
      { etiqueta: objetivo.etiqueta, imagen: objetivo.imagen, correcta: true },
      ...distractores.map((d) => ({ etiqueta: d.etiqueta, imagen: d.imagen, correcta: false })),
    ],
    azar,
  );
  const opciones: OpcionMultipleEval[] = mezcladas.map((o, idx) => ({
    id: `omo-${numero}-${idx}`,
    etiqueta: o.etiqueta,
    imagen: o.imagen,
  }));
  const indiceCorrecto = Math.max(0, mezcladas.findIndex((o) => o.correcta));

  let guionDocente: string;
  if (contexto.materia === 'Inglés') {
    const apoyoEs = objetivo.es && normalizar(objetivo.es) !== normalizar(objetivo.en)
      ? ` (${objetivo.es})`
      : '';
    guionDocente = `Encierra el dibujo de «${objetivo.en}»${apoyoEs}.`;
  } else if (esTemaEspacialOMedida(contexto)) {
    guionDocente = `Encierra el dibujo que muestra «${objetivo.es}».`;
  } else {
    guionDocente = `Encierra el dibujo de «${objetivo.es}».`;
  }

  return {
    id: `q-omo-${numero}`,
    idBase: `omo-${indiceExtra}`,
    numero,
    tipo: 'opcion-multiple',
    consigna: 'Escucha y encierra el dibujo correcto.',
    enunciado: undefined,
    esVisualOral: true,
    filaIcono: iconoAsignado,
    guionDocente,
    opciones,
    indiceCorrecto,
    puntos: 0,
    respuestaTexto: `${indiceCorrecto + 1} (${opciones[indiceCorrecto]?.etiqueta ?? ''})`,
  };
}

function construirOpcionMultiple(
  contexto: ContextoTema,
  numero: number,
  indiceExtra: number,
  azar: () => number,
  firmasUsadas: Set<string>,
): PreguntaEvalOpcionMultiple | null {
  const numOpciones = 4;
  const esEspacial = esTemaEspacialOMedida(contexto);
  const nivel = normalizarGrado(contexto.grado, contexto.gradoNombre);

  let enunciado = '';
  let firma = '';
  let opcionesRaw: { etiqueta: string; imagen?: string; correcta: boolean }[] = [];

  if (contexto.materia === 'Matemáticas') {
    if (esEspacial) {
      const par = OPUESTOS_ESPACIALES.find(([a]) => !firmasUsadas.has(`om-esp-${a}`))
        ?? OPUESTOS_ESPACIALES[indiceExtra % OPUESTOS_ESPACIALES.length];
      const [a, b] = par;
      firma = `om-esp-${a}`;
      if (firmasUsadas.has(firma)) return null;
      enunciado = `¿Cuál es lo contrario de «${a}»?`;
      const otros = barajar(
        OPUESTOS_ESPACIALES.flat().filter((w) => w !== a && w !== b),
        azar,
      ).slice(0, numOpciones - 1);
      opcionesRaw = [
        { etiqueta: b, correcta: true },
        ...otros.map((w) => ({ etiqueta: w, correcta: false })),
      ];
    } else {
      for (let intento = 0; intento < 30; intento++) {
        const esMult = nivel >= 3 && (indiceExtra + intento) % 2 === 1;
        const a = esMult ? entero(azar, 2, 8) : entero(azar, 11, 38);
        const b = esMult ? entero(azar, 2, 7) : entero(azar, 4, 19);
        const esResta = !esMult && (indiceExtra + intento) % 3 === 2;
        const corr = esMult ? a * b : esResta ? a - b : a + b;
        const signo = esMult ? '×' : esResta ? '-' : '+';
        const candFirma = `om-mat-${a}${signo}${b}`;
        if (firmasUsadas.has(candFirma)) continue;
        firma = candFirma;
        enunciado = `¿Cuál es el resultado de ${a} ${signo} ${b}?`;
        const distSet = new Set<number>([corr]);
        const cands = esMult
          ? [corr + a, Math.max(1, corr - b), corr + b, corr + 2, corr + 3]
          : [corr + 1, corr - 1, corr + 10, Math.max(1, corr - 2), corr + 2];
        for (const c of cands) {
          if (distSet.size >= numOpciones) break;
          if (c >= 0) distSet.add(c);
        }
        opcionesRaw = [...distSet].map((x) => ({ etiqueta: String(x), correcta: x === corr }));
        break;
      }
      if (!firma) return null;
    }
  } else if (contexto.materia === 'Inglés') {
    const pares = paresBilinguesDelTema(contexto, azar);
    const objetivo = pares.find((p) => !firmasUsadas.has(`om-ing-${normalizar(p.en)}`));
    if (!objetivo) return null;
    firma = `om-ing-${normalizar(objetivo.en)}`;
    const otros = pares.filter((p) => normalizar(p.en) !== normalizar(objetivo.en)).slice(0, numOpciones - 1);
    if (otros.length < 2) return null;
    enunciado = `¿Cómo se dice «${objetivo.es}» en inglés?`;
    opcionesRaw = [
      { etiqueta: objetivo.en, imagen: objetivo.ruta, correcta: true },
      ...otros.map((o) => ({ etiqueta: o.en, imagen: o.ruta, correcta: false })),
    ];
  } else if (contexto.materia === 'Español') {
    const lista = palabrasEspanolTema(contexto, azar);
    const obj = lista.find((w) => !firmasUsadas.has(`om-es-${normalizar(w.palabra)}`));
    if (!obj) return null;
    firma = `om-es-${normalizar(obj.palabra)}`;
    const sils = silabas(obj.palabra);
    if (indiceExtra % 2 === 0) {
      const nSils = sils.length;
      enunciado = `¿Cuántas sílabas tiene la palabra «${obj.palabra}»?`;
      const nums = [1, 2, 3, 4].slice(0, numOpciones);
      if (!nums.includes(nSils)) nums[nums.length - 1] = nSils;
      opcionesRaw = nums.map((n) => ({
        etiqueta: n === 1 ? '1 sílaba' : `${n} sílabas`,
        correcta: n === nSils,
      }));
    } else {
      const silIni = sils[0] ?? obj.palabra.slice(0, 2);
      enunciado = `¿Con qué sílaba empieza la palabra «${obj.palabra}»?`;
      const distractores = barajar(
        ['ma', 'pa', 'so', 'lu', 'ca', 'pe', 'ti', 'ro'].filter((s) => normalizar(s) !== normalizar(silIni)),
        azar,
      ).slice(0, numOpciones - 1);
      opcionesRaw = [
        { etiqueta: silIni, correcta: true },
        ...distractores.map((s) => ({ etiqueta: s, correcta: false })),
      ];
    }
  } else {
    const f = FORMAS_ARTISTICA.find((x) => !firmasUsadas.has(`om-art-${x.nombre}`));
    if (!f) return null;
    firma = `om-art-${f.nombre}`;
    enunciado = `¿Qué figura geométrica es ${f.pista}?`;
    const otras = FORMAS_ARTISTICA.filter((x) => x.nombre !== f.nombre).slice(0, numOpciones - 1);
    opcionesRaw = [
      { etiqueta: capitalizar(f.nombre), correcta: true },
      ...otras.map((x) => ({ etiqueta: capitalizar(x.nombre), correcta: false })),
    ];
  }

  if (opcionesRaw.length < 2) return null;
  firmasUsadas.add(firma);

  const mezcladas = barajar(opcionesRaw, azar);
  const opciones: OpcionMultipleEval[] = mezcladas.map((o, idx) => ({
    id: `om-${numero}-${idx}`,
    etiqueta: o.etiqueta,
    imagen: o.imagen,
  }));
  const indiceCorrecto = Math.max(0, mezcladas.findIndex((o) => o.correcta));

  return {
    id: `q-om-${numero}`,
    idBase: `om-${indiceExtra}`,
    numero,
    tipo: 'opcion-multiple',
    consigna: 'Marca con una X o rellena el círculo correcto.',
    enunciado,
    esVisualOral: false,
    filaIcono: undefined,
    guionDocente: undefined,
    opciones,
    indiceCorrecto,
    puntos: 0,
    respuestaTexto: `${letraOpcion(indiceCorrecto)}) ${opciones[indiceCorrecto]?.etiqueta ?? ''}`,
  };
}

function construirUnir(
  contexto: ContextoTema,
  numero: number,
  indiceExtra: number,
  azar: () => number,
  firmasUsadas: Set<string>,
  repaso: EjercicioRepasoTema[] = [],
): PreguntaEvalUnir | null {
  const cantidad = 4;
  const esEspacial = esTemaEspacialOMedida(contexto);
  const nivel = normalizarGrado(contexto.grado, contexto.gradoNombre);

  let consigna = 'Une con una línea cada pareja que corresponda.';
  const pares: ParUnirEval[] = [];

  // Con repaso del tema las parejas salen de él: nunca se rellena con ejercicios de otra cosa.
  const delRepaso = contexto.materia === 'Inglés' ? [] : repaso.filter((e) => e.tipo === 'unir' && e.parejas);
  if (delRepaso.length > 0) {
    const ejercicio = delRepaso.find((e) => !firmasUsadas.has(`rp-${e.id}`));
    if (!ejercicio) return null;
    firmasUsadas.add(`rp-${ejercicio.id}`);
    consigna = ejercicio.pregunta;
    const vistas = new Set<string>();
    for (const p of barajar(ejercicio.parejas ?? [], azar)) {
      if (pares.length >= cantidad || !p.a || !p.b || vistas.has(normalizar(p.b))) continue;
      vistas.add(normalizar(p.b));
      pares.push({ id: `u-${numero}-${pares.length}`, izq: p.a, der: p.b });
    }
  } else if (contexto.materia === 'Matemáticas') {
    if (esEspacial) {
      if (indiceExtra >= 1) return null;
      consigna = 'Une cada palabra de posición con su contrario.';
      const elegidos = barajar(OPUESTOS_ESPACIALES, azar).slice(0, cantidad);
      elegidos.forEach(([a, b], idx) => {
        pares.push({ id: `u-${numero}-${idx}`, izq: a, der: b });
      });
    } else {
      consigna = 'Une cada operación con su resultado.';
      const usadosRes = new Set<number>();
      for (let intento = 0; intento < 100 && pares.length < cantidad; intento++) {
        const esMult = nivel >= 3 && pares.length % 2 === 1;
        const a = esMult ? entero(azar, 2, 8) : entero(azar, 3, 19);
        const b = esMult ? entero(azar, 2, 7) : entero(azar, 2, 12);
        const res = esMult ? a * b : a + b;
        const claveOp = `un-mat-${a}${esMult ? 'x' : '+'}${b}`;
        if (usadosRes.has(res) || firmasUsadas.has(claveOp)) continue;
        usadosRes.add(res);
        firmasUsadas.add(claveOp);
        pares.push({
          id: `u-${numero}-${pares.length}`,
          izq: `${a} ${esMult ? '×' : '+'} ${b}`,
          der: String(res),
        });
      }
    }
  } else if (contexto.materia === 'Inglés') {
    consigna = 'Une cada expresión en inglés con su significado en español.';
    const lista = paresBilinguesDelTema(contexto, azar).filter((p) => !firmasUsadas.has(`un-ing-${normalizar(p.en)}`));
    const elegidos = lista.slice(0, cantidad);
    if (elegidos.length < 3) return null;
    elegidos.forEach((p, idx) => {
      firmasUsadas.add(`un-ing-${normalizar(p.en)}`);
      pares.push({ id: `u-${numero}-${idx}`, izq: p.en, izqImagen: p.ruta, der: p.es });
    });
  } else if (contexto.materia === 'Español') {
    consigna = 'Une cada palabra con su sílaba inicial.';
    const lista = palabrasEspanolTema(contexto, azar).filter((w) => !firmasUsadas.has(`un-es-${normalizar(w.palabra)}`));
    const silUsadas = new Set<string>();
    for (const item of lista) {
      if (pares.length >= cantidad) break;
      const sil = silabas(item.palabra)[0] ?? item.palabra.slice(0, 2);
      const k = normalizar(sil);
      if (silUsadas.has(k)) continue;
      silUsadas.add(k);
      firmasUsadas.add(`un-es-${normalizar(item.palabra)}`);
      pares.push({ id: `u-${numero}-${pares.length}`, izq: item.palabra, izqImagen: item.ruta, der: sil });
    }
  } else {
    if (indiceExtra >= 1) return null;
    consigna = 'Une cada figura con su característica.';
    const lista = barajar(FORMAS_ARTISTICA, azar).slice(0, cantidad);
    lista.forEach((f, idx) => {
      pares.push({ id: `u-${numero}-${idx}`, izq: capitalizar(f.nombre), der: f.pista });
    });
  }

  if (pares.length < 2) return null;
  const ordenDerecha = permutarDistinto(pares.map((p) => p.id), azar, (id) => id);

  return {
    id: `q-un-${numero}`,
    idBase: `un-${indiceExtra}`,
    numero,
    tipo: 'unir',
    consigna,
    filaIcono: undefined,
    guionDocente: undefined,
    pares,
    ordenDerecha,
    puntos: 0,
    respuestaTexto: pares.map((p) => `${p.izq} → ${p.der}`).join(' · '),
  };
}

function partirSinColision(
  palabra: string,
  previos: ItemCompletarEval[],
  conocidas: Set<string>,
): { antes: string; faltante: string; despues: string } | null {
  const sils = silabas(palabra);
  const cands: { antes: string; faltante: string; despues: string }[] = [];
  if (sils.length >= 2) {
    cands.push({ antes: '', faltante: sils[0], despues: palabra.slice(sils[0].length) });
    const ult = sils[sils.length - 1];
    const corte = Math.max(1, palabra.length - ult.length);
    cands.push({ antes: palabra.slice(0, corte), faltante: palabra.slice(corte), despues: '' });
  }
  if (sils.length >= 3) {
    cands.push({ antes: sils[0], faltante: sils[1], despues: palabra.slice(sils[0].length + sils[1].length) });
  }
  if (palabra.length >= 4) {
    const mid = Math.max(1, Math.floor(palabra.length / 2) - 1);
    cands.push({ antes: palabra.slice(0, mid), faltante: palabra.slice(mid, mid + 2), despues: palabra.slice(mid + 2) });
  }
  return elegirCandidatoSinAmbiguedad(palabra, cands, previos, conocidas);
}

/** Parte una frase en inglés (ej. "brush my teeth" -> "brush my ___" / "teeth") garantizando una sola respuesta posible. */
function partirFraseInglesSinColision(
  frase: string,
  previos: ItemCompletarEval[],
  conocidas: Set<string>,
): { antes: string; faltante: string; despues: string } | null {
  const palabras = frase.trim().split(/\s+/);
  if (palabras.length < 2) return null;

  // Ordena los índices candidatos: prioriza la última palabra de contenido (>= 3 letras), luego las demás >= 3, luego cualquier palabra.
  const indices = palabras.map((_, i) => i).sort((a, b) => {
    const score = (idx: number) => {
      const len = palabras[idx].replace(/[^a-z]/gi, '').length;
      return (len >= 3 ? 10 : 0) + idx * 2 + Math.min(len, 8);
    };
    return score(b) - score(a);
  });

  const cands: { antes: string; faltante: string; despues: string }[] = [];
  for (const idx of indices) {
    const faltante = palabras[idx];
    if (!/[a-z]/i.test(faltante)) continue;
    const antes = idx > 0 ? `${palabras.slice(0, idx).join(' ')} ` : '';
    const despues = idx < palabras.length - 1 ? ` ${palabras.slice(idx + 1).join(' ')}` : '';
    cands.push({ antes, faltante, despues });
  }

  return elegirCandidatoSinAmbiguedad(frase, cands, previos, conocidas);
}

function elegirCandidatoSinAmbiguedad(
  completa: string,
  cands: { antes: string; faltante: string; despues: string }[],
  previos: ItemCompletarEval[],
  conocidas: Set<string>,
): { antes: string; faltante: string; despues: string } | null {
  const palNorm = normalizar(completa);
  for (const c of cands) {
    if (!c.faltante) continue;
    const masc = `${normalizar(c.antes)}|${normalizar(c.despues)}`;
    const choca = previos.some((p) => {
      if (`${normalizar(p.antes)}|${normalizar(p.despues)}` === masc) return true;
      if (normalizar(p.faltante) === normalizar(c.faltante)) return true;
      const cr1 = normalizar(`${c.antes}${p.faltante}${c.despues}`);
      const cr2 = normalizar(`${p.antes}${c.faltante}${p.despues}`);
      if (cr1 !== palNorm && conocidas.has(cr1)) return true;
      if (cr2 !== normalizar(`${p.antes}${p.faltante}${p.despues}`) && conocidas.has(cr2)) return true;
      return false;
    });
    if (!choca) return c;
  }
  return null;
}

function construirCompletar(
  contexto: ContextoTema,
  numero: number,
  indiceExtra: number,
  azar: () => number,
  firmasUsadas: Set<string>,
  repaso: EjercicioRepasoTema[] = [],
): PreguntaEvalCompletar | null {
  const esEspacial = esTemaEspacialOMedida(contexto);
  const nivel = normalizarGrado(contexto.grado, contexto.gradoNombre);
  const items: ItemCompletarEval[] = [];
  let consigna = 'Completa los espacios en blanco.';
  let usarBanco = nivel <= 2;

  const delRepaso = contexto.materia === 'Inglés'
    ? []
    : repaso.filter((e) => (e.tipo === 'completar' || e.tipo === 'escoger') && e.opciones?.[e.correcta ?? -1]);
  if (delRepaso.length > 0) {
    // Primero las frases con hueco y sin dibujo; si no alcanzan, preguntas sin dibujo con la respuesta en blanco.
    const orden = (e: EjercicioRepasoTema) =>
      (e.frase?.includes('___') ? 0 : 2) + (e.dibujos?.length ? 1 : 0);
    const libres = barajar(delRepaso.filter((e) => !firmasUsadas.has(`rp-${e.id}`)), azar)
      .filter((e) => e.frase?.includes('___') || !e.dibujos?.length)
      .sort((a, b) => orden(a) - orden(b));
    // Si alcanza, se deja una pregunta sin usar para el verdadero o falso.
    libres.splice(Math.min(3, Math.max(2, libres.length - 1)));
    // Con una sola palabra en el banco la respuesta queda regalada.
    if (libres.length < 2) return null;
    consigna = 'Completa cada espacio usando el banco.';
    for (const e of libres) {
      firmasUsadas.add(`rp-${e.id}`);
      const enunciado = [e.pregunta, e.frase].filter(Boolean).join(' ');
      const [antes, ...resto] = (e.frase?.includes('___') ? e.frase : `${enunciado} ___`).split('___');
      items.push({ antes, faltante: e.opciones![e.correcta!].texto, despues: resto.join('___') });
    }
    usarBanco = true;
  } else if (contexto.materia === 'Matemáticas') {
    if (esEspacial) {
      const disponibles = barajar(OPUESTOS_ESPACIALES, azar).filter(
        ([a]) => !firmasUsadas.has(`cp-esp-${a}`),
      );
      if (disponibles.length < 2) return null;
      consigna = 'Completa cada oración con la palabra de posición contraria.';
      for (const [a, b] of disponibles.slice(0, 3)) {
        firmasUsadas.add(`cp-esp-${a}`);
        items.push({
          antes: `Lo contrario de ${a} es `,
          faltante: b,
          despues: '.',
        });
      }
      usarBanco = true;
    } else {
      consigna = 'Escribe el número que falta para completar cada operación.';
      const nItems = 3;
      const usadosLocal = new Set<string>();
      for (let intento = 0; intento < 80 && items.length < nItems; intento++) {
        const a = entero(azar, 4, nivel >= 3 ? 25 : 14);
        const falt = entero(azar, 2, nivel >= 3 ? 15 : 9);
        const clave = `cp-mat-${a}+${falt}`;
        if (usadosLocal.has(clave) || firmasUsadas.has(clave)) continue;
        usadosLocal.add(clave);
        firmasUsadas.add(clave);
        items.push({
          antes: `${a} + `,
          faltante: String(falt),
          despues: ` = ${a + falt}`,
        });
      }
      usarBanco = false;
    }
  } else if (contexto.materia === 'Inglés') {
    const pares = paresBilinguesDelTema(contexto, azar).filter(
      (p) => !firmasUsadas.has(`cp-ing-${normalizar(p.en)}`),
    );
    const conocidas = new Set(pares.map((x) => normalizar(x.en)));
    const palabrasSimples = pares.filter((p) => /^[a-z]+$/i.test(p.en) && p.en.length >= 3);
    const frases = pares.filter((p) => /\s/.test(p.en) && /[a-z]{3,}/i.test(p.en));

    if (palabrasSimples.length >= 2) {
      consigna = 'Completa cada palabra en inglés usando el banco de letras.';
      for (const p of palabrasSimples) {
        if (items.length >= 3) break;
        const corte = Math.max(1, Math.floor(p.en.length / 2));
        const cands = [
          { antes: p.en.slice(0, corte), faltante: p.en.slice(corte), despues: '' },
          { antes: '', faltante: p.en.slice(0, corte), despues: p.en.slice(corte) },
        ];
        const elegido = elegirCandidatoSinAmbiguedad(p.en, cands, items, conocidas);
        if (elegido) {
          firmasUsadas.add(`cp-ing-${normalizar(p.en)}`);
          items.push({ ...elegido, dibujoRuta: p.ruta });
        }
      }
    } else if (frases.length >= 2) {
      consigna = 'Completa cada expresión en inglés usando el banco de palabras.';
      for (const p of frases) {
        if (items.length >= 3) break;
        const elegido = partirFraseInglesSinColision(p.en, items, conocidas);
        if (elegido) {
          firmasUsadas.add(`cp-ing-${normalizar(p.en)}`);
          items.push({ ...elegido, dibujoRuta: p.ruta });
        }
      }
    }
    usarBanco = true;
  } else if (contexto.materia === 'Español') {
    consigna = 'Completa cada palabra con la sílaba que falta.';
    const lista = palabrasEspanolTema(contexto, azar).filter(
      (w) => !firmasUsadas.has(`cp-es-${normalizar(w.palabra)}`),
    );
    const conocidas = new Set(lista.map((x) => normalizar(x.palabra)));
    for (const item of lista) {
      if (items.length >= 3) break;
      const partes = partirSinColision(item.palabra, items, conocidas);
      if (partes) {
        firmasUsadas.add(`cp-es-${normalizar(item.palabra)}`);
        items.push({ ...partes, dibujoRuta: item.ruta });
      }
    }
    usarBanco = true;
  } else {
    consigna = 'Completa cada frase sobre las figuras.';
    const frasesArt: ItemCompletarEval[] = [
      { antes: 'El triángulo tiene ', faltante: '3', despues: ' lados.' },
      { antes: 'El cuadrado tiene ', faltante: '4', despues: ' lados iguales.' },
      { antes: 'El círculo tiene ', faltante: '0', despues: ' esquinas.' },
      { antes: 'El rectángulo tiene ', faltante: '2', despues: ' lados largos y 2 cortos.' },
    ];
    const bloque = frasesArt.slice(indiceExtra * 2, indiceExtra * 2 + 2);
    if (bloque.length < 2) return null;
    items.push(...bloque);
    usarBanco = true;
  }

  // Nunca emitir una pregunta de completar vacía.
  if (items.length === 0) return null;

  const banco = usarBanco ? barajar(items.map((it) => it.faltante), azar) : undefined;

  return {
    id: `q-cp-${numero}`,
    idBase: `cp-${indiceExtra}`,
    numero,
    tipo: 'completar',
    consigna,
    filaIcono: undefined,
    guionDocente: undefined,
    items,
    banco,
    puntos: 0,
    respuestaTexto: items.map((it) => `${it.antes}${it.faltante}${it.despues}`.trim()).join(' · '),
  };
}

function construirVerdaderoFalso(
  contexto: ContextoTema,
  numero: number,
  indiceExtra: number,
  azar: () => number,
  firmasUsadas: Set<string>,
  repaso: EjercicioRepasoTema[] = [],
): PreguntaEvalVerdaderoFalso | null {
  const esEspacial = esTemaEspacialOMedida(contexto);
  const esVerdadero = (indiceExtra + Math.floor(azar() * 2)) % 2 === 0;
  const etiquetaSi = 'V';
  const etiquetaNo = 'F';

  let afirmacion = '';
  let dibujoRuta: string | undefined;
  let firma = '';

  // Las preguntas con dibujo se dejan fuera: la afirmación debe entenderse sola.
  const delRepaso = contexto.materia === 'Inglés'
    ? []
    : repaso.filter(
        (e) => (e.tipo === 'escoger' || e.tipo === 'completar') && !e.dibujos?.length && (e.opciones?.length ?? 0) > 1,
      );
  if (delRepaso.length > 0) {
    const libres = delRepaso.filter((e) => !firmasUsadas.has(`rp-${e.id}`));
    if (libres.length === 0) return null;
    const e = libres[Math.floor(azar() * libres.length)];
    const correcta = e.opciones![e.correcta ?? 0].texto;
    const otras = e.opciones!.filter((_, i) => i !== (e.correcta ?? 0));
    const texto = esVerdadero ? correcta : otras[Math.floor(azar() * otras.length)].texto;
    const enunciado = [e.pregunta, e.frase].filter(Boolean).join(' ');
    afirmacion = enunciado.includes('___')
      ? `${enunciado.replace('___', texto)}`
      : `${enunciado} Respuesta: ${texto.replace(/[.]$/, '')}.`;
    firma = `rp-${e.id}`;
  } else if (contexto.materia === 'Matemáticas') {
    if (esEspacial) {
      const par = OPUESTOS_ESPACIALES.find(([a]) => !firmasUsadas.has(`vf-esp-${a}`));
      if (!par) return null;
      const [a, b] = par;
      const otro = OPUESTOS_ESPACIALES.find(([, y]) => y !== b)?.[1] ?? 'lejos';
      firma = `vf-esp-${a}`;
      afirmacion = esVerdadero
        ? `Lo contrario de «${a}» es «${b}».`
        : `Lo contrario de «${a}» es «${otro}».`;
    } else {
      for (let intento = 0; intento < 30; intento++) {
        const a = entero(azar, 4, 18);
        const b = entero(azar, 2, 11);
        const res = esVerdadero ? a + b : a + b + (indiceExtra % 2 === 0 ? 2 : -1);
        const cand = `vf-mat-${a}+${b}=${res}`;
        if (firmasUsadas.has(cand)) continue;
        firma = cand;
        afirmacion = `${a} + ${b} es igual a ${res}.`;
        break;
      }
      if (!firma) return null;
    }
  } else if (contexto.materia === 'Inglés') {
    const pares = paresBilinguesDelTema(contexto, azar);
    const idx1 = pares.findIndex((p) => !firmasUsadas.has(`vf-ing-${normalizar(p.en)}`));
    if (idx1 < 0 || pares.length < 2) return null;
    const p1 = pares[idx1];
    const p2 = pares[(idx1 + 1) % pares.length];
    firma = `vf-ing-${normalizar(p1.en)}`;
    dibujoRuta = p1.ruta;
    afirmacion = esVerdadero
      ? `«${p1.en}» significa «${p1.es}».`
      : `«${p1.en}» significa «${p2.es}».`;
  } else if (contexto.materia === 'Español') {
    const lista = palabrasEspanolTema(contexto, azar);
    const obj = lista.find((w) => !firmasUsadas.has(`vf-es-${normalizar(w.palabra)}`));
    if (!obj) return null;
    firma = `vf-es-${normalizar(obj.palabra)}`;
    const nSils = silabas(obj.palabra).length;
    dibujoRuta = obj.ruta;
    afirmacion = esVerdadero
      ? `La palabra «${obj.palabra}» tiene ${nSils} sílabas.`
      : `La palabra «${obj.palabra}» tiene ${nSils + 1} sílabas.`;
  } else {
    const idx = FORMAS_ARTISTICA.findIndex((f) => !firmasUsadas.has(`vf-art-${f.nombre}`));
    if (idx < 0) return null;
    const f = FORMAS_ARTISTICA[idx];
    const otra = FORMAS_ARTISTICA[(idx + 1) % FORMAS_ARTISTICA.length];
    firma = `vf-art-${f.nombre}`;
    afirmacion = esVerdadero
      ? `${capitalizar(f.nombre)}: ${f.pista}.`
      : `${capitalizar(f.nombre)}: ${otra.pista}.`;
  }

  firmasUsadas.add(firma);

  return {
    id: `q-vf-${numero}`,
    idBase: `vf-${indiceExtra}`,
    numero,
    tipo: 'verdadero-falso',
    consigna: 'Marca V (verdadero) o F (falso).',
    afirmacion,
    esVerdadero,
    dibujoRuta,
    etiquetaSi,
    etiquetaNo,
    filaIcono: undefined,
    guionDocente: undefined,
    puntos: 0,
    respuestaTexto: esVerdadero ? etiquetaSi : etiquetaNo,
  };
}

function construirRespuestaCorta(
  contexto: ContextoTema,
  numero: number,
  indiceExtra: number,
  esOralInicial: boolean,
  iconoAsignado?: string,
): PreguntaEvalRespuestaCorta {
  const esEspacial = esTemaEspacialOMedida(contexto);
  const modo: 'escribir' | 'dibujar' = esOralInicial || contexto.materia === 'Artística' ? 'dibujar' : 'escribir';
  const lineas = contexto.grado <= 2 ? 2 : 3;

  let enunciado = '';
  let criterioDocente = '';

  if (contexto.materia === 'Matemáticas') {
    if (esEspacial) {
      if (modo === 'dibujar') {
        enunciado = indiceExtra % 2 === 0
          ? 'Dibuja un árbol con un pájaro arriba y una flor abajo.'
          : 'Dibuja una mesa con una pelota encima y un zapato debajo.';
        criterioDocente = indiceExtra % 2 === 0
          ? 'Incluye el pájaro arriba del árbol y la flor abajo (no importa el trazo artístico).'
          : 'Incluye la pelota encima de la mesa y el zapato debajo.';
      } else {
        enunciado = indiceExtra % 2 === 0
          ? 'Escribe una oración usando dos palabras de posición (por ejemplo: encima, debajo, dentro o fuera).'
          : 'Describe dónde queda un objeto de tu salón usando dos palabras de posición.';
        criterioDocente = 'Usa con claridad al menos dos palabras de posición referidas a un objeto.';
      }
    } else if (modo === 'dibujar') {
      enunciado = indiceExtra % 2 === 0
        ? 'Dibuja 5 estrellas dentro del recuadro.'
        : 'Dibuja 4 flores dentro del recuadro.';
      criterioDocente = indiceExtra % 2 === 0
        ? 'Dibuja exactamente 5 estrellas contables.'
        : 'Dibuja exactamente 4 flores contables.';
    } else {
      enunciado = indiceExtra % 2 === 0
        ? `Inventa y resuelve una operación sencilla sobre ${contexto.tituloTema.toLowerCase()}.`
        : `Explica con tus palabras cómo resolviste un ejercicio de ${contexto.tituloTema.toLowerCase()}.`;
      criterioDocente = 'Plantea una operación o explicación pertinente al tema con resultado correcto.';
    }
  } else if (contexto.materia === 'Inglés') {
    const validas = contexto.palabras.filter((p) => Boolean(p.en?.trim()));
    const elegida = validas.length > 0 ? validas[indiceExtra % validas.length] : undefined;
    const muestra = validas.slice(0, 2).map((p) => p.en.trim());
    if (modo === 'dibujar') {
      enunciado = elegida?.en
        ? `Dibuja en el recuadro: «${elegida.en.trim()}».`
        : `Dibuja una escena que aprendiste de «${contexto.tituloTema}».`;
      criterioDocente = elegida?.en
        ? elegida.es?.trim()
          ? `Dibuja «${elegida.en.trim()}» (${elegida.es.trim()}) de forma reconocible.`
          : `Dibuja «${elegida.en.trim()}» de forma reconocible.`
        : 'Representa con un dibujo el vocabulario trabajado en el tema.';
    } else {
      enunciado = indiceExtra % 2 === 0
        ? `Escribe dos expresiones en inglés de «${contexto.tituloTema}» con su significado en español.`
        : `Escribe una frase corta en inglés usando una expresión de «${contexto.tituloTema}».`;
      criterioDocente = muestra.length > 0
        ? `Reconoce y escribe vocabulario del tema (ej. ${muestra.join(', ')}) con sentido coherente.`
        : 'Escribe vocabulario pertinente al tema con su significado.';
    }
  } else if (contexto.materia === 'Español') {
    enunciado = modo === 'dibujar'
      ? `Dibuja algo relacionado con «${contexto.tituloTema}».`
      : `Escribe una oración corta sobre «${contexto.tituloTema}» con mayúscula inicial y punto final.`;
    criterioDocente = modo === 'dibujar'
      ? 'Dibujo coherente con el tema escuchado.'
      : 'Oración con sentido completo, mayúscula inicial y punto final.';
  } else {
    enunciado = `Haz un dibujo propio aplicando formas y trazos de «${contexto.tituloTema}».`;
    criterioDocente = 'Aplica con cuidado líneas y figuras trabajadas en el tema.';
  }

  return {
    id: `q-rc-${numero}`,
    idBase: `rc-${indiceExtra}`,
    numero,
    tipo: 'respuesta-corta',
    consigna: modo === 'dibujar' ? 'Dibuja en el recuadro.' : 'Escribe tu respuesta con calma.',
    enunciado,
    modo,
    lineas,
    criterioDocente,
    filaIcono: esOralInicial ? iconoAsignado : undefined,
    guionDocente: esOralInicial ? enunciado : undefined,
    puntos: 0,
    respuestaTexto: 'Revisar según criterio del docente.',
  };
}

// ---------------------------------------------------------------- Puntajes y paginación

/** Calcula los rangos de aciertos para las 3 caritas de Transición (cuenta todas las preguntas, incluidas las de dibujo). */
export function calcularReglaCaritas(totalPreguntas: number): ReglaCaritasEval {
  const n = Math.max(1, totalPreguntas);
  if (n === 5) return { totalPreguntas: 5, logroMin: 4, procesoMin: 2, procesoMax: 3, apoyoMax: 1 };
  if (n === 6) return { totalPreguntas: 6, logroMin: 5, procesoMin: 3, procesoMax: 4, apoyoMax: 2 };
  if (n === 7) return { totalPreguntas: 7, logroMin: 6, procesoMin: 4, procesoMax: 5, apoyoMax: 3 };
  if (n === 8) return { totalPreguntas: 8, logroMin: 7, procesoMin: 4, procesoMax: 6, apoyoMax: 3 };
  const logroMin = Math.max(1, Math.ceil(n * 0.8));
  const procesoMax = Math.max(0, logroMin - 1);
  const procesoMin = Math.max(1, Math.min(procesoMax, Math.floor(n * 0.5)));
  const apoyoMax = Math.max(0, procesoMin - 1);
  return { totalPreguntas: n, logroMin, procesoMin, procesoMax, apoyoMax };
}

/** Formatea un rango de aciertos en español natural (ej. "4 o 5 aciertos", "7 u 8 aciertos", "0 o 1 acierto", "0 a 2 aciertos"). */
export function formatearRangoAciertos(min: number, max: number): string {
  if (max < min) return `${Math.max(0, max)} aciertos`;
  if (min === max) return `${min} ${min === 1 ? 'acierto' : 'aciertos'}`;
  if (max === min + 1) {
    const conj = max === 8 ? 'u' : 'o';
    const sust = max === 1 ? 'acierto' : 'aciertos';
    return `${min} ${conj} ${max} ${sust}`;
  }
  return `${min} a ${max} aciertos`;
}

function repartirPuntajes(
  preguntas: PreguntaEvaluacion[],
  mostrarPuntaje: boolean,
  escala: EscalaPuntajeEval,
  puntajeLibre?: number,
): { total: number; escalaEtiqueta: string } {
  if (!mostrarPuntaje || preguntas.length === 0) {
    preguntas.forEach((p) => { p.puntos = 0; });
    return { total: 0, escalaEtiqueta: '' };
  }

  const n = preguntas.length;
  let meta: number;
  let paso: number;

  if (escala === 'libre') {
    const libreValido = typeof puntajeLibre === 'number' && Number.isFinite(puntajeLibre) && puntajeLibre > 0
      ? Math.min(1000, Math.round(puntajeLibre * 10) / 10)
      : undefined;
    if (!libreValido) {
      preguntas.forEach((p) => { p.puntos = 1; });
      return { total: n, escalaEtiqueta: `${n} pts` };
    }
    meta = libreValido;
    if (meta < n * 0.25) paso = 0.1;
    else if (meta < n * 0.5) paso = 0.25;
    else if (meta <= 15) paso = 0.5;
    else paso = 1;
  } else {
    meta = escala === '5' ? 5 : escala === '10' ? 10 : 100;
    paso = escala === '100' ? 1 : escala === '10' ? 0.5 : 0.25;
  }

  const bruto = Math.floor((meta / n) / paso) * paso;
  const base = Math.max(paso, Math.round(bruto * 100) / 100);

  let suma = 0;
  for (let i = 0; i < n; i++) {
    preguntas[i].puntos = base;
    suma = Math.round((suma + base) * 100) / 100;
  }

  let restante = Math.round((meta - suma) * 100) / 100;
  let guard = 0;
  while (Math.abs(restante) >= paso - 0.001 && guard < 200) {
    const signo = restante > 0 ? 1 : -1;
    const idx = (n - 1 - (guard % n) + n) % n;
    const nuevo = Math.round((preguntas[idx].puntos + signo * paso) * 100) / 100;
    if (nuevo >= paso) {
      preguntas[idx].puntos = nuevo;
      restante = Math.round((restante - signo * paso) * 100) / 100;
    }
    guard++;
  }
  if (Math.abs(restante) > 0.001) {
    preguntas[n - 1].puntos = Math.round((preguntas[n - 1].puntos + restante) * 100) / 100;
  }

  const totalFinal = Math.round(preguntas.reduce((s, p) => s + p.puntos, 0) * 100) / 100;
  const etiqueta = escala === '5' ? formatearPuntos(totalFinal, true) : formatearPuntos(totalFinal);
  return { total: totalFinal, escalaEtiqueta: etiqueta };
}

function paginarPreguntas(preguntas: PreguntaEvaluacion[], extension: OpcionesEvaluacion['extension']): PreguntaEvaluacion[][] {
  if (extension === 'quiz' || preguntas.length <= 6) {
    return [preguntas];
  }
  const corte = Math.ceil(preguntas.length / 2);
  return [preguntas.slice(0, corte), preguntas.slice(corte)];
}

// ---------------------------------------------------------------- Versión B determinista

function clonarPreguntaParaB(p: PreguntaEvaluacion, nuevoNumero: number, azar: () => number): PreguntaEvaluacion {
  const filaB = p.filaIcono ? etiquetaFilaOral(nuevoNumero) : undefined;
  if (p.tipo === 'opcion-multiple') {
    const correctaId = p.opciones[p.indiceCorrecto]?.id;
    const opcionesB = permutarDistinto(p.opciones, azar, (o) => o.id);
    const nuevoIdx = Math.max(0, opcionesB.findIndex((o) => o.id === correctaId));
    const correcta = opcionesB[nuevoIdx];
    return {
      ...p,
      id: `${p.id}-b`,
      numero: nuevoNumero,
      filaIcono: filaB,
      opciones: opcionesB,
      indiceCorrecto: nuevoIdx,
      respuestaTexto: p.esVisualOral
        ? `${nuevoIdx + 1} (${correcta?.etiqueta ?? ''})`
        : `${letraOpcion(nuevoIdx)}) ${correcta?.etiqueta ?? ''}`,
    };
  }
  if (p.tipo === 'unir') {
    const ordenDerB = permutarDistinto(p.ordenDerecha, azar, (id) => id);
    return {
      ...p,
      id: `${p.id}-b`,
      numero: nuevoNumero,
      filaIcono: filaB,
      pares: [...p.pares],
      ordenDerecha: ordenDerB,
    };
  }
  if (p.tipo === 'completar') {
    return {
      ...p,
      id: `${p.id}-b`,
      numero: nuevoNumero,
      filaIcono: filaB,
      items: [...p.items],
      banco: p.banco ? permutarDistinto(p.banco, azar, (x) => x) : undefined,
    };
  }
  return {
    ...p,
    id: `${p.id}-b`,
    numero: nuevoNumero,
    filaIcono: filaB,
  };
}

function construirVersionB(
  versionA: VersionEvaluacion,
  codigoB: string,
  extension: OpcionesEvaluacion['extension'],
  esOralInicial: boolean,
  azar: () => number,
): VersionEvaluacion {
  // En los grados orales (Transición y 1.°), TODAS las preguntas conservan el mismo orden en A y B
  // para que el docente lea el guion en voz alta una sola vez para todo el grupo,
  // mientras las opciones internas de cada fila salen en distinto orden en la Versión B.
  const ordenB = esOralInicial
    ? [...versionA.preguntas]
    : permutarDistinto(versionA.preguntas, azar, (p) => p.idBase);

  const equivalenciaConA: Record<number, number> = {};
  const preguntasB = ordenB.map((orig, idx) => {
    const numB = idx + 1;
    equivalenciaConA[numB] = orig.numero;
    return clonarPreguntaParaB(orig, numB, azar);
  });

  const paginacion = paginarPreguntas(preguntasB, extension);
  return {
    version: 'B',
    codigo: codigoB,
    preguntas: preguntasB,
    totalPaginas: paginacion.length,
    paginacion,
    equivalenciaConA,
  };
}

// ---------------------------------------------------------------- Generador principal

export function generarEvaluacion(
  adaptado: ContenidoTemaAdaptado,
  op: OpcionesEvaluacion,
): EvaluacionGenerada {
  const { contexto } = adaptado;
  const nivel = normalizarGrado(contexto.grado, contexto.gradoNombre);
  const esTransicion = nivel === 0;
  const esOralInicial = nivel <= 1;
  const mostrarPuntaje = !esTransicion && op.mostrarPuntaje;
  const mostrarValoracionCaritas = esTransicion && Boolean(op.mostrarValoracionCaritas);

  // En grados orales (Transición y 1.°), solo se permiten preguntas escuchando y mirando dibujos o dibujando.
  const tiposSolicitados: TipoPreguntaEval[] =
    op.tiposActivos.length > 0 ? op.tiposActivos : ['opcion-multiple'];
  const tiposEfectivos: TipoPreguntaEval[] = esOralInicial
    ? (() => {
        const filtrados = tiposSolicitados.filter((t) => TIPOS_ORALES_PERMITIDOS.includes(t));
        return filtrados.length > 0 ? filtrados : ['opcion-multiple'];
      })()
    : tiposSolicitados;

  const azar = crearAzar(Math.max(1, op.semilla) * 73 + contexto.tituloTema.length * 19);
  const sufijoCodigo = String(10 + (Math.abs(op.semilla * 17 + contexto.tituloTema.length * 7) % 89));

  const preguntas: PreguntaEvaluacion[] = [];
  const objetivosOralesUsados = new Set<string>();
  const firmasUsadas = new Set<string>();

  const totalMeta = op.extension === 'quiz'
    ? (esOralInicial && adaptado.itemsPrueba.length >= 5 && tiposEfectivos.includes('opcion-multiple') ? Math.min(6, adaptado.itemsPrueba.length) : 5)
    : (esOralInicial ? 8 : 9);

  // 1) Prioriza los `item-prueba` reales del tema cuando "opción múltiple" está activo,
  // evitando repetir preguntas cuando el paquete incluye dos ítems con la misma respuesta correcta.
  if (tiposEfectivos.includes('opcion-multiple') && adaptado.itemsPrueba.length > 0) {
    const limiteItemsPrueba = op.extension === 'quiz' && esOralInicial
      ? Math.min(totalMeta, adaptado.itemsPrueba.length)
      : Math.min(op.extension === 'quiz' ? 3 : 6, adaptado.itemsPrueba.length);
    for (let i = 0; i < adaptado.itemsPrueba.length && preguntas.length < limiteItemsPrueba && preguntas.length < totalMeta; i++) {
      const it = adaptado.itemsPrueba[i];
      const idxResp = Math.max(0, Math.min(it.opciones.length - 1, it.respuesta - 1));
      const respCruda = it.opciones[idxResp]?.palabra ?? '';
      const respNorm = normalizar(respCruda);
      if (respNorm && (objetivosOralesUsados.has(respNorm) || firmasUsadas.has(`ip-${respNorm}`))) {
        continue;
      }
      const numItem = preguntas.length + 1;
      const icono = esOralInicial ? etiquetaFilaOral(numItem) : undefined;
      const p = convertirItemPrueba(it, numItem, esOralInicial, contexto, icono);
      if (p) {
        preguntas.push(p);
        const resp = p.opciones[p.indiceCorrecto]?.etiqueta;
        const kResp = resp ? normalizar(resp) : respNorm;
        if (kResp) {
          objetivosOralesUsados.add(kResp);
          firmasUsadas.add(`ip-${kResp}`);
        }
      }
    }
  }

  // 2) Completa el resto repartiendo entre los tipos efectivos sin admitir preguntas vacías ni duplicadas.
  const otrosTipos = tiposEfectivos.filter((t) => t !== 'opcion-multiple');
  const cicloTipos: TipoPreguntaEval[] =
    preguntas.length > 0 && otrosTipos.length > 0
      ? [...otrosTipos, ...tiposEfectivos]
      : tiposEfectivos;

  const contadorPorTipo: Record<TipoPreguntaEval, number> = {
    'opcion-multiple': 0,
    unir: 0,
    completar: 0,
    'verdadero-falso': 0,
    'respuesta-corta': 0,
  };

  let cursor = 0;
  let fallosSeguidos = 0;
  while (preguntas.length < totalMeta && cursor < 60 && fallosSeguidos < cicloTipos.length * 3) {
    const tipo = cicloTipos[cursor % cicloTipos.length];
    cursor++;

    const limiteAbiertas = esOralInicial ? 2 : (op.extension === 'quiz' ? 1 : 2);
    if (tipo === 'respuesta-corta' && contadorPorTipo['respuesta-corta'] >= limiteAbiertas && tiposEfectivos.length > 1) {
      fallosSeguidos++;
      continue;
    }

    const idxTipo = contadorPorTipo[tipo];
    const num = preguntas.length + 1;
    let construida: PreguntaEvaluacion | null = null;

    if (esOralInicial) {
      const icono = etiquetaFilaOral(num);
      if (tipo === 'opcion-multiple') {
        construida = construirOpcionMultipleVisualOral(adaptado, num, idxTipo, azar, icono, objetivosOralesUsados);
      } else if (tipo === 'respuesta-corta') {
        construida = construirRespuestaCorta(contexto, num, idxTipo, true, icono);
      }
    } else {
      if (tipo === 'opcion-multiple') {
        construida = construirOpcionMultiple(contexto, num, idxTipo, azar, firmasUsadas);
      } else if (tipo === 'unir') {
        construida = construirUnir(contexto, num, idxTipo, azar, firmasUsadas, adaptado.repaso);
      } else if (tipo === 'completar') {
        construida = construirCompletar(contexto, num, idxTipo, azar, firmasUsadas, adaptado.repaso);
      } else if (tipo === 'verdadero-falso') {
        construida = construirVerdaderoFalso(contexto, num, idxTipo, azar, firmasUsadas, adaptado.repaso);
      } else {
        construida = construirRespuestaCorta(contexto, num, idxTipo, false);
      }
    }

    if (construida) {
      contadorPorTipo[tipo]++;
      preguntas.push(construida);
      fallosSeguidos = 0;
    } else {
      fallosSeguidos++;
    }
  }

  // Si en un tema oral sin dibujos extra quedó por debajo del mínimo y respuesta-corta está permitida, añade un dibujo guiado.
  if (esOralInicial && preguntas.length === 0) {
    preguntas.push(construirRespuestaCorta(contexto, 1, 0, true, etiquetaFilaOral(1)));
  }

  const { total: puntajeTotal, escalaEtiqueta } = repartirPuntajes(
    preguntas,
    mostrarPuntaje,
    op.escalaPuntaje,
    op.puntajeLibre,
  );
  const reglaCaritas = mostrarValoracionCaritas ? calcularReglaCaritas(preguntas.length) : undefined;
  const paginacionA = paginarPreguntas(preguntas, op.extension);

  const versionA: VersionEvaluacion = {
    version: 'A',
    codigo: `A-${sufijoCodigo}`,
    preguntas,
    totalPaginas: paginacionA.length,
    paginacion: paginacionA,
  };

  const versionB = op.versionesAB
    ? construirVersionB(versionA, `B-${sufijoCodigo}`, op.extension, esOralInicial, crearAzar(op.semilla * 997 + 41))
    : undefined;

  // Guion de lectura en voz alta: SOLO en grados orales (Transición y 1.°) o si el docente activa lectura guiada desde 2.°.
  const guionLectura: GuionLecturaItem[] = [];
  if (esOralInicial) {
    for (const p of versionA.preguntas) {
      if (p.guionDocente) {
        guionLectura.push({
          numero: p.numero,
          fila: p.filaIcono,
          instruccion: p.guionDocente,
        });
      }
    }
  } else if (op.lecturaGuiada) {
    for (const p of versionA.preguntas) {
      const texto =
        p.tipo === 'opcion-multiple'
          ? (p.enunciado || p.consigna)
          : p.tipo === 'verdadero-falso'
            ? p.afirmacion
            : p.tipo === 'respuesta-corta'
              ? p.enunciado
              : p.consigna;
      guionLectura.push({
        numero: p.numero,
        instruccion: texto,
      });
    }
  }

  return {
    cartillaId: contexto.cartillaId,
    materia: contexto.materia,
    grado: contexto.grado,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    tituloEvaluacion: `${op.extension === 'quiz' ? 'Quiz' : 'Evaluación'} · ${contexto.tituloTema}`,
    personajeRuta: PERSONAJES_EVAL[contexto.materia],
    extension: op.extension,
    ahorrarTinta: op.ahorrarTinta,
    mostrarPuntaje,
    puntajeTotal,
    escalaEtiqueta,
    mostrarValoracionCaritas,
    reglaCaritas,
    versionesAB: Boolean(versionB),
    versionA,
    versionB,
    guionLectura,
    casillasObservacion: adaptado.casillasObservacion,
    incluirRespuestas: op.incluirRespuestas,
    esTransicion,
    esOralInicial,
  };
}

// ---------------------------------------------------------------- Distribución A/B y conteo de páginas

export interface CopiaEvaluacionAsignada {
  apodo?: string;
  version: VersionEvaluacion;
}

/** Asigna copias alternando A, B, A, B… en listas de niños, o según `modoSalida` cuando es copia en blanco. */
export function asignarVersionesPorApodo(
  apodos: (string | undefined)[],
  evaluacion: EvaluacionGenerada,
  modoSalida: ModoSalidaEval,
): CopiaEvaluacionAsignada[] {
  const tieneB = Boolean(evaluacion.versionesAB && evaluacion.versionB);
  const listaNombres = apodos.filter((a): a is string => Boolean(a && a.trim()));

  if (!tieneB) {
    if (listaNombres.length === 0) return [{ version: evaluacion.versionA }];
    return listaNombres.map((apodo) => ({ apodo, version: evaluacion.versionA }));
  }

  const verB = evaluacion.versionB!;
  if (listaNombres.length === 0) {
    if (modoSalida === 'solo-a') return [{ version: evaluacion.versionA }];
    if (modoSalida === 'solo-b') return [{ version: verB }];
    return [{ version: evaluacion.versionA }, { version: verB }];
  }

  if (modoSalida === 'solo-a') {
    return listaNombres.map((apodo) => ({ apodo, version: evaluacion.versionA }));
  }
  if (modoSalida === 'solo-b') {
    return listaNombres.map((apodo) => ({ apodo, version: verB }));
  }
  return listaNombres.map((apodo, idx) => ({
    apodo,
    version: idx % 2 === 0 ? evaluacion.versionA : verB,
  }));
}

/** Total exacto de páginas del PDF final (la hoja del docente siempre cuenta UNA sola vez al final). */
export function totalPaginasPdfEvaluacion(
  evaluacion: EvaluacionGenerada,
  apodos: (string | undefined)[],
  modoSalida: ModoSalidaEval,
): number {
  const copias = asignarVersionesPorApodo(apodos, evaluacion, modoSalida);
  const paginasEstudiantes = copias.reduce((acc, c) => acc + c.version.totalPaginas, 0);
  return paginasEstudiantes + (evaluacion.incluirRespuestas ? 1 : 0);
}
