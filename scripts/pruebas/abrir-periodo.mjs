// Abre cada juego de un periodo en el navegador, a 390 × 844, y revisa que cargue sin errores,
// sin desborde y con sus imágenes. Uso: `npm run build`, luego `node scripts/pruebas/abrir-periodo.mjs <cartilla> <periodo>`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, BASE_JUGADO, cerrarCharla, entrarAMision, jugarInvitado } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const ID = process.argv[2] ?? 'espanol-0';
const PERIODO = Number(process.argv[3] ?? 2);
const cartilla = JSON.parse(readFileSync(`public/cartillas/${ID}/cartilla.json`, 'utf8'));
const todas = cartilla.territorios.flatMap((t) => t.misiones);
const lista = cartilla.territorios[PERIODO - 1].misiones;

const servidor = await servir();
const navegador = await chromium.launch();
try {
  for (const mision of lista) {
    const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const progreso = { ...BASE_JUGADO, heroe: cartilla.heroes[0].id, vistas: [...BASE_JUGADO.vistas, `periodo-${PERIODO}`, `pagina-${PERIODO}`, `bienvenida-pagina-${PERIODO}`], misiones: Object.fromEntries(todas.filter((m) => m.id !== mision.id).map((m) => [m.id, { veces: 1, mejorErrores: 0 }])) };
    await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [CLAVE, JSON.stringify(progreso)]);
    await c.addInitScript(() => { speechSynthesis.speak = (f) => setTimeout(() => f.onend?.(), 30); });
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    p.on('console', (m) => m.type() === 'error' && !/mp4|ERR_FAILED/.test(m.text()) && errores.push(m.text()));
    p.on('response', (r) => r.status() >= 400 && errores.push(`${r.status()} ${r.url()}`));
    await p.goto(`${URL_APP}?cartilla=${ID}`);
    await jugarInvitado(p);
    await p.waitForSelector('.camino, .biblioteca, .mundo', { timeout: 15000 });
    await p.waitForTimeout(900);
    await cerrarCharla(p);
    await entrarAMision(p, mision.titulo);
    await p.waitForTimeout(2500);
    const id = mision.id;
    comprobar(await p.locator('.mision, .plataformas, .cuento').count() > 0, `${id} (${mision.plantilla}): abre`);
    comprobar(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${id}: sin desborde a 390`);
    comprobar(await p.evaluate(() => [...document.images].every((i) => !i.complete || i.naturalWidth > 0)), `${id}: imágenes que cargan`);
    comprobar(!errores.length, `${id}: sin errores ${errores.join(' | ')}`);
    await p.screenshot({ path: `${CAPTURAS}/p${PERIODO}-${id}.png` });
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\ntodo bien');
process.exit(fallos.length ? 1 : 0);
