// Los dibujos de línea traen márgenes en blanco: aquí se miden y se quitan al pintar, para que salgan grandes.

interface Recorte {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Parte de cada dibujo que de verdad tiene trazo: el archivo trae márgenes en blanco que lo hacen ver pequeño. */
const RECORTES = new WeakMap<HTMLImageElement, Recorte>();

export function medirRecorte(img: HTMLImageElement) {
  const lado = 160;
  const lienzo = document.createElement('canvas');
  lienzo.width = lado;
  lienzo.height = lado;
  const ctx = lienzo.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, lado, lado);
  ctx.drawImage(img, 0, 0, lado, lado);
  const datos = ctx.getImageData(0, 0, lado, lado).data;
  let x0 = lado, y0 = lado, x1 = -1, y1 = -1;
  for (let y = 0; y < lado; y++) {
    for (let x = 0; x < lado; x++) {
      const i = (y * lado + x) * 4;
      if (datos[i] > 235 && datos[i + 1] > 235 && datos[i + 2] > 235) continue;
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    }
  }
  lienzo.width = 0;
  lienzo.height = 0;
  if (x1 < x0 || y1 < y0) return;
  // Dos píxeles de aire para no cortar el borde del trazo.
  x0 = Math.max(0, x0 - 2);
  y0 = Math.max(0, y0 - 2);
  x1 = Math.min(lado - 1, x1 + 2);
  y1 = Math.min(lado - 1, y1 + 2);
  const fx = img.naturalWidth / lado;
  const fy = img.naturalHeight / lado;
  RECORTES.set(img, { x: x0 * fx, y: y0 * fy, w: (x1 - x0 + 1) * fx, h: (y1 - y0 + 1) * fy });
}

/** Dibuja la imagen centrada en su caja, sin el margen en blanco cuando es un dibujo de línea. */
export function pintarDibujoEnCaja(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const r = RECORTES.get(img);
  const anchoImg = r?.w ?? Math.max(1, img.naturalWidth);
  const altoImg = r?.h ?? Math.max(1, img.naturalHeight);
  const esc = Math.min(w / anchoImg, h / altoImg);
  const dw = anchoImg * esc;
  const dh = altoImg * esc;
  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;
  // Sin recorte (íconos SVG, personajes, logos) se pinta la imagen entera: recortar un SVG falla en el navegador.
  if (r) ctx.drawImage(img, r.x, r.y, r.w, r.h, dx, dy, dw, dh);
  else ctx.drawImage(img, dx, dy, dw, dh);
}
