// Dibujo de las fichas: vista previa, impresión y PDF salen del mismo lienzo, así que lo que ve el docente es lo que se imprime.
// Cada hoja (carta, oficio o A4; vertical u horizontal; 1 o 2 fichas) se dibuja con la fuente Didact Gothic 
// y se empaqueta en un archivo PDF 1.4 válido sin dependencias externas, que se descarga incluso sin internet.
import {
  calcularMarcoDiseno,
  cargarFirmaGris,
  dibujarMarcoInferiorUnificado,
  dibujarMarcoSuperiorUnificado,
  dibujarTramaBN,
  FUENTE_FICHA,
  iconoAccionDeTipo,
  MEDIDAS_MANO_POR_GRADO,
  mmADiseno,
  normalizarGrado,
  type MarcoFichaOpciones,
} from './estiloFicha';
import { ANCHO_FIRMA_150PPP, altoFirma, cargarFirma, dibujarFirma } from '../../marca/firma';
import { casillasPorFilaCamino, DPI, dpiExportacion, geometriaHoja, type CeldaHoja } from './hoja';
import { paginarFicha } from './paginas';
import { medirRecorte, pintarDibujoEnCaja } from './recorte';
import { dibujarTextoTrazoVectorial } from './trazos';
import { pintarCuerpoFichaP5, recolectarRutasFichaP5 } from './pdfP5';
import type { EncabezadoInstitucional, FichaGenerada, FormaClave, FormatoHoja, PuntoGuia } from './tipos';

const BASE = import.meta.env.BASE_URL;

function urlDibujo(ruta: string): string {
  if (/^(?:\/|https?:|data:)/.test(ruta)) return ruta;
  return `${BASE}${ruta}`;
}

export function cargarImagen(ruta: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Solo los dibujos para colorear y contar; personajes, láminas y logos conservan su encuadre.
      if (/fichas\/dibujos\/(objetos|vocales)\/[^/]+\.webp$/.test(ruta)) {
        try {
          medirRecorte(img);
        } catch {
          // Sin recorte: el dibujo sale con su margen.
        }
      }
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = urlDibujo(ruta);
  });
}

export function recolectarRutasFicha(ficha: FichaGenerada, rutas: Set<string>): void {
  if (ficha.personajeRuta) rutas.add(ficha.personajeRuta);
  if (ficha.tipo === 'trazar-numeros') {
    for (const f of ficha.filas) if (f.dibujoRuta) rutas.add(f.dibujoRuta);
  } else if (ficha.tipo === 'contar-escribir') {
    for (const it of ficha.items) if (it.dibujoRuta) rutas.add(it.dibujoRuta);
  } else if (ficha.tipo === 'sumas-restas') {
    for (const it of ficha.items) if (it.dibujoRuta) rutas.add(it.dibujoRuta);
  } else if (ficha.tipo === 'trazar-letras') {
    for (const f of ficha.filas) if (f.dibujoRuta) rutas.add(f.dibujoRuta);
  } else if (ficha.tipo === 'silaba-inicial') {
    for (const p of ficha.pares) if (p.dibujoRuta) rutas.add(p.dibujoRuta);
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
  } else if (
    ficha.tipo === 'monedas-billetes' ||
    ficha.tipo === 'relojes' ||
    ficha.tipo === 'recta-numerica' ||
    ficha.tipo === 'ordenar-oracion'
  ) {
    recolectarRutasFichaP5(ficha, rutas);
  }
}

export async function precargarRutasImagenes(rutas: Iterable<string>): Promise<Map<string, HTMLImageElement>> {
  const unicas = [...new Set(rutas)].filter(Boolean);
  const entradas = await Promise.all(unicas.map(async (r) => [r, await cargarImagen(r)] as const));
  const mapa = new Map<string, HTMLImageElement>();
  for (const [r, img] of entradas) if (img) mapa.set(r, img);
  return mapa;
}

async function precargarImagenes(
  ficha: FichaGenerada,
  encabezado?: EncabezadoInstitucional,
): Promise<Map<string, HTMLImageElement>> {
  const rutas = new Set<string>();
  recolectarRutasFicha(ficha, rutas);
  if (encabezado?.logoDataUrl) rutas.add(encabezado.logoDataUrl);
  return precargarRutasImagenes(rutas);
}

export function dibujarImagenAjustada(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  bn: boolean,
) {
  ctx.save();
  if (bn) ctx.filter = 'grayscale(100%) contrast(115%)';
  pintarDibujoEnCaja(ctx, img, x, y, w, h);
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

  // Trazo escolar de una sola línea central (Didact Gothic redonda): sólido con guías en el modelo, punteado en el repaso.
  dibujarTextoTrazoVectorial(ctx, texto, x, y, w, h, {
    modo: modelo ? 'solido' : 'punteado',
    conGuias: modelo,
    fuenteRespaldo: FUENTE_FICHA,
  });
  ctx.restore();
}

