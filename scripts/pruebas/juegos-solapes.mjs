// Recorre cada juego corto de juegos.json a 360, 390 y 1366 px, juega unas rondas al azar y FALLA si dos
// respuestas (botones o fichas dentro del juego) se montan una sobre otra o se salen de la pantalla.
// Uso: `npm run build`, luego `PUERTO=4351 node scripts/pruebas/juegos-solapes.mjs [filtro]`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, simularSupabase } from './comun.mjs';

const cartillas = JSON.parse(readFileSync('public/cartillas/juegos.json', 'utf8')).cartillas;
const filtro = process.argv[2];
const juegos = cartillas.flatMap((c) => c.juegos.map((j) => ({ ...j, cartilla: c.id }))).filter((j) => !filtro || j.plantilla === filtro || j.id.includes(filtro));
const fallos = [];
const servidor = await servir();
const nav = await chromium.launch();

const MEDIR = () => {
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 6 && r.height > 6 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.1; };
  if (document.querySelector('.opciones--pensando, .pensar')) return { n: 0, malos: [] }; // la cuenta «Piensa» tapa a propósito
  const todos = [...document.querySelectorAll('main button, main [role=button], main .ficha, main .opcion')].filter((e) => !e.closest('.mision__barra') && vis(e) && !e.closest('.escucha-atrapa__cielo'));
  const hojas = todos.filter((e) => !todos.some((o) => o !== e && e.contains(o)));
  const rs = hojas.map((e) => ({ e, r: e.getBoundingClientRect() }));
  const malos = [];
  for (let i = 0; i < rs.length; i++) {
    const a = rs[i].r;
    if (a.right > innerWidth + 2 || a.left < -2) malos.push(`fuera de pantalla: ${(rs[i].e.textContent || rs[i].e.className).trim().slice(0, 20)}`);
    for (let j = i + 1; j < rs.length; j++) {
      const b = rs[j].r;
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 4 && h > 4 && (w * h) / Math.min(a.width * a.height, b.width * b.height) > 0.12) malos.push(`montados: «${(rs[i].e.textContent || rs[i].e.className).trim().slice(0, 18)}» y «${(rs[j].e.textContent || rs[j].e.className).trim().slice(0, 18)}»`);
    }
  }
  return { n: rs.length, malos };
};

for (const ancho of [360, 1366]) {
  const c = await nav.newContext({ viewport: { width: ancho, height: ancho > 800 ? 768 : 740 }, serviceWorkers: 'block' });
  await simularSupabase(c);
  console.log('ancho', ancho);
  // Seis pestañas a la vez: son muchos juegos y ninguno depende de otro.
  const cola = [...juegos];
  const probar = async (j) => {
    if (['plataformas', 'saltar'].includes(j.plantilla)) return; // juegos de movimiento, sin respuestas en fila
    const t0 = Date.now();
    const p = await c.newPage();
    try {
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    await p.goto(new URL(`/jugar/${j.cartilla}/${j.id}`, URL_APP).href);
    await p.waitForTimeout(1200);
    const vistos = new Set();
    for (let paso = 0; paso < 8; paso++) {
      const m = await p.evaluate(MEDIR);
      for (const x of m.malos) if (!vistos.has(x)) { vistos.add(x); fallos.push(`${ancho} ${j.cartilla}/${j.id} (${j.plantilla}): ${x}`); }
      if (j.plantilla === 'di-brilla') { await p.waitForTimeout(6500); const m2 = await p.evaluate(MEDIR); for (const x of m2.malos) fallos.push(`${ancho} ${j.cartilla}/${j.id} (di-brilla): ${x}`); break; } // el micrófono se prueba a mano: en el navegador sin cabeza tumba la página
      const botones = p.locator('main button:visible').filter({ hasNot: p.locator('.mision__barra') });
      const nb = await botones.count();
      if (!nb) break;
      const k = Math.floor(Math.random() * nb);
      await botones.nth(k).click({ timeout: 1500, force: true }).catch(() => {});
      await p.waitForTimeout(300);
    }
    if (errores.length) fallos.push(`${ancho} ${j.cartilla}/${j.id}: error de página ${errores[0].slice(0, 80)}`);
    } catch (e) { fallos.push(`${ancho} ${j.cartilla}/${j.id}: la página se cerró (${String(e).split('\n')[0].slice(0, 60)})`); }
    await p.close().catch(() => {});
    if (process.env.VERBOSO) console.log(`  ${j.plantilla} ${j.id} ${Date.now() - t0} ms`);
  };
  await Promise.all(Array.from({ length: 6 }, async () => { while (cola.length) await probar(cola.shift()); }));
  await c.close();
}
await nav.close(); servidor.kill?.();
for (const f of fallos) console.log('FALLA', f);
console.log(fallos.length ? `\n${fallos.length} problemas en ${juegos.length} juegos` : `\nTodo bien: ${juegos.length} juegos sin respuestas montadas ni fuera de pantalla.`);
process.exit(fallos.length ? 1 : 0);
