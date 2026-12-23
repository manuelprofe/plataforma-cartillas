// Completa los dibujos a color que no salen de una lámina de línea, con el mismo trazo oscuro y sin emojis:
//  1. escenas y conteos armados con íconos (cuentos, rimas, «tres», «arriba»): se rearman con nuestros dibujos;
//  2. figuras sencillas (círculo, piezas, botella): conservan su color y reciben el trazo;
//  3. símbolos dibujados aquí (colores, números, relojes, flechas, signos y caritas).
// Uso: node herramientas/fichas/escenas.mjs [muestra.png]  -> public/fichas/dibujos/color/<ícono>.webp y src/dibujosColor.json
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { chromium } from '../../scripts/pruebas/comun.mjs';

const T = '#14100e', DIR = 'public/fichas/dibujos/color';
const MAPA = 'src/dibujosColor.json';
const crudo = readFileSync(MAPA, 'utf8');
const color = JSON.parse(crudo);
// Los que salen de una lámina coloreada nunca se vuelven a hacer aquí.
const pintados = new Set(readFileSync('herramientas/fichas/colores.jsonl', 'utf8').split('\n').filter(Boolean).flatMap((l) => Object.keys(JSON.parse(l))));
const b64 = (r, tipo) => `data:${tipo};base64,${readFileSync(r).toString('base64')}`;
const fuente = b64('node_modules/@fontsource/outfit/files/outfit-latin-800-normal.woff2', 'font/woff2');