export function envolverTexto(ctx: CanvasRenderingContext2D, texto: string, maxAncho: number): string[] {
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

export function ajustarFuente(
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

/** Tarjeta de palabra limpia en Didact Gothic cuando falta el dibujo ilustrado (nunca deja columna vacía). */
function dibujarTarjetaPalabraRespaldo(
  ctx: CanvasRenderingContext2D,
  texto: string,
  x: number,
  y: number,
  w: number,
  h: number,
  bordeSuave = false,
) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = bordeSuave ? '#555555' : '#222222';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  const limpio = texto.trim() || '—';
  const padX = Math.max(8, Math.min(18, w * 0.1));
  const maxAncho = Math.max(24, w - padX * 2);
  let fs = ajustarFuente(ctx, limpio, 400, FUENTE_FICHA, Math.min(40, Math.max(18, h * 0.44)), maxAncho, 16);
  ctx.fillStyle = '#111111';
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  const lineas = ctx.measureText(limpio).width > maxAncho ? envolverTexto(ctx, limpio, maxAncho).slice(0, 2) : [limpio];
  if (lineas.length > 1) {
    fs = Math.min(fs, Math.max(16, Math.floor((h - 14) / 2.2)));
    ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const paso = fs * 1.18;
  const y0 = y + h / 2 - ((lineas.length - 1) * paso) / 2 + 1;
  lineas.forEach((lin, li) => ctx.fillText(lin, x + w / 2, y0 + li * paso));
  ctx.restore();
}

/** Círculo vectorial limpio de conteo (respaldo de sumas/restas cuando falta el dibujo). */
function dibujarCirculoConteo(ctx: CanvasRenderingContext2D, x: number, y: number, tam: number) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = Math.max(2, tam * 0.045);
  ctx.beginPath();
  ctx.arc(x + tam / 2, y + tam / 2, tam * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/** Locomotora escolar vectorial limpia en línea (sin fondos grises en ahorro de tinta). */
function dibujarLocomotora(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  ahorrarTinta: boolean,
) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const rr = Math.max(9, Math.min(18, w * 0.12));
  const rellenoCabina = ahorrarTinta ? '#ffffff' : '#dbeafe';
  const rellenoCaldera = ahorrarTinta ? '#ffffff' : '#fef9c3';

  // Chimenea a la izquierda
  const xChim = x + w * 0.16;
  const wChim = w * 0.16;
  const yCaldera = y + h * 0.28;
  ctx.fillStyle = rellenoCaldera;
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.4;
  ctx.fillRect(xChim, y + h * 0.02, wChim, yCaldera - (y + h * 0.02));
  ctx.strokeRect(xChim, y + h * 0.02, wChim, yCaldera - (y + h * 0.02));
  // Tope ancho de chimenea
  ctx.fillRect(xChim - w * 0.04, y, wChim + w * 0.08, h * 0.09);
  ctx.strokeRect(xChim - w * 0.04, y, wChim + w * 0.08, h * 0.09);

  // Nube pequeña de vapor en línea
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#444444';
  ctx.beginPath();
  ctx.arc(xChim + wChim * 0.4, y - h * 0.1, Math.max(4, h * 0.06), 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(xChim - w * 0.05, y - h * 0.17, Math.max(5.5, h * 0.08), 0, Math.PI * 2);
  ctx.stroke();

  // Parachoques frontal (triángulo a la izquierda)
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.1, y + h * 0.68);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + w * 0.12, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Caldera (parte frontal)
  ctx.fillStyle = rellenoCaldera;
  ctx.fillRect(x + w * 0.1, yCaldera, w * 0.44, h - (yCaldera - y));
  ctx.strokeRect(x + w * 0.1, yCaldera, w * 0.44, h - (yCaldera - y));

  // Cabina (derecha, junto al primer vagón)
  const xCab = x + w * 0.54;
  const wCab = w * 0.46;
  ctx.fillStyle = rellenoCabina;
  ctx.fillRect(xCab, y + h * 0.08, wCab, h * 0.92);
  ctx.strokeRect(xCab, y + h * 0.08, wCab, h * 0.92);
  // Techo de cabina
  ctx.beginPath();
  ctx.moveTo(xCab - w * 0.05, y + h * 0.08);
  ctx.lineTo(xCab + wCab + w * 0.04, y + h * 0.08);
  ctx.stroke();
  // Ventana de cabina
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(xCab + wCab * 0.2, y + h * 0.22, wCab * 0.6, h * 0.34);
  ctx.strokeRect(xCab + wCab * 0.2, y + h * 0.22, wCab * 0.6, h * 0.34);

  // Ruedas alineadas con los vagones
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.6;
  for (const f of [0.3, 0.76]) {
    ctx.beginPath();
    ctx.arc(x + w * f, y + h + rr + 2, rr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + w * f, y + h + rr + 2, rr * 0.32, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

/** Flecha vectorial nítida para entrada y salida de laberintos. */
function dibujarFlechaVectorial(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  cabeza = 10,
) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.moveTo(x2 - cabeza * Math.cos(ang - 0.55), y2 - cabeza * Math.sin(ang - 0.55));
  ctx.lineTo(x2, y2);
  ctx.lineTo(x2 - cabeza * Math.cos(ang + 0.55), y2 - cabeza * Math.sin(ang + 0.55));
  ctx.stroke();
  ctx.restore();
}

/** Bandera vectorial escolar para la meta del laberinto si no hay ilustración. */
function dibujarBanderaMeta(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.strokeStyle = '#111111';
  ctx.fillStyle = '#ffffff';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const xPalo = cx - r * 0.38;
  ctx.beginPath();
  ctx.moveTo(xPalo, cy + r * 0.65);
  ctx.lineTo(xPalo, cy - r * 0.65);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(xPalo, cy - r * 0.62);
  ctx.lineTo(cx + r * 0.58, cy - r * 0.3);
  ctx.lineTo(xPalo, cy + r * 0.04);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/** Pauta escolar de tres líneas (superior fina, media punteada y base sólida) para escritura libre y texto punteado. */
export function dibujarPautaTresLineas(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  fy: number,
  altoFila: number,
) {
  const yTop = fy + altoFila * 0.16;
  const yMid = fy + altoFila * 0.44;
  const yBase = fy + altoFila * 0.82;
  ctx.save();
  ctx.strokeStyle = '#bbbbbb';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x1, yTop);
  ctx.lineTo(x2, yTop);
  ctx.stroke();

  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(x1, yMid);
  ctx.lineTo(x2, yMid);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.strokeStyle = '#555555';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, yBase);
  ctx.lineTo(x2, yBase);
  ctx.stroke();
  ctx.restore();
}

/** Cuadrícula limpia de 1 a 10 puntos sólidos para contar en «Trazamos los números» cuando falta el dibujo. */
export function dibujarPuntosConteo(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  cantidad: number,
) {
  const n = Math.max(1, Math.min(10, Math.round(cantidad)));
  const cols = n <= 3 ? n : n <= 4 ? 2 : n <= 6 ? 3 : n <= 8 ? 4 : 5;
  const filas = Math.ceil(n / cols);
  const pad = Math.max(6, Math.min(12, Math.min(w, h) * 0.1));
  const wUtil = Math.max(16, w - pad * 2);
  const hUtil = Math.max(16, h - pad * 2);
  const pasoX = wUtil / cols;
  const pasoY = hUtil / filas;
  const r = Math.max(4, Math.min(11, Math.min(pasoX, pasoY) * 0.3));
  const anchoBloque = pasoX * cols;
  const altoBloque = pasoY * filas;
  const ox = x + (w - anchoBloque) / 2;
  const oy = y + (h - altoBloque) / 2;

  ctx.save();
  ctx.fillStyle = '#111111';
  for (let k = 0; k < n; k++) {
    const c = k % cols;
    const f = Math.floor(k / cols);
    const cx = ox + (c + 0.5) * pasoX;
    const cy = oy + (f + 0.5) * pasoY;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Renglón de escritura libre al pie de fichas gráficas (unir puntos, dibujar con guía, colorear). */
export function dibujarRenglonEscrituraLibre(
  ctx: CanvasRenderingContext2D,
  x: number,
  yTop: number,
  w: number,
  etiqueta: string,
  valorRespuesta?: string,
) {
  ctx.save();
  const fs = ajustarFuente(ctx, etiqueta, 400, FUENTE_FICHA, 24, w * 0.52, 16);
  ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
  ctx.fillStyle = '#222222';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const yBase = yTop + fs + 6;
  ctx.fillText(etiqueta, x, yBase);
  const xLin = x + ctx.measureText(etiqueta).width + 14;
  if (xLin < x + w - 24) {
    ctx.strokeStyle = '#444444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xLin, yBase + 2);
    ctx.lineTo(x + w, yBase + 2);
    ctx.stroke();
    if (valorRespuesta) {
      const wDisp = x + w - xLin - 16;
      const fsResp = ajustarFuente(ctx, valorRespuesta, 400, FUENTE_FICHA, fs, wDisp, 16);
      ctx.font = `400 ${fsResp}px ${FUENTE_FICHA}`;
      ctx.fillStyle = '#111111';
      ctx.fillText(valorRespuesta, xLin + 10, yBase - 2);
    }
  }
  ctx.restore();
}

/** Dibuja una silueta punto a punto normalizando su caja real para llenar ~82 % del marco sin solapar etiquetas. */
function dibujarPuntosNormalizados(
  ctx: CanvasRenderingContext2D,
  puntos: PuntoGuia[],
  cerrada: boolean,
  ox: number,
  oy: number,
  lado: number,
  conRespuestas: boolean,
) {
  ctx.save();
  ctx.strokeStyle = '#666666';
  ctx.lineWidth = 2;
  ctx.strokeRect(ox, oy, lado, lado);
  if (puntos.length === 0) {
    ctx.restore();
    return;
  }

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of puntos) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const spanX = Math.max(10, maxX - minX);
  const spanY = Math.max(10, maxY - minY);
  const pad = Math.max(28, lado * 0.1);
  const util = Math.max(40, lado - pad * 2);
  const esc = Math.min(util / spanX, util / spanY);
  const offX = ox + (lado - spanX * esc) / 2;
  const offY = oy + (lado - spanY * esc) / 2;

  const proyectados = puntos.map((p) => ({
    n: p.n,
    px: offX + (p.x - minX) * esc,
    py: offY + (p.y - minY) * esc,
  }));

  const cx = proyectados.reduce((s, p) => s + p.px, 0) / proyectados.length;
  const cy = proyectados.reduce((s, p) => s + p.py, 0) / proyectados.length;

  if (conRespuestas && proyectados.length > 1) {
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 3.2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    proyectados.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    });
    if (cerrada) ctx.closePath();
    ctx.stroke();
  }

  const fsNum = Math.max(18, Math.min(26, Math.round(lado * 0.03)));
  const rPunto = Math.max(5, Math.min(7.5, lado * 0.0085));
  const distEt = rPunto + fsNum * 0.82;
  ctx.font = `400 ${fsNum}px ${FUENTE_FICHA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  proyectados.forEach((p, idx) => {
    // Doble aro en el punto de inicio para ubicar enseguida el comienzo
    if (idx === 0) {
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(p.px, p.py, rPunto + 5, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.arc(p.px, p.py, rPunto, 0, Math.PI * 2);
    ctx.fill();

    // Dirección radial hacia afuera del centroide para que los números no tapen la figura
    let dx = p.px - cx;
    let dy = p.py - cy;
    const norm = Math.hypot(dx, dy);
    if (norm < 1) { dx = 0; dy = -1; } else { dx /= norm; dy /= norm; }
    const txt = String(p.n);
    const halfW = ctx.measureText(txt).width / 2 + 4;
    const halfH = fsNum * 0.55;
    const lx = Math.max(ox + halfW + 4, Math.min(ox + lado - halfW - 4, p.px + dx * distEt));
    const ly = Math.max(oy + halfH + 4, Math.min(oy + lado - halfH - 4, p.py + dy * distEt));
    ctx.fillText(txt, lx, ly);
  });
  ctx.restore();
}

export interface RegionCuerpoFicha {
  xIzq: number;
  xDer: number;
  yInicio: number;
  yFin: number;
  escalaLayout: number;
  esDosVertical?: boolean;
}

/** Un marco de diez lleno y otro con las unidades que sobran: «trece es diez y tres». */
function dibujarMarcosDeDiez(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, n: number) {
  const aire = 14;
  const lado = Math.floor(Math.min((w - aire) / 10, (h - 8) / 2, 44));
  const yMarco = y + (h - lado * 2) / 2;
  ctx.save();
  ctx.strokeStyle = '#666666';
  ctx.fillStyle = '#333333';
  for (let k = 0; k < 20; k++) {
    const cx = x + (k % 5) * lado + (k >= 10 ? lado * 5 + aire : 0);
    const cy = yMarco + (Math.floor(k / 5) % 2) * lado;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(cx, cy, lado, lado);
    if (k >= n) continue;
    ctx.beginPath();
    ctx.arc(cx + lado / 2, cy + lado / 2, lado * 0.32, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Pinta únicamente el cuerpo de ejercicios de cualquiera de los 25 tipos dentro del rectángulo indicado.
 * Lo usan tanto `pintarPagina` (hojas sueltas, sin cambiar un píxel) como `pdfGuia.ts` (guías por tema).
 */
export function pintarCuerpoFichaEnRegion(
  ctx: CanvasRenderingContext2D,
  ficha: FichaGenerada,
  imagenes: Map<string, HTMLImageElement>,
  region: RegionCuerpoFicha,
  apodoNino?: string,
): void {
  const MARGEN = region.xIzq;
  const xDer = region.xDer;
  const anchoUtil = xDer - MARGEN;
  const y = region.yInicio;
  const yFin = region.yFin;
  const altoCuerpo = Math.max(40, yFin - y);
  const marco = { escalaLayout: region.escalaLayout };
  const nivelGrado = normalizarGrado(ficha.grado, ficha.gradoNombre);
  const medidasMano = MEDIDAS_MANO_POR_GRADO[nivelGrado];
  ctx.textBaseline = 'top';

  // Cuerpo según el tipo de ficha
  if (ficha.tipo === 'trazar-numeros') {
    const nFilas = Math.max(1, ficha.filas.length);
    const sep = nFilas > 4 ? 10 : 14;
    const altoFila = Math.max(58, Math.min(240, Math.floor((altoCuerpo - sep * (nFilas - 1)) / nFilas)));
    const altoTotal = nFilas * altoFila + sep * (nFilas - 1);
    const yIni = y + Math.max(0, (altoCuerpo - altoTotal) / 2);
    const kFila = Math.max(0.58, Math.min(1.45, altoFila / 180));
    ficha.filas.forEach((fila, i) => {
      const fy = yIni + i * (altoFila + sep);
      let gx = MARGEN;
      // A la izquierda va la cantidad que dice el número: tantos dibujos como vale; del 11 al 20, un marco lleno de
      // diez y otro con lo que sobra. Con 0 no va nada.
      const n = fila.cantidadVisual;
      if (ficha.conDibujos && n >= 1 && n <= 10) {
        const img = fila.dibujoRuta ? imagenes.get(fila.dibujoRuta) : undefined;
        const anchoGrupo = Math.min(420, Math.floor(anchoUtil * 0.36));
        const porFila = Math.min(n, 5);
        const hileras = Math.ceil(n / porFila);
        const lado = Math.floor(Math.min(130, (anchoGrupo - 4 * (porFila - 1)) / porFila, (altoFila - 8 - 4 * (hileras - 1)) / hileras));
        // En filas bajas (media hoja de una guía) los dibujos quedarían diminutos: allí se cuentan puntos.
        if (img && lado >= 52) {
          const yGrupo = fy + (altoFila - (hileras * lado + (hileras - 1) * 4)) / 2;
          for (let d = 0; d < n; d++) {
            dibujarImagenAjustada(ctx, img, gx + (d % porFila) * (lado + 4), yGrupo + Math.floor(d / porFila) * (lado + 4), lado, lado, true);
          }
        } else {
          const caja = Math.max(36, Math.min(altoFila - 6, 150));
          dibujarPuntosConteo(ctx, gx, fy + (altoFila - caja) / 2, caja, caja, n);
        }
      } else if (ficha.conDibujos && n > 10) {
        dibujarMarcosDeDiez(ctx, gx, fy, Math.min(420, Math.floor(anchoUtil * 0.36)), altoFila, n);
      }
      // La columna de cantidades mide lo mismo en todas las filas para que los números queden alineados.
      if (ficha.conDibujos) gx += Math.min(420, Math.floor(anchoUtil * 0.36)) + 18;
      const wGlifo = (fila.valor.length > 1 ? 132 : 98) * kFila;
      if (gx + wGlifo <= xDer) {
        dibujarGlifoTrazo(ctx, fila.valor, gx, fy, wGlifo, altoFila, true);
        gx += wGlifo + 10;
      }
      for (let r = 0; r < ficha.repeticiones; r++) {
        if (gx + wGlifo > xDer) break;
        dibujarGlifoTrazo(ctx, fila.valor, gx, fy, wGlifo, altoFila, false);
        gx += wGlifo + 10;
      }
      if (ficha.renglonLibre && gx + 70 < xDer) {
        dibujarPautaTresLineas(ctx, gx, xDer, fy, altoFila);
      }
    });
  } else if (ficha.tipo === 'contar-escribir') {
    const gap = 22;
    const gapIcon = 6;
    const pisoRes = mmADiseno(medidasMano.casillaResultadoAltoMm, marco.escalaLayout);
    const repartoContar = (cols: number) => {
      const filas = Math.ceil(ficha.items.length / cols);
      const wCaja = (anchoUtil - gap * (cols - 1)) / cols;
      const hCaja = Math.min(400, (altoCuerpo - gap * (filas - 1)) / Math.max(1, filas));
      const ladoRes = Math.max(54, Math.min(96, hCaja - 24, Math.max(pisoRes, hCaja * 0.42)));
      const areaW = Math.max(60, wCaja - ladoRes - 44);
      const areaH = Math.max(40, hCaja - 24);
      const tamCon = (n: number, porFila: number) => {
        const filasDib = Math.max(1, Math.ceil(n / porFila));
        return Math.max(
          22,
          Math.min(
            150,
            Math.floor((areaW - gapIcon * (porFila - 1)) / porFila),
            Math.floor((areaH - gapIcon * (filasDib - 1)) / filasDib),
          ),
        );
      };
      // Los dibujos por hilera que los dejan más grandes, máximo cinco (seis desde 11) para contarlos sin perderse.
      const porFilaDe = (n: number) => {
        let mejor = Math.max(1, Math.min(n, n > 10 ? 6 : 5));
        for (let porFila = mejor - 1; porFila >= 1; porFila--) if (tamCon(n, porFila) > tamCon(n, mejor)) mejor = porFila;
        return mejor;
      };
      const tamDe = (n: number) => tamCon(n, porFilaDe(n));
      const menor = Math.min(...ficha.items.map((it) => tamDe(it.cantidad)));
      return { cols, filas, wCaja, hCaja, ladoRes, areaW, porFilaDe, tamDe, menor };
    };
    const unaColumna = repartoContar(1);
    const dosColumnas = repartoContar(2);
    const { cols, filas, wCaja, hCaja, ladoRes, areaW, porFilaDe, tamDe } =
      anchoUtil < 560 || unaColumna.menor >= dosColumnas.menor ? unaColumna : dosColumnas;
    const yIni = y + Math.max(0, (altoCuerpo - (hCaja * filas + gap * (filas - 1))) / 2);
    ficha.items.forEach((it, idx) => {
      const col = idx % cols;
      const fil = Math.floor(idx / cols);
      const cx = MARGEN + col * (wCaja + gap);
      const cy = yIni + fil * (hCaja + gap);
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, cy, wCaja, hCaja);

      const bx = cx + wCaja - ladoRes - 16;
      const by = cy + (hCaja - ladoRes) / 2;
      const areaX = cx + 14;
      const porFila = porFilaDe(it.cantidad);
      const filasDib = Math.max(1, Math.ceil(it.cantidad / porFila));
      const tamIcono = tamDe(it.cantidad);
      const colsReales = Math.min(it.cantidad, porFila);
      const wBloque = colsReales * tamIcono + Math.max(0, colsReales - 1) * gapIcon;
      const hBloque = filasDib * tamIcono + Math.max(0, filasDib - 1) * gapIcon;
      const oxDib = areaX + Math.max(0, (areaW - wBloque) / 2);
      const oyDib = cy + (hCaja - hBloque) / 2;
      const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
      for (let k = 0; k < it.cantidad; k++) {
        const dc = k % porFila;
        const df = Math.floor(k / porFila);
        const ix = oxDib + dc * (tamIcono + gapIcon);
        const iy = oyDib + df * (tamIcono + gapIcon);
        if (ficha.conDibujos && img) {
          dibujarImagenAjustada(ctx, img, ix, iy, tamIcono, tamIcono, true);
        } else {
          dibujarCirculoConteo(ctx, ix, iy, tamIcono);
        }
      }

      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(bx, by, ladoRes, ladoRes);
      if (ficha.conRespuestas) {
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${Math.round(ladoRes * 0.48)}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(it.cantidad), bx + ladoRes / 2, by + ladoRes / 2 + 2);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
      }
    });
  } else if (ficha.tipo === 'sumas-restas') {
    const pisoCajaW = mmADiseno(medidasMano.casillaResultadoAnchoMm, marco.escalaLayout);
    const pisoCajaH = mmADiseno(medidasMano.casillaResultadoAltoMm, marco.escalaLayout);
    if (ficha.conDibujos) {
      const nFilas = Math.max(1, ficha.items.length);
      const sep = nFilas > 4 ? 10 : 14;
      const hFila = Math.max(66, Math.min(240, Math.floor((altoCuerpo - sep * (nFilas - 1)) / nFilas)));
      const yIni = y + Math.max(0, (altoCuerpo - (nFilas * hFila + sep * (nFilas - 1))) / 2);
      ficha.items.forEach((it, idx) => {
        const fy = yIni + idx * (hFila + sep);
        ctx.strokeStyle = '#666666';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(MARGEN, fy, anchoUtil, hFila);
        const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;

        const fsEq = Math.max(22, Math.min(36, Math.round(hFila * 0.34)));
        const wCaja = Math.max(54, Math.min(82, Math.max(pisoCajaW, Math.round(hFila * 0.62))));
        const hCaja = Math.max(44, Math.min(68, hFila - 16, Math.max(pisoCajaH, Math.round(hFila * 0.56))));
        const xCaja = xDer - 14 - wCaja;
        const eqTxt = `${it.a} ${it.signo} ${it.b} =`;
        ctx.font = `400 ${fsEq}px ${FUENTE_FICHA}`;
        const wEq = ctx.measureText(eqTxt).width;
        const xEqDer = xCaja - 12;
        const xEqIzq = xEqDer - wEq;

        const anchoMas = it.signo === '+' ? 32 : 0;
        const wDibDisp = Math.max(60, xEqIzq - (MARGEN + 16) - 18);
        const gapIcon = 5;
        // En una o en dos hileras, según con cuál queden los dibujos más grandes.
        const reparto = (porHilera: (n: number) => number) => {
          const colsA = porHilera(it.a);
          const colsB = it.signo === '+' ? porHilera(it.b) : 0;
          const hileras = Math.max(Math.ceil(it.a / colsA), colsB > 0 ? Math.ceil(it.b / colsB) : 1);
          const nCols = colsA + colsB;
          const tam = Math.max(
            22,
            Math.min(
              130,
              (hFila - 16 - (hileras - 1) * gapIcon) / hileras,
              (wDibDisp - anchoMas - Math.max(0, nCols - 1) * gapIcon) / nCols,
            ),
          );
          return { colsA, colsB, hileras, tam };
        };
        const unaHilera = reparto((n) => Math.max(1, n));
        const dosHileras = reparto((n) => (n <= 3 ? Math.max(1, n) : Math.ceil(n / 2)));
        const { colsA, colsB, hileras, tam } = dosHileras.tam > unaHilera.tam ? dosHileras : unaHilera;

        let dx = MARGEN + 16;
        const yArriba = fy + (hFila - hileras * tam - (hileras - 1) * gapIcon) / 2;
        const lugar = (k: number, cols: number) => ({
          x: dx + (k % cols) * (tam + gapIcon),
          y: yArriba + Math.floor(k / cols) * (tam + gapIcon),
        });
        for (let k = 0; k < it.a; k++) {
          const { x: ix, y: yIcon } = lugar(k, colsA);
          if (img) {
            dibujarImagenAjustada(ctx, img, ix, yIcon, tam, tam, true);
          } else {
            dibujarCirculoConteo(ctx, ix, yIcon, tam);
          }
          if (it.signo === '-' && k >= it.a - it.b) {
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = Math.max(2.6, tam * 0.055);
            ctx.beginPath();
            ctx.moveTo(ix + tam * 0.14, yIcon + tam * 0.14);
            ctx.lineTo(ix + tam * 0.86, yIcon + tam * 0.86);
            ctx.moveTo(ix + tam * 0.86, yIcon + tam * 0.14);
            ctx.lineTo(ix + tam * 0.14, yIcon + tam * 0.86);
            ctx.stroke();
          }
        }
        dx += colsA * (tam + gapIcon);
        if (it.signo === '+') {
          ctx.fillStyle = '#111111';
          ctx.font = `400 ${Math.max(22, Math.min(34, Math.round(tam * 0.56)))}px ${FUENTE_FICHA}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('+', dx + anchoMas / 2 - 2, fy + hFila / 2 + 1);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          dx += anchoMas;
          for (let k = 0; k < it.b; k++) {
            const { x: ix, y: yIcon } = lugar(k, colsB);
            if (img) {
              dibujarImagenAjustada(ctx, img, ix, yIcon, tam, tam, true);
            } else {
              dibujarCirculoConteo(ctx, ix, yIcon, tam);
            }
          }
        }
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${fsEq}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(eqTxt, xEqDer, fy + hFila / 2 + 1);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(xCaja, fy + (hFila - hCaja) / 2, wCaja, hCaja);
        if (ficha.conRespuestas) {
          ctx.textAlign = 'center';
          ctx.fillText(String(it.resultado), xCaja + wCaja / 2, fy + hFila / 2 + 1);
        }
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
      });
    } else if (ficha.formato === 'columna') {
      const cols = ficha.items.length <= 6 ? 2 : anchoUtil > 1000 ? 4 : 3;
      const filas = Math.max(1, Math.ceil(ficha.items.length / cols));
      const wCelda = anchoUtil / cols;
      const hCelda = Math.min(300, altoCuerpo / filas);
      const yIni = y + Math.max(0, (altoCuerpo - hCelda * filas) / 2);
      ficha.items.forEach((it, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const xCeldaIzq = MARGEN + col * wCelda;
        const cx = xCeldaIzq + wCelda / 2;
        const fsNum = Math.max(26, Math.min(42, Math.round(hCelda * 0.24)));
        const pasoLin = Math.round(fsNum * 1.18);
        const hBloqueOp = pasoLin * 3 + 10;
        const cy = yIni + fil * hCelda + Math.max(10, (hCelda - hBloqueOp) / 2);
        const halfW = Math.min(58, wCelda * 0.34);
        ctx.fillStyle = '#555555';
        ctx.font = `400 20px ${FUENTE_FICHA}`;
        ctx.fillText(`${idx + 1}.`, Math.max(xCeldaIzq + 8, cx - halfW - 34), cy);
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${fsNum}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'right';
        ctx.fillText(String(it.a), cx + halfW - 6, cy);
        ctx.fillText(`${it.signo}  ${it.b}`, cx + halfW - 6, cy + pasoLin);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx - halfW, cy + pasoLin * 2 + 2);
        ctx.lineTo(cx + halfW, cy + pasoLin * 2 + 2);
        ctx.stroke();
        if (ficha.conRespuestas) {
          ctx.fillText(String(it.resultado), cx + halfW - 6, cy + pasoLin * 2 + 10);
        }
        ctx.textAlign = 'left';
      });
    } else {
      const cols = anchoUtil > 900 && ficha.items.length > 6 ? 2 : 1;
      const filas = Math.max(1, Math.ceil(ficha.items.length / cols));
      const wCelda = anchoUtil / cols;
      const hCelda = Math.min(185, altoCuerpo / filas);
      const yIni = y + Math.max(0, (altoCuerpo - hCelda * filas) / 2);
      ficha.items.forEach((it, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const x0 = MARGEN + col * wCelda;
        const cy = yIni + fil * hCelda + hCelda / 2;
        const wCaja = Math.max(56, Math.min(86, Math.max(pisoCajaW, wCelda * 0.22)));
        const hCaja = Math.max(42, Math.min(64, hCelda * 0.64, Math.max(pisoCajaH, hCelda * 0.52)));
        const expr = `${it.a}  ${it.signo}  ${it.b}  =`;
        const wDispExpr = Math.max(60, wCelda - 56 - wCaja - 28);
        const fs = ajustarFuente(ctx, expr, 400, FUENTE_FICHA, Math.min(40, Math.round(hCelda * 0.34)), wDispExpr, 18);
        ctx.fillStyle = '#555555';
        ctx.font = `400 22px ${FUENTE_FICHA}`;
        ctx.textBaseline = 'middle';
        ctx.fillText(`${idx + 1}.`, x0 + 8, cy);
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
        const xExpr = x0 + 48;
        ctx.fillText(expr, xExpr, cy);
        const xCaja = Math.min(x0 + wCelda - wCaja - 12, xExpr + ctx.measureText(expr).width + 16);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(xCaja, cy - hCaja / 2, wCaja, hCaja);
        if (ficha.conRespuestas) {
          ctx.textAlign = 'center';
          ctx.fillText(String(it.resultado), xCaja + wCaja / 2, cy + 1);
          ctx.textAlign = 'left';
        }
        ctx.textBaseline = 'top';
      });
    }
  } else if (ficha.tipo === 'trazar-letras') {
    const nFilas = Math.max(1, ficha.filas.length);
    const sep = nFilas > 4 ? 10 : 14;
    const altoFila = Math.max(58, Math.min(240, Math.floor((altoCuerpo - sep * (nFilas - 1)) / nFilas)));
    const yIni = y + Math.max(0, (altoCuerpo - (nFilas * altoFila + sep * (nFilas - 1))) / 2);
    const kFila = Math.max(0.58, Math.min(1.45, altoFila / 180));
    ficha.filas.forEach((fila, i) => {
      const fy = yIni + i * (altoFila + sep);
      let gx = MARGEN;
      if (ficha.conDibujos) {
        const img = fila.dibujoRuta ? imagenes.get(fila.dibujoRuta) : undefined;
        const hEtiqueta = fila.palabraApoyo ? Math.max(18, Math.min(28, Math.round(altoFila * 0.26))) : 0;
        const lado = Math.max(34, Math.min(altoFila - hEtiqueta - 6, 150));
        if (img) {
          dibujarImagenAjustada(ctx, img, gx, fy + 2, lado, lado, true);
          if (fila.palabraApoyo) {
            ctx.fillStyle = '#222222';
            const fsAp = ajustarFuente(ctx, fila.palabraApoyo, 400, FUENTE_FICHA, Math.min(22, hEtiqueta), lado + 8, 14);
            ctx.font = `400 ${fsAp}px ${FUENTE_FICHA}`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText(fila.palabraApoyo, gx + lado / 2, fy + lado + 4);
            ctx.textAlign = 'left';
          }
          gx += lado + Math.min(26, Math.max(14, lado * 0.2));
        } else if (fila.palabraApoyo) {
          const wCard = Math.max(lado, Math.min(118, anchoUtil * 0.14));
          const hCard = Math.min(altoFila - 10, 74);
          dibujarTarjetaPalabraRespaldo(ctx, fila.palabraApoyo, gx, fy + (altoFila - hCard) / 2, wCard, hCard, true);
          gx += wCard + 18;
        }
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
        if (gx + wGlifo > xDer) break;
        dibujarGlifoTrazo(ctx, paso.t, gx, fy, wGlifo, altoFila, paso.m);
        gx += wGlifo + 10;
      }
      if (ficha.renglonLibre && gx + 70 < xDer) {
        dibujarPautaTresLineas(ctx, gx, xDer, fy, altoFila);
      }
    });
  } else if (ficha.tipo === 'silaba-inicial') {
    const n = Math.max(ficha.pares.length, 1);
    const hFila = Math.min(360, altoCuerpo / n);
    const yIni = y + Math.max(0, (altoCuerpo - hFila * n) / 2);
    const rAncla = Math.max(7, Math.min(11, mmADiseno(medidasMano.puntoUnionMm / 2, marco.escalaLayout)));
    const wLado = anchoUtil * (ficha.conCompletar ? 0.38 : 0.34);
    const tamImg = Math.max(44, Math.min(hFila - 18, 280, ficha.conCompletar ? wLado * 0.52 : wLado - 16));
    const wCardIzq = Math.max(96, Math.min(wLado - 12, Math.max(tamImg, 170)));
    const hCardIzq = Math.max(48, Math.min(hFila * 0.72, 120));
    const xPuntoIzqBase = MARGEN + (ficha.conCompletar ? wLado : tamImg) + 24;
    const xPuntoDer = xDer - Math.min(anchoUtil * 0.34, 300) - 24;
    const wCaja = Math.max(60, xDer - (xPuntoDer + 24));
    const hCaja = Math.max(44, Math.min(hFila * 0.74, 150));
    const xPuntosIzq: number[] = [];
    ficha.pares.forEach((par, i) => {
      const cy = yIni + i * hFila + hFila / 2;
      const img = par.dibujoRuta ? imagenes.get(par.dibujoRuta) : undefined;
      let xPunto = xPuntoIzqBase;
      if (img) {
        dibujarImagenAjustada(ctx, img, MARGEN, cy - tamImg / 2, tamImg, tamImg, true);
        if (ficha.conCompletar) {
          ctx.fillStyle = '#111111';
          const txt = `${ficha.conRespuestas ? par.silaba : '___'}${par.restoPalabra}`;
          const xTxt = MARGEN + tamImg + 14;
          const wDisp = Math.max(40, xPuntoIzqBase - xTxt - rAncla - 14);
          const fs = ajustarFuente(ctx, txt, 400, FUENTE_FICHA, Math.min(40, hFila * 0.28), wDisp, 16);
          ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
          ctx.textBaseline = 'middle';
          ctx.fillText(txt, xTxt, cy + 1);
          ctx.textBaseline = 'top';
        } else {
          xPunto = MARGEN + tamImg + 24;
        }
      } else {
        const pista = par.restoPalabra
          ? `${ficha.conRespuestas ? par.silaba : '___'}${par.restoPalabra}`
          : par.palabra;
        dibujarTarjetaPalabraRespaldo(ctx, pista, MARGEN, cy - hCardIzq / 2, wCardIzq, hCardIzq);
        xPunto = MARGEN + wCardIzq + 24;
      }
      xPunto = Math.min(xPunto, xPuntoDer - 60);
      xPuntosIzq[i] = xPunto;
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(xPunto, cy, rAncla, 0, Math.PI * 2);
      ctx.fill();
    });
    ficha.silabasOrdenadas.forEach((sil, j) => {
      const cy = yIni + j * hFila + hFila / 2;
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(xPuntoDer, cy, rAncla, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(xPuntoDer + 24, cy - hCaja / 2, wCaja, hCaja);
      const fsSil = ajustarFuente(ctx, sil.silaba, 400, FUENTE_FICHA, Math.min(64, hCaja * 0.52), wCaja - 18, 18);
      ctx.font = `400 ${fsSil}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sil.silaba, xPuntoDer + 24 + wCaja / 2, cy + 2);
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
        ctx.moveTo(xPuntosIzq[i] ?? xPuntoIzqBase, yIni + i * hFila + hFila / 2);
        ctx.lineTo(xPuntoDer, yIni + j * hFila + hFila / 2);
        ctx.stroke();
      });
    }
  } else if (ficha.tipo === 'vocabulario-ingles') {
    const n = ficha.items.length;
    if (n > 0) {
      const esDosVertical = Boolean(region.esDosVertical);
      const usarDosCols = esDosVertical && n > 2;

      const dibujarBloqueVocab = (
        itemsCol: typeof ficha.items,
        ordenDerIds: string[],
        xColIzq: number,
        wCol: number,
      ) => {
        const m = itemsCol.length;
        if (m === 0) return;
        const xColDer = xColIzq + wCol;
        const hFila = Math.min(400, altoCuerpo / m);
        const yIni = y + Math.max(0, (altoCuerpo - hFila * m) / 2);

        const dibujarDibujoEn = (it: (typeof ficha.items)[number], xSlot: number, wSlot: number, cy: number, alinearDer: boolean) => {
          const tam = Math.max(44, Math.min(hFila - 22, wSlot));
          const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
          if (img) {
            const dx = alinearDer ? xSlot + wSlot - tam : xSlot + (wSlot - tam) / 2;
            dibujarImagenAjustada(ctx, img, dx, cy - tam / 2, tam, tam, true);
          } else {
            const hCard = Math.max(46, Math.min(hFila * 0.68, 108));
            const wCard = Math.min(wSlot, Math.max(100, tam * 1.15));
            const dx = alinearDer ? xSlot + wSlot - wCard : xSlot + (wSlot - wCard) / 2;
            dibujarTarjetaPalabraRespaldo(ctx, it.es || it.en, dx, cy - hCard / 2, wCard, hCard);
          }
        };

        ctx.textBaseline = 'alphabetic';
        if (ficha.modo === 'trazar') {
          const wImg = Math.min(380, wCol * 0.34);
          itemsCol.forEach((it, i) => {
            const cy = yIni + i * hFila + hFila / 2;
            dibujarDibujoEn(it, xColIzq, wImg, cy, false);
            const x0 = xColIzq + wImg + 28;
            const wDisp = Math.max(70, xColDer - x0);
            const hCaja = Math.min(120, hFila * 0.44);
            const b1 = cy - hCaja * 0.12;
            const b2 = b1 + hCaja * 0.84;
            dibujarTextoTrazoVectorial(ctx, it.en, x0, b1 + 10 - hCaja * 0.82, wDisp, hCaja, {
              modo: ficha.conRespuestas ? 'solido' : 'punteado',
              alineacion: 'izq',
              fuenteRespaldo: FUENTE_FICHA,
            });
            ctx.strokeStyle = '#777777';
            ctx.lineWidth = 1.8;
            for (const b of [b1, b2]) {
              ctx.beginPath();
              ctx.moveTo(x0, b + 12);
              ctx.lineTo(xColDer, b + 12);
              ctx.stroke();
            }
          });
        } else {
          // Distribución horizontal equilibrada: elimina el vacío central excesivo pegando dibujo y palabra a sus puntos.
          const wImgCol = Math.min(360, wCol * 0.34);
          const wPalCol = Math.min(460, wCol * 0.42);
          const xPuntoIzq = xColIzq + wImgCol + 22;
          const xPuntoDer = Math.max(xPuntoIzq + 56, xColDer - wPalCol - 22);
          const wDerReal = Math.max(70, xColDer - (xPuntoDer + 24));

          let derecha = ordenDerIds
            .map((id) => itemsCol.find((x) => x.id === id))
            .filter((x): x is NonNullable<typeof x> => Boolean(x));
          if (derecha.length !== itemsCol.length) derecha = [...itemsCol];
          if (derecha.length >= 2 && derecha.every((it, idx) => it.id === itemsCol[idx].id)) {
            derecha = [...derecha.slice(1), derecha[0]];
          }

          itemsCol.forEach((it, i) => {
            const cy = yIni + i * hFila + hFila / 2;
            dibujarDibujoEn(it, xColIzq, wImgCol, cy, true);
            ctx.fillStyle = '#111111';
            ctx.beginPath();
            ctx.arc(xPuntoIzq, cy, 9, 0, Math.PI * 2);
            ctx.fill();
          });

          derecha.forEach((it, j) => {
            const cy = yIni + j * hFila + hFila / 2;
            ctx.fillStyle = '#111111';
            ctx.beginPath();
            ctx.arc(xPuntoDer, cy, 9, 0, Math.PI * 2);
            ctx.fill();
            const x0 = xPuntoDer + 24;
            if (ficha.modo === 'trazar-unir' && !ficha.conRespuestas) {
              const hCaja = Math.min(106, hFila * 0.44);
              dibujarTextoTrazoVectorial(ctx, it.en, x0, cy - hCaja * 0.56, wDerReal, hCaja, {
                modo: 'punteado',
                alineacion: 'izq',
                fuenteRespaldo: FUENTE_FICHA,
              });
            } else {
              const fs = ajustarFuente(ctx, it.en, 400, FUENTE_FICHA, Math.min(68, hFila * 0.28), wDerReal, 22);
              ctx.textAlign = 'left';
              ctx.fillStyle = '#111111';
              ctx.fillText(it.en, x0, cy + fs * 0.35);
            }
          });

          if (ficha.conRespuestas) {
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 3;
            itemsCol.forEach((it, i) => {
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
      };

      if (usarDosCols) {
        const mitad = Math.ceil(n / 2);
        const gapCols = 32;
        const wCol = (anchoUtil - gapCols) / 2;
        dibujarBloqueVocab(ficha.items.slice(0, mitad), ficha.ordenDerecha, MARGEN, wCol);
        ctx.save();
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(MARGEN + wCol + gapCols / 2, y + 6);
        ctx.lineTo(MARGEN + wCol + gapCols / 2, yFin - 6);
        ctx.stroke();
        ctx.restore();
        dibujarBloqueVocab(ficha.items.slice(mitad), ficha.ordenDerecha, MARGEN + wCol + gapCols, wCol);
      } else {
        dibujarBloqueVocab(ficha.items, ficha.ordenDerecha, MARGEN, anchoUtil);
      }
    }
  } else if (ficha.tipo === 'dibujar-guia') {
    const dibujarCuadriculaRect = (
      ox: number,
      oy: number,
      anchoC: number,
      altoC: number,
      tam: number,
      segs: [number, number, number, number][],
      espejo: boolean,
      mostrarEspejo: boolean,
    ) => {
      const pasoX = anchoC / tam;
      const pasoY = altoC / tam;
      ctx.strokeStyle = '#bbbbbb';
      ctx.lineWidth = 1.5;
      for (let i = 0; i <= tam; i++) {
        ctx.beginPath();
        ctx.moveTo(ox + i * pasoX, oy);
        ctx.lineTo(ox + i * pasoX, oy + altoC);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ox, oy + i * pasoY);
        ctx.lineTo(ox + anchoC, oy + i * pasoY);
        ctx.stroke();
      }
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(ox, oy, anchoC, altoC);
      if (espejo) {
        ctx.save();
        ctx.setLineDash([10, 8]);
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ox + anchoC / 2, oy);
        ctx.lineTo(ox + anchoC / 2, oy + altoC);
        ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      for (const [x1, y1, x2, y2] of segs) {
        ctx.beginPath();
        ctx.moveTo(ox + x1 * pasoX, oy + y1 * pasoY);
        ctx.lineTo(ox + x2 * pasoX, oy + y2 * pasoY);
        ctx.stroke();
      }
      if (espejo && mostrarEspejo) {
        ctx.save();
        ctx.strokeStyle = '#555555';
        ctx.setLineDash([8, 6]);
        for (const [x1, y1, x2, y2] of segs) {
          ctx.beginPath();
          ctx.moveTo(ox + (tam - x1) * pasoX, oy + y1 * pasoY);
          ctx.lineTo(ox + (tam - x2) * pasoX, oy + y2 * pasoY);
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    const dibujarCuadricula = (
      ox: number,
      oy: number,
      lado: number,
      tam: number,
      segs: [number, number, number, number][],
      espejo: boolean,
      mostrarEspejo: boolean,
    ) => dibujarCuadriculaRect(ox, oy, lado, lado, tam, segs, espejo, mostrarEspejo);

    const hRenglon = ficha.renglonLibre ? 58 : 0;
    const altoArea = Math.max(120, altoCuerpo - hRenglon);
    let usoDosFiguras = false;
    if (ficha.modo === 'cuadricula') {
      const hEt = 32;
      const gapApilado = 22;
      const gapLado = 44;
      const ladoApilado = Math.min(anchoUtil * 0.92, (altoArea - hEt * 2 - gapApilado - 12) / 2);
      const ladoLadoALado = Math.min((anchoUtil - gapLado) / 2, altoArea - hEt - 16);
      const apilar = ladoApilado > ladoLadoALado;
      const altoUnaPareja = hEt + ladoLadoALado;
      const sobraMasDeUnTercio = !apilar && (altoArea - altoUnaPareja) / Math.max(1, altoArea) > 1 / 3;

      ctx.fillStyle = '#222222';
      ctx.font = `400 24px ${FUENTE_FICHA}`;
      if (sobraMasDeUnTercio && ficha.segundaFigura) {
        // Dos parejas apiladas (arriba figura 1, abajo figura 2) para llenar hojas verticales sin desperdicio.
        usoDosFiguras = true;
        const gapParejas = 30;
        const lado = Math.max(80, Math.min((anchoUtil - gapLado) / 2, (altoArea - hEt * 2 - gapParejas - 8) / 2));
        const anchoTotal = lado * 2 + gapLado;
        const oxIzq = MARGEN + (anchoUtil - anchoTotal) / 2;
        const oxDer = oxIzq + lado + gapLado;
        const altoBloque = hEt * 2 + lado * 2 + gapParejas;
        const yIni = y + Math.max(0, (altoArea - altoBloque) / 2);

        const dibujarPareja = (
          oyPareja: number,
          tituloModelo: string,
          tam: number,
          segs: [number, number, number, number][],
        ) => {
          ctx.fillStyle = '#222222';
          ajustarFuente(ctx, tituloModelo, 400, FUENTE_FICHA, 23, lado, 15);
          ctx.fillText(tituloModelo, oxIzq, oyPareja);
          ctx.font = `400 23px ${FUENTE_FICHA}`;
          ctx.fillText('Ahora tú', oxDer, oyPareja);
          dibujarCuadricula(oxIzq, oyPareja + hEt, lado, tam, segs, false, false);
          dibujarCuadricula(oxDer, oyPareja + hEt, lado, tam, ficha.conRespuestas ? segs : [], false, false);
        };

        dibujarPareja(yIni, `1. Modelo · ${ficha.nombreFigura}`, ficha.tamCuadricula, ficha.segmentos);
        dibujarPareja(
          yIni + hEt + lado + gapParejas,
          `2. Modelo · ${ficha.segundaFigura.nombre}`,
          ficha.segundaFigura.tamCuadricula,
          ficha.segundaFigura.segmentos,
        );
      } else if (sobraMasDeUnTercio) {
        // Respaldo si el banco no trae segunda figura: cuadrículas rectangulares más altas que anchas.
        const wCuad = Math.max(80, (anchoUtil - gapLado) / 2);
        const hCuad = Math.max(wCuad, Math.min(altoArea - hEt - 12, wCuad * 1.35));
        const anchoTotal = wCuad * 2 + gapLado;
        const oxIzq = MARGEN + (anchoUtil - anchoTotal) / 2;
        const oxDer = oxIzq + wCuad + gapLado;
        const yG = y + hEt + Math.max(0, (altoArea - hEt - hCuad) / 2);
        ctx.fillText('Modelo', oxIzq, yG - hEt);
        ctx.fillText('Ahora tú', oxDer, yG - hEt);
        dibujarCuadriculaRect(oxIzq, yG, wCuad, hCuad, ficha.tamCuadricula, ficha.segmentos, false, false);
        dibujarCuadriculaRect(oxDer, yG, wCuad, hCuad, ficha.tamCuadricula, ficha.conRespuestas ? ficha.segmentos : [], false, false);
      } else if (apilar) {
        const lado = Math.max(80, ladoApilado);
        const altoTotal = hEt * 2 + lado * 2 + gapApilado;
        const yIni = y + Math.max(0, (altoArea - altoTotal) / 2);
        const ox = MARGEN + (anchoUtil - lado) / 2;
        ctx.fillText('Modelo', ox, yIni);
        dibujarCuadricula(ox, yIni + hEt, lado, ficha.tamCuadricula, ficha.segmentos, false, false);
        const ySeg = yIni + hEt + lado + gapApilado;
        ctx.fillText('Ahora tú', ox, ySeg);
        dibujarCuadricula(ox, ySeg + hEt, lado, ficha.tamCuadricula, ficha.conRespuestas ? ficha.segmentos : [], false, false);
      } else {
        const lado = Math.max(80, ladoLadoALado);
        const anchoTotal = lado * 2 + gapLado;
        const oxIzq = MARGEN + (anchoUtil - anchoTotal) / 2;
        const oxDer = oxIzq + lado + gapLado;
        const yG = y + hEt + Math.max(0, (altoArea - hEt - lado) / 2);
        ctx.fillText('Modelo', oxIzq, yG - hEt);
        ctx.fillText('Ahora tú', oxDer, yG - hEt);
        dibujarCuadricula(oxIzq, yG, lado, ficha.tamCuadricula, ficha.segmentos, false, false);
        dibujarCuadricula(oxDer, yG, lado, ficha.tamCuadricula, ficha.conRespuestas ? ficha.segmentos : [], false, false);
      }
    } else if (ficha.modo === 'simetria') {
      const lado = Math.max(100, Math.min(anchoUtil, altoArea - 16));
      const ox = MARGEN + (anchoUtil - lado) / 2;
      const oy = y + (altoArea - lado) / 2;
      dibujarCuadricula(ox, oy, lado, ficha.tamCuadricula, ficha.segmentos, true, ficha.conRespuestas);
    } else {
      const lado = Math.max(100, Math.min(anchoUtil, altoArea - 16));
      const ox = MARGEN + (anchoUtil - lado) / 2;
      const oy = y + (altoArea - lado) / 2;
      dibujarPuntosNormalizados(ctx, ficha.puntos, true, ox, oy, lado, ficha.conRespuestas);
    }
    if (ficha.renglonLibre) {
      dibujarRenglonEscrituraLibre(
        ctx,
        MARGEN,
        y + altoArea + 14,
        anchoUtil,
        usoDosFiguras ? 'Nombres de los dibujos:' : 'Nombre del dibujo:',
        ficha.conRespuestas
          ? usoDosFiguras && ficha.segundaFigura
            ? `${ficha.nombreFigura} y ${ficha.segundaFigura.nombre}`
            : ficha.nombreFigura
          : undefined,
      );
    }
  } else if (ficha.tipo === 'colorear') {
    const hRenglon = ficha.renglonLibre ? 58 : 0;
    const altoMarco = Math.max(80, altoCuerpo - hRenglon - 6);
    if (ficha.modo === 'lamina' && ficha.lamina) {
      const img = imagenes.get(ficha.lamina.ruta);
      if (img) {
        dibujarImagenAjustada(ctx, img, MARGEN, y, anchoUtil, altoMarco, true);
      } else {
        // Sin lámina de respaldo inventada en el código: se informa con sobriedad si no existe la imagen.
        ctx.save();
        ctx.strokeStyle = '#888888';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([8, 6]);
        ctx.strokeRect(MARGEN, y, anchoUtil, altoMarco);
        ctx.setLineDash([]);
        ctx.fillStyle = '#555555';
        const avisoLam = 'Esta lámina no está disponible en este paquete.';
        const fs = ajustarFuente(ctx, avisoLam, 400, FUENTE_FICHA, 26, anchoUtil - 48, 16);
        ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(avisoLam, MARGEN + anchoUtil / 2, y + altoMarco / 2);
        ctx.restore();
      }
    } else {
      const cols = ficha.objetos.length === 1 ? 1 : 2;
      const filas = Math.max(1, Math.ceil(ficha.objetos.length / cols));
      const gapObj = 18;
      const wCelda = (anchoUtil - gapObj * (cols - 1)) / cols;
      const hCelda = (altoMarco - gapObj * (filas - 1)) / filas;
      ficha.objetos.forEach((o, idx) => {
        const col = idx % cols;
        const fil = Math.floor(idx / cols);
        const img = imagenes.get(o.ruta);
        const cx = MARGEN + col * (wCelda + gapObj);
        const cy = y + fil * (hCelda + gapObj);
        ctx.strokeStyle = '#999999';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx, cy, wCelda, hCelda);
        if (img) {
          dibujarImagenAjustada(ctx, img, cx + 18, cy + 12, wCelda - 36, Math.max(40, hCelda - 62), true);
          ctx.fillStyle = '#111111';
          const fsObj = ajustarFuente(ctx, o.es, 400, FUENTE_FICHA, 28, wCelda - 24, 16);
          ctx.font = `400 ${fsObj}px ${FUENTE_FICHA}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(o.es, cx + wCelda / 2, cy + hCelda - 24);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
        } else {
          dibujarTarjetaPalabraRespaldo(ctx, o.es, cx + 20, cy + 16, wCelda - 40, Math.max(60, hCelda - 32));
        }
      });
    }
    if (ficha.renglonLibre) {
      dibujarRenglonEscrituraLibre(ctx, MARGEN, y + altoMarco + 14, anchoUtil, 'Escribe sobre tu dibujo:');
    }
  } else if (ficha.tipo === 'relacionar') {
    const n = ficha.pares.length;
    if (n > 0) {
      const hFila = Math.min(360, altoCuerpo / n);
      const yIni = y + Math.max(0, (altoCuerpo - hFila * n) / 2);
      const largo = ficha.modo === 'palabra-definicion';
      const esCantidad = ficha.modo === 'numero-cantidad';
      const wLado = anchoUtil * (largo ? 0.37 : esCantidad ? 0.52 : 0.34);
      const wLadoDer = anchoUtil * (largo ? 0.37 : esCantidad ? 0.2 : 0.34);
      const xIzqFin = MARGEN + wLado;
      const sepAnclaCant = Math.max(mmADiseno(8, marco.escalaLayout), 38);
      const xPuntoIzq = xIzqFin + (esCantidad ? sepAnclaCant : 24);
      const xPuntoDer = xDer - wLadoDer - 24;
      const rAncla = Math.max(8, Math.min(11, mmADiseno(medidasMano.puntoUnionMm / 2, marco.escalaLayout)));
      const xPuntosIzq: number[] = [];
      const derecha = ficha.ordenDerecha
        .map((id) => ficha.pares.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p));

      const dibujarAnclaRel = (ax: number, ay: number) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(ax, ay, esCantidad ? 10 : rAncla, 0, Math.PI * 2);
        if (esCantidad) {
          // Aro hueco ○: así un niño de 5 años nunca confunde el ancla con otro punto para contar.
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.6;
          ctx.stroke();
        } else {
          ctx.fillStyle = '#111111';
          ctx.fill();
        }
        ctx.restore();
      };

      ficha.pares.forEach((par, i) => {
        const cy = yIni + i * hFila + hFila / 2;
        let xPunto = xPuntoIzq;
        if (par.izqCantidad != null) {
          const img = par.izqDibujoRuta ? imagenes.get(par.izqDibujoRuta) : undefined;
          const wCardMax = Math.max(96, Math.min(wLado, xPuntoDer - MARGEN - sepAnclaCant - 54));
          const padCard = 12;
          const colsCant = par.izqCantidad > 5 ? Math.ceil(par.izqCantidad / 2) : Math.max(1, par.izqCantidad);
          const filasCant = Math.ceil(par.izqCantidad / colsCant);
          const tam = Math.max(
            20,
            Math.min(
              130,
              (wCardMax - padCard * 2 - (colsCant - 1) * 8) / colsCant,
              (hFila - 28 - padCard * 2 - (filasCant - 1) * 8) / filasCant,
            ),
          );
          const wContenido = colsCant * tam + (colsCant - 1) * 8;
          const hContenido = filasCant * tam + (filasCant - 1) * 8;
          const wCard = Math.min(wCardMax, Math.max(wContenido + padCard * 2, wCardMax * 0.72));
          const hCard = Math.min(hFila - 14, hContenido + padCard * 2);
          const xCard = MARGEN;
          const yCard = cy - hCard / 2;

          ctx.save();
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(xCard, yCard, wCard, hCard);
          ctx.strokeStyle = '#444444';
          ctx.lineWidth = 1.8;
          ctx.strokeRect(xCard, yCard, wCard, hCard);
          ctx.restore();

          const x0 = xCard + (wCard - wContenido) / 2;
          const y0 = yCard + (hCard - hContenido) / 2;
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
          xPunto = Math.min(xCard + wCard + sepAnclaCant, xPuntoDer - 52);
        } else if (par.izqDibujoRuta) {
          const img = imagenes.get(par.izqDibujoRuta);
          const tam = Math.max(44, Math.min(hFila - 18, 280, wLado - 12));
          if (img) {
            dibujarImagenAjustada(ctx, img, MARGEN + (wLado - tam), cy - tam / 2, tam, tam, true);
            xPunto = MARGEN + wLado + 22;
          } else {
            const wBox = wLado - 8;
            const hBox = Math.max(46, Math.min(hFila * 0.72, 130));
            dibujarTarjetaPalabraRespaldo(ctx, par.izqTexto || par.derTexto, MARGEN, cy - hBox / 2, wBox, hBox);
            xPunto = MARGEN + wBox + 22;
          }
        } else {
          const wBox = wLado - 8;
          const hBox = Math.max(46, Math.min(hFila * 0.74, 150));
          dibujarTarjetaPalabraRespaldo(ctx, par.izqTexto ?? '', MARGEN, cy - hBox / 2, wBox, hBox);
          xPunto = MARGEN + wBox + 22;
        }
        xPunto = Math.min(xPunto, xPuntoDer - 48);
        xPuntosIzq[i] = xPunto;
        dibujarAnclaRel(xPunto, cy);
      });

      derecha.forEach((par, j) => {
        const cy = yIni + j * hFila + hFila / 2;
        dibujarAnclaRel(xPuntoDer, cy);
        ctx.strokeStyle = '#222222';
        ctx.lineWidth = 2.2;
        const wDer = Math.max(60, xDer - (xPuntoDer + 24));
        const hDer = Math.max(46, Math.min(hFila * 0.8, 170));
        ctx.strokeRect(xPuntoDer + 24, cy - hDer / 2, wDer, hDer);
        ctx.fillStyle = '#111111';
        if (ficha.modo === 'palabra-definicion') {
          let fsDef = Math.round(Math.min(28, hDer * 0.24));
          ctx.font = `400 ${fsDef}px ${FUENTE_FICHA}`;
          let lineas = envolverTexto(ctx, par.derTexto, wDer - 24);
          while (fsDef > 14 && (lineas.length > 3 || lineas.length * fsDef * 1.24 > hDer - 14)) {
            fsDef -= 2;
            ctx.font = `400 ${fsDef}px ${FUENTE_FICHA}`;
            lineas = envolverTexto(ctx, par.derTexto, wDer - 24);
          }
          const visibles = lineas.slice(0, 3);
          const paso = fsDef * 1.22;
          const y0 = cy - ((visibles.length - 1) * paso) / 2;
          ctx.textBaseline = 'middle';
          visibles.forEach((lin, li) => {
            ctx.fillText(lin, xPuntoDer + 36, y0 + li * paso);
          });
          ctx.textBaseline = 'top';
        } else {
          ajustarFuente(ctx, par.derTexto, 400, FUENTE_FICHA, Math.min(64, hDer * 0.52), wDer - 26, 20);
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'center';
          ctx.fillText(par.derTexto, xPuntoDer + 24 + wDer / 2, cy + 2);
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
          ctx.fillStyle = b.centro && !ficha.ahorrarTinta ? '#eef2ff' : '#ffffff';
          ctx.fillRect(bx, oy, wBox, hBox);
          if (!b.centro) ctx.setLineDash([7, 5]);
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = b.centro ? 3 : 2.3;
          ctx.strokeRect(bx, oy, wBox, hBox);
          ctx.restore();
          if (b.val) {
            ctx.fillStyle = '#111111';
            const fs = ajustarFuente(ctx, b.val, 400, FUENTE_FICHA, Math.min(54, hBox * 0.44), wBox - 16, 18);
            ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(b.val, bx + wBox / 2, oy + hBox / 2 + 2);
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
          }
        });
      });
    } else if (ficha.modo === 'camino' && ficha.series[0]) {
      const casillas = ficha.series[0].casillas;
      const m = casillas.length;
      let porFila = casillasPorFilaCamino(anchoUtil);
      if (m < porFila * 2) porFila = Math.max(2, Math.ceil(m / 2));
      const filas = Math.ceil(m / porFila);
      const hFilaC = altoCuerpo / filas;
      const r = Math.max(24, Math.min(96, (anchoUtil / porFila) * 0.39, hFilaC * 0.36));
      const pasoX = (anchoUtil - r * 2) / Math.max(1, porFila - 1);
      const centro = (k: number) => {
        const fi = Math.floor(k / porFila);
        const ci = k % porFila;
        const col = fi % 2 === 0 ? ci : porFila - 1 - ci;
        return { cx: MARGEN + r + col * pasoX, cy: y + hFilaC * fi + hFilaC / 2 };
      };
      ctx.save();
      ctx.strokeStyle = '#888888';
      ctx.lineWidth = 7;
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
        ctx.fillStyle = !c.oculto && !ficha.ahorrarTinta ? '#eef2ff' : '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        if (c.oculto) ctx.setLineDash([7, 5]);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = c.oculto ? 2.4 : 3.2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (c.oculto && !ficha.conRespuestas) {
          ctx.fillStyle = '#999999';
          ctx.font = `400 ${Math.round(r * 0.6)}px ${FUENTE_FICHA}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', cx, cy + 2);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
        }
        if (!c.oculto || ficha.conRespuestas) {
          ctx.fillStyle = '#111111';
          const fs = ajustarFuente(ctx, c.valor, 400, FUENTE_FICHA, Math.round(r * 0.62), r * 1.5, 16);
          ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(c.valor, cx, cy + 2);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
        }
      });
    } else {
      const n = Math.max(1, ficha.series.length);
      const hBloque = Math.min(380, altoCuerpo / n);
      const yIni = y + Math.max(0, (altoCuerpo - hBloque * n) / 2);
      const tren = ficha.modo === 'tren';
      const hEtiqueta = 30;
      const hRuedas = tren ? 30 : 0;
      const hBox = Math.max(52, Math.min(hBloque - hEtiqueta - hRuedas - 18, 170));
      ficha.series.forEach((serie, si) => {
        const ocupado = hEtiqueta + hBox + hRuedas;
        const by = yIni + si * hBloque + Math.max(2, (hBloque - ocupado) / 2);
        // Solo la etiqueta alineada a la derecha sobre la serie (sin rótulo flotante que choque).
        ctx.fillStyle = '#222222';
        const fsEt = ajustarFuente(ctx, serie.etiqueta, 400, FUENTE_FICHA, 26, anchoUtil, 16);
        ctx.font = `400 ${fsEt}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'right';
        ctx.fillText(serie.etiqueta, xDer, by);
        ctx.textAlign = 'left';

        const m = Math.max(1, serie.casillas.length);
        const cy = by + hEtiqueta;
        const gap = tren ? 18 : 14;
        const wLoco = tren ? Math.min(hBox * 1.15, anchoUtil * 0.2) : 0;
        const xVagones = MARGEN + (tren ? wLoco + gap : 0);
        const anchoVagones = Math.max(120, xDer - xVagones);
        const wBox = (anchoVagones - gap * (m - 1)) / m;

        if (tren) {
          // Enganche continuo entre locomotora y todos los vagones
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 3.8;
          ctx.beginPath();
          ctx.moveTo(MARGEN + wLoco * 0.7, cy + hBox * 0.66);
          ctx.lineTo(xDer - wBox * 0.5, cy + hBox * 0.66);
          ctx.stroke();
          dibujarLocomotora(ctx, MARGEN, cy, wLoco, hBox, ficha.ahorrarTinta);
        }

        serie.casillas.forEach((c, ci) => {
          const bx = xVagones + ci * (wBox + gap);
          ctx.save();
          // En ahorro de tinta el fondo siempre es #ffffff puro; dado = borde sólido grueso, vacío = punteado.
          ctx.fillStyle = !c.oculto && !ficha.ahorrarTinta ? '#eff6ff' : '#ffffff';
          ctx.fillRect(bx, cy, wBox, hBox);
          if (c.oculto) ctx.setLineDash([7, 5]);
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = c.oculto ? 2.4 : 3.2;
          ctx.strokeRect(bx, cy, wBox, hBox);
          ctx.restore();
          if (tren) {
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 2.4;
            const rr = Math.max(8, Math.min(16, wBox * 0.11));
            for (const f of [0.27, 0.73]) {
              ctx.beginPath();
              ctx.arc(bx + wBox * f, cy + hBox + rr + 2, rr, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
          }
          if (c.oculto && !ficha.conRespuestas) {
            ctx.fillStyle = '#999999';
            ctx.font = `400 ${Math.round(Math.min(64, hBox * 0.44, wBox * 0.48))}px ${FUENTE_FICHA}`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('?', bx + wBox / 2, cy + hBox / 2 + 2);
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
          }
          if (!c.oculto || ficha.conRespuestas) {
            ctx.fillStyle = '#111111';
            const fs = ajustarFuente(ctx, c.valor, 400, FUENTE_FICHA, Math.min(64, hBox * 0.46), wBox - 16, 18);
            ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(c.valor, bx + wBox / 2, cy + hBox / 2 + 2);
            if (c.oculto && ficha.conRespuestas) {
              const wTxt = ctx.measureText(c.valor).width;
              ctx.strokeStyle = '#111111';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.moveTo(bx + wBox / 2 - wTxt / 2, cy + hBox / 2 + fs * 0.44);
              ctx.lineTo(bx + wBox / 2 + wTxt / 2, cy + hBox / 2 + fs * 0.44);
              ctx.stroke();
            }
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
          }
        });
      });
    }
  } else if (ficha.tipo === 'unir-puntos') {
    const hRenglon = ficha.renglonLibre ? 58 : 0;
    const altoArea = Math.max(120, altoCuerpo - hRenglon);
    const lado = Math.max(120, Math.min(anchoUtil, altoArea - 12));
    const ox = MARGEN + (anchoUtil - lado) / 2;
    const oy = y + (altoArea - lado) / 2;
    dibujarPuntosNormalizados(ctx, ficha.puntos, ficha.cerrada, ox, oy, lado, ficha.conRespuestas);
    if (ficha.renglonLibre) {
      dibujarRenglonEscrituraLibre(
        ctx,
        MARGEN,
        y + altoArea + 14,
        anchoUtil,
        '¿Qué figura apareció?',
        ficha.conRespuestas ? ficha.nombreFigura : undefined,
      );
    }
  } else if (ficha.tipo === 'completar-palabra') {
    const hBanco = 80;
    ctx.strokeStyle = '#222222';
    ctx.lineWidth = 2;
    ctx.strokeRect(MARGEN, y, anchoUtil, hBanco);
    const coloresChip = ['#fee2e2', '#dbeafe', '#fef9c3', '#dcfce7', '#ffedd5', '#f3e8ff'];
    const nBanco = Math.max(1, ficha.banco.length);
    const wChip = Math.min(130, (anchoUtil - 32) / nBanco - 10);
    const totalW = nBanco * (wChip + 10) - 10;
    const fsBanco = tamComun(ctx, ficha.banco.map((b) => b.texto), 400, FUENTE_FICHA, 30, Math.max(20, wChip - 12), 16);
    let cx = MARGEN + (anchoUtil - totalW) / 2;
    ficha.banco.forEach((b) => {
      ctx.fillStyle = ficha.ahorrarTinta ? '#ffffff' : coloresChip[b.colorIdx % coloresChip.length];
      ctx.fillRect(cx, y + 14, wChip, 52);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, y + 14, wChip, 52);
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${fsBanco}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.texto, cx + wChip / 2, y + 40);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      cx += wChip + 10;
    });

    const yGrid = y + hBanco + 20;
    const cols = ficha.items.length >= 4 && anchoUtil >= 620 ? 2 : 1;
    const filas = Math.max(1, Math.ceil(ficha.items.length / cols));
    const gap = 18;
    const wCaja = (anchoUtil - gap * (cols - 1)) / cols;
    const hCaja = Math.min(360, (yFin - yGrid - gap * (filas - 1)) / filas);
    const yIniGrid = yGrid + Math.max(0, (yFin - yGrid - (hCaja * filas + gap * (filas - 1))) / 2);
    const wHuecoMin = mmADiseno(medidasMano.casillaLetraMm, marco.escalaLayout);

    ficha.items.forEach((it, idx) => {
      const col = idx % cols;
      const fil = Math.floor(idx / cols);
      const bx = MARGEN + col * (wCaja + gap);
      const by = yIniGrid + fil * (hCaja + gap);
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, wCaja, hCaja);
      const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
      const hZonaPal = Math.max(52, Math.min(82, hCaja * 0.34));
      const lado = Math.max(36, Math.min(wCaja - 36, hCaja - hZonaPal - 18, 240));
      let hayApoyoArriba = false;
      if (img) {
        dibujarImagenAjustada(ctx, img, bx + (wCaja - lado) / 2, by + 12, lado, lado, true);
        hayApoyoArriba = true;
      } else if (it.pista) {
        const wPista = Math.min(wCaja - 36, 220);
        const hPista = Math.max(40, Math.min(68, hCaja - hZonaPal - 24));
        dibujarTarjetaPalabraRespaldo(ctx, it.pista, bx + (wCaja - wPista) / 2, by + Math.max(12, (hCaja - hZonaPal - hPista) / 2), wPista, hPista, true);
        hayApoyoArriba = true;
      }

      // Palabra con línea subrayada proporcional al ancho real del faltante (más clara que «___»).
      const yPal = hayApoyoArriba ? by + hCaja - hZonaPal * 0.48 : by + hCaja / 2;
      let fsPal = Math.round(Math.min(48, hZonaPal * 0.62));
      const wSlotCalc = (fs: number) => Math.max(wHuecoMin * 0.85, Math.max(1, it.faltante.length) * fs * 0.72 + 12);
      const medirTotal = (fs: number) => {
        ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
        return ctx.measureText(it.antes).width + wSlotCalc(fs) + ctx.measureText(it.despues).width + 8;
      };
      while (fsPal > 18 && medirTotal(fsPal) > wCaja - 24) fsPal -= 2;
      ctx.font = `400 ${fsPal}px ${FUENTE_FICHA}`;
      const wAntes = ctx.measureText(it.antes).width;
      const wDesp = ctx.measureText(it.despues).width;
      const wSlot = Math.min(wCaja - 24 - wAntes - wDesp, wSlotCalc(fsPal));
      const xStart = bx + (wCaja - (wAntes + wSlot + wDesp + 6)) / 2;

      ctx.fillStyle = '#111111';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      if (it.antes) ctx.fillText(it.antes, xStart, yPal);
      const xSlot = xStart + wAntes + (it.antes ? 3 : 0);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(xSlot, yPal + fsPal * 0.42);
      ctx.lineTo(xSlot + wSlot, yPal + fsPal * 0.42);
      ctx.stroke();
      if (ficha.conRespuestas) {
        ctx.fillStyle = ficha.ahorrarTinta ? '#111111' : '#1d4ed8';
        ctx.textAlign = 'center';
        ctx.fillText(it.faltante, xSlot + wSlot / 2, yPal - 1);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#111111';
      }
      if (it.despues) ctx.fillText(it.despues, xSlot + wSlot + 3, yPal);
      ctx.textBaseline = 'top';
    });
  } else if (ficha.tipo === 'colorear-clave') {
    const nClave = Math.max(1, ficha.clave.length);
    // Clave en una sola fila uniforme hasta 5 entradas (sin fila huérfana de 1 ítem).
    const colsClave = nClave <= 5 ? nClave : 3;
    const filasClave = Math.ceil(nClave / colsClave);
    const hEntrada = ficha.ahorrarTinta ? 86 : 102;
    const hBarra = filasClave * hEntrada + 20;
    ctx.strokeStyle = '#222222';
    ctx.lineWidth = 2;
    ctx.strokeRect(MARGEN, y, anchoUtil, hBarra);
    const wItem = (anchoUtil - 20) / colsClave;
    const codigoDe = (c: (typeof ficha.clave)[number]) => c.codigo ?? c.etiqueta;
    const codigosClave = ficha.clave.map(codigoDe);
    const tamCelda = (lado: number) => tamComun(ctx, codigosClave, 400, FUENTE_FICHA, Math.min(44, lado * 0.42), lado - 12, 14);

    // Un punto del color junto a su nombre, para que se entienda sin saber leer (también con ahorro de tinta).
    const muestraColor = (x: number, yc: number, hex: string) => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + 8, yc, 8, 0, Math.PI * 2);
      ctx.fillStyle = hex;
      ctx.fill();
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    };

    ficha.clave.forEach((c, i) => {
      const ix = MARGEN + 10 + (i % colsClave) * wItem;
      const iy = y + 10 + Math.floor(i / colsClave) * hEntrada;
      const cyE = iy + hEntrada / 2;
      const cod = codigoDe(c);

      if (ficha.ahorrarTinta) {
        // B/N limpio: tarjeta blanca con tira de trama + código/forma y texto legible, sin manchas grises.
        const pad = 6;
        const wCard = wItem - pad * 2;
        const hCard = hEntrada - 12;
        const cxCard = ix + pad;
        const cyCard = iy + 6;
        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cxCard, cyCard, wCard, hCard);
        ctx.strokeStyle = '#222222';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(cxCard, cyCard, wCard, hCard);

        // Recuadro izquierdo con código/forma (y pequeña trama en respuestas o como clave visual)
        const wBadge = Math.min(54, wCard * 0.34);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cxCard, cyCard, wBadge, hCard);
        if (ficha.conRespuestas) {
          dibujarTramaBN(ctx, i, cxCard + 2, cyCard + 2, wBadge - 4, hCard - 4, 8);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(cxCard + wBadge * 0.18, cyCard + hCard * 0.18, wBadge * 0.64, hCard * 0.64);
        }
        ctx.strokeStyle = '#222222';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cxCard + wBadge, cyCard);
        ctx.lineTo(cxCard + wBadge, cyCard + hCard);
        ctx.stroke();

        ctx.fillStyle = '#111111';
        ctx.textBaseline = 'middle';
        if (c.forma) {
          dibujarFormaClave(ctx, c.forma, cxCard + wBadge / 2, cyE, Math.min(18, wBadge * 0.32));
        } else {
          const fsCod = ajustarFuente(ctx, cod, 400, FUENTE_FICHA, 30, wBadge - 8, 16);
          ctx.font = `400 ${fsCod}px ${FUENTE_FICHA}`;
          ctx.textAlign = 'center';
          ctx.fillText(cod, cxCard + wBadge / 2, cyE + 1);
          ctx.textAlign = 'left';
        }

        const xTxt = cxCard + wBadge + 10;
        const wTxt = Math.max(36, cxCard + wCard - xTxt - 8);
        if (c.codigo) {
          const fsPal = ajustarFuente(ctx, c.etiqueta, 400, FUENTE_FICHA, 22, wTxt, 14);
          ctx.font = `400 ${fsPal}px ${FUENTE_FICHA}`;
          ctx.fillText(c.etiqueta, xTxt, cyE - 12);
          muestraColor(xTxt, cyE + 14, c.colorHex);
          const fsCol = ajustarFuente(ctx, c.colorNombre, 400, FUENTE_FICHA, 22, wTxt - 22, 14);
          ctx.font = `400 ${fsCol}px ${FUENTE_FICHA}`;
          ctx.fillStyle = '#333333';
          ctx.fillText(c.colorNombre, xTxt + 22, cyE + 14);
        } else {
          muestraColor(xTxt, cyE + 1, c.colorHex);
          const fsCol = ajustarFuente(ctx, c.colorNombre, 400, FUENTE_FICHA, 26, wTxt - 22, 15);
          ctx.font = `400 ${fsCol}px ${FUENTE_FICHA}`;
          ctx.fillText(c.colorNombre, xTxt + 22, cyE + 1);
        }
        ctx.restore();
      } else {
        const wMancha = Math.min(126, wItem * 0.44);
        const tamRot = tamComun(ctx, codigosClave, 400, FUENTE_FICHA, 34, wMancha - 24, 16);
        const cxM = ix + wMancha / 2 + 8;
        dibujarMancha(ctx, cxM, cyE, wMancha / 2, 36, c.colorHex, i);
        ctx.fillStyle = '#111111';
        ctx.textBaseline = 'middle';
        if (c.forma) {
          dibujarFormaClave(ctx, c.forma, cxM, cyE, 22);
        } else {
          ctx.font = `400 ${tamRot}px ${FUENTE_FICHA}`;
          ctx.textAlign = 'center';
          ctx.fillText(cod, cxM, cyE + 2);
          ctx.textAlign = 'left';
        }
        const xTexto = ix + wMancha + 24;
        const wTxt = Math.max(36, ix + wItem - xTexto - 6);
        ctx.fillStyle = '#111111';
        if (c.codigo) {
          ajustarFuente(ctx, c.etiqueta, 400, FUENTE_FICHA, 22, wTxt, 14);
          ctx.fillText(c.etiqueta, xTexto, cyE - 12);
          ajustarFuente(ctx, c.colorNombre, 400, FUENTE_FICHA, 22, wTxt, 14);
          ctx.fillText(c.colorNombre, xTexto, cyE + 14);
        } else {
          ajustarFuente(ctx, c.colorNombre, 400, FUENTE_FICHA, 26, wTxt, 15);
          ctx.fillText(c.colorNombre, xTexto, cyE + 2);
        }
        ctx.textBaseline = 'top';
      }
    });

    // Mosaico: ocupa todo el espacio restante con casillas cuadradas centradas
    const yMosaico = y + hBarra + 24;
    const altoMosaico = Math.max(80, yFin - yMosaico - (ficha.conRespuestas && ficha.figura ? 44 : 0));
    const lado = Math.min(anchoUtil / ficha.columnas, altoMosaico / ficha.filas);
    const wMosaico = lado * ficha.columnas;
    const hMosaico = lado * ficha.filas;
    const ox = MARGEN + (anchoUtil - wMosaico) / 2;
    const oy = yMosaico + (altoMosaico - hMosaico) / 2;
    if (ficha.conRespuestas && ficha.figura) {
      ctx.fillStyle = '#111111';
      ctx.font = `400 28px ${FUENTE_FICHA}`;
      ctx.textAlign = 'center';
      ctx.fillText(`Figura que aparece: ${ficha.figura}`, MARGEN + anchoUtil / 2, oy + hMosaico + 10);
      ctx.textAlign = 'left';
    }
    const tamLetraCelda = tamCelda(lado);
    ficha.celdas.forEach((claveIdx, idx) => {
      const col = idx % ficha.columnas;
      const fil = Math.floor(idx / ficha.columnas);
      const entrada = ficha.clave[claveIdx] ?? ficha.clave[0];
      const cx = ox + col * lado;
      const cy = oy + fil * lado;
      if (ficha.conRespuestas) {
        if (ficha.ahorrarTinta) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(cx, cy, lado, lado);
          dibujarTramaBN(ctx, claveIdx, cx, cy, lado, lado, Math.max(7, Math.round(lado * 0.16)));
        } else {
          ctx.fillStyle = `${entrada.colorHex}88`;
          ctx.fillRect(cx, cy, lado, lado);
        }
      }
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 2;
      ctx.strokeRect(cx, cy, lado, lado);
      if (ficha.conRespuestas && ficha.ahorrarTinta && claveIdx > 0) {
        const wBack = lado * 0.56;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cx + (lado - wBack) / 2, cy + (lado - wBack) / 2, wBack, wBack);
      }
      if (entrada.forma) {
        dibujarFormaClave(ctx, entrada.forma, cx + lado / 2, cy + lado / 2, lado * 0.28);
      } else {
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${tamLetraCelda}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(codigoDe(entrada), cx + lado / 2, cy + lado / 2 + 2);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
      }
    });
  } else if (ficha.tipo === 'sopa-letras') {
    const n = ficha.tam;
    const nPal = ficha.palabras.length;
    const colsLista = anchoUtil > 1000 ? 3 : 2;
    const filasLista = Math.max(1, Math.ceil(nPal / colsLista));
    const hFilaLista = Math.min(48, Math.max(32, Math.floor(altoCuerpo * 0.24 / filasLista)));
    const hLista = filasLista * hFilaLista + 22;
    const lado = Math.max(24, Math.min(anchoUtil / n, (altoCuerpo - hLista - 20) / n));
    const ox = MARGEN + (anchoUtil - lado * n) / 2;
    const oy = y;
    ctx.save();
    ctx.strokeStyle = '#888888';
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
      for (const p of ficha.palabras) {
        const len = p.texto.length;
        const x1 = ox + (p.c + 0.5) * lado;
        const y1 = oy + (p.r + 0.5) * lado;
        const x2 = ox + (p.c + p.dc * (len - 1) + 0.5) * lado;
        const y2 = oy + (p.r + p.dr * (len - 1) + 0.5) * lado;
        if (ficha.ahorrarTinta) {
          // Cápsula hueca de alto contraste en B/N (sin mancha gris sobre las letras).
          const dx = x2 - x1;
          const dy = y2 - y1;
          const dist = Math.hypot(dx, dy);
          const ang = Math.atan2(dy, dx);
          const rCap = lado * 0.38;
          ctx.save();
          ctx.translate(x1, y1);
          ctx.rotate(ang);
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(0, 0, rCap, Math.PI / 2, (Math.PI * 3) / 2);
          ctx.arc(dist, 0, rCap, -Math.PI / 2, Math.PI / 2);
          ctx.closePath();
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.lineCap = 'round';
          ctx.lineWidth = lado * 0.68;
          ctx.strokeStyle = 'rgba(37, 99, 235, 0.22)';
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${Math.round(lado * 0.58)}px ${FUENTE_FICHA}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) ctx.fillText(ficha.grilla[r][c], ox + (c + 0.5) * lado, oy + (r + 0.5) * lado + 2);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    // Lista de palabras para buscar
    const yLista = oy + n * lado + 22;
    const wCol = anchoUtil / colsLista;
    const tamBox = Math.min(26, Math.max(18, hFilaLista - 14));
    ficha.palabras.forEach((p, i) => {
      const col = Math.floor(i / filasLista);
      const fil = i % filasLista;
      const lx = MARGEN + col * wCol + 8;
      const ly = yLista + fil * hFilaLista;
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(lx, ly + (hFilaLista - tamBox) / 2, tamBox, tamBox);
      ctx.fillStyle = '#111111';
      const fs = ajustarFuente(ctx, p.texto.toUpperCase(), 400, FUENTE_FICHA, Math.min(30, hFilaLista * 0.62), wCol - tamBox - 34, 16);
      ctx.font = `400 ${fs}px ${FUENTE_FICHA}`;
      ctx.textBaseline = 'middle';
      ctx.fillText(p.texto.toUpperCase(), lx + tamBox + 14, ly + hFilaLista / 2 + 1);
      ctx.textBaseline = 'top';
    });
  } else if (ficha.tipo === 'laberinto') {
    const { columnas, filas } = ficha;
    // Separación real >= 5 mm entre ENTRADA / META y los muros del laberinto.
    const sepEtiqueta = mmADiseno(5, marco.escalaLayout);
    const hEtiqueta = 28;
    const espacioTop = hEtiqueta + sepEtiqueta;
    const espacioBot = hEtiqueta + sepEtiqueta;
    const padFlecha = 26;
    const altoDisp = Math.max(80, altoCuerpo - espacioTop - espacioBot);
    const anchoDisp = Math.max(80, anchoUtil - padFlecha * 2);
    const lado = Math.min(anchoDisp / columnas, altoDisp / filas);
    const wLab = lado * columnas;
    const hLab = lado * filas;
    const ox = MARGEN + (anchoUtil - wLab) / 2;
    const oy = y + espacioTop + (altoDisp - hLab) / 2;
    const centro = (k: number) => ({ x: ox + ((k % columnas) + 0.5) * lado, y: oy + (Math.floor(k / columnas) + 0.5) * lado });

    if (ficha.conRespuestas) {
      ctx.save();
      ctx.strokeStyle = ficha.ahorrarTinta ? '#111111' : 'rgba(37, 99, 235, 0.55)';
      ctx.lineWidth = Math.max(4, Math.min(12, lado * 0.16));
      if (ficha.ahorrarTinta) ctx.setLineDash([10, 8]);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ficha.camino.forEach((k, i) => { const p = centro(k); if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = Math.max(3.6, Math.min(7.5, lado * 0.085));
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
    if (imgIni) {
      dibujarImagenAjustada(ctx, imgIni, ini.x - lado * 0.4, ini.y - lado * 0.4, lado * 0.8, lado * 0.8, ficha.ahorrarTinta);
    }
    // Si falta la imagen de entrada, la casilla 0 queda limpia y basta la flecha superior de ENTRADA.
    const imgMeta = ficha.metaRuta ? imagenes.get(ficha.metaRuta) : undefined;
    if (imgMeta) {
      dibujarImagenAjustada(ctx, imgMeta, fin.x - lado * 0.4, fin.y - lado * 0.4, lado * 0.8, lado * 0.8, true);
    } else {
      dibujarBanderaMeta(ctx, fin.x, fin.y, Math.max(10, lado * 0.34));
    }

    // Flecha de entrada apuntando hacia la apertura superior de la celda 0
    dibujarFlechaVectorial(ctx, ox + lado * 0.5, oy - sepEtiqueta * 0.82, ox + lado * 0.5, oy - 3, 8);
    // Flecha de salida saliendo por la apertura derecha de la última celda (dentro del margen derecho)
    const xSalIni = ox + wLab + 3;
    const xSalFin = Math.min(xDer - 4, ox + wLab + padFlecha - 2);
    if (xSalFin > xSalIni + 8) {
      dibujarFlechaVectorial(ctx, xSalIni, fin.y, xSalFin, fin.y, 8);
    }

    ctx.fillStyle = '#111111';
    ctx.font = `400 24px ${FUENTE_FICHA}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('ENTRADA', Math.max(MARGEN, ox), oy - sepEtiqueta);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('META', Math.min(xDer, ox + wLab), oy + hLab + sepEtiqueta);
    ctx.textAlign = 'left';
  } else if (ficha.tipo === 'ordenar-letras') {
    const n = Math.max(1, ficha.items.length);
    const hFila = Math.min(280, altoCuerpo / n);
    const yIni = y + Math.max(0, (altoCuerpo - hFila * n) / 2);
    const tamImg = Math.max(56, Math.min(hFila - 20, Math.max(116, mmADiseno(32, marco.escalaLayout)), anchoUtil * 0.24));
    ficha.items.forEach((it, i) => {
      const fy = yIni + i * hFila;
      ctx.strokeStyle = '#999999';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(MARGEN, fy + hFila - 3);
      ctx.lineTo(xDer, fy + hFila - 3);
      ctx.stroke();

      const img = it.dibujoRuta ? imagenes.get(it.dibujoRuta) : undefined;
      const yImg = fy + (hFila - tamImg) / 2;
      let xIni = MARGEN;
      if (img) {
        dibujarImagenAjustada(ctx, img, MARGEN + 4, yImg, tamImg, tamImg, true);
        xIni = MARGEN + tamImg + 28;
      } else if (it.pista) {
        // Sin dibujo pero con pista en español: tarjeta limpia en lugar de un recuadro con «?».
        const wCard = Math.max(tamImg, Math.min(180, anchoUtil * 0.24));
        const hCard = Math.max(48, Math.min(hFila * 0.62, 92));
        dibujarTarjetaPalabraRespaldo(ctx, it.pista, MARGEN + 4, fy + (hFila - hCard) / 2, wCard, hCard, true);
        xIni = MARGEN + wCard + 26;
      }

      const wDisp = Math.max(80, xDer - xIni);
      const len = Math.max(1, it.palabra.length);
      const gapTile = len > 7 ? 8 : 12;
      const lado = Math.max(28, Math.min(88, (wDisp - (len - 1) * gapTile) / len, (hFila - 40) / 2));
      const anchoTiles = len * lado + (len - 1) * gapTile;
      const xCentrado = xIni + Math.max(0, (wDisp - anchoTiles) / 2);
      const sepVert = Math.min(12, Math.max(6, (hFila - lado * 2) * 0.24));
      const yArriba = fy + hFila / 2 - lado - sepVert / 2;
      const yAbajo = fy + hFila / 2 + sepVert / 2;
      for (let k = 0; k < len; k++) {
        const bx = xCentrado + k * (lado + gapTile);
        // Letras revueltas (#ffffff puro en ahorro de tinta) y casillas punteadas para ordenar.
        ctx.fillStyle = ficha.ahorrarTinta ? '#ffffff' : '#fef9c3';
        ctx.fillRect(bx, yArriba, lado, lado);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.6;
        ctx.strokeRect(bx, yArriba, lado, lado);
        ctx.fillStyle = '#111111';
        ctx.font = `400 ${Math.round(lado * 0.58)}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(it.revueltas[k] ?? '', bx + lado / 2, yArriba + lado / 2 + 2);

        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(bx, yAbajo, lado, lado);
        ctx.setLineDash([7, 5]);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(bx, yAbajo, lado, lado);
        ctx.restore();

        if (ficha.conRespuestas) {
          ctx.fillStyle = '#111111';
          ctx.fillText(it.palabra[k] ?? '', bx + lado / 2, yAbajo + lado / 2 + 2);
        } else if (ficha.pistaPrimeraLetra && k === 0) {
          // Pista de la primera letra en Transición y 1.° para apoyar la decodificación inicial.
          ctx.fillStyle = '#555555';
          ctx.fillText(it.palabra[0] ?? '', bx + lado / 2, yAbajo + lado / 2 + 2);
        }
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
      }
    });
  } else if ('ejercicios' in ficha) {
    // Ejercicios de texto: recordatorio opcional, banco de palabras (1.° y 2.° en traducir),
    // recuadro de dibujo opcional y filas centradas verticalmente siempre dentro de márgenes.
    let yCursor = y;
    if (ficha.pista) {
      ctx.save();
      const txtPista = `Recuerda: ${ficha.pista}`;
      const fsPista = ajustarFuente(ctx, txtPista, 400, FUENTE_FICHA, 24, anchoUtil - 28, 16);
      ctx.font = `400 ${fsPista}px ${FUENTE_FICHA}`;
      const linPista = envolverTexto(ctx, txtPista, anchoUtil - 28).slice(0, 2);
      const pasoP = fsPista * 1.24;
      const hCajaP = Math.max(40, linPista.length * pasoP + 16);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(MARGEN, yCursor, anchoUtil, hCajaP);
      ctx.strokeStyle = '#888888';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(MARGEN, yCursor, anchoUtil, hCajaP);
      ctx.fillStyle = '#222222';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      linPista.forEach((lin, li) => ctx.fillText(lin, MARGEN + 14, yCursor + 8 + li * pasoP));
      ctx.restore();
      yCursor += hCajaP + 16;
    }

    if (ficha.banco && ficha.banco.length > 0) {
      ctx.save();
      const fsChip = Math.min(26, Math.max(18, Math.round(anchoUtil * 0.025)));
      ctx.font = `400 ${fsChip}px ${FUENTE_FICHA}`;
      const hChip = fsChip + 18;
      const gapX = 10;
      const gapY = 10;
      const padBox = 14;
      const wInner = anchoUtil - padBox * 2;
      const tituloBanco = 'Banco de palabras:';
      const wTitulo = ctx.measureText(tituloBanco).width;
      const filasChips: { texto: string; w: number }[][] = [[]];
      let anchoFila = 0;
      for (const pal of ficha.banco) {
        const w = Math.min(wInner, Math.ceil(ctx.measureText(pal).width) + 28);
        const cur = filasChips[filasChips.length - 1];
        if (cur.length > 0 && anchoFila + gapX + w > wInner) {
          filasChips.push([{ texto: pal, w }]);
          anchoFila = w;
        } else {
          cur.push({ texto: pal, w });
          anchoFila = cur.length === 1 ? w : anchoFila + gapX + w;
        }
      }
      const hEtBanco = fsChip + 10;
      const hBoxBanco = padBox + hEtBanco + filasChips.length * hChip + Math.max(0, filasChips.length - 1) * gapY + padBox;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(MARGEN, yCursor, anchoUtil, hBoxBanco);
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(MARGEN, yCursor, anchoUtil, hBoxBanco);

      ctx.fillStyle = '#333333';
      ctx.font = `400 ${Math.min(22, fsChip)}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(tituloBanco, MARGEN + padBox, yCursor + padBox - 2, Math.max(60, Math.min(wTitulo + 8, wInner)));

      ctx.font = `400 ${fsChip}px ${FUENTE_FICHA}`;
      filasChips.forEach((filaC, fi) => {
        const totalW = filaC.reduce((s, c) => s + c.w, 0) + Math.max(0, filaC.length - 1) * gapX;
        let cx = MARGEN + padBox + Math.max(0, (wInner - totalW) / 2);
        const cyChip = yCursor + padBox + hEtBanco + fi * (hChip + gapY);
        for (const ch of filaC) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(cx, cyChip, ch.w, hChip);
          ctx.strokeStyle = '#222222';
          ctx.lineWidth = 1.6;
          ctx.strokeRect(cx, cyChip, ch.w, hChip);
          ctx.fillStyle = '#111111';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ch.texto, cx + ch.w / 2, cyChip + hChip / 2 + 1);
          cx += ch.w + gapX;
        }
      });
      ctx.restore();
      yCursor += hBoxBanco + 18;
    }

    const cols = ficha.columnas;
    const filas = Math.max(1, Math.ceil(ficha.ejercicios.length / cols));
    const altoDisp = Math.max(80, yFin - yCursor);
    const usarRecuadroDibujo = Boolean(ficha.conRecuadroDibujo && cols === 1 && altoDisp / filas >= 84 && anchoUtil >= 560);
    const topeFila = usarRecuadroDibujo ? 210 : 185;
    const hFila = Math.min(topeFila, altoDisp / filas);
    const yIni = yCursor + Math.max(0, (altoDisp - hFila * filas) / 2);
    const wCol = anchoUtil / cols;
    const pisoCaja = mmADiseno(medidasMano.casillaResultadoAltoMm, marco.escalaLayout);

    ficha.ejercicios.forEach((it, idx) => {
      const col = idx % cols;
      const fila = Math.floor(idx / cols);
      const x0 = MARGEN + col * wCol;
      const ladoDib = usarRecuadroDibujo ? Math.max(58, Math.min(hFila - 18, 148, wCol * 0.28)) : 0;
      const xColMax = x0 + wCol - 10 - (usarRecuadroDibujo ? ladoDib + 22 : 0);
      const cy = yIni + fila * hFila + hFila / 2;

      if (usarRecuadroDibujo) {
        const xDib = x0 + wCol - 10 - ladoDib;
        const yDib = cy - ladoDib / 2;
        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(xDib, yDib, ladoDib, ladoDib);
        ctx.strokeStyle = '#444444';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(xDib, yDib, ladoDib, ladoDib);
        ctx.fillStyle = '#777777';
        ctx.font = `400 ${Math.max(14, Math.min(18, Math.round(ladoDib * 0.14)))}px ${FUENTE_FICHA}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('Dibuja', xDib + 8, yDib + 6);
        ctx.restore();
      }

      const huecos = it.partes.filter((q) => q === null).length;
      const textos = it.partes.filter((q): q is string => q !== null);
      const anchoNum = 42;
      let tam = Math.min(44, Math.max(22, Math.round(hFila * 0.34)));
      let hueco = it.hueco === 'caja'
        ? Math.min(76, Math.max(pisoCaja, Math.round(hFila * 0.54)))
        : Math.min(260, Math.round((xColMax - x0) * 0.42));
      let sepParte = 14;
      const minHueco = it.hueco === 'caja' ? 30 : 56;
      const wLimite = Math.max(80, xColMax - x0 - 8);

      const medir = () => {
        ctx.font = `400 ${tam}px ${FUENTE_FICHA}`;
        return textos.reduce((a, t) => a + ctx.measureText(t).width, 0) + Math.max(0, it.partes.length - 1) * sepParte + huecos * hueco + anchoNum;
      };
      while (medir() > wLimite && (tam > 16 || hueco > minHueco || sepParte > 6)) {
        if (tam > 16) tam -= 2;
        if (medir() > wLimite && hueco > minHueco) hueco = Math.max(minHueco, hueco - 8);
        if (medir() > wLimite && sepParte > 6) sepParte -= 2;
      }
      // Ajuste proporcional final para garantizar cero desborde incluso con 4+ huecos en media carta.
      if (huecos > 0 && medir() > wLimite) {
        ctx.font = `400 ${tam}px ${FUENTE_FICHA}`;
        const fijo = textos.reduce((a, t) => a + ctx.measureText(t).width, 0) + Math.max(0, it.partes.length - 1) * sepParte + anchoNum;
        hueco = Math.max(22, Math.floor((wLimite - fijo) / huecos));
      }

      let x = x0 + 6;
      ctx.fillStyle = '#555555';
      ctx.font = `400 ${Math.min(22, tam)}px ${FUENTE_FICHA}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${idx + 1}.`, x, cy);
      x += anchoNum;
      let k = 0;
      for (const parte of it.partes) {
        if (parte !== null) {
          ctx.fillStyle = '#111111';
          ctx.font = `400 ${tam}px ${FUENTE_FICHA}`;
          ctx.textAlign = 'left';
          ctx.fillText(parte, x, cy);
          x += ctx.measureText(parte).width + sepParte;
        } else {
          const resp = it.respuestas[k++] ?? '';
          const wHuecoReal = Math.max(18, Math.min(hueco, xColMax - x));
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 2.4;
          if (it.hueco === 'caja') {
            ctx.strokeRect(x, cy - wHuecoReal / 2, wHuecoReal, wHuecoReal);
          } else {
            ctx.beginPath();
            ctx.moveTo(x, cy + tam * 0.45);
            ctx.lineTo(x + wHuecoReal, cy + tam * 0.45);
            ctx.stroke();
          }
          if (ficha.conRespuestas) {
            ctx.fillStyle = ficha.ahorrarTinta ? '#111111' : '#1d4ed8';
            const fsResp = ajustarFuente(
              ctx,
              resp,
              400,
              FUENTE_FICHA,
              Math.min(tam, it.hueco === 'caja' ? wHuecoReal * 0.62 : tam),
              Math.max(16, wHuecoReal - 6),
              14,
            );
            ctx.font = `400 ${fsResp}px ${FUENTE_FICHA}`;
            ctx.textAlign = 'center';
            ctx.fillText(resp, x + wHuecoReal / 2, cy + (it.hueco === 'caja' ? 2 : -2));
            ctx.textAlign = 'left';
          }
          x += wHuecoReal + sepParte;
        }
      }
      ctx.textBaseline = 'top';
    });
  } else if (ficha.tipo === 'texto-punteado') {
    const textoActivo = (ficha.usarNombreNino && apodoNino?.trim() ? apodoNino.trim() : ficha.textoBase).slice(0, 16);
    const n = Math.max(1, ficha.filas.length);
    const hFila = Math.min(240, altoCuerpo / n);
    const yIni = y + Math.max(0, (altoCuerpo - hFila * n) / 2);
    ficha.filas.forEach((fila, idx) => {
      const fy = yIni + idx * hFila;
      const yBase = fy + hFila * 0.82;
      dibujarPautaTresLineas(ctx, MARGEN, xDer, fy, hFila);

      const mostrar = fila.tipo !== 'libre' || ficha.conRespuestas;
      if (mostrar) {
        const factorTam = fila.tamano === 'grande' ? 1 : fila.tamano === 'mediano' ? 0.86 : 0.74;
        const hCaja = hFila * factorTam;
        const yCaja = yBase - hCaja * 0.82;
        const esModelo = fila.tipo === 'modelo' || (fila.tipo === 'libre' && ficha.conRespuestas);
        const esFantasma = fila.tipo === 'repaso' && ficha.estilo === 'fantasma';
        const modoTrazo = esModelo ? 'solido' : esFantasma ? 'fantasma' : 'punteado';
        if (textoActivo.length <= 4) {
          // Palabras o letras cortas: se repiten a lo largo del renglón con ritmo uniforme.
          const wEstimado = Math.max(hCaja * 0.72, textoActivo.length * hCaja * 0.56);
          const gapRep = Math.max(24, hCaja * 0.28);
          const rep = Math.max(1, Math.min(5, Math.floor((anchoUtil + gapRep) / (wEstimado + gapRep))));
          const wBloque = (anchoUtil - gapRep * (rep - 1)) / rep;
          for (let r = 0; r < rep; r++) {
            const rx = MARGEN + r * (wBloque + gapRep);
            dibujarTextoTrazoVectorial(ctx, textoActivo, rx, yCaja, wBloque, hCaja, {
              modo: modoTrazo,
              alineacion: 'centro',
              fuenteRespaldo: FUENTE_FICHA,
            });
          }
        } else {
          dibujarTextoTrazoVectorial(ctx, textoActivo, MARGEN, yCaja, anchoUtil, hCaja, {
            modo: modoTrazo,
            alineacion: 'centro',
            fuenteRespaldo: FUENTE_FICHA,
          });
        }
      }
    });
  } else if (
    ficha.tipo === 'monedas-billetes' ||
    ficha.tipo === 'relojes' ||
    ficha.tipo === 'recta-numerica' ||
    ficha.tipo === 'ordenar-oracion'
  ) {
    pintarCuerpoFichaP5(ctx, ficha, imagenes, region);
  }
}

