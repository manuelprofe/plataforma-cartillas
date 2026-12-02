// Auditoría del modo estudiante (skill .claude/skills/auditoria): peso, red lenta, celular, sin
// conexión y privacidad. Imprime una tabla con el número medido de cada punto.
// Uso: `npm run build`, luego `node scripts/pruebas/auditoria.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, BASE_JUGADO, CLAVE, cerrarCharla } from './comun.mjs';

const filas = [];
const anotar = (area, medido, cumple) => {
  filas.push({ area, medido, cumple });
  console.log(`${cumple ? 'bien ' : 'FALLA'} ${area}: ${medido}`);
};
const kb = (b) => `${Math.round(b / 1024)} KB`;
const ORIGEN = new URL(URL_APP).origin;

const servidor = await servir();
const navegador = await chromium.launch();
try {
  // 1. Peso: aparato nuevo (portada) con caché vacía, y del invitado hasta el mapa.
  {
    const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', portada: true });
    const p = await c.newPage();
    const cdp = await c.newCDPSession(p);
    await cdp.send('Network.enable');
    const pesos = new Map();
    cdp.on('Network.loadingFinished', (e) => pesos.set(e.requestId, e.encodedDataLength));
    const urls = new Map();
    cdp.on('Network.responseReceived', (e) => urls.set(e.requestId, e.response.url));
    await p.goto(URL_APP, { waitUntil: 'networkidle' });
    const portada = [...pesos.values()].reduce((a, b) => a + b, 0);
    anotar('Peso primera carga (portada, aparato nuevo)', kb(portada), portada < 2 * 1024 * 1024);
    const grandes = [...pesos].filter(([, b]) => b > 200 * 1024).map(([id, b]) => `${urls.get(id)?.replace(ORIGEN, '')} ${kb(b)}`);
    anotar('Recursos de más de 200 KB en la portada', grandes.join(', ') || 'ninguno', true);
    const fuera = [...urls.values()].filter((u) => !u.startsWith(ORIGEN) && !u.startsWith('data:'));
    anotar('Peticiones a terceros en la portada', fuera.join(', ') || 'ninguna', fuera.length === 0);
    await c.close();
  }
  {
    const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [CLAVE, JSON.stringify(BASE_JUGADO)]);
    const p = await c.newPage();
    let total = 0;
    const terceros = new Set();
    p.on('response', async (r) => {
      if (!r.url().startsWith(ORIGEN)) terceros.add(new URL(r.url()).host);
      try { total += Number((await r.allHeaders())['content-length'] ?? (await r.body()).length); } catch {}
    });
    await p.goto(URL_APP);
    await p.click('.jugar-invitado');
    await p.waitForSelector('.mundo', { timeout: 15000 });
    await p.waitForLoadState('networkidle');
    await cerrarCharla(p);
    anotar('Peso hasta el mapa del invitado (inglés 3)', kb(total), total < 3 * 1024 * 1024);
    anotar('Terceros durante el juego del niño', [...terceros].join(', ') || 'ninguno', terceros.size === 0);
    // 2. Celular: sin scroll horizontal y toques del mapa.
    for (const ancho of [390, 768, 1280]) {
      await p.setViewportSize({ width: ancho, height: ancho === 390 ? 844 : 900 });
      await p.waitForTimeout(400);
      const sobra = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      anotar(`Mapa sin scroll horizontal a ${ancho} px`, `${sobra} px de más`, sobra <= 1);
      await p.screenshot({ path: `${CAPTURAS}/auditoria-mapa-${ancho}.png` });
    }
    await p.setViewportSize({ width: 390, height: 844 });
    const chicos = await p.evaluate(() => [...document.querySelectorAll('button, a, [role=button]')].filter((b) => b.offsetParent).map((b) => { const r = b.getBoundingClientRect(); return { n: b.getAttribute('aria-label') || b.className || b.textContent.trim().slice(0, 20), t: Math.round(Math.min(r.width, r.height)) }; }).filter((x) => x.t < 48));
    anotar('Toques del mapa de menos de 48 px', chicos.map((x) => `${x.n} ${x.t}px`).join(', ') || 'ninguno', chicos.length === 0);
    const tecnico = (await p.locator('body').innerText()).match(/undefined|null|NaN|\[object|\{|\}|_v\d/g);
    anotar('Texto técnico a la vista en el mapa', tecnico?.join(' ') || 'ninguno', !tecnico);
    await c.close();
  }

  // 3. Red lenta (1,6 Mbps, 150 ms): hasta que el primer botón de la portada responde.
  {
    const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', portada: true });
    const p = await c.newPage();
    const cdp = await c.newCDPSession(p);
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
    const t0 = Date.now();
    await p.goto(URL_APP);
    await p.locator('button').first().waitFor({ state: 'visible', timeout: 30000 });
    const ms = Date.now() - t0;
    anotar('Red lenta: primer botón de la portada', `${(ms / 1000).toFixed(1)} s`, ms < 5000);
    await c.close();
  }

  // 4. Sin conexión: primera visita con el trabajador, luego sin red se recarga y se juega.
  {
    const c = await navegador.newContext({ viewport: { width: 390, height: 844 } });
    await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [CLAVE, JSON.stringify(BASE_JUGADO)]);
    const p = await c.newPage();
    await p.goto(URL_APP);
    await p.click('.jugar-invitado');
    await p.waitForSelector('.mundo', { timeout: 15000 });
    // Espera a que el trabajador termine de guardar el paquete.
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.waitForTimeout(12000);
    await c.setOffline(true);
    await p.goto(new URL('/mapa', URL_APP).href).catch(() => {});
    const mapa = await p.locator('.mundo').waitFor({ timeout: 15000 }).then(() => true, () => false);
    anotar('Sin conexión: recargar abre el mapa', mapa ? 'abre' : 'no abre', mapa);
    await p.goto(new URL('/canciones', URL_APP).href).catch(() => {});
    const canciones = await p.locator('.cancion-tarjeta').first().waitFor({ timeout: 10000 }).then(() => true, () => false);
    if (canciones) {
      await p.locator('.cancion-tarjeta').first().click();
      const letra = await p.locator('.canto-nino__linea').first().waitFor({ timeout: 10000 }).then(() => true, () => false);
      anotar('Sin conexión: canciones con su letra', letra ? 'abren' : 'sin letra', letra);
    } else anotar('Sin conexión: canciones con su letra', 'no abre la lista', false);
    await p.screenshot({ path: `${CAPTURAS}/auditoria-sin-red.png` });
    await c.close();
  }

  // 5. Movimiento reducido: ninguna animación corre en la portada.
  {
    const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', portada: true });
    const p = await c.newPage();
    await p.goto(URL_APP);
    await p.waitForTimeout(1500);
    const animadas = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity).length);
    anotar('Movimiento reducido: animaciones sin fin en la portada', String(animadas), animadas === 0);
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
const malas = filas.filter((f) => !f.cumple);
console.log(`\n${filas.length} puntos medidos, ${malas.length} sin cumplir`);
process.exit(malas.length ? 1 : 0);
