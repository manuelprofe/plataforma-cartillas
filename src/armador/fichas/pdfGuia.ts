// Renderizado en lienzo y exportación PDF / impresión de la Guía de trabajo por tema (Parte 3).
// 100 % en Didact Gothic peso 400 (sin negrita falsa), sobre la guía de estilo única (`estiloFicha.ts`),
// reutilizando `pintarCuerpoFichaEnRegion` de `pdf.ts` sin duplicar los 25 pintores.
import {
  calcularMarcoDiseno,
  cargarFirmaGris,
  dibujarCaritaVectorial,
  dibujarIconoAccion,
  dibujarMarcoInferiorUnificado,
  dibujarMarcoSuperiorUnificado,
  FUENTE_FICHA,
  iconoAccionDeTipo,
  MEDIDAS_MANO_POR_GRADO,
  mmADiseno,
  normalizarGrado,
  PISOS_PT,
  ptADiseno,
  TIPOGRAFIA_POR_GRADO,
  type GeometriaMarcoDiseno,
  type MarcoFichaOpciones,
} from './estiloFicha';
import { resumirRespuestasBloque } from './guiaTema';
import { DPI, dpiExportacion, geometriaHoja, type CeldaHoja } from './hoja';
import {
  ajustarFuente,
  canvasAJpegBytes,
  dibujarImagenAjustada,
  dibujarPautaTresLineas,
  dibujarPuntosConteo,
  empaquetarPdf,
  envolverTexto,
  pintarCuerpoFichaEnRegion,
  precargarRutasImagenes,
  prepararFuentes,
  recolectarRutasFicha,
} from './pdf';
import type {
  BloquePracticaGuia,
  EncabezadoInstitucional,
  FormatoHoja,
  GuiaTemaGenerada,
  Papel,
} from './tipos';

export function formatoDeGuia(papel: Papel): FormatoHoja {
  return { papel, orientacion: 'vertical', hojasPorPagina: 1 };
}

export function totalPaginasDeGuiaPorNino(guia: GuiaTemaGenerada): number {
  return guia.totalPaginasEstudiante;
}

export function totalPaginasPdfGuia(guia: GuiaTemaGenerada, cantidadNinos: number): number {
  const n = Math.max(1, cantidadNinos);
  return n * guia.totalPaginasEstudiante + (guia.incluirRespuestas ? 1 : 0);
}

function liberarCanvas(canvas: HTMLCanvasElement): void {
  canvas.width = 0;
  canvas.height = 0;
}

async function precargarImagenesGuia(
  guia: GuiaTemaGenerada,
  encabezado?: EncabezadoInstitucional,
): Promise<Map<string, HTMLImageElement>> {
  const rutas = new Set<string>([guia.personajeRuta]);
  if (encabezado?.logoDataUrl) rutas.add(encabezado.logoDataUrl);
  if (guia.ejemplo.conteo?.dibujoRuta) rutas.add(guia.ejemplo.conteo.dibujoRuta);
  if (guia.ejemplo.operacion?.dibujoRuta) rutas.add(guia.ejemplo.operacion.dibujoRuta);
  if (guia.ejemplo.vocabulario) {
    for (const v of guia.ejemplo.vocabulario) if (v.dibujoRuta) rutas.add(v.dibujoRuta);
  }
  recolectarRutasFicha(guia.calentamiento.ficha, rutas);
  if (guia.calentamiento.fichaRespaldoSinDibujo) {
    recolectarRutasFicha(guia.calentamiento.fichaRespaldoSinDibujo, rutas);
  }
  for (const pag of guia.paginasPractica) {
    for (const b of pag) {
      recolectarRutasFicha(b.ficha, rutas);
      if (b.fichaRespaldoSinDibujo) recolectarRutasFicha(b.fichaRespaldoSinDibujo, rutas);
    }
  }
  return precargarRutasImagenes(rutas);
}

/** Si un bloque "relacionar" en imagen-palabra quedó sin dibujo real para pares con la misma palabra, usa el bloque de respaldo. */
function resolverBloqueConImagenes(
  bloque: BloquePracticaGuia,
  imagenes: Map<string, HTMLImageElement>,
): BloquePracticaGuia {
  let resultado = bloque;
  if (
    bloque.ficha.tipo === 'relacionar' &&
    bloque.ficha.modo === 'imagen-palabra' &&
    bloque.fichaRespaldoSinDibujo
  ) {
    const faltaDibujo = bloque.ficha.pares.some((p) => {
      const mismaPalabra = (p.izqTexto ?? '').trim().toLowerCase() === p.derTexto.trim().toLowerCase();
      if (!mismaPalabra) return false;
      return !p.izqDibujoRuta || !imagenes.has(p.izqDibujoRuta);
    });
    if (faltaDibujo) {
      resultado = { ...bloque, ficha: bloque.fichaRespaldoSinDibujo };
    }
  }

  // Si un bloque "completar-palabra" sale sin dibujos cargados en todos sus ítems, la consigna no debe pedir "Mira cada dibujo".
  if (resultado.ficha.tipo === 'completar-palabra') {
    const todosConDibujoCargado =
      resultado.ficha.items.length > 0 &&
      resultado.ficha.items.every((it) => Boolean(it.dibujoRuta && imagenes.has(it.dibujoRuta)));
    if (!todosConDibujoCargado && /mira cada dibujo/i.test(resultado.ficha.consigna)) {
      const sinDibujo = resultado.ficha.consigna
        .replace(/^Mira cada dibujo y\s+/i, '')
        .replace(/^(\w)/, (c) => c.toUpperCase());
      resultado = {
        ...resultado,
        ficha: {
          ...resultado.ficha,
          consigna: sinDibujo,
        },
      };
    }
  }

  return resultado;
}

// ---------------------------------------------------------------- Bloques comunes de la guía

function iniciarLienzoGuia(
  celda: CeldaHoja,
  formato: FormatoHoja,
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; escalaLayout: number } {
  const base = calcularMarcoDiseno(celda, formato);
  const factorDpi = celda.dpi / DPI;
  const canvas = document.createElement('canvas');
  canvas.width = celda.w;
  canvas.height = celda.h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, celda.w, celda.h);
  ctx.scale(base.escalaLayout * factorDpi, base.escalaLayout * factorDpi);
  ctx.translate(base.deltaX, 0);
  return { canvas, ctx, escalaLayout: base.escalaLayout };
}