function pintarPagina(
  ficha: FichaGenerada,
  imagenes: Map<string, HTMLImageElement>,
  apodoNino: string | undefined,
  encabezado: EncabezadoInstitucional | undefined,
  celda: CeldaHoja,
  formato: FormatoHoja,
  firmaImg: HTMLImageElement | null,
): HTMLCanvasElement {
  // La escala de acomodo depende solo del tamaño físico en mm (150 DPI base); el DPI solo mejora la nitidez.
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

  const imgCab = encabezado?.logoDataUrl
    ? imagenes.get(encabezado.logoDataUrl) ?? null
    : imagenes.get(ficha.personajeRuta) ?? null;

  const opMarco: MarcoFichaOpciones = {
    formato,
    celda,
    grado: ficha.grado,
    gradoNombre: ficha.gradoNombre,
    materia: ficha.materia,
    titulo: ficha.titulo,
    tituloTema: ficha.tituloTema,
    consigna: ficha.consigna,
    iconoAccion: iconoAccionDeTipo(ficha.tipo),
    apodoNino,
    encabezado,
    imagenCabecera: imgCab,
    ahorrarTinta: ficha.ahorrarTinta,
    sello: ficha.conRespuestas ? 'HOJA DE RESPUESTAS' : undefined,
    mostrarDatos: true,
    conAutoevaluacion: ficha.conAutoevaluacion !== false && !ficha.conRespuestas,
    omitirFirma: ficha.omitirFirma,
    firmaImg,
  };

  const marco = dibujarMarcoSuperiorUnificado(ctx, opMarco);
  pintarCuerpoFichaEnRegion(
    ctx,
    ficha,
    imagenes,
    {
      xIzq: marco.margenH,
      xDer: marco.xDer,
      yInicio: marco.yCuerpoInicio,
      yFin: marco.yCuerpoFin,
      escalaLayout: marco.escalaLayout,
      esDosVertical: formato.hojasPorPagina === 2 && formato.orientacion === 'vertical',
    },
    apodoNino,
  );

  // Autoevaluación opcional y pie unificado con firma-gris.png
  dibujarMarcoInferiorUnificado(ctx, marco, opMarco);

  return canvas;
}

