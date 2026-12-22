// Prueba del Kit de la semana: el PDF que baja el docente desde el armador de fichas (guía del docente,
// ficha de clase y ficha de la casa). Comprueba la descarga, las tres hojas, el tamaño de papel, que el video
// del tema aparezca en la guía cuando existe en public/biblioteca/videos.json, que sin video la guía salga
// completa y que no haya errores en la consola.
// Uso: `npm run build`, luego `PUERTO=4334 node scripts/pruebas/kit-semana.mjs`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const videos = JSON.parse(readFileSync('public/biblioteca/videos.json', 'utf8'));
comprobar(Boolean(videos['ingles-3/escuela']?.[0]?.url), 'el dato de partida: «Útiles escolares» (ingles-3/escuela) tiene video en videos.json');

const servidor = await servir();
const nav = await chromium.launch();
try {
  const c = await nav.newContext({ viewport: { width: 1400, height: 1000 }, serviceWorkers: 'block', locale: 'es-CO', acceptDownloads: true });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } }))]);
  await simularSupabase(c, async (u) => (u.pathname === '/rest/v1/rpc/mi_perfil' ? { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } } : undefined));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  let sinVideo = false;
  await p.route('**/biblioteca/videos.json', (r) => (sinVideo ? r.fulfill({ json: {} }) : r.continue()));
  await p.goto(new URL('/docente/fichas', URL_APP).href);

  const elegir = async (materia, grado, tema, papel) => {
    await p.getByRole('button', { name: materia, exact: true }).first().click();
    await p.getByRole('button', { name: grado, exact: true }).first().click();
    await p.waitForTimeout(500);
    await p.locator('#ficha-tema').selectOption({ label: tema });
    await p.getByRole('button', { name: new RegExp(`^${papel}`) }).click();
    await p.waitForSelector('.ficha-vista__lienzo');
    await p.waitForTimeout(600);
  };
  const bajar = async () => {
    const [d] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: /Kit de la semana/ }).first().click()]);
    return readFileSync(await d.path());
  };
  const paginas = (pdf) => (pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length;
  const caja = (pdf) => { const m = /\/MediaBox \[0 0 (\d+) (\d+)\]/.exec(pdf.toString('latin1')); return m ? [Number(m[1]), Number(m[2])] : null; };
  // La guía es la primera imagen del PDF (JPEG): se cuentan sus píxeles del color de la tarjeta del video y de la tarjeta de la familia.
  const colores = async (pdf) => {
    const ini = pdf.indexOf(Buffer.from([0xff, 0xd8, 0xff]));
    const sig = pdf.indexOf(Buffer.from([0xff, 0xd8, 0xff]), ini + 3);
    const jpeg = pdf.subarray(ini, sig > 0 ? sig : pdf.length).toString('base64');
    return p.evaluate(async (b64) => {
      const img = new Image();
      await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = `data:image/jpeg;base64,${b64}`; });
      const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
      const cx = cv.getContext('2d'); cx.drawImage(img, 0, 0);
      const d = cx.getImageData(0, 0, cv.width, cv.height).data;
      const cerca = (r, g, b, R, G, B) => Math.abs(r - R) < 28 && Math.abs(g - G) < 28 && Math.abs(b - B) < 28;
      let video = 0, familia = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (cerca(d[i], d[i + 1], d[i + 2], 0xc2, 0x18, 0x5b)) video++;
        if (cerca(d[i], d[i + 1], d[i + 2], 0xe0, 0x8a, 0x00)) familia++;
      }
      return { video, familia, alto: cv.height };
    }, jpeg);
  };

  // 1. Con video (inglés 3.°, «Útiles escolares», carta)
  await elegir('Inglés', 'Grado 3', 'Útiles escolares', 'Carta');
  let pdf = await bajar();
  comprobar(pdf.subarray(0, 5).toString() === '%PDF-', 'el kit se descarga como PDF');
  comprobar(paginas(pdf) === 3, `el kit trae 3 hojas: guía, ficha de clase y ficha de la casa (${paginas(pdf)})`);
  const carta = caja(pdf);
  comprobar(carta && carta[0] === 612 && carta[1] === 792, `papel carta 612×792 (${carta})`);
  let col = await colores(pdf);
  comprobar(col.video > 1500, `con video: la guía trae la tarjeta del video (${col.video} píxeles)`);
  comprobar(col.familia > 1500, `la tarjeta «Para la familia» entra completa en la guía (${col.familia} píxeles)`);

  // 2. Sin video: la guía sale completa y sin hueco
  sinVideo = true;
  await p.reload();
  await elegir('Inglés', 'Grado 3', 'Útiles escolares', 'Carta');
  pdf = await bajar();
  comprobar(paginas(pdf) === 3, 'sin video el kit también trae 3 hojas');
  const sin = await colores(pdf);
  comprobar(sin.video < 200, `sin video no hay tarjeta del video (${sin.video} píxeles)`);
  comprobar(sin.familia > 1500, `sin video la tarjeta «Para la familia» sigue completa (${sin.familia} píxeles)`);
  sinVideo = false;

  // 3. Otros papeles y otra materia, con video
  await p.reload();
  await elegir('Matemáticas', 'Grado 1', 'Números hasta 20', 'Oficio');
  pdf = await bajar();
  const oficio = caja(pdf);
  comprobar(paginas(pdf) === 5 && oficio && oficio[0] === 612 && oficio[1] === 936, `oficio 612×936: guía y dos fichas de dos hojas cada una, del 1 al 10 (${oficio}, ${paginas(pdf)} hojas)`);
  col = await colores(pdf);
  comprobar(col.video > 1500 && col.familia > 1500, 'en oficio, matemáticas: video y familia presentes');
  await elegir('Español', 'Grado 2', 'Sílabas trabadas', 'A4');
  pdf = await bajar();
  const a4 = caja(pdf);
  comprobar(paginas(pdf) === 3 && a4 && a4[0] === 595 && a4[1] === 842, `A4 595×842 con 3 hojas (${a4})`);
  col = await colores(pdf);
  comprobar(col.video > 1500 && col.familia > 1500, 'en A4, español: video y familia presentes');

  comprobar(errores.length === 0, `sin errores en la consola ${errores.slice(0, 2)}`);
} finally { await nav.close(); servidor.kill(); }
if (fallos.length) { console.log(`\n${fallos.length} fallas`); process.exit(1); }
console.log('\nTodo bien: el Kit de la semana baja completo, con video cuando existe y sin hueco cuando no.');
