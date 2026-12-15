// Generador de hojas imprimibles y proyectables para cada actividad del armador (actividades.json).
// No inventa vocabulario ni preguntas: toma únicamente las palabras, imágenes, audio y consignas
// que ya viven en la cartilla del tema y en las plantillas de actividades.json.
import type { Bloque, Impresion, ItemImagen, Material, Palabra, TemaDoc } from '../materiales/datos';
import datosActividades from './actividades.json';

export interface PlantillaActividad {
  id: string;
  nombre: string;
  fase: 'inicio' | 'desarrollo' | 'cierre';
  usa: 'laminas' | 'juego' | null;
  desdeGrado?: number;
  paraQue: string;
  necesita: string;
  pasos: string[];
  dice: string;
  minutos: Record<'45' | '55' | '90', number>;
  sinProyector: string;
  conProyector: string;
  observar: string;
}

export const PLANTILLAS_ACTIVIDAD = datosActividades.actividades as PlantillaActividad[];

const MARCA_ACTIVIDAD = '-act-';

/** Identificador determinístico de la hoja generada para una actividad de un tema. */
export const idHojaActividad = (temaId: string, actividadId: string): string =>
  `${temaId}${MARCA_ACTIVIDAD}${actividadId}`;

/** Indica si un identificador de material corresponde a una hoja generada de actividad. */
export const esHojaActividad = (materialId: string): boolean => materialId.includes(MARCA_ACTIVIDAD);

/** Extrae el id de actividad (`bingo`, `simon`, …) si `materialId` corresponde al tema dado. */
export function parsearIdHojaActividad(temaId: string, materialId: string): string | null {
  const prefijo = `${temaId}${MARCA_ACTIVIDAD}`;
  if (!materialId.startsWith(prefijo)) return null;
  const actId = materialId.slice(prefijo.length);
  return actId || null;
}

/**
 * Palabra visible de un tema según la cartilla: las cartillas en español generadas por
 * materiales_unidad.py guardan el término en `en` y dejan `es` vacío, mientras que las de inglés
 * muestran `en` y guardan la traducción en `es`.
 */
export function palabraVisible(p: { en: string; es: string }, cartilla: string): string {
  if (cartilla.startsWith('ingles')) return p.en || p.es;
  return p.es || p.en;
}

/** Extrae los bloques de palabra del tema conservando apoyos visuales y cantidades de sus láminas. */
function palabrasDelTema(tema: TemaDoc, cartilla: string): Palabra[] {
  const laminas = tema.materiales.find((m) => m.tipo === 'laminas');
  const deLaminas = laminas?.bloques.filter((b): b is Palabra => b.tipo === 'palabra') ?? [];
  if (deLaminas.length > 0) return deLaminas;
  const esIngles = cartilla.startsWith('ingles');
  return tema.palabras
    .map((p): Palabra => ({
      tipo: 'palabra',
      palabra: palabraVisible(p, cartilla),
      es: esIngles ? p.es : '',
      suena: p.suena,
      audio: p.audio,
      imagen: p.imagen,
    }))
    .filter((p) => Boolean(p.palabra));
}

function aItemImagen(p: Palabra): ItemImagen {
  const item: ItemImagen = { imagen: p.imagen, palabra: p.palabra };
  if (p.apoyo) item.apoyo = p.apoyo;
  if (p.cantidad) item.cantidad = p.cantidad;
  return item;
}

/** Rotación determinística para generar cartones distintos o barajas desordenadas sin aleatoriedad. */
function rotar<T>(lista: readonly T[], paso: number): T[] {
  if (lista.length <= 1) return [...lista];
  const k = ((paso % lista.length) + lista.length) % lista.length;
  return [...lista.slice(k), ...lista.slice(0, k)];
}

/** Reordena de forma determinística (índices pares y luego impares) para actividades de ordenar o memoria. */
function intercalar<T>(lista: readonly T[]): T[] {
  if (lista.length <= 2) return [...lista].reverse();
  const pares = lista.filter((_, i) => i % 2 === 0);
  const impares = lista.filter((_, i) => i % 2 === 1);
  return [...impares, ...pares];
}