/** Pone las fichas en su lugar de la hoja (1 o 2) y marca la línea de corte cuando son 2. */
export function componerHoja(celdas: HTMLCanvasElement[], formato: FormatoHoja, dpi = DPI): HTMLCanvasElement {
  const g = geometriaHoja(formato, dpi);
  const factor = dpi / DPI;
  const canvas = document.createElement('canvas');
  canvas.width = g.ancho;
  canvas.height = g.alto;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, g.ancho, g.alto);
  g.celdas.forEach((c, i) => ctx.drawImage(celdas[i] ?? celdas[0], c.x, c.y));
  if (g.corte) {
    ctx.save();
    ctx.strokeStyle = '#444444';
    ctx.lineWidth = 2 * factor;
    ctx.setLineDash([12 * factor, 10 * factor]);
    ctx.beginPath();
    ctx.moveTo(g.corte[0], g.corte[1]);
    ctx.lineTo(g.corte[2], g.corte[3]);
    ctx.stroke();
    ctx.restore();
  }
  return canvas;
}

export async function prepararFuentes() {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await Promise.all([
      document.fonts.load('400 40px "Didact Gothic"'),
      document.fonts.load('400 22px "Didact Gothic"'),
      document.fonts.load('700 30px Outfit'),
      document.fonts.load('600 22px Outfit'),
    ]).catch(() => undefined);
    await document.fonts.ready;
  }
}

