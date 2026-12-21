// Renderizado en Canvas 2D de los 4 tipos de la Parte 5 sobre el mismo motor de pdf.ts y estiloFicha.ts.
// Garantiza márgenes en mm, escala desde escalaLayoutDeCelda, Didact Gothic peso 400,
// cero tinta en márgenes y salida idéntica entre vista previa, impresión y PDF (150/200 DPI).
import { dibujarMarcaFilaNumero, FUENTE_FICHA, mmADiseno, ptADiseno, PISOS_PT } from './estiloFicha';
import { formatearHora, formatearPesos } from './generadorP5';
import type {
  FichaGenerada,
  FichaMonedasBilletes,
  FichaOrdenarOracion,
  FichaRectaNumerica,
  FichaRelojes,
  HoraReloj,
  PiezaDinero,
} from './tipos';

export interface RegionCuerpoP5 {
  xIzq: number;
  xDer: number;
  yInicio: number;
  yFin: number;
  escalaLayout: number;
  esDosVertical?: boolean;
}

/** Recolecta las rutas de dibujos usadas por los tipos de la Parte 5 para precargarlas antes de pintar. */
export function recolectarRutasFichaP5(ficha: FichaGenerada, rutas: Set<string>): void {
  if (ficha.tipo === 'monedas-billetes') {
    for (const it of ficha.items) {
      if (it.dibujoRuta) rutas.add(it.dibujoRuta);
    }
  } else if (ficha.tipo === 'ordenar-oracion') {
    for (const it of ficha.items) {
      if (it.dibujoRuta) rutas.add(it.dibujoRuta);
    }
  }
}

// ---------------------------------------------------------------- Utilidades de dibujo

