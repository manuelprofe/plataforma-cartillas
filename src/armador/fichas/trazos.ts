// Guías de dirección de escritura escolar para números (0-9) y letras (vocales y consonantes).
// Cada guía usa un sistema de coordenadas 0..100 superpuesto a la letra Didact Gothic punteada,
// con el punto de inicio numerado y la flecha direccional en blanco y negro.

export interface PasoTrazo {
  /** Número de orden del trazo (1, 2, 3). */
  orden: number;
  /** Punto de inicio (0..100). */
  x: number;
  y: number;
  /** Dirección de la flecha corta desde el punto de inicio (ángulo en grados: 0=derecha, 90=abajo, 180=izquierda, -90=arriba). */
  angulo: number;
  /** Si es curvo en sentido antihorario o horario, se dibuja una flechita indicadora. */
  curva?: 'izq' | 'der';
}

/** Guías escolares de trazo para dígitos y letras (minúsculas y mayúsculas). */
export const GUIAS_TRAZO: Record<string, PasoTrazo[]> = {
  // Números 0 a 9 (dirección escolar estándar: de arriba hacia abajo, curvas antihorarias)
  '0': [{ orden: 1, x: 50, y: 14, angulo: 195, curva: 'izq' }],
  '1': [{ orden: 1, x: 42, y: 24, angulo: -35 }, { orden: 2, x: 54, y: 16, angulo: 90 }],
  '2': [{ orden: 1, x: 32, y: 28, angulo: -25, curva: 'der' }, { orden: 2, x: 30, y: 80, angulo: 0 }],
  '3': [{ orden: 1, x: 32, y: 24, angulo: -15, curva: 'der' }],
  '4': [{ orden: 1, x: 54, y: 16, angulo: 120 }, { orden: 2, x: 60, y: 16, angulo: 90 }],
  '5': [{ orden: 1, x: 36, y: 18, angulo: 90 }, { orden: 2, x: 36, y: 18, angulo: 0 }],
  '6': [{ orden: 1, x: 62, y: 16, angulo: 150, curva: 'izq' }],
  '7': [{ orden: 1, x: 28, y: 18, angulo: 0 }, { orden: 2, x: 70, y: 18, angulo: 112 }],
  '8': [{ orden: 1, x: 50, y: 16, angulo: 195, curva: 'izq' }],
  '9': [{ orden: 1, x: 64, y: 28, angulo: 200, curva: 'izq' }, { orden: 2, x: 64, y: 26, angulo: 90 }],

  // Vocales minúsculas (forma Didact Gothic: 'a' de un solo piso, redonda con palito recto)
  a: [{ orden: 1, x: 62, y: 40, angulo: 205, curva: 'izq' }, { orden: 2, x: 66, y: 38, angulo: 90 }],
  e: [{ orden: 1, x: 34, y: 58, angulo: 0 }, { orden: 2, x: 66, y: 54, angulo: 225, curva: 'izq' }],
  i: [{ orden: 1, x: 50, y: 38, angulo: 90 }, { orden: 2, x: 50, y: 22, angulo: 90 }],
  o: [{ orden: 1, x: 52, y: 38, angulo: 200, curva: 'izq' }],
  u: [{ orden: 1, x: 34, y: 38, angulo: 90 }, { orden: 2, x: 66, y: 38, angulo: 90 }],

  // Vocales mayúsculas
  A: [{ orden: 1, x: 50, y: 16, angulo: 110 }, { orden: 2, x: 50, y: 16, angulo: 70 }, { orden: 3, x: 34, y: 58, angulo: 0 }],
  E: [{ orden: 1, x: 34, y: 18, angulo: 90 }, { orden: 2, x: 34, y: 18, angulo: 0 }],
  I: [{ orden: 1, x: 50, y: 18, angulo: 90 }],
  O: [{ orden: 1, x: 50, y: 16, angulo: 200, curva: 'izq' }],
  U: [{ orden: 1, x: 30, y: 18, angulo: 90 }],

  // Consonantes minúsculas frecuentes
  b: [{ orden: 1, x: 34, y: 16, angulo: 90 }, { orden: 2, x: 36, y: 44, angulo: -15, curva: 'der' }],
  c: [{ orden: 1, x: 64, y: 42, angulo: 205, curva: 'izq' }],
  d: [{ orden: 1, x: 64, y: 42, angulo: 205, curva: 'izq' }, { orden: 2, x: 66, y: 16, angulo: 90 }],
  f: [{ orden: 1, x: 60, y: 18, angulo: 160, curva: 'izq' }, { orden: 2, x: 34, y: 42, angulo: 0 }],
  g: [{ orden: 1, x: 64, y: 42, angulo: 205, curva: 'izq' }, { orden: 2, x: 66, y: 40, angulo: 90 }],
  h: [{ orden: 1, x: 34, y: 16, angulo: 90 }, { orden: 2, x: 36, y: 44, angulo: -15, curva: 'der' }],
  j: [{ orden: 1, x: 54, y: 38, angulo: 90 }, { orden: 2, x: 54, y: 22, angulo: 90 }],
  k: [{ orden: 1, x: 34, y: 16, angulo: 90 }, { orden: 2, x: 64, y: 40, angulo: 135 }],
  l: [{ orden: 1, x: 50, y: 16, angulo: 90 }],
  m: [{ orden: 1, x: 24, y: 38, angulo: 90 }, { orden: 2, x: 26, y: 44, angulo: -15, curva: 'der' }],
  n: [{ orden: 1, x: 34, y: 38, angulo: 90 }, { orden: 2, x: 36, y: 44, angulo: -15, curva: 'der' }],
  'ñ': [{ orden: 1, x: 34, y: 38, angulo: 90 }, { orden: 2, x: 34, y: 24, angulo: 0 }],
  p: [{ orden: 1, x: 34, y: 38, angulo: 90 }, { orden: 2, x: 36, y: 42, angulo: -15, curva: 'der' }],
  q: [{ orden: 1, x: 64, y: 42, angulo: 205, curva: 'izq' }, { orden: 2, x: 66, y: 38, angulo: 90 }],
  r: [{ orden: 1, x: 38, y: 38, angulo: 90 }, { orden: 2, x: 40, y: 44, angulo: -20 }],
  s: [{ orden: 1, x: 62, y: 40, angulo: 200, curva: 'izq' }],
  t: [{ orden: 1, x: 48, y: 20, angulo: 90 }, { orden: 2, x: 34, y: 40, angulo: 0 }],
  v: [{ orden: 1, x: 30, y: 38, angulo: 70 }, { orden: 2, x: 70, y: 38, angulo: 110 }],
  w: [{ orden: 1, x: 22, y: 38, angulo: 75 }],
  x: [{ orden: 1, x: 30, y: 38, angulo: 45 }, { orden: 2, x: 70, y: 38, angulo: 135 }],
  y: [{ orden: 1, x: 32, y: 38, angulo: 68 }, { orden: 2, x: 68, y: 38, angulo: 112 }],
  z: [{ orden: 1, x: 30, y: 38, angulo: 0 }],

  // Consonantes mayúsculas frecuentes
  B: [{ orden: 1, x: 34, y: 18, angulo: 90 }, { orden: 2, x: 34, y: 18, angulo: 0 }],
  C: [{ orden: 1, x: 66, y: 24, angulo: 205, curva: 'izq' }],
  D: [{ orden: 1, x: 34, y: 18, angulo: 90 }, { orden: 2, x: 34, y: 18, angulo: 0 }],
  F: [{ orden: 1, x: 34, y: 18, angulo: 90 }, { orden: 2, x: 34, y: 18, angulo: 0 }],
  G: [{ orden: 1, x: 66, y: 24, angulo: 205, curva: 'izq' }],
  H: [{ orden: 1, x: 30, y: 18, angulo: 90 }, { orden: 2, x: 70, y: 18, angulo: 90 }, { orden: 3, x: 30, y: 48, angulo: 0 }],
  J: [{ orden: 1, x: 58, y: 18, angulo: 90 }],
  K: [{ orden: 1, x: 34, y: 18, angulo: 90 }, { orden: 2, x: 68, y: 18, angulo: 135 }],
  L: [{ orden: 1, x: 34, y: 18, angulo: 90 }, { orden: 2, x: 34, y: 80, angulo: 0 }],
  M: [{ orden: 1, x: 24, y: 18, angulo: 90 }, { orden: 2, x: 24, y: 18, angulo: 62 }],
  N: [{ orden: 1, x: 30, y: 18, angulo: 90 }, { orden: 2, x: 30, y: 18, angulo: 55 }],
  'Ñ': [{ orden: 1, x: 30, y: 22, angulo: 90 }, { orden: 2, x: 34, y: 10, angulo: 0 }],
  P: [{ orden: 1, x: 34, y: 18, angulo: 90 }, { orden: 2, x: 34, y: 18, angulo: 0 }],
  Q: [{ orden: 1, x: 50, y: 16, angulo: 200, curva: 'izq' }, { orden: 2, x: 56, y: 66, angulo: 45 }],
  R: [{ orden: 1, x: 34, y: 18, angulo: 90 }, { orden: 2, x: 34, y: 18, angulo: 0 }],
  S: [{ orden: 1, x: 64, y: 22, angulo: 200, curva: 'izq' }],
  T: [{ orden: 1, x: 50, y: 18, angulo: 90 }, { orden: 2, x: 26, y: 18, angulo: 0 }],
  V: [{ orden: 1, x: 28, y: 18, angulo: 70 }, { orden: 2, x: 72, y: 18, angulo: 110 }],
  W: [{ orden: 1, x: 20, y: 18, angulo: 75 }],
  X: [{ orden: 1, x: 28, y: 18, angulo: 52 }, { orden: 2, x: 72, y: 18, angulo: 128 }],
  Y: [{ orden: 1, x: 28, y: 18, angulo: 55 }, { orden: 2, x: 72, y: 18, angulo: 125 }],
  Z: [{ orden: 1, x: 28, y: 18, angulo: 0 }],
};

/** Devuelve las guías de dirección de escritura para un carácter; si no hay específica, una guía de arriba hacia abajo. */
export function guiasDeCaracter(ch: string): PasoTrazo[] {
  const exacto = GUIAS_TRAZO[ch];
  if (exacto) return exacto;
  const sinTilde = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return GUIAS_TRAZO[sinTilde] ?? [{ orden: 1, x: 50, y: 22, angulo: 90 }];
}
