// Juega completos TODOS los juegos cortos (/jugar/…) con el motor del repaso y mide cada pantalla: nada se corta,
// nada obliga a bajar, toda imagen carga y no hay dos tarjetas iguales en una misma pregunta.
// Uso: `npm run build`, luego `PUERTO=43xx node scripts/pruebas/juegos-todos.mjs <ancho> <alto> [cartilla[/juego]]`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';

const [ancho, alto] = process.argv.slice(2, 4).map(Number);
const solo = process.argv[4] ?? '';
const juegos = JSON.parse(readFileSync('public/cartillas/juegos.json', 'utf8')).cartillas
  .flatMap((c) => c.juegos.map((j) => ({ ruta: `${c.id}/${j.id}`, plantilla: j.plantilla })))
  .filter((j) => j.ruta.startsWith(solo));
const total = juegos.length;
const malos = [];
const fotos = new Set();
let pantallas = 0;
const servidor = await servir();
const navegador = await chromium.launch();

const medir = () => {
  const r = document.querySelector('.rep');
  const b = [...document.querySelectorAll('.rep button, .rep__pie button')];
  const caras = [...r.querySelectorAll('[data-op]')].map((x) => x.querySelector('.rep__texto')?.textContent + [...x.querySelectorAll('img')].map((i) => i.src).join() + x.querySelector('.rep__fila')?.className);
  const q = {
    baja: r.scrollHeight - r.clientHeight > 1 ? r.scrollHeight - r.clientHeight : 0,
    ancho: Math.max(0, document.documentElement.scrollWidth - innerWidth, r.scrollWidth - r.clientWidth - 1),
    fuera: b.filter((x) => { const c = x.getBoundingClientRect(); return c.right > innerWidth + 1 || c.left < -1 || c.bottom > innerHeight + 1; }).length,
    chicos: b.filter((x) => !x.disabled && (x.offsetHeight < 48 || x.offsetWidth < 44)).length,
    textos: b.filter((x) => x.scrollWidth > x.clientWidth + 2 || x.scrollHeight > x.clientHeight + 2).length,
    imagen: [...r.querySelectorAll('img')].filter((i) => i.complete && !i.naturalWidth).length,
    repetidas: caras.length - new Set(caras).size,
    vacias: caras.filter((c) => c === 'undefinedundefined').length,
  };
  return Object.values(q).some(Boolean) ? q : null;
};

async function obrero() {
  const p = await navegador.newPage({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce' });
  await p.addInitScript(() => { try { Object.defineProperty(window, 'speechSynthesis', { value: { speak() {}, cancel() {}, getVoices: () => [], addEventListener() {}, removeEventListener() {} } }); } catch {} });
  let aqui = '';
  p.on('pageerror', (e) => malos.push({ donde: aqui, error: e.message }));
  const toca = (s) => p.evaluate((s) => { const b = document.querySelector(s); if (b && !b.disabled) b.click(); return Boolean(b); }, s);
  const listo = () => p.locator('.rep__btn--si').count();
  for (let j; (j = juegos.shift()); ) {
    aqui = j.ruta;
    try {
      await p.goto(new URL(`/jugar/${j.ruta}${ancho < alto ? '?nino=' : ''}`, URL_APP).href);
      await p.locator('.rep h2').first().waitFor({ timeout: 10000 });
      let n = 0;
      for (; !(await p.locator('.rep--fin').count()) && n < 60; n++) {
        await p.waitForFunction(() => [...document.querySelectorAll('.rep img')].every((i) => i.complete), null, { timeout: 5000 });
        pantallas++;
        const m = await p.evaluate(medir);
        const que = await p.evaluate(() => ({ h2: document.querySelector('.rep h2').textContent, op: document.querySelectorAll('[data-op]').length, pz: document.querySelectorAll('.rep__piezas [data-pieza]').length, a: document.querySelectorAll('[data-a]').length, pag: Boolean(document.querySelector('.rep__dibujos--pagina')) }));
        if (m) { malos.push({ donde: `${aqui} · ${que.h2}`, ...m }); await p.screenshot({ path: `${CAPTURAS}/mal-${ancho}-${malos.length}.png` }); }
        const clase = `${j.plantilla}-${que.pag ? 'pagina' : que.op ? 'escoger' : que.pz ? 'ordenar' : 'unir'}`;
        if (!fotos.has(clase)) { fotos.add(clase); await p.screenshot({ path: `${CAPTURAS}/juego-${ancho}-${clase}.png` }); }
        for (let k = 0; k < que.op && !(await listo()); k++) await toca(`[data-op="${k}"]`);
        for (let k = 0; k < que.pz && !(await listo()); k++) await toca(`.rep__piezas [data-pieza="${k}"]`);
        for (let k = 0; k < que.a; k++) { await toca(`[data-a="${k}"]`); await toca(`[data-b="${k}"]`); }
        await p.locator('.rep__btn--si').waitFor({ timeout: 4000 });
        await p.locator('.rep__btn--si').click();
        await p.waitForTimeout(30);
      }
      if (n < 4 || n >= 60) malos.push({ donde: aqui, error: `${n} pantallas` });
    } catch (e) { malos.push({ donde: aqui, error: e.message.split('\n')[0] }); }
  }
}
try { await Promise.all(Array.from({ length: 4 }, obrero)); } finally { await navegador.close(); servidor.kill?.(); }
for (const m of malos) console.log('FALLA', JSON.stringify(m));
console.log(`${ancho}x${alto}: ${total} juegos, ${pantallas} pantallas, ${malos.length} fallas`);
process.exit(malos.length ? 1 : 0);
