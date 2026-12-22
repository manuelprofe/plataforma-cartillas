// Geometría física de la hoja de fichas (carta, oficio Colombia 33 cm, A4; vertical u horizontal; 1 o 2 por hoja).
// La escala de acomodo y los márgenes se calculan SIEMPRE desde el tamaño físico en milímetros (equivalente a 150 DPI),
// de modo que exportar a 200 DPI en computador o 150 DPI en celular solo cambia la nitidez y nunca el acomodo.
import type { FormatoHoja, Orientacion, Papel, TipoFichaId } from './tipos';

/** Resolución base de referencia para el acomodo y la vista previa en pantalla. */
export const DPI = 150;
/** Resolución nítida para exportación PDF e impresión en computador (R1). */
export const DPI_ESCRITORIO = 200;
export const MM_POR_PULGADA = 25.4;

/** Margen histórico de referencia (equivalente a ~14,5 mm en carta a 150 DPI); la guía real vive en estiloFicha.ts. */
export const MARGEN_FICHA = 86;
/** Ancho base del diseño a 150 DPI: las fichas más angostas se dibujan reducidas, no apretadas. */
export const ANCHO_DISENO = 1100;

export const PAPELES: Record<Papel, { nombre: string; pulgadasAncho: number; pulgadasAlto: number; detalle: string }> = {
  carta: { nombre: 'Carta', pulgadasAncho: 8.5, pulgadasAlto: 11, detalle: '21,6 × 27,9 cm' },
  oficio: { nombre: 'Oficio', pulgadasAncho: 8.5, pulgadasAlto: 13, detalle: '21,6 × 33,0 cm' },
  a4: { nombre: 'A4', pulgadasAncho: 8.27, pulgadasAlto: 11.69, detalle: '21 × 29,7 cm' },
};

export const FORMATO_INICIAL: FormatoHoja = { papel: 'carta', orientacion: 'vertical', hojasPorPagina: 1 };

export type LadoCorte = 'izq' | 'der' | 'arriba' | 'abajo';

export interface CeldaHoja {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Dimensiones físicas reales de la celda en milímetros (independientes de los DPI). */
  mmW: number;
  mmH: number;
  /** Resolución con la que se calcularon x, y, w, h. */
  dpi: number;
  /** Lado de la celda que limita con la línea de corte cuando son 2 por hoja. */
  corteLado?: LadoCorte;
}

export interface GeometriaHoja {
  /** Tamaño de la hoja completa en píxeles al DPI indicado. */
  ancho: number;
  alto: number;
  /** Resolución usada para ancho, alto y celdas. */
  dpi: number;
  /** Tamaño físico real de la hoja en milímetros. */
  mmAncho: number;
  mmAlto: number;
  /** Tamaño de la hoja en puntos tipográficos (1/72 de pulgada) para el PDF. */
  ptAncho: number;
  ptAlto: number;
  celdas: CeldaHoja[];
  /** Línea de corte (2 por hoja): de (x1,y1) a (x2,y2) en píxeles del DPI indicado. */
  corte?: [number, number, number, number];
}

/** Elige 200 DPI en computador y 150 DPI en celulares de gama baja para cuidar memoria y velocidad (R1). */
export function dpiExportacion(): number {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('gama-baja')) {
    return DPI;
  }
  if (typeof navigator !== 'undefined') {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const pocaMemoria = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
    const pocosNucleos = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
    if (pocaMemoria || pocosNucleos) return DPI;
  }
  return DPI_ESCRITORIO;
}

