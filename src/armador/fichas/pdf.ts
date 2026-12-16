// Generador de PDF en tamaño carta (1 por hoja vertical 612 × 792 pt, o 2 por hoja horizontal 792 × 612 pt) sin dependencias externas.
// Dibuja cada hoja de la ficha sobre un lienzo a 150 DPI con la fuente Andika ya cargada y
// empaqueta las páginas en un archivo PDF 1.4 válido que se descarga directo, incluso sin internet.
import { NOMBRE } from '../../marca';
import { FUENTE_ESCOLAR } from './fuentes';
import { guiasDeCaracter } from './trazos';
import type { EncabezadoInstitucional, FichaGenerada, FormaClave, HojasPorPagina } from './tipos';

const BASE = import.meta.env.BASE_URL;
const ANCHO_PX = 1275; // 8.5 in × 150 DPI
const ALTO_PX = 1650;  // 11 in × 150 DPI
const MARGEN = 72;     // ~12 mm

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
  ctx.font = `700 ${fontSize}px Andika, sans-serif`;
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

function pintarPagina(
  ficha: FichaGenerada,
  imagenes: Map<string, HTMLImageElement>,
  apodoNino?: string,
  encabezado?: EncabezadoInstitucional,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = ANCHO_PX;
  canvas.height = ALTO_PX;
  const ctx = canvas.getContext('2d')!;

  // Fondo blanco puro para impresión limpia
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, ANCHO_PX, ALTO_PX);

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
  ctx.textBaseline = 'top';
  if (institucion) {
    ctx.fillStyle = '#111111';
    ctx.font = '800 22px Outfit, sans-serif';
    ctx.fillText(institucion.toUpperCase(), xTit, y);
    ctx.fillStyle = '#444444';
    ctx.font = '600 18px Outfit, sans-serif';
    ctx.fillText(sublinea, xTit, y + 26);
    ctx.fillStyle = '#111111';
    ctx.font = '700 30px Outfit, sans-serif';
    ctx.fillText(ficha.titulo, xTit, y + 48);
  } else {
    ctx.fillStyle = '#444444';
    ctx.font = '600 19px Outfit, sans-serif';
    ctx.fillText(`${NOMBRE} · ${sublinea}`, xTit, y + 4);
    ctx.fillStyle = '#111111';
    ctx.font = '700 32px Outfit, sans-serif';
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

  // Datos: Nombre y Fecha
  y += 20;
  ctx.font = '600 22px Outfit, sans-serif';
  ctx.fillStyle = '#111111';
  ctx.fillText('Nombre:', MARGEN, y);
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(MARGEN + 100, y + 28);
  ctx.lineTo(MARGEN + 730, y + 28);
  ctx.stroke();
  if (apodoNino) {
    ctx.font = '700 24px Andika, sans-serif';
    ctx.fillText(apodoNino, MARGEN + 112, y - 4);
  }

  ctx.font = '600 22px Outfit, sans-serif';
  ctx.fillText('Fecha:', MARGEN + 770, y);
  ctx.beginPath();
  ctx.moveTo(MARGEN + 850, y + 28);
  ctx.lineTo(ANCHO_PX - MARGEN, y + 28);
  ctx.stroke();

  // Consigna
  y += 50;
  ctx.font = '600 23px Andika, sans-serif';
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
    const altoFila = Math.min(180, Math.floor(altoCuerpo / Math.max(1, ficha.filas.length)) - 14);
    ficha.filas.forEach((fila, i) => {
      const fy = y + i * (altoFila + 14);
      let gx = MARGEN;
      if (ficha.conDibujos) {
        const img = fila.dibujoRuta ? imagenes.get(fila.dibujoRuta) : undefined;
        if (img) dibujarImagenAjustada(ctx, img, gx, fy + 8, 90, altoFila - 40, true);
        gx += 120;
      }
      const wGlifo = fila.valor.length > 1 ? 132 : 98;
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
    const hCaja = Math.min(280, (altoCuerpo - gap * (filas - 1)) / Math.max(1, filas));
    ficha.items.forEach((it, idx) => {
      const col = idx % cols;
      const fil = Math.floor(idx / cols);
      const cx = MARGEN + col * (wCaja + gap);
      const cy = y + fil * (hCaja + gap);
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, cy, wCaja, hCaja);

      const areaW = wCaja - 120;
      const porFila = it.cantidad > 6 ? 4 : 3;
      const filasDib = Math.ceil(it.cantidad / porFila);
      const tamIcono = Math.min(72, Math.floor((areaW - 24) / porFila), Math.floor((hCaja - 24) / Math.max(1, filasDib)));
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

      const bx = cx + wCaja - 92;
      const by = cy + (hCaja - 74) / 2;
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(bx, by, 74, 74);
      if (ficha.conRespuestas) {
        ctx.fillStyle = '#111111';
        ctx.font = '700 40px Andika, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(it.cantidad), bx + 37, by + 39);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
      }
    });
  } else if (ficha.tipo === 'sumas-restas') {
    if (ficha.conDibujos) {
      const hFila = Math.min(185, Math.floor(altoCuerpo / Math.max(1, ficha.items.length)) - 14);
      ficha.items.forEach((it, idx) => {
        const fy = y + idx * (hFila + 14);
        ctx.strokeStyle = '#888888';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(MARGEN, fy, anchoUtil, hFila);
        const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
        let dx = MARGEN + 18;
        const tam = 52;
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
          ctx.font = '700 34px Andika, sans-serif';
          ctx.fillText('+', dx + 4, fy + hFila / 2 - 20);
          dx += 38;
          for (let k = 0; k < it.b; k++) {
            if (img) dibujarImagenAjustada(ctx, img, dx, fy + (hFila - tam) / 2, tam, tam, true);
            dx += tam + 6;
          }
        }
        ctx.fillStyle = '#111111';
        ctx.font = '700 34px Andika, sans-serif';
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
      const cols = ficha.items.length <= 8 ? 2 : 4;
      const filas = Math.ceil(ficha.items.length / cols);
      const wCelda = anchoUtil / cols;
      const hCelda = Math.min(240, altoCuerpo / Math.max(1, filas));
      ficha.items.forEach((it, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const cx = MARGEN + col * wCelda + wCelda / 2;
        const cy = y + fil * hCelda + 24;
        ctx.fillStyle = '#555555';
        ctx.font = '600 20px Outfit, sans-serif';
        ctx.fillText(`${idx + 1}.`, cx - 80, cy);
        ctx.fillStyle = '#111111';
        ctx.font = '700 40px Andika, sans-serif';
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
      const cols = 2;
      const filas = Math.ceil(ficha.items.length / cols);
      const wCelda = anchoUtil / cols;
      const hCelda = Math.min(130, altoCuerpo / Math.max(1, filas));
      ficha.items.forEach((it, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const cx = MARGEN + col * wCelda + 16;
        const cy = y + fil * hCelda + 28;
        ctx.fillStyle = '#555555';
        ctx.font = '600 22px Outfit, sans-serif';
        ctx.fillText(`${idx + 1}.`, cx, cy + 8);
        ctx.fillStyle = '#111111';
        ctx.font = '700 38px Andika, sans-serif';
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
    const altoFila = Math.min(180, Math.floor(altoCuerpo / Math.max(1, ficha.filas.length)) - 14);
    ficha.filas.forEach((fila, i) => {
      const fy = y + i * (altoFila + 14);
      let gx = MARGEN;
      if (ficha.conDibujos) {
        const img = fila.dibujoRuta ? imagenes.get(fila.dibujoRuta) : undefined;
        if (img) dibujarImagenAjustada(ctx, img, gx, fy + 4, 96, altoFila - 32, true);
        if (fila.palabraApoyo) {
          ctx.fillStyle = '#222222';
          ctx.font = '600 20px Andika, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(fila.palabraApoyo, gx + 48, fy + altoFila - 26);
          ctx.textAlign = 'left';
        }
        gx += 126;
      }
      const wGlifo = 104;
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
    const n = ficha.pares.length;
    const hFila = Math.min(180, Math.floor(altoCuerpo / Math.max(1, n)));
    const xPuntoIzq = MARGEN + 380;
    const xPuntoDer = ANCHO_PX - MARGEN - 280;
    ficha.pares.forEach((par, i) => {
      const cy = y + i * hFila + hFila / 2;
      const img = imagenes.get(par.dibujoRuta);
      if (img) dibujarImagenAjustada(ctx, img, MARGEN + 12, cy - 62, 124, 124, true);
      if (ficha.conCompletar) {
        ctx.fillStyle = '#111111';
        ctx.font = '700 30px Andika, sans-serif';
        ctx.fillText(`${ficha.conRespuestas ? par.silaba : '____'}${par.restoPalabra}`, MARGEN + 150, cy - 18);
      }
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(xPuntoIzq, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    });
    ficha.silabasOrdenadas.forEach((s, j) => {
      const cy = y + j * hFila + hFila / 2;
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(xPuntoDer, cy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(xPuntoDer + 32, cy - 38, 170, 76);
      ctx.font = '700 38px Andika, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(s.silaba, xPuntoDer + 117, cy - 22);
      ctx.textAlign = 'left';
    });
    if (ficha.conRespuestas) {
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 3;
      ficha.pares.forEach((par, i) => {
        const j = ficha.silabasOrdenadas.findIndex((s) => s.id === par.id);
        if (j < 0) return;
        ctx.beginPath();
        ctx.moveTo(xPuntoIzq, y + i * hFila + hFila / 2);
        ctx.lineTo(xPuntoDer, y + j * hFila + hFila / 2);
        ctx.stroke();
      });
    }
  } else if (ficha.tipo === 'vocabulario-ingles') {
    const n = ficha.items.length;
    if (n > 0) {
      const hFila = Math.min(180, Math.floor(altoCuerpo / n));
      if (ficha.modo === 'trazar') {
        ficha.items.forEach((it, i) => {
          const cy = y + i * hFila + hFila / 2;
          const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
          if (img) dibujarImagenAjustada(ctx, img, MARGEN + 16, cy - 58, 116, 116, true);
          else {
            ctx.fillStyle = '#222222';
            ctx.font = '600 24px Andika, sans-serif';
            ctx.fillText(it.es || it.en, MARGEN + 16, cy - 14);
          }
          ctx.save();
          ctx.font = '700 44px Andika, sans-serif';
          if (ficha.conRespuestas) {
            ctx.fillStyle = '#111111';
            ctx.fillText(it.en, MARGEN + 170, cy - 28);
          } else {
            ctx.strokeStyle = '#333333';
            ctx.lineWidth = 1.8;
            ctx.setLineDash([4, 4]);
            ctx.strokeText(it.en, MARGEN + 170, cy - 28);
          }
          ctx.restore();
          ctx.strokeStyle = '#666666';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(MARGEN + 170, cy + 28);
          ctx.lineTo(ANCHO_PX - MARGEN, cy + 28);
          ctx.stroke();
        });
      } else {
        const derecha = ficha.ordenDerecha
          .map((id) => ficha.items.find((x) => x.id === id))
          .filter((x): x is NonNullable<typeof x> => Boolean(x));
        const xPuntoIzq = MARGEN + 220;
        const xPuntoDer = ANCHO_PX - MARGEN - 420;
        ficha.items.forEach((it, i) => {
          const cy = y + i * hFila + hFila / 2;
          const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
          if (img) dibujarImagenAjustada(ctx, img, MARGEN + 24, cy - 58, 120, 120, true);
          else {
            ctx.fillStyle = '#222222';
            ctx.font = '600 24px Andika, sans-serif';
            ctx.fillText(it.es || it.en, MARGEN + 16, cy - 14);
          }
          ctx.fillStyle = '#111111';
          ctx.beginPath();
          ctx.arc(xPuntoIzq, cy, 8, 0, Math.PI * 2);
          ctx.fill();
        });
        derecha.forEach((it, j) => {
          const cy = y + j * hFila + hFila / 2;
          ctx.fillStyle = '#111111';
          ctx.beginPath();
          ctx.arc(xPuntoDer, cy, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.save();
          ctx.font = '700 38px Andika, sans-serif';
          if (ficha.modo === 'trazar-unir' && !ficha.conRespuestas) {
            ctx.strokeStyle = '#333333';
            ctx.lineWidth = 1.8;
            ctx.setLineDash([4, 4]);
            ctx.strokeText(it.en, xPuntoDer + 32, cy - 22);
          } else {
            ctx.fillStyle = '#111111';
            ctx.fillText(it.en, xPuntoDer + 32, cy - 22);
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
            ctx.moveTo(xPuntoIzq, y + i * hFila + hFila / 2);
            ctx.lineTo(xPuntoDer, y + j * hFila + hFila / 2);
            ctx.stroke();
          });
        }
      }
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
      const lado = Math.min(500, Math.floor((anchoUtil - 48) / 2));
      dibujarCuadricula(MARGEN, y + 60, lado, ficha.tamCuadricula, ficha.segmentos, false, false);
      dibujarCuadricula(MARGEN + lado + 48, y + 60, lado, ficha.tamCuadricula, ficha.conRespuestas ? ficha.segmentos : [], false, false);
    } else if (ficha.modo === 'simetria') {
      const lado = Math.min(760, altoCuerpo - 90);
      const ox = MARGEN + (anchoUtil - lado) / 2;
      dibujarCuadricula(ox, y + 20, lado, ficha.tamCuadricula, ficha.segmentos, true, ficha.conRespuestas);
    } else {
      const lado = Math.min(760, altoCuerpo - 90);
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
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '700 24px Andika, sans-serif';
        ctx.fillText(String(p.n), px + 10, py - 24);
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
        ctx.font = '700 28px Andika, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(o.es, MARGEN + col * wCelda + wCelda / 2, y + (fil + 1) * hCelda - 42);
        ctx.textAlign = 'left';
      });
    }
  } else if (ficha.tipo === 'relacionar') {
    const n = ficha.pares.length;
    if (n > 0) {
      const hFila = Math.min(180, Math.floor(altoCuerpo / n));
      const xPuntoIzq = MARGEN + 420;
      const xPuntoDer = ANCHO_PX - MARGEN - 480;
      const derecha = ficha.ordenDerecha
        .map((id) => ficha.pares.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p));

      ficha.pares.forEach((par, i) => {
        const cy = y + i * hFila + hFila / 2;
        if (par.izqCantidad != null) {
          const img = par.izqDibujoRuta ? imagenes.get(par.izqDibujoRuta) : undefined;
          const tam = par.izqCantidad > 8 ? 34 : 44;
          const colsCant = par.izqCantidad > 6 ? 6 : Math.min(4, par.izqCantidad);
          for (let k = 0; k < par.izqCantidad; k++) {
            const c = k % colsCant;
            const f = Math.floor(k / colsCant);
            const ix = MARGEN + 20 + c * (tam + 8);
            const iy = cy - 40 + f * (tam + 8);
            if (img) {
              dibujarImagenAjustada(ctx, img, ix, iy, tam, tam, true);
            } else {
              ctx.fillStyle = '#111111';
              ctx.beginPath();
              ctx.arc(ix + tam / 2, iy + tam / 2, tam * 0.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        } else if (par.izqDibujoRuta && !par.izqTexto) {
          const img = imagenes.get(par.izqDibujoRuta);
          const tam = Math.min(110, hFila - 18);
          if (img) dibujarImagenAjustada(ctx, img, MARGEN + 180, cy - tam / 2, tam, tam, true);
        } else {
          ctx.strokeStyle = '#222222';
          ctx.lineWidth = 2;
          ctx.strokeRect(MARGEN + 40, cy - 32, 340, 64);
          ctx.fillStyle = '#111111';
          ctx.font = '700 30px Andika, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(par.izqTexto ?? '', MARGEN + 210, cy - 18);
          ctx.textAlign = 'left';
        }
        ctx.fillStyle = '#111111';
        ctx.beginPath();
        ctx.arc(xPuntoIzq, cy, 8, 0, Math.PI * 2);
        ctx.fill();
      });

      derecha.forEach((par, j) => {
        const cy = y + j * hFila + hFila / 2;
        ctx.fillStyle = '#111111';
        ctx.beginPath();
        ctx.arc(xPuntoDer, cy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#222222';
        ctx.lineWidth = 2;
        const wDer = ANCHO_PX - MARGEN - (xPuntoDer + 28);
        const hDer = Math.min(76, hFila - 14);
        ctx.strokeRect(xPuntoDer + 28, cy - hDer / 2, wDer, hDer);
        ctx.fillStyle = '#111111';
        ctx.font = ficha.modo === 'palabra-definicion' ? '600 20px Andika, sans-serif' : '700 32px Andika, sans-serif';
        const lineas = envolverTexto(ctx, par.derTexto, wDer - 24);
        lineas.slice(0, 2).forEach((lin, li) => {
          ctx.fillText(lin, xPuntoDer + 42, cy - (lineas.length > 1 ? 24 : 16) + li * 24);
        });
      });

      if (ficha.conRespuestas) {
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 3;
        ficha.pares.forEach((par, i) => {
          const j = derecha.findIndex((d) => d.id === par.id);
          if (j < 0) return;
          ctx.beginPath();
          ctx.moveTo(xPuntoIzq, y + i * hFila + hFila / 2);
          ctx.lineTo(xPuntoDer, y + j * hFila + hFila / 2);
          ctx.stroke();
        });
      }
    }
  } else if (ficha.tipo === 'secuencia-numerica') {
    if (ficha.modo === 'anterior-siguiente') {
      const cols = 2;
      const filas = Math.ceil(ficha.anteriorSiguiente.length / cols);
      const wCol = (anchoUtil - 36) / cols;
      const hFila = Math.min(160, altoCuerpo / Math.max(1, filas));
      ficha.anteriorSiguiente.forEach((it, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const ox = MARGEN + col * (wCol + 36);
        const oy = y + fil * hFila + 24;
        const wBox = (wCol - 24) / 3;
        const hBox = 86;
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
            ctx.setLineDash([6, 4]);
          }
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.4;
          ctx.strokeRect(bx, oy, wBox, hBox);
          ctx.restore();
          if (b.val) {
            ctx.fillStyle = '#111111';
            ctx.font = '700 34px Andika, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(b.val, bx + wBox / 2, oy + 24);
            ctx.textAlign = 'left';
          }
        });
      });
    } else if (ficha.modo === 'camino' && ficha.series[0]) {
      const casillas = ficha.series[0].casillas;
      const mitad = Math.ceil(casillas.length / 2);
      const fila1 = casillas.slice(0, mitad);
      const fila2 = casillas.slice(mitad).reverse();
      const r = 56;
      const pasoX = (anchoUtil - r * 2) / Math.max(1, mitad - 1);
      [fila1, fila2].forEach((fila, fi) => {
        const cy = y + 180 + fi * 280;
        fila.forEach((c, ci) => {
          const cx = MARGEN + r + ci * pasoX;
          ctx.save();
          if (!c.oculto) {
            ctx.fillStyle = '#f0f0f0';
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.setLineDash([6, 5]);
          }
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          if (!c.oculto || ficha.conRespuestas) {
            ctx.fillStyle = '#111111';
            ctx.font = '700 34px Andika, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(c.valor, cx, cy - 18);
            ctx.textAlign = 'left';
          }
        });
      });
    } else {
      const n = ficha.series.length;
      const hBloque = Math.min(250, altoCuerpo / Math.max(1, n));
      ficha.series.forEach((serie, si) => {
        const by = y + si * hBloque + 14;
        ctx.fillStyle = '#444444';
        ctx.font = '700 21px Outfit, sans-serif';
        ctx.fillText(serie.etiqueta, MARGEN, by);
        const m = serie.casillas.length;
        const gap = 16;
        const wBox = (anchoUtil - gap * (m - 1)) / Math.max(1, m);
        const hBox = 96;
        serie.casillas.forEach((c, ci) => {
          const bx = MARGEN + ci * (wBox + gap);
          const cy = by + 34;
          ctx.save();
          if (!c.oculto) {
            ctx.fillStyle = '#f2f2f2';
            ctx.fillRect(bx, cy, wBox, hBox);
          } else {
            ctx.setLineDash([6, 4]);
          }
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.4;
          ctx.strokeRect(bx, cy, wBox, hBox);
          ctx.restore();
          if (ficha.modo === 'tren') {
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(bx + wBox * 0.28, cy + hBox + 14, 10, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(bx + wBox * 0.72, cy + hBox + 14, 10, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (!c.oculto || ficha.conRespuestas) {
            ctx.fillStyle = '#111111';
            ctx.font = '700 32px Andika, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(c.valor, bx + wBox / 2, cy + 28);
            ctx.textAlign = 'left';
          }
        });
      });
    }
  } else if (ficha.tipo === 'unir-puntos') {
    const lado = Math.min(760, altoCuerpo - (ficha.renglonLibre ? 90 : 20));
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
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = `700 22px ${FUENTE_ESCOLAR}`;
      ctx.textAlign = p.x >= 50 ? 'left' : 'right';
      ctx.fillText(String(p.n), px + (p.x >= 50 ? 10 : -10), py + (p.y >= 50 ? 6 : -24));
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
      ctx.font = '700 30px Andika, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.texto, cx + wChip / 2, y + 26);
      ctx.textAlign = 'left';
      cx += wChip + 12;
    });

    const yGrid = y + hBanco + 26;
    const cols = 2;
    const filas = Math.ceil(ficha.items.length / cols);
    const gap = 22;
    const wCaja = (anchoUtil - gap) / cols;
    const hCaja = Math.min(280, (yFin - yGrid - gap * (filas - 1)) / Math.max(1, filas));
    ficha.items.forEach((it, idx) => {
      const col = idx % cols;
      const fil = Math.floor(idx / cols);
      const bx = MARGEN + col * (wCaja + gap);
      const by = yGrid + fil * (hCaja + gap);
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, wCaja, hCaja);
      const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
      if (img) {
        dibujarImagenAjustada(ctx, img, bx + (wCaja - 130) / 2, by + 16, 130, hCaja - 94, true);
      }
      ctx.fillStyle = '#111111';
      ctx.font = '700 36px Andika, sans-serif';
      ctx.textAlign = 'center';
      const huec = ficha.conRespuestas ? it.faltante : '___';
      ctx.fillText(`${it.antes}${huec}${it.despues}`, bx + wCaja / 2, by + hCaja - 58);
      ctx.textAlign = 'left';
    });
  } else if (ficha.tipo === 'colorear-clave') {
    const hBarra = 92;
    ctx.strokeStyle = '#222222';
    ctx.lineWidth = 2;
    ctx.strokeRect(MARGEN, y, anchoUtil, hBarra);
    const wItem = (anchoUtil - 24) / Math.max(1, ficha.clave.length);
    ficha.clave.forEach((c, i) => {
      const ix = MARGEN + 12 + i * wItem;
      ctx.fillStyle = ficha.ahorrarTinta ? '#ffffff' : c.colorHex;
      ctx.fillRect(ix + 8, y + 28, 30, 30);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      ctx.strokeRect(ix + 8, y + 28, 30, 30);
      if (c.forma) {
        dibujarFormaClave(ctx, c.forma, ix + 64, y + 43, 16);
        ctx.fillStyle = '#111111';
        ctx.font = '700 20px Outfit, sans-serif';
        ctx.fillText(c.colorNombre, ix + 90, y + 32);
      } else {
        ctx.fillStyle = '#111111';
        ctx.font = '700 22px Andika, sans-serif';
        ctx.fillText(`${c.etiqueta}: ${c.colorNombre}`, ix + 48, y + 30);
      }
    });

    const lado = Math.min(720, yFin - (y + hBarra + 28));
    const ox = MARGEN + (anchoUtil - lado) / 2;
    const oy = y + hBarra + 28;
    const wCelda = lado / ficha.columnas;
    const hCelda = lado / ficha.filas;
    ficha.celdas.forEach((claveIdx, idx) => {
      const col = idx % ficha.columnas;
      const fil = Math.floor(idx / ficha.columnas);
      const entrada = ficha.clave[claveIdx] ?? ficha.clave[0];
      const cx = ox + col * wCelda;
      const cy = oy + fil * hCelda;
      if (ficha.conRespuestas) {
        ctx.fillStyle = `${entrada.colorHex}55`;
        ctx.fillRect(cx, cy, wCelda, hCelda);
      }
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, cy, wCelda, hCelda);
      if (entrada.forma) {
        dibujarFormaClave(ctx, entrada.forma, cx + wCelda / 2, cy + hCelda / 2, Math.min(wCelda, hCelda) * 0.3);
      } else {
        ctx.fillStyle = '#111111';
        ctx.font = `700 ${Math.round(Math.min(32, wCelda * 0.28))}px Andika, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(entrada.etiqueta, cx + wCelda / 2, cy + hCelda / 2 - 14);
        ctx.textAlign = 'left';
      }
    });
  } else if (ficha.tipo === 'texto-punteado') {
    const textoActivo = (ficha.usarNombreNino && apodoNino?.trim() ? apodoNino.trim() : ficha.textoBase).slice(0, 12);
    const n = ficha.filas.length;
    const hFila = Math.min(200, altoCuerpo / Math.max(1, n));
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
        const tamPx = fila.tamano === 'grande' ? 104 : fila.tamano === 'mediano' ? 82 : 64;
        ctx.font = `700 ${tamPx}px ${FUENTE_ESCOLAR}`;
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
  ctx.fillText(institucion || NOMBRE, MARGEN, ALTO_PX - MARGEN - 22);
  ctx.textAlign = 'right';
  ctx.fillText(`Tema: ${ficha.tituloTema}`, ANCHO_PX - MARGEN, ALTO_PX - MARGEN - 22);
  ctx.textAlign = 'left';

  return canvas;
}

/** Compone 2 fichas en una hoja carta horizontal (1650 × 1275 px) con línea tenue de corte al centro. */
function componerHojaDoble(izq: HTMLCanvasElement, der: HTMLCanvasElement): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = ALTO_PX;  // 1650 (11 in × 150 DPI)
  canvas.height = ANCHO_PX; // 1275 (8.5 in × 150 DPI)
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const pad = 28;
  const mitadW = (canvas.width - pad * 3) / 2;
  const altoDisp = canvas.height - pad * 2;
  const esc = Math.min(mitadW / izq.width, altoDisp / izq.height);
  const dw = izq.width * esc;
  const dh = izq.height * esc;
  const dy = (canvas.height - dh) / 2;

  ctx.drawImage(izq, pad + (mitadW - dw) / 2, dy, dw, dh);
  ctx.drawImage(der, canvas.width / 2 + pad / 2 + (mitadW - dw) / 2, dy, dw, dh);

  // Línea tenue de corte al centro
  ctx.save();
  ctx.strokeStyle = '#aaaaaa';
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 18);
  ctx.lineTo(canvas.width / 2, canvas.height - 18);
  ctx.stroke();
  ctx.restore();

  return canvas;
}

/** Convierte una lista de imágenes JPEG en un archivo PDF 1.4 válido (vertical 612×792 pt u horizontal 792×612 pt). */
function empaquetarPdfCarta(
  paginasJpeg: Uint8Array<ArrayBuffer>[],
  horizontal = false,
): Blob {
  const ptW = horizontal ? 792 : 612;
  const ptH = horizontal ? 612 : 792;
  const pxW = horizontal ? ALTO_PX : ANCHO_PX;
  const pxH = horizontal ? ANCHO_PX : ALTO_PX;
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

/** Genera y descarga un archivo PDF tamaño carta (1 por hoja vertical o 2 por hoja horizontal). */
export async function descargarPdfFicha(
  ficha: FichaGenerada,
  apodos: (string | undefined)[] = [undefined],
  hojasPorPagina: HojasPorPagina = 1,
  encabezado?: EncabezadoInstitucional,
): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }
  const imagenes = await precargarImagenes(ficha, encabezado);
  const lista = apodos.length > 0 ? apodos : [undefined];
  const paginas: Uint8Array<ArrayBuffer>[] = [];

  if (hojasPorPagina === 2) {
    if (lista.length === 1) {
      const una = pintarPagina(ficha, imagenes, lista[0], encabezado);
      paginas.push(await canvasAJpegBytes(componerHojaDoble(una, una)));
    } else {
      for (let i = 0; i < lista.length; i += 2) {
        const izq = pintarPagina(ficha, imagenes, lista[i], encabezado);
        const der = i + 1 < lista.length ? pintarPagina(ficha, imagenes, lista[i + 1], encabezado) : izq;
        paginas.push(await canvasAJpegBytes(componerHojaDoble(izq, der)));
      }
    }
  } else {
    for (const apodo of lista) {
      const canvas = pintarPagina(ficha, imagenes, apodo, encabezado);
      paginas.push(await canvasAJpegBytes(canvas));
    }
  }

  const blob = empaquetarPdfCarta(paginas, hojasPorPagina === 2);
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  const slug = ficha.tipo.replace(/[^a-z0-9-]+/gi, '-');
  enlace.href = url;
  enlace.download = `ficha-${slug}${hojasPorPagina === 2 ? '-2porhoja' : ''}${ficha.conRespuestas ? '-respuestas' : ''}.pdf`;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}
