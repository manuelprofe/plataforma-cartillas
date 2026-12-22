// Guías de dirección y trazos vectoriales de línea central (una sola línea punteada) para números (0-9)
// y letras escolares (a-z, ñ, A-Z, Ñ y vocales tildadas) con la forma redonda de Didact Gothic ("bolita y palito").
// Coordenadas uniformes 0..100: y=16 línea superior, y=44 línea media (x-height), y=82 línea base, y=97 descendente.

const PI = Math.PI;

export interface PasoTrazo {
  /** Número de orden del trazo (1, 2, 3). */
  orden: number;
  /** Punto de inicio (0..100). */
  x: number;
  y: number;
  /** Dirección de la flecha corta desde el punto de inicio (0=derecha, 90=abajo, 180=izquierda, -90=arriba). */
  angulo: number;
  /** Si es curvo en sentido antihorario o horario. */
  curva?: 'izq' | 'der';
}

export type SegmentoTrazo =
  | { tipo: 'linea'; x1: number; y1: number; x2: number; y2: number }
  | { tipo: 'arco'; cx: number; cy: number; rx: number; ry: number; inicio: number; fin: number; antihorario?: boolean }
  | { tipo: 'cubic'; x1: number; y1: number; cx1: number; cy1: number; cx2: number; cy2: number; x2: number; y2: number }
  | { tipo: 'punto'; x: number; y: number };

export interface GlifoTrazo {
  /** Ancho natural de avance en unidades 0..100 (100 = alto de la caja de renglón). */
  ancho: number;
  /** Lista de trazos continuos por el centro de la letra. */
  trazos: SegmentoTrazo[][];
}

const lin = (x1: number, y1: number, x2: number, y2: number): SegmentoTrazo => ({ tipo: 'linea', x1, y1, x2, y2 });
const arco = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  inicio: number,
  fin: number,
  antihorario = false,
): SegmentoTrazo => ({ tipo: 'arco', cx, cy, rx, ry, inicio, fin, antihorario });
const cub = (
  x1: number,
  y1: number,
  cx1: number,
  cy1: number,
  cx2: number,
  cy2: number,
  x2: number,
  y2: number,
): SegmentoTrazo => ({ tipo: 'cubic', x1, y1, cx1, cy1, cx2, cy2, x2, y2 });
const pto = (x: number, y: number): SegmentoTrazo => ({ tipo: 'punto', x, y });
const circ = (cx: number, cy: number, r: number): SegmentoTrazo => arco(cx, cy, r, r, -0.25 * PI, 1.75 * PI, false);