/** Franja discreta con el apodo del niño en páginas 2..N para que ninguna hoja suelta se confunda. */
function dibujarFranjaApodoContinuacion(
  ctx: CanvasRenderingContext2D,
  marco: GeometriaMarcoDiseno,
  apodoNino: string | undefined,
): number {
  const esc = marco.escalaLayout;
  const alto = mmADiseno(6.6, esc);
  const y = marco.yCuerpoInicio;
  const fs = ptADiseno(9.5, esc, PISOS_PT.datos);

  ctx.save();
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  const etiqueta = 'Nombre:';
  ctx.fillText(etiqueta, marco.xIzq, y + alto * 0.48);
  const wEt = ctx.measureText(etiqueta).width + mmADiseno(2, esc);
  const xLin0 = marco.xIzq + wEt;
  const xLin1 = marco.xIzq + marco.anchoUtil * 0.56;

  ctx.strokeStyle = '#555555';
  ctx.lineWidth = mmADiseno(0.22, esc);
  ctx.setLineDash([mmADiseno(0.7, esc), mmADiseno(0.7, esc)]);
  ctx.beginPath();
  ctx.moveTo(xLin0, y + alto * 0.8);
  ctx.lineTo(xLin1, y + alto * 0.8);
  ctx.stroke();
  ctx.setLineDash([]);

  if (apodoNino?.trim()) {
    ctx.fillStyle = '#111111';
    ajustarFuente(ctx, apodoNino.trim(), 400, FUENTE_FICHA, fs * 1.08, xLin1 - xLin0 - 8, 13);
    ctx.fillText(apodoNino.trim(), xLin0 + mmADiseno(1.2, esc), y + alto * 0.44);
  }
  ctx.restore();

  return y + alto + mmADiseno(2, esc);
}

