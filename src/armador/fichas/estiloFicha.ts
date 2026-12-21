// Guía de estilo única para las tres familias de fichas (hojas sueltas, guías de trabajo y evaluaciones).
// Todas las medidas viven aquí en milímetros (mm) y puntos tipográficos (pt), y se traducen a unidades de diseño
// a 150 DPI para que el acomodo sea idéntico al exportar a 150 DPI o a 200 DPI.
import { NOMBRE } from '../../marca';
import { DPI, MM_POR_PULGADA, type CeldaHoja, escalaLayoutDeCelda } from './hoja';
import type { EncabezadoInstitucional, FormatoHoja, MateriaFicha, TipoFichaId } from './tipos';

export const PT_POR_PULGADA = 72;
export const RUTA_FIRMA_GRIS = 'marca/firma/firma-gris.png';
/** Proporción real de public/marca/firma/firma-gris.png (962 × 184 px). */
export const FIRMA_PROPORCION = 962 / 184;

/** Única familia tipográfica escolar redonda (bolita y palito) para toda la ficha. */
export const FUENTE_FICHA = '"Didact Gothic", sans-serif';

/** Didact Gothic tiene un solo peso (400): nunca se pide 700 para evitar negrita falsa; título y consigna destacan por tamaño. */
export const PESOS_FICHA = {
  colegio: 400,
  titulo: 400,
  subtitulo: 400,
  datos: 400,
  consigna: 400,
  ejercicio: 400,
  opcion: 400,
  trazo: 400,
  autoevaluacion: 400,
  pie: 400,
  sello: 400,
} as const;

export type NivelGrado = 0 | 1 | 2 | 3 | 4;

export interface MargenesMm {
  sup: number;
  inf: number;
  izq: number;
  der: number;
}

export interface EscalaTipograficaPt {
  colegio: number;
  titulo: number;
  subtitulo: number;
  datos: number;
  consigna: number;
  ejercicio: number;
  opcion: number;
  trazo: number;
  pie: number;
}

export interface MedidasManoMm {
  renglonMm: number;
  casillaLetraMm: number;
  casillaResultadoAnchoMm: number;
  casillaResultadoAltoMm: number;
  burbujaMm: number;
  puntoUnionMm: number;
  sepPuntosMm: number;
  dibujoMinMm: number;
  pasilloLaberintoMm: number;
}

export interface DensidadGrado {
  sopaTam: number;
  sopaPalabras: number;
  sopaMaxLargo: number;
  sopaDiagonal: boolean;
  ordenarMaxLargo: number;
  ordenarPrimeraPista: boolean;
  laberintoCols: number;
  laberintoFilas: number;
  mosaicoLado: number;
  mosaicoClaves: number;
  evaluacionPreguntas: number;
}

export type IconoAccionId = 'lapiz' | 'crayola' | 'unir' | 'lupa' | 'tijera' | 'contar';

/** Pisos mínimos absolutos en pt físicos al escalar a 2 por hoja (75 %). */
export const PISOS_PT = {
  colegio: 7.5,
  titulo: 12.5,
  subtitulo: 8,
  datos: 8.5,
  consigna: 9.5,
  ejercicio: 9.5,
  opcion: 9,
  pie: 8,
} as const;

export const TIPOGRAFIA_POR_GRADO: Record<NivelGrado, EscalaTipograficaPt> = {
  0: { colegio: 8.5, titulo: 18, subtitulo: 10, datos: 10.5, consigna: 13.5, ejercicio: 14, opcion: 13, trazo: 40, pie: 8.5 },
  1: { colegio: 8.5, titulo: 17.5, subtitulo: 10, datos: 10, consigna: 13, ejercicio: 13, opcion: 12, trazo: 32, pie: 8.5 },
  2: { colegio: 8.5, titulo: 17, subtitulo: 9.5, datos: 10, consigna: 12, ejercicio: 12, opcion: 11, trazo: 25, pie: 8 },
  3: { colegio: 8.5, titulo: 16.5, subtitulo: 9.5, datos: 9.5, consigna: 11.5, ejercicio: 11, opcion: 10.5, trazo: 20, pie: 8 },
  4: { colegio: 8.5, titulo: 16, subtitulo: 9, datos: 9.5, consigna: 11, ejercicio: 10.5, opcion: 10, trazo: 18, pie: 8 },
};

export const MEDIDAS_MANO_POR_GRADO: Record<NivelGrado, MedidasManoMm> = {
  0: { renglonMm: 16, casillaLetraMm: 14, casillaResultadoAnchoMm: 18, casillaResultadoAltoMm: 14, burbujaMm: 7, puntoUnionMm: 4, sepPuntosMm: 22, dibujoMinMm: 28, pasilloLaberintoMm: 17 },
  1: { renglonMm: 13, casillaLetraMm: 11, casillaResultadoAnchoMm: 16, casillaResultadoAltoMm: 12, burbujaMm: 6.5, puntoUnionMm: 3.5, sepPuntosMm: 18, dibujoMinMm: 24, pasilloLaberintoMm: 14 },
  2: { renglonMm: 10, casillaLetraMm: 9.5, casillaResultadoAnchoMm: 14, casillaResultadoAltoMm: 10, burbujaMm: 5.5, puntoUnionMm: 3, sepPuntosMm: 15, dibujoMinMm: 20, pasilloLaberintoMm: 11.5 },
  3: { renglonMm: 8.5, casillaLetraMm: 8.5, casillaResultadoAnchoMm: 13, casillaResultadoAltoMm: 9, burbujaMm: 5, puntoUnionMm: 3, sepPuntosMm: 13, dibujoMinMm: 18, pasilloLaberintoMm: 9.5 },
  4: { renglonMm: 7.5, casillaLetraMm: 8, casillaResultadoAnchoMm: 12, casillaResultadoAltoMm: 8.5, burbujaMm: 4.5, puntoUnionMm: 2.8, sepPuntosMm: 12, dibujoMinMm: 16, pasilloLaberintoMm: 8 },
};

export const DENSIDAD_POR_GRADO: Record<NivelGrado, DensidadGrado> = {
  0: { sopaTam: 6, sopaPalabras: 4, sopaMaxLargo: 5, sopaDiagonal: false, ordenarMaxLargo: 4, ordenarPrimeraPista: true, laberintoCols: 5, laberintoFilas: 6, mosaicoLado: 6, mosaicoClaves: 4, evaluacionPreguntas: 5 },
  1: { sopaTam: 8, sopaPalabras: 5, sopaMaxLargo: 6, sopaDiagonal: false, ordenarMaxLargo: 5, ordenarPrimeraPista: true, laberintoCols: 7, laberintoFilas: 8, mosaicoLado: 7, mosaicoClaves: 4, evaluacionPreguntas: 6 },
  2: { sopaTam: 9, sopaPalabras: 6, sopaMaxLargo: 7, sopaDiagonal: false, ordenarMaxLargo: 6, ordenarPrimeraPista: false, laberintoCols: 9, laberintoFilas: 10, mosaicoLado: 8, mosaicoClaves: 4, evaluacionPreguntas: 8 },
  3: { sopaTam: 10, sopaPalabras: 8, sopaMaxLargo: 8, sopaDiagonal: true, ordenarMaxLargo: 7, ordenarPrimeraPista: false, laberintoCols: 11, laberintoFilas: 12, mosaicoLado: 9, mosaicoClaves: 5, evaluacionPreguntas: 10 },
  4: { sopaTam: 12, sopaPalabras: 9, sopaMaxLargo: 10, sopaDiagonal: true, ordenarMaxLargo: 9, ordenarPrimeraPista: false, laberintoCols: 13, laberintoFilas: 14, mosaicoLado: 10, mosaicoClaves: 5, evaluacionPreguntas: 12 },
};

