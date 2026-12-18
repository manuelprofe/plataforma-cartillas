// Dibuja la firma de El Cuaderno de Goma (busto de Goma con su bata y el nombre en Outfit) que va en todos los
// recursos propios. Salidas en public/marca/firma/. Uso: node herramientas/marca/firma.mjs
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = require(join(execSync('npm root -g').toString().trim(), 'playwright')); }
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const b64 = (r) => readFileSync(join(raiz, r)).toString('base64');
const letra = ['node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2', 'node_modules/@fontsource/outfit/files/outfit-latin-700-normal.woff2'].find((r) => existsSync(join(raiz, r)));
if (!letra) throw new Error('No está la letra Outfit en node_modules');
const goma = b64('public/marca/goma-saludar.webp');
const pagina = (gris) => `<style>@font-face{font-family:O;src:url(data:font/woff2;base64,${b64(letra)});font-weight:100 900}
*{margin:0}body{background:transparent;width:max-content}
#f{display:flex;align-items:center;gap:14px;padding:4px 8px 4px 4px;width:max-content;${gris ? 'filter:grayscale(1) contrast(1.15);' : ''}}
i{display:block;width:84px;height:84px;border-radius:50%;box-sizing:border-box;border:4px solid ${gris ? '#333' : '#b23c5e'};background:#fffaf0 url(data:image/webp;base64,${goma}) 50% 5px/74px auto no-repeat}
b{font:700 38px/1 O;color:${gris ? '#222' : '#b23c5e'};letter-spacing:-.4px;display:block}
small{font:500 19px/1 O;color:${gris ? '#333' : '#1b2d3a'};display:block;margin-top:7px}</style>
<div id=f><i></i><div><b>El Cuaderno de Goma</b><small>cuadernodegoma.pages.dev</small></div></div>`;
const nav = await pw.chromium.launch();
for (const [nombre, gris] of [['firma-color', false], ['firma-gris', true]]) {
  const p = await nav.newPage({ deviceScaleFactor: 2 });
  await p.setContent(pagina(gris));
  await p.evaluate(() => document.fonts.ready);
  await p.locator('#f').screenshot({ path: join(raiz, 'public/marca/firma', `${nombre}.png`), omitBackground: true });
}
await nav.close();