/** Dibuja la cabecera de un bloque de práctica (título + nivel + consigna con ícono en 0.°/1.°). */
function dibujarCabeceraBloque(
  ctx: CanvasRenderingContext2D,
  bloque: BloquePracticaGuia,
  grado: number,
  xIzq: number,
  xDer: number,
  yTop: number,
  escalaLayout: number,
): number {
  const ancho = xDer - xIzq;
  const nivel = normalizarGrado(grado);
  const tipoEsc = TIPOGRAFIA_POR_GRADO[nivel];

  const fsTit = ptADiseno(Math.max(11, tipoEsc.consigna), escalaLayout, 10);
  const fsTag = ptADiseno(8.5, escalaLayout, 8);
  const fsCons = ptADiseno(Math.max(10, tipoEsc.consigna - 1), escalaLayout, 9.5);
  const hTit = fsTit * 1.32;

  ctx.save();
  // Título de sección y línea de acento
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsTit}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText(bloque.tituloSeccion, xIzq, yTop);

  // Etiqueta discreta de nivel (Fácil / Medio / Reto) a la derecha
  ctx.font = `400 ${fsTag}px ${FUENTE_FICHA}`;
  const padTagX = mmADiseno(2.4, escalaLayout);
  const wTag = ctx.measureText(bloque.etiquetaNivel).width + padTagX * 2;
  const hTag = mmADiseno(5.4, escalaLayout);
  const xTag = xDer - wTag;
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = mmADiseno(0.28, escalaLayout);
  ctx.strokeRect(xTag, yTop + 1, wTag, hTag);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(bloque.etiquetaNivel, xTag + wTag / 2, yTop + 1 + hTag / 2 + 0.5);

  let y = yTop + hTit + mmADiseno(0.8, escalaLayout);

  // Consigna del bloque con ícono vectorial en Transición y 1.°
  const mostrarIcono = nivel <= 1;
  const ladoIco = mostrarIcono ? mmADiseno(5.5, escalaLayout) : 0;
  const gapIco = mostrarIcono ? mmADiseno(2, escalaLayout) : 0;
  ctx.font = `400 ${fsCons}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const lineasCons = envolverTexto(ctx, bloque.ficha.consigna || '', ancho - ladoIco - gapIco).slice(0, 2);
  const pasoCons = fsCons * 1.24;
  const altoCons = Math.max(ladoIco, lineasCons.length * pasoCons);

  if (mostrarIcono) {
    dibujarIconoAccion(ctx, iconoAccionDeTipo(bloque.ficha.tipo), xIzq, y + (altoCons - ladoIco) / 2, ladoIco);
  }
  ctx.fillStyle = '#222222';
  lineasCons.forEach((lin, idx) => {
    ctx.fillText(lin, xIzq + ladoIco + gapIco, y + idx * pasoCons);
  });

  y += altoCons + mmADiseno(1.6, escalaLayout);
  ctx.strokeStyle = '#cccccc';
  ctx.lineWidth = mmADiseno(0.22, escalaLayout);
  ctx.beginPath();
  ctx.moveTo(xIzq, y);
  ctx.lineTo(xDer, y);
  ctx.stroke();
  ctx.restore();

  return y + mmADiseno(2, escalaLayout);
}

/** Recuadro «Lo que vas a aprender» en la Página 1 (con personaje si el encabezado llevó logo del colegio). */
function dibujarCajaMetas(
  ctx: CanvasRenderingContext2D,
  guia: GuiaTemaGenerada,
  imagenes: Map<string, HTMLImageElement>,
  tieneLogoColegio: boolean,
  xIzq: number,
  xDer: number,
  yTop: number,
  escalaLayout: number,
): number {
  if (guia.metas.length === 0) return yTop;
  const ancho = xDer - xIzq;
  const padX = mmADiseno(3.6, escalaLayout);
  const padY = mmADiseno(2.6, escalaLayout);
  const nivel = normalizarGrado(guia.grado, guia.gradoNombre);
  const fsTit = ptADiseno(nivel <= 1 ? 12 : 11, escalaLayout, 10);
  const fsMeta = ptADiseno(nivel <= 1 ? 11.2 : 10.2, escalaLayout, 9.5);
  const pasoMeta = fsMeta * 1.28;

  const imgPers = tieneLogoColegio ? imagenes.get(guia.personajeRuta) ?? null : null;
  const wPers = imgPers ? mmADiseno(17, escalaLayout) : 0;
  const gapPers = imgPers ? mmADiseno(3, escalaLayout) : 0;
  const anchoTexto = ancho - padX * 2 - wPers - gapPers - mmADiseno(4, escalaLayout);

  ctx.save();
  ctx.font = `400 ${fsMeta}px ${FUENTE_FICHA}`;
  const bloquesLineas = guia.metas.slice(0, 3).map((m) => envolverTexto(ctx, m, anchoTexto).slice(0, 2));
  const totalLineas = bloquesLineas.reduce((acc, l) => acc + l.length, 0);
  const altoTexto = fsTit * 1.35 + totalLineas * pasoMeta + Math.max(0, bloquesLineas.length - 1) * mmADiseno(0.8, escalaLayout);
  const altoCaja = Math.max(imgPers ? wPers + padY * 2 : 0, altoTexto + padY * 2);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(xIzq, yTop, ancho, altoCaja);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = mmADiseno(0.35, escalaLayout);
  ctx.strokeRect(xIzq, yTop, ancho, altoCaja);

  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsTit}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText('Lo que vas a aprender', xIzq + padX, yTop + padY);

  let cy = yTop + padY + fsTit * 1.35;
  ctx.font = `400 ${fsMeta}px ${FUENTE_FICHA}`;
  const xViñeta = xIzq + padX + mmADiseno(1.2, escalaLayout);
  const xTxt = xIzq + padX + mmADiseno(4.2, escalaLayout);
  const rViñeta = mmADiseno(0.85, escalaLayout);

  for (const lineas of bloquesLineas) {
    ctx.beginPath();
    ctx.arc(xViñeta, cy + fsMeta * 0.56, rViñeta, 0, Math.PI * 2);
    ctx.fill();
    for (const lin of lineas) {
      ctx.fillText(lin, xTxt, cy);
      cy += pasoMeta;
    }
    cy += mmADiseno(0.8, escalaLayout);
  }

  if (imgPers) {
    dibujarImagenAjustada(
      ctx,
      imgPers,
      xDer - padX - wPers,
      yTop + (altoCaja - wPers) / 2,
      wPers,
      wPers,
      guia.ahorrarTinta,
    );
  }
  ctx.restore();

  return yTop + altoCaja + mmADiseno(3, escalaLayout);
}

/** Recuadro «Aprende con un ejemplo» (explicación breve + ejemplo visual resuelto) en Página 1. */
function dibujarCajaEjemplo(
  ctx: CanvasRenderingContext2D,
  guia: GuiaTemaGenerada,
  imagenes: Map<string, HTMLImageElement>,
  xIzq: number,
  xDer: number,
  yTop: number,
  altoMax: number,
  escalaLayout: number,
): number {
  const ancho = xDer - xIzq;
  const padX = mmADiseno(3.6, escalaLayout);
  const padY = mmADiseno(2.6, escalaLayout);
  const nivel = normalizarGrado(guia.grado, guia.gradoNombre);
  const fsTit = ptADiseno(nivel <= 1 ? 12 : 11, escalaLayout, 10);
  const fsExp = ptADiseno(nivel <= 1 ? 11 : 10, escalaLayout, 9.5);
  const fsTag = ptADiseno(8.5, escalaLayout, 8);
  const pasoExp = fsExp * 1.26;

  ctx.save();
  ctx.font = `400 ${fsExp}px ${FUENTE_FICHA}`;
  const lineasExp = envolverTexto(ctx, guia.ejemplo.textoExplicacion, ancho - padX * 2).slice(0, 2);
  const hCab = fsTit * 1.32;
  const hExp = lineasExp.length * pasoExp + mmADiseno(2, escalaLayout);
  const hVisual = Math.min(mmADiseno(26, escalaLayout), Math.max(mmADiseno(16, escalaLayout), altoMax - hCab - hExp - padY * 2));
  const altoCaja = padY * 2 + hCab + hExp + hVisual;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(xIzq, yTop, ancho, altoCaja);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = mmADiseno(0.32, escalaLayout);
  ctx.strokeRect(xIzq, yTop, ancho, altoCaja);

  // Encabezado del bloque
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsTit}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText('Aprende con un ejemplo', xIzq + padX, yTop + padY);

  // Etiqueta derecha "Ejemplo resuelto"
  ctx.font = `400 ${fsTag}px ${FUENTE_FICHA}`;
  const tagTxt = 'Ejemplo resuelto';
  const wTag = ctx.measureText(tagTxt).width + mmADiseno(4, escalaLayout);
  const hTag = mmADiseno(5.4, escalaLayout);
  ctx.strokeStyle = '#555555';
  ctx.lineWidth = mmADiseno(0.24, escalaLayout);
  ctx.strokeRect(xDer - padX - wTag, yTop + padY, wTag, hTag);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tagTxt, xDer - padX - wTag / 2, yTop + padY + hTag / 2 + 0.5);

  // Explicación corta
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#222222';
  ctx.font = `400 ${fsExp}px ${FUENTE_FICHA}`;
  let cy = yTop + padY + hCab;
  for (const lin of lineasExp) {
    ctx.fillText(lin, xIzq + padX, cy);
    cy += pasoExp;
  }
  cy += mmADiseno(1.6, escalaLayout);

  // Área visual resuelta (con borde punteado sutil)
  const vx = xIzq + padX;
  const vw = ancho - padX * 2;
  const vh = hVisual;
  ctx.strokeStyle = '#888888';
  ctx.lineWidth = mmADiseno(0.24, escalaLayout);
  ctx.setLineDash([mmADiseno(1.4, escalaLayout), mmADiseno(1.2, escalaLayout)]);
  ctx.strokeRect(vx, cy, vw, vh);
  ctx.setLineDash([]);

  const ej = guia.ejemplo;
  const vMidY = cy + vh / 2;

  if (ej.modo === 'conteo' && ej.conteo) {
    const { cantidad, dibujoRuta, etiqueta } = ej.conteo;
    const img = dibujoRuta ? imagenes.get(dibujoRuta) : undefined;
    const ladoObj = Math.min(vh - mmADiseno(4, escalaLayout), mmADiseno(14, escalaLayout));
    const gapObj = mmADiseno(2.5, escalaLayout);
    const ox = vx + mmADiseno(4, escalaLayout);
    for (let k = 0; k < cantidad; k++) {
      const ix = ox + k * (ladoObj + gapObj);
      const iy = vMidY - ladoObj / 2;
      if (img) {
        dibujarImagenAjustada(ctx, img, ix, iy, ladoObj, ladoObj, true);
      } else {
        dibujarPuntosConteo(ctx, ix, iy, ladoObj, ladoObj, 1);
      }
    }
    const xTxt = ox + cantidad * (ladoObj + gapObj) + mmADiseno(5, escalaLayout);
    const wResto = Math.max(80, vx + vw - xTxt - mmADiseno(4, escalaLayout));
    ctx.fillStyle = '#111111';
    ajustarFuente(ctx, etiqueta, 400, FUENTE_FICHA, ptADiseno(13, escalaLayout, 11), wResto, 15);
    ctx.textBaseline = 'middle';
    ctx.fillText(etiqueta, xTxt, vMidY + 1);
  } else if (ej.modo === 'operacion' && ej.operacion) {
    const { a, b, signo, resultado, dibujoRuta } = ej.operacion;
    const img = dibujoRuta ? imagenes.get(dibujoRuta) : undefined;
    let curX = vx + mmADiseno(5, escalaLayout);
    if (a + b <= 10 && signo === '+') {
      const lado = Math.min(vh - mmADiseno(5, escalaLayout), mmADiseno(10, escalaLayout));
      for (let i = 0; i < a; i++) {
        if (img) dibujarImagenAjustada(ctx, img, curX, vMidY - lado / 2, lado, lado, true);
        else dibujarPuntosConteo(ctx, curX, vMidY - lado / 2, lado, lado, 1);
        curX += lado + mmADiseno(1.2, escalaLayout);
      }
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${ptADiseno(14, escalaLayout, 11)}px ${FUENTE_FICHA}`;
      ctx.textBaseline = 'middle';
      ctx.fillText('+', curX + mmADiseno(1.5, escalaLayout), vMidY);
      curX += mmADiseno(7, escalaLayout);
      for (let i = 0; i < b; i++) {
        if (img) dibujarImagenAjustada(ctx, img, curX, vMidY - lado / 2, lado, lado, true);
        else dibujarPuntosConteo(ctx, curX, vMidY - lado / 2, lado, lado, 1);
        curX += lado + mmADiseno(1.2, escalaLayout);
      }
      curX += mmADiseno(5, escalaLayout);
    }
    const eq = `${a} ${signo} ${b} =`;
    const fsEq = ptADiseno(15, escalaLayout, 12);
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsEq}px ${FUENTE_FICHA}`;
    ctx.textBaseline = 'middle';
    ctx.fillText(eq, curX, vMidY + 1);
    curX += ctx.measureText(eq).width + mmADiseno(3, escalaLayout);
    const wBox = mmADiseno(13, escalaLayout);
    const hBox = Math.min(vh - mmADiseno(4, escalaLayout), mmADiseno(12, escalaLayout));
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.4, escalaLayout);
    ctx.strokeRect(curX, vMidY - hBox / 2, wBox, hBox);
    ctx.textAlign = 'center';
    ctx.fillText(String(resultado), curX + wBox / 2, vMidY + 1);
  } else if (ej.modo === 'vocabulario' && ej.vocabulario && ej.vocabulario.length > 0) {
    const n = ej.vocabulario.length;
    const gap = mmADiseno(3, escalaLayout);
    const wCard = (vw - mmADiseno(6, escalaLayout) - gap * (n - 1)) / n;
    const hCard = vh - mmADiseno(4, escalaLayout);
    ej.vocabulario.forEach((v, idx) => {
      const cx = vx + mmADiseno(3, escalaLayout) + idx * (wCard + gap);
      const cyC = cy + mmADiseno(2, escalaLayout);
      ctx.strokeStyle = '#666666';
      ctx.lineWidth = mmADiseno(0.24, escalaLayout);
      ctx.strokeRect(cx, cyC, wCard, hCard);
      const img = v.dibujoRuta ? imagenes.get(v.dibujoRuta) : undefined;
      const ladoI = img ? Math.min(hCard - mmADiseno(2.5, escalaLayout), wCard * 0.34) : 0;
      if (img) {
        dibujarImagenAjustada(ctx, img, cx + mmADiseno(2, escalaLayout), cyC + (hCard - ladoI) / 2, ladoI, ladoI, true);
      }
      const xTxt = cx + (img ? ladoI + mmADiseno(3.5, escalaLayout) : mmADiseno(3, escalaLayout));
      const wTxt = Math.max(40, cx + wCard - xTxt - mmADiseno(2, escalaLayout));
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ajustarFuente(ctx, v.en, 400, FUENTE_FICHA, ptADiseno(12, escalaLayout, 10), wTxt, 13);
      ctx.fillText(v.en, xTxt, v.es ? cyC + hCard * 0.36 : cyC + hCard * 0.5);
      if (v.es) {
        ctx.fillStyle = '#444444';
        ajustarFuente(ctx, v.es, 400, FUENTE_FICHA, ptADiseno(9.5, escalaLayout, 8.5), wTxt, 12);
        ctx.fillText(v.es, xTxt, cyC + hCard * 0.68);
      }
    });
  } else if (ej.modo === 'silabas' && ej.silabas && ej.silabas.length > 0) {
    const n = ej.silabas.length;
    const wCol = (vw - mmADiseno(8, escalaLayout)) / n;
    ej.silabas.forEach((s, idx) => {
      const ox = vx + mmADiseno(4, escalaLayout) + idx * wCol;
      const txt = `${s.palabra}  →  ${s.partes.join(' - ')} (${s.partes.length})`;
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ajustarFuente(ctx, txt, 400, FUENTE_FICHA, ptADiseno(12.5, escalaLayout, 10), wCol - mmADiseno(4, escalaLayout), 14);
      ctx.fillText(txt, ox, vMidY + 1);
    });
  } else {
    const frase = ej.frases?.[0] || 'Observa bien el modelo antes de comenzar.';
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ajustarFuente(ctx, frase, 400, FUENTE_FICHA, ptADiseno(11.5, escalaLayout, 9.5), vw - mmADiseno(8, escalaLayout), 13);
    ctx.fillText(frase, vx + mmADiseno(4, escalaLayout), vMidY + 1);
  }

  ctx.restore();
  return yTop + altoCaja + mmADiseno(3.5, escalaLayout);
}

/** Sección «Reto final» en la última página del estudiante. */
function dibujarBloqueRetoFinal(
  ctx: CanvasRenderingContext2D,
  guia: GuiaTemaGenerada,
  xIzq: number,
  xDer: number,
  yTop: number,
  altoDisponible: number,
  escalaLayout: number,
): number {
  const ancho = xDer - xIzq;
  const nivel = normalizarGrado(guia.grado, guia.gradoNombre);
  const tipoEsc = TIPOGRAFIA_POR_GRADO[nivel];
  const medidas = MEDIDAS_MANO_POR_GRADO[nivel];

  const fsTit = ptADiseno(Math.max(11.5, tipoEsc.consigna), escalaLayout, 10);
  const fsCons = ptADiseno(Math.max(10.5, tipoEsc.consigna - 0.8), escalaLayout, 9.5);

  ctx.save();
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsTit}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText('Reto final', xIzq, yTop);

  let cy = yTop + fsTit * 1.32;
  ctx.font = `400 ${fsCons}px ${FUENTE_FICHA}`;
  const lineas = envolverTexto(ctx, guia.reto.consigna, ancho).slice(0, 2);
  const paso = fsCons * 1.26;
  for (const lin of lineas) {
    ctx.fillText(lin, xIzq, cy);
    cy += paso;
  }
  cy += mmADiseno(2, escalaLayout);

  const altoRestante = Math.max(mmADiseno(18, escalaLayout), yTop + altoDisponible - cy);
  if (guia.reto.modo === 'dibujar') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(xIzq, cy, ancho, altoRestante);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.35, escalaLayout);
    ctx.strokeRect(xIzq, cy, ancho, altoRestante);
  } else {
    const hRenglon = Math.max(mmADiseno(medidas.renglonMm, escalaLayout), mmADiseno(9, escalaLayout));
    const nRenglones = Math.max(2, Math.min(4, Math.floor(altoRestante / (hRenglon + mmADiseno(2, escalaLayout)))));
    const pasoR = altoRestante / nRenglones;
    for (let i = 0; i < nRenglones; i++) {
      dibujarPautaTresLineas(ctx, xIzq, xDer, cy + i * pasoR, Math.min(hRenglon, pasoR * 0.82));
    }
  }
  ctx.restore();
  return yTop + altoDisponible;
}

/** Tabla «¿Cómo me fue?» con las 3 preguntas reales del tema y 3 caritas vectoriales por fila. */
function dibujarTablaCaritasGuia(
  ctx: CanvasRenderingContext2D,
  guia: GuiaTemaGenerada,
  xIzq: number,
  xDer: number,
  yTop: number,
  altoDisponible: number,
  escalaLayout: number,
): number {
  const preguntas = guia.preguntasCaritas.slice(0, 3);
  if (preguntas.length === 0) return yTop;

  const ancho = xDer - xIzq;
  const nivel = normalizarGrado(guia.grado, guia.gradoNombre);
  const fsTit = ptADiseno(nivel <= 1 ? 11.5 : 10.5, escalaLayout, 9.5);
  const fsCab = ptADiseno(8.5, escalaLayout, 8);
  const fsPreg = ptADiseno(nivel <= 1 ? 10.5 : 9.8, escalaLayout, 9);

  ctx.save();
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsTit}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText('¿Cómo me fue? (Colorea una carita en cada fila)', xIzq, yTop);

  const yTabla = yTop + fsTit * 1.35;
  const hTabla = Math.max(mmADiseno(26, escalaLayout), altoDisponible - fsTit * 1.35);
  const hCab = mmADiseno(6.5, escalaLayout);
  const hFila = (hTabla - hCab) / preguntas.length;

  const wCaritasTotal = ancho * 0.42;
  const wPreg = ancho - wCaritasTotal;
  const wCol = wCaritasTotal / 3;

  // Borde exterior de tabla
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = mmADiseno(0.32, escalaLayout);
  ctx.strokeRect(xIzq, yTabla, ancho, hTabla);

  // Encabezados de columnas
  const cols: { estado: 'bien' | 'casi' | 'ayuda'; etiqueta: string }[] = [
    { estado: 'bien', etiqueta: 'Lo logré' },
    { estado: 'casi', etiqueta: 'Casi' },
    { estado: 'ayuda', etiqueta: 'Necesito ayuda' },
  ];
  ctx.font = `400 ${fsCab}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText('Mi trabajo', xIzq + mmADiseno(3, escalaLayout), yTabla + hCab / 2 + 0.5);

  cols.forEach((col, i) => {
    const cx = xIzq + wPreg + i * wCol;
    ctx.strokeStyle = '#777777';
    ctx.lineWidth = mmADiseno(0.2, escalaLayout);
    ctx.beginPath();
    ctx.moveTo(cx, yTabla);
    ctx.lineTo(cx, yTabla + hTabla);
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ajustarFuente(ctx, col.etiqueta, 400, FUENTE_FICHA, fsCab, wCol - 6, 11);
    ctx.fillText(col.etiqueta, cx + wCol / 2, yTabla + hCab / 2 + 0.5);
  });

  // Línea bajo cabecera
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = mmADiseno(0.28, escalaLayout);
  ctx.beginPath();
  ctx.moveTo(xIzq, yTabla + hCab);
  ctx.lineTo(xDer, yTabla + hCab);
  ctx.stroke();

  // Filas con preguntas y caritas vectoriales
  const radio = Math.min(mmADiseno(3.4, escalaLayout), hFila * 0.34);
  preguntas.forEach((preg, idx) => {
    const fy = yTabla + hCab + idx * hFila;
    if (idx > 0) {
      ctx.strokeStyle = '#aaaaaa';
      ctx.lineWidth = mmADiseno(0.2, escalaLayout);
      ctx.beginPath();
      ctx.moveTo(xIzq, fy);
      ctx.lineTo(xDer, fy);
      ctx.stroke();
    }
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsPreg}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const lineasP = envolverTexto(ctx, preg, wPreg - mmADiseno(6, escalaLayout)).slice(0, 2);
    const pasoP = fsPreg * 1.18;
    const y0 = fy + hFila / 2 - ((lineasP.length - 1) * pasoP) / 2;
    lineasP.forEach((l, li) => {
      ctx.fillText(l, xIzq + mmADiseno(3, escalaLayout), y0 + li * pasoP);
    });

    cols.forEach((col, ci) => {
      const cx = xIzq + wPreg + ci * wCol + wCol / 2;
      dibujarCaritaVectorial(ctx, col.estado, cx, fy + hFila / 2, radio);
    });
  });

  ctx.restore();
  return yTop + altoDisponible;
}

