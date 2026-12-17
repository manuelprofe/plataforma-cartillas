// Geometría de la hoja de las fichas: papel (carta, oficio, A4), orientación y 1 o 2 fichas por hoja.
// Todo se calcula a 150 puntos por pulgada; la vista previa, la impresión y el PDF usan exactamente estas medidas.
import type { FormatoHoja, Orientacion, Papel, TipoFichaId } from './tipos';

export const DPI = 150;
/** Margen parejo de cada ficha en puntos (9 mm), también junto a la línea de corte. */
export const MARGEN_FICHA = 54;
/** Ancho base del diseño: las fichas más angostas se dibujan reducidas, no apretadas. */
export const ANCHO_DISENO = 1100;

export const PAPELES: Record<Papel, { nombre: string; pulgadasAncho: number; pulgadasAlto: number; detalle: string }> = {
  carta: { nombre: 'Carta', pulgadasAncho: 8.5, pulgadasAlto: 11, detalle: '21,6 × 27,9 cm' },
  oficio: { nombre: 'Oficio', pulgadasAncho: 8.5, pulgadasAlto: 14, detalle: '21,6 × 35,6 cm' },
  a4: { nombre: 'A4', pulgadasAncho: 8.27, pulgadasAlto: 11.69, detalle: '21 × 29,7 cm' },
};

export const FORMATO_INICIAL: FormatoHoja = { papel: 'carta', orientacion: 'vertical', hojasPorPagina: 1 };

export interface CeldaHoja {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface GeometriaHoja {
  /** Tamaño de la hoja completa en puntos a 150 ppp. */
  ancho: number;
  alto: number;
  /** Tamaño de la hoja en puntos tipográficos (1/72 de pulgada) para el PDF. */
  ptAncho: number;
  ptAlto: number;
  celdas: CeldaHoja[];
  /** Línea de corte (2 por hoja): de (x1,y1) a (x2,y2). */
  corte?: [number, number, number, number];
}

export function geometriaHoja(f: FormatoHoja): GeometriaHoja {
  const p = PAPELES[f.papel];
  const vertical = f.orientacion === 'vertical';
  const ancho = Math.round((vertical ? p.pulgadasAncho : p.pulgadasAlto) * DPI);
  const alto = Math.round((vertical ? p.pulgadasAlto : p.pulgadasAncho) * DPI);
  const ptAncho = Math.round((vertical ? p.pulgadasAncho : p.pulgadasAlto) * 72);
  const ptAlto = Math.round((vertical ? p.pulgadasAlto : p.pulgadasAncho) * 72);
  if (f.hojasPorPagina === 1) {
    return { ancho, alto, ptAncho, ptAlto, celdas: [{ x: 0, y: 0, w: ancho, h: alto }] };
  }
  // 2 por hoja: hoja horizontal, dos fichas lado a lado; hoja vertical, una arriba y otra abajo.
  if (!vertical) {
    const w = Math.floor(ancho / 2);
    return {
      ancho, alto, ptAncho, ptAlto,
      celdas: [{ x: 0, y: 0, w, h: alto }, { x: w, y: 0, w: ancho - w, h: alto }],
      corte: [w, 0, w, alto],
    };
  }
  const h = Math.floor(alto / 2);
  return {
    ancho, alto, ptAncho, ptAlto,
    celdas: [{ x: 0, y: 0, w: ancho, h }, { x: 0, y: h, w: ancho, h: alto - h }],
    corte: [0, h, ancho, h],
  };
}

/** Escala del diseño: una ficha angosta se dibuja con la misma proporción, solo más pequeña. */
export function escalaDeCelda(w: number): number {
  return Math.min(1, w / ANCHO_DISENO);
}

/** Alto y ancho (en unidades de diseño) que tiene el cuerpo de una ficha en esa celda. */
export function cuerpoDeCelda(celda: { w: number; h: number }): { ancho: number; alto: number } {
  const s = escalaDeCelda(celda.w);
  const margen = MARGEN_FICHA / s;
  const ancho = celda.w / s - margen * 2;
  // Encabezado (~320 en diseño con consigna de dos líneas) y pie (~96).
  const alto = celda.h / s - margen * 2 - 330 - 60;
  return { ancho, alto };
}

/** Alto mínimo de un ejercicio por tipo, para saber cuántos caben en la hoja. */
const ALTO_MIN_EJERCICIO: Partial<Record<TipoFichaId, number>> = {
  'trazar-numeros': 150,
  'contar-escribir': 230,
  'sumas-restas': 120,
  'trazar-letras': 150,
  'silaba-inicial': 170,
  'vocabulario-ingles': 190,
  relacionar: 170,
  'completar-palabra': 270,
  'secuencia-numerica': 200,
};

/** Cuántos ejercicios (filas, pares, palabras…) llenan la hoja. Devuelve null si el tipo no usa cantidad. */
export function capacidadDeHoja(
  tipo: TipoFichaId,
  celda: { w: number; h: number },
  opciones?: { conDibujos?: boolean; formatoOperacion?: string; modoSecuencia?: string },
): { min: number; max: number; llena: number } | null {
  const { ancho, alto } = cuerpoDeCelda(celda);
  const bruto = (min: number, porFila = 1, extra = 0) => {
    const filas = Math.max(1, Math.floor((alto - extra) / min));
    return filas * porFila;
  };
  switch (tipo) {
    case 'vocabulario-ingles':
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!), 2);
    case 'relacionar':
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!), 2);
    case 'silaba-inicial':
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!), 2);
    case 'trazar-numeros':
    case 'trazar-letras':
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!), 2);
    case 'contar-escribir':
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!, ancho > 900 ? 2 : 1), 2);
    case 'completar-palabra':
      return rango(bruto(ALTO_MIN_EJERCICIO[tipo]!, ancho > 900 ? 2 : 1, 120), 2);
    case 'sumas-restas': {
      if (opciones?.conDibujos) return rango(bruto(190), 2);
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
      const llena = Math.max(5, Math.min(12, Math.round(alto / 125)));
      return { min: 3, max: 14, llena };
    }
    case 'ordenar-letras':
      return rango(bruto(210), 2);
    case 'comparar-numeros':
    case 'descomponer':
    case 'incognita':
    case 'doble-mitad':
    case 'contar-silabas':
    case 'separar-silabas':
    case 'mayusculas':
    case 'traducir':
      return rango(bruto(115, ancho > 900 ? 2 : 1), 4);
    case 'colorear-clave':
      return rango(Math.max(3, Math.min(10, Math.floor(ancho / 120))), 3);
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
