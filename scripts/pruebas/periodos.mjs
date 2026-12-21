// Periodos 2 a 4 en los mundos propios, a 390 × 844 (ficha docs/fichas/periodos-2-a-4.md).
// Con el periodo 1 a medias, el periodo 2 se ve cerrado y no abre. Con el periodo 1 completo, el
// guía celebra una sola vez, el primer juego del periodo 2 brilla y abre su juego, y las calcomanías
// sigue ahí. Toques de 48 px o más y nada se sale a lo ancho.
// Uso: `npm run build`, luego `node scripts/pruebas/periodos.mjs [cartilla…]`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, BASE_JUGADO, cerrarCharla, menorToque, jugarInvitado } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const IDS = process.argv.slice(2).length ? process.argv.slice(2) : ['matematicas-0', 'espanol-0'];

const servidor = await servir();
const navegador = await chromium.launch();
try {
  for (const id of IDS) {
    const cartilla = JSON.parse(readFileSync(`public/cartillas/${id}/cartilla.json`, 'utf8'));
    const mundo = cartilla.vista.tipo === 'camino' ? '.camino' : '.biblioteca';
    const [p1, p2] = cartilla.territorios;
    comprobar(Boolean(p2?.misiones.length), `${id}: trae misiones del periodo 2 (${p2?.misiones.length ?? 0})`);
    if (!p2) continue;
    const abrir = async (hechas, extra = {}) => {
      const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
      const progreso = { ...BASE_JUGADO, heroe: cartilla.heroes[0].id, ...extra, misiones: Object.fromEntries(hechas.map((m) => [m, { veces: 1, mejorErrores: 0 }])) };
      await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [CLAVE, JSON.stringify(progreso)]);
      await c.addInitScript(() => { window.__dicho = []; speechSynthesis.speak = (f) => { window.__dicho.push(f.text); setTimeout(() => f.onend?.(), 30); }; });
      const p = await c.newPage();
      const errores = [];
      p.on('pageerror', (e) => errores.push(String(e)));
      p.on('console', (m) => m.type() === 'error' && !/mp4|ERR_FAILED|Failed to load resource/.test(m.text()) && errores.push(m.text()));
      await p.goto(`${URL_APP}?cartilla=${id}`);
      await jugarInvitado(p);
      await p.waitForSelector(mundo, { timeout: 15000 });
      await p.waitForTimeout(1500);
      return { c, p, errores };
    };
    const tocar = (p, titulo) => p.evaluate((t) => document.querySelector(`.nodo[aria-label="${t}"]`).click(), titulo);

    // Periodo 1 a medias: el periodo 2 está cerrado.
    // Falta una que cuenta (los repasos opcionales no hacen falta para pasar).
    const falta = p1.misiones.filter((m) => !m.opcional).at(-1);
    const casi = p1.misiones.filter((m) => m !== falta).map((m) => m.id);
    let { c, p, errores } = await abrir(casi);
    await cerrarCharla(p);
    await tocar(p, p2.misiones[0].titulo);
    await p.waitForSelector('.dialogo', { timeout: 5000 });
    comprobar(!(await p.locator('.mision').count()) && /duerme|abren/.test(await p.locator('.dialogo').textContent()), `${id}: con el periodo 1 a medias, el periodo 2 no abre`);
    await cerrarCharla(p);
    comprobar(!(await p.locator('.mision').count()), `${id}: sigue en el mundo`);
    await c.close();

    // Periodo 1 completo: celebración, el periodo 2 abre.
    ({ c, p, errores } = await abrir(p1.misiones.map((m) => m.id)));
    const dicho = await p.locator('.dialogo').textContent().catch(() => '');
    comprobar(dicho?.includes(p2.bienvenida.slice(0, 20)), `${id}: el guía celebra el periodo 2 ("${p2.bienvenida.slice(0, 40)}…")`);
    await cerrarCharla(p);
    await p.waitForTimeout(400);
    const brilla = mundo === '.camino' ? '.camino__nodo--ahora' : '.libro--ahora';
    comprobar((await p.locator(brilla).getAttribute('aria-label')) === p2.misiones[0].titulo, `${id}: brilla "${p2.misiones[0].titulo}"`);
    await p.locator(brilla).scrollIntoViewIfNeeded();
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${CAPTURAS}/periodo-2-${id}.png` });
    comprobar(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${id}: sin desborde a 390`);
    comprobar((await menorToque(p, `${mundo} .nodo`)) >= 48, `${id}: toques de 48 px o más`);
    comprobar((await p.locator(`${mundo} img[src$="fondos/periodo-2.webp"]`).count()) > 0, `${id}: se ve el paisaje del valle`);
    await tocar(p, p2.misiones[0].titulo);
    await p.waitForTimeout(300);
    if (await p.locator('.dialogo').count()) await cerrarCharla(p);
    await p.waitForSelector('.mision', { timeout: 8000 }).catch(() => {});
    comprobar(await p.locator('.mision').count() === 1, `${id}: el primer juego del periodo 2 abre`);
    await p.screenshot({ path: `${CAPTURAS}/periodo-2-${id}-juego.png` });
    const guardado = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), CLAVE);
    comprobar(p1.misiones.every((m) => guardado?.misiones?.[m.id]) && guardado?.vistas?.includes('periodo-2'), `${id}: el avance del periodo 1 sigue y la celebración queda vista`);
    comprobar(!errores.length, `${id}: sin errores (${errores.join(' | ')})`);
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
if (fallos.length) {
  console.log(`\n${fallos.length} fallas`);
  process.exit(1);
}
console.log('\nTodo bien');