/** Recuadro recortable «Nota para la casa» al pie de la última página del estudiante. */
function dibujarNotaParaLaCasa(
  ctx: CanvasRenderingContext2D,
  guia: GuiaTemaGenerada,
  xIzq: number,
  xDer: number,
  yTop: number,
  altoDisponible: number,
  escalaLayout: number,
): number {
  const ancho = xDer - xIzq;
  const ladoTijera = mmADiseno(5.2, escalaLayout);
  const yCorte = yTop + ladoTijera / 2;

  ctx.save();
  // Línea punteada de recorte con tijera vectorial
  dibujarIconoAccion(ctx, 'tijera', xIzq, yTop, ladoTijera);
  ctx.strokeStyle = '#444444';
  ctx.lineWidth = mmADiseno(0.26, escalaLayout);
  ctx.setLineDash([mmADiseno(2, escalaLayout), mmADiseno(1.6, escalaLayout)]);
  ctx.beginPath();
  ctx.moveTo(xIzq + ladoTijera + mmADiseno(2, escalaLayout), yCorte);
  ctx.lineTo(xDer, yCorte);
  ctx.stroke();
  ctx.setLineDash([]);

  const yCaja = yTop + ladoTijera + mmADiseno(1.5, escalaLayout);
  const hCaja = Math.max(mmADiseno(22, escalaLayout), yTop + altoDisponible - yCaja);
  const padX = mmADiseno(3.5, escalaLayout);
  const padY = mmADiseno(2.4, escalaLayout);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(xIzq, yCaja, ancho, hCaja);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = mmADiseno(0.32, escalaLayout);
  ctx.strokeRect(xIzq, yCaja, ancho, hCaja);

  const fsTit = ptADiseno(10.5, escalaLayout, 9.5);
  const fsTxt = ptADiseno(9.2, escalaLayout, 8.5);
  const pasoTxt = fsTxt * 1.24;

  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fsTit}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText('Nota para la casa', xIzq + padX, yCaja + padY);

  let cy = yCaja + padY + fsTit * 1.3;
  const parrafoCompleto = [guia.notaCasa.resumen, guia.notaCasa.invitacion].filter(Boolean).join(' ');
  ctx.fillStyle = '#222222';
  ctx.font = `400 ${fsTxt}px ${FUENTE_FICHA}`;
  const hayRepaso = guia.notaCasa.palabrasRepaso.length > 0 && hCaja >= mmADiseno(28, escalaLayout);
  const altoParaTexto = yCaja + hCaja - padY - cy - (hayRepaso ? mmADiseno(6.5, escalaLayout) : 0);
  const maxLineas = Math.max(2, Math.floor(altoParaTexto / pasoTxt));
  const lineas = envolverTexto(ctx, parrafoCompleto, ancho - padX * 2).slice(0, maxLineas);
  for (const lin of lineas) {
    ctx.fillText(lin, xIzq + padX, cy);
    cy += pasoTxt;
  }

  if (hayRepaso) {
    const palabrasTxt = guia.notaCasa.palabrasRepaso
      .slice(0, 3)
      .map((p) => (p.es && p.es.toLowerCase() !== p.en.toLowerCase() ? `${p.en} (${p.es})` : p.en))
      .join('   ·   ');
    if (palabrasTxt) {
      const yRep = yCaja + hCaja - padY - fsTxt * 1.15;
      ctx.fillStyle = '#111111';
      ajustarFuente(ctx, `Palabras para repasar: ${palabrasTxt}`, 400, FUENTE_FICHA, fsTxt, ancho - padX * 2, 11);
      ctx.fillText(`Palabras para repasar: ${palabrasTxt}`, xIzq + padX, yRep);
    }
  }

  ctx.restore();
  return yTop + altoDisponible;
}