/** Trazos de una sola línea central con la geometría escolar redonda de Didact Gothic. */
export const GLIFOS_TRAZO: Record<string, GlifoTrazo> = {
  // Números 0 a 9 (y: 16..82)
  '0': { ancho: 54, trazos: [[arco(50, 49, 21, 33, -0.5 * PI, 1.5 * PI, false)]] },
  '1': { ancho: 42, trazos: [[lin(36, 28, 53, 16), lin(53, 16, 53, 82)]] },
  '2': { ancho: 54, trazos: [[arco(50, 34, 20, 18, 1.04 * PI, 0.12 * PI, false), lin(68.6, 40.6, 29, 82), lin(29, 82, 71, 82)]] },
  '3': { ancho: 54, trazos: [[arco(49, 32, 18, 16, -0.82 * PI, 0.5 * PI, false), arco(50, 65, 20, 17, -0.5 * PI, 0.85 * PI, false)]] },
  '4': { ancho: 56, trazos: [[lin(58, 16, 26, 61), lin(26, 61, 73, 61)], [lin(58, 16, 58, 82)]] },
  '5': { ancho: 54, trazos: [[lin(67, 16, 35, 16), lin(35, 16, 32.8, 50.9), arco(49, 63, 21, 19, -0.78 * PI, 0.84 * PI, false)]] },
  '6': { ancho: 54, trazos: [[cub(61, 16, 38, 26, 30, 48, 30, 63), arco(50, 63, 20, 19, PI, 3 * PI, false)]] },
  '7': { ancho: 54, trazos: [[lin(28, 16, 72, 16), lin(72, 16, 40, 82)]] },
  '8': { ancho: 54, trazos: [[arco(50, 31, 17, 15, -0.5 * PI, 1.5 * PI, false)], [arco(50, 64, 20, 18, -0.5 * PI, 1.5 * PI, false)]] },
  '9': { ancho: 54, trazos: [[arco(50, 35, 20, 19, 0, 2 * PI, false)], [cub(70, 35, 70, 56, 60, 72, 39, 82)]] },

  // Minúsculas a-z y ñ (bolita y palito: yMid=44, yBase=82, cy=63, r=19, descendente y=97)
  a: { ancho: 52, trazos: [[circ(48, 63, 19)], [lin(67, 44, 67, 82)]] },
  b: { ancho: 52, trazos: [[lin(33, 16, 33, 82)], [arco(52, 63, 19, 19, PI, 3 * PI, false)]] },
  c: { ancho: 48, trazos: [[arco(51, 63, 19, 19, -0.22 * PI, 0.22 * PI, true)]] },
  d: { ancho: 52, trazos: [[circ(48, 63, 19)], [lin(67, 16, 67, 82)]] },
  e: { ancho: 52, trazos: [[lin(31, 63, 69, 63), arco(50, 63, 19, 19, 0, 0.21 * PI, true)]] },
  f: { ancho: 38, trazos: [[arco(55, 25, 10, 9, -0.24 * PI, PI, true), lin(45, 25, 45, 82)], [lin(35, 44, 59, 44)]] },
  g: { ancho: 52, trazos: [[circ(48, 63, 19)], [lin(67, 44, 67, 84), arco(50, 84, 17, 13, 0, 0.86 * PI, false)]] },
  h: { ancho: 50, trazos: [[lin(33, 16, 33, 82)], [arco(50, 58, 17, 14, PI, 0, false), lin(67, 58, 67, 82)]] },
  i: { ancho: 24, trazos: [[lin(50, 44, 50, 82)], [pto(50, 30)]] },
  j: { ancho: 28, trazos: [[lin(54, 44, 54, 85), arco(43, 85, 11, 12, 0, 0.78 * PI, false)], [pto(54, 30)]] },
  k: { ancho: 48, trazos: [[lin(34, 16, 34, 82)], [lin(65, 44, 34, 65)], [lin(45, 57, 67, 82)]] },
  l: { ancho: 24, trazos: [[lin(50, 16, 50, 82)]] },
  m: {
    ancho: 68,
    trazos: [
      [lin(24, 44, 24, 82)],
      [arco(37, 57, 13, 13, PI, 0, false), lin(50, 57, 50, 82)],
      [arco(63, 57, 13, 13, PI, 0, false), lin(76, 57, 76, 82)],
    ],
  },
  n: { ancho: 50, trazos: [[lin(33, 44, 33, 82)], [arco(50, 58, 17, 14, PI, 0, false), lin(67, 58, 67, 82)]] },
  'ñ': {
    ancho: 50,
    trazos: [
      [lin(33, 44, 33, 82)],
      [arco(50, 58, 17, 14, PI, 0, false), lin(67, 58, 67, 82)],
      [cub(35, 32, 43, 25, 57, 38, 65, 31)],
    ],
  },
  o: { ancho: 52, trazos: [[circ(50, 63, 19)]] },
  p: { ancho: 52, trazos: [[lin(33, 44, 33, 97)], [arco(52, 63, 19, 19, PI, 3 * PI, false)]] },
  q: { ancho: 52, trazos: [[circ(48, 63, 19)], [lin(67, 44, 67, 97)]] },
  r: { ancho: 36, trazos: [[lin(38, 44, 38, 82)], [arco(52, 58, 14, 14, PI, -0.35 * PI, false)]] },
  s: { ancho: 46, trazos: [[cub(64, 51, 60, 42, 36, 42, 36, 53), cub(36, 53, 36, 62, 65, 62, 65, 72), cub(65, 72, 65, 84, 38, 84, 34, 75)]] },
  t: { ancho: 38, trazos: [[lin(50, 26, 50, 82)], [lin(36, 44, 64, 44)]] },
  u: { ancho: 50, trazos: [[lin(33, 44, 33, 68), arco(50, 68, 17, 14, PI, 0, true)], [lin(67, 44, 67, 82)]] },
  v: { ancho: 48, trazos: [[lin(31, 44, 50, 82)], [lin(69, 44, 50, 82)]] },
  w: { ancho: 68, trazos: [[lin(21, 44, 34, 82), lin(34, 82, 50, 48), lin(50, 48, 66, 82), lin(66, 82, 79, 44)]] },
  x: { ancho: 48, trazos: [[lin(32, 44, 68, 82)], [lin(68, 44, 32, 82)]] },
  y: { ancho: 48, trazos: [[lin(33, 44, 50, 82)], [lin(67, 44, 42, 97)]] },
  z: { ancho: 48, trazos: [[lin(33, 44, 67, 44), lin(67, 44, 33, 82), lin(33, 82, 67, 82)]] },

  // Mayúsculas A-Z y Ñ (yTop=16, yBase=82)
  A: { ancho: 62, trazos: [[lin(50, 16, 26, 82)], [lin(50, 16, 74, 82)], [lin(34, 60, 66, 60)]] },
  B: {
    ancho: 56,
    trazos: [
      [lin(30, 16, 30, 82)],
      [lin(30, 16, 49, 16), arco(49, 31.5, 17, 15.5, -0.5 * PI, 0.5 * PI, false), lin(49, 47, 30, 47)],
      [lin(30, 47, 51, 47), arco(51, 64.5, 19, 17.5, -0.5 * PI, 0.5 * PI, false), lin(51, 82, 30, 82)],
    ],
  },
  C: { ancho: 60, trazos: [[arco(53, 49, 24, 33, -0.25 * PI, 0.25 * PI, true)]] },
  D: { ancho: 60, trazos: [[lin(30, 16, 30, 82)], [lin(30, 16, 44, 16), arco(44, 49, 27, 33, -0.5 * PI, 0.5 * PI, false), lin(44, 82, 30, 82)]] },
  E: { ancho: 54, trazos: [[lin(32, 16, 32, 82)], [lin(32, 16, 68, 16)], [lin(32, 48, 63, 48)], [lin(32, 82, 68, 82)]] },
  F: { ancho: 52, trazos: [[lin(32, 16, 32, 82)], [lin(32, 16, 68, 16)], [lin(32, 48, 62, 48)]] },
  G: { ancho: 62, trazos: [[arco(52, 49, 24, 33, -0.24 * PI, 0, true), lin(76, 49, 53, 49)]] },
  H: { ancho: 58, trazos: [[lin(29, 16, 29, 82)], [lin(71, 16, 71, 82)], [lin(29, 48, 71, 48)]] },
  I: { ancho: 28, trazos: [[lin(50, 16, 50, 82)]] },
  J: { ancho: 48, trazos: [[lin(63, 16, 63, 65), arco(47, 65, 16, 17, 0, 0.92 * PI, false)]] },
  K: { ancho: 56, trazos: [[lin(31, 16, 31, 82)], [lin(69, 16, 31, 52)], [lin(45, 40, 71, 82)]] },
  L: { ancho: 50, trazos: [[lin(32, 16, 32, 82), lin(32, 82, 68, 82)]] },
  M: { ancho: 66, trazos: [[lin(24, 82, 24, 16), lin(24, 16, 50, 58), lin(50, 58, 76, 16), lin(76, 16, 76, 82)]] },
  N: { ancho: 58, trazos: [[lin(29, 82, 29, 16), lin(29, 16, 71, 82), lin(71, 82, 71, 16)]] },
  'Ñ': {
    ancho: 58,
    trazos: [
      [lin(29, 82, 29, 22), lin(29, 22, 71, 82), lin(71, 82, 71, 22)],
      [cub(35, 11, 43, 5, 57, 17, 65, 10)],
    ],
  },
  O: { ancho: 64, trazos: [[arco(50, 49, 25, 33, -0.5 * PI, 1.5 * PI, false)]] },
  P: { ancho: 56, trazos: [[lin(32, 16, 32, 82)], [lin(32, 16, 51, 16), arco(51, 33, 19, 17, -0.5 * PI, 0.5 * PI, false), lin(51, 50, 32, 50)]] },
  Q: { ancho: 64, trazos: [[arco(50, 49, 25, 33, -0.5 * PI, 1.5 * PI, false)], [lin(56, 68, 74, 86)]] },
  R: {
    ancho: 58,
    trazos: [
      [lin(31, 16, 31, 82)],
      [lin(31, 16, 50, 16), arco(50, 33, 18, 17, -0.5 * PI, 0.5 * PI, false), lin(50, 50, 31, 50)],
      [lin(50, 50, 70, 82)],
    ],
  },
  S: { ancho: 56, trazos: [[cub(69, 28, 65, 14, 32, 14, 32, 31), cub(32, 31, 32, 47, 70, 47, 70, 65), cub(70, 65, 70, 84, 34, 84, 30, 70)]] },
  T: { ancho: 56, trazos: [[lin(26, 16, 74, 16)], [lin(50, 16, 50, 82)]] },
  U: { ancho: 58, trazos: [[lin(29, 16, 29, 60), arco(50, 60, 21, 22, PI, 0, true), lin(71, 60, 71, 16)]] },
  V: { ancho: 60, trazos: [[lin(27, 16, 50, 82)], [lin(73, 16, 50, 82)]] },
  W: { ancho: 68, trazos: [[lin(21, 16, 34, 82), lin(34, 82, 50, 38), lin(50, 38, 66, 82), lin(66, 82, 79, 16)]] },
  X: { ancho: 56, trazos: [[lin(28, 16, 72, 82)], [lin(72, 16, 28, 82)]] },
  Y: { ancho: 56, trazos: [[lin(28, 16, 50, 50)], [lin(72, 16, 50, 50)], [lin(50, 50, 50, 82)]] },
  Z: { ancho: 56, trazos: [[lin(29, 16, 71, 16), lin(71, 16, 29, 82), lin(29, 82, 71, 82)]] },

  // Espacios y signos frecuentes en palabras/frases de repaso
  ' ': { ancho: 30, trazos: [] },
  '.': { ancho: 20, trazos: [[pto(50, 80)]] },
  ',': { ancho: 20, trazos: [[lin(51, 78, 46, 90)]] },
  '-': { ancho: 34, trazos: [[lin(36, 62, 64, 62)]] },
  "'": { ancho: 18, trazos: [[lin(50, 18, 48, 30)]] },
  '!': { ancho: 22, trazos: [[lin(50, 16, 50, 64)], [pto(50, 80)]] },
  '¡': { ancho: 22, trazos: [[pto(50, 32)], [lin(50, 44, 50, 92)]] },
  '?': { ancho: 46, trazos: [[arco(49, 30, 16, 14, PI, 0.25 * PI, false), lin(60, 40, 50, 54), lin(50, 54, 50, 64)], [pto(50, 80)]] },
  '¿': { ancho: 46, trazos: [[pto(50, 32)], [lin(50, 44, 50, 54), lin(50, 54, 40, 68), arco(51, 78, 16, 14, -0.75 * PI, 0, true)]] },
};

