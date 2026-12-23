// Renderizado en lienzo y exportación PDF / impresión de Evaluaciones del tema (Parte 4).
// 100 % en Didact Gothic peso 400 (sin negrita falsa), sobre la guía de estilo única (`estiloFicha.ts`),
// con soporte para versiones A y B y hoja del docente (guion de lectura + clave comparativa + lista de cotejo).
import {
  calcularMarcoDiseno,
  cargarFirmaGris,
  dibujarMarcaFilaNumero,
  dibujarMarcoInferiorUnificado,
  dibujarMarcoSuperiorUnificado,
  FUENTE_FICHA,
  MEDIDAS_MANO_POR_GRADO,
  mmADiseno,
  normalizarGrado,
  PISOS_PT,
  ptADiseno,
  TIPOGRAFIA_POR_GRADO,
  type GeometriaMarcoDiseno,
  type MarcoFichaOpciones,
  type NivelGrado,
} from './estiloFicha';
import {
  asignarVersionesPorApodo,
  formatearPuntos,
  formatearRangoAciertos,
  totalPaginasPdfEvaluacion,
} from './evaluacion';
import { DPI, dpiExportacion, geometriaHoja, type CeldaHoja } from './hoja';
import {
  ajustarFuente,
  canvasAJpegBytes,
  dibujarImagenAjustada,
  dibujarPautaTresLineas,
  empaquetarPdf,
  envolverTexto,
  precargarRutasImagenes,
  prepararFuentes,
} from './pdf';
import type {
  EncabezadoInstitucional,
  EvaluacionGenerada,
  FormatoHoja,
  ModoSalidaEval,
  Papel,
  PreguntaEvalCompletar,
  PreguntaEvalOpcionMultiple,
  PreguntaEvalRespuestaCorta,
  PreguntaEvaluacion,
  PreguntaEvalUnir,
  PreguntaEvalVerdaderoFalso,
  VersionEvaluacion,
} from './tipos';

export { totalPaginasPdfEvaluacion };

export function formatoDeEvaluacion(papel: Papel): FormatoHoja {
  return { papel, orientacion: 'vertical', hojasPorPagina: 1 };
}

function liberarCanvas(canvas: HTMLCanvasElement): void {
  canvas.width = 0;
  canvas.height = 0;
}

