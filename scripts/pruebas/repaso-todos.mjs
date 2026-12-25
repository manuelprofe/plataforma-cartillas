// Recorre TODOS los repasos y láminas explicadas en el tamaño pedido y mide que nada se corte ni obligue a bajar,
// también con las dos ayudas a la vista.
// Uso: `npm run build`, luego `PUERTO=43xx node scripts/pruebas/repaso-todos.mjs <ancho> <alto> [parte/partes] [cartilla/tema]`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';

const [ancho, alto] = process.argv.slice(2, 4).map(Number);
const [parte, partes] = (process.argv[4] ?? '1/1').split('/').map(Number);
const solo = process.argv[5];
const json = (r) => JSON.parse(readFileSync(r, 'utf8'));
const catalogo = json('public/cartillas/repasos.json');
const temas = Object.entries(catalogo).flatMap(([c, l]) => l.map((t) => [c, t])).filter(([c, t], i) => (solo ? `${c}/${t}`.startsWith(solo) : i % partes === parte - 1));
const malos = [];
let pantallas = 0;

const servidor = await servir();
const navegador = await chromium.launch();
const medir = (caja, donde) => (p) => p.evaluate(([caja, donde]) => {
  const r = document.querySelector(caja);
  const b = [...document.querySelectorAll(`${caja} button, .rep__pie button`)];
  const q = {
    baja: r.scrollHeight - r.clientHeight > 1 ? r.scrollHeight - r.clientHeight : 0,
    ancho: Math.max(0, document.documentElement.scrollWidth - innerWidth, r.scrollWidth - r.clientWidth - 1),
    fuera: b.filter((x) => { const c = x.getBoundingClientRect(); return c.right > innerWidth + 1 || c.left < -1 || c.bottom > innerHeight + 1; }).length,
    chicos: b.filter((x) => !x.disabled && (x.offsetHeight < 48 || x.offsetWidth < 44)).length,
    textos: b.filter((x) => x.scrollWidth > x.clientWidth + 2 || x.scrollHeight > x.clientHeight + 2).length,
    imagen: [...document.querySelectorAll(`${caja} img`)].filter((i) => i.complete && !i.naturalWidth).length,
    pie: [...document.querySelectorAll('.rep__pie, .rep__mensaje')].filter((x) => { const c = x.getBoundingClientRect(); return c.bottom > innerHeight + 1 || c.right > innerWidth + 1 || x.scrollHeight > x.clientHeight + 2; }).length,
  };
  return Object.values(q).some(Boolean) ? { donde, ...q } : null;
}, [caja, donde]);

async function obrero() {
  const pagina = await navegador.newPage({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce' });
  await pagina.addInitScript(() => { try { Object.defineProperty(window, 'speechSynthesis', { value: { speak() {}, cancel() {}, getVoices: () => [], addEventListener() {}, removeEventListener() {} } }); } catch {} });
  let aqui = '';
  pagina.on('pageerror', (e) => malos.push({ donde: aqui, error: e.message }));
  for (let par; (par = temas.shift()); ) {
    const [c, t] = par;
    aqui = `${c}/${t}`;
    try {
      const { ejercicios, palabras } = json(`public/cartillas/${c}/repasos/${t}.json`);
      await pagina.goto(new URL(ancho > alto ? `/proyectar/${t}/repaso?cartilla=${c}` : `/repasar/${c}/${t}`, URL_APP).href);
      const nota = async (caja, donde) => {
        pantallas++;
        const m = await medir(caja, `${aqui} ${donde}`)(pagina);
        if (m) { malos.push(m); await pagina.screenshot({ path: `${CAPTURAS}/mal-${ancho}-${malos.length}.png` }); }
      };
      for (const e of ejercicios) {
        await pagina.waitForFunction((q) => document.querySelector('.rep h2')?.textContent === q && !document.querySelector('.rep__pie--bien'), e.pregunta, { timeout: 8000 });
        await nota('.rep', e.id);
        const leer = () => pagina.evaluate(() => [document.querySelector('.rep__mensaje')?.textContent ?? '', document.querySelectorAll('.rep__brilla').length]);
        const pedir = () => pagina.evaluate(() => document.querySelector('.rep__pie .rep__btn')?.click());
        await pedir();
        await nota('.rep', `${e.id} (primera ayuda)`);
        const [una] = await leer();
        await pedir();
        await nota('.rep', `${e.id} (segunda ayuda)`);
        const [dos, brillan] = await leer();
        const bien = una === e.pista && dos && dos !== una && (e.opciones ? dos === e.pista2 : brillan === (e.piezas ? 1 : 2));
        if (!bien) malos.push({ donde: `${aqui} ${e.id}`, ayudas: [una, dos, brillan] });
        // Toques directos: aquí se miden las pantallas; los toques de verdad los prueba repaso.mjs.
        const toca = (s) => pagina.evaluate((s) => document.querySelector(s)?.click(), s);
        if (e.opciones) await toca(`[data-op="${e.correcta}"]`);
        else if (e.piezas) for (let k = 0; k < e.piezas.length; k++) await toca(`[data-pieza="${k}"]:not(:disabled)`);
        else for (let k = 0; k < e.parejas.length; k++) { await toca(`[data-a="${k}"]`); await toca(`[data-b="${k}"]`); }
        await pagina.locator('.rep__btn--si').waitFor({ timeout: 4000 });
        await nota('.rep', `${e.id} (resuelto)`);
        await pagina.locator('.rep__btn--si').click();
      }
      await pagina.locator('.rep--fin').waitFor({ timeout: 4000 });
      if (ancho > alto) {
        const lam = json(`public/cartillas/${c}/materiales/${t}.json`).materiales.find((m) => m.tipo === 'laminas');
        if (!lam) continue;
        await pagina.goto(new URL(`/proyectar/${t}/${lam.id}?cartilla=${c}`, URL_APP).href);
        const lista = lam.bloques.filter((b) => b.tipo === 'palabra');
        for (const [k, b] of lista.entries()) {
          await pagina.waitForFunction((q) => document.querySelector('.lamx__que')?.textContent === q, palabras[b.palabra]?.que, { timeout: 5000 });
          await nota('.lamx', `lámina ${b.palabra}`);
          if (k < lista.length - 1) await pagina.keyboard.press('ArrowRight');
        }
      }
    } catch (e) { malos.push({ donde: aqui, error: e.message.split('\n')[0] }); }
  }
}
const total = temas.length;
try { await Promise.all(Array.from({ length: 4 }, obrero)); } finally { await navegador.close(); servidor.kill?.(); }
for (const m of malos) console.log('FALLA', JSON.stringify(m));
console.log(`${ancho}x${alto}: ${total} temas, ${pantallas} pantallas, ${malos.length} fallas`);
process.exit(malos.length ? 1 : 0);
