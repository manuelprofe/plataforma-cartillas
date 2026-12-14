// Datos y utilidades para el informe descriptivo de transición, organizado en las seis
// dimensiones del desarrollo infantil (cognitiva, comunicativa, corporal, socioafectiva,
// estética y ética). Las frases base están en lenguaje positivo y sin calificativos que comparen.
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