function rectRedondeado(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function ajustarTamFuente(
  ctx: CanvasRenderingContext2D,
  texto: string,
  tamMax: number,
  anchoMax: number,
  tamMin: number,
): number {
  let t = tamMax;
  ctx.font = `400 ${t}px ${FUENTE_FICHA}`;
  while (t > tamMin && ctx.measureText(texto).width > anchoMax) {
    t = Math.max(tamMin, t - 1.2);
    ctx.font = `400 ${t}px ${FUENTE_FICHA}`;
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

function dibujarPautaTresLineasP5(
  ctx: CanvasRenderingContext2D,
  xIzq: number,
  xDer: number,
  yTop: number,
  alto: number,
): void {
  const yTecho = yTop + alto * 0.14;
  const yMedia = yTop + alto * 0.48;
  const yBase = yTop + alto * 0.86;
  ctx.save();
  ctx.strokeStyle = '#bbbbbb';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(xIzq, yTecho);
  ctx.lineTo(xDer, yTecho);
  ctx.stroke();

  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(xIzq, yMedia);
  ctx.lineTo(xDer, yMedia);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(xIzq, yBase);
  ctx.lineTo(xDer, yBase);
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- 1. Monedas y billetes colombianos

function factorRadioMoneda(valor: number): number {
  if (valor <= 50) return 0.78;
  if (valor <= 100) return 0.84;
  if (valor <= 200) return 0.9;
  if (valor <= 500) return 0.96;
  return 1.0; // $1.000
}

/** Dibujo vectorial esquemático propio de moneda colombiana (nunca copia del Banco de la República). */
function dibujarMonedaEsquematica(
  ctx: CanvasRenderingContext2D,
  valor: number,
  cx: number,
  cy: number,
  radioMax: number,
  resaltada: boolean,
  ahorrarTinta: boolean,
): void {
  const r = Math.max(18, radioMax * factorRadioMoneda(valor));
  const esBimetalica = valor === 500 || valor === 1000;
  const etiqueta = formatearPesos(valor);

  ctx.save();
  if (resaltada) {
    ctx.strokeStyle = ahorrarTinta ? '#111111' : '#1d4ed8';
    ctx.lineWidth = Math.max(3, r * 0.11);
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.arc(cx, cy, r + Math.max(6, r * 0.16), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Círculo exterior blanco con borde negro nítido
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = Math.max(2.2, r * 0.068);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Anillo interior: doble sólido en bimetálicas ($500 y $1.000), fino punteado en las demás
  ctx.beginPath();
  if (esBimetalica) {
    ctx.strokeStyle = '#222222';
    ctx.lineWidth = Math.max(1.5, r * 0.045);
    ctx.arc(cx, cy, r * 0.79, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#666666';
    ctx.lineWidth = Math.max(1.2, r * 0.032);
    ctx.setLineDash([3, 3]);
    ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Denominación centrada en Didact Gothic 400
  ctx.fillStyle = '#111111';
  const anchoTxt = r * (esBimetalica ? 1.38 : 1.48);
  const fs = ajustarTamFuente(ctx, etiqueta, r * 0.56, anchoTxt, 11);
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(etiqueta, cx, cy + 1);
  ctx.restore();
}

/** Dibujo vectorial esquemático propio de billete colombiano (marco limpio con valor en Didact Gothic 400). */
function dibujarBilleteEsquematico(
  ctx: CanvasRenderingContext2D,
  valor: number,
  x: number,
  y: number,
  w: number,
  h: number,
  resaltado: boolean,
  ahorrarTinta: boolean,
): void {
  const etiqueta = formatearPesos(valor);
  ctx.save();
  if (resaltado) {
    ctx.strokeStyle = ahorrarTinta ? '#111111' : '#1d4ed8';
    ctx.lineWidth = 3.2;
    ctx.setLineDash([7, 5]);
    rectRedondeado(ctx, x - 6, y - 6, w + 12, h + 12, 8);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Cuerpo rectangular limpio
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.2;
  rectRedondeado(ctx, x, y, w, h, 6);
  ctx.fill();
  ctx.stroke();

  // Marco interno fino con aire limpio
  const pad = Math.max(3.5, Math.min(6, h * 0.085));
  const ix = x + pad;
  const iy = y + pad;
  const iw = Math.max(20, w - pad * 2);
  const ih = Math.max(14, h - pad * 2);
  ctx.strokeStyle = '#444444';
  ctx.lineWidth = 1.2;
  rectRedondeado(ctx, ix, iy, iw, ih, 3);
  ctx.stroke();

  // Óvalo central proporcionado para dejar despejadas las esquinas interiores (Detalle 3)
  const rx = iw * 0.27;
  const ry = ih * 0.36;
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h / 2, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Valor en esquinas opuestas: estrictamente dentro del marco interior y sin tocar el óvalo
  const padIn = Math.max(3, h * 0.055);
  const maxWEsq = Math.max(10, iw * 0.20);
  const fsEsqMax = Math.min(11, ih * 0.20);
  if (ih >= 28 && fsEsqMax >= 6.5) {
    const fsEsq = ajustarTamFuente(ctx, etiqueta, fsEsqMax, maxWEsq, 6.2);
    if (ctx.measureText(etiqueta).width <= maxWEsq + 1) {
      ctx.fillStyle = '#333333';
      ctx.font = `400 ${fsEsq}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(etiqueta, ix + padIn, iy + padIn);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText(etiqueta, ix + iw - padIn, iy + ih - padIn);
    }
  }

  // Valor principal centrado dentro del óvalo
  ctx.fillStyle = '#111111';
  const fsCent = ajustarTamFuente(ctx, etiqueta, ih * 0.42, rx * 1.72, 10);
  ctx.font = `400 ${fsCent}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(etiqueta, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

/** Dibuja una fila de piezas (monedas y/o billetes) ajustándolas automáticamente dentro del recuadro dado. */
function dibujarGrupoPiezas(
  ctx: CanvasRenderingContext2D,
  piezas: PiezaDinero[],
  x: number,
  y: number,
  w: number,
  h: number,
  indicesResaltados: Set<number>,
  ahorrarTinta: boolean,
): void {
  if (piezas.length === 0) return;
  const gap = Math.max(8, Math.min(16, w * 0.025));
  const hMaxPieza = Math.min(h * 0.84, 98);

  // Ancho nominal de cada pieza a altura hMaxPieza: moneda = 1×, billete = 2.0×
  const pesos = piezas.map((p) => (p.tipo === 'billete' ? 2.05 : 1.0));
  const sumaPesos = pesos.reduce((acc, p) => acc + p, 0);
  const anchoDisponible = Math.max(40, w - gap * (piezas.length - 1) - 10);
  const unidad = Math.min(hMaxPieza, anchoDisponible / Math.max(1, sumaPesos));

  const anchoTotal = sumaPesos * unidad + gap * (piezas.length - 1);
  let cursorX = x + Math.max(4, (w - anchoTotal) / 2);
  const cy = y + h / 2;

  piezas.forEach((p, idx) => {
    const res = indicesResaltados.has(idx);
    if (p.tipo === 'billete') {
      const bw = unidad * 2.05;
      const bh = Math.min(h * 0.78, bw * 0.49);
      dibujarBilleteEsquematico(ctx, p.valor, cursorX, cy - bh / 2, bw, bh, res, ahorrarTinta);
      cursorX += bw + gap;
    } else {
      const rMax = unidad * 0.48;
      dibujarMonedaEsquematica(ctx, p.valor, cursorX + unidad / 2, cy, rMax, res, ahorrarTinta);
      cursorX += unidad + gap;
    }
  });
}

function pintarMonedasBilletes(
  ctx: CanvasRenderingContext2D,
  ficha: FichaMonedasBilletes,
  imagenes: Map<string, HTMLImageElement>,
  reg: RegionCuerpoP5,
): void {
  const { xIzq, xDer, yInicio, yFin, escalaLayout, esDosVertical } = reg;
  const ancho = xDer - xIzq;
  let yCursor = yInicio;
  const colorResp = ficha.ahorrarTinta ? '#111111' : '#1d4ed8';

  // Transición (reconocer): filas con ícono + 3 opciones de monedas; en hoja de respuestas incluye guion de dictado.
  if (ficha.modo === 'reconocer') {
    if (ficha.conRespuestas) {
      const altoGuion = mmADiseno(esDosVertical ? 11 : 14, escalaLayout);
      ctx.save();
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = 1.6;
      rectRedondeado(ctx, xIzq, yCursor, ancho, altoGuion, 6);
      ctx.stroke();
      const resumen = ficha.items
        .map((it) => `${it.filaIcono ?? ''}: ${formatearPesos(it.opcionesReconocer?.[it.indiceCorrecto ?? 0]?.valorObjetivo ?? it.valorObjetivo)}`)
        .join('  ·  ');
      const txt = `Dictado docente: ${resumen}`;
      const fs = ajustarTamFuente(ctx, txt, ptADiseno(10, escalaLayout, PISOS_PT.pie), ancho - 20, ptADiseno(8, escalaLayout, 8));
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, xIzq + 10, yCursor + altoGuion / 2);
      ctx.restore();
      yCursor += altoGuion + mmADiseno(3, escalaLayout);
    }

    const n = Math.max(1, ficha.items.length);
    const gapY = mmADiseno(esDosVertical ? 2.5 : 3.5, escalaLayout);
    const hFila = Math.min(mmADiseno(38, escalaLayout), (yFin - yCursor - gapY * (n - 1)) / n);
    const y0 = yCursor + Math.max(0, (yFin - yCursor - (hFila * n + gapY * (n - 1))) / 2);

    ficha.items.forEach((it, idx) => {
      const fy = y0 + idx * (hFila + gapY);
      ctx.save();
      ctx.strokeStyle = '#444444';
      ctx.lineWidth = 1.6;
      rectRedondeado(ctx, xIzq, fy, ancho, hFila, 8);
      ctx.stroke();

      const padMarca = mmADiseno(esDosVertical ? 1.8 : 2.2, escalaLayout);
      const wMarca = Math.min(hFila * 0.95, mmADiseno(esDosVertical ? 17 : 20, escalaLayout));
      const hMarca = Math.min(
        mmADiseno(esDosVertical ? 23 : 26.5, escalaLayout),
        hFila - mmADiseno(esDosVertical ? 2.5 : 3, escalaLayout),
      );
      dibujarMarcaFilaNumero(ctx, idx + 1, xIzq + padMarca, fy + (hFila - hMarca) / 2, wMarca, hMarca, {
        escalaLayout,
      });

      const opciones = it.opcionesReconocer ?? [];
      const xOps = xIzq + padMarca + wMarca + mmADiseno(2.5, escalaLayout);
      const wOps = Math.max(60, xDer - xOps - mmADiseno(2.5, escalaLayout));
      const colW = wOps / Math.max(1, opciones.length);

      opciones.forEach((opRec, oi) => {
        const ox = xOps + oi * colW;
        const esCorrecta = ficha.conRespuestas && oi === it.indiceCorrecto;
        if (esCorrecta) {
          ctx.save();
          ctx.strokeStyle = colorResp;
          ctx.lineWidth = 3.2;
          rectRedondeado(ctx, ox + 6, fy + 6, colW - 12, hFila - 12, 10);
          ctx.stroke();
          ctx.restore();
        }
        dibujarGrupoPiezas(
          ctx,
          opRec.piezas,
          ox + 8,
          fy + 8,
          colW - 16,
          hFila - 16,
          new Set(),
          ficha.ahorrarTinta,
        );
      });
      ctx.restore();
    });
    return;
  }

  // Contar / Pagar / Vueltas (1.° a 5.°)
  const n = Math.max(1, ficha.items.length);
  const esDosCols = (ancho > (yFin - yCursor) * 1.15 && ancho > 1050 && n >= 4) || (esDosVertical && n >= 4);
  const cols = esDosCols ? 2 : 1;
  const filas = Math.ceil(n / cols);
  const gapX = cols === 2 ? mmADiseno(4, escalaLayout) : 0;
  const gapY = mmADiseno(esDosVertical ? 2.5 : 3.5, escalaLayout);
  const wCol = (ancho - gapX * (cols - 1)) / cols;
  const hFila = Math.min(mmADiseno(42, escalaLayout), (yFin - yCursor - gapY * (filas - 1)) / filas);
  const y0 = yCursor + Math.max(0, (yFin - yCursor - (hFila * filas + gapY * (filas - 1))) / 2);

  const fsNum = ptADiseno(11, escalaLayout, PISOS_PT.ejercicio);
  const fsCaja = ptADiseno(12.5, escalaLayout, PISOS_PT.ejercicio);
  const fsSub = ptADiseno(9, escalaLayout, PISOS_PT.pie);

  ficha.items.forEach((it, idx) => {
    const col = idx % cols;
    const fila = Math.floor(idx / cols);
    const cx = xIzq + col * (wCol + gapX);
    const cy = y0 + fila * (hFila + gapY);

    ctx.save();
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 1.6;
    rectRedondeado(ctx, cx, cy, wCol, hFila, 8);
    ctx.stroke();

    // Número del ítem
    ctx.fillStyle = '#333333';
    ctx.font = `400 ${fsNum}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`${idx + 1}.`, cx + 8, cy + 7);

    const padIzq = 30;
    if (ficha.modo === 'contar') {
      const wResp = Math.min(wCol * 0.28, mmADiseno(42, escalaLayout));
      const xPiezas = cx + padIzq;
      const wPiezas = wCol - padIzq - wResp - 14;
      dibujarGrupoPiezas(ctx, it.piezas, xPiezas, cy + 6, wPiezas, hFila - 12, new Set(), ficha.ahorrarTinta);

      // Caja "= $ ______"
      const bx = cx + wCol - wResp - 8;
      const bh = Math.min(hFila * 0.46, mmADiseno(13, escalaLayout));
      const by = cy + (hFila - bh) / 2 - (ficha.conRespuestas ? 6 : 0);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      rectRedondeado(ctx, bx, by, wResp, bh, 5);
      ctx.stroke();

      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsCaja}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('$', bx + 7, by + bh / 2 + 1);

      if (ficha.conRespuestas) {
        const respSinSigno = formatearPesos(it.valorObjetivo).slice(1);
        const fsR = ajustarTamFuente(ctx, respSinSigno, fsCaja, wResp - 26, 12);
        ctx.fillStyle = colorResp;
        ctx.font = `400 ${fsR}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.fillText(respSinSigno, bx + 14 + (wResp - 18) / 2, by + bh / 2 + 1);
      }
    } else if (ficha.modo === 'pagar') {
      // Tarjeta del producto con dibujo y precio (R2) a la izquierda
      const wProd = Math.min(wCol * 0.28, mmADiseno(42, escalaLayout));
      const xProd = cx + padIzq;
      const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
      const hPrecio = Math.min(hFila * 0.34, mmADiseno(9, escalaLayout));

      if (img) {
        dibujarImagenEnCaja(ctx, img, xProd + 4, cy + 5, wProd - 8, hFila - hPrecio - 10, ficha.ahorrarTinta);
      } else if (it.articuloNombre) {
        const fsArt = ajustarTamFuente(ctx, it.articuloNombre, fsSub * 1.05, wProd - 6, 10);
        ctx.fillStyle = '#222222';
        ctx.font = `400 ${fsArt}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(it.articuloNombre, xProd + wProd / 2, cy + (hFila - hPrecio) / 2);
      }

      // Etiqueta de precio
      const pTxt = formatearPesos(it.valorObjetivo);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.6;
      rectRedondeado(ctx, xProd + 4, cy + hFila - hPrecio - 6, wProd - 8, hPrecio, 5);
      ctx.stroke();
      const fsP = ajustarTamFuente(ctx, pTxt, fsCaja * 0.92, wProd - 14, 11);
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsP}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pTxt, xProd + wProd / 2, cy + hFila - hPrecio / 2 - 5);

      // Separador vertical suave
      const xSep = xProd + wProd + 6;
      ctx.strokeStyle = '#cccccc';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(xSep, cy + 10);
      ctx.lineTo(xSep, cy + hFila - 10);
      ctx.stroke();

      // Piezas para encerrar
      const solSet = ficha.conRespuestas ? new Set(it.indicesSolucion ?? []) : new Set<number>();
      dibujarGrupoPiezas(ctx, it.piezas, xSep + 6, cy + 6, wCol - (xSep - cx) - 12, hFila - 12, solSet, ficha.ahorrarTinta);
    } else {
      // Vueltas: producto + precio | billete/moneda con que paga | caja de vueltas
      const wProd = Math.min(wCol * 0.25, mmADiseno(36, escalaLayout));
      const wResp = Math.min(wCol * 0.29, mmADiseno(44, escalaLayout));
      const xProd = cx + padIzq;
      const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
      const hPrecio = Math.min(hFila * 0.34, mmADiseno(8.5, escalaLayout));

      const zonaSupH = Math.max(14, hFila - hPrecio - 9);
      const nombreArt = it.articuloNombre?.trim();
      if (img && nombreArt) {
        const hNom = Math.min(zonaSupH * 0.34, fsSub * 1.25);
        const hImg = Math.max(12, zonaSupH - hNom - 2);
        dibujarImagenEnCaja(ctx, img, xProd + 4, cy + 4, wProd - 8, hImg, ficha.ahorrarTinta);
        const fsArt = ajustarTamFuente(ctx, nombreArt, fsSub * 0.96, wProd - 6, 9);
        ctx.fillStyle = '#222222';
        ctx.font = `400 ${fsArt}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(nombreArt, xProd + wProd / 2, cy + 4 + hImg + hNom / 2 + 1);
      } else if (img) {
        dibujarImagenEnCaja(ctx, img, xProd + 4, cy + 5, wProd - 8, zonaSupH, ficha.ahorrarTinta);
      } else if (nombreArt) {
        const fsArt = ajustarTamFuente(ctx, nombreArt, fsSub * 1.05, wProd - 6, 10);
        ctx.fillStyle = '#222222';
        ctx.font = `400 ${fsArt}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(nombreArt, xProd + wProd / 2, cy + 4 + zonaSupH / 2);
      }
      const pTxt = formatearPesos(it.valorObjetivo);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.5;
      rectRedondeado(ctx, xProd + 2, cy + hFila - hPrecio - 5, wProd - 4, hPrecio, 4);
      ctx.stroke();
      const fsP = ajustarTamFuente(ctx, pTxt, fsCaja * 0.88, wProd - 10, 10);
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsP}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pTxt, xProd + wProd / 2, cy + hFila - hPrecio / 2 - 4);

      // Centro: "Paga con:" + pieza
      const xCent = xProd + wProd + 8;
      const wCent = wCol - (xCent - cx) - wResp - 14;
      ctx.fillStyle = '#444444';
      ctx.font = `400 ${fsSub}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('Paga con:', xCent + wCent / 2, cy + 6);
      dibujarGrupoPiezas(ctx, it.piezas, xCent, cy + fsSub + 8, wCent, hFila - fsSub - 12, new Set(), ficha.ahorrarTinta);

      // Derecha: "Vueltas:" + caja
      const bx = cx + wCol - wResp - 8;
      ctx.fillStyle = '#222222';
      ctx.font = `400 ${fsSub}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('Vueltas:', bx + wResp / 2, cy + Math.max(6, hFila * 0.14));

      const bh = Math.min(hFila * 0.42, mmADiseno(12, escalaLayout));
      const by = cy + hFila * 0.4;
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      rectRedondeado(ctx, bx, by, wResp, bh, 5);
      ctx.stroke();
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsCaja * 0.92}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('$', bx + 6, by + bh / 2 + 1);

      if (ficha.conRespuestas && it.vueltas !== undefined) {
        const respTxt = formatearPesos(it.vueltas).slice(1);
        const fsR = ajustarTamFuente(ctx, respTxt, fsCaja * 0.92, wResp - 24, 11);
        ctx.fillStyle = colorResp;
        ctx.font = `400 ${fsR}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.fillText(respTxt, bx + 14 + (wResp - 18) / 2, by + bh / 2 + 1);
      }
    }
    ctx.restore();
  });
}

// ---------------------------------------------------------------- 2. Relojes

function dibujarRelojAnalogico(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radio: number,
  hora: HoraReloj,
  opciones: {
    conManecillas: boolean;
    marcasSimples: boolean;
    colorManecillas?: string;
    resaltarAro?: boolean;
    colorAro?: string;
  },
): void {
  const r = Math.max(24, radio);
  ctx.save();

  if (opciones.resaltarAro) {
    ctx.strokeStyle = opciones.colorAro ?? '#111111';
    ctx.lineWidth = Math.max(3.2, r * 0.08);
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.arc(cx, cy, r + Math.max(6, r * 0.14), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Esfera exterior
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = Math.max(2.2, r * 0.045);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Marcas de horas (12) y opcionales de minutos (60) bien pegadas al borde para dar aire a los números
  const totalMarcas = opciones.marcasSimples ? 12 : 60;
  for (let i = 0; i < totalMarcas; i++) {
    const esHora = opciones.marcasSimples || i % 5 === 0;
    const ang = (i / totalMarcas) * Math.PI * 2 - Math.PI / 2;
    const rIni = esHora ? r * 0.905 : r * 0.935;
    const rFin = r * 0.975;
    ctx.strokeStyle = esHora ? '#111111' : '#777777';
    ctx.lineWidth = esHora ? Math.max(1.8, r * 0.036) : Math.max(1, r * 0.018);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * rIni, cy + Math.sin(ang) * rIni);
    ctx.lineTo(cx + Math.cos(ang) * rFin, cy + Math.sin(ang) * rFin);
    ctx.stroke();
  }

  // 12 números en Didact Gothic 400 sobre un anillo exterior limpio (Detalle 1)
  const fsNum = Math.max(8, r * 0.195);
  const rn = r * 0.785;
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsNum}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let h = 1; h <= 12; h++) {
    const ang = (h / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(h), cx + Math.cos(ang) * rn, cy + Math.sin(ang) * rn + 1);
  }

  // Manecillas: ambas terminan estrictamente antes del anillo de números; horaria claramente más corta (~43% del radio vs minutero ~62%).
  if (opciones.conManecillas) {
    const col = opciones.colorManecillas ?? '#111111';
    const angMin = (hora.minutos / 60) * Math.PI * 2 - Math.PI / 2;
    const angHora = (((hora.horas % 12) + hora.minutos / 60) / 12) * Math.PI * 2 - Math.PI / 2;

    const anchoMin = Math.max(1.8, r * 0.038);
    const anchoHora = Math.max(3.4, r * 0.082);
    // Borde interior seguro antes de las cifras (especialmente 12 y 6), descontando la mitad de la punta redondeada
    const topeSeguro = rn - fsNum * 0.56 - Math.max(2, r * 0.03) - anchoMin * 0.5;
    const lMin = Math.min(r * 0.63, Math.max(r * 0.44, topeSeguro));
    const lHora = Math.min(r * 0.44, lMin * 0.68);

    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineCap = 'round';

    // Minutero (largo y delgado, termina antes de los números)
    ctx.lineWidth = anchoMin;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angMin) * lMin, cy + Math.sin(angMin) * lMin);
    ctx.stroke();

    // Horaria (claramente más corta y gruesa)
    ctx.lineWidth = anchoHora;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angHora) * lHora, cy + Math.sin(angHora) * lHora);
    ctx.stroke();
  }

  // Punto central sólido
  ctx.fillStyle = '#111111';
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(3, r * 0.068), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function pintarRelojes(
  ctx: CanvasRenderingContext2D,
  ficha: FichaRelojes,
  reg: RegionCuerpoP5,
): void {
  const { xIzq, xDer, yInicio, yFin, escalaLayout, esDosVertical } = reg;
  const ancho = xDer - xIzq;
  let yCursor = yInicio;
  const colorResp = ficha.ahorrarTinta ? '#111111' : '#1d4ed8';

  // Transición (encerrar): filas de 3 relojes analógicos + ícono de fila (sin escritura).
  if (ficha.modo === 'encerrar') {
    if (ficha.conRespuestas) {
      const altoGuion = mmADiseno(esDosVertical ? 11 : 14, escalaLayout);
      ctx.save();
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = 1.6;
      rectRedondeado(ctx, xIzq, yCursor, ancho, altoGuion, 6);
      ctx.stroke();
      const resumen = ficha.items
        .map((it) => `${it.filaIcono ?? ''}: ${formatearHora(it.hora)}`)
        .join('  ·  ');
      const txt = `Dictado docente: ${resumen}`;
      const fs = ajustarTamFuente(ctx, txt, ptADiseno(10, escalaLayout, PISOS_PT.pie), ancho - 20, ptADiseno(8, escalaLayout, 8));
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, xIzq + 10, yCursor + altoGuion / 2);
      ctx.restore();
      yCursor += altoGuion + mmADiseno(3, escalaLayout);
    }

    const n = Math.max(1, ficha.items.length);
    const gapY = mmADiseno(esDosVertical ? 2.5 : 3.5, escalaLayout);
    const hFila = Math.min(mmADiseno(46, escalaLayout), (yFin - yCursor - gapY * (n - 1)) / n);
    const y0 = yCursor + Math.max(0, (yFin - yCursor - (hFila * n + gapY * (n - 1))) / 2);

    ficha.items.forEach((it, idx) => {
      const fy = y0 + idx * (hFila + gapY);
      ctx.save();
      ctx.strokeStyle = '#444444';
      ctx.lineWidth = 1.5;
      rectRedondeado(ctx, xIzq, fy, ancho, hFila, 8);
      ctx.stroke();

      const padMarca = mmADiseno(esDosVertical ? 1.8 : 2.2, escalaLayout);
      const wMarca = Math.min(hFila * 0.95, mmADiseno(esDosVertical ? 17 : 20, escalaLayout));
      const hMarca = Math.min(
        mmADiseno(esDosVertical ? 23 : 26.5, escalaLayout),
        hFila - mmADiseno(esDosVertical ? 2.5 : 3, escalaLayout),
      );
      dibujarMarcaFilaNumero(ctx, idx + 1, xIzq + padMarca, fy + (hFila - hMarca) / 2, wMarca, hMarca, {
        escalaLayout,
      });

      const ops = it.opcionesHoras ?? [it.hora];
      const xOps = xIzq + padMarca + wMarca + mmADiseno(2.5, escalaLayout);
      const wOps = Math.max(60, xDer - xOps - mmADiseno(2.5, escalaLayout));
      const colW = wOps / Math.max(1, ops.length);
      const radio = Math.min(colW * 0.38, hFila * 0.41);

      ops.forEach((hOp, oi) => {
        const cx = xOps + oi * colW + colW / 2;
        const cy = fy + hFila / 2;
        const esCorrecta = ficha.conRespuestas && oi === it.indiceCorrecto;
        dibujarRelojAnalogico(ctx, cx, cy, radio, hOp, {
          conManecillas: true,
          marcasSimples: true,
          resaltarAro: esCorrecta,
          colorAro: colorResp,
        });
      });
      ctx.restore();
    });
    return;
  }

  // Modo transcurrido (4.° y 5.°): pares de relojes
  if (ficha.modo === 'transcurrido') {
    const n = Math.max(1, ficha.items.length);
    const cols = ancho > (yFin - yCursor) * 1.15 && ancho > 1150 && n >= 4 ? 2 : 1;
    const filas = Math.ceil(n / cols);
    const gapX = cols === 2 ? mmADiseno(4, escalaLayout) : 0;
    const gapY = mmADiseno(esDosVertical ? 2.5 : 3.5, escalaLayout);
    const wCol = (ancho - gapX * (cols - 1)) / cols;
    const hFila = Math.min(mmADiseno(46, escalaLayout), (yFin - yCursor - gapY * (filas - 1)) / filas);
    const y0 = yCursor + Math.max(0, (yFin - yCursor - (hFila * filas + gapY * (filas - 1))) / 2);
    const fsEtq = ptADiseno(10.5, escalaLayout, PISOS_PT.opcion);

    ficha.items.forEach((it, idx) => {
      const col = idx % cols;
      const fila = Math.floor(idx / cols);
      const cx = xIzq + col * (wCol + gapX);
      const cy = y0 + fila * (hFila + gapY);

      ctx.save();
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = 1.5;
      rectRedondeado(ctx, cx, cy, wCol, hFila, 8);
      ctx.stroke();

      ctx.fillStyle = '#333333';
      ctx.font = `400 ${fsEtq}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`${idx + 1}.`, cx + 8, cy + 7);

      const radio = Math.min(hFila * 0.38, wCol * 0.145);
      const yReloj = cy + hFila * 0.5;
      const xRel1 = cx + wCol * 0.23;
      const xRel2 = cx + wCol * 0.77;

      // Reloj inicial
      dibujarRelojAnalogico(ctx, xRel1, yReloj, radio, it.hora, {
        conManecillas: true,
        marcasSimples: false,
      });

      // Centro: flecha + pregunta o "+ X min"
      const xMid = cx + wCol * 0.5;
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(xMid - wCol * 0.1, yReloj);
      ctx.lineTo(xMid + wCol * 0.1, yReloj);
      ctx.lineTo(xMid + wCol * 0.075, yReloj - 6);
      ctx.moveTo(xMid + wCol * 0.1, yReloj);
      ctx.lineTo(xMid + wCol * 0.075, yReloj + 6);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      if (it.pedirDibujarFin) {
        const txt = `+ ${it.minutosPasados ?? 30} min`;
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${ajustarTamFuente(ctx, txt, fsEtq * 1.05, wCol * 0.24, 10)}px ${FUENTE_FICHA}`;
        ctx.fillText(txt, xMid, yReloj - 8);
        if (ficha.conRespuestas && it.horaFin) {
          ctx.fillStyle = colorResp;
          ctx.textBaseline = 'top';
          ctx.fillText(formatearHora(it.horaFin), xMid, yReloj + 8);
        }
      } else {
        const txt = '¿Cuántos min?';
        ctx.fillStyle = '#333333';
        ctx.font = `400 ${ajustarTamFuente(ctx, txt, fsEtq * 0.9, wCol * 0.26, 9)}px ${FUENTE_FICHA}`;
        ctx.fillText(txt, xMid, yReloj - 10);
        const bw = Math.min(wCol * 0.22, mmADiseno(24, escalaLayout));
        const bh = mmADiseno(8.5, escalaLayout);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 1.6;
        rectRedondeado(ctx, xMid - bw / 2, yReloj + 8, bw, bh, 4);
        ctx.stroke();
        if (ficha.conRespuestas && it.minutosPasados !== undefined) {
          ctx.fillStyle = colorResp;
          ctx.textBaseline = 'middle';
          ctx.font = `400 ${ajustarTamFuente(ctx, `${it.minutosPasados} min`, fsEtq, bw - 8, 10)}px ${FUENTE_FICHA}`;
          ctx.fillText(`${it.minutosPasados} min`, xMid, yReloj + 8 + bh / 2 + 1);
        }
      }

      // Reloj final (en pedirDibujarFin: vacío para el niño; con manecillas resueltas en hoja de respuestas — R4)
      dibujarRelojAnalogico(ctx, xRel2, yReloj, radio, it.horaFin ?? it.hora, {
        conManecillas: !it.pedirDibujarFin || ficha.conRespuestas,
        marcasSimples: false,
        colorManecillas: it.pedirDibujarFin && ficha.conRespuestas ? colorResp : '#111111',
      });
      ctx.restore();
    });
    return;
  }

  // Modos leer y dibujar (1.° a 5.°) — en dibujar + conRespuestas, cada reloj muestra sus manecillas resueltas (R4).
  const n = Math.max(1, ficha.items.length);
  const alto = yFin - yCursor;
  const cols = esDosVertical
    ? Math.min(n, 4)
    : ancho > alto * 1.15
      ? n >= 8 ? 4 : Math.min(3, n)
      : n >= 9 ? 3 : 2;
  const filas = Math.ceil(n / cols);
  const gapX = mmADiseno(esDosVertical ? 3 : 4, escalaLayout);
  const gapY = mmADiseno(esDosVertical ? 2.5 : 4, escalaLayout);
  const wCel = (ancho - gapX * (cols - 1)) / cols;
  const hCel = (alto - gapY * (filas - 1)) / filas;

  const fsNum = ptADiseno(10.5, escalaLayout, PISOS_PT.opcion);
  const fsHora = ptADiseno(13.5, escalaLayout, PISOS_PT.ejercicio);

  ficha.items.forEach((it, idx) => {
    const col = idx % cols;
    const fila = Math.floor(idx / cols);
    const x0 = xIzq + col * (wCel + gapX);
    const y0 = yCursor + fila * (hCel + gapY);

    ctx.save();
    ctx.strokeStyle = '#cccccc';
    ctx.lineWidth = 1.2;
    rectRedondeado(ctx, x0, y0, wCel, hCel, 8);
    ctx.stroke();

    // Número
    ctx.fillStyle = '#444444';
    ctx.font = `400 ${fsNum}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`${idx + 1}.`, x0 + 8, y0 + 6);

    const hCajaHora = Math.min(hCel * 0.24, mmADiseno(12, escalaLayout));
    const zonaRelojH = hCel - hCajaHora - 14;
    const radio = Math.min(wCel * 0.41, zonaRelojH * 0.45);
    const rcx = x0 + wCel / 2;
    const rcy = y0 + 8 + zonaRelojH / 2;

    const dibujarManecillas = ficha.modo === 'leer' || ficha.conRespuestas;
    dibujarRelojAnalogico(ctx, rcx, rcy, radio, it.hora, {
      conManecillas: dibujarManecillas,
      marcasSimples: ficha.marcasSimples,
      colorManecillas: ficha.modo === 'dibujar' && ficha.conRespuestas ? colorResp : '#111111',
    });

    // Caja digital inferior
    const wCaja = Math.min(wCel * 0.72, mmADiseno(34, escalaLayout));
    const bx = x0 + (wCel - wCaja) / 2;
    const by = y0 + hCel - hCajaHora - 6;

    if (ficha.modo === 'leer') {
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.8;
      rectRedondeado(ctx, bx, by, wCaja, hCajaHora, 5);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (ficha.conRespuestas) {
        ctx.fillStyle = colorResp;
        ctx.font = `400 ${ajustarTamFuente(ctx, formatearHora(it.hora), fsHora, wCaja - 10, 11)}px ${FUENTE_FICHA}`;
        ctx.fillText(formatearHora(it.hora), bx + wCaja / 2, by + hCajaHora / 2 + 1);
      } else {
        ctx.fillStyle = '#333333';
        ctx.font = `400 ${fsHora}px ${FUENTE_FICHA}`;
        ctx.fillText(':', bx + wCaja / 2, by + hCajaHora / 2);
      }
    } else {
      // Modo dibujar: la hora escrita siempre visible; en respuestas ya tiene manecillas dibujadas arriba (R4)
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${ajustarTamFuente(ctx, formatearHora(it.hora), fsHora * 1.05, wCel - 12, 12)}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(formatearHora(it.hora), x0 + wCel / 2, by + hCajaHora / 2 + 1);
    }
    ctx.restore();
  });
}

// ---------------------------------------------------------------- 3. Recta numérica

function pintarRectaNumerica(
  ctx: CanvasRenderingContext2D,
  ficha: FichaRectaNumerica,
  reg: RegionCuerpoP5,
): void {
  const { xIzq, xDer, yInicio, yFin, escalaLayout, esDosVertical } = reg;
  const ancho = xDer - xIzq;
  const alto = yFin - yInicio;
  const n = Math.max(1, ficha.items.length);
  const gapY = mmADiseno(esDosVertical ? 2.5 : 3.5, escalaLayout);
  const hFila = Math.min(mmADiseno(44, escalaLayout), (alto - gapY * (n - 1)) / n);
  const y0 = yInicio + Math.max(0, (alto - (hFila * n + gapY * (n - 1))) / 2);
  const colorResp = ficha.ahorrarTinta ? '#111111' : '#1d4ed8';

  const fsNum = ptADiseno(11, escalaLayout, PISOS_PT.ejercicio);
  const fsOp = ptADiseno(12.5, escalaLayout, PISOS_PT.ejercicio);
  const fsMarcaBase = ptADiseno(11, escalaLayout, PISOS_PT.opcion);

  ficha.items.forEach((it, idx) => {
    const fy = y0 + idx * (hFila + gapY);
    const marcas = it.marcas;
    const totalM = Math.max(2, marcas.length);

    ctx.save();
    ctx.strokeStyle = '#dddddd';
    ctx.lineWidth = 1.2;
    rectRedondeado(ctx, xIzq, fy, ancho, hFila, 8);
    ctx.stroke();

    // Número del ítem
    ctx.fillStyle = '#333333';
    ctx.font = `400 ${fsNum}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`${idx + 1}.`, xIzq + 8, fy + 7);

    // Operación a la izquierda en modo saltos (1.° a 5.°)
    const tieneOp = Boolean(it.salto?.operacionTexto);
    const wOp = tieneOp ? Math.min(ancho * 0.24, mmADiseno(46, escalaLayout)) : 0;
    if (tieneOp && it.salto?.operacionTexto) {
      const yOp = fy + hFila * 0.5;
      const opTxt = it.salto.operacionTexto;
      const wBoxRes = Math.min(wOp * 0.34, mmADiseno(15, escalaLayout));
      const xOp = xIzq + 30;
      const fsO = ajustarTamFuente(ctx, opTxt, fsOp, wOp - wBoxRes - 14, 11);
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsO}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(opTxt, xOp, yOp);

      const xBox = xOp + ctx.measureText(opTxt).width + 6;
      const hBox = Math.min(hFila * 0.32, mmADiseno(10, escalaLayout));
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.8;
      rectRedondeado(ctx, xBox, yOp - hBox / 2, wBoxRes, hBox, 4);
      ctx.stroke();
      if (ficha.conRespuestas) {
        ctx.fillStyle = colorResp;
        ctx.font = `400 ${ajustarTamFuente(ctx, it.salto.resultadoEtiqueta, fsO, wBoxRes - 6, 10)}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.fillText(it.salto.resultadoEtiqueta, xBox + wBoxRes / 2, yOp + 1);
      }
    }

    // Geometría de la recta dentro de [xRectIni, xRectFin] respetando márgenes
    const padDer = mmADiseno(6, escalaLayout);
    const padIzqRect = tieneOp ? 36 + wOp + 8 : 38;
    const xRectIni = xIzq + padIzqRect;
    const xRectFin = xDer - padDer;
    const wRect = Math.max(80, xRectFin - xRectIni);
    const xPrimMarca = xRectIni + Math.min(18, wRect * 0.035);
    const xUltMarca = xRectFin - Math.min(24, wRect * 0.05);
    const pasoX = (xUltMarca - xPrimMarca) / (totalM - 1);

    const yEje = it.salto ? fy + hFila * 0.56 : fy + hFila * 0.42;

    // Eje horizontal con flecha derecha
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(xRectIni, yEje);
    ctx.lineTo(xRectFin, yEje);
    ctx.stroke();

    // Punta de flecha derecha
    ctx.beginPath();
    ctx.moveTo(xRectFin - 9, yEje - 6);
    ctx.lineTo(xRectFin, yEje);
    ctx.lineTo(xRectFin - 9, yEje + 6);
    ctx.stroke();

    // Ancho máximo de etiqueta/casilla por marca para evitar solapes
    const anchoCelMarca = Math.max(24, pasoX * 0.84);
    const hCasilla = Math.min(hFila * 0.34, mmADiseno(9.5, escalaLayout));
    const hTick = Math.max(6, Math.min(11, hFila * 0.09));

    marcas.forEach((m, mi) => {
      const mx = xPrimMarca + mi * pasoX;
      // Marca vertical
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mx, yEje - hTick);
      ctx.lineTo(mx, yEje + hTick);
      ctx.stroke();

      // Letra arriba (A, B, C) en fracciones/decimales
      if (m.letra) {
        ctx.fillStyle = '#333333';
        ctx.font = `400 ${fsMarcaBase * 0.92}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(m.letra, mx, yEje - hTick - 4);
      }

      if (m.oculto) {
        const bw = Math.min(anchoCelMarca, mmADiseno(16, escalaLayout));
        const bx = mx - bw / 2;
        const by = yEje + hTick + 5;
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 1.6;
        rectRedondeado(ctx, bx, by, bw, hCasilla, 4);
        ctx.stroke();

        if (ficha.conRespuestas) {
          const fsR = ajustarTamFuente(ctx, m.etiqueta, fsMarcaBase, bw - 6, 9);
          ctx.fillStyle = colorResp;
          ctx.font = `400 ${fsR}px ${FUENTE_FICHA}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(m.etiqueta, mx, by + hCasilla / 2 + 1);
        }
      } else {
        const fsM = ajustarTamFuente(ctx, m.etiqueta, fsMarcaBase, anchoCelMarca, 9);
        const yTxt = yEje + hTick + Math.max(12, hCasilla * 0.5);
        // En Transición (soloEncerrar) o saltos con respuestas: encierra el número de llegada
        const esLlegadaResp = Boolean(ficha.conRespuestas && it.salto && mi === it.salto.finIdx);
        if (esLlegadaResp) {
          ctx.save();
          ctx.strokeStyle = colorResp;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(mx, yTxt, Math.max(13, fsM * 0.72), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.fillStyle = esLlegadaResp ? colorResp : '#111111';
        ctx.font = `400 ${fsM}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(m.etiqueta, mx, yTxt + 1);
      }
    });

    // Saltos sobre la recta
    if (it.salto) {
      const s = it.salto;
      const xIni = xPrimMarca + s.inicioIdx * pasoX;
      // Punto sólido de partida
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(xIni, yEje, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Dibuja los arcos de salto en Transición siempre (soloEncerrar) y en 1.°–5.° en la hoja de respuestas
      const mostrarArcos = Boolean(s.soloEncerrar || ficha.conRespuestas);
      if (mostrarArcos) {
        const altArco = Math.min(hFila * 0.36, Math.max(18, pasoX * 0.42));
        ctx.save();
        ctx.strokeStyle = s.soloEncerrar ? '#111111' : colorResp;
        ctx.lineWidth = 2.2;
        for (let k = 0; k < s.pasos; k++) {
          const idxA = s.inicioIdx + k * s.direccion;
          const idxB = idxA + s.direccion;
          const ax = xPrimMarca + idxA * pasoX;
          const bx = xPrimMarca + idxB * pasoX;
          const mx = (ax + bx) / 2;
          ctx.beginPath();
          ctx.moveTo(ax, yEje - 6);
          ctx.quadraticCurveTo(mx, yEje - 6 - altArco * 1.4, bx, yEje - 8);
          ctx.stroke();

          // Flechita al final del último salto (y pequeña en cada salto de Transición)
          if (k === s.pasos - 1 || s.soloEncerrar) {
            const dir = s.direccion;
            ctx.beginPath();
            ctx.moveTo(bx - dir * 6, yEje - 15);
            ctx.lineTo(bx, yEje - 8);
            ctx.lineTo(bx - dir * 8, yEje - 6);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
    }

    ctx.restore();
  });
}

// ---------------------------------------------------------------- 4. Ordenar la oración

function pintarOrdenarOracion(
  ctx: CanvasRenderingContext2D,
  ficha: FichaOrdenarOracion,
  imagenes: Map<string, HTMLImageElement>,
  reg: RegionCuerpoP5,
): void {
  const { xIzq, xDer, yInicio, yFin, escalaLayout, esDosVertical } = reg;
  const ancho = xDer - xIzq;
  let yCursor = yInicio;
  const colorResp = ficha.ahorrarTinta ? '#111111' : '#1d4ed8';

  // En 1.° y hoja de respuestas: recordatorio del guion oral docente (Condición 3)
  if (ficha.lecturaOralDocente && ficha.conRespuestas) {
    const hNota = mmADiseno(esDosVertical ? 10 : 12, escalaLayout);
    ctx.save();
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 1.5;
    rectRedondeado(ctx, xIzq, yCursor, ancho, hNota, 6);
    ctx.stroke();
    const nota = 'Guion oral (1.°): lea cada oración ordenada en voz alta antes de que el niño ordene las tarjetas.';
    const fsN = ajustarTamFuente(ctx, nota, ptADiseno(9.5, escalaLayout, PISOS_PT.pie), ancho - 20, ptADiseno(8, escalaLayout, 8));
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsN}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(nota, xIzq + 10, yCursor + hNota / 2);
    ctx.restore();
    yCursor += hNota + mmADiseno(3, escalaLayout);
  }

  if (ficha.items.length === 0) {
    ctx.save();
    ctx.fillStyle = '#444444';
    ctx.font = `400 ${ptADiseno(11, escalaLayout, PISOS_PT.ejercicio)}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Escriba al menos una oración propia en el panel para armar esta ficha.', xIzq + ancho / 2, yCursor + (yFin - yCursor) / 2);
    ctx.restore();
    return;
  }

  const n = ficha.items.length;
  const gapY = mmADiseno(esDosVertical ? 2.5 : 4, escalaLayout);
  const hFila = Math.min(mmADiseno(48, escalaLayout), (yFin - yCursor - gapY * (n - 1)) / n);
  const y0 = yCursor + Math.max(0, (yFin - yCursor - (hFila * n + gapY * (n - 1))) / 2);

  const fsNum = ptADiseno(11, escalaLayout, PISOS_PT.ejercicio);
  const fsTarjetaBase = ptADiseno(esDosVertical ? 11 : 12.5, escalaLayout, PISOS_PT.ejercicio);
  const fsRespBase = ptADiseno(esDosVertical ? 11.5 : 13, escalaLayout, PISOS_PT.ejercicio);

  ficha.items.forEach((it, idx) => {
    const fy = y0 + idx * (hFila + gapY);
    ctx.save();
    ctx.strokeStyle = '#dddddd';
    ctx.lineWidth = 1.2;
    rectRedondeado(ctx, xIzq, fy, ancho, hFila, 8);
    ctx.stroke();

    // Número del ítem
    ctx.fillStyle = '#333333';
    ctx.font = `400 ${fsNum}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`${idx + 1}.`, xIzq + 8, fy + 8);

    const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
    const wDib = img ? Math.min(hFila * 0.78, mmADiseno(24, escalaLayout)) : 0;
    if (img && wDib > 0) {
      dibujarImagenEnCaja(ctx, img, xIzq + 28, fy + (hFila - wDib) / 2, wDib, wDib, ficha.ahorrarTinta);
    }

    const xCont = xIzq + 32 + (wDib > 0 ? wDib + 10 : 0);
    const wCont = xDer - xCont - 10;

    // 1) Tarjetas desordenadas (con salto automático a 2 líneas si la oración es larga)
    const padCardX = mmADiseno(2.6, escalaLayout);
    const gapCardX = mmADiseno(2.2, escalaLayout);
    const gapCardY = mmADiseno(1.6, escalaLayout);

    // Medimos primero a tamaño base; si necesita > 2 líneas, reducimos un poco la fuente
    let fsCard = fsTarjetaBase;
    const armarFilasTarjetas = (fs: number) => {
      ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
      const hCard = Math.min(hFila * 0.34, fs * 1.65);
      const filasCards: { texto: string; esPrimera: boolean; w: number }[][] = [[]];
      let anchoFila = 0;
      for (const t of it.tarjetas) {
        const extraPista = ficha.mostrarPistaPrimera && t.esPrimera ? fs * 0.85 : 0;
        const wCard = Math.min(wCont, ctx.measureText(t.texto).width + padCardX * 2 + extraPista);
        if (filasCards[filasCards.length - 1].length > 0 && anchoFila + gapCardX + wCard > wCont) {
          filasCards.push([{ ...t, w: wCard }]);
          anchoFila = wCard;
        } else {
          filasCards[filasCards.length - 1].push({ ...t, w: wCard });
          anchoFila += (filasCards[filasCards.length - 1].length > 1 ? gapCardX : 0) + wCard;
        }
      }
      return { filasCards, hCard };
    };

    let layout = armarFilasTarjetas(fsCard);
    while (layout.filasCards.length > 2 && fsCard > ptADiseno(9, escalaLayout, PISOS_PT.opcion)) {
      fsCard -= 1.2;
      layout = armarFilasTarjetas(fsCard);
    }

    const yCardsIni = fy + 8;
    layout.filasCards.forEach((filaCards, fi) => {
      let cx = xCont;
      const cy = yCardsIni + fi * (layout.hCard + gapCardY);
      for (const card of filaCards) {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 1.6;
        rectRedondeado(ctx, cx, cy, card.w, layout.hCard, 6);
        ctx.fill();
        ctx.stroke();

        let offsetTxt = 0;
        // Condición 5: pista visual ① en la primera tarjeta en 1.° y 2.° (nunca depende de mayúscula en inglés)
        if (ficha.mostrarPistaPrimera && card.esPrimera) {
          const rBadge = Math.max(7, layout.hCard * 0.24);
          const bx = cx + padCardX * 0.7 + rBadge;
          const by = cy + layout.hCard / 2;
          ctx.beginPath();
          ctx.arc(bx, by, rBadge, 0, Math.PI * 2);
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.fillStyle = '#111111';
          ctx.font = `400 ${rBadge * 1.35}px ${FUENTE_FICHA}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('1', bx, by + 0.5);
          offsetTxt = rBadge * 2 + 4;
        }

        ctx.fillStyle = '#111111';
        ctx.font = `400 ${fsCard}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(card.texto, cx + offsetTxt + (card.w - offsetTxt) / 2, cy + layout.hCard / 2 + 1);
        cx += card.w + gapCardX;
      }
    });

    // 2) Pauta de escritura debajo de las tarjetas
    const yCardsFin = yCardsIni + layout.filasCards.length * layout.hCard + (layout.filasCards.length - 1) * gapCardY;
    const hZonaPauta = Math.max(24, fy + hFila - 8 - (yCardsFin + 6));
    const yPauta = yCardsFin + 6;

    if (ficha.pautaTresLineas) {
      const hPauta = Math.min(hZonaPauta, mmADiseno(15, escalaLayout));
      const yP = yPauta + Math.max(0, (hZonaPauta - hPauta) / 2);
      dibujarPautaTresLineasP5(ctx, xCont, xDer - 10, yP, hPauta);
      if (ficha.conRespuestas) {
        const fsR = ajustarTamFuente(ctx, it.oracion, Math.min(fsRespBase, hPauta * 0.58), wCont - 8, 10);
        ctx.fillStyle = colorResp;
        ctx.font = `400 ${fsR}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(it.oracion, xCont + 4, yP + hPauta * 0.82);
      }
    } else {
      // Renglón base limpio (3.° a 5.°)
      const yLinea = yPauta + hZonaPauta * 0.78;
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(xCont, yLinea);
      ctx.lineTo(xDer - 10, yLinea);
      ctx.stroke();

      if (ficha.conRespuestas) {
        const fsR = ajustarTamFuente(ctx, it.oracion, fsRespBase, wCont - 8, 10);
        ctx.fillStyle = colorResp;
        ctx.font = `400 ${fsR}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(it.oracion, xCont + 4, yLinea - 4);
      }
    }

    ctx.restore();
  });
}

// ---------------------------------------------------------------- Despachador único de Parte 5

export function pintarCuerpoFichaP5(
  ctx: CanvasRenderingContext2D,
  ficha: FichaMonedasBilletes | FichaRelojes | FichaRectaNumerica | FichaOrdenarOracion,
  imagenes: Map<string, HTMLImageElement>,
  region: RegionCuerpoP5,
): void {
  // Recorte estricto al cuerpo útil para garantizar cero tinta en los márgenes en todos los formatos.
  ctx.save();
  ctx.beginPath();
  ctx.rect(region.xIzq - 2, region.yInicio - 2, region.xDer - region.xIzq + 4, region.yFin - region.yInicio + 4);
  ctx.clip();

  if (ficha.tipo === 'monedas-billetes') {
    pintarMonedasBilletes(ctx, ficha, imagenes, region);
  } else if (ficha.tipo === 'relojes') {
    pintarRelojes(ctx, ficha, region);
  } else if (ficha.tipo === 'recta-numerica') {
    pintarRectaNumerica(ctx, ficha, region);
  } else {
    pintarOrdenarOracion(ctx, ficha, imagenes, region);
  }

  ctx.restore();
}