/** Guías escolares de dirección (punto de inicio numerado y ángulo) alineadas a los trazos de Didact Gothic. */
export const GUIAS_TRAZO: Record<string, PasoTrazo[]> = {
  '0': [{ orden: 1, x: 50, y: 16, angulo: 195, curva: 'izq' }],
  '1': [{ orden: 1, x: 36, y: 28, angulo: -35 }, { orden: 2, x: 53, y: 16, angulo: 90 }],
  '2': [{ orden: 1, x: 30, y: 31, angulo: -30, curva: 'der' }, { orden: 2, x: 29, y: 82, angulo: 0 }],
  '3': [{ orden: 1, x: 34, y: 24, angulo: -15, curva: 'der' }],
  '4': [{ orden: 1, x: 58, y: 16, angulo: 125 }, { orden: 2, x: 58, y: 16, angulo: 90 }],
  '5': [{ orden: 1, x: 67, y: 16, angulo: 180 }, { orden: 2, x: 35, y: 16, angulo: 90 }],
  '6': [{ orden: 1, x: 61, y: 16, angulo: 150, curva: 'izq' }],
  '7': [{ orden: 1, x: 28, y: 16, angulo: 0 }, { orden: 2, x: 72, y: 16, angulo: 115 }],
  '8': [{ orden: 1, x: 50, y: 16, angulo: 195, curva: 'izq' }],
  '9': [{ orden: 1, x: 70, y: 35, angulo: -115, curva: 'izq' }, { orden: 2, x: 70, y: 35, angulo: 95 }],

  a: [{ orden: 1, x: 61, y: 50, angulo: 215, curva: 'izq' }, { orden: 2, x: 67, y: 44, angulo: 90 }],
  b: [{ orden: 1, x: 33, y: 16, angulo: 90 }, { orden: 2, x: 33, y: 63, angulo: -75, curva: 'der' }],
  c: [{ orden: 1, x: 65, y: 51, angulo: 210, curva: 'izq' }],
  d: [{ orden: 1, x: 61, y: 50, angulo: 215, curva: 'izq' }, { orden: 2, x: 67, y: 16, angulo: 90 }],
  e: [{ orden: 1, x: 31, y: 63, angulo: 0 }],
  f: [{ orden: 1, x: 62, y: 19, angulo: 195, curva: 'izq' }, { orden: 2, x: 35, y: 44, angulo: 0 }],
  g: [{ orden: 1, x: 61, y: 50, angulo: 215, curva: 'izq' }, { orden: 2, x: 67, y: 44, angulo: 90 }],
  h: [{ orden: 1, x: 33, y: 16, angulo: 90 }, { orden: 2, x: 33, y: 58, angulo: -55, curva: 'der' }],
  i: [{ orden: 1, x: 50, y: 44, angulo: 90 }, { orden: 2, x: 50, y: 30, angulo: 90 }],
  j: [{ orden: 1, x: 54, y: 44, angulo: 90 }, { orden: 2, x: 54, y: 30, angulo: 90 }],
  k: [{ orden: 1, x: 34, y: 16, angulo: 90 }, { orden: 2, x: 65, y: 44, angulo: 145 }],
  l: [{ orden: 1, x: 50, y: 16, angulo: 90 }],
  m: [{ orden: 1, x: 24, y: 44, angulo: 90 }, { orden: 2, x: 24, y: 57, angulo: -55, curva: 'der' }],
  n: [{ orden: 1, x: 33, y: 44, angulo: 90 }, { orden: 2, x: 33, y: 58, angulo: -55, curva: 'der' }],
  'ñ': [{ orden: 1, x: 33, y: 44, angulo: 90 }, { orden: 2, x: 35, y: 32, angulo: -10 }],
  o: [{ orden: 1, x: 63, y: 50, angulo: 215, curva: 'izq' }],
  p: [{ orden: 1, x: 33, y: 44, angulo: 90 }, { orden: 2, x: 33, y: 63, angulo: -75, curva: 'der' }],
  q: [{ orden: 1, x: 61, y: 50, angulo: 215, curva: 'izq' }, { orden: 2, x: 67, y: 44, angulo: 90 }],
  r: [{ orden: 1, x: 38, y: 44, angulo: 90 }, { orden: 2, x: 38, y: 58, angulo: -55, curva: 'der' }],
  s: [{ orden: 1, x: 64, y: 51, angulo: 205, curva: 'izq' }],
  t: [{ orden: 1, x: 50, y: 26, angulo: 90 }, { orden: 2, x: 36, y: 44, angulo: 0 }],
  u: [{ orden: 1, x: 33, y: 44, angulo: 90 }, { orden: 2, x: 67, y: 44, angulo: 90 }],
  v: [{ orden: 1, x: 31, y: 44, angulo: 63 }, { orden: 2, x: 69, y: 44, angulo: 117 }],
  w: [{ orden: 1, x: 21, y: 44, angulo: 71 }],
  x: [{ orden: 1, x: 32, y: 44, angulo: 47 }, { orden: 2, x: 68, y: 44, angulo: 133 }],
  y: [{ orden: 1, x: 33, y: 44, angulo: 66 }, { orden: 2, x: 67, y: 44, angulo: 115 }],
  z: [{ orden: 1, x: 33, y: 44, angulo: 0 }],

  A: [{ orden: 1, x: 50, y: 16, angulo: 110 }, { orden: 2, x: 50, y: 16, angulo: 70 }, { orden: 3, x: 34, y: 60, angulo: 0 }],
  B: [{ orden: 1, x: 30, y: 16, angulo: 90 }, { orden: 2, x: 30, y: 16, angulo: 0 }],
  C: [{ orden: 1, x: 70, y: 26, angulo: 205, curva: 'izq' }],
  D: [{ orden: 1, x: 30, y: 16, angulo: 90 }, { orden: 2, x: 30, y: 16, angulo: 0 }],
  E: [{ orden: 1, x: 32, y: 16, angulo: 90 }, { orden: 2, x: 32, y: 16, angulo: 0 }],
  F: [{ orden: 1, x: 32, y: 16, angulo: 90 }, { orden: 2, x: 32, y: 16, angulo: 0 }],
  G: [{ orden: 1, x: 70, y: 26, angulo: 205, curva: 'izq' }],
  H: [{ orden: 1, x: 29, y: 16, angulo: 90 }, { orden: 2, x: 71, y: 16, angulo: 90 }, { orden: 3, x: 29, y: 48, angulo: 0 }],
  I: [{ orden: 1, x: 50, y: 16, angulo: 90 }],
  J: [{ orden: 1, x: 63, y: 16, angulo: 90 }],
  K: [{ orden: 1, x: 31, y: 16, angulo: 90 }, { orden: 2, x: 69, y: 16, angulo: 135 }],
  L: [{ orden: 1, x: 32, y: 16, angulo: 90 }, { orden: 2, x: 32, y: 82, angulo: 0 }],
  M: [{ orden: 1, x: 24, y: 16, angulo: 90 }, { orden: 2, x: 24, y: 16, angulo: 58 }],
  N: [{ orden: 1, x: 29, y: 16, angulo: 90 }, { orden: 2, x: 29, y: 16, angulo: 55 }],
  'Ñ': [{ orden: 1, x: 29, y: 22, angulo: 90 }, { orden: 2, x: 35, y: 11, angulo: -10 }],
  O: [{ orden: 1, x: 50, y: 16, angulo: 200, curva: 'izq' }],
  P: [{ orden: 1, x: 32, y: 16, angulo: 90 }, { orden: 2, x: 32, y: 16, angulo: 0 }],
  Q: [{ orden: 1, x: 50, y: 16, angulo: 200, curva: 'izq' }, { orden: 2, x: 56, y: 68, angulo: 45 }],
  R: [{ orden: 1, x: 31, y: 16, angulo: 90 }, { orden: 2, x: 31, y: 16, angulo: 0 }],
  S: [{ orden: 1, x: 69, y: 28, angulo: 205, curva: 'izq' }],
  T: [{ orden: 1, x: 26, y: 16, angulo: 0 }, { orden: 2, x: 50, y: 16, angulo: 90 }],
  U: [{ orden: 1, x: 29, y: 16, angulo: 90 }],
  V: [{ orden: 1, x: 27, y: 16, angulo: 71 }, { orden: 2, x: 73, y: 16, angulo: 109 }],
  W: [{ orden: 1, x: 21, y: 16, angulo: 78 }],
  X: [{ orden: 1, x: 28, y: 16, angulo: 56 }, { orden: 2, x: 72, y: 16, angulo: 124 }],
  Y: [{ orden: 1, x: 28, y: 16, angulo: 57 }, { orden: 2, x: 72, y: 16, angulo: 123 }],
  Z: [{ orden: 1, x: 29, y: 16, angulo: 0 }],
};

