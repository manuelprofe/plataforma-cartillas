// Hoja de calibración física (R7): genera un PDF de 2 páginas (Carta 1/hoja y Media carta 2/hoja)
// con reglas en milímetros, muestras de tipografía, renglones, casillas, burbujas, íconos, autoevaluación
// y la firma de marca, para imprimir y medir con regla real antes de avanzar a la Parte 2.
import {
  calcularMarcoDiseno,
  cargarFirmaGris,
  dibujarIconoAccion,
  dibujarMarcoInferiorUnificado,
  dibujarMarcoSuperiorUnificado,
  dibujarTramaBN,
  dimensionesFirmaMm,
  FUENTE_FICHA,
  mmADiseno,
  PISOS_PT,
  ptADiseno,
  TIPOGRAFIA_POR_GRADO,
  type IconoAccionId,
  type MarcoFichaOpciones,
} from './estiloFicha';
import { DPI, dpiExportacion, geometriaHoja, type CeldaHoja } from './hoja';
import { canvasAJpegBytes, componerHoja, empaquetarPdfPaginas, prepararFuentes, type PaginaPdf } from './pdf';
import { dibujarTextoTrazoVectorial } from './trazos';
import type { EncabezadoInstitucional, FormatoHoja } from './tipos';

function cargarLogoSiHay(dataUrl?: string): Promise<HTMLImageElement | null> {
  if (!dataUrl || typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

/** Formatea decimales con coma colombiana (ej. 215,9 · 6,1 · 4,5). */
function coma(valor: number, decimales?: number): string {
  const txt = typeof decimales === 'number' ? valor.toFixed(decimales) : String(valor);
  return txt.replace('.', ',');
}

function envolverLineas(ctx: CanvasRenderingContext2D, texto: string, maxAncho: number): string[] {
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

/** Dibuja una regla física horizontal de `longitudMm` con marcas cada 5 mm y números cada 10 mm. */
function dibujarReglaHorizontal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  longitudMm: number,
  maxAnchoTexto: number,
  escalaLayout: number,
  etiqueta: string,
): number {
  const largo = mmADiseno(longitudMm, escalaLayout);
  const altoMarcaGrande = mmADiseno(3.5, escalaLayout);
  const altoMarcaChica = mmADiseno(2, escalaLayout);
  const fs = ptADiseno(8, escalaLayout, PISOS_PT.pie);

  ctx.save();
  ctx.strokeStyle = '#111111';
  ctx.fillStyle = '#111111';
  ctx.lineWidth = mmADiseno(0.3, escalaLayout);

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + largo, y);
  ctx.stroke();

  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  for (let mm = 0; mm <= longitudMm; mm += 5) {
    const px = x + mmADiseno(mm, escalaLayout);
    const grande = mm % 10 === 0;
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px, y + (grande ? altoMarcaGrande : altoMarcaChica));
    ctx.stroke();
    if (grande) {
      ctx.fillText(String(mm / 10), px, y + altoMarcaGrande + mmADiseno(0.6, escalaLayout));
    }
  }

  ctx.textAlign = 'left';
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  const lineas = envolverLineas(ctx, etiqueta, maxAnchoTexto);
  const yTxt = y + altoMarcaGrande + mmADiseno(4.4, escalaLayout);
  const pasoLin = fs * 1.32;
  lineas.forEach((lin, i) => ctx.fillText(lin, x, yTxt + i * pasoLin));
  ctx.restore();

  return altoMarcaGrande + mmADiseno(4.4, escalaLayout) + lineas.length * pasoLin + mmADiseno(1.5, escalaLayout);
}