// ---------------------------------------------------------------- Pintores de cada página

function pintarPagina1Portada(
  guia: GuiaTemaGenerada,
  imagenes: Map<string, HTMLImageElement>,
  apodoNino: string | undefined,
  encabezado: EncabezadoInstitucional | undefined,
  celda: CeldaHoja,
  formato: FormatoHoja,
  firmaImg: HTMLImageElement | null,
): HTMLCanvasElement {
  const { canvas, ctx, escalaLayout } = iniciarLienzoGuia(celda, formato);
  const tieneLogo = Boolean(encabezado?.logoDataUrl && imagenes.get(encabezado.logoDataUrl));
  const imgCab = tieneLogo
    ? imagenes.get(encabezado!.logoDataUrl!) ?? null
    : imagenes.get(guia.personajeRuta) ?? null;

  const opMarco: MarcoFichaOpciones = {
    formato,
    celda,
    grado: guia.grado,
    gradoNombre: guia.gradoNombre,
    materia: guia.materia,
    titulo: guia.tituloTema,
    tituloTema: guia.tituloTema,
    apodoNino,
    encabezado,
    imagenCabecera: imgCab,
    ahorrarTinta: guia.ahorrarTinta,
    sello: `GUÍA · PÁG. 1 DE ${guia.totalPaginasEstudiante}`,
    mostrarDatos: true,
    conAutoevaluacion: false,
    etiquetaPagina: `Página 1 de ${guia.totalPaginasEstudiante}`,
    firmaImg,
  };

  const marco = dibujarMarcoSuperiorUnificado(ctx, opMarco);
  let y = marco.yCuerpoInicio;

  // 1) Lo que vas a aprender (metas editables)
  y = dibujarCajaMetas(ctx, guia, imagenes, tieneLogo, marco.xIzq, marco.xDer, y, escalaLayout);

  // 2) Aprende con un ejemplo (explicación + ejemplo resuelto)
  const altoRestanteTrasMetas = Math.max(120, marco.yCuerpoFin - y);
  const altoMaxEjemplo = Math.min(mmADiseno(48, escalaLayout), altoRestanteTrasMetas * 0.42);
  y = dibujarCajaEjemplo(ctx, guia, imagenes, marco.xIzq, marco.xDer, y, altoMaxEjemplo, escalaLayout);

  // 3) Primer ejercicio de calentamiento (ocupa exactamente el espacio restante)
  const calentamiento = resolverBloqueConImagenes(guia.calentamiento, imagenes);
  const yCuerpoCal = dibujarCabeceraBloque(
    ctx,
    calentamiento,
    guia.grado,
    marco.xIzq,
    marco.xDer,
    y,
    escalaLayout,
  );
  if (marco.yCuerpoFin - yCuerpoCal >= 45) {
    pintarCuerpoFichaEnRegion(
      ctx,
      calentamiento.ficha,
      imagenes,
      {
        xIzq: marco.xIzq,
        xDer: marco.xDer,
        yInicio: yCuerpoCal,
        yFin: marco.yCuerpoFin,
        escalaLayout,
        esDosVertical: false,
      },
      apodoNino,
    );
  }

  dibujarMarcoInferiorUnificado(ctx, marco, opMarco);
  return canvas;
}