// --- 3. Símbolos: lienzo de 100 × 100 ---
const C = { rojo: '#e5383b', azul: '#2f9be6', marino: '#2f4b8f', cielo: '#a9dcf5', verde: '#3bb273', hoja: '#5cb85c', selva: '#3f8f46', amarillo: '#ffd23f', naranja: '#ff8c2b', morado: '#7b4fc9', rosado: '#f27fb2', rosa: '#f27c8d', cafe: '#8a5a33', gris: '#b8bcc4', oscuro: '#4a4a52', boca: '#b03a48', crema: '#fff3d6' };
const bola = (c, b = '#fff') => `<circle cx="50" cy="50" r="42" fill="${c}"/><path d="M24 42a29 29 0 0 1 18-18" fill="none" stroke="${b}" stroke-width="6" opacity=".75"/>`;
const placa = (c) => `<rect x="7" y="7" width="86" height="86" rx="16" fill="${c}"/>`;
const letra = (t, y, z, x = 50, c = '#fff') => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" fill="${c}" stroke="${T}" stroke-width="5" paint-order="stroke">${t}</text>`;
const flecha = (g, c = C.azul) => `<g transform="rotate(${g} 50 50)"><path d="M8 37h44V16l40 34-40 34V63H8z" fill="${c}"/></g>`;
const doble = (g) => `<g transform="rotate(${g} 50 50)"><path d="M4 50l28-27v16h36V23l28 27-28 27V61H32v16z" fill="${C.azul}"/></g>`;
const giro = `<path d="M50 10a40 40 0 0 1 38 28l8-3-13 24-22-15 10-2A24 24 0 0 0 34 32L22 20A40 40 0 0 1 50 10z" fill="${C.azul}"/><g transform="rotate(180 50 50)"><path d="M50 10a40 40 0 0 1 38 28l8-3-13 24-22-15 10-2A24 24 0 0 0 34 32L22 20A40 40 0 0 1 50 10z" fill="${C.verde}"/></g>`;
const reloj = (h, m = 0) => {
  const marcas = [...Array(12)].map((_, i) => `<path d="M50 15v${i % 3 ? 4 : 8}" transform="rotate(${i * 30} 50 50)" stroke-width="${i % 3 ? 2.4 : 4}"/>`).join('');
  return `<circle cx="50" cy="50" r="44" fill="${C.rojo}"/><circle cx="50" cy="50" r="36" fill="#fff"/>${marcas}<path d="M50 50V29" transform="rotate(${h * 30 + m / 2} 50 50)" stroke-width="7"/><path d="M50 50V20" transform="rotate(${m * 6} 50 50)" stroke="${C.azul}" stroke-width="4.5"/><circle cx="50" cy="50" r="4.5" fill="${T}"/>`;
};
const carita = (c, dentro) => `<circle cx="50" cy="50" r="44" fill="${c}"/>${dentro}`;
const ojos = `<ellipse cx="35" cy="42" rx="5" ry="8" fill="${T}"/><ellipse cx="65" cy="42" rx="5" ry="8" fill="${T}"/><circle cx="36.500" cy="38.500" r="2" fill="#fff" stroke="none"/><circle cx="66.500" cy="38.500" r="2" fill="#fff" stroke="none"/>`;
const estrella = (x, y, r, c = C.amarillo) => `<polygon points="${[...Array(10)].map((_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="${c}"/>`;
const chispa = (x, y, r) => `<path d="M${x} ${y - r}q${r * 0.18} ${r * 0.82} ${r} ${r}q${-r * 0.82} ${r * 0.18} ${-r} ${r}q${-r * 0.18} ${-r * 0.82} ${-r} ${-r}q${r * 0.82} ${-r * 0.18} ${r} ${-r}z" fill="${C.amarillo}"/>`;
const petalos = (n, c, x, y, r) => [...Array(n)].map((_, i) => `<ellipse cx="${x}" cy="${y - r}" rx="${r * 0.58}" ry="${r * 0.72}" fill="${c}" transform="rotate(${(i * 360) / n} ${x} ${y})"/>`).join('');
const tallo = `<path d="M50 58v36" stroke-width="7"/><path d="M50 58v35" stroke="${C.selva}" stroke-width="3.500"/><path d="M50 88c-6-15-20-18-30-16 4 12 16 18 30 16zM50 88c6-15 20-18 30-16-4 12-16 18-30 16z" fill="${C.hoja}"/>`;
const cubierta = (c) => `<path d="M20 14q0-7 8-7h52v72H28q-8 0-8 7z" fill="${c}"/><path d="M20 86q0-7 8-7h52v14H28q-8 0-8-7z" fill="#fffdf5"/><path d="M30 7v72M40 26h28M40 38h20"/>`;
const huella = (x, y, e, g) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})" fill="${C.cafe}"><path d="M0 2c9 0 15 9 14 16-1 8-9 5-14 5s-13 3-14-5C-15 11-9 2 0 2z"/><ellipse cx="-16" cy="-3" rx="5" ry="7"/><ellipse cx="-6" cy="-12" rx="5" ry="7.500"/><ellipse cx="6" cy="-12" rx="5" ry="7.500"/><ellipse cx="16" cy="-3" rx="5" ry="7"/></g>`;
const GARZA = `<path d="M46 70l-4 22h-8M58 70l5 22h9" fill="none" stroke="${C.naranja}" stroke-width="4"/><path d="M36 12c12-1 13 12 6 20-7 9-7 14 0 17 16-6 38 2 52 24-12-3-18 2-28 4-22 4-40-6-38-24 1-10 10-17 8-25-2-5-6-3-9-6 1-6 4-9 9-10z" fill="#fff"/><path d="M29 16L4 24l25 1z" fill="${C.amarillo}"/><path d="M48 56c12 0 22 5 30 14" fill="none"/><circle cx="35" cy="18" r="2.400" fill="${T}"/>`;
const OLAS = `<path d="M4 62q12-26 30-14-10 2-8 12 10-22 32-12-10 3-8 12 12-20 46-6v32H4z" fill="${C.azul}"/><path d="M14 76q9-8 18 0t18 0 18 0 18 0" fill="none" stroke="#fff"/>`;
const bocina = `<path d="M10 36h18l26-24v76L28 64H10z" fill="${C.gris}"/>`;

