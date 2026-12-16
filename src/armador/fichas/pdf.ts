// Generador de PDF en tamaño carta (612 × 792 pt, 8,5 × 11 in) sin dependencias externas.
// Dibuja cada hoja de la ficha sobre un lienzo a 150 DPI con la fuente Andika ya cargada y
// empaqueta las páginas en un archivo PDF 1.4 válido que se descarga directo, incluso sin internet.
import { NOMBRE } from '../../marca';
import { guiasDeCaracter } from './trazos';
import type { FichaGenerada } from './tipos';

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

async function precargarImagenes(ficha: FichaGenerada): Promise<Map<string, HTMLImageElement>> {
  const rutas = new Set<string>([ficha.personajeRuta]);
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

function pintarPagina(
  ficha: FichaGenerada,
  imagenes: Map<string, HTMLImageElement>,
  apodoNino?: string,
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

  // Encabezado
  const pers = imagenes.get(ficha.personajeRuta);
  if (pers) {
    dibujarImagenAjustada(ctx, pers, MARGEN, y, 68, 68, ficha.ahorrarTinta);
  }
  const xTit = pers ? MARGEN + 84 : MARGEN;
  ctx.fillStyle = '#444444';
  ctx.font = '600 19px Outfit, sans-serif';
  ctx.textBaseline = 'top';
  ctx.fillText(`${NOMBRE} · ${ficha.materia} · ${ficha.gradoNombre}`, xTit, y + 4);

  ctx.fillStyle = '#111111';
  ctx.font = '700 32px Outfit, sans-serif';
  ctx.fillText(ficha.titulo, xTit, y + 32);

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

  y += 84;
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
  ctx.fillText(NOMBRE, MARGEN, ALTO_PX - MARGEN - 22);
  ctx.textAlign = 'right';
  ctx.fillText(`Tema: ${ficha.tituloTema}`, ANCHO_PX - MARGEN, ALTO_PX - MARGEN - 22);
  ctx.textAlign = 'left';

  return canvas;
}

/** Convierte una lista de imágenes JPEG (páginas carta) en un archivo PDF 1.4 válido (612 × 792 pt). */
function empaquetarPdfCarta(paginasJpeg: Uint8Array<ArrayBuffer>[]): Blob {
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
  // 1: Catalog, 2: Pages, luego por cada página k (0..n-1): Page = 3+3k, Image = 4+3k, Content = 5+3k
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
    const contenido = `q\n612 0 0 792 0 0 cm\n/Im${k} Do\nQ\n`;

    iniciarObj(pageId);
    escribir(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im${k} ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`,
    );

    iniciarObj(imgId);
    escribir(
      `<< /Type /XObject /Subtype /Image /Width ${ANCHO_PX} /Height ${ALTO_PX} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`,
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

/** Genera y descarga un archivo PDF tamaño carta (una hoja, o una por niño del grupo). */
export async function descargarPdfFicha(
  ficha: FichaGenerada,
  apodos: (string | undefined)[] = [undefined],
): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }
  const imagenes = await precargarImagenes(ficha);
  const lista = apodos.length > 0 ? apodos : [undefined];
  const paginas: Uint8Array<ArrayBuffer>[] = [];
  for (const apodo of lista) {
    const canvas = pintarPagina(ficha, imagenes, apodo);
    paginas.push(await canvasAJpegBytes(canvas));
  }
  const blob = empaquetarPdfCarta(paginas);
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  const slug = ficha.tipo.replace(/[^a-z0-9-]+/gi, '-');
  enlace.href = url;
  enlace.download = `ficha-${slug}${ficha.conRespuestas ? '-respuestas' : ''}.pdf`;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}