/** Devuelve el glifo de línea central para un carácter, soportando vocales tildadas y diéresis. */
export function glifoDeCaracter(ch: string): GlifoTrazo | null {
  if (GLIFOS_TRAZO[ch]) return GLIFOS_TRAZO[ch];
  const nfd = ch.normalize('NFD');
  const base = nfd[0];
  const marca = nfd.slice(1);
  const gBase = GLIFOS_TRAZO[base];
  if (!gBase) return null;

  const esMayus = base >= 'A' && base <= 'Z';
  const extras: SegmentoTrazo[][] = [];
  if (marca.includes('\u0301')) {
    // Tilde aguda
    const ySup = esMayus ? 5 : 27;
    const yInf = esMayus ? 13 : 36;
    extras.push([lin(56, ySup, 46, yInf)]);
  } else if (marca.includes('\u0308')) {
    // Diéresis (ü / Ü)
    const yD = esMayus ? 9 : 31;
    extras.push([pto(42, yD)], [pto(58, yD)]);
  }
  return extras.length > 0 ? { ancho: gBase.ancho, trazos: [...gBase.trazos, ...extras] } : gBase;
}

/** Devuelve las guías de dirección de escritura para un carácter; si no hay específica, una guía de arriba hacia abajo. */
export function guiasDeCaracter(ch: string): PasoTrazo[] {
  const exacto = GUIAS_TRAZO[ch];
  if (exacto) return exacto;
  const sinTilde = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return GUIAS_TRAZO[sinTilde] ?? [{ orden: 1, x: 50, y: 22, angulo: 90 }];
}