export function geometriaHoja(f: FormatoHoja, dpi = DPI): GeometriaHoja {
  const p = PAPELES[f.papel];
  const vertical = f.orientacion === 'vertical';
  const pulgW = vertical ? p.pulgadasAncho : p.pulgadasAlto;
  const pulgH = vertical ? p.pulgadasAlto : p.pulgadasAncho;
  const mmAncho = pulgW * MM_POR_PULGADA;
  const mmAlto = pulgH * MM_POR_PULGADA;
  const ancho = Math.round(pulgW * dpi);
  const alto = Math.round(pulgH * dpi);
  const ptAncho = Math.round(pulgW * 72);
  const ptAlto = Math.round(pulgH * 72);

  if (f.hojasPorPagina === 1) {
    return {
      ancho,
      alto,
      dpi,
      mmAncho,
      mmAlto,
      ptAncho,
      ptAlto,
      celdas: [{ x: 0, y: 0, w: ancho, h: alto, mmW: mmAncho, mmH: mmAlto, dpi }],
    };
  }
  // 2 por hoja: hoja horizontal -> dos medias cartas verticales lado a lado; hoja vertical -> una arriba y otra abajo.
  if (!vertical) {
    const w = Math.floor(ancho / 2);
    const mmMitad = mmAncho / 2;
    return {
      ancho,
      alto,
      dpi,
      mmAncho,
      mmAlto,
      ptAncho,
      ptAlto,
      celdas: [
        { x: 0, y: 0, w, h: alto, mmW: mmMitad, mmH: mmAlto, dpi, corteLado: 'der' },
        { x: w, y: 0, w: ancho - w, h: alto, mmW: mmMitad, mmH: mmAlto, dpi, corteLado: 'izq' },
      ],
      corte: [w, 0, w, alto],
    };
  }
  const h = Math.floor(alto / 2);
  const mmMitad = mmAlto / 2;
  return {
    ancho,
    alto,
    dpi,
    mmAncho,
    mmAlto,
    ptAncho,
    ptAlto,
    celdas: [
      { x: 0, y: 0, w: ancho, h, mmW: mmAncho, mmH: mmMitad, dpi, corteLado: 'abajo' },
      { x: 0, y: h, w: ancho, h: alto - h, mmW: mmAncho, mmH: mmMitad, dpi, corteLado: 'arriba' },
    ],
    corte: [0, h, ancho, h],
  };
}

/**
 * Escala de acomodo basada en el ancho físico real de la celda (equivalente a 150 DPI).
 * Nunca cambia al pasar de 150 a 200 DPI: Carta 1/hoja y 2/hoja vertical dan 1,0; media carta vertical da 0,75.
 */
export function escalaLayoutDeCelda(celda: { mmW: number }): number {
  const anchoBase150 = (celda.mmW / MM_POR_PULGADA) * DPI;
  return Math.min(1, anchoBase150 / ANCHO_DISENO);
}

/** Escala del diseño compatible con ancho en píxeles y DPI opcional (siempre normalizado a 150 DPI). */
export function escalaDeCelda(w: number, dpi = DPI): number {
  const wBase150 = (w * DPI) / dpi;
  return Math.min(1, wBase150 / ANCHO_DISENO);
}

/** Alto y ancho (en unidades de diseño a 150 DPI) disponibles para el cuerpo de una ficha en esa celda. */
export function cuerpoDeCelda(celda: { w: number; h: number; mmW?: number; mmH?: number; dpi?: number; corteLado?: LadoCorte }): {
  ancho: number;
  alto: number;
} {
  const dpiCelda = celda.dpi ?? DPI;
  const mmW = celda.mmW ?? (celda.w / dpiCelda) * MM_POR_PULGADA;
  const mmH = celda.mmH ?? (celda.h / dpiCelda) * MM_POR_PULGADA;
  const s = escalaLayoutDeCelda({ mmW });

  const esDosHoriz = celda.corteLado === 'izq' || celda.corteLado === 'der';
  const esDosVert = celda.corteLado === 'arriba' || celda.corteLado === 'abajo';
  const mHorizMm = esDosHoriz ? 19 : esDosVert ? 20 : 29;
  const mVertMm = esDosHoriz ? 18 : esDosVert ? 19 : 28;
  // Franjas fijas típicas (encabezado + datos + consigna + autoevaluación + pie) en mm físicos.
  const franjasMm = esDosHoriz ? 53 : esDosVert ? 39.6 : 67.5;

  const anchoMm = Math.max(40, mmW - mHorizMm);
  const altoMm = Math.max(40, mmH - mVertMm - franjasMm);
  const pxPorMm = DPI / MM_POR_PULGADA;
  return {
    ancho: (anchoMm * pxPorMm) / s,
    alto: (altoMm * pxPorMm) / s,
  };
}

/** Alto mínimo de un ejercicio por tipo, para saber cuántos caben en la hoja. */
const ALTO_MIN_EJERCICIO: Partial<Record<TipoFichaId, number>> = {
  'sumas-restas': 120,
  'trazar-letras': 150,
  'silaba-inicial': 170,
  'vocabulario-ingles': 190,
  relacionar: 170,
  'completar-palabra': 270,
  'secuencia-numerica': 200,
};

export interface CompatibilidadFormato {
  compatible: boolean;
  motivo?: string;
  formatoSugerido?: FormatoHoja;
}

const TIPOS_INCOMPATIBLES_DOS_VERTICAL = new Set<TipoFichaId>([
  'sopa-letras',
  'colorear-clave',
  'laberinto',
  'unir-puntos',
]);

