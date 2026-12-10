// Vuelve guia.html en public/guias/guia-docentes.pdf (carta). Uso: node herramientas/guia-docentes/pdf.mjs
import { chromium } from '../../scripts/pruebas/comun.mjs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
const aqui = dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch();
const p = await b.newPage();
await p.goto(pathToFileURL(join(aqui, 'guia.html')).href, { waitUntil: 'networkidle' });
await p.pdf({ path: join(aqui, '../../public/guias/guia-docentes.pdf'), format: 'Letter', printBackground: true, preferCSSPageSize: true });
if (process.argv[2]) { // captura opcional de la última hoja
  await p.setViewportSize({ width: 816, height: 1056 });
  await p.evaluate(() => [...document.querySelectorAll('.hoja')].pop().scrollIntoView());
  await p.screenshot({ path: process.argv[2] });
}
await b.close();
