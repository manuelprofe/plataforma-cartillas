// Grado, materia y periodo del niño sin tarjeta, a 390 × 844 (aparato nuevo de verdad).
// Soy estudiante → Jugar → grado (los que no traen juegos, con candado) → materia → periodo (solo
// el 1 abierto al empezar; con el periodo 1 completo, el 2 también) → elegir personaje o mapa de
// esa cartilla. Toques de 72 px o más y nada se sale a lo ancho.
// Uso: `npm run build`, luego `node scripts/pruebas/escoger.mjs`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, BASE_JUGADO } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const servidor = await servir();
const navegador = await chromium.launch();
const toque = (p) => p.evaluate(() => Math.min(...[...document.querySelectorAll('.nino--escoger main button, .nino--escoger .grado, .nino--escoger .materia, .nino--escoger .periodo, .nino--escoger .accion')].filter((b) => b.offsetParent).map((b) => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); })));
const desborde = (p) => p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
const abrir = async (progreso) => {
  const c = await navegador.newContext({ portada: true, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  if (progreso) await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [CLAVE, JSON.stringify(progreso)]);
  await c.addInitScript(() => { window.__dicho = []; speechSynthesis.speak = (f) => { window.__dicho.push(f.text); setTimeout(() => f.onend?.(), 30); }; });
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/mp4|ERR_FAILED|Failed to load resource/.test(m.text()) && errores.push(m.text()));
  await p.goto(URL_APP);
  if (!progreso) await p.click('.soy-estudiante');
  // Desde el 17 dic «Jugar» lleva al 3D: la pantalla de elegir grado sigue en /escoger.
  await p.goto(new URL('/escoger', URL_APP).href);
  await p.waitForSelector('.nino--escoger .grado');
  await p.waitForTimeout(500);
  return { c, p, errores };
};
const ruta = (p) => new URL(p.url()).pathname;
try {
  // 1. Aparato nuevo: transición → matemáticas → periodo 1.
  {
    const { c, p, errores } = await abrir();
    comprobar(ruta(p) === '/escoger', 'Jugar lleva a elegir grado');
    comprobar(await p.locator('.grado').count() === 6, 'seis grados, de transición a quinto');
    comprobar(await p.locator('.grado.es-cerrado').count() === 4 && !(await p.locator('.grado.es-cerrado[aria-label^="Transición"]').count()), 'transición y tercero abiertos; los demás con candado');
    comprobar(!(await desborde(p)) && (await toque(p)) >= 72, `grado: sin desborde y toques grandes (${Math.round(await toque(p))})`);
    await p.screenshot({ path: `${CAPTURAS}/escoger-grado.png` });
    await p.click('.grado[aria-label="Cuarto, pronto"]');
    await p.waitForTimeout(200);
    comprobar(/pronto/.test(await p.locator('.globo').textContent()) && ruta(p) === '/escoger', 'un grado sin juegos avisa que llega pronto y no avanza');
    await p.click('.grado[aria-label="Tercero"]');
    await p.waitForSelector('.materia');
    comprobar(await p.locator('.materia.es-cerrado').count() === 2, 'en tercero solo inglés está abierto');
    await p.click('.escoger__atras');
    await p.waitForSelector('.grado');
    await p.click('.grado[aria-label="Transición"]');
    await p.waitForSelector('.materia');
    comprobar(!(await p.locator('.materia.es-cerrado').count()), 'en transición las tres materias están abiertas');
    comprobar(!(await desborde(p)) && (await toque(p)) >= 72, 'materia: sin desborde y toques grandes');
    await p.screenshot({ path: `${CAPTURAS}/escoger-materia.png` });
    await p.click('.materia[aria-label="Matemáticas"]');
    await p.waitForSelector('.periodo');
    comprobar(await p.locator('.periodo').count() === 4 && await p.locator('.periodo.es-cerrado').count() === 3, 'periodos: solo el 1 abierto al empezar');
    comprobar(!(await desborde(p)) && (await toque(p)) >= 72, 'periodo: sin desborde y toques grandes');
    await p.screenshot({ path: `${CAPTURAS}/escoger-periodo.png` });
    await p.click('.periodo[aria-label="Periodo 2, cerrado"]');
    await p.waitForTimeout(200);
    comprobar(/termines el periodo 1/.test(await p.locator('.globo').textContent()), 'el periodo 2 dice que se abre al terminar el 1');
    await p.click('.periodo[aria-label="Periodo 1"]');
    await p.waitForURL('**/elegir', { timeout: 10000 });
    comprobar(ruta(p) === '/elegir', 'elegido el periodo, pasa a elegir personaje');
    comprobar(await p.evaluate(() => localStorage.getItem('pc_invitado_cartilla_v1')) === 'matematicas-0', 'queda recordada la cartilla de matemáticas de transición');
    comprobar(!errores.length, `sin errores (${errores.join(' | ')})`);
    await c.close();
  }
  // 2. Con el periodo 1 de inglés de transición completo, el periodo 2 abre y lleva a su página.
  {
    const cartilla = JSON.parse(readFileSync('public/cartillas/ingles-0/cartilla.json', 'utf8'));
    const hechas = cartilla.territorios[0].misiones.map((m) => m.id);
    const progreso = { ...BASE_JUGADO, heroe: cartilla.heroes[0].id, misiones: Object.fromEntries(hechas.map((m) => [m, { veces: 1, mejorErrores: 0 }])) };
    const { c, p, errores } = await abrir(progreso);
    await p.click('.grado[aria-label="Transición"]');
    await p.waitForSelector('.materia');
    await p.click('.materia[aria-label="Inglés"]');
    await p.waitForSelector('.periodo');
    comprobar(await p.locator('.periodo.es-cerrado').count() === 2, 'con el periodo 1 completo, el 2 también abre');
    await p.click('.periodo[aria-label="Periodo 2"]');
    await p.waitForURL(/\/(mapa|historia)$/, { timeout: 15000 });
    await p.waitForTimeout(1500);
    const guardado = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), CLAVE);
    comprobar(guardado.vistas.includes('pagina-2'), 'la página 2 del mapa queda abierta');
    comprobar(await p.locator('.pestanas-pagina, [class*="pestana"]').count() > 0, 'se ven las pestañas de las páginas');
    await p.screenshot({ path: `${CAPTURAS}/escoger-ingles-p2.png` });
    comprobar(!errores.length, `sin errores (${errores.join(' | ')})`);
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
if (fallos.length) { console.log(`\n${fallos.length} fallas`); process.exit(1); }
console.log('\nTodo bien');