function pintarPaginaPractica(
  guia: GuiaTemaGenerada,
  bloques: BloquePracticaGuia[],
  numPagina: number,
  imagenes: Map<string, HTMLImageElement>,
  apodoNino: string | undefined,
  encabezado: EncabezadoInstitucional | undefined,
  celda: CeldaHoja,
  formato: FormatoHoja,
  firmaImg: HTMLImageElement | null,
): HTMLCanvasElement {
  const { canvas, ctx, escalaLayout } = iniciarLienzoGuia(celda, formato);
  const imgCab = encabezado?.logoDataUrl
    ? imagenes.get(encabezado.logoDataUrl) ?? null
    : imagenes.get(guia.personajeRuta) ?? null;

  const opMarco: MarcoFichaOpciones = {
    formato,
    celda,
    grado: guia.grado,
    gradoNombre: guia.gradoNombre,
    materia: guia.materia,
    titulo: guia.tituloTema,
    tituloTema: guia.tituloTema,
    encabezado,
    imagenCabecera: imgCab,
    ahorrarTinta: guia.ahorrarTinta,
    sello: `PÁG. ${numPagina} DE ${guia.totalPaginasEstudiante}`,
    mostrarDatos: false,
    conAutoevaluacion: false,
    etiquetaPagina: `Página ${numPagina} de ${guia.totalPaginasEstudiante}`,
    firmaImg,
  };

  const marco = dibujarMarcoSuperiorUnificado(ctx, opMarco);
  const yInicio = dibujarFranjaApodoContinuacion(ctx, marco, apodoNino);
  const altoTotal = Math.max(80, marco.yCuerpoFin - yInicio);

  const bloquesEfectivos = bloques.map((b) => resolverBloqueConImagenes(b, imagenes));

  if (bloquesEfectivos.length <= 1) {
    const b = bloquesEfectivos[0];
    if (b) {
      const yBody = dibujarCabeceraBloque(ctx, b, guia.grado, marco.xIzq, marco.xDer, yInicio, escalaLayout);
      pintarCuerpoFichaEnRegion(
        ctx,
        b.ficha,
        imagenes,
        {
          xIzq: marco.xIzq,
          xDer: marco.xDer,
          yInicio: yBody,
          yFin: marco.yCuerpoFin,
          escalaLayout,
          esDosVertical: false,
        },
        apodoNino,
      );
    }
  } else {
    const gapMitad = mmADiseno(6, escalaLayout);
    const altoMitad = (altoTotal - gapMitad) / 2;

    // Bloque superior
    const yBody1 = dibujarCabeceraBloque(ctx, bloquesEfectivos[0], guia.grado, marco.xIzq, marco.xDer, yInicio, escalaLayout);
    const yFin1 = yInicio + altoMitad;
    pintarCuerpoFichaEnRegion(
      ctx,
      bloquesEfectivos[0].ficha,
      imagenes,
      {
        xIzq: marco.xIzq,
        xDer: marco.xDer,
        yInicio: yBody1,
        yFin: yFin1,
        escalaLayout,
        esDosVertical: false,
      },
      apodoNino,
    );

    // Separador sutil entre ambos bloques
    const ySep = yFin1 + gapMitad / 2;
    ctx.save();
    ctx.strokeStyle = '#999999';
    ctx.lineWidth = mmADiseno(0.22, escalaLayout);
    ctx.setLineDash([mmADiseno(1.6, escalaLayout), mmADiseno(1.6, escalaLayout)]);
    ctx.beginPath();
    ctx.moveTo(marco.xIzq, ySep);
    ctx.lineTo(marco.xDer, ySep);
    ctx.stroke();
    ctx.restore();

    // Bloque inferior
    const yTop2 = yFin1 + gapMitad;
    const yBody2 = dibujarCabeceraBloque(ctx, bloquesEfectivos[1], guia.grado, marco.xIzq, marco.xDer, yTop2, escalaLayout);
    pintarCuerpoFichaEnRegion(
      ctx,
      bloquesEfectivos[1].ficha,
      imagenes,
      {
        xIzq: marco.xIzq,
        xDer: marco.xDer,
        yInicio: yBody2,
        yFin: marco.yCuerpoFin,
        escalaLayout,
        esDosVertical: false,
      },
      apodoNino,
    );
  }

  dibujarMarcoInferiorUnificado(ctx, marco, opMarco);
  return canvas;
}