function liberarCanvas(canvas: HTMLCanvasElement) {
  canvas.width = 0;
  canvas.height = 0;
}

/**
 * Dibuja las hojas de la ficha: una por niño (1 por hoja) o de a dos (2 por hoja).
 * Con `soloPrimera` solo dibuja las del primer niño, que es lo que necesita la vista previa.
 */
export async function renderizarHojas(
  ficha: FichaGenerada,
  apodos: (string | undefined)[],
  formato: FormatoHoja,
  encabezado?: EncabezadoInstitucional,
  soloPrimera = false,
  dpi = DPI,
): Promise<HTMLCanvasElement[]> {
  await prepararFuentes();
  const [imagenes, firmaImg] = await Promise.all([precargarImagenes(ficha, encabezado), cargarFirmaGris()]);
  const lista = apodos.length > 0 ? apodos : [undefined];
  const g = geometriaHoja(formato, dpi);
  const partes = paginarFicha(ficha, g.celdas[0]);
  const dibujar = (parte: FichaGenerada, apodo: string | undefined, i: number) =>
    pintarPagina(parte, imagenes, apodo, encabezado, g.celdas[i] ?? g.celdas[0], formato, firmaImg);
  const hojas: HTMLCanvasElement[] = [];
  if (formato.hojasPorPagina === 2) {
    for (let i = 0; i < lista.length; i += 2) {
      // Con un solo nombre (o ninguno), las dos mitades de la hoja son iguales.
      const otro = i + 1 < lista.length ? lista[i + 1] : lista[i];
      for (const parte of partes) {
        hojas.push(componerHoja([dibujar(parte, lista[i], 0), dibujar(parte, otro, 1)], formato, dpi));
      }
      if (soloPrimera) break;
    }
  } else {
    for (const apodo of lista) {
      for (const parte of partes) hojas.push(componerHoja([dibujar(parte, apodo, 0)], formato, dpi));
      if (soloPrimera) break;
    }
  }
  return hojas;
}

