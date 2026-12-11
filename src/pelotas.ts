// Datos y utilidades de la pelota del niño (ficha docs/fichas/pelota-del-nino.md).
// Los sprites WebP (12 cuadros con sombra en una sola tira horizontal) y el audio "bum"
// viven en public/pelota/ para compartirse entre todas las cartillas con muy poco peso.

export type DisenoPelota = 'futbol' | 'basquet' | 'voleibol' | 'tenis' | 'beisbol' | 'colores';

export interface InfoPelota {
  id: DisenoPelota;
  nombre: string;
  /** Frase amable que se dice en voz alta cuando el niño toca este diseño. */
  saludo: string;
}

export const PELOTA_PREDETERMINADA: DisenoPelota = 'futbol';
export const CUADROS_PELOTA = 12;
/** Relación alto/ancho de cada cuadro de la tira (180x300). */
export const PROPORCION_PELOTA = 5 / 3;
/** Fracción desde la parte superior del cuadro donde apoya la sombra en el piso. */
export const PISO_PELOTA = 0.829;
/** Altura normalizada (0 a 1) del centro de la pelota en cada uno de los 12 cuadros. */
export const ALTURAS_PELOTA = [0, 0.259, 0.5, 0.707, 0.866, 0.966, 1, 0.966, 0.866, 0.707, 0.5, 0.259] as const;

export const DISENOS_PELOTA: readonly InfoPelota[] = [
  { id: 'futbol', nombre: 'Fútbol', saludo: '¡Hola, soy tu pelota de fútbol y estoy lista para rebotar contigo!' },
  { id: 'basquet', nombre: 'Básquet', saludo: '¡Hola, soy tu pelota de básquet y vamos a dar grandes saltos!' },
  { id: 'voleibol', nombre: 'Voleibol', saludo: '¡Hola, soy tu pelota de voleibol y juntos llegaremos muy lejos!' },
  { id: 'tenis', nombre: 'Tenis', saludo: '¡Hola, soy tu pelota de tenis y reboto con mucha energía!' },
  { id: 'beisbol', nombre: 'Béisbol', saludo: '¡Hola, soy tu pelota de béisbol y me encanta recorrer el mapa contigo!' },
  { id: 'colores', nombre: 'Colores', saludo: '¡Hola, soy tu pelota de colores y traigo mucha alegría para jugar!' },
];

const IDS_PELOTA = new Set<string>(DISENOS_PELOTA.map((d) => d.id));

export function esDisenoPelota(valor: unknown): valor is DisenoPelota {
  return typeof valor === 'string' && IDS_PELOTA.has(valor);
}

export function pelotaDe(valor: unknown): DisenoPelota {
  return esDisenoPelota(valor) ? valor : PELOTA_PREDETERMINADA;
}

export function infoPelota(id: DisenoPelota): InfoPelota {
  return DISENOS_PELOTA.find((d) => d.id === id) ?? DISENOS_PELOTA[0];
}

export function spritePelota(id: DisenoPelota): string {
  return `${import.meta.env.BASE_URL}pelota/${id}.webp`;
}

export function iconoPelota(id: DisenoPelota): string {
  return `${import.meta.env.BASE_URL}pelota/${id}-icono.webp`;
}

export const AUDIO_BUM = `${import.meta.env.BASE_URL}pelota/bum.mp3`;

// ---------- Colores elegibles de la pelota (sin accesorios) ----------

export type ColorPelota = 'original' | 'dorado' | 'verde' | 'azul' | 'coral' | 'morado';

export interface InfoColorPelota {
  id: ColorPelota;
  nombre: string;
  hex: string;
  suave: string;
  borde: string;
  /** Filtro suave aplicado sobre la tira WebP cuando el niño elige un color propio. */
  filtroWebp?: string;
}

export const COLOR_PELOTA_PREDETERMINADO: ColorPelota = 'original';