function iniciarLienzoEval(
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

function rutasCaritasValoracion(ahorrarTinta: boolean): {
  logro: string;
  proceso: string;
  apoyo: string;
} {
  const suf = ahorrarTinta ? '-gris' : '';
  return {
    logro: `fichas/caritas/lo-logro${suf}.webp`,
    proceso: `fichas/caritas/en-proceso${suf}.webp`,
    apoyo: `fichas/caritas/necesita-apoyo${suf}.webp`,
  };
}

async function precargarImagenesEval(
  evaluacion: EvaluacionGenerada,
  encabezado?: EncabezadoInstitucional,
): Promise<Map<string, HTMLImageElement>> {
  const rutas = new Set<string>([evaluacion.personajeRuta]);
  if (encabezado?.logoDataUrl) rutas.add(encabezado.logoDataUrl);
  if (evaluacion.mostrarValoracionCaritas) {
    const c = rutasCaritasValoracion(evaluacion.ahorrarTinta);
    rutas.add(c.logro);
    rutas.add(c.proceso);
    rutas.add(c.apoyo);
  }
  const versiones = [evaluacion.versionA, ...(evaluacion.versionB ? [evaluacion.versionB] : [])];
  for (const ver of versiones) {
    for (const p of ver.preguntas) {
      if (p.tipo === 'opcion-multiple') {
        for (const o of p.opciones) if (o.imagen) rutas.add(o.imagen);
      } else if (p.tipo === 'unir') {
        for (const par of p.pares) if (par.izqImagen) rutas.add(par.izqImagen);
      } else if (p.tipo === 'completar') {
        for (const it of p.items) if (it.dibujoRuta) rutas.add(it.dibujoRuta);
      } else if (p.tipo === 'verdadero-falso') {
        if (p.dibujoRuta) rutas.add(p.dibujoRuta);
      }
    }
  }
  return precargarRutasImagenes(rutas);
}

// ---------------------------------------------------------------- Franja de continuación y barra de puntaje

function dibujarFranjaContinuacionEval(
  ctx: CanvasRenderingContext2D,
  marco: GeometriaMarcoDiseno,
  apodoNino: string | undefined,
  codigo: string,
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
  const codTxt = `Cod. ${codigo}`;
  const wCod = ctx.measureText(codTxt).width + mmADiseno(4, esc);

  const xLin0 = marco.xIzq + wEt;
  const xLin1 = marco.xDer - wCod;
  if (apodoNino?.trim()) {
    ajustarFuente(ctx, apodoNino.trim(), 400, FUENTE_FICHA, fs, Math.max(40, xLin1 - xLin0 - 4), 12);
    ctx.fillText(apodoNino.trim(), xLin0 + 2, y + alto * 0.48);
  }
  ctx.strokeStyle = '#555555';
  ctx.lineWidth = mmADiseno(0.24, esc);
  ctx.beginPath();
  ctx.moveTo(xLin0, y + alto * 0.78);
  ctx.lineTo(xLin1, y + alto * 0.78);
  ctx.stroke();

  ctx.fillStyle = '#444444';
  ctx.font = `400 ${ptADiseno(8.5, esc, 8)}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'right';
  ctx.fillText(codTxt, marco.xDer, y + alto * 0.48);
  ctx.restore();

  return y + alto + mmADiseno(3, esc);
}

function dibujarFranjaSuperiorEvaluacion(
  ctx: CanvasRenderingContext2D,
  evaluacion: EvaluacionGenerada,
  preguntasPagina: PreguntaEvaluacion[],
  imagenes: Map<string, HTMLImageElement>,
  marco: GeometriaMarcoDiseno,
): number {
  const esc = marco.escalaLayout;
  const tieneOral = preguntasPagina.some((p) => p.tipo === 'opcion-multiple' && p.esVisualOral);
  if (!evaluacion.mostrarPuntaje && !evaluacion.mostrarValoracionCaritas && !tieneOral) {
    return marco.yCuerpoInicio + mmADiseno(1.5, esc);
  }

  const y = marco.yCuerpoInicio;

  // Transición con valoración por caritas (3 caritas >= 12 mm en color o -gris, sin filtros de canvas ni números).
  if (evaluacion.mostrarValoracionCaritas) {
    const tamCarita = mmADiseno(12.5, esc);
    const gapCaritas = mmADiseno(3.8, esc);
    const padX = mmADiseno(2.8, esc);
    const padY = mmADiseno(1.8, esc);
    const wEtiq = mmADiseno(21.5, esc);
    const gapEtiq = mmADiseno(2.5, esc);
    const wCaja = padX * 2 + wEtiq + gapEtiq + tamCarita * 3 + gapCaritas * 2;
    const hCaja = tamCarita + padY * 2;
    const xCaja = marco.xDer - wCaja;

    ctx.save();
    if (tieneOral) {
      const fsOral = ptADiseno(10.5, esc, 9);
      const wMaxOral = Math.max(80, xCaja - marco.xIzq - mmADiseno(4, esc));
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsOral}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const texto = 'Escucha a tu docente y encierra la respuesta correcta en cada fila.';
      const lineas = envolverTexto(ctx, texto, wMaxOral).slice(0, 2);
      const paso = fsOral * 1.26;
      const yBase = y + hCaja / 2 - ((lineas.length - 1) * paso) / 2;
      lineas.forEach((lin, idx) => ctx.fillText(lin, marco.xIzq, yBase + idx * paso));
    }

    // Recuadro sobrio «Valoración del docente:» + 3 caritas ilustradas listas para encerrar a mano
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(xCaja, y, wCaja, hCaja);
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = mmADiseno(0.28, esc);
    ctx.strokeRect(xCaja, y, wCaja, hCaja);

    const fsEtiq = ptADiseno(8.8, esc, 8.2);
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsEtiq}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const pasoEtiq = fsEtiq * 1.24;
    const yMid = y + hCaja / 2;
    ctx.fillText('Valoración', xCaja + padX, yMid - pasoEtiq / 2);
    ctx.fillText('del docente:', xCaja + padX, yMid + pasoEtiq / 2);

    const rutas = rutasCaritasValoracion(evaluacion.ahorrarTinta);
    const listaRutas = [rutas.logro, rutas.proceso, rutas.apoyo];
    const xInicioCaritas = xCaja + padX + wEtiq + gapEtiq;
    const yCarita = y + padY;
    listaRutas.forEach((ruta, idx) => {
      const img = imagenes.get(ruta);
      if (!img) return;
      const cx = xInicioCaritas + idx * (tamCarita + gapCaritas);
      // Sin filtro de canvas: se pinta tal cual el archivo WebP (color o -gris según ahorrarTinta).
      dibujarImagenAjustada(ctx, img, cx, yCarita, tamCarita, tamCarita, false);
    });

    ctx.restore();
    return y + hCaja + mmADiseno(2.5, esc);
  }

  const alto = mmADiseno(8, esc);
  const fs = ptADiseno(evaluacion.esOralInicial ? 11 : 10, esc, 9);

  ctx.save();
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  ctx.textBaseline = 'middle';

  let wCaja = 0;
  let etiqPuntaje = '';
  if (evaluacion.mostrarPuntaje) {
    etiqPuntaje = `Puntaje:  ______ / ${evaluacion.escalaEtiqueta}`;
    wCaja = Math.max(mmADiseno(46, esc), ctx.measureText(etiqPuntaje).width + mmADiseno(8, esc));
  }

  if (tieneOral) {
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'left';
    const texto = 'Escucha a tu docente y encierra la respuesta correcta en cada fila.';
    const wMaxOral = evaluacion.mostrarPuntaje
      ? Math.max(80, marco.anchoUtil - wCaja - mmADiseno(4, esc))
      : marco.anchoUtil;
    ajustarFuente(ctx, texto, 400, FUENTE_FICHA, fs, wMaxOral, 12);
    ctx.fillText(texto, marco.xIzq, y + alto / 2);
  }

  if (evaluacion.mostrarPuntaje) {
    ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
    const xCaja = marco.xDer - wCaja;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(xCaja, y + mmADiseno(0.5, esc), wCaja, alto - mmADiseno(1, esc));
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = mmADiseno(0.28, esc);
    ctx.strokeRect(xCaja, y + mmADiseno(0.5, esc), wCaja, alto - mmADiseno(1, esc));

    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.fillText(etiqPuntaje, xCaja + wCaja / 2, y + alto / 2 + 0.5);
  }

  ctx.restore();
  return y + alto + mmADiseno(2.5, esc);
}

// ---------------------------------------------------------------- Pintores por tipo de pregunta

function pesoPregunta(p: PreguntaEvaluacion): number {
  if (p.tipo === 'opcion-multiple') {
    return p.esVisualOral ? 1.0 : 1.15;
  }
  if (p.tipo === 'verdadero-falso') return 0.72;
  if (p.tipo === 'unir') return 1.55;
  if (p.tipo === 'completar') return 1.35;
  return 1.55;
}

function dibujarCabeceraPregunta(
  ctx: CanvasRenderingContext2D,
  p: PreguntaEvaluacion,
  textoCabecera: string,
  mostrarPuntaje: boolean,
  nivel: NivelGrado,
  xIzq: number,
  xDer: number,
  yTop: number,
  esc: number,
): number {
  const fs = ptADiseno(TIPOGRAFIA_POR_GRADO[nivel].consigna, esc, PISOS_PT.consigna);
  ctx.save();
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  ctx.fillStyle = '#111111';
  ctx.textBaseline = 'top';

  let anchoTexto = xDer - xIzq;
  if (mostrarPuntaje && p.puntos > 0) {
    const ptsTxt = `(${formatearPuntos(p.puntos)} ${p.puntos === 1 ? 'pt' : 'pts'})`;
    const fsPts = ptADiseno(9, esc, 8.5);
    ctx.font = `400 ${fsPts}px ${FUENTE_FICHA}`;
    const wPts = ctx.measureText(ptsTxt).width + mmADiseno(3, esc);
    ctx.fillStyle = '#444444';
    ctx.textAlign = 'right';
    ctx.fillText(ptsTxt, xDer, yTop + mmADiseno(0.4, esc));
    anchoTexto = Math.max(80, xDer - xIzq - wPts);
  }

  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'left';
  const prefijo = `${p.numero}. `;
  const lineas = envolverTexto(ctx, `${prefijo}${textoCabecera}`, anchoTexto).slice(0, 2);
  let y = yTop;
  const paso = fs * 1.24;
  for (const lin of lineas) {
    ctx.fillText(lin, xIzq, y);
    y += paso;
  }
  ctx.restore();
  return y + mmADiseno(1.4, esc);
}

function dibujarPreguntaOpcionMultiple(
  ctx: CanvasRenderingContext2D,
  p: PreguntaEvalOpcionMultiple,
  imagenes: Map<string, HTMLImageElement>,
  mostrarPuntaje: boolean,
  nivel: NivelGrado,
  xIzq: number,
  xDer: number,
  yTop: number,
  alto: number,
  esc: number,
): void {
  const ancho = xDer - xIzq;
  const medidas = MEDIDAS_MANO_POR_GRADO[nivel];

  if (p.esVisualOral) {
    // Fila visual para dictado oral (Transición y 1.°): marca numérica con puntos a la izquierda
    // (en pastilla suave y tono más claro que las opciones) + 3 tarjetas con dibujo y círculo para marcar.
    const wIcono = mmADiseno(20, esc);
    const hMarca = Math.min(mmADiseno(26.5, esc), Math.max(mmADiseno(18, esc), alto - mmADiseno(1.8, esc)));

    ctx.save();
    dibujarMarcaFilaNumero(ctx, p.numero, xIzq, yTop + (alto - hMarca) / 2, wIcono, hMarca, {
      escalaLayout: esc,
    });

    const xCards = xIzq + wIcono + mmADiseno(4, esc);
    const wCardsTotal = xDer - xCards;
    const gap = mmADiseno(4, esc);
    const nOps = Math.max(1, p.opciones.length);
    const wCard = (wCardsTotal - gap * (nOps - 1)) / nOps;
    const hCard = Math.max(mmADiseno(16, esc), alto - mmADiseno(2, esc));
    const yCard = yTop + (alto - hCard) / 2;

    const rBurb = Math.max(mmADiseno(medidas.burbujaMm / 2, esc), mmADiseno(2.8, esc));
    const padImg = mmADiseno(1.2, esc);
    const franjaDer = rBurb * 2 + mmADiseno(2.6, esc);

    p.opciones.forEach((opt, idx) => {
      const cxCard = xCards + idx * (wCard + gap);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cxCard, yCard, wCard, hCard);
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = mmADiseno(0.28, esc);
      ctx.strokeRect(cxCard, yCard, wCard, hCard);

      const img = opt.imagen ? imagenes.get(opt.imagen) : undefined;
      const wZonaImg = Math.max(20, wCard - franjaDer - padImg * 2);
      const hZonaImg = Math.max(20, hCard - padImg * 2);
      if (img) {
        dibujarImagenAjustada(ctx, img, cxCard + padImg, yCard + padImg, wZonaImg, hZonaImg, true);
      } else {
        ctx.fillStyle = '#111111';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // Un número suelto reemplaza al dibujo: va grande para que los más pequeños lo reconozcan.
        const esNumero = /^[\d.,]+$/.test(opt.etiqueta.trim());
        ajustarFuente(
          ctx,
          opt.etiqueta,
          400,
          FUENTE_FICHA,
          ptADiseno(esNumero ? 30 : nivel === 0 ? 13 : 12, esc, 10),
          wZonaImg,
          12,
        );
        ctx.fillText(opt.etiqueta, cxCard + wCard / 2, yCard + hCard / 2);
      }

      // Círculo generoso para marcar en la esquina inferior derecha, sin tapar el dibujo
      const bx = cxCard + wCard - rBurb - mmADiseno(1.6, esc);
      const by = yCard + hCard - rBurb - mmADiseno(1.6, esc);
      ctx.beginPath();
      ctx.arc(bx, by, rBurb, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = mmADiseno(0.32, esc);
      ctx.stroke();
    });
    ctx.restore();
    return;
  }

  // Opción múltiple desde 2.°: si las opciones son tarjetas de dibujo y todos los dibujos cargaron,
  // mostramos solo los dibujos con burbuja A/B/C (sin repetir la palabra en la tarjeta).
  const usarTarjetasDibujo =
    Boolean(p.esOpcionesConDibujo) &&
    p.opciones.length > 0 &&
    p.opciones.every((o) => Boolean(o.imagen && imagenes.get(o.imagen)));

  const textoCabecera = usarTarjetasDibujo
    ? (p.enunciado || p.consigna)
    : (p.enunciadoSinDibujo || p.enunciado || p.consigna);

  const yCuerpo = dibujarCabeceraPregunta(
    ctx,
    p,
    textoCabecera,
    mostrarPuntaje,
    nivel,
    xIzq,
    xDer,
    yTop,
    esc,
  );
  const altoOps = Math.max(mmADiseno(10, esc), yTop + alto - yCuerpo - mmADiseno(1.5, esc));
  const nOps = p.opciones.length;
  const rBurb = Math.max(mmADiseno(medidas.burbujaMm / 2, esc), mmADiseno(2.6, esc));
  const fsLetra = ptADiseno(9, esc, 8);

  if (usarTarjetasDibujo) {
    const gap = mmADiseno(4, esc);
    const wCard = (ancho - gap * (nOps - 1)) / nOps;
    const hCard = Math.max(mmADiseno(14, esc), altoOps);
    const padImg = mmADiseno(1.2, esc);
    const franjaIzq = rBurb * 2 + mmADiseno(2.6, esc);

    ctx.save();
    p.opciones.forEach((opt, idx) => {
      const cxCard = xIzq + idx * (wCard + gap);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cxCard, yCuerpo, wCard, hCard);
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = mmADiseno(0.26, esc);
      ctx.strokeRect(cxCard, yCuerpo, wCard, hCard);

      // Burbuja con letra A/B/C en la esquina superior izquierda
      const bx = cxCard + rBurb + mmADiseno(1.6, esc);
      const by = yCuerpo + rBurb + mmADiseno(1.6, esc);
      ctx.beginPath();
      ctx.arc(bx, by, rBurb, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = mmADiseno(0.3, esc);
      ctx.stroke();

      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsLetra}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(['A', 'B', 'C', 'D'][idx] ?? String(idx + 1), bx, by + 0.5);

      const img = imagenes.get(opt.imagen!)!;
      dibujarImagenAjustada(
        ctx,
        img,
        cxCard + franjaIzq,
        yCuerpo + padImg,
        Math.max(18, wCard - franjaIzq - padImg * 1.4),
        Math.max(18, hCard - padImg * 2),
        true,
      );
    });
    ctx.restore();
    return;
  }

  const maxLargo = Math.max(...p.opciones.map((o) => o.etiqueta.length));
  const enUnaFila = nOps <= 4 && maxLargo <= 14;
  const cols = enUnaFila ? nOps : 2;
  const filas = Math.ceil(nOps / cols);
  const wCol = ancho / cols;
  const hFila = altoOps / filas;
  const fsOpt = ptADiseno(TIPOGRAFIA_POR_GRADO[nivel].opcion, esc, PISOS_PT.opcion);

  ctx.save();
  p.opciones.forEach((opt, idx) => {
    const col = idx % cols;
    const fila = Math.floor(idx / cols);
    const ox = xIzq + col * wCol + mmADiseno(2, esc);
    const cy = yCuerpo + fila * hFila + hFila / 2;
    const bx = ox + rBurb;

    // Burbuja con letra A/B/C/D
    ctx.beginPath();
    ctx.arc(bx, cy, rBurb, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.3, esc);
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsLetra}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(['A', 'B', 'C', 'D'][idx] ?? String(idx + 1), bx, cy + 0.5);

    const xTxt = bx + rBurb + mmADiseno(2.6, esc);
    const wTxt = Math.max(30, wCol - rBurb * 2 - mmADiseno(7, esc));
    ctx.textAlign = 'left';
    ajustarFuente(ctx, opt.etiqueta, 400, FUENTE_FICHA, fsOpt, wTxt, 12);
    ctx.fillText(opt.etiqueta, xTxt, cy + 0.5);
  });
  ctx.restore();
}

function dibujarPreguntaUnir(
  ctx: CanvasRenderingContext2D,
  p: PreguntaEvalUnir,
  mostrarPuntaje: boolean,
  nivel: NivelGrado,
  xIzq: number,
  xDer: number,
  yTop: number,
  alto: number,
  esc: number,
): void {
  const yCuerpo = dibujarCabeceraPregunta(ctx, p, p.consigna, mostrarPuntaje, nivel, xIzq, xDer, yTop, esc);
  const n = p.pares.length;
  if (n === 0) return;

  const ancho = xDer - xIzq;
  const altoDisp = Math.max(mmADiseno(18, esc), yTop + alto - yCuerpo - mmADiseno(2, esc));
  const hFila = altoDisp / n;
  const wLado = ancho * 0.34;
  const xPuntoIzq = xIzq + wLado + mmADiseno(3.5, esc);
  const xPuntoDer = xDer - wLado - mmADiseno(3.5, esc);
  const rPunto = Math.max(mmADiseno(MEDIDAS_MANO_POR_GRADO[nivel].puntoUnionMm / 2, esc), mmADiseno(1.5, esc));
  const fs = ptADiseno(TIPOGRAFIA_POR_GRADO[nivel].ejercicio, esc, PISOS_PT.ejercicio);

  const derecha = p.ordenDerecha
    .map((id) => p.pares.find((x) => x.id === id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  ctx.save();
  for (let i = 0; i < n; i++) {
    const cy = yCuerpo + i * hFila + hFila / 2;
    const hBox = Math.min(hFila - mmADiseno(2, esc), mmADiseno(9.5, esc));

    // Tarjeta izquierda
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(xIzq, cy - hBox / 2, wLado, hBox);
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = mmADiseno(0.25, esc);
    ctx.strokeRect(xIzq, cy - hBox / 2, wLado, hBox);
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ajustarFuente(ctx, p.pares[i].izq, 400, FUENTE_FICHA, fs, wLado - mmADiseno(4, esc), 11);
    ctx.fillText(p.pares[i].izq, xIzq + wLado / 2, cy + 0.5);

    // Punto izquierdo
    ctx.beginPath();
    ctx.arc(xPuntoIzq, cy, rPunto, 0, Math.PI * 2);
    ctx.fillStyle = '#111111';
    ctx.fill();

    // Punto derecho y tarjeta derecha
    const parDer = derecha[i];
    if (parDer) {
      ctx.beginPath();
      ctx.arc(xPuntoDer, cy, rPunto, 0, Math.PI * 2);
      ctx.fillStyle = '#111111';
      ctx.fill();

      const xDerBox = xDer - wLado;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(xDerBox, cy - hBox / 2, wLado, hBox);
      ctx.strokeStyle = '#333333';
      ctx.lineWidth = mmADiseno(0.25, esc);
      ctx.strokeRect(xDerBox, cy - hBox / 2, wLado, hBox);
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'center';
      ajustarFuente(ctx, parDer.der, 400, FUENTE_FICHA, fs, wLado - mmADiseno(4, esc), 11);
      ctx.fillText(parDer.der, xDerBox + wLado / 2, cy + 0.5);
    }
  }
  ctx.restore();
}

function dibujarPreguntaCompletar(
  ctx: CanvasRenderingContext2D,
  p: PreguntaEvalCompletar,
  mostrarPuntaje: boolean,
  nivel: NivelGrado,
  xIzq: number,
  xDer: number,
  yTop: number,
  alto: number,
  esc: number,
): void {
  let y = dibujarCabeceraPregunta(ctx, p, p.consigna, mostrarPuntaje, nivel, xIzq, xDer, yTop, esc);
  const ancho = xDer - xIzq;
  const fs = ptADiseno(TIPOGRAFIA_POR_GRADO[nivel].ejercicio, esc, PISOS_PT.ejercicio);

  ctx.save();
  if (p.banco && p.banco.length > 0) {
    const hBanco = mmADiseno(7.5, esc);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(xIzq, y, ancho, hBanco);
    ctx.strokeStyle = '#555555';
    ctx.lineWidth = mmADiseno(0.24, esc);
    ctx.strokeRect(xIzq, y, ancho, hBanco);

    const textoBanco = `Banco:   ${p.banco.join('   ·   ')}`;
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ajustarFuente(ctx, textoBanco, 400, FUENTE_FICHA, ptADiseno(10, esc, 9), ancho - mmADiseno(6, esc), 11);
    ctx.fillText(textoBanco, xIzq + ancho / 2, y + hBanco / 2 + 0.5);
    y += hBanco + mmADiseno(2.4, esc);
  }

  const n = p.items.length;
  if (n === 0) {
    ctx.restore();
    return;
  }
  const altoDisp = Math.max(mmADiseno(12, esc), yTop + alto - y - mmADiseno(1.5, esc));
  const hFila = altoDisp / n;
  const wHueco = mmADiseno(22, esc);

  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  // Cada frase se reparte en los renglones que necesite; la línea de escritura no se parte.
  const x0 = xIzq + mmADiseno(2, esc);
  const xMax = xDer - mmADiseno(2, esc);
  const HUECO = '\u0000';
  const repartir = (tam: number, antes: string, despues: string) => {
    ctx.font = `400 ${tam}px ${FUENTE_FICHA}`;
    const espacio = ctx.measureText(' ').width;
    const piezas = [...antes.split(/\s+/).filter(Boolean), HUECO, ...despues.split(/\s+/).filter(Boolean)];
    const renglones: { texto: string; x: number; ancho: number }[][] = [[]];
    let cx = x0;
    for (const texto of piezas) {
      const w = texto === HUECO ? wHueco : ctx.measureText(texto).width;
      // Un signo suelto tras el hueco se queda pegado a la línea.
      const pegado = /^[.,;:!?»]+$/.test(texto);
      if (!pegado && cx + w > xMax && cx > x0) {
        renglones.push([]);
        cx = x0;
      }
      renglones[renglones.length - 1].push({ texto, x: pegado ? cx - espacio : cx, ancho: w });
      cx += w + espacio;
    }
    return renglones;
  };

  let tam = fs;
  let bloques = p.items.map((it) => repartir(tam, it.antes, it.despues));
  while (tam > fs * 0.7 && bloques.some((b) => b.length * tam * 1.45 > hFila)) {
    tam *= 0.94;
    bloques = p.items.map((it) => repartir(tam, it.antes, it.despues));
  }

  ctx.font = `400 ${tam}px ${FUENTE_FICHA}`;
  bloques.forEach((renglones, idx) => {
    const paso = tam * 1.45;
    const y0 = y + idx * hFila + hFila / 2 - ((renglones.length - 1) * paso) / 2;
    renglones.forEach((renglon, r) => {
      const cy = y0 + r * paso;
      for (const pieza of renglon) {
        if (pieza.texto !== HUECO) {
          ctx.fillStyle = '#111111';
          ctx.fillText(pieza.texto, pieza.x, cy);
          continue;
        }
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = mmADiseno(0.32, esc);
        ctx.beginPath();
        ctx.moveTo(pieza.x, cy + tam * 0.42);
        ctx.lineTo(pieza.x + pieza.ancho, cy + tam * 0.42);
        ctx.stroke();
      }
    });
  });
  ctx.restore();
}

function dibujarPreguntaVerdaderoFalso(
  ctx: CanvasRenderingContext2D,
  p: PreguntaEvalVerdaderoFalso,
  mostrarPuntaje: boolean,
  nivel: NivelGrado,
  xIzq: number,
  xDer: number,
  yTop: number,
  alto: number,
  esc: number,
): void {
  const fs = ptADiseno(TIPOGRAFIA_POR_GRADO[nivel].consigna, esc, PISOS_PT.consigna);
  const wBtn = mmADiseno(12, esc);
  const hBtn = Math.min(mmADiseno(9, esc), alto - mmADiseno(3, esc));
  const gapBtn = mmADiseno(3, esc);
  const wZonaBtns = wBtn * 2 + gapBtn + mmADiseno(4, esc);

  let wPts = 0;
  ctx.save();
  if (mostrarPuntaje && p.puntos > 0) {
    const ptsTxt = `(${formatearPuntos(p.puntos)} ${p.puntos === 1 ? 'pt' : 'pts'})`;
    ctx.font = `400 ${ptADiseno(8.8, esc, 8)}px ${FUENTE_FICHA}`;
    wPts = ctx.measureText(ptsTxt).width + mmADiseno(3, esc);
  }

  const wTexto = Math.max(80, xDer - xIzq - wZonaBtns - wPts);
  const cy = yTop + alto / 2;

  // Texto de la afirmación
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  // Las afirmaciones largas del repaso se achican hasta caber: nunca se corta el final.
  let tamVf = fs;
  let lineas = envolverTexto(ctx, `${p.numero}. ${p.afirmacion}`, wTexto);
  while (tamVf > fs * 0.7 && (lineas.length > 3 || lineas.length * tamVf * 1.24 > alto)) {
    tamVf *= 0.94;
    ctx.font = `400 ${tamVf}px ${FUENTE_FICHA}`;
    lineas = envolverTexto(ctx, `${p.numero}. ${p.afirmacion}`, wTexto);
  }
  const paso = tamVf * 1.24;
  const y0 = cy - ((lineas.length - 1) * paso) / 2;
  lineas.forEach((lin, i) => ctx.fillText(lin, xIzq, y0 + i * paso));

  // Puntaje discreto (solo si está encendido)
  if (mostrarPuntaje && p.puntos > 0) {
    const ptsTxt = `(${formatearPuntos(p.puntos)} ${p.puntos === 1 ? 'pt' : 'pts'})`;
    ctx.fillStyle = '#444444';
    ctx.font = `400 ${ptADiseno(8.8, esc, 8)}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'right';
    ctx.fillText(ptsTxt, xDer - wZonaBtns, cy);
  }

  // Casillas [ Sí ] [ No ] o [ V ] [ F ]
  const xBtns = xDer - (wBtn * 2 + gapBtn);
  const etiquetas = [p.etiquetaSi, p.etiquetaNo];
  ctx.font = `400 ${ptADiseno(11, esc, 9.5)}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  etiquetas.forEach((et, idx) => {
    const bx = xBtns + idx * (wBtn + gapBtn);
    const by = cy - hBtn / 2;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx, by, wBtn, hBtn);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.32, esc);
    ctx.strokeRect(bx, by, wBtn, hBtn);
    ctx.fillStyle = '#111111';
    ctx.fillText(et, bx + wBtn / 2, cy + 0.5);
  });

  ctx.restore();
}

function dibujarPreguntaRespuestaCorta(
  ctx: CanvasRenderingContext2D,
  p: PreguntaEvalRespuestaCorta,
  mostrarPuntaje: boolean,
  nivel: NivelGrado,
  xIzq: number,
  xDer: number,
  yTop: number,
  alto: number,
  esc: number,
): void {
  // En grados orales (Transición y 1.°), la pregunta de dibujo lleva su marca numérica con puntos a la izquierda
  // y un recuadro amplio para dibujar (sin texto que el niño deba leer; la consigna está en el guion docente).
  if (p.filaIcono && p.modo === 'dibujar') {
    const wIcono = mmADiseno(20, esc);
    const hMarca = Math.min(mmADiseno(26.5, esc), Math.max(mmADiseno(18, esc), alto - mmADiseno(1.8, esc)));

    ctx.save();
    dibujarMarcaFilaNumero(ctx, p.numero, xIzq, yTop + (alto - hMarca) / 2, wIcono, hMarca, {
      escalaLayout: esc,
    });

    const xCaja = xIzq + wIcono + mmADiseno(4, esc);
    const wCaja = Math.max(40, xDer - xCaja);
    const hCaja = Math.max(mmADiseno(18, esc), alto - mmADiseno(2.4, esc));
    const yCaja = yTop + (alto - hCaja) / 2;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(xCaja, yCaja, wCaja, hCaja);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.32, esc);
    ctx.strokeRect(xCaja, yCaja, wCaja, hCaja);
    ctx.restore();
    return;
  }

  const yCuerpo = dibujarCabeceraPregunta(ctx, p, p.enunciado, mostrarPuntaje, nivel, xIzq, xDer, yTop, esc);
  const altoDisp = Math.max(mmADiseno(16, esc), yTop + alto - yCuerpo - mmADiseno(2, esc));
  const ancho = xDer - xIzq;

  ctx.save();
  if (p.modo === 'dibujar') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(xIzq, yCuerpo, ancho, altoDisp);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.32, esc);
    ctx.strokeRect(xIzq, yCuerpo, ancho, altoDisp);
  } else {
    const hRenglon = Math.max(mmADiseno(MEDIDAS_MANO_POR_GRADO[nivel].renglonMm, esc), mmADiseno(8.5, esc));
    const nLineas = Math.max(2, Math.min(p.lineas, Math.floor(altoDisp / (hRenglon + mmADiseno(1.5, esc)))));
    const paso = altoDisp / nLineas;
    for (let i = 0; i < nLineas; i++) {
      dibujarPautaTresLineas(ctx, xIzq, xDer, yCuerpo + i * paso, Math.min(hRenglon, paso * 0.82));
    }
  }
  ctx.restore();
}

/** Alto mínimo cómodo de la pregunta con ese ancho; infinito si algún texto se cortaría o se saldría. */
function altoNecesario(
  ctx: CanvasRenderingContext2D,
  p: PreguntaEvaluacion,
  nivel: NivelGrado,
  ancho: number,
  esc: number,
  mostrarPuntaje: boolean,
): number {
  const tipo = TIPOGRAFIA_POR_GRADO[nivel];
  const medidas = MEDIDAS_MANO_POR_GRADO[nivel];
  const fsCab = ptADiseno(tipo.consigna, esc, PISOS_PT.consigna);
  const fsEj = ptADiseno(tipo.ejercicio, esc, PISOS_PT.ejercicio);
  const wPts = mostrarPuntaje ? mmADiseno(16, esc) : 0;
  const renglones = (texto: string, w: number) => {
    ctx.font = `400 ${fsCab}px ${FUENTE_FICHA}`;
    return envolverTexto(ctx, `${p.numero}. ${texto}`, w).length;
  };
  if (p.tipo === 'verdadero-falso') {
    const n = renglones(p.afirmacion, ancho - mmADiseno(31, esc) - wPts);
    return n <= 2 ? Math.max(n * fsCab * 1.24, mmADiseno(9, esc)) + mmADiseno(3, esc) : Infinity;
  }
  const texto = p.tipo === 'opcion-multiple'
    ? (p.enunciado || p.enunciadoSinDibujo || p.consigna)
    : p.tipo === 'respuesta-corta' ? p.enunciado : p.consigna;
  const nCab = renglones(texto, ancho - wPts);
  if (nCab > 2) return Infinity;
  const altoCab = nCab * fsCab * 1.24 + mmADiseno(3.5, esc);
  if (p.tipo === 'opcion-multiple' && p.esOpcionesConDibujo) return altoCab + mmADiseno(24, esc);
  if (p.tipo === 'opcion-multiple') {
    const enFila = p.opciones.length <= 4 && p.opciones.every((o) => o.etiqueta.length <= 14);
    const cols = enFila ? p.opciones.length : 2;
    ctx.font = `400 ${ptADiseno(tipo.opcion, esc, PISOS_PT.opcion)}px ${FUENTE_FICHA}`;
    const wTxt = ancho / cols - mmADiseno(medidas.burbujaMm + 7, esc);
    return p.opciones.every((o) => ctx.measureText(o.etiqueta).width <= wTxt)
      ? altoCab + Math.ceil(p.opciones.length / cols) * mmADiseno(medidas.burbujaMm + 2.5, esc)
      : Infinity;
  }
  if (p.tipo === 'unir') {
    ctx.font = `400 ${fsEj}px ${FUENTE_FICHA}`;
    const wLado = ancho * 0.34 - mmADiseno(4, esc);
    return p.pares.every((x) => ctx.measureText(x.izq).width <= wLado && ctx.measureText(x.der).width <= wLado)
      ? altoCab + p.pares.length * mmADiseno(10.5, esc)
      : Infinity;
  }
  if (p.tipo === 'completar') {
    ctx.font = `400 ${fsEj}px ${FUENTE_FICHA}`;
    return p.items.every((it) => ctx.measureText(`${it.antes}${it.despues}`).width + mmADiseno(28, esc) <= ancho)
      ? altoCab + p.items.length * mmADiseno(9.5, esc) + (p.banco?.length ? mmADiseno(10, esc) : 0)
      : Infinity;
  }
  return altoCab + (p.modo === 'dibujar' ? mmADiseno(40, esc) : Math.max(2, p.lineas) * mmADiseno(medidas.renglonMm + 1.5, esc));
}

// ---------------------------------------------------------------- Página del estudiante

function pintarPaginaEstudianteEval(
  evaluacion: EvaluacionGenerada,
  version: VersionEvaluacion,
  numPagina: number,
  imagenes: Map<string, HTMLImageElement>,
  apodoNino: string | undefined,
  encabezado: EncabezadoInstitucional | undefined,
  celda: CeldaHoja,
  formato: FormatoHoja,
  firmaImg: HTMLImageElement | null,
): HTMLCanvasElement {
  const { canvas, ctx, escalaLayout } = iniciarLienzoEval(celda, formato);
  const nivel = normalizarGrado(evaluacion.grado, evaluacion.gradoNombre);
  const imgCab = encabezado?.logoDataUrl
    ? imagenes.get(encabezado.logoDataUrl) ?? null
    : imagenes.get(evaluacion.personajeRuta) ?? null;

  const prefijoSello = evaluacion.extension === 'quiz' ? 'QUIZ' : 'EVALUACIÓN';
  const sello = numPagina === 1
    ? (evaluacion.versionesAB ? `${prefijoSello} · VERSIÓN ${version.version}` : prefijoSello)
    : `PÁG. ${numPagina} DE ${version.totalPaginas}${evaluacion.versionesAB ? ` · VER. ${version.version}` : ''}`;

  const opMarco: MarcoFichaOpciones = {
    formato,
    celda,
    grado: evaluacion.grado,
    gradoNombre: evaluacion.gradoNombre,
    materia: evaluacion.materia,
    titulo: evaluacion.tituloTema,
    tituloTema: evaluacion.tituloTema,
    apodoNino: numPagina === 1 ? apodoNino : undefined,
    encabezado,
    imagenCabecera: imgCab,
    ahorrarTinta: evaluacion.ahorrarTinta,
    sello,
    mostrarDatos: numPagina === 1,
    conAutoevaluacion: false,
    etiquetaPagina: `Cod. ${version.codigo} · Página ${numPagina} de ${version.totalPaginas}`,
    firmaImg,
  };

  const marco = dibujarMarcoSuperiorUnificado(ctx, opMarco);
  const preguntas = version.paginacion[numPagina - 1] ?? [];

  let y = numPagina === 1
    ? dibujarFranjaSuperiorEvaluacion(ctx, evaluacion, preguntas, imagenes, marco)
    : dibujarFranjaContinuacionEval(ctx, marco, apodoNino, version.codigo);

  const altoCuerpo = Math.max(80, marco.yCuerpoFin - y);
  const gap = mmADiseno(preguntas.length >= 6 ? 2.6 : 4, escalaLayout);
  const altoUtil = Math.max(60, altoCuerpo - Math.max(0, preguntas.length - 1) * gap);
  const sumaPesos = preguntas.reduce((s, p) => s + pesoPregunta(p), 0) || 1;
  // En 1.° el total va arriba y los puntos de cada pregunta solo en la clave del docente (nunca junto a cada fila).
  const mostrarPtsEnFila = evaluacion.mostrarPuntaje && !evaluacion.esOralInicial;

  // Con pocas preguntas sobra papel: letra, casillas y burbujas crecen juntas hasta donde quepa la página completa.
  const anchoPregunta = marco.xDer - marco.xIzq;
  let ampliar = 1;
  let altos = preguntas.map((p) => (altoUtil * pesoPregunta(p)) / sumaPesos);
  if (!evaluacion.esOralInicial) {
    for (let f = 1.5; f >= 1; f -= 0.05) {
      const minimos = preguntas.map((p) => altoNecesario(ctx, p, nivel, anchoPregunta / f, escalaLayout, mostrarPtsEnFila) * f);
      const sobra = altoUtil - minimos.reduce((a, b) => a + b, 0);
      if (sobra >= 0) {
        ampliar = f;
        altos = minimos.map((m) => m + sobra / preguntas.length);
        break;
      }
    }
  }

  preguntas.forEach((p, idx) => {
    const altoP = altos[idx];

    if (idx > 0) {
      // Separador sutil entre preguntas
      ctx.save();
      ctx.strokeStyle = '#d4d4d4';
      ctx.lineWidth = mmADiseno(0.2, escalaLayout);
      ctx.beginPath();
      ctx.moveTo(marco.xIzq, y - gap / 2);
      ctx.lineTo(marco.xDer, y - gap / 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(marco.xIzq, y);
    ctx.scale(ampliar, ampliar);
    if (p.tipo === 'opcion-multiple') {
      dibujarPreguntaOpcionMultiple(ctx, p, imagenes, mostrarPtsEnFila, nivel, 0, anchoPregunta / ampliar, 0, altoP / ampliar, escalaLayout);
    } else if (p.tipo === 'unir') {
      dibujarPreguntaUnir(ctx, p, mostrarPtsEnFila, nivel, 0, anchoPregunta / ampliar, 0, altoP / ampliar, escalaLayout);
    } else if (p.tipo === 'completar') {
      dibujarPreguntaCompletar(ctx, p, mostrarPtsEnFila, nivel, 0, anchoPregunta / ampliar, 0, altoP / ampliar, escalaLayout);
    } else if (p.tipo === 'verdadero-falso') {
      dibujarPreguntaVerdaderoFalso(ctx, p, mostrarPtsEnFila, nivel, 0, anchoPregunta / ampliar, 0, altoP / ampliar, escalaLayout);
    } else {
      dibujarPreguntaRespuestaCorta(ctx, p, mostrarPtsEnFila, nivel, 0, anchoPregunta / ampliar, 0, altoP / ampliar, escalaLayout);
    }
    ctx.restore();

    y += altoP + gap;
  });

  dibujarMarcoInferiorUnificado(ctx, marco, opMarco);
  return canvas;
}

// ---------------------------------------------------------------- Hoja del docente (guion de lectura + clave comparativa + lista de cotejo)

function pintarPaginaDocenteEval(
  evaluacion: EvaluacionGenerada,
  imagenes: Map<string, HTMLImageElement>,
  encabezado: EncabezadoInstitucional | undefined,
  celda: CeldaHoja,
  formato: FormatoHoja,
  firmaImg: HTMLImageElement | null,
): HTMLCanvasElement {
  const { canvas, ctx, escalaLayout } = iniciarLienzoEval(celda, formato);
  const imgCab = encabezado?.logoDataUrl
    ? imagenes.get(encabezado.logoDataUrl) ?? null
    : imagenes.get(evaluacion.personajeRuta) ?? null;

  // Esta página es exclusivamente para el docente: nunca lleva apodo ni dato de ningún estudiante.
  const opMarco: MarcoFichaOpciones = {
    formato,
    celda,
    grado: evaluacion.grado,
    gradoNombre: evaluacion.gradoNombre,
    materia: evaluacion.materia,
    titulo: `Clave docente · ${evaluacion.tituloTema}`,
    tituloTema: evaluacion.tituloTema,
    encabezado,
    imagenCabecera: imgCab,
    ahorrarTinta: true,
    sello: 'HOJA DE RESPUESTAS · DOCENTE',
    mostrarDatos: false,
    conAutoevaluacion: false,
    etiquetaPagina: 'Solo para el docente · Evaluación en papel',
    firmaImg,
  };

  const marco = dibujarMarcoSuperiorUnificado(ctx, opMarco);
  let y = marco.yCuerpoInicio + mmADiseno(1.5, escalaLayout);
  const ancho = marco.anchoUtil;

  const fsSec = ptADiseno(10.5, escalaLayout, 9.5);
  const fsTxt = ptADiseno(9.2, escalaLayout, 8.5);
  const fsChico = ptADiseno(8.4, escalaLayout, 8);

  ctx.save();

  // 1) GUION DE LECTURA DEL DOCENTE (antes de las respuestas, en Transición y 1.° o cuando hay dictado)
  if (evaluacion.guionLectura.length > 0) {
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsSec}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Guion de lectura (dictar en voz alta, una vez para todo el grupo)', marco.xIzq, y);
    y += fsSec * 1.38;

    const items = evaluacion.guionLectura;
    const cols = items.length >= 5 ? 2 : 1;
    const filas = Math.ceil(items.length / cols);
    const hFilaGuion = mmADiseno(cols === 2 ? 9.4 : 8.6, escalaLayout);
    const hCajaGuion = filas * hFilaGuion + mmADiseno(3, escalaLayout);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(marco.xIzq, y, ancho, hCajaGuion);
    ctx.strokeStyle = '#222222';
    ctx.lineWidth = mmADiseno(0.28, escalaLayout);
    ctx.strokeRect(marco.xIzq, y, ancho, hCajaGuion);

    const wCol = ancho / cols;
    const wMini = mmADiseno(12, escalaLayout);
    const hMini = Math.min(mmADiseno(6.8, escalaLayout), hFilaGuion - mmADiseno(1.4, escalaLayout));

    items.forEach((it, idx) => {
      const col = cols === 2 ? Math.floor(idx / filas) : 0;
      const fila = cols === 2 ? idx % filas : idx;
      const x0 = marco.xIzq + col * wCol + mmADiseno(2.5, escalaLayout);
      const cy = y + mmADiseno(1.5, escalaLayout) + fila * hFilaGuion + hFilaGuion / 2;

      if (it.fila) {
        dibujarMarcaFilaNumero(ctx, it.numero, x0, cy - hMini / 2, wMini, hMini, {
          escalaLayout,
          compacto: true,
        });
      }
      const xTxt = x0 + (it.fila ? wMini + mmADiseno(2, escalaLayout) : 0);
      const wTxt = wCol - (xTxt - (marco.xIzq + col * wCol)) - mmADiseno(2.5, escalaLayout);
      const prefijo = it.fila ? `${it.fila}: ` : `${it.numero}. `;
      const frase = `${prefijo}${it.instruccion}`;
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ajustarFuente(ctx, frase, 400, FUENTE_FICHA, fsTxt, wTxt, 10);
      ctx.fillText(frase, xTxt, cy + 0.5);
    });

    y += hCajaGuion + mmADiseno(4, escalaLayout);
  }

  // 2) CLAVE DE RESPUESTAS
  // Desde 2.° con versiones A y B (donde cada versión tiene distinto orden y puntajes por número),
  // imprimimos una tabla independiente por versión, cada una a ancho completo con sus propios puntos
  // y saltos de línea limpios para respuestas largas como "unir".
  // En grados orales (mismo orden y sin puntaje), la comparativa A/B en una sola tabla es compacta y directa.
  const conB = Boolean(evaluacion.versionesAB && evaluacion.versionB);
  const conPts = evaluacion.mostrarPuntaje;
  const usarTablasSeparadas = conB && !evaluacion.esOralInicial;

  const tieneReglaCaritas = Boolean(evaluacion.mostrarValoracionCaritas && evaluacion.reglaCaritas);
  const tieneCriterios = evaluacion.versionA.preguntas.some((p) => p.tipo === 'respuesta-corta');
  const tieneCotejo = Boolean(evaluacion.casillasObservacion && evaluacion.casillasObservacion.filas.length > 0);
  const reservaAbajo =
    (tieneReglaCaritas ? mmADiseno(25, escalaLayout) : 0) +
    (tieneCriterios ? mmADiseno(18, escalaLayout) : 0) +
    (tieneCotejo ? mmADiseno(34, escalaLayout) : 0);

  /** Formatea la respuesta de una pregunta dividiendo pares de "unir" en líneas legibles. */
  const lineasRespuestaPregunta = (p: PreguntaEvaluacion, sufijo: string, wMax: number, fs: number): string[] => {
    ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
    if (p.tipo === 'unir' && p.pares.length > 0) {
      const lineas: string[] = [];
      for (let i = 0; i < p.pares.length; i += 2) {
        const grupo = p.pares
          .slice(i, i + 2)
          .map((par) => `${par.izq} → ${par.der}`)
          .join('   ·   ');
        const conSufijo = i + 2 >= p.pares.length && sufijo ? `${grupo}${sufijo}` : grupo;
        lineas.push(...envolverTexto(ctx, conSufijo, wMax));
      }
      return lineas.length > 0 ? lineas : [p.respuestaTexto];
    }
    const base = `${p.filaIcono ? `${p.filaIcono}: ` : ''}${p.respuestaTexto}${sufijo}`;
    const env = envolverTexto(ctx, base, wMax);
    return env.length > 0 ? env : [base];
  };

  /** Dibuja una tabla de clave de respuestas de una sola versión (A o B) con multilínea y sus propios puntos. */
  const dibujarTablaVersionUnica = (
    titulo: string,
    version: VersionEvaluacion,
    mostrarEquivA: boolean,
    yIni: number,
    altoMaximo: number,
  ): number => {
    let yAct = yIni;
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsSec}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(titulo, marco.xIzq, yAct);
    yAct += fsSec * 1.32;

    const wNum = mmADiseno(11, escalaLayout);
    const wPts = conPts ? mmADiseno(18, escalaLayout) : 0;
    const wColTxt = ancho - wNum - wPts;
    const padX = mmADiseno(2.5, escalaLayout);
    const wTxtUtil = Math.max(60, wColTxt - padX * 2);

    const fsTabla = ptADiseno(version.preguntas.length >= 8 && usarTablasSeparadas ? 8.1 : 8.4, escalaLayout, 8);
    const pasoLin = fsTabla * 1.24;
    const padY = mmADiseno(1.5, escalaLayout);
    const hCab = mmADiseno(6.2, escalaLayout);
    const hTotalFila = conPts ? mmADiseno(6.2, escalaLayout) : 0;

    const filasPreparadas = version.preguntas.map((p) => {
      const eqA = mostrarEquivA ? version.equivalenciaConA?.[p.numero] : undefined;
      const sufijo = eqA && eqA !== p.numero ? `  (= A#${eqA})` : '';
      const lineas = lineasRespuestaPregunta(p, sufijo, wTxtUtil, fsTabla);
      const hNatural = Math.max(mmADiseno(5.6, escalaLayout), lineas.length * pasoLin + padY * 2);
      return { p, lineas, hNatural };
    });

    const sumaNatural = filasPreparadas.reduce((s, f) => s + f.hNatural, 0);
    const dispFilas = Math.max(mmADiseno(20, escalaLayout), altoMaximo - (yAct - yIni) - hCab - hTotalFila);
    const factorEscala = sumaNatural > dispFilas ? dispFilas / sumaNatural : 1;
    const alturas = filasPreparadas.map((f) => f.hNatural * factorEscala);
    const hTabla = hCab + alturas.reduce((s, h) => s + h, 0) + hTotalFila;

    const xColTxt = marco.xIzq + wNum;
    const xColPts = xColTxt + wColTxt;

    // Borde exterior y cabecera
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(marco.xIzq, yAct, ancho, hTabla);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.28, escalaLayout);
    ctx.strokeRect(marco.xIzq, yAct, ancho, hTabla);

    ctx.fillStyle = '#f2f2f2';
    ctx.fillRect(marco.xIzq, yAct, ancho, hCab);
    ctx.beginPath();
    ctx.moveTo(marco.xIzq, yAct + hCab);
    ctx.lineTo(marco.xDer, yAct + hCab);
    ctx.stroke();

    const lineaV = (xv: number) => {
      ctx.strokeStyle = '#888888';
      ctx.lineWidth = mmADiseno(0.18, escalaLayout);
      ctx.beginPath();
      ctx.moveTo(xv, yAct);
      ctx.lineTo(xv, yAct + hTabla);
      ctx.stroke();
    };
    lineaV(xColTxt);
    if (conPts) lineaV(xColPts);

    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsTabla}px ${FUENTE_FICHA}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText('#', marco.xIzq + wNum / 2, yAct + hCab / 2 + 0.5);
    ctx.textAlign = 'left';
    ctx.fillText('Respuesta correcta', xColTxt + padX, yAct + hCab / 2 + 0.5);
    if (conPts) {
      ctx.textAlign = 'center';
      ctx.fillText('Puntos', xColPts + wPts / 2, yAct + hCab / 2 + 0.5);
    }

    let fy = yAct + hCab;
    filasPreparadas.forEach((f, idx) => {
      const hF = alturas[idx];
      if (idx > 0) {
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = mmADiseno(0.16, escalaLayout);
        ctx.beginPath();
        ctx.moveTo(marco.xIzq, fy);
        ctx.lineTo(marco.xDer, fy);
        ctx.stroke();
      }

      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsTabla}px ${FUENTE_FICHA}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillText(String(f.p.numero), marco.xIzq + wNum / 2, fy + hF / 2 + 0.5);

      // Texto multilínea contenido dentro de la celda
      ctx.save();
      ctx.beginPath();
      ctx.rect(xColTxt + 1, fy + 1, wColTxt - 2, hF - 2);
      ctx.clip();
      ctx.textAlign = 'left';
      const pasoEfectivo = Math.min(pasoLin, (hF - 2) / Math.max(1, f.lineas.length));
      const altoBloque = f.lineas.length * pasoEfectivo;
      const yBaseLin = fy + (hF - altoBloque) / 2 + pasoEfectivo / 2;
      f.lineas.forEach((lin, li) => {
        ctx.fillText(lin, xColTxt + padX, yBaseLin + li * pasoEfectivo);
      });
      ctx.restore();

      if (conPts) {
        ctx.textAlign = 'center';
        ctx.font = `400 ${fsTabla}px ${FUENTE_FICHA}`;
        ctx.fillText(formatearPuntos(f.p.puntos), xColPts + wPts / 2, fy + hF / 2 + 0.5);
      }
      fy += hF;
    });

    if (conPts) {
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = mmADiseno(0.24, escalaLayout);
      ctx.beginPath();
      ctx.moveTo(marco.xIzq, fy);
      ctx.lineTo(marco.xDer, fy);
      ctx.stroke();

      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsTabla}px ${FUENTE_FICHA}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';
      ctx.fillText('Total:', xColPts - mmADiseno(2.8, escalaLayout), fy + hTotalFila / 2 + 0.5);
      ctx.textAlign = 'center';
      ctx.fillText(evaluacion.escalaEtiqueta, xColPts + wPts / 2, fy + hTotalFila / 2 + 0.5);
    }

    return yAct + hTabla + mmADiseno(3.5, escalaLayout);
  };

  const altoTotalClaves = Math.max(mmADiseno(36, escalaLayout), marco.yCuerpoFin - y - reservaAbajo - mmADiseno(2, escalaLayout));

  if (usarTablasSeparadas && evaluacion.versionB) {
    const mitadAlto = (altoTotalClaves - mmADiseno(3.5, escalaLayout)) / 2;
    y = dibujarTablaVersionUnica(
      `Clave de respuestas · Versión A (${evaluacion.versionA.codigo})`,
      evaluacion.versionA,
      false,
      y,
      mitadAlto,
    );
    y = dibujarTablaVersionUnica(
      `Clave de respuestas · Versión B (${evaluacion.versionB.codigo})`,
      evaluacion.versionB,
      true,
      y,
      Math.max(mitadAlto, marco.yCuerpoFin - y - reservaAbajo - mmADiseno(2, escalaLayout)),
    );
  } else if (!conB) {
    y = dibujarTablaVersionUnica(
      `Clave de respuestas (${evaluacion.versionA.codigo})`,
      evaluacion.versionA,
      false,
      y,
      altoTotalClaves,
    );
  } else {
    // Grados orales (Transición y 1.°): mismo orden de filas -> comparativa A / B en una sola tabla
    // (en 1.° añade la columna «Pts» y la fila «Total» cuando el puntaje está activado).
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsSec}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      `Clave de respuestas comparativa (${evaluacion.versionA.codigo} y ${evaluacion.versionB!.codigo})`,
      marco.xIzq,
      y,
    );
    y += fsSec * 1.38;

    const nPreg = evaluacion.versionA.preguntas.length;
    const wNum = mmADiseno(11, escalaLayout);
    const wPts = conPts ? mmADiseno(16, escalaLayout) : 0;
    const wColA = (ancho - wNum - wPts) / 2;
    const wColB = wColA;
    const padX = mmADiseno(2.5, escalaLayout);
    const hCabTabla = mmADiseno(6.6, escalaLayout);
    const hTotalFila = conPts ? mmADiseno(6.2, escalaLayout) : 0;
    const hFilaTabla = Math.min(
      mmADiseno(8.2, escalaLayout),
      (altoTotalClaves - fsSec * 1.38 - hCabTabla - hTotalFila) / Math.max(1, nPreg),
    );
    const hTotalTabla = hCabTabla + hFilaTabla * nPreg + hTotalFila;
    const xColA = marco.xIzq + wNum;
    const xColB = xColA + wColA;
    const xColPts = xColB + wColB;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(marco.xIzq, y, ancho, hTotalTabla);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.28, escalaLayout);
    ctx.strokeRect(marco.xIzq, y, ancho, hTotalTabla);

    ctx.fillStyle = '#f2f2f2';
    ctx.fillRect(marco.xIzq, y, ancho, hCabTabla);
    ctx.beginPath();
    ctx.moveTo(marco.xIzq, y + hCabTabla);
    ctx.lineTo(marco.xDer, y + hCabTabla);
    ctx.stroke();

    const yFinCols = conPts ? y + hCabTabla + nPreg * hFilaTabla : y + hTotalTabla;
    for (const xv of [xColA, xColB]) {
      ctx.strokeStyle = '#888888';
      ctx.lineWidth = mmADiseno(0.18, escalaLayout);
      ctx.beginPath();
      ctx.moveTo(xv, y);
      ctx.lineTo(xv, yFinCols);
      ctx.stroke();
    }
    if (conPts) {
      ctx.strokeStyle = '#888888';
      ctx.lineWidth = mmADiseno(0.18, escalaLayout);
      ctx.beginPath();
      ctx.moveTo(xColPts, y);
      ctx.lineTo(xColPts, y + hTotalTabla);
      ctx.stroke();
    }

    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsChico}px ${FUENTE_FICHA}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText('#', marco.xIzq + wNum / 2, y + hCabTabla / 2 + 0.5);
    ctx.textAlign = 'left';
    ctx.fillText(`Versión A (${evaluacion.versionA.codigo})`, xColA + padX, y + hCabTabla / 2 + 0.5);
    ctx.fillText(`Versión B (${evaluacion.versionB!.codigo})`, xColB + padX, y + hCabTabla / 2 + 0.5);
    if (conPts) {
      ctx.textAlign = 'center';
      ctx.fillText('Pts', xColPts + wPts / 2, y + hCabTabla / 2 + 0.5);
    }

    for (let i = 0; i < nPreg; i++) {
      const fy = y + hCabTabla + i * hFilaTabla;
      if (i > 0) {
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = mmADiseno(0.16, escalaLayout);
        ctx.beginPath();
        ctx.moveTo(marco.xIzq, fy);
        ctx.lineTo(marco.xDer, fy);
        ctx.stroke();
      }
      const pA = evaluacion.versionA.preguntas[i];
      const pB = evaluacion.versionB!.preguntas[i];

      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsChico}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.fillText(String(pA.numero), marco.xIzq + wNum / 2, fy + hFilaTabla / 2 + 0.5);

      const pintarCelda = (texto: string, xc: number, wc: number) => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(xc + 1, fy + 1, wc - 2, hFilaTabla - 2);
        ctx.clip();
        ctx.textAlign = 'left';
        ajustarFuente(ctx, texto, 400, FUENTE_FICHA, fsChico, wc - padX * 2, 8.5);
        ctx.fillText(texto, xc + padX, fy + hFilaTabla / 2 + 0.5);
        ctx.restore();
      };

      const txtA = pA.filaIcono ? `${pA.filaIcono}: ${pA.respuestaTexto}` : pA.respuestaTexto;
      const txtB = pB.filaIcono ? `${pB.filaIcono}: ${pB.respuestaTexto}` : pB.respuestaTexto;
      pintarCelda(txtA, xColA, wColA);
      pintarCelda(txtB, xColB, wColB);

      if (conPts) {
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${fsChico}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.fillText(formatearPuntos(pA.puntos), xColPts + wPts / 2, fy + hFilaTabla / 2 + 0.5);
      }
    }

    if (conPts) {
      const fyTot = y + hCabTabla + nPreg * hFilaTabla;
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = mmADiseno(0.24, escalaLayout);
      ctx.beginPath();
      ctx.moveTo(marco.xIzq, fyTot);
      ctx.lineTo(marco.xDer, fyTot);
      ctx.stroke();

      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsChico}px ${FUENTE_FICHA}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';
      ctx.fillText('Total:', xColPts - mmADiseno(2.8, escalaLayout), fyTot + hTotalFila / 2 + 0.5);
      ctx.textAlign = 'center';
      ctx.fillText(evaluacion.escalaEtiqueta, xColPts + wPts / 2, fyTot + hTotalFila / 2 + 0.5);
    }

    y += hTotalTabla + mmADiseno(4, escalaLayout);
  }

  // 2B) REGLA DE CARITAS EN TRANSICIÓN (caritas >= 12 mm, color o -gris según ahorrarTinta, sin filtros)
  if (tieneReglaCaritas && evaluacion.reglaCaritas && y + mmADiseno(20, escalaLayout) <= marco.yCuerpoFin) {
    const regla = evaluacion.reglaCaritas;
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsSec}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Valoración con caritas (${regla.totalPreguntas} preguntas en total)`, marco.xIzq, y);
    y += fsSec * 1.32;

    const tamCarita = mmADiseno(12.2, escalaLayout);
    const padY = mmADiseno(2.2, escalaLayout);
    const padX = mmADiseno(2.6, escalaLayout);
    const hCaja = tamCarita + padY * 2;
    const wCol = ancho / 3;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(marco.xIzq, y, ancho, hCaja);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.28, escalaLayout);
    ctx.strokeRect(marco.xIzq, y, ancho, hCaja);

    const rutas = rutasCaritasValoracion(evaluacion.ahorrarTinta);
    const nivelesCarita = [
      {
        ruta: rutas.logro,
        titulo: 'Lo logró',
        rango: formatearRangoAciertos(regla.logroMin, regla.totalPreguntas),
      },
      {
        ruta: rutas.proceso,
        titulo: 'En proceso',
        rango: formatearRangoAciertos(regla.procesoMin, regla.procesoMax),
      },
      {
        ruta: rutas.apoyo,
        titulo: 'Necesita apoyo',
        rango: formatearRangoAciertos(0, regla.apoyoMax),
      },
    ];

    nivelesCarita.forEach((niv, idx) => {
      const xCol = marco.xIzq + idx * wCol;
      if (idx > 0) {
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = mmADiseno(0.18, escalaLayout);
        ctx.beginPath();
        ctx.moveTo(xCol, y);
        ctx.lineTo(xCol, y + hCaja);
        ctx.stroke();
      }

      const img = imagenes.get(niv.ruta);
      if (img) {
        dibujarImagenAjustada(ctx, img, xCol + padX, y + padY, tamCarita, tamCarita, false);
      }

      const xTxt = xCol + padX + tamCarita + mmADiseno(2.4, escalaLayout);
      const wTxt = Math.max(30, wCol - (xTxt - xCol) - mmADiseno(2, escalaLayout));
      const yMid = y + hCaja / 2;

      ctx.fillStyle = '#111111';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ajustarFuente(ctx, niv.titulo, 400, FUENTE_FICHA, fsTxt, wTxt, 9);
      ctx.fillText(niv.titulo, xTxt, yMid - fsChico * 0.72);

      ctx.fillStyle = '#444444';
      ajustarFuente(ctx, niv.rango, 400, FUENTE_FICHA, fsChico, wTxt, 8.5);
      ctx.fillText(niv.rango, xTxt, yMid + fsChico * 0.72);
    });

    y += hCaja + mmADiseno(3.5, escalaLayout);
  }

  // 3) CRITERIOS PARA RESPUESTA CORTA (si hay)
  const abiertas = evaluacion.versionA.preguntas.filter(
    (p): p is PreguntaEvalRespuestaCorta => p.tipo === 'respuesta-corta',
  );
  if (abiertas.length > 0 && y + mmADiseno(14, escalaLayout) < marco.yCuerpoFin) {
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsSec}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Criterios para respuesta corta', marco.xIzq, y);
    y += fsSec * 1.32;

    ctx.font = `400 ${fsChico}px ${FUENTE_FICHA}`;
    for (const ab of abiertas) {
      const pEnB = usarTablasSeparadas
        ? evaluacion.versionB?.preguntas.find((pb) => pb.idBase === ab.idBase)
        : undefined;
      const etiquetaP = pEnB && pEnB.numero !== ab.numero
        ? `Pregunta A#${ab.numero} / B#${pEnB.numero}`
        : ab.filaIcono
          ? ab.filaIcono
          : `Pregunta ${ab.numero}`;
      const texto = `${etiquetaP}: ${ab.criterioDocente}`;
      const lineas = envolverTexto(ctx, texto, ancho).slice(0, 2);
      for (const lin of lineas) {
        if (y + fsChico * 1.25 > marco.yCuerpoFin) break;
        ctx.fillText(lin, marco.xIzq, y);
        y += fsChico * 1.26;
      }
    }
    y += mmADiseno(3, escalaLayout);
  }

  // 4) LISTA DE COTEJO / OBSERVACIÓN DEL DOCENTE (si el tema la trae — solo para el docente)
  if (tieneCotejo && evaluacion.casillasObservacion && y + mmADiseno(24, escalaLayout) <= marco.yCuerpoFin) {
    const cot = evaluacion.casillasObservacion;
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsSec}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Observación del docente (Hacer · registro de aula)', marco.xIzq, y);
    y += fsSec * 1.32;

    const hCab = mmADiseno(6.2, escalaLayout);
    const filasCot = cot.filas.slice(0, 4);
    const altoRest = Math.max(mmADiseno(14, escalaLayout), marco.yCuerpoFin - y - mmADiseno(1, escalaLayout));
    const hFila = Math.min(mmADiseno(7.5, escalaLayout), (altoRest - hCab) / Math.max(1, filasCot.length));
    const hTot = hCab + hFila * filasCot.length;

    const colsCot = cot.columnas.length > 0 ? cot.columnas.slice(0, 3) : ['Lo hizo', 'Todavía no'];
    const wColsCot = mmADiseno(24, escalaLayout) * colsCot.length;
    const wDesc = Math.max(80, ancho - wColsCot);
    const wCadaCol = wColsCot / colsCot.length;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(marco.xIzq, y, ancho, hTot);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = mmADiseno(0.28, escalaLayout);
    ctx.strokeRect(marco.xIzq, y, ancho, hTot);

    ctx.fillStyle = '#f2f2f2';
    ctx.fillRect(marco.xIzq, y, ancho, hCab);
    ctx.beginPath();
    ctx.moveTo(marco.xIzq, y + hCab);
    ctx.lineTo(marco.xDer, y + hCab);
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.font = `400 ${fsChico}px ${FUENTE_FICHA}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText('Actividad observada', marco.xIzq + mmADiseno(2.5, escalaLayout), y + hCab / 2 + 0.5);

    colsCot.forEach((col, ci) => {
      const xv = marco.xIzq + wDesc + ci * wCadaCol;
      ctx.strokeStyle = '#888888';
      ctx.lineWidth = mmADiseno(0.2, escalaLayout);
      ctx.beginPath();
      ctx.moveTo(xv, y);
      ctx.lineTo(xv, y + hTot);
      ctx.stroke();
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'center';
      ctx.fillText(col, xv + wCadaCol / 2, y + hCab / 2 + 0.5);
    });

    const tamBox = mmADiseno(3.4, escalaLayout);
    filasCot.forEach((filaTxt, fi) => {
      const fy = y + hCab + fi * hFila;
      if (fi > 0) {
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = mmADiseno(0.18, escalaLayout);
        ctx.beginPath();
        ctx.moveTo(marco.xIzq, fy);
        ctx.lineTo(marco.xDer, fy);
        ctx.stroke();
      }
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'left';
      ajustarFuente(ctx, filaTxt, 400, FUENTE_FICHA, fsChico, wDesc - mmADiseno(5, escalaLayout), 9);
      ctx.fillText(filaTxt, marco.xIzq + mmADiseno(2.5, escalaLayout), fy + hFila / 2 + 0.5);

      colsCot.forEach((_c, ci) => {
        const cx = marco.xIzq + wDesc + ci * wCadaCol + wCadaCol / 2;
        const cy = fy + hFila / 2;
        ctx.strokeStyle = '#222222';
        ctx.lineWidth = mmADiseno(0.26, escalaLayout);
        ctx.strokeRect(cx - tamBox / 2, cy - tamBox / 2, tamBox, tamBox);
      });
    });
  }

  ctx.restore();
  dibujarMarcoInferiorUnificado(ctx, marco, opMarco);
  return canvas;
}

// ---------------------------------------------------------------- API pública: vista previa, impresión y PDF

export type VistaEvaluacionModo = 'A' | 'B' | 'docente';

/** Renderiza una página concreta de la evaluación para la vista previa interactiva. */
export async function renderizarPaginaEvaluacion(
  evaluacion: EvaluacionGenerada,
  papel: Papel,
  vista: VistaEvaluacionModo,
  numeroPagina: number,
  apodoNino?: string,
  encabezado?: EncabezadoInstitucional,
  dpi = 140,
): Promise<HTMLCanvasElement> {
  const formato = formatoDeEvaluacion(papel);
  const [imagenes, firmaImg] = await Promise.all([
    precargarImagenesEval(evaluacion, encabezado),
    cargarFirmaGris(),
    prepararFuentes(),
  ]);
  const geo = geometriaHoja(formato, dpi);
  const celda = geo.celdas[0];

  if (vista === 'docente') {
    return pintarPaginaDocenteEval(evaluacion, imagenes, encabezado, celda, formato, firmaImg);
  }
  const version = vista === 'B' && evaluacion.versionB ? evaluacion.versionB : evaluacion.versionA;
  const pag = Math.max(1, Math.min(version.totalPaginas, numeroPagina));
  return pintarPaginaEstudianteEval(evaluacion, version, pag, imagenes, apodoNino, encabezado, celda, formato, firmaImg);
}

/** Genera las imágenes JPEG listas para `window.print()` (página por página liberando cada lienzo). */
export async function renderizarEvaluacionParaImpresion(
  evaluacion: EvaluacionGenerada,
  papel: Papel,
  apodos: (string | undefined)[],
  modoSalida: ModoSalidaEval,
  encabezado?: EncabezadoInstitucional,
): Promise<{ paginas: string[]; anchoPt: number; altoPt: number }> {
  const formato = formatoDeEvaluacion(papel);
  const copias = asignarVersionesPorApodo(apodos, evaluacion, modoSalida);
  const dpi = dpiExportacion();

  const [imagenes, firmaImg] = await Promise.all([
    precargarImagenesEval(evaluacion, encabezado),
    cargarFirmaGris(),
    prepararFuentes(),
  ]);

  const geo = geometriaHoja(formato, dpi);
  const celda = geo.celdas[0];
  const paginas: string[] = [];

  for (const copia of copias) {
    for (let p = 1; p <= copia.version.totalPaginas; p++) {
      const canvas = pintarPaginaEstudianteEval(
        evaluacion,
        copia.version,
        p,
        imagenes,
        copia.apodo,
        encabezado,
        celda,
        formato,
        firmaImg,
      );
      paginas.push(canvas.toDataURL('image/jpeg', 0.92));
      liberarCanvas(canvas);
    }
  }

  if (evaluacion.incluirRespuestas) {
    const canvasDoc = pintarPaginaDocenteEval(evaluacion, imagenes, encabezado, celda, formato, firmaImg);
    paginas.push(canvasDoc.toDataURL('image/jpeg', 0.92));
    liberarCanvas(canvasDoc);
  }

  return { paginas, anchoPt: geo.ptAncho, altoPt: geo.ptAlto };
}

/** Exporta la evaluación en PDF descargable (la hoja del docente siempre sale UNA sola vez al final). */
export async function descargarPdfEvaluacion(
  evaluacion: EvaluacionGenerada,
  papel: Papel,
  apodos: (string | undefined)[],
  modoSalida: ModoSalidaEval,
  nombreArchivo: string,
  encabezado?: EncabezadoInstitucional,
): Promise<void> {
  const formato = formatoDeEvaluacion(papel);
  const copias = asignarVersionesPorApodo(apodos, evaluacion, modoSalida);
  const dpi = dpiExportacion();

  const [imagenes, firmaImg] = await Promise.all([
    precargarImagenesEval(evaluacion, encabezado),
    cargarFirmaGris(),
    prepararFuentes(),
  ]);

  const geo = geometriaHoja(formato, dpi);
  const celda = geo.celdas[0];
  const paginasJpeg: Uint8Array<ArrayBuffer>[] = [];

  for (const copia of copias) {
    for (let p = 1; p <= copia.version.totalPaginas; p++) {
      const canvas = pintarPaginaEstudianteEval(
        evaluacion,
        copia.version,
        p,
        imagenes,
        copia.apodo,
        encabezado,
        celda,
        formato,
        firmaImg,
      );
      paginasJpeg.push(await canvasAJpegBytes(canvas));
      liberarCanvas(canvas);
    }
  }

  if (evaluacion.incluirRespuestas) {
    const canvasDoc = pintarPaginaDocenteEval(evaluacion, imagenes, encabezado, celda, formato, firmaImg);
    paginasJpeg.push(await canvasAJpegBytes(canvasDoc));
    liberarCanvas(canvasDoc);
  }

  const blob = empaquetarPdf(paginasJpeg, geo);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombreArchivo.endsWith('.pdf') ? nombreArchivo : `${nombreArchivo}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
