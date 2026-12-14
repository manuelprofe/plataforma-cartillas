// Escala nacional de valoración del Decreto 1290 de 2009 (Colombia, notas de 1,0 a 5,0).
// Los rangos por defecto viven separados de los componentes y se derivan de tres mínimos
// (Básico, Alto y Superior) para garantizar que nunca existan huecos ni traslapes.

export const NOTA_MINIMA = 1.0;
export const NOTA_MAXIMA = 5.0;
export const PASO_ESCALA = 0.1;

export type NivelDesempeno = 'superior' | 'alto' | 'basico' | 'bajo';

export interface Desempeno {
  nivel: NivelDesempeno;
  etiqueta: 'Superior' | 'Alto' | 'Básico' | 'Bajo';
}

export interface EscalaDesempeno {
  minBasico: number;
  minAlto: number;
  minSuperior: number;
}

export interface RangoDesempeno extends Desempeno {
  min: number;
  max: number;
}

export const ESCALA_DECRETO_1290: Readonly<EscalaDesempeno> = {
  minBasico: 3.0,
  minAlto: 4.0,
  minSuperior: 4.6,
};

const ETIQUETAS: Record<NivelDesempeno, Desempeno['etiqueta']> = {
  superior: 'Superior',
  alto: 'Alto',
  basico: 'Básico',
  bajo: 'Bajo',
};

function redondearDecima(valor: number): number {
  return Math.round(valor * 10) / 10;
}

function acotar(valor: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, valor));
}

/**
 * Normaliza una escala para que siempre cumpla 1,0 < minBasico < minAlto < minSuperior <= 5,0
 * en pasos de 0,1, evitando huecos o traslapes entre niveles.
 */
export function normalizarEscala(escala: EscalaDesempeno): EscalaDesempeno {
  const minBasico = redondearDecima(
    acotar(escala.minBasico, NOTA_MINIMA + PASO_ESCALA, NOTA_MAXIMA - PASO_ESCALA * 2),
  );
  const minAlto = redondearDecima(
    acotar(escala.minAlto, minBasico + PASO_ESCALA, NOTA_MAXIMA - PASO_ESCALA),
  );
  const minSuperior = redondearDecima(
    acotar(escala.minSuperior, minAlto + PASO_ESCALA, NOTA_MAXIMA),
  );
  return { minBasico, minAlto, minSuperior };
}

/** Devuelve los límites válidos (min y max) para ajustar uno de los tres umbrales sin romper el orden. */
export function limitesUmbral(
  escala: EscalaDesempeno,
  campo: keyof EscalaDesempeno,
): { min: number; max: number } {
  const e = normalizarEscala(escala);
  if (campo === 'minBasico') {
    return {
      min: redondearDecima(NOTA_MINIMA + PASO_ESCALA),
      max: redondearDecima(e.minAlto - PASO_ESCALA),
    };
  }
  if (campo === 'minAlto') {
    return {
      min: redondearDecima(e.minBasico + PASO_ESCALA),
      max: redondearDecima(e.minSuperior - PASO_ESCALA),
    };
  }
  return {
    min: redondearDecima(e.minAlto + PASO_ESCALA),
    max: NOTA_MAXIMA,
  };
}

/** Ajusta uno de los mínimos manteniendo los cuatro rangos continuos, sin huecos ni traslapes. */
export function ajustarUmbralEscala(
  escala: EscalaDesempeno,
  campo: keyof EscalaDesempeno,
  valor: number,
): EscalaDesempeno {
  const actual = normalizarEscala(escala);
  if (!Number.isFinite(valor)) return actual;
  const { min, max } = limitesUmbral(actual, campo);
  return {
    ...actual,
    [campo]: redondearDecima(acotar(valor, min, max)),
  };
}

/** Genera la lista de décimas válidas dentro de un intervalo inclusivo [min, max]. */
export function opcionesDecimas(min: number, max: number): number[] {
  const inicio = Math.round(min * 10);
  const fin = Math.round(max * 10);
  const resultado: number[] = [];
  for (let i = inicio; i <= fin; i++) {
    resultado.push(i / 10);
  }
  return resultado;
}

/** Devuelve los cuatro rangos continuos derivados de la escala (Superior, Alto, Básico y Bajo). */
export function rangosDeEscala(escala: EscalaDesempeno = ESCALA_DECRETO_1290): RangoDesempeno[] {
  const e = normalizarEscala(escala);
  return [
    {
      nivel: 'superior',
      etiqueta: ETIQUETAS.superior,
      min: e.minSuperior,
      max: NOTA_MAXIMA,
    },
    {
      nivel: 'alto',
      etiqueta: ETIQUETAS.alto,
      min: e.minAlto,
      max: redondearDecima(e.minSuperior - PASO_ESCALA),
    },
    {
      nivel: 'basico',
      etiqueta: ETIQUETAS.basico,
      min: e.minBasico,
      max: redondearDecima(e.minAlto - PASO_ESCALA),
    },
    {
      nivel: 'bajo',
      etiqueta: ETIQUETAS.bajo,
      min: NOTA_MINIMA,
      max: redondearDecima(e.minBasico - PASO_ESCALA),
    },
  ];
}

/** Indica si la escala coincide exactamente con los rangos por defecto del Decreto 1290. */
export function esEscalaDecreto(escala: EscalaDesempeno): boolean {
  const e = normalizarEscala(escala);
  return (
    e.minBasico === ESCALA_DECRETO_1290.minBasico &&
    e.minAlto === ESCALA_DECRETO_1290.minAlto &&
    e.minSuperior === ESCALA_DECRETO_1290.minSuperior
  );
}

/** Convierte una nota numérica o en texto (con coma o punto decimal) a décimas dentro de [1,0; 5,0]. */
function leerNotaValida(nota: number | string | null | undefined): number | null {
  if (nota === null || nota === undefined) return null;
  if (typeof nota === 'string') {
    const limpio = nota.trim().replace(',', '.');
    if (!limpio) return null;
    const n = Number(limpio);
    if (!Number.isFinite(n) || n < NOTA_MINIMA || n > NOTA_MAXIMA) return null;
    return redondearDecima(n);
  }
  if (!Number.isFinite(nota) || nota < NOTA_MINIMA || nota > NOTA_MAXIMA) return null;
  return redondearDecima(nota);
}

/**
 * Función pura que devuelve el desempeño de la escala nacional para una nota dada
 * (número o texto con punto o coma decimal), o null si está vacía o fuera de rango.
 */
export function desempenoDe(
  nota: number | string | null | undefined,
  escala: EscalaDesempeno = ESCALA_DECRETO_1290,
): Desempeno | null {
  const valor = leerNotaValida(nota);
  if (valor === null) return null;
  const e = normalizarEscala(escala);
  if (valor >= e.minSuperior) return { nivel: 'superior', etiqueta: ETIQUETAS.superior };
  if (valor >= e.minAlto) return { nivel: 'alto', etiqueta: ETIQUETAS.alto };
  if (valor >= e.minBasico) return { nivel: 'basico', etiqueta: ETIQUETAS.basico };
  return { nivel: 'bajo', etiqueta: ETIQUETAS.bajo };
}
