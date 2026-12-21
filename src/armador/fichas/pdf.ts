// Dibujo de las fichas: vista previa, impresión y PDF salen del mismo lienzo, así que lo que ve el docente es lo que se imprime.
// Cada hoja (carta, oficio o A4; vertical u horizontal; 1 o 2 fichas) se dibuja a 150 DPI con la fuente Didact Gothic ya cargada
// y se empaqueta en un archivo PDF 1.4 válido sin dependencias externas, que se descarga incluso sin internet.
import { NOMBRE } from '../../marca';
import { ANCHO_FIRMA_150PPP, altoFirma, cargarFirma, dibujarFirma } from '../../marca/firma';
import { FUENTE_ESCOLAR } from './fuentes';
import { casillasPorFilaCamino, geometriaHoja, escalaDeCelda, MARGEN_FICHA } from './hoja';
import { guiasDeCaracter } from './trazos';
import type { EncabezadoInstitucional, FichaGenerada, FormaClave, FormatoHoja } from './tipos';

const BASE = import.meta.env.BASE_URL;

function urlDibujo(ruta: string): string {
  if (/^(?:\/|https?:|data:)/.test(ruta)) return ruta;
  return `${BASE}${ruta}`;
}

function cargarImagen(ruta: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = urlDibujo(ruta);
  });
}

async function precargarImagenes(
  ficha: FichaGenerada,
  encabezado?: EncabezadoInstitucional,
): Promise<Map<string, HTMLImageElement>> {
  const rutas = new Set<string>([ficha.personajeRuta]);
  if (encabezado?.logoDataUrl) rutas.add(encabezado.logoDataUrl);
  if (ficha.tipo === 'trazar-numeros') {
    for (const f of ficha.filas) if (f.dibujoRuta) rutas.add(f.dibujoRuta);
  } else if (ficha.tipo === 'contar-escribir') {
    for (const it of ficha.items) if (it.dibujoRuta) rutas.add(it.dibujoRuta);
  } else if (ficha.tipo === 'sumas-restas') {
    for (const it of ficha.items) if (it.dibujoRuta) rutas.add(it.dibujoRuta);
  } else if (ficha.tipo === 'trazar-letras') {
    for (const f of ficha.filas) if (f.dibujoRuta) rutas.add(f.dibujoRuta);
  } else if (ficha.tipo === 'silaba-inicial') {
    for (const p of ficha.pares) rutas.add(p.dibujoRuta);
  } else if (ficha.tipo === 'vocabulario-ingles') {
    for (const it of ficha.items) if (it.dibujoRuta) rutas.add(it.dibujoRuta);
  } else if (ficha.tipo === 'colorear') {
    if (ficha.lamina) rutas.add(ficha.lamina.ruta);
    for (const o of ficha.objetos) rutas.add(o.ruta);
  } else if (ficha.tipo === 'relacionar') {
    for (const p of ficha.pares) if (p.izqDibujoRuta) rutas.add(p.izqDibujoRuta);
  } else if (ficha.tipo === 'completar-palabra') {
    for (const it of ficha.items) if (it.dibujoRuta) rutas.add(it.dibujoRuta);
  } else if (ficha.tipo === 'ordenar-letras') {
    for (const it of ficha.items) if (it.dibujoRuta) rutas.add(it.dibujoRuta);
  } else if (ficha.tipo === 'laberinto') {
    if (ficha.metaRuta) rutas.add(ficha.metaRuta);
  }

  const entradas = await Promise.all([...rutas].map(async (r) => [r, await cargarImagen(r)] as const));
  const mapa = new Map<string, HTMLImageElement>();
  for (const [r, img] of entradas) if (img) mapa.set(r, img);
  return mapa;
}