/** Indica si un tipo de ficha se lee bien en el formato elegido o si conviene cambiar de formato (ej. 2/hoja vertical). */
export function compatibilidadFormato(tipo: TipoFichaId, formato: FormatoHoja): CompatibilidadFormato {
  const esDosVertical = formato.hojasPorPagina === 2 && formato.orientacion === 'vertical';
  if (esDosVertical && TIPOS_INCOMPATIBLES_DOS_VERTICAL.has(tipo)) {
    return {
      compatible: false,
      motivo: 'En 2 por hoja vertical esta ficha queda muy pequeña para leer y escribir bien, así que conviene pasarla a media carta horizontal o a 1 ficha por hoja.',
      formatoSugerido: { ...formato, orientacion: 'horizontal', hojasPorPagina: 2 },
    };
  }
  return { compatible: true };
}

/** Techos de densidad por nivel de grado (0..4), alineados con DENSIDAD_POR_GRADO en estiloFicha.ts. */
const TECHO_SOPA_PALABRAS = [4, 5, 6, 8, 9] as const;
const TECHO_MOSAICO_LADO = [6, 7, 8, 9, 10] as const;
const TECHO_ORDENAR_PALABRAS = [4, 5, 5, 6, 6] as const;

function indiceGrado(grado?: number): number {
  if (typeof grado !== 'number' || !Number.isFinite(grado)) return 1;
  return Math.max(0, Math.min(4, Math.floor(grado)));
}