function pintarPaginaCierre(
  guia: GuiaTemaGenerada,
  bloqueSuperiorCompacto: BloquePracticaGuia | null,
  numPagina: number,
  imagenes: Map<string, HTMLImageElement>,
  apodoNino: string | undefined,
  encabezado: EncabezadoInstitucional | undefined,
  celda: CeldaHoja,
  formato: FormatoHoja,
  firmaImg: HTMLImageElement | null,
): HTMLCanvasElement {
  const { canvas, ctx, escalaLayout } = iniciarLienzoGuia(celda, formato);
  const imgCab = encabezado?.logoDataUrl
    ? imagenes.get(encabezado.logoDataUrl) ?? null
    : imagenes.get(guia.personajeRuta) ?? null;

  const opMarco: MarcoFichaOpciones = {
    formato,
    celda,
    grado: guia.grado,
    gradoNombre: guia.gradoNombre,
    materia: guia.materia,
    titulo: guia.tituloTema,
    tituloTema: guia.tituloTema,
    encabezado,
    imagenCabecera: imgCab,
    ahorrarTinta: guia.ahorrarTinta,
    sello: `PÁG. ${numPagina} DE ${guia.totalPaginasEstudiante}`,
    mostrarDatos: false,
    conAutoevaluacion: false,
    etiquetaPagina: `Página ${numPagina} de ${guia.totalPaginasEstudiante}`,
    firmaImg,
  };

  const marco = dibujarMarcoSuperiorUnificado(ctx, opMarco);
  let y = dibujarFranjaApodoContinuacion(ctx, marco, apodoNino);
  const gap = mmADiseno(4, escalaLayout);

  if (bloqueSuperiorCompacto) {
    // Versión compacta (Página 2 de 2): práctica arriba (~43 %) y cierre abajo (~57 %)
    const bloqueEf = resolverBloqueConImagenes(bloqueSuperiorCompacto, imagenes);
    const altoDisp = marco.yCuerpoFin - y;
    const altoPractica = altoDisp * 0.43;
    const yBody = dibujarCabeceraBloque(ctx, bloqueEf, guia.grado, marco.xIzq, marco.xDer, y, escalaLayout);
    pintarCuerpoFichaEnRegion(
      ctx,
      bloqueEf.ficha,
      imagenes,
      {
        xIzq: marco.xIzq,
        xDer: marco.xDer,
        yInicio: yBody,
        yFin: y + altoPractica,
        escalaLayout,
        esDosVertical: false,
      },
      apodoNino,
    );
    y = y + altoPractica + gap;
  }

  // Reparte exactamente el espacio restante entre Reto final, ¿Cómo me fue? y Nota para la casa
  const altoResto = Math.max(120, marco.yCuerpoFin - y);
  const conCaritas = guia.incluirAutoevaluacion && guia.preguntasCaritas.length > 0;
  const conCasa = guia.incluirNotaCasa;
  const numGaps = (conCaritas ? 1 : 0) + (conCasa ? 1 : 0);
  const util = Math.max(80, altoResto - numGaps * gap);

  const pesoReto = bloqueSuperiorCompacto ? 0.34 : 0.42;
  const pesoCaritas = conCaritas ? (bloqueSuperiorCompacto ? 0.34 : 0.3) : 0;
  const pesoCasa = conCasa ? (bloqueSuperiorCompacto ? 0.32 : 0.28) : 0;
  const sumaPesos = pesoReto + pesoCaritas + pesoCasa;

  const hReto = (util * pesoReto) / sumaPesos;
  const hCaritas = (util * pesoCaritas) / sumaPesos;
  const hCasa = (util * pesoCasa) / sumaPesos;

  y = dibujarBloqueRetoFinal(ctx, guia, marco.xIzq, marco.xDer, y, hReto, escalaLayout);

  if (conCaritas) {
    y += gap;
    y = dibujarTablaCaritasGuia(ctx, guia, marco.xIzq, marco.xDer, y, hCaritas, escalaLayout);
  }
  if (conCasa) {
    y += gap;
    dibujarNotaParaLaCasa(ctx, guia, marco.xIzq, marco.xDer, y, hCasa, escalaLayout);
  }

  dibujarMarcoInferiorUnificado(ctx, marco, opMarco);
  return canvas;
}