function pintarCeldaCalibracion(
  celda: CeldaHoja,
  formato: FormatoHoja,
  etiquetaMitad: string,
  encabezado: EncabezadoInstitucional | undefined,
  logoImg: HTMLImageElement | null,
  firmaImg: HTMLImageElement | null,
): HTMLCanvasElement {
  const base = calcularMarcoDiseno(celda, formato);
  const factorDpi = celda.dpi / DPI;
  const dosPorHoja = formato.hojasPorPagina === 2;
  const { escalaLayout } = base;

  const canvas = document.createElement('canvas');
  canvas.width = celda.w;
  canvas.height = celda.h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, celda.w, celda.h);
  ctx.scale(escalaLayout * factorDpi, escalaLayout * factorDpi);
  ctx.translate(base.deltaX, 0);

  const opMarco: MarcoFichaOpciones = {
    formato,
    celda,
    grado: dosPorHoja ? 1 : 0,
    gradoNombre: dosPorHoja ? '1.° · Media carta' : 'Transición · Carta',
    materia: 'Calibración',
    titulo: dosPorHoja ? 'Calibración · Media carta (2/hoja)' : 'Hoja de calibración · Carta (1/hoja)',
    tituloTema: dosPorHoja ? 'Media carta 2/hoja' : 'Carta 1/hoja',
    consigna: dosPorHoja
      ? 'Mide la regla de 5 cm, los márgenes de 9 y 10 mm y la firma de 24 mm.'
      : 'Mide con regla los márgenes, la barra de 10 cm, las casillas y la firma al pie.',
    iconoAccion: 'lapiz',
    encabezado,
    imagenCabecera: logoImg,
    ahorrarTinta: true,
    sello: `${celda.dpi} DPI`,
    mostrarDatos: true,
    conAutoevaluacion: true,
    etiquetaPagina: etiquetaMitad,
    firmaImg,
  };

  const marco = dibujarMarcoSuperiorUnificado(ctx, opMarco);
  const { xIzq, anchoUtil, yCuerpoInicio, yCuerpoFin, altoCuerpo } = marco;
  const mm = (v: number) => mmADiseno(v, escalaLayout);
  const fsSeccion = ptADiseno(dosPorHoja ? 10.5 : 11.5, escalaLayout, PISOS_PT.consigna);
  const fsNota = ptADiseno(dosPorHoja ? 8 : 8.5, escalaLayout, PISOS_PT.pie);

  // Perímetro punteado del área útil del cuerpo
  ctx.save();
  ctx.strokeStyle = '#666666';
  ctx.lineWidth = mm(0.25);
  ctx.setLineDash([mm(1.6), mm(1.2)]);
  ctx.strokeRect(xIzq, yCuerpoInicio, anchoUtil, altoCuerpo);
  ctx.setLineDash([]);
  ctx.restore();

  const pad = mm(dosPorHoja ? 3 : 4);
  let y = yCuerpoInicio + pad;
  const x0 = xIzq + pad;
  const wUtil = anchoUtil - pad * 2;
  const dimFirma = dimensionesFirmaMm(dosPorHoja);

  // 1. Resumen de medidas físicas verificables (todo envuelto dentro de wUtil)
  ctx.save();
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsSeccion}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  for (const lin of envolverLineas(ctx, '1. Verificación física con regla (escala igual a 150 y 200 DPI)', wUtil)) {
    ctx.fillText(lin, x0, y);
    y += fsSeccion * 1.32;
  }
  y += mm(0.8);

  const { margenesMm } = base;
  ctx.font = `400 ${fsNota}px ${FUENTE_FICHA}`;
  const textoMedidas = dosPorHoja
    ? `Celda: ${coma(celda.mmW, 1)} × ${coma(celda.mmH, 1)} mm · Márgenes: sup. ${margenesMm.sup}, inf. ${margenesMm.inf}, izq. ${margenesMm.izq}, der. ${margenesMm.der} mm · Escala: ${Math.round(escalaLayout * 100)} % · Firma: ${coma(dimFirma.ancho)} × ${coma(dimFirma.alto, 1)} mm`
    : `Hoja: ${coma(celda.mmW, 1)} × ${coma(celda.mmH, 1)} mm · Márgenes: sup. ${margenesMm.sup} mm, inf. ${margenesMm.inf} mm, izq. ${margenesMm.izq} mm, der. ${margenesMm.der} mm · Escala: ${Math.round(escalaLayout * 100)} % · Firma: ${coma(dimFirma.ancho)} × ${coma(dimFirma.alto, 1)} mm`;
  const anchoTextoMedidas = dosPorHoja ? wUtil : wUtil - mm(18);
  for (const lin of envolverLineas(ctx, textoMedidas, anchoTextoMedidas)) {
    ctx.fillText(lin, x0, y);
    y += fsNota * 1.4;
  }
  y += mm(1.5);

  const yInicioRegla = y;
  // Regla horizontal real (100 mm en Carta, 50 mm en Media carta)
  const largoRegla = dosPorHoja ? 50 : 100;
  y += dibujarReglaHorizontal(
    ctx,
    x0,
    y,
    largoRegla,
    dosPorHoja ? wUtil : wUtil - mm(22),
    escalaLayout,
    `Esta barra debe medir exactamente ${largoRegla / 10} cm (${largoRegla} mm) al imprimir al 100 %.`,
  );

  // Regla vertical de 40 mm a la derecha en Carta 1/hoja (estrictamente dentro de wUtil)
  if (!dosPorHoja) {
    const rx = x0 + wUtil - mm(13);
    const ry = yInicioRegla;
    const largoV = mm(40);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mm(0.3);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx, ry + largoV);
    ctx.stroke();
    ctx.font = `400 ${fsNota}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    for (let v = 0; v <= 40; v += 10) {
      const py = ry + mm(v);
      ctx.beginPath();
      ctx.moveTo(rx - mm(2.5), py);
      ctx.lineTo(rx, py);
      ctx.stroke();
      ctx.fillText(`${v / 10} cm`, rx + mm(1.5), py);
    }
    y = Math.max(y, ry + largoV + mm(2));
  }

  y += mm(dosPorHoja ? 2.5 : 3.5);

  // 2. Tipografía por grado (Didact Gothic 400 sin negrita falsa)
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsSeccion}px ${FUENTE_FICHA}`;
  for (const lin of envolverLineas(ctx, '2. Escala tipográfica (Didact Gothic 400 sin negrita falsa)', wUtil)) {
    ctx.fillText(lin, x0, y);
    y += fsSeccion * 1.32;
  }
  y += mm(0.6);

  const muestrasTipo: { etiqueta: string; pt: number; piso: number }[] = dosPorHoja
    ? [
        { etiqueta: '1.° (13 pt × 75 % → 9,75 pt): a b d g p q t y', pt: TIPOGRAFIA_POR_GRADO[1].ejercicio, piso: PISOS_PT.ejercicio },
        { etiqueta: '4.°–5.° (piso 9,5 pt): Resuelve y comprueba.', pt: TIPOGRAFIA_POR_GRADO[4].ejercicio, piso: PISOS_PT.ejercicio },
        { etiqueta: 'Pie y etiquetas (piso 8 pt): ñ Ñ ü ¿ ¡ · I l 1', pt: TIPOGRAFIA_POR_GRADO[2].pie, piso: PISOS_PT.pie },
      ]
    : [
        { etiqueta: 'Transición (14 pt): a b d g p q · t y · Mi mamá me ama.', pt: TIPOGRAFIA_POR_GRADO[0].ejercicio, piso: PISOS_PT.ejercicio },
        { etiqueta: 'Primero (13 pt): Cuenta los dibujos y escribe.', pt: TIPOGRAFIA_POR_GRADO[1].ejercicio, piso: PISOS_PT.ejercicio },
        { etiqueta: 'Segundo (12 pt): Completa la serie de 2 en 2.', pt: TIPOGRAFIA_POR_GRADO[2].ejercicio, piso: PISOS_PT.ejercicio },
        { etiqueta: 'Tercero (11 pt): Encuentra las palabras con ñ y tildes.', pt: TIPOGRAFIA_POR_GRADO[3].ejercicio, piso: PISOS_PT.ejercicio },
        { etiqueta: 'Cuarto y quinto (10,5 pt): Resuelve y comprueba (I l 1).', pt: TIPOGRAFIA_POR_GRADO[4].ejercicio, piso: PISOS_PT.ejercicio },
      ];

  for (const m of muestrasTipo) {
    const fs = ptADiseno(m.pt, escalaLayout, m.piso);
    ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
    for (const lin of envolverLineas(ctx, m.etiqueta, wUtil)) {
      ctx.fillText(lin, x0, y);
      y += fs * 1.35;
    }
  }

  y += mm(dosPorHoja ? 2.2 : 3.8);

  // 3. Tamaños reales para manos pequeñas y trazo escolar de una sola línea punteada
  ctx.font = `400 ${fsSeccion}px ${FUENTE_FICHA}`;
  for (const lin of envolverLineas(ctx, '3. Medidas para manos pequeñas y trazo punteado simple (mm)', wUtil)) {
    ctx.fillText(lin, x0, y);
    y += fsSeccion * 1.32;
  }
  y += mm(0.6);

  // Renglón caligráfico (16 mm en Carta / 13 mm en Media carta) dejando holgura segura para la etiqueta derecha
  const altoRenglonMm = dosPorHoja ? 13 : 16;
  const hReng = mm(altoRenglonMm);
  const etiquetaRenglon = `Renglón ${altoRenglonMm} mm`;
  ctx.font = `400 ${fsNota}px ${FUENTE_FICHA}`;
  const wEtiquetaRenglon = ctx.measureText(etiquetaRenglon).width + mm(3);
  const wReng = Math.min(wUtil - wEtiquetaRenglon, mm(dosPorHoja ? 82 : 124));

  ctx.strokeStyle = '#777777';
  ctx.lineWidth = mm(0.22);
  ctx.beginPath();
  ctx.moveTo(x0, y);
  ctx.lineTo(x0 + wReng, y);
  ctx.stroke();
  ctx.setLineDash([mm(1.2), mm(1.2)]);
  ctx.beginPath();
  ctx.moveTo(x0, y + hReng * (28 / 66));
  ctx.lineTo(x0 + wReng, y + hReng * (28 / 66));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = mm(0.32);
  ctx.beginPath();
  ctx.moveTo(x0, y + hReng);
  ctx.lineTo(x0 + wReng, y + hReng);
  ctx.stroke();

  // Muestra real de trazo: modelo sólido a la izquierda y repaso en una sola línea punteada a la derecha
  const hCajaTrazo = hReng / 0.66;
  const yCajaTrazo = y - hCajaTrazo * 0.16;
  const wModelo = mm(dosPorHoja ? 18 : 24);
  dibujarTextoTrazoVectorial(ctx, 'Aa', x0 + mm(2), yCajaTrazo, wModelo, hCajaTrazo, {
    modo: 'solido',
    alineacion: 'izq',
    fuenteRespaldo: FUENTE_FICHA,
  });
  dibujarTextoTrazoVectorial(
    ctx,
    dosPorHoja ? 'a g t 1 2' : 'a b d g t y 1 2 3',
    x0 + mm(5) + wModelo,
    yCajaTrazo,
    Math.max(mm(20), wReng - wModelo - mm(7)),
    hCajaTrazo,
    {
      modo: 'punteado',
      alineacion: 'izq',
      fuenteRespaldo: FUENTE_FICHA,
    },
  );
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsNota}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'middle';
  ctx.fillText(etiquetaRenglon, x0 + wReng + mm(2.2), y + hReng / 2);

  y += hReng + mm(dosPorHoja ? 3.5 : 5);

  // Casillas de escritura y burbujas reales (todas estrictamente dentro de wUtil)
  const casillas = dosPorHoja
    ? [
        { mmLado: 11, label: '11 mm (1.°)' },
        { mmLado: 9.5, label: '9,5 mm (2.°)' },
        { mmLado: 8, label: '8 mm (4.°)' },
      ]
    : [
        { mmLado: 14, label: '14 mm (Tr.)' },
        { mmLado: 11, label: '11 mm (1.°)' },
        { mmLado: 9.5, label: '9,5 mm (2.°)' },
        { mmLado: 8, label: '8 mm (4.°–5.°)' },
      ];

  let cx = x0;
  const maxLadoCas = mm(casillas[0].mmLado);
  const pasoCasilla = mm(dosPorHoja ? 26 : 24.5);
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  for (const cas of casillas) {
    const lado = mm(cas.mmLado);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mm(0.32);
    ctx.strokeRect(cx, y, lado, lado);
    ctx.font = `400 ${fsNota}px ${FUENTE_FICHA}`;
    ctx.fillStyle = '#111111';
    ctx.fillText(cas.label, cx, y + maxLadoCas + mm(1.2));
    cx += pasoCasilla;
  }

  // Burbujas de opción múltiple (con coma decimal y centradas dentro del ancho restante)
  const burbujas = dosPorHoja ? [6.5, 5.5, 4.5] : [7, 6.5, 5.5, 4.5];
  const letrasB = ['A', 'B', 'C', 'D'];
  const pasoBurbuja = mm(dosPorHoja ? 20 : 16);
  const xInicioBurbujas = dosPorHoja ? x0 + mm(6) : cx + mm(8);
  const yBurbujas = dosPorHoja ? y + maxLadoCas + mm(7.5) : y + mm(3);

  burbujas.forEach((diam, idx) => {
    const r = mm(diam / 2);
    const bcx = xInicioBurbujas + idx * pasoBurbuja + r;
    const bcy = yBurbujas + mm(3.5);
    ctx.beginPath();
    ctx.arc(bcx, bcy, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mm(0.3);
    ctx.stroke();

    ctx.font = `400 ${ptADiseno(8, escalaLayout, 7.5)}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letrasB[idx], bcx, bcy + 0.5);

    ctx.textBaseline = 'top';
    ctx.font = `400 ${fsNota}px ${FUENTE_FICHA}`;
    ctx.fillText(`${coma(diam)} mm`, bcx, yBurbujas + mm(8.2));
  });
  ctx.textAlign = 'left';

  y = dosPorHoja ? yBurbujas + mm(14) : y + maxLadoCas + mm(8.5);

  // 4. Íconos vectoriales de consigna (R3) y tramas B/N (si hay espacio)
  if (y + mm(20) < yCuerpoFin) {
    ctx.font = `400 ${fsSeccion}px ${FUENTE_FICHA}`;
    for (const lin of envolverLineas(ctx, '4. Íconos de acción (7 mm, sin emojis) y tramas B/N', wUtil)) {
      ctx.fillText(lin, x0, y);
      y += fsSeccion * 1.32;
    }
    y += mm(0.6);

    const iconos: IconoAccionId[] = ['lapiz', 'crayola', 'unir', 'lupa', 'tijera', 'contar'];
    const ladoIco = mm(dosPorHoja ? 6 : 7);
    iconos.forEach((ico, i) => {
      const ix = x0 + i * (ladoIco + mm(dosPorHoja ? 4 : 6));
      if (ix + ladoIco > x0 + wUtil) return;
      ctx.strokeStyle = '#777777';
      ctx.lineWidth = mm(0.2);
      ctx.strokeRect(ix - mm(1), y - mm(1), ladoIco + mm(2), ladoIco + mm(2));
      dibujarIconoAccion(ctx, ico, ix, y, ladoIco);
    });

    y += ladoIco + mm(4.2);

    if (y + mm(10) < yCuerpoFin) {
      const wTrama = mm(dosPorHoja ? 15 : 22);
      const hTrama = mm(dosPorHoja ? 8 : 10);
      for (let t = 0; t < 6; t++) {
        const tx = x0 + t * (wTrama + mm(2.5));
        if (tx + wTrama > x0 + wUtil) break;
        dibujarTramaBN(ctx, t, tx, y, wTrama, hTrama, mm(2));
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = mm(0.28);
        ctx.strokeRect(tx, y, wTrama, hTrama);
      }
    }
  }

  ctx.restore();

  // Autoevaluación + Pie con firma-gris.png
  dibujarMarcoInferiorUnificado(ctx, marco, opMarco);
  return canvas;
}

/**
 * Dibuja las 2 páginas de la hoja de calibración (Carta 1/hoja + Carta horizontal 2/hoja).
 * Al pasar `dpi = 150` o `dpi = 200`, el acomodo físico y la escala son idénticos; solo cambia la nitidez.
 */
export async function renderizarHojasCalibracion(
  dpi = dpiExportacion(),
  encabezado?: EncabezadoInstitucional,
): Promise<{ canvas: HTMLCanvasElement; formato: FormatoHoja; dpi: number }[]> {
  await prepararFuentes();
  const [firmaImg, logoImg] = await Promise.all([cargarFirmaGris(), cargarLogoSiHay(encabezado?.logoDataUrl)]);

  const formatoCarta: FormatoHoja = { papel: 'carta', orientacion: 'vertical', hojasPorPagina: 1 };
  const gCarta = geometriaHoja(formatoCarta, dpi);
  const celCarta = pintarCeldaCalibracion(gCarta.celdas[0], formatoCarta, 'Pág. 1 de 2', encabezado, logoImg, firmaImg);
  const hojaCarta = componerHoja([celCarta], formatoCarta, dpi);
  celCarta.width = 0;
  celCarta.height = 0;

  const formatoDos: FormatoHoja = { papel: 'carta', orientacion: 'horizontal', hojasPorPagina: 2 };
  const gDos = geometriaHoja(formatoDos, dpi);
  const celIzq = pintarCeldaCalibracion(gDos.celdas[0], formatoDos, 'Mitad izq. (corte 10 mm der.)', encabezado, logoImg, firmaImg);
  const celDer = pintarCeldaCalibracion(gDos.celdas[1], formatoDos, 'Mitad der. (corte 10 mm izq.)', encabezado, logoImg, firmaImg);
  const hojaDos = componerHoja([celIzq, celDer], formatoDos, dpi);
  celIzq.width = 0;
  celIzq.height = 0;
  celDer.width = 0;
  celDer.height = 0;

  return [
    { canvas: hojaCarta, formato: formatoCarta, dpi },
    { canvas: hojaDos, formato: formatoDos, dpi },
  ];
}

/** Genera y descarga el PDF de calibración de 2 páginas (Carta vertical + Media carta 2/hoja). */
export async function descargarHojaCalibracion(
  encabezado?: EncabezadoInstitucional,
  dpiPersonalizado?: number,
): Promise<{ dpi: number }> {
  const dpi = dpiPersonalizado ?? dpiExportacion();
  const hojas = await renderizarHojasCalibracion(dpi, encabezado);
  const paginas: PaginaPdf[] = [];

  for (const h of hojas) {
    const g = geometriaHoja(h.formato, dpi);
    const jpeg = await canvasAJpegBytes(h.canvas);
    h.canvas.width = 0;
    h.canvas.height = 0;
    paginas.push({ jpeg, pxW: g.ancho, pxH: g.alto, ptW: g.ptAncho, ptH: g.ptAlto });
  }

  const blob = empaquetarPdfPaginas(paginas);
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = `calibracion-fichas-carta-y-mediacarta-${dpi}dpi.pdf`;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  return { dpi };
}