export const COLORES_PELOTA: readonly InfoColorPelota[] = [
  { id: 'original', nombre: 'Clásico', hex: '#f4a62a', suave: '#fff6d8', borde: '#d98a12' },
  {
    id: 'dorado',
    nombre: 'Amarillo sol',
    hex: '#f5b800',
    suave: '#fff5cc',
    borde: '#c48600',
    filtroWebp: 'sepia(0.32) saturate(1.55) hue-rotate(8deg) brightness(1.04)',
  },
  {
    id: 'verde',
    nombre: 'Verde menta',
    hex: '#19a974',
    suave: '#dff7ee',
    borde: '#137a55',
    filtroWebp: 'sepia(0.35) saturate(1.5) hue-rotate(95deg)',
  },
  {
    id: 'azul',
    nombre: 'Azul cielo',
    hex: '#2b7de9',
    suave: '#e3f0ff',
    borde: '#1c59ad',
    filtroWebp: 'sepia(0.35) saturate(1.6) hue-rotate(175deg)',
  },
  {
    id: 'coral',
    nombre: 'Coral alegre',
    hex: '#e85d75',
    suave: '#fde7ec',
    borde: '#b53a51',
    filtroWebp: 'sepia(0.35) saturate(1.6) hue-rotate(312deg)',
  },
  {
    id: 'morado',
    nombre: 'Morado uva',
    hex: '#7e57c2',
    suave: '#efe8fb',
    borde: '#5a3998',
    filtroWebp: 'sepia(0.35) saturate(1.55) hue-rotate(235deg)',
  },
];

const IDS_COLOR_PELOTA = new Set<string>(COLORES_PELOTA.map((c) => c.id));

export function esColorPelota(valor: unknown): valor is ColorPelota {
  return typeof valor === 'string' && IDS_COLOR_PELOTA.has(valor);
}

export function colorPelotaDe(valor: unknown): ColorPelota {
  return esColorPelota(valor) ? valor : COLOR_PELOTA_PREDETERMINADO;
}

export function infoColorPelota(id: ColorPelota): InfoColorPelota {
  return COLORES_PELOTA.find((c) => c.id === id) ?? COLORES_PELOTA[0];
}

// ---------- Estelas desbloqueables de la pelota ----------

export type IdEstelaPelota = 'numeros' | 'signos' | 'utiles' | 'colores';

export interface EstelaPelota {
  id: IdEstelaPelota;
  nombre: string;
  /** Misiones completadas necesarias para abrir esta estela. */
  misiones: number;
  /** Muestra visual corta para reconocerla sin leer. */
  muestra: string;
  tipo: 'texto' | 'emoji' | 'chispas';
  piezas: readonly string[];
  colores: readonly string[];
}

const COLORES_ESTELA = ['#ec8f98', '#f0c040', '#7cc36a', '#4f8fd8', '#9a6ad0', '#ef8a3c'] as const;

export const ESTELAS_PELOTA: readonly EstelaPelota[] = [
  {
    id: 'numeros',
    nombre: 'Números',
    misiones: 0,
    muestra: '123',
    tipo: 'texto',
    piezas: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    colores: COLORES_ESTELA,
  },
  {
    id: 'signos',
    nombre: 'Signos',
    misiones: 2,
    muestra: '+×=',
    tipo: 'texto',
    piezas: ['+', '−', '×', '÷', '='],
    colores: COLORES_ESTELA,
  },
  {
    id: 'utiles',
    nombre: 'Útiles del salón',
    misiones: 4,
    muestra: '▲●■',
    tipo: 'texto',
    piezas: ['▲', '●', '■', '◆', '△', '○'],
    colores: ['#f0a500', '#19a974', '#e85d75', '#2b7de9'],
  },
  {
    id: 'colores',
    nombre: 'Chispas de colores',
    misiones: 0,
    muestra: '',
    tipo: 'chispas',
    piezas: [],
    colores: ['#ff5f6d', '#ffc371', '#fff36b', '#6bffb0', '#6bc5ff', '#c58bff'],
  },
];

/**
 * Devuelve la estela activa para la pelota: respeta las estelas desbloqueables por misiones
 * y mantiene compatibilidad con las estelas de colores anteriores de cada cartilla.
 */
export function resolverEstelaPelota(id: string | undefined, misionesHechas: number, coloresRespaldo?: readonly string[]): EstelaPelota {
  const propia = ESTELAS_PELOTA.find((e) => e.id === id);
  if (propia && misionesHechas >= propia.misiones) {
    return propia.id === 'colores' && coloresRespaldo?.length ? { ...propia, colores: coloresRespaldo } : propia;
  }
  if (id && !propia && coloresRespaldo?.length) {
    const chispas = ESTELAS_PELOTA.find((e) => e.id === 'colores')!;
    return { ...chispas, colores: coloresRespaldo };
  }
  return ESTELAS_PELOTA[0];
}