const S = {
  '1f534': bola(C.rojo), '1f535': bola(C.azul), '1f7e2': bola(C.verde), '1f7e1': bola(C.amarillo), '1f7e3': bola(C.morado), '1f7e0': bola(C.naranja), '26ab': bola('#2b2b30'),
  'color-pink': bola(C.rosado), 'color-brown': bola(C.cafe), 'color-black-borde': bola('#2b2b30'), 'color-white-borde': bola('#fff', '#d5dbe3'),
  '1f7e6': `<rect x="10" y="10" width="80" height="80" rx="7" fill="${C.azul}"/>`, '1f7e5': `<rect x="10" y="10" width="80" height="80" rx="7" fill="${C.rojo}"/>`,
  '1f53a': `<path d="M50 14l42 72H8z" fill="${C.rojo}"/>`, '2b55': `<path d="M50 6a44 44 0 1 0 .1 0zM50 23a27 27 0 1 1-.1 0z" fill="${C.rojo}"/>`,
  '1f51f': placa(C.morado) + letra('10', 69, 54), '1f4af': letra('100', 58, 50, 50, C.rojo) + `<path d="M16 74q34-9 68-5M26 88q26-7 50-4" fill="none" stroke="${C.rojo}" stroke-width="6"/>`,
  '1f522': placa(C.azul) + letra('1', 47, 40, 30) + letra('2', 47, 40, 69) + letra('3', 86, 40, 30) + letra('4', 86, 40, 69), '1f524': placa(C.verde) + letra('abc', 64, 40), '1f17f': placa(C.marino) + letra('P', 74, 68),
  '2795': `<path d="M39 10h22v29h29v22H61v29H39V61H10V39h29z" fill="${C.verde}"/>`, '2796': `<rect x="10" y="39" width="80" height="22" rx="4" fill="${C.rojo}"/>`,
  '2716': `<path d="M39 10h22v29h29v22H61v29H39V61H10V39h29z" fill="${C.azul}" transform="rotate(45 50 50)"/>`, '2797': `<rect x="9" y="41" width="82" height="18" rx="4" fill="${C.naranja}"/><circle cx="50" cy="20" r="11" fill="${C.naranja}"/><circle cx="50" cy="80" r="11" fill="${C.naranja}"/>`,
  '2705': placa(C.verde) + `<path d="M22 52l12-12 11 12 25-28 12 11-37 41z" fill="#fff"/>`, '274c': `<path d="M41 8h18v33h33v18H59v33H41V59H8V41h33z" fill="${C.rojo}" transform="rotate(45 50 50)"/>`,
  '2753': letra('?', 82, 92, 50, C.rojo), '2757': letra('!', 82, 92, 50, C.rojo), '26a0': `<path d="M50 9l44 78H6z" fill="${C.amarillo}"/><path d="M50 38v22" stroke-width="9"/><circle cx="50" cy="75" r="5" fill="${T}"/>`,
  '27a1': flecha(0), '2b05': flecha(180), '2b06': flecha(-90), '2b07': flecha(90), '2194': doble(0), '2195': doble(90), '1f504': giro, '1f501': giro,
  '23f8': placa(C.azul) + `<rect x="29" y="25" width="15" height="50" rx="3" fill="#fff"/><rect x="56" y="25" width="15" height="50" rx="3" fill="#fff"/>`, '25b6': placa(C.verde) + `<path d="M34 24l42 26-42 26z" fill="#fff"/>`,
  '1f6ab': `<path d="M50 6a44 44 0 1 0 .1 0zM50 21a29 29 0 1 1-.1 0z" fill="${C.rojo}" fill-rule="evenodd"/><path d="M24 33l9-9 43 43-9 9z" fill="${C.rojo}"/>`,
  '1f4c4': `<path d="M18 6h44l20 20v68H18z" fill="#fffdf5"/><path d="M62 6v20h20z" fill="${C.cielo}"/><path d="M29 38h42M29 50h42M29 62h42M29 74h26"/>`,
  '1f4d8': cubierta(C.azul), '1f4d5': cubierta(C.rojo),
  '1f50a': bocina + `<path d="M64 36q9 14 0 28M75 25q17 25 0 50M86 15q24 35 0 70" fill="none" stroke="${C.azul}" stroke-width="5"/>`, '1f508': bocina,
  '26a1': `<path d="M60 4L16 56h26L32 96l52-56H56z" fill="${C.amarillo}"/>`, '2728': chispa(60, 54, 38) + chispa(20, 24, 17) + chispa(22, 82, 13),
  '1f329': `<path d="M54 50L34 76h15l-8 20 28-29H54l10-17z" fill="${C.amarillo}"/><path d="M24 58a18 18 0 0 1-1-36 25 25 0 0 1 47-4 20 20 0 0 1 6 40z" fill="#c9d3e0"/>`,
  '1f1e8-1f1f4': `<path d="M6 18h88v64H6z" fill="${C.amarillo}"/><path d="M6 50h88v16H6z" fill="${C.marino}"/><path d="M6 66h88v16H6z" fill="${C.rojo}"/>`,
  '1f6de': `<circle cx="50" cy="50" r="45" fill="#3a3a42"/><circle cx="50" cy="50" r="28" fill="${C.gris}"/>${[0, 72, 144, 216, 288].map((g) => `<path d="M50 44V24" stroke-width="7" transform="rotate(${g} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="8" fill="#fff"/>`,
  '1f337': tallo + `<path d="M28 18q12 4 14 14Q44 16 50 8q6 8 8 24 2-10 14-14 6 42-22 44-28-2-22-44z" fill="${C.rosado}"/>`,
  '1f33c': tallo + petalos(8, '#fff', 50, 36, 18) + `<circle cx="50" cy="36" r="11" fill="${C.amarillo}"/>`, '1f33a': `<path d="M50 60c-8 16-24 24-38 22 2-14 18-26 38-22zM50 60c8 16 24 24 38 22-2-14-18-26-38-22z" fill="${C.hoja}"/>` + petalos(5, C.rosado, 50, 44, 23) + `<circle cx="50" cy="44" r="8" fill="${C.rojo}"/><path d="M50 44l16-20" stroke="${C.amarillo}" stroke-width="5"/>`,
  '1f43e': huella(32, 30, 1.15, -18) + huella(68, 72, 1.15, 14),
  '1f50b': `<rect x="36" y="5" width="28" height="12" rx="3" fill="${C.gris}"/><rect x="24" y="14" width="52" height="80" rx="9" fill="${C.verde}"/><path d="M50 32v18M41 41h18M41 76h18" stroke="#fff" stroke-width="5"/>`,
  '1f947': `<path d="M22 5h20l14 32H40zM78 5H58L44 37h16z" fill="${C.azul}"/><circle cx="50" cy="64" r="30" fill="${C.amarillo}"/>` + letra('1', 78, 38),
  '1f951': `<path d="M50 6c14 0 16 22 24 36 14 26-2 52-24 52S12 68 26 42C34 28 36 6 50 6z" fill="${C.selva}"/><path d="M50 15c9 0 11 18 17 30 11 22 0 41-17 41S22 67 33 45c6-12 8-30 17-30z" fill="#dcee9a" stroke="none"/><circle cx="50" cy="63" r="14" fill="${C.cafe}"/>`,
  '1f95d': `<circle cx="50" cy="50" r="44" fill="${C.cafe}"/><circle cx="50" cy="50" r="37" fill="#93d150" stroke="none"/><ellipse cx="50" cy="50" rx="12" ry="14" fill="#f4f9d8" stroke="none"/>${[...Array(12)].map((_, i) => `<ellipse cx="50" cy="28" rx="1.800" ry="3.600" fill="${T}" stroke="none" transform="rotate(${i * 30} 50 50)"/>`).join('')}`,
  '1f4a5': `<path d="M50 3l9 23 19-15-4 24 24 1-19 15 17 17-24 1 5 24-21-14-13 20-6-23-25 9 10-23L2 53l21-11L9 20l25 6z" fill="${C.rojo}"/><path d="M50 28l5 13 13-4-6 13 11 8-14 2-3 14-9-11-13 5 5-13-10-9 14-2z" fill="${C.amarillo}"/>`,
  '1f4a8': `<path d="M10 40h44q14 0 13-12-2-10-12-9-8 1-8 8M10 54h64q16 0 16 14-2 12-14 11-8-2-7-9M10 68h30q12 0 11 11-2 9-11 8" fill="none" stroke="${T}" stroke-width="8"/><path d="M10 40h44q14 0 13-12-2-10-12-9-8 1-8 8M10 54h64q16 0 16 14-2 12-14 11-8-2-7-9M10 68h30q12 0 11 11-2 9-11 8" fill="none" stroke="${C.cielo}" stroke-width="4"/>`,
  '1f9ca': `<path d="M50 8l38 18v46L50 92 12 72V26z" fill="${C.cielo}"/><path d="M12 26l38 18 38-18L50 8z" fill="#e4f5fd"/><path d="M50 44v48" /><path d="M22 42v14M78 40v20" stroke="#fff" stroke-width="5"/>`,
  '1f610': carita(C.amarillo, ojos + '<path d="M34 70h32" fill="none" stroke-width="5"/>'),
  '1f641': carita(C.amarillo, ojos + '<path d="M34 74q16-15 32 0" fill="none" stroke-width="5"/>'), '1f61e': carita(C.amarillo, '<path d="M24 40q9 9 20 3M76 40q-9 9-20 3M36 74q14-13 28 0" fill="none" stroke-width="5"/>'),
  '1f922': carita(C.hoja, '<path d="M24 40l16-7M76 40l-16-7" stroke-width="5"/><circle cx="35" cy="48" r="4.500" fill="#14100e"/><circle cx="65" cy="48" r="4.500" fill="#14100e"/><path d="M30 72q7-9 13 0t14 0 13 0" fill="none" stroke-width="5"/>'),
  '1f929': carita(C.amarillo, estrella(32, 38, 17, C.naranja) + estrella(68, 38, 17, C.naranja) + `<path d="M26 60h48q-4 24-24 24T26 60z" fill="${C.boca}"/><path d="M29 60h42l-2 8H31z" fill="#fff"/>`), '1f612': carita(C.amarillo, '<path d="M22 38h20M58 38h20M36 72q14-9 28-2" fill="none" stroke-width="5"/><circle cx="37" cy="45" r="4.500" fill="#14100e"/><circle cx="73" cy="45" r="4.500" fill="#14100e"/>'),
  '1f570': reloj(10, 10),
};
for (let i = 0; i < 12; i++) { S[(0x1f550 + i).toString(16)] = reloj(i + 1); S[(0x1f55c + i).toString(16)] = reloj(i + 1, 30); }
const TONOS = [C.rojo, C.azul, C.verde, C.naranja, C.morado, C.rosado, C.marino, C.selva, C.cafe, C.rojo];
for (let d = 0; d < 10; d++) S[`003${d}_20e3`] = placa(TONOS[(d + 9) % 10]) + letra(d, 75, 68);