export function normalizarGrado(grado?: number, gradoNombre?: string): NivelGrado {
  if (typeof grado === 'number' && Number.isFinite(grado)) {
    if (grado <= 0) return 0;
    if (grado === 1) return 1;
    if (grado === 2) return 2;
    if (grado === 3) return 3;
    return 4;
  }
  const t = (gradoNombre ?? '').toLowerCase();
  if (/transi|jardin|preescolar|^0/.test(t)) return 0;
  if (/primero|^1/.test(t)) return 1;
  if (/segundo|^2/.test(t)) return 2;
  if (/tercero|^3/.test(t)) return 3;
  return 4;
}

/** Convierte milímetros físicos a píxeles base a 150 DPI. */
export function mmABasePx(mm: number): number {
  return (mm / MM_POR_PULGADA) * DPI;
}

/** Convierte puntos tipográficos físicos a píxeles base a 150 DPI. */
export function ptABasePx(pt: number): number {
  return (pt / PT_POR_PULGADA) * DPI;
}

/** Convierte milímetros físicos a unidades del lienzo (ya escalado por `escalaLayout`). */
export function mmADiseno(mm: number, escalaLayout: number): number {
  return mmABasePx(mm) / escalaLayout;
}

/**
 * Convierte un tamaño nominal en `pt` (a 100 %) a unidades de diseño respetando el piso mínimo físico en 2/hoja.
 * Si se desea un tamaño físico exacto independiente de la escala (p. ej. el pie), pasar `pisoPtFisico = ptNominal`.
 */
export function ptADiseno(ptNominal: number, escalaLayout: number, pisoPtFisico = 0): number {
  const ptReal = Math.max(pisoPtFisico, ptNominal * escalaLayout);
  return ptABasePx(ptReal) / escalaLayout;
}

/** Márgenes físicos reales (en mm) para cada uno de los 4 formatos de hoja. */
export function margenesCeldaMm(celda: Pick<CeldaHoja, 'corteLado'>, formato: FormatoHoja): MargenesMm {
  if (formato.hojasPorPagina === 2) {
    if (celda.corteLado === 'der') return { sup: 9, inf: 9, izq: 9, der: 10 };
    if (celda.corteLado === 'izq') return { sup: 9, inf: 9, izq: 10, der: 9 };
    if (celda.corteLado === 'abajo') return { sup: 9, inf: 10, izq: 10, der: 10 };
    if (celda.corteLado === 'arriba') return { sup: 10, inf: 9, izq: 10, der: 10 };
    return { sup: 9, inf: 9, izq: 9, der: 10 };
  }
  if (formato.orientacion === 'horizontal') {
    return { sup: 15, inf: 14, izq: 14, der: 14 };
  }
  if (formato.papel === 'oficio') {
    return { sup: 15, inf: 15, izq: 15, der: 14 };
  }
  return { sup: 14, inf: 14, izq: 15, der: 14 };
}

/** Dimensiones físicas reales de la firma de marca (`firma-gris.png`, 962 × 184 px, 5,23:1). */
export function dimensionesFirmaMm(dosPorHoja: boolean): { ancho: number; alto: number } {
  const ancho = dosPorHoja ? 24 : 32;
  return { ancho, alto: Number((ancho / FIRMA_PROPORCION).toFixed(2)) };
}

let promesaFirma: Promise<HTMLImageElement | null> | null = null;

/** Precarga y cachea en memoria `/public/marca/firma/firma-gris.png` con respaldo silencioso sin conexión. */
export function cargarFirmaGris(): Promise<HTMLImageElement | null> {
  if (typeof Image === 'undefined') return Promise.resolve(null);
  if (!promesaFirma) {
    const base = import.meta.env.BASE_URL;
    promesaFirma = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = `${base}${RUTA_FIRMA_GRIS}`;
    });
  }
  return promesaFirma;
}

/** Asocia un ícono vectorial escolar de apoyo a cada tipo de ficha (usado en Transición y 1.° — R3). */
export function iconoAccionDeTipo(tipo: TipoFichaId): IconoAccionId {
  switch (tipo) {
    case 'colorear':
    case 'colorear-clave':
      return 'crayola';
    case 'relacionar':
    case 'vocabulario-ingles':
    case 'unir-puntos':
    case 'laberinto':
      return 'unir';
    case 'sopa-letras':
    case 'silaba-inicial':
      return 'lupa';
    case 'contar-escribir':
    case 'contar-silabas':
    case 'monedas-billetes':
      return 'contar';
    case 'relojes':
      return 'lupa';
    default:
      return 'lapiz';
  }
}