/** Hoja de respuestas para el docente (se incluye una sola vez al final del PDF — R4). */
function pintarPaginaRespuestasGuia(
  guia: GuiaTemaGenerada,
  imagenes: Map<string, HTMLImageElement>,
  encabezado: EncabezadoInstitucional | undefined,
  celda: CeldaHoja,
  formato: FormatoHoja,
  firmaImg: HTMLImageElement | null,
): HTMLCanvasElement {
  const { canvas, ctx, escalaLayout } = iniciarLienzoGuia(celda, formato);
  const imgCab = encabezado?.logoDataUrl
    ? imagenes.get(encabezado.logoDataUrl) ?? null
    : imagenes.get(guia.personajeRuta) ?? null;

  const opMarco: MarcoFichaOpciones = {
    formato,
    celda,
    grado: guia.grado,
    gradoNombre: guia.gradoNombre,
    materia: guia.materia,
    titulo: `Respuestas · ${guia.tituloTema}`,
    tituloTema: guia.tituloTema,
    encabezado,
    imagenCabecera: imgCab,
    ahorrarTinta: true,
    sello: 'HOJA DE RESPUESTAS',
    mostrarDatos: false,
    conAutoevaluacion: false,
    etiquetaPagina: 'Guía docente',
    firmaImg,
  };

  const marco = dibujarMarcoSuperiorUnificado(ctx, opMarco);
  const bloquesTodos: BloquePracticaGuia[] = [
    resolverBloqueConImagenes(guia.calentamiento, imagenes),
    ...guia.paginasPractica.flat().map((b) => resolverBloqueConImagenes(b, imagenes)),
  ];

  let y = marco.yCuerpoInicio + mmADiseno(2, escalaLayout);
  const fsTit = ptADiseno(11, escalaLayout, 10);
  const fsTxt = ptADiseno(10, escalaLayout, 9);
  const pasoTxt = fsTxt * 1.3;
  const padX = mmADiseno(3.5, escalaLayout);
  const padY = mmADiseno(2.5, escalaLayout);
  const gap = mmADiseno(3, escalaLayout);

  const entradas = [
    ...bloquesTodos.map((b) => ({
      titulo: `${b.tituloSeccion} (${b.etiquetaNivel})`,
      texto: resumirRespuestasBloque(b.ficha),
    })),
    {
      titulo: 'Reto final',
      texto: guia.reto.respuestaEsperada,
    },
  ];

  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  for (const ent of entradas) {
    ctx.font = `400 ${fsTxt}px ${FUENTE_FICHA}`;
    const lineas = envolverTexto(ctx, ent.texto, marco.anchoUtil - padX * 2).slice(0, 4);
    const altoCaja = padY * 2 + fsTit * 1.3 + lineas.length * pasoTxt;
    if (y + altoCaja > marco.yCuerpoFin) break;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(marco.xIzq, y, marco.anchoUtil, altoCaja);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.3, escalaLayout);
    ctx.strokeRect(marco.xIzq, y, marco.anchoUtil, altoCaja);

    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsTit}px ${FUENTE_FICHA}`;
    ctx.fillText(ent.titulo, marco.xIzq + padX, y + padY);

    ctx.fillStyle = '#222222';
    ctx.font = `400 ${fsTxt}px ${FUENTE_FICHA}`;
    let cy = y + padY + fsTit * 1.3;
    for (const lin of lineas) {
      ctx.fillText(lin, marco.xIzq + padX, cy);
      cy += pasoTxt;
    }

    y += altoCaja + gap;
  }
  ctx.restore();

  dibujarMarcoInferiorUnificado(ctx, marco, opMarco);
  return canvas;
}

function pintarIndiceDeGuia(
  guia: GuiaTemaGenerada,
  indice: number,
  imagenes: Map<string, HTMLImageElement>,
  apodoNino: string | undefined,
  encabezado: EncabezadoInstitucional | undefined,
  celda: CeldaHoja,
  formato: FormatoHoja,
  firmaImg: HTMLImageElement | null,
): HTMLCanvasElement {
  if (indice === 0) {
    return pintarPagina1Portada(guia, imagenes, apodoNino, encabezado, celda, formato, firmaImg);
  }
  if (guia.extension === 'compacta') {
    if (indice === 1) {
      return pintarPaginaCierre(
        guia,
        guia.paginasPractica[0]?.[0] ?? null,
        2,
        imagenes,
        apodoNino,
        encabezado,
        celda,
        formato,
        firmaImg,
      );
    }
    return pintarPaginaRespuestasGuia(guia, imagenes, encabezado, celda, formato, firmaImg);
  }
  // Versión completa (4 págs. estudiante + 1 opcional de respuestas)
  if (indice === 1) {
    return pintarPaginaPractica(guia, guia.paginasPractica[0] ?? [], 2, imagenes, apodoNino, encabezado, celda, formato, firmaImg);
  }
  if (indice === 2) {
    return pintarPaginaPractica(guia, guia.paginasPractica[1] ?? [], 3, imagenes, apodoNino, encabezado, celda, formato, firmaImg);
  }
  if (indice === 3) {
    return pintarPaginaCierre(guia, null, 4, imagenes, apodoNino, encabezado, celda, formato, firmaImg);
  }
  return pintarPaginaRespuestasGuia(guia, imagenes, encabezado, celda, formato, firmaImg);
}

// ---------------------------------------------------------------- API pública

/** Renderiza una sola página de la guía para vista previa rápida en pantalla. */
export async function renderizarPaginaGuia(
  guia: GuiaTemaGenerada,
  indicePagina: number,
  apodoNino: string | undefined,
  encabezado: EncabezadoInstitucional | undefined,
  papel: Papel,
  dpi = DPI,
): Promise<HTMLCanvasElement> {
  await prepararFuentes();
  const [imagenes, firmaImg] = await Promise.all([precargarImagenesGuia(guia, encabezado), cargarFirmaGris()]);
  const formato = formatoDeGuia(papel);
  const g = geometriaHoja(formato, dpi);
  return pintarIndiceDeGuia(guia, indicePagina, imagenes, apodoNino, encabezado, g.celdas[0], formato, firmaImg);
}

/** Genera las imágenes JPEG (data URLs) de todas las páginas para `window.print()`, liberando cada canvas al instante. */
export async function renderizarGuiaParaImpresion(
  guia: GuiaTemaGenerada,
  apodos: (string | undefined)[],
  encabezado: EncabezadoInstitucional | undefined,
  papel: Papel,
): Promise<string[]> {
  await prepararFuentes();
  const dpi = dpiExportacion();
  const [imagenes, firmaImg] = await Promise.all([precargarImagenesGuia(guia, encabezado), cargarFirmaGris()]);
  const formato = formatoDeGuia(papel);
  const g = geometriaHoja(formato, dpi);
  const lista = apodos.length > 0 ? apodos : [undefined];
  const urls: string[] = [];

  for (const apodo of lista) {
    for (let i = 0; i < guia.totalPaginasEstudiante; i++) {
      const c = pintarIndiceDeGuia(guia, i, imagenes, apodo, encabezado, g.celdas[0], formato, firmaImg);
      urls.push(c.toDataURL('image/jpeg', 0.92));
      liberarCanvas(c);
    }
  }
  // R4: hoja de respuestas una sola vez al final, nunca repetida por niño.
  if (guia.incluirRespuestas) {
    const c = pintarPaginaRespuestasGuia(guia, imagenes, encabezado, g.celdas[0], formato, firmaImg);
    urls.push(c.toDataURL('image/jpeg', 0.92));
    liberarCanvas(c);
  }
  return urls;
}

/** Genera y descarga el PDF de la guía (secuencial página a página para cuidar la RAM en celular). */
export async function descargarPdfGuia(
  guia: GuiaTemaGenerada,
  apodos: (string | undefined)[],
  encabezado: EncabezadoInstitucional | undefined,
  papel: Papel,
): Promise<{ totalPaginas: number }> {
  await prepararFuentes();
  const dpi = dpiExportacion();
  const [imagenes, firmaImg] = await Promise.all([precargarImagenesGuia(guia, encabezado), cargarFirmaGris()]);
  const formato = formatoDeGuia(papel);
  const g = geometriaHoja(formato, dpi);
  const lista = apodos.length > 0 ? apodos : [undefined];
  const paginasJpeg: Uint8Array<ArrayBuffer>[] = [];

  for (const apodo of lista) {
    for (let i = 0; i < guia.totalPaginasEstudiante; i++) {
      const c = pintarIndiceDeGuia(guia, i, imagenes, apodo, encabezado, g.celdas[0], formato, firmaImg);
      paginasJpeg.push(await canvasAJpegBytes(c));
      liberarCanvas(c);
    }
  }
  // R4: hoja de respuestas una sola vez al final.
  if (guia.incluirRespuestas) {
    const c = pintarPaginaRespuestasGuia(guia, imagenes, encabezado, g.celdas[0], formato, firmaImg);
    paginasJpeg.push(await canvasAJpegBytes(c));
    liberarCanvas(c);
  }

  const blob = empaquetarPdf(paginasJpeg, g);
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  const slug = guia.tituloTema
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 36);
  enlace.href = url;
  enlace.download = `guia-${slug || 'tema'}-${guia.extension}-${papel}.pdf`;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  return { totalPaginas: paginasJpeg.length };
}