// --- 1 y 2. Lo que está armado en SVG ---
const FIGURAS = /^(circulo|cuadrado|triangulo|rectangulo|circle|square|triangle|botella|playdough|puntos\d+|piezas-.+)$/;
const EQUIVALE = { '1f9d2': 'nino', '1f3b6': 'notas-musicales', '1f305': 'amanecer' };
const uno = (t) => t.replace(/\s+/g, ' ').trim();
const archivos = new Map();
for (const c of readdirSync('public/cartillas')) {
  let l = []; try { l = readdirSync(`public/cartillas/${c}/iconos`); } catch { /* sin íconos */ }
  for (const a of l) if (a.endsWith('.svg') && !archivos.has(a.slice(0, -4))) archivos.set(a.slice(0, -4), `public/cartillas/${c}/iconos/${a}`);
}
const texto = (k) => readFileSync(archivos.get(k), 'utf8');
const quien = new Map();
for (const k of archivos.keys()) { const t = texto(k); if (t.split('<svg').length === 2) quien.set(uno(t.slice(t.indexOf('>', t.indexOf('<svg')) + 1, t.lastIndexOf('</svg>'))), k); }

const cabeza = (vb, grosor) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${vb}" width="480" height="480" stroke="${T}" stroke-width="${grosor}" stroke-linejoin="round" stroke-linecap="round" font-family="Outfit" font-weight="800">`;
const simbolo = (k) => `${cabeza('0 0 100 100', 3.2)}${S[k]}</svg>`;
const dibujos = {}, sueltos = new Set();
for (const k of Object.keys(S)) if (archivos.has(k) && !pintados.has(k)) dibujos[k] = simbolo(k);
for (const k of archivos.keys()) {
  const t = texto(k);
  if (FIGURAS.test(k)) dibujos[k] = cabeza('0 0 36 36', 1.1) + t.slice(t.indexOf('>') + 1).replace(/ stroke(-width|-linejoin)?="[^"]*"/g, '');
  else if (t.split('<svg').length > 2 && !pintados.has(k) && (!color[k] || color[k] === k)) {
    const armado = t.slice(t.indexOf('>') + 1).replace(/<svg x="([^"]*)" y="([^"]*)" width="([^"]*)" height="([^"]*)"[^>]*>(.*?)<\/svg>/gs, (todo, x, y, w, h, d) => {
      const n = quien.get(uno(d)), caja = `x="${x}" y="${y}" width="${w}" height="${h}"`;
      if (uno(d).startsWith('<path d="M17 29l-1.2')) return `<svg ${caja} viewBox="0 0 100 100" stroke-width="3.2">${GARZA}</svg>`;
      if (n === '1f30a') return `<svg ${caja} viewBox="0 0 100 100" stroke-width="3.2">${OLAS}</svg>`;
      if (S[n]) return `<svg ${caja} viewBox="0 0 100 100" stroke-width="3.2">${S[n]}</svg>`;
      const r = d.includes('#D1D3D4') ? 'abuelo' : EQUIVALE[n] ?? color[n];
      if (!r) { sueltos.add(`${k}: ${n ?? d.slice(0, 40)}`); return todo.replace('<svg ', '<svg stroke="none" '); }
      return `<image ${caja} href="${b64(`${DIR}/${r}.webp`, 'image/webp')}"/>`;
    });
    dibujos[k] = cabeza('0 0 36 36', 0.5) + armado;
  }
}
// La mano que señala, girada: arriba, abajo y a la izquierda.
for (const [k, giro] of [['1f446', 'rotate(-90 18 18)'], ['1f447', 'rotate(90 18 18)'], ['1f448', 'matrix(-1 0 0 1 36 0)']]) dibujos[k] = `${cabeza('0 0 36 36', 0.5)}<image width="36" height="36" transform="${giro}" href="${b64(`${DIR}/mano-que-senala.webp`, 'image/webp')}"/></svg>`;
const nav = await chromium.launch();
const pagina = await nav.newPage({ viewport: { width: 480, height: 480 } });
await pagina.setContent(`<style>@font-face{font-family:Outfit;font-weight:800;src:url(${fuente})}body{margin:0;background:transparent}svg{display:block}</style><b style="font-family:Outfit;font-weight:800">1</b><div id="d"></div>`);
await pagina.evaluate(() => document.fonts.ready);
const listos = [];
for (const [k, svg] of Object.entries(dibujos)) {
  await pagina.evaluate(async (s) => { document.querySelector('b')?.remove(); const d = document.getElementById('d'); d.innerHTML = s; await Promise.all([...d.querySelectorAll('image')].map((i) => i.decode?.().catch(() => {}))); }, svg);
  const png = await pagina.locator('#d').screenshot({ omitBackground: true });
  const webp = await pagina.evaluate(async (u) => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 480; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', 0.88); }, `data:image/png;base64,${png.toString('base64')}`);
  writeFileSync(`${DIR}/${k}.webp`, Buffer.from(webp.split(',')[1], 'base64')); color[k] = k; listos.push([k, webp]);
}
const nl = crudo.includes('\r\n') ? '\r\n' : '\n';
writeFileSync(MAPA, ['{', Object.keys(color).sort().map((k) => `${JSON.stringify(k)}: ${JSON.stringify(color[k])}`).join(`,${nl}`), '}', ''].join(nl));
if (process.argv[2]) {
  await pagina.setViewportSize({ width: 1700, height: 600 });
  await pagina.setContent(`<style>body{margin:8px;display:grid;grid-template-columns:repeat(14,116px);gap:4px;background:#fff7e6;font:11px Arial}figure{margin:0;text-align:center}img{width:104px;height:104px}</style>${listos.map(([k, u]) => `<figure><img src="${u}"><figcaption>${k}</figcaption></figure>`).join('')}`);
  await pagina.screenshot({ path: process.argv[2], fullPage: true });
}
await nav.close();
console.log(listos.length, 'dibujos;', 'sin equivalente:', [...sueltos].join(' | ') || 'ninguno');
