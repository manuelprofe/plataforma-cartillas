// Páginas del mapa de inglés (un periodo por página), a 390 × 844. Con la página 1 llena, tocar la
// puerta lleva a la página 2: su mapa (el valle), la bienvenida una vez, sus misiones y las
// pestañas para volver a la página 1. Sin errores y sin desborde.
// Uso: `npm run build`, luego `node scripts/pruebas/paginas.mjs [cartilla]`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, BASE_JUGADO, cerrarCharla, menorToque, jugarInvitado } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const ID = process.argv[2] ?? 'ingles-0';
const cartilla = JSON.parse(readFileSync(`public/cartillas/${ID}/cartilla.json`, 'utf8'));
const [p1, p2] = cartilla.territorios;

const servidor = await servir();
const navegador = await chromium.launch();
try {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const progreso = { ...BASE_JUGADO, heroe: cartilla.heroes[0].id, misiones: Object.fromEntries(p1.misiones.map((m) => [m.id, { veces: 1, mejorErrores: 0 }])) };
  await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [CLAVE, JSON.stringify(progreso)]);
  await c.addInitScript(() => { window.__dicho = []; speechSynthesis.speak = (f) => { window.__dicho.push(f.text); setTimeout(() => f.onend?.(), 30); }; });
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/mp4|ERR_FAILED|Failed to load resource/.test(m.text()) && errores.push(m.text()));
  await p.goto(`${URL_APP}?cartilla=${ID}`);
  await jugarInvitado(p);
  await p.waitForSelector('.mundo', { timeout: 15000 });
  await p.waitForTimeout(1500);
  await cerrarCharla(p);
  comprobar(!(await p.locator('.pestanas').count()), 'sin página 2 abierta no hay pestañas');

  // La puerta abierta lleva a la página 2.
  await p.evaluate(() => document.querySelector('.puerta').click());
  await p.waitForSelector('.dialogo', { timeout: 20000 });
  comprobar(/página 2|valley/i.test(await p.locator('.dialogo').textContent()), 'la puerta abierta anuncia la página 2');
  await cerrarCharla(p);
  await p.waitForTimeout(1500);
  const mapa = await p.evaluate(() => [...document.querySelectorAll('.mundo img, .mundo [style]')].map((e) => e.getAttribute('src') ?? e.getAttribute('style')).join(' '));
  comprobar(/pagina-2/.test(mapa), 'se ve el mapa del valle');
  // cerrarCharla pasa todas las charlas seguidas: la bienvenida se busca en lo que dijo la voz.
  const bienvenida = (await p.evaluate(() => window.__dicho.join(' | '))) + (await p.locator('.dialogo').textContent().catch(() => ''));
  // La voz dice algunas de las líneas de la bienvenida (no siempre la primera); basta con reconocer cualquiera.
  const dichas = p2.escenas.bienvenida.lineas.flatMap((l) => [l.es, l.en]).map((t) => t.slice(0, 15));
  comprobar(dichas.some((t) => bienvenida.includes(t)), `Goma da la bienvenida al valle (${bienvenida.slice(0, 80)})`);
  await cerrarCharla(p);
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${CAPTURAS}/pagina-2-${ID}.png` });
  comprobar((await p.locator('.pestanas button').count()) === 2, 'dos pestañas: página 1 y 2');
  comprobar((await menorToque(p, '.pestanas button')) >= 48, 'pestañas de 48 px o más');
  comprobar(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'sin desborde a 390');
  const guardado = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), CLAVE);
  comprobar(guardado.vistas.includes('pagina-2'), 'la página 2 queda abierta');

  // Volver a la página 1 con la pestaña.
  await p.click('.pestanas button[aria-label="Página 1"]');
  await p.waitForTimeout(1500);
  await cerrarCharla(p);
  const mapa1 = await p.evaluate(() => [...document.querySelectorAll('.mundo img, .mundo [style]')].map((e) => e.getAttribute('src') ?? e.getAttribute('style')).join(' '));
  comprobar(/pagina-1/.test(mapa1) && !/pagina-2\.webp/.test(mapa1), 'la pestaña 1 vuelve a la página 1');
  await p.click('.pestanas button[aria-label="Página 2"]');
  await p.waitForTimeout(1500);
  await cerrarCharla(p);
  comprobar(!(await p.locator('.dialogo').count()), 'la bienvenida no se repite');
  comprobar(!errores.length, `sin errores (${errores.join(' | ')})`);
  await c.close();
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\ntodo bien');
process.exit(fallos.length ? 1 : 0);