export interface PaginaPdf {
  jpeg: Uint8Array<ArrayBuffer>;
  pxW: number;
  pxH: number;
  ptW: number;
  ptH: number;
}

/** Empaqueta páginas JPEG de tamaños iguales o mixtos en un archivo PDF 1.4 válido sin librerías externas. */
export function empaquetarPdfPaginas(paginas: PaginaPdf[]): Blob {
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

  const n = paginas.length;
  const idsPaginas = Array.from({ length: n }, (_, k) => `${3 + k * 3} 0 R`).join(' ');

  iniciarObj(1);
  escribir('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  iniciarObj(2);
  escribir(`<< /Type /Pages /Kids [${idsPaginas}] /Count ${n} >>\nendobj\n`);

  for (let k = 0; k < n; k++) {
    const pageId = 3 + k * 3;
    const imgId = 4 + k * 3;
    const contentId = 5 + k * 3;
    const pag = paginas[k];
    const contenido = `q\n${pag.ptW} 0 0 ${pag.ptH} 0 0 cm\n/Im${k} Do\nQ\n`;

    iniciarObj(pageId);
    escribir(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pag.ptW} ${pag.ptH}] /Resources << /XObject << /Im${k} ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`,
    );

    iniciarObj(imgId);
    escribir(
      `<< /Type /XObject /Subtype /Image /Width ${pag.pxW} /Height ${pag.pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pag.jpeg.length} >>\nstream\n`,
    );
    escribir(pag.jpeg);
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

/** Convierte una lista de imágenes JPEG del mismo tamaño en un archivo PDF 1.4 válido. */
export function empaquetarPdf(
  paginasJpeg: Uint8Array<ArrayBuffer>[],
  g: { ancho: number; alto: number; ptAncho: number; ptAlto: number },
): Blob {
  return empaquetarPdfPaginas(
    paginasJpeg.map((jpeg) => ({ jpeg, pxW: g.ancho, pxH: g.alto, ptW: g.ptAncho, ptH: g.ptAlto })),
  );
}

export function canvasAJpegBytes(canvas: HTMLCanvasElement): Promise<Uint8Array<ArrayBuffer>> {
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

/** Renderiza una ficha secuencialmente hoja por hoja para cuidar la memoria en celulares de gama baja. */
async function renderizarSecuencialAJpeg(
  ficha: FichaGenerada,
  apodos: (string | undefined)[],
  formato: FormatoHoja,
  encabezado: EncabezadoInstitucional | undefined,
  dpi: number,
  firmaImg: HTMLImageElement | null,
): Promise<Uint8Array<ArrayBuffer>[]> {
  const imagenes = await precargarImagenes(ficha, encabezado);
  const lista = apodos.length > 0 ? apodos : [undefined];
  const g = geometriaHoja(formato, dpi);
  const partes = paginarFicha(ficha, g.celdas[0]);
  const paginas: Uint8Array<ArrayBuffer>[] = [];

  if (formato.hojasPorPagina === 2) {
    const pares: [string | undefined, string | undefined][] =
      lista.length === 1
        ? [[lista[0], lista[0]]]
        : Array.from({ length: Math.ceil(lista.length / 2) }, (_, idx) => {
            const a = lista[idx * 2];
            const b = idx * 2 + 1 < lista.length ? lista[idx * 2 + 1] : a;
            return [a, b];
          });
    for (const [a, b] of pares) for (const parte of partes) {
      const izq = pintarPagina(parte, imagenes, a, encabezado, g.celdas[0], formato, firmaImg);
      const der = pintarPagina(parte, imagenes, b, encabezado, g.celdas[1] ?? g.celdas[0], formato, firmaImg);
      const hoja = componerHoja([izq, der], formato, dpi);
      liberarCanvas(izq);
      liberarCanvas(der);
      paginas.push(await canvasAJpegBytes(hoja));
      liberarCanvas(hoja);
    }
  } else {
    for (const apodo of lista) for (const parte of partes) {
      const cel = pintarPagina(parte, imagenes, apodo, encabezado, g.celdas[0], formato, firmaImg);
      const hoja = componerHoja([cel], formato, dpi);
      liberarCanvas(cel);
      paginas.push(await canvasAJpegBytes(hoja));
      liberarCanvas(hoja);
    }
  }
  return paginas;
}

/** Genera y descarga el PDF con el papel y la orientación elegidos (200 DPI en computador, 150 DPI en gama baja). */
export async function descargarPdfFicha(
  ficha: FichaGenerada,
  apodos: (string | undefined)[],
  formato: FormatoHoja,
  encabezado?: EncabezadoInstitucional,
  apoyo?: FichaGenerada | null,
): Promise<void> {
  await prepararFuentes();
  const dpi = dpiExportacion();
  const firmaImg = await cargarFirmaGris();
  const paginas = await renderizarSecuencialAJpeg(ficha, apodos, formato, encabezado, dpi, firmaImg);
  if (apoyo) {
    paginas.push(...(await renderizarSecuencialAJpeg(apoyo, [undefined], formato, encabezado, dpi, firmaImg)));
  }
  const blob = empaquetarPdf(paginas, geometriaHoja(formato, dpi));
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
  else if (datos.temasPensum.length) tarjetas.push({ icono: icoAprendo, color: '#1b5e50', titulo: 'Qué trabaja este tema', parrafos: [{ t: datos.temasPensum.slice(0, 5).join(' · ').replace(/\p{L}/u, (l) => l.toUpperCase()).replace(/([^.!?])$/, '$1.') }] });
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
