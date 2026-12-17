// Vuelve encuesta-imprimible.html en docs/piloto/encuesta-docentes.pdf (carta, 1 página).
// Uso: node herramientas/guia-docentes/encuesta-pdf.mjs   [--png ruta]  (captura opcional para revisarla)
import { chromium, paginasPdf } from '../../scripts/pruebas/comun.mjs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { statSync } from 'node:fs';
const aqui = dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch();
try {
  const p = await b.newPage({ viewport: { width: 816, height: 1056 } });
  await p.goto(pathToFileURL(join(aqui, 'encuesta-imprimible.html')).href, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const sobra = await p.evaluate(() => { const c = document.querySelector('.cols'); return Math.max(c.scrollHeight - c.clientHeight, c.scrollWidth - c.clientWidth); });
  if (sobra > 1) throw new Error(`La encuesta desborda ${sobra} px.`);
  const pdf = join(aqui, '../../docs/piloto/encuesta-docentes.pdf');
  await p.pdf({ path: pdf, format: 'Letter', printBackground: true, preferCSSPageSize: true });
  const n = paginasPdf(pdf);
  if (n !== 1) throw new Error(`El PDF tiene ${n} páginas y debe tener 1.`);
  const i = process.argv.indexOf('--png');
  if (i > 0) await p.locator('.hoja').screenshot({ path: process.argv[i + 1] });
  console.log('encuesta-docentes.pdf', Math.round(statSync(pdf).size / 1024), 'KB,', n, 'página');
} finally { await b.close(); }