/** Completa exactamente `n` celdas a partir de los elementos del tema (sin inventar términos nuevos). */
function completarCeldas<T>(base: readonly T[], n: number, desplazamiento: number): T[] {
  if (base.length === 0) return [];
  const rotada = rotar(base, desplazamiento);
  const salida: T[] = [];
  for (let i = 0; i < n; i++) salida.push(rotada[i % rotada.length]);
  return salida;
}

function llenarPlantilla(texto: string, tema: TemaDoc, resumenPalabras: string): string {
  return texto
    .split('{tema}')
    .join(tema.nombre.toLowerCase())
    .split('{palabras}')
    .join(resumenPalabras);
}

/**
 * Construye una hoja imprimible y proyectable para la actividad elegida usando exclusivamente
 * el vocabulario, las imágenes y el audio que ya existen en el tema de la cartilla.
 */
export function armarHojaActividad(
  actividad: PlantillaActividad,
  tema: TemaDoc,
  cartilla: string,
): Material {
  const palabras = palabrasDelTema(tema, cartilla);
  const items = palabras.map(aItemImagen);
  const resumenPalabras = palabras
    .slice(0, 5)
    .map((p) => p.palabra)
    .join(', ');
  const avisoColor = tema.materiales.find((m) => m.tipo === 'laminas')?.avisoColor;

  const bloques: Bloque[] = [
    {
      tipo: 'consigna',
      iconos: [],
      texto: actividad.dice,
      audio: `tts:es-CO:${actividad.dice}`,
    },
  ];

  let formato: 'carta' | 'media-carta' = 'media-carta';

  if (items.length > 0) {
    switch (actividad.id) {
      case 'bingo': {
        const cartonA = completarCeldas(items, 9, 0);
        const cartonB = completarCeldas(intercalar(items), 9, Math.max(1, Math.floor(items.length / 2)));
        bloques.push(
          { tipo: 'imagenes', titulo: 'Cartón A', columnas: 3, items: cartonA, etiquetas: true },
          { tipo: 'imagenes', titulo: 'Cartón B', columnas: 3, items: cartonB, etiquetas: true },
        );
        formato = 'carta';
        break;
      }
      case 'memoria': {
        const baseParejas = items.slice(0, 6);
        const cartas = intercalar([...baseParejas, ...baseParejas]);
        bloques.push({
          tipo: 'imagenes',
          titulo: 'Fichas para recortar (parejas)',
          columnas: baseParejas.length >= 4 ? 4 : Math.max(2, baseParejas.length),
          items: cartas,
          etiquetas: true,
          recortable: true,
        });
        formato = 'carta';
        break;
      }
      case 'escalera': {
        bloques.push({
          tipo: 'imagenes',
          titulo: 'Peldaños de la escalera',
          columnas: 2,
          items: items.slice(0, 10),
          etiquetas: true,
          recortable: true,
        });
        formato = 'carta';
        break;
      }
      case 'ordena': {
        const tarjetas = intercalar(items.slice(0, 8));
        bloques.push({
          tipo: 'imagenes',
          titulo: 'Tarjetas para ordenar',
          columnas: tarjetas.length >= 4 ? 4 : Math.max(2, tarjetas.length),
          items: tarjetas,
          etiquetas: true,
          recortable: true,
        });
        formato = 'carta';
        break;
      }
      case 'tienda': {
        bloques.push(
          {
            tipo: 'imagenes',
            titulo: 'Productos de la tienda',
            columnas: 3,
            items,
            etiquetas: true,
            recortable: true,
          },
          {
            tipo: 'tabla',
            columnas: ['Producto', 'Precio', 'Vueltas'],
            filas: items.map((it) => [it.palabra ?? '', '', '']),
          },
        );
        formato = 'carta';
        break;
      }
      case 'veoveo': {
        bloques.push({
          tipo: 'imagenes',
          titulo: 'Escena del tema',
          columnas: items.length >= 8 ? 4 : 3,
          items,
          etiquetas: false,
        });
        formato = 'media-carta';
        break;
      }
      case 'golosa': {
        bloques.push({
          tipo: 'imagenes',
          titulo: 'Casillas de la golosa',
          columnas: 2,
          items: items.slice(0, 10),
          etiquetas: true,
        });
        formato = 'carta';
        break;
      }
      case 'stop': {
        bloques.push(
          {
            tipo: 'tabla',
            columnas: ['Letra', '1', '2', '3', '4'],
            filas: Array.from({ length: 6 }, () => ['', '', '', '', '']),
          },
          {
            tipo: 'imagenes',
            titulo: 'Vocabulario del tema',
            columnas: items.length >= 8 ? 4 : 3,
            items,
            etiquetas: true,
          },
        );
        formato = 'carta';
        break;
      }
      case 'relevos':
      case 'mimica':
      case 'tingo':
      case 'telefono': {
        bloques.push({
          tipo: 'imagenes',
          titulo: 'Tarjetas del tema',
          columnas: 3,
          items,
          etiquetas: true,
          recortable: true,
        });
        formato = 'carta';
        break;
      }
      case 'simon':
      case 'proyectado':
      default: {
        bloques.push({
          tipo: 'imagenes',
          titulo: tema.nombre,
          columnas: items.length >= 8 ? 4 : 3,
          items,
          etiquetas: true,
        });
        formato = 'media-carta';
        break;
      }
    }

    // Las palabras del tema también quedan disponibles para proyectar una a una con su audio.
    bloques.push(...palabras);
  } else {
    formato = 'carta';
    bloques.push({
      tipo: 'nota',
      id: 'espacio-actividad',
      texto: '',
      etiqueta: `${actividad.nombre} · ${tema.nombre}`,
    });
  }

  // Guía del docente (nunca se proyecta ni entra en la hoja del niño).
  bloques.push(
    { tipo: 'guion', texto: actividad.dice, solo: 'docente' },
    { tipo: 'titulo', texto: 'Cómo se juega', nivel: 2, solo: 'docente' },
    {
      tipo: 'lista',
      items: actividad.pasos.map((p) => llenarPlantilla(p, tema, resumenPalabras || tema.nombre.toLowerCase())),
      solo: 'docente',
    },
    {
      tipo: 'parrafo',
      texto: `**Necesita:** ${llenarPlantilla(actividad.necesita, tema, resumenPalabras || tema.nombre.toLowerCase())}`,
      solo: 'docente',
    },
    { tipo: 'parrafo', texto: `**Qué observar:** ${actividad.observar}`, solo: 'docente' },
    { tipo: 'parrafo', texto: `**Sin proyector:** ${actividad.sinProyector}`, solo: 'docente' },
  );

  const impresiones: Impresion[] = [
    {
      nombre: formato === 'media-carta' ? 'Hoja de la pareja (dos por hoja)' : 'Hoja para los niños',
      oculta: ['guion', 'docente', 'palabra'],
      copias: formato === 'media-carta' ? 2 : 1,
      formato,
    },
    {
      nombre: 'Con guía del docente',
      oculta: ['palabra'],
      copias: 1,
      formato: 'carta',
    },
  ];

  return {
    id: idHojaActividad(tema.id, actividad.id),
    tipo: 'ficha',
    tema: tema.id,
    titulo: `${actividad.nombre} · ${tema.nombre}`,
    subtitulo: 'Hoja de actividad · se proyecta y se imprime',
    privacidad: 'publico',
    formatos: {
      proyectar: 'todo',
      imprimir: formato,
      copias: formato === 'media-carta' ? 2 : 1,
    },
    impresiones,
    ...(avisoColor ? { avisoColor } : {}),
    bloques,
  };
}

/** Busca una plantilla de actividad por su identificador. */
export const actividadPorId = (id: string): PlantillaActividad | undefined =>
  PLANTILLAS_ACTIVIDAD.find((a) => a.id === id);
