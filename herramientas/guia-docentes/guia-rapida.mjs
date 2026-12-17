// Genera public/guias/guia-rapida-docente.pdf (carta, 1 página) y .png (2x) desde guia-rapida.html.
// Uso (con la app construida):  npm run build  ->  PUERTO=4333 node herramientas/guia-docentes/guia-rapida.mjs
//   --sin-capturas   reutiliza las capturas ya guardadas, sin abrir la aplicación.
// Si la pantalla de Proyectar (u otra) cambia de estilo, basta volver a correr el script: rehace las capturas y los dos archivos.
import { chromium } from '../../scripts/pruebas/comun.mjs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { statSync, mkdirSync } from 'node:fs';
import { paginasPdf } from '../../scripts/pruebas/comun.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const salida = join(aqui, '../../public/guias');
mkdirSync(salida, { recursive: true });
if (!process.argv.includes('--sin-capturas')) execFileSync(process.execPath, [join(aqui, 'capturas.mjs')], { stdio: 'inherit', env: process.env });

const b = await chromium.launch();
try {
  const p = await b.newPage({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: 2 });
  await p.goto(pathToFileURL(join(aqui, 'guia-rapida.html')).href, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const caben = await p.evaluate(() => {
    const h = document.querySelector('.hoja');
    const pasos = document.querySelector('.pasos');
    return { sobra: h.scrollHeight - h.clientHeight, pasos: pasos.scrollHeight - pasos.clientHeight };
  });
  if (caben.sobra > 0 || caben.pasos > 0) throw new Error(`La hoja desborda ${JSON.stringify(caben)} px: reduzca texto o capturas.`);
  const pdf = join(salida, 'guia-rapida-docente.pdf');
  await p.pdf({ path: pdf, format: 'Letter', printBackground: true, preferCSSPageSize: true });
  await p.locator('.hoja').screenshot({ path: join(salida, 'guia-rapida-docente.png') });
  const paginas = paginasPdf(pdf);
  if (paginas !== 1) throw new Error(`El PDF tiene ${paginas} páginas y debe tener 1.`);
  for (const f of ['pdf', 'png']) console.log(`guia-rapida-docente.${f}`, Math.round(statSync(join(salida, `guia-rapida-docente.${f}`)).size / 1024), 'KB');
  console.log('páginas del PDF:', paginas);
} finally { await b.close(); }