function dibujarImagenAjustada(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  bn: boolean,
) {
  const esc = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * esc;
  const dh = img.naturalHeight * esc;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  ctx.save();
  if (bn) ctx.filter = 'grayscale(100%) contrast(115%)';
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

function dibujarGlifoTrazo(
  ctx: CanvasRenderingContext2D,
  texto: string,
  x: number,
  y: number,
  w: number,
  h: number,
  modelo: boolean,
) {
  const yTop = y + h * 0.16;
  const yMid = y + h * 0.44;
  const yBase = y + h * 0.82;

  ctx.save();
  ctx.strokeStyle = '#bbbbbb';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, yTop);
  ctx.lineTo(x + w, yTop);
  ctx.stroke();

  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(x, yMid);
  ctx.lineTo(x + w, yMid);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.strokeStyle = '#666666';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, yBase);
  ctx.lineTo(x + w, yBase);
  ctx.stroke();

  const fontSize = Math.round(h * (texto.length > 1 ? 0.58 : 0.7));
  ctx.font = `400 ${fontSize}px 'Didact Gothic', sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const cx = x + w / 2;
  const cy = y + h * 0.78;

  if (modelo) {
    ctx.fillStyle = '#e5e5e5';
    ctx.fillText(texto, cx, cy);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.strokeText(texto, cx, cy);
    if (texto.length === 1) {
      for (const g of guiasDeCaracter(texto)) {
        const gx = x + (g.x / 100) * w;
        const gy = y + (g.y / 100) * h;
        const rad = (g.angulo * Math.PI) / 180;
        const len = h * 0.15;
        const x2 = gx + Math.cos(rad) * len;
        const y2 = gy + Math.sin(rad) * len;
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(gx, gy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 10px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(g.orden), gx, gy + 0.5);
      }
    }
  } else {
    ctx.strokeStyle = '#444444';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.strokeText(texto, cx, cy);
  }
  ctx.restore();
}

function envolverTexto(ctx: CanvasRenderingContext2D, texto: string, maxAncho: number): string[] {
  const palabras = texto.split(/\s+/);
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

function dibujarFormaClave(ctx: CanvasRenderingContext2D, forma: FormaClave, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  if (forma === 'circulo') {
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
  } else if (forma === 'cuadrado') {
    ctx.rect(cx - r, cy - r, r * 2, r * 2);
  } else if (forma === 'triangulo') {
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy + r);
    ctx.lineTo(cx - r, cy + r);
    ctx.closePath();
  } else if (forma === 'rombo') {
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
  } else {
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI / 3) * i;
      const px = cx + Math.cos(ang) * r;
      const py = cy + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }
  ctx.stroke();
  ctx.restore();
}

/** Mancha de pintura "a mano": chorro de acuarela con borde oscuro, brillo, gotas y doble trazo de crayón. */
function dibujarMancha(ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, color: string, semilla: number) {
  const pasos = 18;
  const contorno = (esc: number, fase: number, amp: number): [number, number][] => {
    const pts: [number, number][] = [];
    for (let k = 0; k < pasos; k++) {
      const ang = (k / pasos) * Math.PI * 2;
      const f = 1 + amp * Math.sin(3 * ang + semilla * 1.7 + fase) + amp * 0.7 * Math.sin(5 * ang + semilla * 0.9 + fase * 2) + amp * 0.5 * Math.sin(2 * ang + fase);
      pts.push([cx + Math.cos(ang) * rx * f * esc, cy + Math.sin(ang) * ry * f * esc]);
    }
    return pts;
  };
  const trazar = (pts: [number, number][]) => {
    const n = pts.length;
    const med = (p: [number, number], q: [number, number]): [number, number] => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const m0 = med(pts[n - 1], pts[0]);
    ctx.beginPath();
    ctx.moveTo(m0[0], m0[1]);
    for (let k = 0; k < n; k++) {
      const m = med(pts[k], pts[(k + 1) % n]);
      ctx.quadraticCurveTo(pts[k][0], pts[k][1], m[0], m[1]);
    }
    ctx.closePath();
  };
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  // Base de color
  const base = contorno(1, 0, 0.09);
  trazar(base);
  ctx.fillStyle = color;
  ctx.fill();
  // Borde de pigmento más oscuro (acuarela que se acumula en la orilla)
  ctx.save();
  trazar(base);
  ctx.clip();
  ctx.lineWidth = 14;
  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  trazar(base);
  ctx.stroke();
  // Brillo claro arriba a la izquierda
  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.beginPath();
  ctx.ellipse(cx - rx * 0.38, cy - ry * 0.42, rx * 0.38, ry * 0.2, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Doble trazo de crayón (dos pasadas desplazadas)
  ctx.strokeStyle = '#1a1a1a';
  ctx.lineWidth = 2.6;
  trazar(base);
  ctx.stroke();
  ctx.lineWidth = 1.4;
  ctx.globalAlpha = 0.55;
  trazar(contorno(1.03, 2.1, 0.09));
  ctx.stroke();
  ctx.globalAlpha = 1;
  // Gotas del mismo color, con brillo y sin contorno duro
  const gotas: [number, number, number][] = [[-1.12, -0.6, 8], [1.14, 0.55, 6.5], [1.0, -0.9, 4]];
  for (const [gx, gy, gr] of gotas) {
    ctx.beginPath();
    ctx.arc(cx + gx * rx, cy + gy * ry, gr, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
  ctx.restore();
}

/** Mayor tamaño de letra (hasta `tam`) con el que todos los textos caben en `anchoMax`. */
function tamComun(ctx: CanvasRenderingContext2D, textos: string[], peso: number, familia: string, tam: number, anchoMax: number, minimo: number): number {
  let t = Math.round(tam);
  const cabe = () => {
    ctx.font = `${peso} ${t}px ${familia}`;
    return textos.every((x) => ctx.measureText(x).width <= anchoMax);
  };
  while (t > minimo && !cabe()) t -= 2;
  return t;
}

function ajustarFuente(
  ctx: CanvasRenderingContext2D,
  texto: string,
  peso: number,
  familia: string,
  tam: number,
  anchoMax: number,
  minimo = 16,
): number {
  let t = Math.round(tam);
  ctx.font = `${peso} ${t}px ${familia}`;
  while (t > minimo && ctx.measureText(texto).width > anchoMax) {
    t -= 2;
    ctx.font = `${peso} ${t}px ${familia}`;
  }
  return t;
}

function pintarPagina(
  ficha: FichaGenerada,
  imagenes: Map<string, HTMLImageElement>,
  apodoNino: string | undefined,
  encabezado: EncabezadoInstitucional | undefined,
  celda: { w: number; h: number },
  firma: HTMLImageElement,
): HTMLCanvasElement {
  // La ficha se dibuja en unidades de diseño (ancho 1100 a 1275) y se reduce si la celda es angosta.
  const esc = escalaDeCelda(celda.w);
  const canvas = document.createElement('canvas');
  canvas.width = celda.w;
  canvas.height = celda.h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, celda.w, celda.h);
  ctx.scale(esc, esc);
  const ANCHO_PX = celda.w / esc;
  const ALTO_PX = celda.h / esc;
  const MARGEN = MARGEN_FICHA / esc;

  const anchoUtil = ANCHO_PX - MARGEN * 2;
  let y = MARGEN;

  // Encabezado (institucional si el docente lo configuró, o estándar del Cuaderno)
  const institucion = encabezado?.institucion?.trim() || '';
  const gradoGrupo = encabezado?.gradoGrupo?.trim() || ficha.gradoNombre;
  const periodo = encabezado?.periodo?.trim() || '';
  const sublinea = [gradoGrupo, periodo, ficha.materia].filter(Boolean).join(' · ');

  const imgCab = encabezado?.logoDataUrl
    ? imagenes.get(encabezado.logoDataUrl)
    : imagenes.get(ficha.personajeRuta);
  if (imgCab) {
    dibujarImagenAjustada(ctx, imgCab, MARGEN, y, 76, 76, ficha.ahorrarTinta);
  }
  const xTit = imgCab ? MARGEN + 92 : MARGEN;
  const anchoTit = ANCHO_PX - MARGEN - xTit - (ficha.conRespuestas ? 330 : 0);
  ctx.textBaseline = 'top';
  if (institucion) {
    ctx.fillStyle = '#111111';
    ajustarFuente(ctx, institucion.toUpperCase(), 800, 'Outfit, sans-serif', 22, anchoTit);
    ctx.fillText(institucion.toUpperCase(), xTit, y);
    ctx.fillStyle = '#444444';
    ajustarFuente(ctx, sublinea, 600, 'Outfit, sans-serif', 18, anchoTit);
    ctx.fillText(sublinea, xTit, y + 26);
    ctx.fillStyle = '#111111';
    ajustarFuente(ctx, ficha.titulo, 400, "'Didact Gothic', sans-serif", 30, anchoTit);
    ctx.fillText(ficha.titulo, xTit, y + 48);
  } else {
    ctx.fillStyle = '#444444';
    const cab = `${NOMBRE} · ${sublinea}`;
    ajustarFuente(ctx, cab, 600, 'Outfit, sans-serif', 19, anchoTit);
    ctx.fillText(cab, xTit, y + 4);
    ctx.fillStyle = '#111111';
    ajustarFuente(ctx, ficha.titulo, 400, "'Didact Gothic', sans-serif", 32, anchoTit);
    ctx.fillText(ficha.titulo, xTit, y + 32);
  }

  if (ficha.conRespuestas) {
    const textoSello = 'HOJA DE RESPUESTAS · DOCENTE';
    ctx.font = '700 17px Outfit, sans-serif';
    const sw = ctx.measureText(textoSello).width + 24;
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.strokeRect(ANCHO_PX - MARGEN - sw, y + 8, sw, 36);
    ctx.fillStyle = '#111111';
    ctx.fillText(textoSello, ANCHO_PX - MARGEN - sw + 12, y + 17);
  }

  y += 88;
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(MARGEN, y);
  ctx.lineTo(ANCHO_PX - MARGEN, y);
  ctx.stroke();

  // Datos: Nombre y Fecha (proporcionales al ancho de la hoja)
  y += 20;
  ctx.font = "400 22px 'Didact Gothic', sans-serif";
  ctx.fillStyle = '#111111';
  ctx.fillText('Nombre:', MARGEN, y);
  const xFinNombre = MARGEN + anchoUtil * 0.62;
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(MARGEN + 100, y + 28);
  ctx.lineTo(xFinNombre, y + 28);
  ctx.stroke();
  if (apodoNino) {
    ctx.font = "400 24px 'Didact Gothic', sans-serif";
    ctx.fillText(apodoNino, MARGEN + 112, y - 4);
  }

  ctx.font = "400 22px 'Didact Gothic', sans-serif";
  const xFecha = xFinNombre + anchoUtil * 0.03;
  ctx.fillText('Fecha:', xFecha, y);
  ctx.beginPath();
  ctx.moveTo(xFecha + 80, y + 28);
  ctx.lineTo(ANCHO_PX - MARGEN, y + 28);
  ctx.stroke();

  // Consigna
  y += 50;
  ctx.font = "400 23px 'Didact Gothic', sans-serif";
  const lineasConsigna = envolverTexto(ctx, ficha.consigna, anchoUtil - 32);
  const altoConsigna = lineasConsigna.length * 32 + 24;
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 1.8;
  ctx.strokeRect(MARGEN, y, anchoUtil, altoConsigna);
  ctx.fillStyle = '#111111';
  lineasConsigna.forEach((lin, i) => {
    ctx.fillText(lin, MARGEN + 16, y + 12 + i * 32);
  });

  y += altoConsigna + 28;
  const yFin = ALTO_PX - MARGEN - 42;
  const altoCuerpo = yFin - y;

  // Cuerpo según el tipo de ficha
  if (ficha.tipo === 'trazar-numeros') {
    const altoFila = Math.min(260, Math.floor(altoCuerpo / Math.max(1, ficha.filas.length)) - 14);
    const kFila = Math.max(0.75, Math.min(1.5, altoFila / 180));
    ficha.filas.forEach((fila, i) => {
      const fy = y + i * (altoFila + 14);
      let gx = MARGEN;
      if (ficha.conDibujos) {
        const img = fila.dibujoRuta ? imagenes.get(fila.dibujoRuta) : undefined;
        const lado = Math.min(altoFila - 24, 150);
        if (img) dibujarImagenAjustada(ctx, img, gx, fy + (altoFila - lado) / 2, lado, lado, true);
        gx += lado + 30;
      }
      const wGlifo = (fila.valor.length > 1 ? 132 : 98) * kFila;
      dibujarGlifoTrazo(ctx, fila.valor, gx, fy, wGlifo, altoFila, true);
      gx += wGlifo + 10;
      for (let r = 0; r < ficha.repeticiones; r++) {
        if (gx + wGlifo > ANCHO_PX - MARGEN) break;
        dibujarGlifoTrazo(ctx, fila.valor, gx, fy, wGlifo, altoFila, false);
        gx += wGlifo + 10;
      }
      if (ficha.renglonLibre && gx + 80 < ANCHO_PX - MARGEN) {
        ctx.strokeStyle = '#777777';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(gx, fy + altoFila * 0.82);
        ctx.lineTo(ANCHO_PX - MARGEN, fy + altoFila * 0.82);
        ctx.stroke();
      }
    });
  } else if (ficha.tipo === 'contar-escribir') {
    const cols = 2;
    const filas = Math.ceil(ficha.items.length / cols);
    const gap = 24;
    const wCaja = (anchoUtil - gap) / cols;
    const hCaja = Math.min(420, (altoCuerpo - gap * (filas - 1)) / Math.max(1, filas));
    ficha.items.forEach((it, idx) => {
      const col = idx % cols;
      const fil = Math.floor(idx / cols);
      const cx = MARGEN + col * (wCaja + gap);
      const cy = y + fil * (hCaja + gap);
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, cy, wCaja, hCaja);

      const areaW = wCaja - 140;
      const porFila = it.cantidad > 6 ? 4 : 3;
      const filasDib = Math.ceil(it.cantidad / porFila);
      const tamIcono = Math.min(150, Math.floor((areaW - 24) / porFila) - 6, Math.floor((hCaja - 24) / Math.max(1, filasDib)) - 6);
      const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
      for (let k = 0; k < it.cantidad; k++) {
        const dc = k % porFila;
        const df = Math.floor(k / porFila);
        const ix = cx + 16 + dc * (tamIcono + 6);
        const iy = cy + 16 + df * (tamIcono + 6);
        if (ficha.conDibujos && img) {
          dibujarImagenAjustada(ctx, img, ix, iy, tamIcono, tamIcono, true);
        } else {
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(ix + tamIcono / 2, iy + tamIcono / 2, tamIcono * 0.34, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      const bx = cx + wCaja - 112;
      const by = cy + (hCaja - 90) / 2;
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(bx, by, 90, 90);
      if (ficha.conRespuestas) {
        ctx.fillStyle = '#111111';
        ctx.font = "400 40px 'Didact Gothic', sans-serif";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(it.cantidad), bx + 45, by + 47);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
      }
    });
  } else if (ficha.tipo === 'sumas-restas') {
    if (ficha.conDibujos) {
      const hFila = Math.min(260, Math.floor(altoCuerpo / Math.max(1, ficha.items.length)) - 14);
      ficha.items.forEach((it, idx) => {
        const fy = y + idx * (hFila + 14);
        ctx.strokeStyle = '#888888';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(MARGEN, fy, anchoUtil, hFila);
        const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
        let dx = MARGEN + 18;
        const tam = Math.min(86, Math.max(44, hFila * 0.42), (anchoUtil - 420) / Math.max(1, it.a + (it.signo === '+' ? it.b : 0)) - 6);
        for (let k = 0; k < it.a; k++) {
          if (img) dibujarImagenAjustada(ctx, img, dx, fy + (hFila - tam) / 2, tam, tam, true);
          if (it.signo === '-' && k >= it.a - it.b) {
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(dx + 4, fy + (hFila - tam) / 2 + 4);
            ctx.lineTo(dx + tam - 4, fy + (hFila + tam) / 2 - 4);
            ctx.stroke();
          }
          dx += tam + 6;
        }
        if (it.signo === '+') {
          ctx.fillStyle = '#111111';
          ctx.font = "400 34px 'Didact Gothic', sans-serif";
          ctx.fillText('+', dx + 4, fy + hFila / 2 - 20);
          dx += 38;
          for (let k = 0; k < it.b; k++) {
            if (img) dibujarImagenAjustada(ctx, img, dx, fy + (hFila - tam) / 2, tam, tam, true);
            dx += tam + 6;
          }
        }
        ctx.fillStyle = '#111111';
        ctx.font = "400 34px 'Didact Gothic', sans-serif";
        ctx.fillText(`${it.a} ${it.signo} ${it.b} =`, ANCHO_PX - MARGEN - 270, fy + hFila / 2 - 20);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(ANCHO_PX - MARGEN - 86, fy + (hFila - 64) / 2, 68, 64);
        if (ficha.conRespuestas) {
          ctx.textAlign = 'center';
          ctx.fillText(String(it.resultado), ANCHO_PX - MARGEN - 52, fy + hFila / 2 - 20);
          ctx.textAlign = 'left';
        }
      });
    } else if (ficha.formato === 'columna') {
      const cols = ficha.items.length <= 6 ? 2 : anchoUtil > 1000 ? 4 : 3;
      const filas = Math.ceil(ficha.items.length / cols);
      const wCelda = anchoUtil / cols;
      const hCelda = Math.min(330, altoCuerpo / Math.max(1, filas));
      ficha.items.forEach((it, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const cx = MARGEN + col * wCelda + wCelda / 2;
        const cy = y + fil * hCelda + 24;
        ctx.fillStyle = '#555555';
        ctx.font = "400 20px 'Didact Gothic', sans-serif";
        ctx.fillText(`${idx + 1}.`, cx - 80, cy);
        ctx.fillStyle = '#111111';
        ctx.font = "400 40px 'Didact Gothic', sans-serif";
        ctx.textAlign = 'right';
        ctx.fillText(String(it.a), cx + 45, cy);
        ctx.fillText(`${it.signo}  ${it.b}`, cx + 45, cy + 48);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx - 56, cy + 98);
        ctx.lineTo(cx + 52, cy + 98);
        ctx.stroke();
        if (ficha.conRespuestas) {
          ctx.fillText(String(it.resultado), cx + 45, cy + 106);
        }
        ctx.textAlign = 'left';
      });
    } else {
      const cols = anchoUtil > 1000 ? 2 : 1;
      const filas = Math.ceil(ficha.items.length / cols);
      const wCelda = anchoUtil / cols;
      const hCelda = Math.min(200, altoCuerpo / Math.max(1, filas));
      ficha.items.forEach((it, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const cx = MARGEN + col * wCelda + 16;
        const cy = y + fil * hCelda + 28;
        ctx.fillStyle = '#555555';
        ctx.font = "400 22px 'Didact Gothic', sans-serif";
        ctx.fillText(`${idx + 1}.`, cx, cy + 8);
        ctx.fillStyle = '#111111';
        ctx.font = "400 38px 'Didact Gothic', sans-serif";
        ctx.fillText(`${it.a}  ${it.signo}  ${it.b}  =`, cx + 46, cy);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(cx + 280, cy - 8, 84, 62);
        if (ficha.conRespuestas) {
          ctx.textAlign = 'center';
          ctx.fillText(String(it.resultado), cx + 322, cy);
          ctx.textAlign = 'left';
        }
      });
    }
  } else if (ficha.tipo === 'trazar-letras') {
    const altoFila = Math.min(260, Math.floor(altoCuerpo / Math.max(1, ficha.filas.length)) - 14);
    const kFila = Math.max(0.75, Math.min(1.5, altoFila / 180));
    ficha.filas.forEach((fila, i) => {
      const fy = y + i * (altoFila + 14);
      let gx = MARGEN;
      if (ficha.conDibujos) {
        const img = fila.dibujoRuta ? imagenes.get(fila.dibujoRuta) : undefined;
        const lado = Math.min(altoFila - 44, 150);
        if (img) dibujarImagenAjustada(ctx, img, gx, fy + 4, lado, lado, true);
        if (fila.palabraApoyo) {
          ctx.fillStyle = '#222222';
          ctx.font = "400 22px 'Didact Gothic', sans-serif";
          ctx.textAlign = 'center';
          ctx.fillText(fila.palabraApoyo, gx + lado / 2, fy + altoFila - 34);
          ctx.textAlign = 'left';
        }
        gx += lado + 30;
      }
      const wGlifo = 104 * kFila;
      const secuencia = ficha.soloMinuscula
        ? [
            { t: fila.minuscula, m: true },
            { t: fila.minuscula, m: false },
            { t: fila.minuscula, m: false },
            { t: fila.minuscula, m: false },
          ]
        : [
            { t: fila.mayuscula, m: true },
            { t: fila.minuscula, m: true },
            { t: fila.mayuscula, m: false },
            { t: fila.minuscula, m: false },
            { t: fila.minuscula, m: false },
          ];
      for (const paso of secuencia) {
        if (gx + wGlifo > ANCHO_PX - MARGEN) break;
        dibujarGlifoTrazo(ctx, paso.t, gx, fy, wGlifo, altoFila, paso.m);
        gx += wGlifo + 10;
      }
      if (ficha.renglonLibre && gx + 80 < ANCHO_PX - MARGEN) {
        ctx.strokeStyle = '#777777';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(gx, fy + altoFila * 0.82);
        ctx.lineTo(ANCHO_PX - MARGEN, fy + altoFila * 0.82);
        ctx.stroke();
      }
    });
  } else if (ficha.tipo === 'silaba-inicial') {
    const n = Math.max(ficha.pares.length, 1);
    const hFila = Math.min(380, altoCuerpo / n);
    const yIni = y + Math.max(0, (altoCuerpo - hFila * n) / 2);
    const wLado = anchoUtil * 0.36;
    const tamImg = Math.min(hFila - 18, 340, wLado - 16);
    const xPuntoIzq = MARGEN - 6 + tamImg + 26; // el punto va pegado al dibujo
    const xPuntoDer = MARGEN + anchoUtil - wLado - 26;
    const wCaja = MARGEN + anchoUtil - (xPuntoDer + 26);
    const hCaja = Math.min(hFila * 0.74, 160);
    ficha.pares.forEach((par, i) => {
      const cy = yIni + i * hFila + hFila / 2;
      const img = imagenes.get(par.dibujoRuta);
      if (img) dibujarImagenAjustada(ctx, img, MARGEN - 6, cy - tamImg / 2, tamImg, tamImg, true);
      if (ficha.conCompletar) {
        ctx.fillStyle = '#111111';
        const txt = `${ficha.conRespuestas ? par.silaba : '____'}${par.restoPalabra}`;
        const fs = ajustarFuente(ctx, txt, 400, "'Didact Gothic', sans-serif", Math.min(48, hFila * 0.28), xPuntoIzq - (MARGEN + tamImg + 40) - 20, 22);
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(txt, MARGEN + tamImg + 32, cy + fs * 0.35);
        ctx.textBaseline = 'top';
      }
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(xPuntoIzq, cy, 9, 0, Math.PI * 2);
      ctx.fill();
    });
    ficha.silabasOrdenadas.forEach((sil, j) => {
      const cy = yIni + j * hFila + hFila / 2;
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(xPuntoDer, cy, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(xPuntoDer + 26, cy - hCaja / 2, wCaja, hCaja);
      ctx.font = `400 ${Math.round(Math.min(76, hCaja * 0.55))}px 'Didact Gothic', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sil.silaba, xPuntoDer + 26 + wCaja / 2, cy + 2);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
    });
    if (ficha.conRespuestas) {
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 3;
      ficha.pares.forEach((par, i) => {
        const j = ficha.silabasOrdenadas.findIndex((x) => x.id === par.id);
        if (j < 0) return;
        ctx.beginPath();
        ctx.moveTo(xPuntoIzq, yIni + i * hFila + hFila / 2);
        ctx.lineTo(xPuntoDer, yIni + j * hFila + hFila / 2);
        ctx.stroke();
      });
    }
  } else if (ficha.tipo === 'vocabulario-ingles') {
    const n = ficha.items.length;
    if (n > 0) {
      // Las filas crecen para llenar la hoja: dibujo grande a la izquierda y la palabra a la derecha.
      const hFila = Math.min(420, altoCuerpo / n);
      const yIni = y + Math.max(0, (altoCuerpo - hFila * n) / 2);
      const wImg = Math.min(440, anchoUtil * (ficha.modo === 'trazar' ? 0.38 : 0.28));
      const tam = Math.min(hFila - 30, wImg);
      const finDerecho = MARGEN + anchoUtil;
      const dibujoDe = (it: (typeof ficha.items)[number], cy: number) => {
        const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
        if (img) {
          dibujarImagenAjustada(ctx, img, MARGEN + (wImg - tam) / 2, cy - tam / 2, tam, tam, true);
        } else {
          ctx.fillStyle = '#222222';
          ctx.font = "400 28px 'Didact Gothic', sans-serif";
          ctx.fillText(it.es || it.en, MARGEN + 16, cy - 14);
        }
      };
      ctx.textBaseline = 'alphabetic';
      if (ficha.modo === 'trazar') {
        ficha.items.forEach((it, i) => {
          const cy = yIni + i * hFila + hFila / 2;
          dibujoDe(it, cy);
          const x0 = MARGEN + wImg + 40;
          const fs = ajustarFuente(ctx, it.en, 400, "'Didact Gothic', sans-serif", Math.min(96, hFila * 0.3), finDerecho - x0, 30);
          const b1 = cy - fs * 0.15;
          const b2 = b1 + fs * 1.2;
          ctx.save();
          if (ficha.conRespuestas) {
            ctx.fillStyle = '#111111';
            ctx.fillText(it.en, x0, b1);
          } else {
            ctx.strokeStyle = '#222222';
            ctx.lineWidth = 2.6;
            ctx.setLineDash([5, 4]);
            ctx.strokeText(it.en, x0, b1);
          }
          ctx.restore();
          ctx.strokeStyle = '#777777';
          ctx.lineWidth = 1.8;
          for (const b of [b1, b2]) {
            ctx.beginPath();
            ctx.moveTo(x0, b + 12);
            ctx.lineTo(finDerecho, b + 12);
            ctx.stroke();
          }
        });
      } else {
        const derecha = ficha.ordenDerecha
          .map((id) => ficha.items.find((x) => x.id === id))
          .filter((x): x is NonNullable<typeof x> => Boolean(x));
        const xPuntoIzq = MARGEN + wImg + 26;
        const xPuntoDer = MARGEN + anchoUtil - wImg - 26;
        ficha.items.forEach((it, i) => {
          const cy = yIni + i * hFila + hFila / 2;
          dibujoDe(it, cy);
          ctx.fillStyle = '#111111';
          ctx.beginPath();
          ctx.arc(xPuntoIzq, cy, 10, 0, Math.PI * 2);
          ctx.fill();
        });
        derecha.forEach((it, j) => {
          const cy = yIni + j * hFila + hFila / 2;
          ctx.fillStyle = '#111111';
          ctx.beginPath();
          ctx.arc(xPuntoDer, cy, 10, 0, Math.PI * 2);
          ctx.fill();
          const x0 = xPuntoDer + 26; // la palabra ocupa el mismo ancho que el dibujo, en espejo
          const fs = ajustarFuente(ctx, it.en, 400, "'Didact Gothic', sans-serif", Math.min(72, hFila * 0.26), finDerecho - x0 - 8, 28);
          ctx.textAlign = 'center';
          const xc = x0 + (finDerecho - x0) / 2;
          ctx.save();
          if (ficha.modo === 'trazar-unir' && !ficha.conRespuestas) {
            ctx.strokeStyle = '#222222';
            ctx.lineWidth = 2.6;
            ctx.setLineDash([5, 4]);
            ctx.strokeText(it.en, xc, cy + fs * 0.35);
          } else {
            ctx.fillStyle = '#111111';
            ctx.fillText(it.en, xc, cy + fs * 0.35);
          }
          ctx.restore();
        });
        if (ficha.conRespuestas) {
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 3;
          ficha.items.forEach((it, i) => {
            const j = derecha.findIndex((d) => d.id === it.id);
            if (j < 0) return;
            ctx.beginPath();
            ctx.moveTo(xPuntoIzq, yIni + i * hFila + hFila / 2);
            ctx.lineTo(xPuntoDer, yIni + j * hFila + hFila / 2);
            ctx.stroke();
          });
        }
      }
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
    }
  } else if (ficha.tipo === 'dibujar-guia') {
    const dibujarCuadricula = (
      ox: number,
      oy: number,
      lado: number,
      tam: number,
      segs: [number, number, number, number][],
      espejo: boolean,
      mostrarEspejo: boolean,
    ) => {
      const paso = lado / tam;
      ctx.strokeStyle = '#bbbbbb';
      ctx.lineWidth = 1.5;
      for (let i = 0; i <= tam; i++) {
        ctx.beginPath();
        ctx.moveTo(ox + i * paso, oy);
        ctx.lineTo(ox + i * paso, oy + lado);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ox, oy + i * paso);
        ctx.lineTo(ox + lado, oy + i * paso);
        ctx.stroke();
      }
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(ox, oy, lado, lado);
      if (espejo) {
        ctx.save();
        ctx.setLineDash([10, 8]);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ox + lado / 2, oy);
        ctx.lineTo(ox + lado / 2, oy + lado);
        ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      for (const [x1, y1, x2, y2] of segs) {
        ctx.beginPath();
        ctx.moveTo(ox + x1 * paso, oy + y1 * paso);
        ctx.lineTo(ox + x2 * paso, oy + y2 * paso);
        ctx.stroke();
      }
      if (espejo && mostrarEspejo) {
        ctx.save();
        ctx.strokeStyle = '#555555';
        ctx.setLineDash([8, 6]);
        for (const [x1, y1, x2, y2] of segs) {
          ctx.beginPath();
          ctx.moveTo(ox + (tam - x1) * paso, oy + y1 * paso);
          ctx.lineTo(ox + (tam - x2) * paso, oy + y2 * paso);
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    if (ficha.modo === 'cuadricula') {
      // Se elige la disposición que dé la cuadrícula más grande: lado a lado o modelo arriba y copia abajo.
      const ladoJuntas = Math.min(Math.floor((anchoUtil - 48) / 2), altoCuerpo - 80);
      const ladoApiladas = Math.min(anchoUtil * 0.85, (altoCuerpo - 130) / 2);
      const apilar = ladoApiladas > ladoJuntas * 1.15;
      ctx.fillStyle = '#444444';
      ctx.font = "400 24px 'Didact Gothic', sans-serif";
      if (apilar) {
        // Hoja alta: el modelo arriba y la cuadrícula para copiar abajo
        const lado = Math.min(anchoUtil * 0.85, (altoCuerpo - 130) / 2);
        const ox = MARGEN + (anchoUtil - lado) / 2;
        ctx.fillText('Modelo', ox, y + 4);
        dibujarCuadricula(ox, y + 40, lado, ficha.tamCuadricula, ficha.segmentos, false, false);
        ctx.fillText('Ahora tú', ox, y + 40 + lado + 24);
        dibujarCuadricula(ox, y + 40 + lado + 60, lado, ficha.tamCuadricula, ficha.conRespuestas ? ficha.segmentos : [], false, false);
      } else {
        const lado = Math.min(Math.floor((anchoUtil - 48) / 2), altoCuerpo - 80);
        const yG = y + Math.max(48, (altoCuerpo - lado) / 2);
        ctx.fillText('Modelo', MARGEN, yG - 40);
        ctx.fillText('Ahora tú', MARGEN + lado + 48, yG - 40);
        dibujarCuadricula(MARGEN, yG, lado, ficha.tamCuadricula, ficha.segmentos, false, false);
        dibujarCuadricula(MARGEN + lado + 48, yG, lado, ficha.tamCuadricula, ficha.conRespuestas ? ficha.segmentos : [], false, false);
      }
    } else if (ficha.modo === 'simetria') {
      const lado = Math.min(anchoUtil, altoCuerpo - 90);
      const ox = MARGEN + (anchoUtil - lado) / 2;
      dibujarCuadricula(ox, y + 20, lado, ficha.tamCuadricula, ficha.segmentos, true, ficha.conRespuestas);
    } else {
      const lado = Math.min(anchoUtil, altoCuerpo - 90);
      const ox = MARGEN + (anchoUtil - lado) / 2;
      const oy = y + 20;
      ctx.strokeStyle = '#888888';
      ctx.lineWidth = 2;
      ctx.strokeRect(ox, oy, lado, lado);
      if (ficha.conRespuestas && ficha.puntos.length > 1) {
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ficha.puntos.forEach((p, i) => {
          const px = ox + (p.x / 100) * lado;
          const py = oy + (p.y / 100) * lado;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.stroke();
      }
      for (const p of ficha.puntos) {
        const px = ox + (p.x / 100) * lado;
        const py = oy + (p.y / 100) * lado;
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(px, py, Math.max(7, lado * 0.009), 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `400 ${Math.max(26, Math.round(lado * 0.034))}px 'Didact Gothic', sans-serif`;
        ctx.fillText(String(p.n), px + 12, py - Math.max(26, Math.round(lado * 0.034)) - 4);
      }
    }
  } else if (ficha.tipo === 'colorear') {
    if (ficha.modo === 'lamina' && ficha.lamina) {
      const img = imagenes.get(ficha.lamina.ruta);
      if (img) dibujarImagenAjustada(ctx, img, MARGEN, y, anchoUtil, altoCuerpo - (ficha.renglonLibre ? 68 : 10), true);
    } else {
      const cols = ficha.objetos.length === 1 ? 1 : 2;
      const filas = Math.ceil(ficha.objetos.length / cols);
      const wCelda = anchoUtil / cols;
      const hCelda = altoCuerpo / Math.max(1, filas);
      ficha.objetos.forEach((o, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const img = imagenes.get(o.ruta);
        if (img) dibujarImagenAjustada(ctx, img, MARGEN + col * wCelda + 24, y + fil * hCelda + 12, wCelda - 48, hCelda - 64, true);
        ctx.fillStyle = '#111111';
        ctx.font = "400 28px 'Didact Gothic', sans-serif";
        ctx.textAlign = 'center';
        ctx.fillText(o.es, MARGEN + col * wCelda + wCelda / 2, y + (fil + 1) * hCelda - 42);
        ctx.textAlign = 'left';
      });
    }
  } else if (ficha.tipo === 'relacionar') {
    const n = ficha.pares.length;
    if (n > 0) {
      const hFila = Math.min(380, altoCuerpo / n);
      const yIni = y + Math.max(0, (altoCuerpo - hFila * n) / 2);
      // Puntos bien separados y cajas pegadas a los márgenes: se aprovecha todo el ancho de la hoja.
      const largo = ficha.modo === 'palabra-definicion';
      const wLado = anchoUtil * (largo ? 0.34 : 0.31); // mismo ancho a izquierda y derecha: la hoja queda simétrica
      const xIzqFin = MARGEN + wLado;
      const xPuntoIzq = xIzqFin + 26;
      const xPuntoDer = MARGEN + anchoUtil - wLado - 26;
      const xPuntosIzq: number[] = [];
      const derecha = ficha.ordenDerecha
        .map((id) => ficha.pares.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p));

      ficha.pares.forEach((par, i) => {
        const cy = yIni + i * hFila + hFila / 2;
        let xPunto = xPuntoIzq; // el punto va pegado a lo que une
        if (par.izqCantidad != null) {
          const img = par.izqDibujoRuta ? imagenes.get(par.izqDibujoRuta) : undefined;
          const areaW = xIzqFin - MARGEN - 16;
          const colsCant = par.izqCantidad > 6 ? 6 : Math.min(4, par.izqCantidad);
          const filasCant = Math.ceil(par.izqCantidad / colsCant);
          const tam = Math.min(120, areaW / colsCant - 8, (hFila - 24) / filasCant - 8);
          const x0 = MARGEN - 4;
          xPunto = x0 + colsCant * (tam + 8) - 8 + 26;
          const y0 = cy - (filasCant * (tam + 8) - 8) / 2;
          for (let k = 0; k < par.izqCantidad; k++) {
            const c = k % colsCant;
            const f = Math.floor(k / colsCant);
            const ix = x0 + c * (tam + 8);
            const iy = y0 + f * (tam + 8);
            if (img) {
              dibujarImagenAjustada(ctx, img, ix, iy, tam, tam, true);
            } else {
              ctx.fillStyle = '#111111';
              ctx.beginPath();
              ctx.arc(ix + tam / 2, iy + tam / 2, tam * 0.34, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        } else if (par.izqDibujoRuta && !par.izqTexto) {
          const img = imagenes.get(par.izqDibujoRuta);
          const tam = Math.min(hFila - 18, 360, xIzqFin - MARGEN - 16);
          if (img) dibujarImagenAjustada(ctx, img, MARGEN - 6, cy - tam / 2, tam, tam, true);
          xPunto = MARGEN - 6 + tam + 26;
        } else {
          xPunto = MARGEN + (xIzqFin - MARGEN - 16) + 8 + 26;
          const wBox = xIzqFin - MARGEN - 16;
          const hBox = Math.min(hFila * 0.74, 170);
          ctx.strokeStyle = '#222222';
          ctx.lineWidth = 2.2;
          ctx.strokeRect(MARGEN, cy - hBox / 2, wBox + 8, hBox);
          ctx.fillStyle = '#111111';
          const txt = par.izqTexto ?? '';
          const fs = ajustarFuente(ctx, txt, 400, "'Didact Gothic', sans-serif", Math.min(64, hBox * 0.5), wBox - 28, 20);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText(txt, MARGEN + 4 + wBox / 2, cy + fs * 0.35);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
        }
        ctx.fillStyle = '#111111';
        ctx.beginPath();
        xPuntosIzq[i] = xPunto;
        ctx.arc(xPunto, cy, 10, 0, Math.PI * 2);
        ctx.fill();
      });

      derecha.forEach((par, j) => {
        const cy = yIni + j * hFila + hFila / 2;
        ctx.fillStyle = '#111111';
        ctx.beginPath();
        ctx.arc(xPuntoDer, cy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#222222';
        ctx.lineWidth = 2.2;
        const wDer = MARGEN + anchoUtil - (xPuntoDer + 26);
        const hDer = Math.min(hFila * 0.78, 180);
        ctx.strokeRect(xPuntoDer + 26, cy - hDer / 2, wDer, hDer);
        ctx.fillStyle = '#111111';
        if (ficha.modo === 'palabra-definicion') {
          ctx.font = `400 ${Math.round(Math.min(30, hDer * 0.24))}px 'Didact Gothic', sans-serif`;
          const lineas = envolverTexto(ctx, par.derTexto, wDer - 28);
          const paso = Math.min(34, (hDer - 16) / Math.max(1, lineas.length));
          lineas.slice(0, 3).forEach((lin, li) => {
            ctx.fillText(lin, xPuntoDer + 40, cy - (lineas.slice(0, 3).length * paso) / 2 + 6 + li * paso);
          });
        } else {
          const fs = ajustarFuente(ctx, par.derTexto, 400, "'Didact Gothic', sans-serif", Math.min(72, hDer * 0.52), wDer - 30, 20);
          ctx.textBaseline = 'alphabetic';
          ctx.textAlign = 'center';
          ctx.fillText(par.derTexto, xPuntoDer + 26 + wDer / 2, cy + fs * 0.35);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
        }
      });

      if (ficha.conRespuestas) {
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 3;
        ficha.pares.forEach((par, i) => {
          const j = derecha.findIndex((d) => d.id === par.id);
          if (j < 0) return;
          ctx.beginPath();
          ctx.moveTo(xPuntosIzq[i] ?? xPuntoIzq, yIni + i * hFila + hFila / 2);
          ctx.lineTo(xPuntoDer, yIni + j * hFila + hFila / 2);
          ctx.stroke();
        });
      }
    }
  } else if (ficha.tipo === 'secuencia-numerica') {
    if (ficha.modo === 'anterior-siguiente') {
      const cols = anchoUtil > 1000 ? 2 : 1;
      const filas = Math.ceil(ficha.anteriorSiguiente.length / cols);
      const gapCol = 40;
      const wCol = (anchoUtil - gapCol * (cols - 1)) / cols;
      const hFila = Math.min(240, altoCuerpo / Math.max(1, filas));
      const yIni = y + Math.max(0, (altoCuerpo - hFila * filas) / 2);
      const hBox = Math.min(hFila * 0.62, 130);
      ficha.anteriorSiguiente.forEach((it, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const ox = MARGEN + col * (wCol + gapCol);
        const oy = yIni + fil * hFila + (hFila - hBox) / 2;
        const wBox = (wCol - 24) / 3;
        [
          { val: ficha.conRespuestas ? it.anterior : '', centro: false },
          { val: it.centro, centro: true },
          { val: ficha.conRespuestas ? it.siguiente : '', centro: false },
        ].forEach((b, bi) => {
          const bx = ox + bi * (wBox + 12);
          ctx.save();
          if (b.centro) {
            ctx.fillStyle = '#ececec';
            ctx.fillRect(bx, oy, wBox, hBox);
          } else {
            ctx.setLineDash([7, 5]);
          }
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.6;
          ctx.strokeRect(bx, oy, wBox, hBox);
          ctx.restore();
          if (b.val) {
            ctx.fillStyle = '#111111';
            ctx.font = `400 ${Math.round(Math.min(56, hBox * 0.42))}px 'Didact Gothic', sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(b.val, bx + wBox / 2, oy + hBox / 2 + 2);
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
          }
        });
      });
    } else if (ficha.modo === 'camino' && ficha.series[0]) {
      // Camino en zigzag: filas de casillas unidas, una de ida y otra de vuelta, hasta llenar la hoja.
      const casillas = ficha.series[0].casillas;
      const m = casillas.length;
      let porFila = casillasPorFilaCamino(anchoUtil);
      if (m < porFila * 2) porFila = Math.max(2, Math.ceil(m / 2));
      const filas = Math.ceil(m / porFila);
      const hFilaC = altoCuerpo / filas;
      const r = Math.min(100, (anchoUtil / porFila) * 0.4, hFilaC * 0.36);
      const pasoX = (anchoUtil - r * 2) / Math.max(1, porFila - 1);
      const centro = (k: number) => {
        const fi = Math.floor(k / porFila);
        const ci = k % porFila;
        const col = fi % 2 === 0 ? ci : porFila - 1 - ci;
        return { cx: MARGEN + r + col * pasoX, cy: y + hFilaC * fi + hFilaC / 2 };
      };
      ctx.save();
      ctx.strokeStyle = '#cccccc';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      for (let k = 0; k < m - 1; k++) {
        const a = centro(k);
        const b = centro(k + 1);
        ctx.beginPath();
        ctx.moveTo(a.cx, a.cy);
        ctx.lineTo(b.cx, b.cy);
        ctx.stroke();
      }
      ctx.restore();
      casillas.forEach((c, k) => {
        const { cx, cy } = centro(k);
        ctx.save();
        ctx.fillStyle = c.oculto ? '#ffffff' : '#f0f0f0';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        if (c.oculto) ctx.setLineDash([7, 5]);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (c.oculto && !ficha.conRespuestas) {
          ctx.fillStyle = '#c4c4c4';
          ctx.font = `400 ${Math.round(r * 0.62)}px 'Didact Gothic', sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', cx, cy + 2);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
        }
        if (!c.oculto || ficha.conRespuestas) {
          ctx.fillStyle = '#111111';
          ctx.font = `400 ${Math.round(r * (c.valor.length > 3 ? 0.46 : 0.62))}px 'Didact Gothic', sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(c.valor, cx, cy + 2);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
        }
      });
    } else {
      const n = Math.max(1, ficha.series.length);
      const hBloque = Math.min(400, altoCuerpo / n);
      const yIni = y + Math.max(0, (altoCuerpo - hBloque * n) / 2);
      const tren = ficha.modo === 'tren';
      const hBox = Math.min(hBloque * 0.52, 190);
      ficha.series.forEach((serie, si) => {
        const ocupado = 34 + hBox + (tren ? 34 : 0);
        const by = yIni + si * hBloque + (hBloque - ocupado) / 2;
        ctx.fillStyle = '#222222';
        ctx.font = "400 28px 'Didact Gothic', sans-serif";
        ctx.textAlign = 'right';
        ctx.fillText(serie.etiqueta, MARGEN + anchoUtil, by);
        ctx.textAlign = 'left';
        const m = serie.casillas.length;
        const gap = tren ? 22 : 16;
        const wBox = (anchoUtil - gap * (m - 1)) / Math.max(1, m);
        const cy = by + 34;
        if (tren) {
          // Enganche entre vagones
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(MARGEN + wBox * 0.5, cy + hBox * 0.62);
          ctx.lineTo(MARGEN + anchoUtil - wBox * 0.5, cy + hBox * 0.62);
          ctx.stroke();
        }
        const paso = Number(String(serie.casillas[1]?.valor).replace(',', '.')) - Number(String(serie.casillas[0]?.valor).replace(',', '.'));
        if (Number.isFinite(paso) && paso !== 0 && serie.casillas.length > 1) {
          ctx.fillStyle = '#222222';
          ctx.font = "400 30px 'Didact Gothic', sans-serif";
          ctx.textAlign = 'center';
          ctx.fillText(`${paso > 0 ? '+' : ''}${paso}`, MARGEN + wBox + gap / 2, cy - 36);
          ctx.textAlign = 'left';
        }
        serie.casillas.forEach((c, ci) => {
          const bx = MARGEN + ci * (wBox + gap);
          ctx.save();
          ctx.fillStyle = c.oculto ? '#ffffff' : '#f2f2f2';
          ctx.fillRect(bx, cy, wBox, hBox);
          if (c.oculto) ctx.setLineDash([7, 5]);
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.8;
          ctx.strokeRect(bx, cy, wBox, hBox);
          ctx.restore();
          if (tren) {
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 2.6;
            const rr = Math.max(9, Math.min(18, wBox * 0.1));
            for (const f of [0.27, 0.73]) {
              ctx.beginPath();
              ctx.arc(bx + wBox * f, cy + hBox + rr + 2, rr, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
          }
          if (c.oculto && !ficha.conRespuestas) {
            ctx.fillStyle = '#c4c4c4';
            ctx.font = `400 ${Math.round(Math.min(72, hBox * 0.44, wBox * 0.5))}px 'Didact Gothic', sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('?', bx + wBox / 2, cy + hBox / 2 + 2);
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
          }
          if (!c.oculto || ficha.conRespuestas) {
            ctx.fillStyle = '#111111';
            ctx.font = `400 ${Math.round(Math.min(72, hBox * 0.44, wBox * 0.5))}px 'Didact Gothic', sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(c.valor, bx + wBox / 2, cy + hBox / 2 + 2);
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
          }
        });
      });
    }
  } else if (ficha.tipo === 'unir-puntos') {
    const lado = Math.min(anchoUtil, altoCuerpo - (ficha.renglonLibre ? 90 : 20));
    const ox = MARGEN + (anchoUtil - lado) / 2;
    const oy = y + 12;
    ctx.strokeStyle = '#888888';
    ctx.lineWidth = 2;
    ctx.strokeRect(ox, oy, lado, lado);
    if (ficha.conRespuestas && ficha.puntos.length > 1) {
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ficha.puntos.forEach((p, i) => {
        const px = ox + (p.x / 100) * lado;
        const py = oy + (p.y / 100) * lado;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      if (ficha.cerrada) ctx.closePath();
      ctx.stroke();
    }
    for (const p of ficha.puntos) {
      const px = ox + (p.x / 100) * lado;
      const py = oy + (p.y / 100) * lado;
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(px, py, Math.max(7, lado * 0.009), 0, Math.PI * 2);
      ctx.fill();
      const fsNum = Math.max(26, Math.round(lado * 0.034));
      ctx.font = `400 ${fsNum}px ${FUENTE_ESCOLAR}`;
      ctx.textAlign = p.x >= 50 ? 'left' : 'right';
      ctx.fillText(String(p.n), px + (p.x >= 50 ? 14 : -14), py + (p.y >= 50 ? 8 : -fsNum - 6));
    }
    ctx.textAlign = 'left';
  } else if (ficha.tipo === 'completar-palabra') {
    // Banco de sílabas / letras arriba
    const hBanco = 88;
    ctx.strokeStyle = '#222222';
    ctx.lineWidth = 2;
    ctx.strokeRect(MARGEN, y, anchoUtil, hBanco);
    const coloresChip = ['#fee2e2', '#dbeafe', '#fef9c3', '#dcfce7', '#ffedd5', '#f3e8ff'];
    const wChip = Math.min(130, (anchoUtil - 40) / Math.max(1, ficha.banco.length) - 12);
    const totalW = ficha.banco.length * (wChip + 12) - 12;
    let cx = MARGEN + (anchoUtil - totalW) / 2;
    ficha.banco.forEach((b) => {
      ctx.fillStyle = ficha.ahorrarTinta ? '#ffffff' : coloresChip[b.colorIdx % coloresChip.length];
      ctx.fillRect(cx, y + 18, wChip, 52);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, y + 18, wChip, 52);
      ctx.fillStyle = '#111111';
      ctx.font = "400 30px 'Didact Gothic', sans-serif";
      ctx.textAlign = 'center';
      ctx.fillText(b.texto, cx + wChip / 2, y + 26);
      ctx.textAlign = 'left';
      cx += wChip + 12;
    });

    const yGrid = y + hBanco + 26;
    const cols = anchoUtil > 1000 ? 2 : 1;
    const filas = Math.ceil(ficha.items.length / cols);
    const gap = 22;
    const wCaja = (anchoUtil - gap) / cols;
    const hCaja = Math.min(400, (yFin - yGrid - gap * (filas - 1)) / Math.max(1, filas));
    ficha.items.forEach((it, idx) => {
      const col = idx % cols;
      const fil = Math.floor(idx / cols);
      const bx = MARGEN + col * (wCaja + gap);
      const by = yGrid + fil * (hCaja + gap);
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, wCaja, hCaja);
      const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
      const lado = Math.min(wCaja - 40, hCaja - 110, 300);
      if (img) {
        dibujarImagenAjustada(ctx, img, bx + (wCaja - lado) / 2, by + 16, lado, lado, true);
      }
      ctx.fillStyle = '#111111';
      const huec = ficha.conRespuestas ? it.faltante : '___';
      const txtCompleto = `${it.antes}${huec}${it.despues}`;
      const fsPal = ajustarFuente(ctx, txtCompleto, 400, "'Didact Gothic', sans-serif", Math.min(56, hCaja * 0.22), wCaja - 30, 22);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(txtCompleto, bx + wCaja / 2, by + hCaja - 26 - fsPal * 0.1);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
    });
  } else if (ficha.tipo === 'colorear-clave') {
    // Clave de colores: cada entrada lleva su muestra de color junto al nombre (siempre en color, es la clave).
    const nClave = Math.max(1, ficha.clave.length);
    const colsClave = Math.min(nClave, anchoUtil > 1000 ? 4 : 3);
    const filasClave = Math.ceil(nClave / colsClave);
    const hEntrada = 112;
    const hBarra = filasClave * hEntrada + 24;
    ctx.strokeStyle = '#222222';
    ctx.lineWidth = 2;
    ctx.strokeRect(MARGEN, y, anchoUtil, hBarra);
    const wItem = (anchoUtil - 24) / colsClave;
    const wMancha = Math.min(150, wItem * 0.5);
    // Un solo tamaño de letra para todos los rótulos de la clave y del mosaico.
    const tamRotulo = tamComun(ctx, ficha.clave.map((c) => c.etiqueta), 400, "'Didact Gothic', sans-serif", 40, wMancha - 34, 18);
    const tamCelda = (lado: number) => tamComun(ctx, ficha.clave.map((c) => c.etiqueta), 400, "'Didact Gothic', sans-serif", Math.min(46, lado * 0.34), lado - 14, 14);
    ficha.clave.forEach((c, i) => {
      const ix = MARGEN + 12 + (i % colsClave) * wItem;
      const iy = y + 12 + Math.floor(i / colsClave) * hEntrada;
      const cyE = iy + hEntrada / 2;
      // Mancha de color (como un chorro de pintura) con el símbolo o la palabra encima: "esto se pinta de este color".
      const cxM = ix + wMancha / 2 + 6;
      dibujarMancha(ctx, cxM, cyE, wMancha / 2, 44, c.colorHex, i);
      ctx.fillStyle = '#111111';
      ctx.textBaseline = 'middle';
      if (c.forma) {
        dibujarFormaClave(ctx, c.forma, cxM, cyE, 26);
      } else {
        ctx.font = `400 ${tamRotulo}px 'Didact Gothic', sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(c.etiqueta, cxM, cyE + 2);
        ctx.textAlign = 'left';
      }
      // Flecha y nombre del color
      const xTexto = ix + wMancha + 36;
      ctx.fillStyle = '#111111';
      ajustarFuente(ctx, c.colorNombre, 400, "'Didact Gothic', sans-serif", 30, ix + wItem - xTexto - 6, 16);
      ctx.fillText(c.colorNombre, xTexto, cyE + 2);
      ctx.textBaseline = 'top';
    });

    // Mosaico: ocupa todo el espacio que queda, con casillas cuadradas
    const yMosaico = y + hBarra + 30;
    const altoMosaico = yFin - yMosaico - (ficha.conRespuestas && ficha.figura ? 46 : 0);
    const lado = Math.min(anchoUtil / ficha.columnas, altoMosaico / ficha.filas);
    const wMosaico = lado * ficha.columnas;
    const hMosaico = lado * ficha.filas;
    const ox = MARGEN + (anchoUtil - wMosaico) / 2;
    const oy = yMosaico + (altoMosaico - hMosaico) / 2;
    if (ficha.conRespuestas && ficha.figura) {
      ctx.fillStyle = '#111111';
      ctx.font = "400 30px 'Didact Gothic', sans-serif";
      ctx.textAlign = 'center';
      ctx.fillText(`Figura que aparece: ${ficha.figura}`, MARGEN + anchoUtil / 2, oy + hMosaico + 12);
      ctx.textAlign = 'left';
    }
    ficha.celdas.forEach((claveIdx, idx) => {
      const col = idx % ficha.columnas;
      const fil = Math.floor(idx / ficha.columnas);
      const entrada = ficha.clave[claveIdx] ?? ficha.clave[0];
      const cx = ox + col * lado;
      const cy = oy + fil * lado;
      if (ficha.conRespuestas) {
        ctx.fillStyle = `${entrada.colorHex}88`;
        ctx.fillRect(cx, cy, lado, lado);
      }
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(cx, cy, lado, lado);
      if (entrada.forma) {
        dibujarFormaClave(ctx, entrada.forma, cx + lado / 2, cy + lado / 2, lado * 0.3);
      } else {
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${tamCelda(lado)}px 'Didact Gothic', sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(entrada.etiqueta, cx + lado / 2, cy + lado / 2 + 2);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
      }
    });
  } else if (ficha.tipo === 'sopa-letras') {
    const n = ficha.tam;
    const nPal = ficha.palabras.length;
    const colsLista = anchoUtil > 1000 ? 3 : 2;
    const filasLista = Math.ceil(nPal / colsLista);
    const hFilaLista = 50;
    const hLista = filasLista * hFilaLista + 28;
    const lado = Math.min(anchoUtil / n, (altoCuerpo - hLista - 24) / n);
    const ox = MARGEN + (anchoUtil - lado * n) / 2;
    const oy = y;
    ctx.save();
    ctx.strokeStyle = '#9a9a9a';
    ctx.lineWidth = 1.4;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo(ox + i * lado, oy); ctx.lineTo(ox + i * lado, oy + n * lado); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, oy + i * lado); ctx.lineTo(ox + n * lado, oy + i * lado); ctx.stroke();
    }
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 3.2;
    ctx.strokeRect(ox, oy, n * lado, n * lado);
    ctx.restore();
    if (ficha.conRespuestas) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineWidth = lado * 0.7;
      ctx.strokeStyle = 'rgba(0,0,0,0.2)';
      for (const p of ficha.palabras) {
        const len = p.texto.length;
        ctx.beginPath();
        ctx.moveTo(ox + (p.c + 0.5) * lado, oy + (p.r + 0.5) * lado);
        ctx.lineTo(ox + (p.c + p.dc * (len - 1) + 0.5) * lado, oy + (p.r + p.dr * (len - 1) + 0.5) * lado);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${Math.round(lado * 0.58)}px 'Didact Gothic', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) ctx.fillText(ficha.grilla[r][c], ox + (c + 0.5) * lado, oy + (r + 0.5) * lado + 2);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    // Lista de palabras para buscar
    const yLista = oy + n * lado + 26;
    const wCol = anchoUtil / colsLista;
    ficha.palabras.forEach((p, i) => {
      const col = Math.floor(i / filasLista);
      const fil = i % filasLista;
      const lx = MARGEN + col * wCol + 12;
      const ly = yLista + fil * hFilaLista;
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(lx, ly + 6, 28, 28);
      ctx.fillStyle = '#111111';
      ajustarFuente(ctx, p.texto.toUpperCase(), 400, "'Didact Gothic', sans-serif", 32, wCol - 70, 18);
      ctx.fillText(p.texto.toUpperCase(), lx + 44, ly + 4);
    });
  } else if (ficha.tipo === 'laberinto') {
    const { columnas, filas } = ficha;
    const lado = Math.min(anchoUtil / columnas, (altoCuerpo - 10) / filas);
    const ox = MARGEN + (anchoUtil - lado * columnas) / 2;
    const oy = y + (altoCuerpo - 10 - lado * filas) / 2;
    const centro = (k: number) => ({ x: ox + ((k % columnas) + 0.5) * lado, y: oy + (Math.floor(k / columnas) + 0.5) * lado });
    if (ficha.conRespuestas) {
      ctx.save();
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.lineWidth = Math.max(6, lado * 0.22);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ficha.camino.forEach((k, i) => { const p = centro(k); if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = Math.max(4, Math.min(8, lado * 0.09));
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let k = 0; k < columnas * filas; k++) {
      const x0 = ox + (k % columnas) * lado;
      const y0 = oy + Math.floor(k / columnas) * lado;
      const m = ficha.muros[k];
      // Entrada (arriba a la izquierda) y salida (abajo a la derecha) quedan abiertas hacia afuera.
      if (m & 1 && k !== 0) { ctx.moveTo(x0, y0); ctx.lineTo(x0 + lado, y0); }
      if (m & 8) { ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + lado); }
      if (m & 2 && k !== columnas * filas - 1) { ctx.moveTo(x0 + lado, y0); ctx.lineTo(x0 + lado, y0 + lado); }
      if (m & 4) { ctx.moveTo(x0, y0 + lado); ctx.lineTo(x0 + lado, y0 + lado); }
    }
    ctx.stroke();
    ctx.restore();
    const ini = centro(0);
    const fin = centro(columnas * filas - 1);
    const imgIni = imagenes.get(ficha.personajeRuta);
    if (imgIni) dibujarImagenAjustada(ctx, imgIni, ini.x - lado * 0.45, ini.y - lado * 0.45, lado * 0.9, lado * 0.9, ficha.ahorrarTinta);
    const imgMeta = ficha.metaRuta ? imagenes.get(ficha.metaRuta) : undefined;
    if (imgMeta) dibujarImagenAjustada(ctx, imgMeta, fin.x - lado * 0.45, fin.y - lado * 0.45, lado * 0.9, lado * 0.9, true);
    ctx.fillStyle = '#111111';
    ctx.font = "400 26px 'Didact Gothic', sans-serif";
    ctx.textAlign = 'left';
    ctx.fillText('ENTRADA', ox, oy - 2 < y ? y : oy - 30);
    ctx.textAlign = 'right';
    ctx.fillText('META', ox + columnas * lado, oy + filas * lado + 4);
    ctx.textAlign = 'left';
  } else if (ficha.tipo === 'ordenar-letras') {
    const n = Math.max(1, ficha.items.length);
    const hFila = Math.min(300, altoCuerpo / n);
    const tamImg = Math.min(hFila - 28, 200);
    ficha.items.forEach((it, i) => {
      const fy = y + i * hFila;
      ctx.strokeStyle = '#888888';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(MARGEN, fy + hFila - 4);
      ctx.lineTo(MARGEN + anchoUtil, fy + hFila - 4);
      ctx.stroke();
      const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
      if (img) dibujarImagenAjustada(ctx, img, MARGEN + 8, fy + (hFila - tamImg) / 2, tamImg, tamImg, true);
      const xIni = MARGEN + tamImg + 40;
      const wDisp = MARGEN + anchoUtil - xIni;
      const len = it.palabra.length;
      const lado = Math.min(92, (wDisp - (len - 1) * 12) / len, (hFila - 50) / 2);
      const xCentrado = xIni + (wDisp - (len * lado + (len - 1) * 12)) / 2;
      const yArriba = fy + hFila / 2 - lado - 12;
      const yAbajo = fy + hFila / 2 + 12;
      for (let k = 0; k < len; k++) {
        const bx = xCentrado + k * (lado + 12);
        // Letras revueltas (con fondo) y casillas vacías para escribir la palabra
        ctx.fillStyle = ficha.ahorrarTinta ? '#eeeeee' : '#fef9c3';
        ctx.fillRect(bx, yArriba, lado, lado);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.6;
        ctx.strokeRect(bx, yArriba, lado, lado);
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${Math.round(lado * 0.6)}px 'Didact Gothic', sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(it.revueltas[k], bx + lado / 2, yArriba + lado / 2 + 2);
        ctx.save();
        ctx.setLineDash([7, 5]);
        ctx.strokeRect(bx, yAbajo, lado, lado);
        ctx.restore();
        if (ficha.conRespuestas) ctx.fillText(it.palabra[k], bx + lado / 2, yAbajo + lado / 2 + 2);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
      }
    });
  } else if ('ejercicios' in ficha) {
    // Ejercicios de texto: partes de texto y huecos (caja o línea) en una o dos columnas.
    let yIni = y;
    if (ficha.pista) {
      ctx.fillStyle = '#444444';
      ctx.font = "400 26px 'Didact Gothic', sans-serif";
      ctx.textAlign = 'left';
      ctx.fillText(`Recuerda: ${ficha.pista}`, MARGEN, yIni);
      yIni += 52;
    }
    const cols = ficha.columnas;
    const filas = Math.max(1, Math.ceil(ficha.ejercicios.length / cols));
    const hFila = Math.min(150, (altoCuerpo - (yIni - y)) / filas);
    const wCol = anchoUtil / cols;
    ficha.ejercicios.forEach((it, idx) => {
      const col = idx % cols;
      const fila = Math.floor(idx / cols);
      const x0 = MARGEN + col * wCol;
      const cy = yIni + fila * hFila + hFila / 2;
      const hueco = it.hueco === 'caja' ? Math.min(78, hFila * 0.6) : Math.min(190, wCol * 0.3);
      const huecos = it.partes.filter((q) => q === null).length;
      const textos = it.partes.filter((q): q is string => q !== null);
      let tam = Math.min(46, Math.max(26, hFila * 0.36));
      const medir = () => {
        ctx.font = `400 ${tam}px 'Didact Gothic', sans-serif`;
        return textos.reduce((a, t) => a + ctx.measureText(t).width, 0) + (it.partes.length - 1) * 16 + huecos * hueco + 56;
      };
      while (medir() > wCol - 24 && tam > 18) tam -= 2;
      let x = x0 + 8;
      ctx.fillStyle = '#777777';
      ctx.font = "400 22px 'Didact Gothic', sans-serif";
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${idx + 1}.`, x, cy);
      x += 48;
      let k = 0;
      for (const parte of it.partes) {
        if (parte !== null) {
          ctx.fillStyle = '#111111';
          ctx.font = `400 ${tam}px 'Didact Gothic', sans-serif`;
          ctx.textAlign = 'left';
          ctx.fillText(parte, x, cy);
          x += ctx.measureText(parte).width + 16;
        } else {
          const resp = it.respuestas[k++] ?? '';
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.6;
          if (it.hueco === 'caja') {
            ctx.strokeRect(x, cy - hueco / 2, hueco, hueco);
          } else {
            ctx.beginPath();
            ctx.moveTo(x, cy + tam * 0.45);
            ctx.lineTo(x + hueco, cy + tam * 0.45);
            ctx.stroke();
          }
          if (ficha.conRespuestas) {
            ctx.fillStyle = '#1d4ed8';
            ctx.font = `400 ${Math.min(tam, it.hueco === 'caja' ? hueco * 0.62 : tam)}px 'Didact Gothic', sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(resp, x + hueco / 2, cy + (it.hueco === 'caja' ? 2 : -2));
            ctx.textAlign = 'left';
          }
          x += hueco + 16;
        }
      }
      ctx.textBaseline = 'top';
    });
  } else if (ficha.tipo === 'texto-punteado') {
    const textoActivo = (ficha.usarNombreNino && apodoNino?.trim() ? apodoNino.trim() : ficha.textoBase).slice(0, 12);
    const n = ficha.filas.length;
    const hFila = Math.min(300, altoCuerpo / Math.max(1, n));
    ficha.filas.forEach((fila, idx) => {
      const fy = y + idx * hFila;
      const yTop = fy + hFila * 0.16;
      const yMid = fy + hFila * 0.44;
      const yBase = fy + hFila * 0.8;
      ctx.save();
      ctx.strokeStyle = '#bbbbbb';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(MARGEN, yTop);
      ctx.lineTo(ANCHO_PX - MARGEN, yTop);
      ctx.stroke();

      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(MARGEN, yMid);
      ctx.lineTo(ANCHO_PX - MARGEN, yMid);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.strokeStyle = '#555555';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(MARGEN, yBase);
      ctx.lineTo(ANCHO_PX - MARGEN, yBase);
      ctx.stroke();

      const mostrar = fila.tipo !== 'libre' || ficha.conRespuestas;
      if (mostrar) {
        const tamPx = Math.round(hFila * (fila.tamano === 'grande' ? 0.52 : fila.tamano === 'mediano' ? 0.41 : 0.32));
        ctx.font = `400 ${tamPx}px ${FUENTE_ESCOLAR}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        const esModelo = fila.tipo === 'modelo' || (fila.tipo === 'libre' && ficha.conRespuestas);
        const esFantasma = fila.tipo === 'repaso' && ficha.estilo === 'fantasma';
        if (esModelo) {
          ctx.fillStyle = '#e5e5e5';
          ctx.fillText(textoActivo, ANCHO_PX / 2, yBase - 4);
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.2;
          ctx.strokeText(textoActivo, ANCHO_PX / 2, yBase - 4);
        } else if (esFantasma) {
          ctx.fillStyle = '#d0d0d0';
          ctx.fillText(textoActivo, ANCHO_PX / 2, yBase - 4);
        } else {
          ctx.strokeStyle = '#333333';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([3, 6]);
          ctx.lineCap = 'round';
          ctx.strokeText(textoActivo, ANCHO_PX / 2, yBase - 4);
        }
      }
      ctx.restore();
    });
  }

  // Pie de página
  ctx.strokeStyle = '#666666';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(MARGEN, ALTO_PX - MARGEN - 34);
  ctx.lineTo(ANCHO_PX - MARGEN, ALTO_PX - MARGEN - 34);
  ctx.stroke();
  ctx.fillStyle = '#444444';
  ctx.font = '500 18px Outfit, sans-serif';
  const pieIzq = institucion || NOMBRE;
  ctx.fillText(pieIzq, MARGEN, ALTO_PX - MARGEN - 22);
  const anchoPieIzq = ctx.measureText(pieIzq).width;
  // Firma de marca en el pie, a la derecha, con el mismo tamaño físico (30 mm) en cada ficha, también en «2 por hoja».
  // Va entre la línea del pie y el borde de la hoja, así que no quita espacio a los ejercicios.
  const anchoFirma = ANCHO_FIRMA_150PPP / esc;
  const baseFirma = ALTO_PX - MARGEN - 30 + altoFirma(anchoFirma);
  dibujarFirma(ctx, firma, ANCHO_PX - MARGEN, baseFirma, anchoFirma);
  ctx.textAlign = 'right';
  let pieDer = `Tema: ${ficha.tituloTema}`;
  const xDerPie = ANCHO_PX - MARGEN - anchoFirma - 24;
  while (pieDer.length > 12 && ctx.measureText(pieDer).width > xDerPie - MARGEN - anchoPieIzq - 30) {
    pieDer = `${pieDer.slice(0, -2).trimEnd()}…`;
  }
  ctx.fillText(pieDer, xDerPie, ALTO_PX - MARGEN - 22);
  ctx.textAlign = 'left';

  return canvas;
}

/** Pone las fichas en su lugar de la hoja (1 o 2) y marca la línea de corte cuando son 2. */
function componerHoja(celdas: HTMLCanvasElement[], formato: FormatoHoja): HTMLCanvasElement {
  const g = geometriaHoja(formato);
  const canvas = document.createElement('canvas');
  canvas.width = g.ancho;
  canvas.height = g.alto;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, g.ancho, g.alto);
  g.celdas.forEach((c, i) => ctx.drawImage(celdas[i] ?? celdas[0], c.x, c.y));
  if (g.corte) {
    ctx.save();
    ctx.strokeStyle = '#999999';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(g.corte[0], g.corte[1]);
    ctx.lineTo(g.corte[2], g.corte[3]);
    ctx.stroke();
    ctx.restore();
  }
  return canvas;
}

async function prepararFuentes() {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await Promise.all([
      document.fonts.load('400 22px \'Didact Gothic\''),
      document.fonts.load('400 40px \'Didact Gothic\''),
      document.fonts.load('400 22px \'Didact Gothic\''),
      document.fonts.load('700 30px Outfit'),
      document.fonts.load('600 22px Outfit'),
    ]).catch(() => undefined);
    await document.fonts.ready;
  }
}

/**
 * Dibuja las hojas de la ficha: una por niño (1 por hoja) o de a dos (2 por hoja).
 * Con `soloPrimera` solo dibuja la primera, que es lo que necesita la vista previa.
 */
export async function renderizarHojas(
  ficha: FichaGenerada,
  apodos: (string | undefined)[],
  formato: FormatoHoja,
  encabezado?: EncabezadoInstitucional,
  soloPrimera = false,
): Promise<HTMLCanvasElement[]> {
  await prepararFuentes();
  const imagenes = await precargarImagenes(ficha, encabezado);
  const firma = await cargarFirma('gris');
  const lista = apodos.length > 0 ? apodos : [undefined];
  const g = geometriaHoja(formato);
  const dibujar = (apodo: string | undefined, i: number) =>
    pintarPagina(ficha, imagenes, apodo, encabezado, g.celdas[i] ?? g.celdas[0], firma);
  const hojas: HTMLCanvasElement[] = [];
  if (formato.hojasPorPagina === 2) {
    if (lista.length === 1) {
      hojas.push(componerHoja([dibujar(lista[0], 0), dibujar(lista[0], 1)], formato));
    } else {
      for (let i = 0; i < lista.length; i += 2) {
        const izq = dibujar(lista[i], 0);
        const der = i + 1 < lista.length ? dibujar(lista[i + 1], 1) : dibujar(lista[i], 1);
        hojas.push(componerHoja([izq, der], formato));
        if (soloPrimera) break;
      }
    }
  } else {
    for (const apodo of lista) {
      hojas.push(componerHoja([dibujar(apodo, 0)], formato));
      if (soloPrimera) break;
    }
  }
  return hojas;
}

/** Convierte una lista de imágenes JPEG en un archivo PDF 1.4 válido del tamaño de hoja elegido. */
function empaquetarPdf(
  paginasJpeg: Uint8Array<ArrayBuffer>[],
  g: { ancho: number; alto: number; ptAncho: number; ptAlto: number },
): Blob {
  const ptW = g.ptAncho;
  const ptH = g.ptAlto;
  const pxW = g.ancho;
  const pxH = g.alto;
  const enc = new TextEncoder();
  const partes: BlobPart[] = [];
  const offsets: number[] = [0];
  let pos = 0;

  const escribir = (datos: string | Uint8Array<ArrayBuffer>) => {
    const bytes = typeof datos === 'string' ? enc.encode(datos) : datos;
    partes.push(bytes);
    pos += bytes.length;
  };

  const iniciarObj = (id: number) => {
    offsets[id] = pos;
    escribir(`${id} 0 obj\n`);
  };

  escribir('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

  const n = paginasJpeg.length;
  const idsPaginas = Array.from({ length: n }, (_, k) => `${3 + k * 3} 0 R`).join(' ');

  iniciarObj(1);
  escribir('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  iniciarObj(2);
  escribir(`<< /Type /Pages /Kids [${idsPaginas}] /Count ${n} >>\nendobj\n`);

  for (let k = 0; k < n; k++) {
    const pageId = 3 + k * 3;
    const imgId = 4 + k * 3;
    const contentId = 5 + k * 3;
    const jpg = paginasJpeg[k];
    const contenido = `q\n${ptW} 0 0 ${ptH} 0 0 cm\n/Im${k} Do\nQ\n`;

    iniciarObj(pageId);
    escribir(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ptW} ${ptH}] /Resources << /XObject << /Im${k} ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`,
    );

    iniciarObj(imgId);
    escribir(
      `<< /Type /XObject /Subtype /Image /Width ${pxW} /Height ${pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`,
    );
    escribir(jpg);
    escribir('\nendstream\nendobj\n');

    iniciarObj(contentId);
    escribir(`<< /Length ${contenido.length} >>\nstream\n${contenido}endstream\nendobj\n`);
  }

  const totalObjs = 2 + n * 3;
  const xrefPos = pos;
  escribir(`xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`);
  for (let id = 1; id <= totalObjs; id++) {
    escribir(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`);
  }
  escribir(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`);

  return new Blob(partes, { type: 'application/pdf' });
}

function canvasAJpegBytes(canvas: HTMLCanvasElement): Promise<Uint8Array<ArrayBuffer>> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) return reject(new Error('No se pudo preparar la hoja PDF.'));
        void blob.arrayBuffer().then((buf) => resolve(new Uint8Array(buf)));
      },
      'image/jpeg',
      0.92,
    );
  });
}

/** Genera y descarga el PDF con el papel y la orientación elegidos (1 por hoja o 2 por hoja). */
export async function descargarPdfFicha(
  ficha: FichaGenerada,
  apodos: (string | undefined)[],
  formato: FormatoHoja,
  encabezado?: EncabezadoInstitucional,
  apoyo?: FichaGenerada | null,
): Promise<void> {
  const hojas = await renderizarHojas(ficha, apodos, formato, encabezado);
  if (apoyo) hojas.push(...(await renderizarHojas(apoyo, [undefined], formato, encabezado)));
  const paginas: Uint8Array<ArrayBuffer>[] = [];
  for (const h of hojas) paginas.push(await canvasAJpegBytes(h));
  const blob = empaquetarPdf(paginas, geometriaHoja(formato));
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  const slug = ficha.tipo.replace(/[^a-z0-9-]+/gi, '-');
  enlace.href = url;
  enlace.download = `ficha-${slug}-${formato.papel}-${formato.orientacion}${formato.hojasPorPagina === 2 ? '-2porhoja' : ''}${ficha.conRespuestas ? '-respuestas' : ''}.pdf`;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}


// ---------------------------------------------------------------------------------------------
// Kit de la semana: una guía para el docente, la ficha de clase y la ficha de la casa en un solo PDF.
// ---------------------------------------------------------------------------------------------

export interface DatosKit {
  materia: string;
  gradoNombre: string;
  tituloTema: string;
  temasPensum: string[];
  /** Palabras del tema (inglés), más útiles para el docente que la lista del pensum. */
  palabras?: string[];
  video?: { titulo: string; url: string; guia?: string } | null;
}

const PASOS_POR_MATERIA: Record<string, string[]> = {
  Matemáticas: [
    'Inicio (5 min): muestre un objeto real o la lámina del tema y pregunte cuántos, cuáles o cómo son; deje que los niños respondan con material en la mano.',
    'Desarrollo (20 min): resuelva el primer ejercicio de la ficha en el tablero, pensando en voz alta, y luego deje que trabajen solos o en parejas.',
    'Cierre (10 min): pida a dos niños que expliquen cómo lo resolvieron; corrija con calma el error más común.',
  ],
  Español: [
    'Inicio (5 min): lea en voz alta una palabra, una rima o una frase del tema y pida que la repitan con palmas o gestos.',
    'Desarrollo (20 min): modele con un ejemplo en el tablero y deje que los niños completen la ficha a su ritmo, con apoyo cercano.',
    'Cierre (10 min): comparta dos o tres respuestas en voz alta y celebre el esfuerzo de quienes terminaron.',
  ],
  Inglés: [
    'Inicio (5 min): diga las palabras del tema con gestos o imágenes y pida que las repitan en coro, sin presionar a nadie.',
    'Desarrollo (20 min): modele un ejemplo y deje que los niños completen la ficha; apoye con la lámina o el audio del tema.',
    'Cierre (10 min): juegue a decir las palabras en voz alta, por turnos, sin corregir la pronunciación de forma pública.',
  ],
  Artística: [
    'Inicio (5 min): muestre un ejemplo terminado y converse sobre colores, formas o sensaciones.',
    'Desarrollo (20 min): deje que los niños creen con libertad; circule animando y preguntando por lo que hicieron, sin corregir el trazo.',
    'Cierre (10 min): organice una pequeña galería en el salón y deje que cada niño cuente su obra.',
  ],
};

function envolverLineasKit(ctx: CanvasRenderingContext2D, texto: string, ancho: number): string[] {
  const lineas: string[] = [];
  let actual = '';
  for (const palabra of texto.split(/\s+/)) {
    const prueba = actual ? `${actual} ${palabra}` : palabra;
    if (ctx.measureText(prueba).width > ancho && actual) {
      lineas.push(actual);
      actual = palabra;
    } else actual = prueba;
  }
  if (actual) lineas.push(actual);
  return lineas;
}

function cargarImagenKit(ruta: string): Promise<HTMLImageElement | null> {
  return new Promise((ok) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => ok(null);
    img.src = ruta;
  });
}

/** Los títulos de videos.json vienen cortados a unos 70 caracteres; se quita el trozo final partido para que no quede «/ Tin». */
function limpiarTituloVideo(original: string): string {
  const t = original.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').replace(/\s{2,}/g, ' ').trim();
  if (t.length < 66) return t;
  const corte = Math.max(t.lastIndexOf(' / '), t.lastIndexOf('/ '), t.lastIndexOf(' | '), t.lastIndexOf(' - '));
  return corte > 20 ? t.slice(0, corte).replace(/[\s/|-]+$/, '') : t;
}

function rectRedondo(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function pintarGuiaDocente(datos: DatosKit, formato: FormatoHoja, encabezado?: EncabezadoInstitucional): Promise<HTMLCanvasElement> {
  const g = geometriaHoja({ ...formato, hojasPorPagina: 1 });
  const c = document.createElement('canvas');
  c.width = g.ancho;
  c.height = g.alto;
  const ctx = c.getContext('2d')!;
  const W = c.width;
  const H = c.height;
  const base = import.meta.env.BASE_URL;
  const firma = await cargarFirma('gris');
  const [banda, icoAprendo, icoTareas, icoVideos, icoLogros] = await Promise.all(
    ['banda-docente', 'casa-aprendo', 'casa-tareas', 'casa-videos', 'casa-logros'].map((n) => cargarImagenKit(`${base}marca/ui/${n}.webp`)),
  );
  ctx.fillStyle = '#fffdf7';
  ctx.fillRect(0, 0, W, H);

  // Franja del docente, la misma de la plataforma, con el título encima.
  const hBanda = Math.round(W * 0.17);
  ctx.fillStyle = '#1f3866';
  ctx.fillRect(0, 0, W, hBanda);
  if (banda) {
    const k = hBanda / banda.height;
    ctx.drawImage(banda, W - banda.width * k, 0, banda.width * k, hBanda);
  }
  const m = Math.round(W * 0.06);
  const tam = Math.round(W / 40);
  ctx.fillStyle = '#ff7aa8';
  ctx.fillRect(0, 0, Math.round(W * 0.012), hBanda);
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#ffd23f';
  ctx.font = `700 ${Math.round(tam * 0.85)}px Outfit, sans-serif`;
  ctx.fillText(`KIT DE LA SEMANA · ${datos.materia.toUpperCase()} · ${datos.gradoNombre}`, m, Math.round(hBanda * 0.16));
  ctx.fillStyle = '#ffffff';
  let fs = Math.round(tam * 2.1);
  ctx.font = `700 ${fs}px Outfit, sans-serif`;
  const anchoTitulo = W * 0.58 - m;
  while (ctx.measureText(datos.tituloTema).width > anchoTitulo && fs > tam) {
    fs -= 2;
    ctx.font = `700 ${fs}px Outfit, sans-serif`;
  }
  ctx.fillText(datos.tituloTema, m, Math.round(hBanda * 0.38));
  const inst = (encabezado as { nombre?: string; colegio?: string } | undefined);
  const nombreInst = inst?.nombre ?? inst?.colegio ?? '';
  if (nombreInst) {
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.font = `400 ${Math.round(tam * 0.7)}px 'Didact Gothic', sans-serif`;
    ctx.fillText(nombreInst, m, Math.round(hBanda * 0.72));
  }

  // Tarjetas por sección: calcomanía, título y texto. Se miden primero y la escala se ajusta para que todo quepa
  // en la hoja sin cortes y, si sobra espacio (oficio, A4), para que no quede un hueco abajo.
  interface TarjetaKit { icono: HTMLImageElement | null; color: string; titulo: string; parrafos: { t: string; menor?: boolean }[] }
  const tarjetas: TarjetaKit[] = [];
  if (datos.palabras?.length) tarjetas.push({ icono: icoAprendo, color: '#1b5e50', titulo: 'Qué trabaja este tema', parrafos: [{ t: `Palabras del tema: ${datos.palabras.slice(0, 8).join(' · ')}` }] });
  else if (datos.temasPensum.length) tarjetas.push({ icono: icoAprendo, color: '#1b5e50', titulo: 'Qué trabaja este tema', parrafos: [{ t: datos.temasPensum.slice(0, 5).join(' · ') }] });
  tarjetas.push({ icono: icoTareas, color: '#1f3866', titulo: 'La clase, en unos 35 minutos', parrafos: (PASOS_POR_MATERIA[datos.materia] ?? PASOS_POR_MATERIA['Español']).map((t) => ({ t })) });
  if (datos.video) {
    const guia = datos.video.guia && datos.video.guia.length > 190 ? `${datos.video.guia.slice(0, 187).replace(/\s+\S*$/, '')}…` : datos.video.guia;
    tarjetas.push({ icono: icoVideos, color: '#c2185b', titulo: 'Para abrir la clase (opcional)', parrafos: [{ t: limpiarTituloVideo(datos.video.titulo) }, ...(guia ? [{ t: guia }] : []), { t: datos.video.url, menor: true }] });
  }
  tarjetas.push({ icono: icoLogros, color: '#e08a00', titulo: 'Para la familia', parrafos: [{ t: `Envíe la ficha de la casa con esta nota: «Esta semana trabajamos ${datos.tituloTema.toLowerCase()}. Acompañe a su hijo o hija unos minutos, déjelo intentar solo primero y felicítelo por el esfuerzo. No importa si hay errores: lo importante es que lo intente.»` }] });

  const util = W - m * 2;
  const altoPie = Math.round(tam * 2.2);
  const arriba = hBanda + Math.round(tam * 1.2);
  const libre = H - altoPie - arriba - Math.round(tam * 1.2);
  const medir = (esc: number) => {
    const t = tam * esc;
    const px = Math.round(t * 0.9);
    const lado = Math.round(t * 3.4);
    const anchoTxt = util - lado - px * 3;
    const paso = Math.round(t * 1.3);
    const cajas = tarjetas.map((tj) => {
      const lineas: { l: string; menor: boolean }[] = [];
      for (const p of tj.parrafos) {
        ctx.font = `400 ${Math.round(t * (p.menor ? 0.68 : 0.85))}px 'Didact Gothic', sans-serif`;
        const trozos = p.menor ? [p.t] : envolverLineasKit(ctx, p.t, anchoTxt);
        for (const l of trozos) lineas.push({ l, menor: !!p.menor });
        lineas.push({ l: '', menor: false });
      }
      lineas.pop();
      const alto = Math.max(lado + px * 1.6, Math.round(t * 2.5) + lineas.length * paso + px * 1.2);
      return { lineas, alto };
    });
    const sep = Math.round(t * 0.9);
    return { t, px, lado, paso, sep, cajas, total: cajas.reduce((n, c) => n + c.alto, 0) + sep * (cajas.length - 1) };
  };
  let esc = 1.2;
  let d = medir(esc);
  while (d.total > libre && esc > 0.5) {
    esc -= 0.02;
    d = medir(esc);
  }
  // Si aun así sobra espacio, se reparte entre las tarjetas para que la hoja quede pareja.
  const sobra = Math.max(0, libre - d.total);
  const extra = Math.min(Math.round(d.t * 2.2), Math.round(sobra / Math.max(1, tarjetas.length)));
  let y = arriba + Math.round(Math.max(0, sobra - extra * tarjetas.length) / 2);
  tarjetas.forEach((tj, i) => {
    const { t, px, lado, paso } = d;
    const { lineas } = d.cajas[i];
    const alto = d.cajas[i].alto + extra;
    ctx.save();
    ctx.shadowColor = 'rgba(40,30,10,.14)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#ffffff';
    rectRedondo(ctx, m, y, util, alto, 26);
    ctx.fill();
    ctx.restore();
    ctx.save();
    rectRedondo(ctx, m, y, util, alto, 26);
    ctx.clip();
    ctx.fillStyle = tj.color;
    ctx.fillRect(m, y, Math.round(t * 0.4), alto);
    ctx.restore();
    const dy = Math.round(extra * 0.4);
    if (tj.icono) ctx.drawImage(tj.icono, m + px * 1.2, y + px * 0.9 + dy, lado, lado);
    const x0 = m + px * 1.2 + lado + px;
    ctx.textBaseline = 'top';
    ctx.fillStyle = tj.color;
    ctx.font = `700 ${Math.round(t * 1.15)}px Outfit, sans-serif`;
    ctx.fillText(tj.titulo, x0, y + px * 0.9 + dy);
    ctx.fillStyle = '#26262b';
    let yy = y + Math.round(t * 2.5) + dy;
    for (const { l, menor } of lineas) {
      ctx.font = `400 ${Math.round(t * (menor ? 0.68 : 0.85))}px 'Didact Gothic', sans-serif`;
      ctx.fillText(l, x0, yy);
      yy += paso;
    }
    y += alto + d.sep;
  });

  // Pie: línea fina, lo que trae el kit a la izquierda y la firma de marca a la derecha (reemplaza la franja con el nombre).
  const anchoFirmaKit = ANCHO_FIRMA_150PPP;
  const yPie = H - altoPie;
  ctx.strokeStyle = '#1b5e50';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(m, yPie);
  ctx.lineTo(W - m, yPie);
  ctx.stroke();
  dibujarFirma(ctx, firma, W - m, H - Math.round((altoPie - altoFirma(anchoFirmaKit)) / 2), anchoFirmaKit);
  ctx.fillStyle = '#1b5e50';
  ctx.font = `400 ${Math.round(tam * 0.7)}px 'Didact Gothic', sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.fillText('Este kit trae: esta guía, la ficha de clase y la ficha de la casa', m, H - Math.round(altoPie / 2));
  return c;
}

/** Descarga un solo PDF con la guía del docente, la ficha de clase y la ficha de la casa. */
export async function descargarKitSemana(
  fichaClase: FichaGenerada,
  fichaCasa: FichaGenerada,
  datos: DatosKit,
  formato: FormatoHoja,
  encabezado?: EncabezadoInstitucional,
  repaso?: FichaGenerada | null,
): Promise<void> {
  await prepararFuentes();
  const f1: FormatoHoja = { ...formato, hojasPorPagina: 1 };
  const hojas: HTMLCanvasElement[] = [await pintarGuiaDocente(datos, f1, encabezado)];
  if (repaso) hojas.push(...(await renderizarHojas(repaso, [undefined], f1, encabezado, true)));
  hojas.push(...(await renderizarHojas(fichaClase, [undefined], f1, encabezado, true)));
  hojas.push(...(await renderizarHojas(fichaCasa, [undefined], f1, encabezado, true)));
  const paginas: Uint8Array<ArrayBuffer>[] = [];
  for (const h of hojas) paginas.push(await canvasAJpegBytes(h));
  const blob = empaquetarPdf(paginas, geometriaHoja(f1));
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kit-semana-${datos.tituloTema.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}