export interface EstiloDibujoTrazo {
  /** 'solido' (modelo), 'punteado' (una sola línea punteada para repasar) o 'fantasma' (gris suave continuo). */
  modo: 'solido' | 'punteado' | 'fantasma';
  /** Mostrar los puntos numerados y flechas de dirección (solo en modelo de 1 carácter). */
  conGuias?: boolean;
  /** Color de trazo personalizado. */
  color?: string;
  /** Alineación horizontal dentro de la caja (por defecto centrado). */
  alineacion?: 'izq' | 'centro';
  /** Fuente de respaldo si aparece algún símbolo fuera del diccionario vectorial. */
  fuenteRespaldo?: string;
}

function pintarSegmentosGlifo(
  ctx: CanvasRenderingContext2D,
  glifo: GlifoTrazo,
  ox: number,
  oy: number,
  escX: number,
  escY: number,
  modo: 'solido' | 'punteado' | 'fantasma',
  color: string,
) {
  const tx = (px: number) => ox + (px - 50) * escX;
  const ty = (py: number) => oy + py * escY;
  const grosorBase = modo === 'solido' ? Math.max(2.4, escY * 4.4) : modo === 'fantasma' ? Math.max(2.4, escY * 4.2) : Math.max(1.8, escY * 2.8);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = grosorBase;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (modo === 'punteado') {
    const paso = Math.max(3, escY * 3.2);
    const hueco = Math.max(3.6, escY * 4.2);
    ctx.setLineDash([paso, hueco]);
  } else {
    ctx.setLineDash([]);
  }

  for (const trazo of glifo.trazos) {
    if (trazo.length === 1 && trazo[0].tipo === 'punto') {
      const p = trazo[0];
      ctx.beginPath();
      ctx.arc(tx(p.x), ty(p.y), Math.max(1.8, grosorBase * 0.65), 0, PI * 2);
      ctx.fill();
      continue;
    }

    ctx.beginPath();
    trazo.forEach((seg, idx) => {
      if (seg.tipo === 'linea') {
        if (idx === 0) ctx.moveTo(tx(seg.x1), ty(seg.y1));
        else ctx.lineTo(tx(seg.x1), ty(seg.y1));
        ctx.lineTo(tx(seg.x2), ty(seg.y2));
      } else if (seg.tipo === 'arco') {
        ctx.ellipse(tx(seg.cx), ty(seg.cy), seg.rx * escX, seg.ry * escY, 0, seg.inicio, seg.fin, Boolean(seg.antihorario));
      } else if (seg.tipo === 'cubic') {
        if (idx === 0) ctx.moveTo(tx(seg.x1), ty(seg.y1));
        else ctx.lineTo(tx(seg.x1), ty(seg.y1));
        ctx.bezierCurveTo(tx(seg.cx1), ty(seg.cy1), tx(seg.cx2), ty(seg.cy2), tx(seg.x2), ty(seg.y2));
      } else {
        ctx.moveTo(tx(seg.x), ty(seg.y));
        ctx.arc(tx(seg.x), ty(seg.y), Math.max(1.5, grosorBase * 0.55), 0, PI * 2);
      }
    });
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Dibuja una letra, número o palabra completa con trazos de línea central (Didact Gothic redonda),
 * alineada a las tres líneas de renglón (y=16 superior, y=44 media, y=82 base) dentro de `(x, y, w, h)`.
 * Si `modo === 'punteado'`, cada carácter sale como una sola línea punteada por el centro, nunca hueco.
 */
export function dibujarTextoTrazoVectorial(
  ctx: CanvasRenderingContext2D,
  texto: string,
  x: number,
  y: number,
  w: number,
  h: number,
  opciones: EstiloDibujoTrazo,
): void {
  const caracteres = Array.from(texto);
  if (caracteres.length === 0) return;

  const glifos = caracteres.map((ch) => ({ ch, glifo: glifoDeCaracter(ch) }));
  const gapUnidades = caracteres.length > 1 ? 6 : 0;
  const anchoTotalUnidades = glifos.reduce(
    (acc, item, i) => acc + (item.glifo?.ancho ?? 52) + (i > 0 ? gapUnidades : 0),
    0,
  );

  // Mantiene proporción redonda (escX === escY === h/100) siempre que el texto quepa en el ancho disponible.
  const escBase = h / 100;
  const factorAncho = anchoTotalUnidades > 0 ? Math.min(1, (w * 0.96) / (anchoTotalUnidades * escBase)) : 1;
  const escY = escBase * (caracteres.length > 1 ? Math.max(0.55, factorAncho) : 1);
  const escX = caracteres.length === 1 ? Math.min(escY, (w * 0.94) / Math.max(1, anchoTotalUnidades)) : escY;

  // Ancla la línea base a y + h * 0.82 aunque se haya reducido ligeramente la escala en palabras largas.
  const oy = y + h * 0.82 - 82 * escY;
  const anchoReal = anchoTotalUnidades * escX;
  const xInicio = opciones.alineacion === 'izq' ? x : x + (w - anchoReal) / 2;

  const color =
    opciones.color ??
    (opciones.modo === 'solido' ? '#111111' : opciones.modo === 'fantasma' ? '#c6c6c6' : '#333333');

  let cursorX = xInicio;
  for (const item of glifos) {
    const anchoCh = (item.glifo?.ancho ?? 52) * escX;
    const ox = cursorX + anchoCh / 2;

    if (item.glifo) {
      pintarSegmentosGlifo(ctx, item.glifo, ox, oy, escX, escY, opciones.modo, color);
    } else {
      // Respaldo limpio para cualquier carácter fuera del alfabeto español/inglés
      ctx.save();
      ctx.font = `400 ${Math.round(escY * 66)}px ${opciones.fuenteRespaldo ?? '"Didact Gothic", sans-serif'}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = color;
      ctx.fillText(item.ch, ox, oy + 82 * escY);
      ctx.restore();
    }

    if (opciones.conGuias && caracteres.length === 1) {
      ctx.save();
      const radioPto = Math.max(6, Math.min(9, escY * 5.2));
      // La flecha sale del punto numerado y tiene que verse: la consigna pide seguirla.
      const largoFlecha = Math.max(radioPto + 15, escY * 22);
      for (const g of guiasDeCaracter(item.ch)) {
        const gx = ox + (g.x - 50) * escX;
        const gy = oy + g.y * escY;
        const rad = (g.angulo * PI) / 180;
        const x2 = gx + Math.cos(rad) * largoFlecha;
        const y2 = gy + Math.sin(rad) * largoFlecha;

        ctx.strokeStyle = '#111111';
        ctx.lineWidth = Math.max(1.6, escY * 1.4);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Punta de flecha pequeña
        const ala = Math.max(3.5, escY * 3.4);
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - Math.cos(rad - 0.55) * ala, y2 - Math.sin(rad - 0.55) * ala);
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - Math.cos(rad + 0.55) * ala, y2 - Math.sin(rad + 0.55) * ala);
        ctx.stroke();

        ctx.fillStyle = '#111111';
        ctx.beginPath();
        ctx.arc(gx, gy, radioPto, 0, PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = `400 ${Math.round(radioPto * 1.25)}px ${opciones.fuenteRespaldo ?? '"Didact Gothic", sans-serif'}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(g.orden), gx, gy + 0.5);
      }
      ctx.restore();
    }

    cursorX += anchoCh + gapUnidades * escX;
  }
}
