// El docente que apenas llega (sin grupo) y el que se queda sin internet siempre tienen a dónde ir desde Hoy en el celular.
import { chromium, servir, URL_APP, CAPTURAS, simularSupabase, sesionAdulto, LLAVE_ADULTO } from './comun.mjs';
const srv = await servir();
const n = await chromium.launch();
let fallas = 0;
const comprobar = (bien, que) => { console.log(bien ? 'bien ' : 'FALLA', que); if (!bien) fallas++; };
for (const caso of ['sin grupo', 'grupos que no cargan']) {
  const c = await n.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await simularSupabase(c);
  if (caso !== 'sin grupo') await c.route(/rest\/v1\/grupos/, (r) => r.abort());
  await c.addInitScript(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [LLAVE_ADULTO, sesionAdulto('docente')]);
  const p = await c.newPage();
  await p.goto(new URL('/docente', URL_APP).href);
  await p.waitForSelector('h1:has-text("Hoy")');
  await p.waitForTimeout(1500);
  for (const [ruta, titulo] of [['planear', 'Planear'], ['preparar', 'Preparar'], ['clase', 'Clase'], ['revisar', 'Revisar']])
    comprobar(await p.locator(`main a[href="/docente/${ruta}"]:visible`).count() === 1, `${caso}: Hoy lleva a ${titulo}`);
  comprobar(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${caso}: nada se sale a 390`);
  await p.screenshot({ path: `${CAPTURAS}/hoy-${caso.replace(/ /g, '-')}.png`, fullPage: true });
  await p.locator('main a[href="/docente/clase"]').click();
  await p.waitForSelector('h1:has-text("Clase")');
  comprobar(await p.locator('nav.pestanas a:visible').count() >= 4, `${caso}: dentro de Clase sí está la barra`);
  await c.close();
}
await n.close();
srv?.kill?.();
process.exit(fallas ? 1 : 0);