/** Cuántos ejercicios (filas, pares, palabras…) llenan la hoja. Devuelve null si el tipo no usa cantidad. */
export function capacidadDeHoja(
  tipo: TipoFichaId,
  celda: { w: number; h: number; mmW?: number; mmH?: number; dpi?: number; corteLado?: LadoCorte },
  opciones?: { conDibujos?: boolean; formatoOperacion?: string; modoSecuencia?: string; modoRelojes?: string; grado?: number; rangoMin?: number; rangoMax?: number; modoRelacionar?: string },
): { min: number; max: number; llena: number } | null {
  const { ancho, alto } = cuerpoDeCelda(celda);
  const esDosVert = celda.corteLado === 'arriba' || celda.corteLado === 'abajo';
  const gIdx = opciones?.grado !== undefined ? indiceGrado(opciones.grado) : null;
  const bruto = (min: number, porFila = 1, extra = 0) => {
    const filas = Math.max(1, Math.floor((alto - extra) / min));
    return filas * porFila;
  };
  // Cuántos valores tiene la serie del tema («del 1 al 10» son 10): por defecto sale uno de cada uno.
  const serie = Math.max(2, (opciones?.rangoMax ?? 10) - Math.max(1, opciones?.rangoMin ?? 1) + 1);
  switch (tipo) {
    case 'vocabulario-ingles':
      if (esDosVert) return { min: 2, max: 6, llena: 4 };
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!), 2);
    case 'relacionar':
      if (opciones?.modoRelacionar === 'numero-cantidad') return { min: 2, max: 12, llena: Math.min(10, serie) };
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!), 2);
    case 'silaba-inicial':
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!), 2);
    case 'trazar-numeros': {
      // Si no caben en una hoja salen en varias (paginas.ts); «0 al 9» cuenta el cero.
      const numeros = Math.min(20, (opciones?.rangoMax ?? 10) - (opciones?.rangoMin ?? 1) + 1);
      return { min: 2, max: Math.max(4, numeros), llena: Math.max(2, Math.min(10, numeros)) };
    }
    case 'trazar-letras':
      return rango(Math.min(5, bruto(ALTO_MIN_EJERCICIO[tipo]!)), 2);
    case 'contar-escribir':
      return { min: 2, max: 16, llena: Math.min(12, serie) };
    case 'completar-palabra':
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!, ancho > 900 ? 2 : 1, 120), 2);
    case 'sumas-restas': {
      if (opciones?.conDibujos) return { min: 2, max: 10, llena: Math.max(2, Math.min(4, bruto(250))) };
      if (opciones?.formatoOperacion === 'columna') {
        const cols = ancho > 1000 ? 4 : ancho > 700 ? 3 : 2;
        return rango(bruto(240, cols), 4);
      }
      return rango(bruto(120, ancho > 1000 ? 2 : 1), 4);
    }
    case 'secuencia-numerica': {
      if (opciones?.modoSecuencia === 'camino') {
        const porFila = casillasPorFilaCamino(ancho);
        const llena = Math.max(6, porFila * Math.max(2, Math.floor(alto / 250)));
        return { min: 6, max: 28, llena: Math.min(28, llena) };
      }
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!, opciones?.modoSecuencia === 'anterior-siguiente' ? 2 : 1), 1);
    }
    case 'sopa-letras': {
      const techo = gIdx !== null ? TECHO_SOPA_PALABRAS[gIdx] : 12;
      const porAlto = Math.max(4, Math.min(12, Math.round(alto / 135)));
      const llena = Math.max(3, Math.min(techo, porAlto));
      return { min: 3, max: Math.max(llena + 2, 12), llena };
    }
    case 'ordenar-letras': {
      const techo = gIdx !== null ? TECHO_ORDENAR_PALABRAS[gIdx] : 6;
      const llena = Math.max(2, Math.min(techo, bruto(210)));
      return rango(llena, 2);
    }
    case 'separar-silabas':
      // Va en una sola columna y con renglones altos para escribir cada sílaba.
      return rango(bruto(140, 1), 4);
    case 'comparar-numeros':
    case 'descomponer':
    case 'incognita':
    case 'doble-mitad':
    case 'contar-silabas':
    case 'mayusculas':
    case 'traducir':
      return rango(bruto(115, ancho > 900 ? 2 : 1), 4);
    case 'colorear-clave': {
      const techo = gIdx !== null ? TECHO_MOSAICO_LADO[gIdx] : 10;
      const llena = Math.max(6, Math.min(techo, Math.floor(ancho / 120)));
      return rango(llena, 4);
    }
    case 'monedas-billetes': {
      const esHoriz = ancho > alto * 1.15;
      if (esDosVert) return { min: 2, max: 4, llena: 4 };
      const cols = esHoriz && ancho > 1100 ? 2 : 1;
      const minH = gIdx === 0 ? 220 : 195;
      const llena = Math.max(3, Math.min(8, bruto(minH, cols)));
      return { min: 2, max: Math.max(llena, 8), llena };
    }
    case 'relojes': {
      if (gIdx === 0) {
        // Transición: filas de 3 relojes para encerrar
        const filas = esDosVert ? 2 : Math.max(2, Math.min(5, Math.floor(alto / 245)));
        return { min: 2, max: 5, llena: filas };
      }
      if (opciones?.modoRelojes === 'transcurrido') {
        const esHoriz = ancho > alto * 1.15;
        const cols = esHoriz && ancho > 1200 ? 2 : 1;
        const filas = esDosVert ? 2 : Math.max(2, Math.min(5, Math.floor(alto / 235)));
        const llena = Math.min(6, filas * cols);
        return { min: 2, max: 6, llena };
      }
      if (esDosVert) return { min: 3, max: 4, llena: 4 };
      const esHoriz = ancho > alto * 1.15;
      const cols = esHoriz ? (gIdx !== null && gIdx >= 3 ? 4 : 3) : (gIdx !== null && gIdx >= 3 && ancho > 980 ? 3 : 2);
      const minH = cols >= 3 ? 280 : 320;
      const filas = Math.max(2, Math.min(4, Math.floor(alto / minH)));
      const llena = Math.max(4, Math.min(12, cols * filas));
      return { min: 2, max: Math.max(llena, 12), llena };
    }
    case 'recta-numerica': {
      if (esDosVert) return { min: 2, max: 3, llena: 2 };
      const minH = gIdx === 0 ? 235 : 210;
      const llena = Math.max(3, Math.min(8, bruto(minH, 1)));
      return { min: 2, max: Math.max(llena, 8), llena };
    }
    case 'ordenar-oracion': {
      if (esDosVert) return { min: 2, max: 3, llena: 2 };
      const minH = gIdx !== null && gIdx <= 2 ? 230 : 205;
      const llena = Math.max(2, Math.min(8, bruto(minH, 1)));
      return { min: 2, max: Math.max(llena, 8), llena };
    }
    default:
      return null;
  }
}

/** Casillas por fila del camino de números: dependen del ancho útil de la ficha. */
export function casillasPorFilaCamino(anchoUtil: number): number {
  return Math.max(3, Math.min(8, Math.floor(anchoUtil / 240)));
}

function rango(llena: number, min: number): { min: number; max: number; llena: number } {
  const l = Math.max(min, llena);
  return { min, max: Math.max(l, min + 2), llena: l };
}

export function nombreFormato(f: FormatoHoja): string {
  const o: Orientacion = f.orientacion;
  return `${PAPELES[f.papel].nombre} ${o === 'vertical' ? 'vertical' : 'horizontal'}${f.hojasPorPagina === 2 ? ' (2 por hoja)' : ''}`;
}