/** Dibuja un ícono vectorial limpio en blanco y negro (sin emojis) para consignas de Transición y 1.°. */
export function dibujarIconoAccion(
  ctx: CanvasRenderingContext2D,
  icono: IconoAccionId,
  x: number,
  y: number,
  lado: number,
): void {
  ctx.save();
  ctx.strokeStyle = '#111111';
  ctx.fillStyle = '#111111';
  ctx.lineWidth = Math.max(1.8, lado * 0.065);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const cx = x + lado / 2;
  const r = lado * 0.36;

  if (icono === 'lapiz') {
    ctx.beginPath();
    ctx.moveTo(x + lado * 0.2, y + lado * 0.8);
    ctx.lineTo(x + lado * 0.28, y + lado * 0.56);
    ctx.lineTo(x + lado * 0.68, y + lado * 0.16);
    ctx.lineTo(x + lado * 0.84, y + lado * 0.32);
    ctx.lineTo(x + lado * 0.44, y + lado * 0.72);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + lado * 0.58, y + lado * 0.26);
    ctx.lineTo(x + lado * 0.74, y + lado * 0.42);
    ctx.stroke();
  } else if (icono === 'crayola') {
    ctx.beginPath();
    ctx.moveTo(x + lado * 0.16, y + lado * 0.84);
    ctx.lineTo(x + lado * 0.34, y + lado * 0.76);
    ctx.lineTo(x + lado * 0.82, y + lado * 0.28);
    ctx.lineTo(x + lado * 0.72, y + lado * 0.18);
    ctx.lineTo(x + lado * 0.24, y + lado * 0.66);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + lado * 0.38, y + lado * 0.52);
    ctx.lineTo(x + lado * 0.48, y + lado * 0.62);
    ctx.moveTo(x + lado * 0.56, y + lado * 0.34);
    ctx.lineTo(x + lado * 0.66, y + lado * 0.44);
    ctx.stroke();
  } else if (icono === 'unir') {
    ctx.beginPath();
    ctx.arc(x + lado * 0.22, y + lado * 0.28, lado * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + lado * 0.78, y + lado * 0.72, lado * 0.1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + lado * 0.32, y + lado * 0.34);
    ctx.quadraticCurveTo(cx, y + lado * 0.22, x + lado * 0.68, y + lado * 0.64);
    ctx.stroke();
  } else if (icono === 'lupa') {
    ctx.beginPath();
    ctx.arc(x + lado * 0.44, y + lado * 0.44, r * 0.78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + lado * 0.64, y + lado * 0.64);
    ctx.lineTo(x + lado * 0.86, y + lado * 0.86);
    ctx.stroke();
  } else if (icono === 'tijera') {
    ctx.beginPath();
    ctx.arc(x + lado * 0.26, y + lado * 0.3, lado * 0.12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + lado * 0.26, y + lado * 0.7, lado * 0.12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + lado * 0.37, y + lado * 0.36);
    ctx.lineTo(x + lado * 0.84, y + lado * 0.68);
    ctx.moveTo(x + lado * 0.37, y + lado * 0.64);
    ctx.lineTo(x + lado * 0.84, y + lado * 0.32);
    ctx.stroke();
  } else {
    // contar: tres círculos ordenados en triángulo
    const pts: [number, number][] = [
      [cx, y + lado * 0.26],
      [x + lado * 0.28, y + lado * 0.7],
      [x + lado * 0.72, y + lado * 0.7],
    ];
    for (const [px, py] of pts) {
      ctx.beginPath();
      ctx.arc(px, py, lado * 0.12, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  ctx.restore();
}

/** Tramas vectoriales limpias para distinguir categorías en fotocopia blanco y negro (clave / respuestas). */
export function dibujarTramaBN(
  ctx: CanvasRenderingContext2D,
  indice: number,
  x: number,
  y: number,
  w: number,
  h: number,
  paso = 10,
): void {
  const patron = ((indice % 6) + 6) % 6;
  if (patron === 0) return; // Blanco limpio
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = '#333333';
  ctx.fillStyle = '#333333';
  ctx.lineWidth = 1.4;

  if (patron === 1) {
    // Rayas diagonales /
    for (let d = -h; d < w + h; d += paso) {
      ctx.beginPath();
      ctx.moveTo(x + d, y + h);
      ctx.lineTo(x + d + h, y);
      ctx.stroke();
    }
  } else if (patron === 2) {
    // Puntos finos
    for (let py = y + paso / 2; py < y + h; py += paso) {
      for (let px = x + paso / 2; px < x + w; px += paso) {
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (patron === 3) {
    // Rayas horizontales
    for (let py = y + paso * 0.6; py < y + h; py += paso) {
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + w, py);
      ctx.stroke();
    }
  } else if (patron === 4) {
    // Cuadrícula
    for (let px = x + paso * 0.6; px < x + w; px += paso) {
      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(px, y + h);
      ctx.stroke();
    }
    for (let py = y + paso * 0.6; py < y + h; py += paso) {
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + w, py);
      ctx.stroke();
    }
  } else {
    // Rayas diagonales cruzadas
    for (let d = -h; d < w + h; d += paso * 1.15) {
      ctx.beginPath();
      ctx.moveTo(x + d, y + h);
      ctx.lineTo(x + d + h, y);
      ctx.moveTo(x + d, y);
      ctx.lineTo(x + d + h, y + h);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Carita vectorial limpia en blanco y negro (línea pura, sin emoji ni rellenos grises). */
export function dibujarCaritaVectorial(
  ctx: CanvasRenderingContext2D,
  estado: 'bien' | 'casi' | 'ayuda',
  cx: number,
  cy: number,
  radio: number,
): void {
  ctx.save();
  ctx.strokeStyle = '#111111';
  ctx.fillStyle = '#111111';
  ctx.lineWidth = Math.max(1.8, radio * 0.12);
  ctx.lineCap = 'round';

  // Contorno del rostro
  ctx.beginPath();
  ctx.arc(cx, cy, radio, 0, Math.PI * 2);
  ctx.stroke();

  // Ojos
  const ojoR = Math.max(1.5, radio * 0.12);
  ctx.beginPath();
  ctx.arc(cx - radio * 0.34, cy - radio * 0.2, ojoR, 0, Math.PI * 2);
  ctx.arc(cx + radio * 0.34, cy - radio * 0.2, ojoR, 0, Math.PI * 2);
  ctx.fill();

  // Boca
  ctx.beginPath();
  if (estado === 'bien') {
    ctx.arc(cx, cy + radio * 0.05, radio * 0.44, 0.18 * Math.PI, 0.82 * Math.PI);
  } else if (estado === 'casi') {
    ctx.moveTo(cx - radio * 0.36, cy + radio * 0.32);
    ctx.lineTo(cx + radio * 0.36, cy + radio * 0.32);
  } else {
    ctx.arc(cx, cy + radio * 0.58, radio * 0.38, 1.2 * Math.PI, 1.8 * Math.PI);
  }
  ctx.stroke();
  ctx.restore();
}

/** Franja de autoevaluación de una fila con 3 caritas vectoriales al pie del cuerpo (R2). */
export function dibujarAutoevaluacion(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  ancho: number,
  alto: number,
  escalaLayout: number,
  compacto: boolean,
): void {
  ctx.save();
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = Math.max(1.3, mmADiseno(0.3, escalaLayout));
  ctx.strokeRect(x, y, ancho, alto);

  const fsBase = ptADiseno(compacto ? 8.5 : 9, escalaLayout, PISOS_PT.pie);
  const padX = mmADiseno(compacto ? 2.5 : 3.5, escalaLayout);
  const cy = y + alto / 2;
  const pregunta = '¿Cómo me fue?';
  const opciones: { estado: 'bien' | 'casi' | 'ayuda'; etiqueta: string }[] = [
    { estado: 'bien', etiqueta: 'Lo logré' },
    { estado: 'casi', etiqueta: 'Casi' },
    { estado: 'ayuda', etiqueta: 'Necesito ayuda' },
  ];

  const radio = mmADiseno((compacto ? 4.8 : 6.5) / 2, escalaLayout);
  const gapCaritaTxt = mmADiseno(compacto ? 1.4 : 1.8, escalaLayout);
  const gapPregunta = mmADiseno(compacto ? 2.8 : 5, escalaLayout);

  let fs = fsBase;
  const fsMin = ptADiseno(PISOS_PT.pie, escalaLayout, PISOS_PT.pie);
  const medirTodo = (tam: number) => {
    ctx.font = `${PESOS_FICHA.autoevaluacion} ${tam}px ${FUENTE_FICHA}`;
    const wPreg = ctx.measureText(pregunta).width;
    const wOpciones = opciones.map((op) => radio * 2 + gapCaritaTxt + ctx.measureText(op.etiqueta).width);
    const totalOpciones = wOpciones.reduce((acc, w) => acc + w, 0);
    return { wPreg, wOpciones, totalOpciones };
  };

  let med = medirTodo(fs);
  const anchoInterior = ancho - padX * 2;
  const minSep = mmADiseno(compacto ? 2.4 : 4, escalaLayout);
  while (fs > fsMin && med.wPreg + gapPregunta + med.totalOpciones + minSep * (opciones.length - 1) > anchoInterior) {
    fs = Math.max(fsMin, fs - 1);
    med = medirTodo(fs);
  }

  ctx.fillStyle = '#111111';
  ctx.font = `${PESOS_FICHA.autoevaluacion} ${fs}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(pregunta, x + padX, cy + 1);

  const xInicioOpciones = x + padX + med.wPreg + gapPregunta;
  const espacioOpciones = Math.max(med.totalOpciones, anchoInterior - med.wPreg - gapPregunta);
  const sep =
    opciones.length > 1
      ? Math.max(minSep, Math.min(mmADiseno(14, escalaLayout), (espacioOpciones - med.totalOpciones) / (opciones.length - 1)))
      : 0;

  ctx.font = `${PESOS_FICHA.autoevaluacion} ${fs}px ${FUENTE_FICHA}`;
  let cursorX = xInicioOpciones;
  opciones.forEach((op, idx) => {
    const cx = cursorX + radio;
    dibujarCaritaVectorial(ctx, op.estado, cx, cy, radio);
    ctx.fillStyle = '#111111';
    ctx.fillText(op.etiqueta, cx + radio + gapCaritaTxt, cy + 1);
    cursorX += med.wOpciones[idx] + sep;
  });
  ctx.restore();
}

function envolverTextoEstilo(ctx: CanvasRenderingContext2D, texto: string, maxAncho: number): string[] {
  const palabras = texto.split(/\s+/).filter(Boolean);
  const lineas: string[] = [];
  let actual = '';
  for (const p of palabras) {
    const prueba = actual ? `${actual} ${p}` : p;
    if (ctx.measureText(prueba).width > maxAncho && actual) {
      lineas.push(actual);
      actual = p;
    } else {
      actual = prueba;
    }
  }
  if (actual) lineas.push(actual);
  return lineas;
}

function ajustarFuenteEstilo(
  ctx: CanvasRenderingContext2D,
  texto: string,
  peso: number,
  familia: string,
  tam: number,
  anchoMax: number,
  minimo: number,
): number {
  let t = Math.round(tam);
  ctx.font = `${peso} ${t}px ${familia}`;
  while (t > minimo && ctx.measureText(texto).width > anchoMax) {
    t -= 1.5;
    ctx.font = `${peso} ${t}px ${familia}`;
  }
  return t;
}

function dibujarImagenEnCaja(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  bn: boolean,
): void {
  const esc = Math.min(w / Math.max(1, img.naturalWidth), h / Math.max(1, img.naturalHeight));
  const dw = img.naturalWidth * esc;
  const dh = img.naturalHeight * esc;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  ctx.save();
  if (bn) ctx.filter = 'grayscale(100%) contrast(115%)';
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

export interface MarcoFichaOpciones {
  formato: FormatoHoja;
  celda: CeldaHoja;
  grado?: number;
  gradoNombre: string;
  materia: MateriaFicha | string;
  titulo: string;
  tituloTema: string;
  consigna?: string;
  iconoAccion?: IconoAccionId;
  apodoNino?: string;
  encabezado?: EncabezadoInstitucional;
  imagenCabecera?: HTMLImageElement | null;
  ahorrarTinta: boolean;
  sello?: string;
  mostrarDatos?: boolean;
  mostrarPuntaje?: boolean;
  puntajeTotal?: number;
  conAutoevaluacion?: boolean;
  etiquetaPagina?: string;
  codigoPie?: string;
  omitirFirma?: boolean;
  firmaImg?: HTMLImageElement | null;
}

export interface GeometriaMarcoDiseno {
  escalaLayout: number;
  anchoDiseno: number;
  altoDiseno: number;
  margenH: number;
  deltaX: number;
  xIzq: number;
  xDer: number;
  anchoUtil: number;
  yCuerpoInicio: number;
  yCuerpoFin: number;
  altoCuerpo: number;
  yAutoevaluacion?: number;
  altoAutoevaluacion: number;
  yPie: number;
  altoPie: number;
}

/**
 * Calcula y dibuja el marco unificado (encabezado + línea divisoria + datos + consigna)
 * devolviendo las coordenadas exactas del cuerpo dinámico (`altoCuerpo = lo que sobra`).
 * IMPORTANTE: llamar después de aplicar `ctx.scale(esc * factorDpi, esc * factorDpi)` y `ctx.translate(deltaX, 0)`.
 */
export function calcularMarcoDiseno(
  celda: CeldaHoja,
  formato: FormatoHoja,
): {
  escalaLayout: number;
  anchoDiseno: number;
  altoDiseno: number;
  margenesMm: MargenesMm;
  margenH: number;
  deltaX: number;
  mSup: number;
  mInf: number;
} {
  const escalaLayout = escalaLayoutDeCelda(celda);
  const anchoDiseno = mmADiseno(celda.mmW, escalaLayout);
  const altoDiseno = mmADiseno(celda.mmH, escalaLayout);
  const margenesMm = margenesCeldaMm(celda, formato);
  const mIzq = mmADiseno(margenesMm.izq, escalaLayout);
  const mDer = mmADiseno(margenesMm.der, escalaLayout);
  const margenH = (mIzq + mDer) / 2;
  const deltaX = mIzq - margenH;
  return {
    escalaLayout,
    anchoDiseno,
    altoDiseno,
    margenesMm,
    margenH,
    deltaX,
    mSup: mmADiseno(margenesMm.sup, escalaLayout),
    mInf: mmADiseno(margenesMm.inf, escalaLayout),
  };
}

export function dibujarMarcoSuperiorUnificado(
  ctx: CanvasRenderingContext2D,
  op: MarcoFichaOpciones,
): GeometriaMarcoDiseno {
  const base = calcularMarcoDiseno(op.celda, op.formato);
  const { escalaLayout, anchoDiseno, altoDiseno, margenH, deltaX, mSup, mInf } = base;
  const xIzq = margenH;
  const xDer = anchoDiseno - margenH;
  const anchoUtil = xDer - xIzq;

  const dosPorHoja = op.formato.hojasPorPagina === 2;
  const esApaisadoDos = dosPorHoja && op.formato.orientacion === 'vertical';
  const nivel = normalizarGrado(op.grado, op.gradoNombre);
  const tipo = TIPOGRAFIA_POR_GRADO[nivel];

  const institucion = op.encabezado?.institucion?.trim() || '';
  const gradoGrupo = op.encabezado?.gradoGrupo?.trim() || op.gradoNombre;
  const periodo = op.encabezado?.periodo?.trim() || '';
  const sublinea = [op.materia, gradoGrupo, periodo || op.tituloTema].filter(Boolean).join(' · ');

  // 1. Encabezado institucional / de ficha
  let y = mSup;
  const altoEncMm = esApaisadoDos
    ? 12
    : dosPorHoja
      ? institucion ? 15 : 13
      : institucion ? 21 : 18;
  const altoEnc = mmADiseno(altoEncMm, escalaLayout);
  const ladoImgMm = esApaisadoDos ? 9.5 : dosPorHoja ? 10.5 : 14;
  const ladoImg = mmADiseno(ladoImgMm, escalaLayout);

  if (op.imagenCabecera) {
    dibujarImagenEnCaja(ctx, op.imagenCabecera, xIzq, y + (altoEnc - ladoImg) / 2 - mmADiseno(0.5, escalaLayout), ladoImg, ladoImg, op.ahorrarTinta);
  }

  const gapImg = mmADiseno(dosPorHoja ? 2.8 : 3.5, escalaLayout);
  const xTit = op.imagenCabecera ? xIzq + ladoImg + gapImg : xIzq;

  // Sello derecho (HOJA DE RESPUESTAS / VERSIÓN A / PÁG. X DE Y)
  let anchoSelloReservado = 0;
  if (op.sello) {
    const fsSello = ptADiseno(dosPorHoja ? 8.5 : 9, escalaLayout, 7.5);
    ctx.font = `${PESOS_FICHA.sello} ${fsSello}px ${FUENTE_FICHA}`;
    const padSelloX = mmADiseno(2.4, escalaLayout);
    const sw = ctx.measureText(op.sello).width + padSelloX * 2;
    const sh = mmADiseno(dosPorHoja ? 6 : 7, escalaLayout);
    const sx = xDer - sw;
    const sy = y + mmADiseno(1, escalaLayout);
    ctx.save();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.35, escalaLayout);
    ctx.strokeRect(sx, sy, sw, sh);
    ctx.fillStyle = '#111111';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText(op.sello, sx + sw / 2, sy + sh / 2 + 1);
    ctx.restore();
    anchoSelloReservado = sw + mmADiseno(3, escalaLayout);
  }

  const anchoTit = Math.max(80, xDer - xTit - anchoSelloReservado);
  ctx.save();
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  const fsColegio = ptADiseno(tipo.colegio, escalaLayout, PISOS_PT.colegio);
  const fsTitulo = ptADiseno(esApaisadoDos ? Math.min(14.5, tipo.titulo) : tipo.titulo, escalaLayout, PISOS_PT.titulo);
  const fsSub = ptADiseno(tipo.subtitulo, escalaLayout, PISOS_PT.subtitulo);

  if (institucion) {
    ctx.fillStyle = '#111111';
    ajustarFuenteEstilo(ctx, institucion.toUpperCase(), PESOS_FICHA.colegio, FUENTE_FICHA, fsColegio, anchoTit, ptADiseno(7, escalaLayout, 7));
    ctx.fillText(institucion.toUpperCase(), xTit, y);

    const yTit = y + fsColegio * 1.25;
    ctx.fillStyle = '#111111';
    ajustarFuenteEstilo(ctx, op.titulo, PESOS_FICHA.titulo, FUENTE_FICHA, fsTitulo * 0.94, anchoTit, ptADiseno(10.5, escalaLayout, 10));
    ctx.fillText(op.titulo, xTit, yTit);

    const ySub = yTit + fsTitulo * 1.08;
    ctx.fillStyle = '#333333';
    ajustarFuenteEstilo(ctx, sublinea, PESOS_FICHA.subtitulo, FUENTE_FICHA, fsSub, anchoTit, ptADiseno(7.5, escalaLayout, 7.5));
    ctx.fillText(sublinea, xTit, ySub);
  } else if (esApaisadoDos) {
    ctx.fillStyle = '#111111';
    ajustarFuenteEstilo(ctx, op.titulo, PESOS_FICHA.titulo, FUENTE_FICHA, fsTitulo, anchoTit, ptADiseno(10.5, escalaLayout, 10));
    ctx.fillText(op.titulo, xTit, y);

    ctx.fillStyle = '#333333';
    ajustarFuenteEstilo(ctx, sublinea, PESOS_FICHA.subtitulo, FUENTE_FICHA, fsSub, anchoTit, ptADiseno(7.5, escalaLayout, 7.5));
    ctx.fillText(sublinea, xTit, y + fsTitulo * 1.12);
  } else {
    ctx.fillStyle = '#111111';
    ajustarFuenteEstilo(ctx, op.titulo, PESOS_FICHA.titulo, FUENTE_FICHA, fsTitulo, anchoTit, ptADiseno(11, escalaLayout, 10.5));
    ctx.fillText(op.titulo, xTit, y + mmADiseno(0.5, escalaLayout));

    ctx.fillStyle = '#333333';
    ajustarFuenteEstilo(ctx, sublinea, PESOS_FICHA.subtitulo, FUENTE_FICHA, fsSub, anchoTit, ptADiseno(8, escalaLayout, 8));
    ctx.fillText(sublinea, xTit, y + mmADiseno(0.5, escalaLayout) + fsTitulo * 1.18);
  }
  ctx.restore();

  y += altoEnc;
  // Línea divisoria sólida 0,8 pt (#111111)
  ctx.save();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = mmADiseno(0.3, escalaLayout);
  ctx.beginPath();
  ctx.moveTo(xIzq, y);
  ctx.lineTo(xDer, y);
  ctx.stroke();
  ctx.restore();

  // 2. Franja de datos del estudiante (Nombre, Fecha y opcional Puntaje)
  if (op.mostrarDatos !== false) {
    const altoDatosMm = esApaisadoDos ? 7.5 : dosPorHoja ? 8 : 10;
    const altoDatos = mmADiseno(altoDatosMm, escalaLayout);
    const fsDatos = ptADiseno(tipo.datos, escalaLayout, PISOS_PT.datos);
    const yLinea = y + altoDatos * 0.78;
    const yTxt = y + altoDatos * 0.24;

    ctx.save();
    ctx.fillStyle = '#111111';
    ctx.font = `${PESOS_FICHA.datos} ${fsDatos}px ${FUENTE_FICHA}`;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';

    const anchoPuntaje = op.mostrarPuntaje ? mmADiseno(dosPorHoja ? 28 : 34, escalaLayout) : 0;
    const anchoNombreFecha = anchoUtil - (anchoPuntaje > 0 ? anchoPuntaje + mmADiseno(3, escalaLayout) : 0);

    ctx.fillText('Nombre:', xIzq, yTxt);
    const wLblNombre = ctx.measureText('Nombre:').width + mmADiseno(1.5, escalaLayout);
    const xFinNombre = xIzq + anchoNombreFecha * 0.63;

    ctx.strokeStyle = '#444444';
    ctx.lineWidth = mmADiseno(0.22, escalaLayout);
    ctx.setLineDash([mmADiseno(0.7, escalaLayout), mmADiseno(0.7, escalaLayout)]);
    ctx.beginPath();
    ctx.moveTo(xIzq + wLblNombre, yLinea);
    ctx.lineTo(xFinNombre, yLinea);
    ctx.stroke();

    if (op.apodoNino) {
      ctx.save();
      ctx.font = `${PESOS_FICHA.datos} ${fsDatos * 1.08}px ${FUENTE_FICHA}`;
      ctx.fillText(op.apodoNino, xIzq + wLblNombre + mmADiseno(1.5, escalaLayout), yTxt - mmADiseno(0.4, escalaLayout));
      ctx.restore();
    }

    const xFecha = xFinNombre + mmADiseno(3, escalaLayout);
    ctx.fillText('Fecha:', xFecha, yTxt);
    const wLblFecha = ctx.measureText('Fecha:').width + mmADiseno(1.5, escalaLayout);
    ctx.beginPath();
    ctx.moveTo(xFecha + wLblFecha, yLinea);
    ctx.lineTo(xIzq + anchoNombreFecha, yLinea);
    ctx.stroke();
    ctx.setLineDash([]);

    if (op.mostrarPuntaje) {
      const bx = xDer - anchoPuntaje;
      const by = y + mmADiseno(1.2, escalaLayout);
      const bh = altoDatos - mmADiseno(2, escalaLayout);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = mmADiseno(0.32, escalaLayout);
      ctx.strokeRect(bx, by, anchoPuntaje, bh);
      ctx.font = `${PESOS_FICHA.datos} ${ptADiseno(8.5, escalaLayout, 8)}px ${FUENTE_FICHA}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      const txtP = op.puntajeTotal ? `Puntaje: ___ / ${op.puntajeTotal}` : 'Puntaje: ___ / ___';
      ctx.fillText(txtP, bx + anchoPuntaje / 2, by + bh / 2 + 1);
    }

    ctx.restore();
    y += altoDatos;
  }

  // 3. Recuadro de consigna (con ícono vectorial de acción en Transición y 1.° — R3)
  if (op.consigna && op.consigna.trim()) {
    y += mmADiseno(dosPorHoja ? 1.5 : 2, escalaLayout);
    const fsCons = ptADiseno(tipo.consigna, escalaLayout, PISOS_PT.consigna);
    const mostrarIcono = nivel <= 1 && Boolean(op.iconoAccion);
    const ladoIco = mostrarIcono ? mmADiseno(dosPorHoja ? 5.6 : 7, escalaLayout) : 0;
    const padX = mmADiseno(dosPorHoja ? 2.6 : 3.2, escalaLayout);
    const gapIco = mostrarIcono ? mmADiseno(2.4, escalaLayout) : 0;
    const anchoTxtCons = anchoUtil - padX * 2 - ladoIco - gapIco;

    ctx.save();
    ctx.font = `${PESOS_FICHA.consigna} ${fsCons}px ${FUENTE_FICHA}`;
    let lineas = envolverTextoEstilo(ctx, op.consigna.trim(), anchoTxtCons);
    let fsFinal = fsCons;
    if (lineas.length > 2) {
      fsFinal = ptADiseno(Math.max(PISOS_PT.consigna, tipo.consigna - 1.2), escalaLayout, PISOS_PT.consigna);
      ctx.font = `${PESOS_FICHA.consigna} ${fsFinal}px ${FUENTE_FICHA}`;
      lineas = envolverTextoEstilo(ctx, op.consigna.trim(), anchoTxtCons);
    }
    const pasoLin = fsFinal * 1.28;
    const altoMinMm = lineas.length <= 1
      ? (esApaisadoDos ? 9.5 : dosPorHoja ? 10 : 12)
      : (esApaisadoDos ? 12 : dosPorHoja ? 13 : 15);
    const altoCons = Math.max(mmADiseno(altoMinMm, escalaLayout), lineas.length * pasoLin + mmADiseno(3.4, escalaLayout));

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(xIzq, y, anchoUtil, altoCons);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.32, escalaLayout);
    ctx.strokeRect(xIzq, y, anchoUtil, altoCons);

    if (mostrarIcono && op.iconoAccion) {
      dibujarIconoAccion(ctx, op.iconoAccion, xIzq + padX, y + (altoCons - ladoIco) / 2, ladoIco);
    }

    ctx.fillStyle = '#111111';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    const bloqueTxtH = lineas.length * pasoLin;
    const yTxt0 = y + (altoCons - bloqueTxtH) / 2 + mmADiseno(0.3, escalaLayout);
    lineas.forEach((lin, i) => {
      ctx.fillText(lin, xIzq + padX + ladoIco + gapIco, yTxt0 + i * pasoLin);
    });
    ctx.restore();

    y += altoCons + mmADiseno(dosPorHoja ? 2.5 : 3.2, escalaLayout);
  } else {
    y += mmADiseno(2.5, escalaLayout);
  }

  // 4. Cálculo exacto de franjas inferiores (pie + autoevaluación opcional) -> cuerpo = espacio restante exacto
  const altoPieMm = dosPorHoja ? 8.6 : 10.5;
  const altoPie = mmADiseno(altoPieMm, escalaLayout);
  const yPie = altoDiseno - mInf - altoPie;

  const autoevalActiva = Boolean(op.conAutoevaluacion);
  const altoAutoevalMm = autoevalActiva ? (esApaisadoDos ? 8 : dosPorHoja ? 8.5 : 11) : 0;
  const altoAutoevaluacion = mmADiseno(altoAutoevalMm, escalaLayout);
  const gapSobrePie = autoevalActiva ? mmADiseno(dosPorHoja ? 1.4 : 2, escalaLayout) : 0;
  const yAutoevaluacion = autoevalActiva ? yPie - gapSobrePie - altoAutoevaluacion : undefined;

  const yCuerpoFin = autoevalActiva && yAutoevaluacion !== undefined
    ? yAutoevaluacion - mmADiseno(dosPorHoja ? 1.8 : 2.4, escalaLayout)
    : yPie - mmADiseno(dosPorHoja ? 1.6 : 2.2, escalaLayout);

  return {
    escalaLayout,
    anchoDiseno,
    altoDiseno,
    margenH,
    deltaX,
    xIzq,
    xDer,
    anchoUtil,
    yCuerpoInicio: y,
    yCuerpoFin,
    altoCuerpo: Math.max(40, yCuerpoFin - y),
    yAutoevaluacion,
    altoAutoevaluacion,
    yPie,
    altoPie,
  };
}

/** Dibuja la franja de autoevaluación (si está activa) y el pie con `Tema:` y `firma-gris.png`. */
export function dibujarMarcoInferiorUnificado(
  ctx: CanvasRenderingContext2D,
  marco: GeometriaMarcoDiseno,
  op: MarcoFichaOpciones,
): void {
  const { escalaLayout, xIzq, xDer, anchoUtil, yAutoevaluacion, altoAutoevaluacion, yPie, altoPie } = marco;
  const dosPorHoja = op.formato.hojasPorPagina === 2;

  if (op.conAutoevaluacion && yAutoevaluacion !== undefined && altoAutoevaluacion > 0) {
    dibujarAutoevaluacion(ctx, xIzq, yAutoevaluacion, anchoUtil, altoAutoevaluacion, escalaLayout, dosPorHoja);
  }

  // Pie de página: resguardo superior de ~3,6-4 mm antes de la firma
  const resguardo = mmADiseno(dosPorHoja ? 3.2 : 3.8, escalaLayout);
  const yLinea = yPie + resguardo * 0.45;
  const yContenido = yPie + resguardo;
  const altoContenido = altoPie - resguardo;

  ctx.save();
  ctx.strokeStyle = '#555555';
  ctx.lineWidth = mmADiseno(0.2, escalaLayout);
  ctx.beginPath();
  ctx.moveTo(xIzq, yLinea);
  ctx.lineTo(xDer, yLinea);
  ctx.stroke();

  // Firma de marca a la derecha (respetando 962 × 184 px -> 32×6,1 mm en carta, 24×4,6 mm en 2/hoja)
  let anchoFirmaReservado = 0;
  if (!op.omitirFirma) {
    const dim = dimensionesFirmaMm(dosPorHoja);
    const wFirma = mmADiseno(dim.ancho, escalaLayout);
    const hFirma = mmADiseno(dim.alto, escalaLayout);
    const xFirma = xDer - wFirma;
    const yFirma = yContenido + (altoContenido - hFirma) / 2;

    if (op.firmaImg) {
      ctx.drawImage(op.firmaImg, xFirma, yFirma, wFirma, hFirma);
      anchoFirmaReservado = wFirma + mmADiseno(4, escalaLayout);
    } else {
      const fsFallback = ptADiseno(8, escalaLayout, PISOS_PT.pie);
      ctx.fillStyle = '#444444';
      ctx.font = `${PESOS_FICHA.pie} ${fsFallback}px ${FUENTE_FICHA}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';
      ctx.fillText(NOMBRE, xDer, yContenido + altoContenido / 2);
      anchoFirmaReservado = ctx.measureText(NOMBRE).width + mmADiseno(4, escalaLayout);
    }
  }

  // Tema y metadato izquierdo
  const fsPie = ptADiseno(dosPorHoja ? 8 : 8.5, escalaLayout, PISOS_PT.pie);
  ctx.fillStyle = '#333333';
  ctx.font = `${PESOS_FICHA.pie} ${fsPie}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  const partesIzq = [`Tema: ${op.tituloTema}`];
  if (op.etiquetaPagina) partesIzq.push(op.etiquetaPagina);
  if (op.codigoPie) partesIzq.push(op.codigoPie);
  let textoIzq = partesIzq.join(' · ');
  const maxAnchoIzq = Math.max(60, anchoUtil - anchoFirmaReservado);
  while (textoIzq.length > 12 && ctx.measureText(textoIzq).width > maxAnchoIzq) {
    textoIzq = `${textoIzq.slice(0, -2).trimEnd()}…`;
  }
  ctx.fillText(textoIzq, xIzq, yContenido + altoContenido / 2);
  ctx.restore();
}

export interface OpcionesMarcaFilaNumero {
  /** Escala de diseño del lienzo para grosor de borde y pisos tipográficos. */
  escalaLayout: number;
  /** true en la versión mini del guion de lectura de la hoja del docente. */
  compacto?: boolean;
}

/**
 * Dibuja la marca de fila para Transición y 1.°: número grande y claro en Didact Gothic 400
 * acompañado por sus puntos rellenos y bien separados (del 1 al 6 como en un dado;
 * 7 en 4+3 y 8 en 4+4).
 * - En la hoja del estudiante (`!compacto`): número centrado arriba y puntos grandes (>= 3 mm de
 *   diámetro, >= 1,5 mm de aire entre puntos) debajo en todas las filas del 1 al 8, dentro de una
 *   pastilla suave de 20 mm de ancho y tono más claro que las opciones para no confundirse con una
 *   respuesta.
 * - En la hoja del docente (`compacto: true`): versión horizontal pequeña junto al guion de lectura.
 */
export function dibujarMarcaFilaNumero(
  ctx: CanvasRenderingContext2D,
  numero: number,
  x: number,
  y: number,
  w: number,
  h: number,
  op: OpcionesMarcaFilaNumero,
): void {
  const n = Math.max(1, Math.round(numero));
  const texto = String(n);
  const compacto = Boolean(op.compacto);
  const esc = op.escalaLayout;

  ctx.save();

  // Pastilla suave con fondo gris muy tenue y borde medio para diferenciarse de las tarjetas de opción
  const radio = compacto ? Math.min(h * 0.36, w * 0.24) : Math.min(w * 0.22, h * 0.18);
  ctx.beginPath();
  ctx.moveTo(x + radio, y);
  ctx.arcTo(x + w, y, x + w, y + h, radio);
  ctx.arcTo(x + w, y + h, x, y + h, radio);
  ctx.arcTo(x, y + h, x, y, radio);
  ctx.arcTo(x, y, x + w, y, radio);
  ctx.closePath();
  ctx.fillStyle = compacto ? '#f5f5f5' : '#f2f2f2';
  ctx.fill();
  ctx.strokeStyle = compacto ? '#888888' : '#9a9a9a';
  ctx.lineWidth = mmADiseno(compacto ? 0.2 : 0.26, esc);
  ctx.stroke();

  // Tono más claro que el #111111 de las opciones, manteniendo nitidez en fotocopia B/N
  const colorTinta = compacto ? '#333333' : '#4d4d4d';
  ctx.fillStyle = colorTinta;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (compacto) {
    // Hoja del docente: versión compacta horizontal sin cambios
    const padX = w * 0.055;
    const wNum = w * 0.39;
    const gap = w * 0.045;
    const xNumCentro = x + padX + wNum / 2;
    const xDotsIzq = x + padX + wNum + gap;
    const wDots = Math.max(4, w - padX * 2 - wNum - gap);
    const hDots = Math.max(4, h * 0.76);
    const cxDots = xDotsIzq + wDots / 2;
    const cy = y + h / 2;

    let fs = Math.min(h * 0.78, ptADiseno(13, esc, 9));
    const fsMin = ptADiseno(8, esc, 7.5);
    ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
    while (fs > fsMin && ctx.measureText(texto).width > wNum * 0.98) {
      fs = Math.max(fsMin, fs - 1.2);
      ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
    }
    ctx.fillText(texto, xNumCentro, cy + fs * 0.04);

    const rDot = Math.max(1.4, Math.min(wDots * 0.094, hDots * 0.115));
    const dxDado = Math.min((wDots - rDot * 2) / 2, rDot * 3.4);
    const dyDado = Math.min((hDots - rDot * 2) / 2, rDot * 3.4);
    const stepX4 = (wDots - rDot * 2) / 3;
    const stepY2 = Math.min(hDots * 0.36, rDot * 3.8);

    const coords: [number, number][] = [];
    if (n === 1) {
      coords.push([0, 0]);
    } else if (n === 2) {
      coords.push([-dxDado * 0.78, -dyDado * 0.78], [dxDado * 0.78, dyDado * 0.78]);
    } else if (n === 3) {
      coords.push([-dxDado, -dyDado], [0, 0], [dxDado, dyDado]);
    } else if (n === 4) {
      coords.push(
        [-dxDado * 0.82, -dyDado * 0.82],
        [dxDado * 0.82, -dyDado * 0.82],
        [-dxDado * 0.82, dyDado * 0.82],
        [dxDado * 0.82, dyDado * 0.82],
      );
    } else if (n === 5) {
      coords.push(
        [-dxDado, -dyDado],
        [dxDado, -dyDado],
        [0, 0],
        [-dxDado, dyDado],
        [dxDado, dyDado],
      );
    } else if (n === 6) {
      for (const ry of [-dyDado, 0, dyDado]) {
        coords.push([-dxDado * 0.78, ry], [dxDado * 0.78, ry]);
      }
    } else if (n === 7) {
      for (const c of [-1.5, -0.5, 0.5, 1.5]) coords.push([c * stepX4, -stepY2 * 0.5]);
      for (const c of [-1.5, -0.5, 0.5]) coords.push([c * stepX4, stepY2 * 0.5]);
    } else if (n === 8) {
      for (const c of [-1.5, -0.5, 0.5, 1.5]) coords.push([c * stepX4, -stepY2 * 0.5]);
      for (const c of [-1.5, -0.5, 0.5, 1.5]) coords.push([c * stepX4, stepY2 * 0.5]);
    } else if (n === 9) {
      for (const ry of [-dyDado, 0, dyDado]) {
        for (const rx of [-dxDado, 0, dxDado]) coords.push([rx, ry]);
      }
    } else {
      const stepX5 = (wDots - rDot * 2) / 4;
      const total = Math.min(10, n);
      for (let i = 0; i < total; i++) {
        const fila = i < 5 ? -0.5 : 0.5;
        const col = (i % 5) - 2;
        coords.push([col * stepX5, fila * stepY2]);
      }
    }

    for (const [ox, oy] of coords) {
      ctx.beginPath();
      ctx.arc(cxDots + ox, cy + oy, rDot, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    return;
  }

  // Hoja del estudiante: distribución vertical fija en todas las filas (número arriba, puntos debajo)
  // En una pastilla de 20 mm x 26,5 mm: cada punto mide 3,1 mm de diámetro (r = 1,55 mm)
  // y conserva al menos 1,78 mm de espacio blanco entre bordes en todas las disposiciones (1 a 8).
  const padX = w * 0.055;
  const padTop = h * 0.05;
  const hNum = h * 0.37;
  const gapV = h * 0.055;
  const padBot = h * 0.055;
  const wDots = Math.max(8, w - padX * 2);
  const hDots = Math.max(8, h - padTop - hNum - gapV - padBot);

  const cx = x + w / 2;
  const cyNum = y + padTop + hNum / 2;
  const cyDots = y + padTop + hNum + gapV + hDots / 2;

  // 1) Número grande centrado arriba en Didact Gothic 400 (sin negrita falsa)
  let fs = Math.min(hNum * 1.24, ptADiseno(36, esc, 18));
  const fsMin = ptADiseno(14, esc, 12);
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  while (fs > fsMin && ctx.measureText(texto).width > wDots * 0.96) {
    fs = Math.max(fsMin, fs - 1.2);
    ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  }
  ctx.fillText(texto, cx, cyNum + fs * 0.04);

  // 2) Puntos rellenos del mismo tamaño en todas las filas (>= 3,1 mm de diámetro en 1/hoja)
  const rObjetivo = mmADiseno(1.55, esc);
  const rMaxAncho = wDots / 11.1;
  const rMaxAlto = hDots / 6.8;
  const rDot = Math.max(2.2, Math.min(rObjetivo, rMaxAncho, rMaxAlto));

  const dxDado = Math.min((wDots - rDot * 2) / 2, rDot * 3.0);
  const dyDado = Math.min((hDots - rDot * 2) / 2, rDot * 2.45);
  const stepX3 = Math.min((wDots - rDot * 2) / 2, rDot * 3.15);
  const stepX4 = (wDots - rDot * 2) / 3;
  const stepY2 = Math.min(hDots - rDot * 2, rDot * 3.4);

  const coords: [number, number][] = [];
  if (n === 1) {
    coords.push([0, 0]);
  } else if (n === 2) {
    coords.push([-dxDado * 0.72, -dyDado * 0.78], [dxDado * 0.72, dyDado * 0.78]);
  } else if (n === 3) {
    coords.push([-dxDado, -dyDado], [0, 0], [dxDado, dyDado]);
  } else if (n === 4) {
    coords.push(
      [-dxDado * 0.76, -dyDado * 0.8],
      [dxDado * 0.76, -dyDado * 0.8],
      [-dxDado * 0.76, dyDado * 0.8],
      [dxDado * 0.76, dyDado * 0.8],
    );
  } else if (n === 5) {
    coords.push(
      [-dxDado, -dyDado],
      [dxDado, -dyDado],
      [0, 0],
      [-dxDado, dyDado],
      [dxDado, dyDado],
    );
  } else if (n === 6) {
    // Dado horizontal (2 filas de 3) para conservar >= 1,78 mm de aire tanto horizontal como vertical
    for (const ry of [-stepY2 * 0.5, stepY2 * 0.5]) {
      coords.push([-stepX3, ry], [0, ry], [stepX3, ry]);
    }
  } else if (n === 7) {
    // Dos filas: 4 arriba + 3 abajo alineados por columna
    for (const c of [-1.5, -0.5, 0.5, 1.5]) coords.push([c * stepX4, -stepY2 * 0.5]);
    for (const c of [-1.5, -0.5, 0.5]) coords.push([c * stepX4, stepY2 * 0.5]);
  } else if (n === 8) {
    // Dos filas: 4 arriba + 4 abajo
    for (const c of [-1.5, -0.5, 0.5, 1.5]) coords.push([c * stepX4, -stepY2 * 0.5]);
    for (const c of [-1.5, -0.5, 0.5, 1.5]) coords.push([c * stepX4, stepY2 * 0.5]);
  } else if (n === 9) {
    for (const ry of [-dyDado, 0, dyDado]) {
      for (const rx of [-dxDado, 0, dxDado]) coords.push([rx, ry]);
    }
  } else {
    const stepX5 = (wDots - rDot * 2) / 4;
    const total = Math.min(10, n);
    for (let i = 0; i < total; i++) {
      const fila = i < 5 ? -0.5 : 0.5;
      const col = (i % 5) - 2;
      coords.push([col * stepX5, fila * stepY2]);
    }
  }

  for (const [ox, oy] of coords) {
    ctx.beginPath();
    ctx.arc(cx + ox, cyDots + oy, rDot, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

