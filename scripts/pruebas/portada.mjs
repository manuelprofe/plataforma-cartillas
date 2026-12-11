// Portada "¿Quién eres?" (aparato nuevo) a 390 y 1280: dos puertas, mapas al fondo, sin desborde.
// "Soy estudiante" lleva a elegir quién juega y se recuerda; "Soy profe o coordinador" lleva a
// /adultos. Con movimiento reducido no se anima nada. Un aparato con progreso no ve la portada.
// Uso: `npm run build`, luego `node scripts/pruebas/portada.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, LLAVE_SOY, BASE_JUGADO } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const servidor = await servir();
const navegador = await chromium.launch();
const abrir = async (opciones = {}, progreso) => {
  const c = await navegador.newContext({ portada: true, viewport: { width: 390, height: 844 }, ...opciones });
  if (progreso) await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [CLAVE, JSON.stringify(progreso)]);
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errores.push(m.text()));
  await p.goto(URL_APP);
  return { c, p, errores };
};
const desborde = (p) => p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
const toque = (p) => p.evaluate(() => Math.min(...[...document.querySelectorAll('.portada button')].map((b) => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); })));
try {
  for (const [ancho, alto] of [[390, 844], [1280, 800]]) {
    const { c, p, errores } = await abrir({ viewport: { width: ancho, height: alto } });
    await p.waitForSelector('.portada .soy-estudiante');
    await p.waitForTimeout(1500);
    comprobar(await p.locator('.portada__cinta img').count() >= 4, `${ancho}: los mapas pasan al fondo`);
    comprobar(await p.evaluate(() => document.documentElement.classList.contains('gama-baja') ? getComputedStyle(document.querySelector('.portada__cinta')).animationName === 'none' : getComputedStyle(document.querySelector('.portada__cinta')).animationName === 'po-cinta'), `${ancho}: el fondo se mueve (y se queda quieto en gama baja)`);
    comprobar(!(await desborde(p)), `${ancho}: sin desborde`);
    comprobar((await toque(p)) >= 48, `${ancho}: toques de 48 px o más (${Math.round(await toque(p))})`);
    await p.screenshot({ path: `${CAPTURAS}/portada-${ancho}.png` });
    if (ancho === 390) {
      await p.click('.soy-estudiante');
      await p.waitForSelector('.jugar-invitado');
      comprobar(await p.evaluate((k) => localStorage.getItem(k), LLAVE_SOY) === 'estudiante', '"Soy estudiante" lleva a elegir quién juega y se recuerda');
      await p.reload();
      await p.waitForSelector('.jugar-invitado');
      comprobar(!(await p.locator('.portada').count()), 'al volver, el estudiante no ve otra vez la portada');
      await p.click('.pie-adulto:has-text("Soy profe o coordinador")');
      await p.waitForURL('**/adultos');
      await p.waitForSelector('h1');
      comprobar(new URL(p.url()).pathname === '/adultos', 'el enlace discreto lleva a la entrada de adultos');
    }
    comprobar(!errores.length, `${ancho}: sin errores (${errores.join(' | ')})`);
    await c.close();
  }
  {
    const { c, p } = await abrir();
    await p.waitForSelector('.soy-adulto');
    await p.click('.soy-adulto');
    await p.waitForURL('**/adultos');
    comprobar(new URL(p.url()).pathname === '/adultos', '"Soy profe o coordinador" lleva a /adultos');
    await c.close();
  }
  {
    const { c, p } = await abrir({ reducedMotion: 'reduce' });
    await p.waitForSelector('.portada__cinta');
    comprobar(await p.evaluate(() => [...document.querySelectorAll('.portada *')].every((e) => ['none', ''].includes(getComputedStyle(e).animationName))), 'con movimiento reducido no se anima nada');
    await c.close();
  }
  {
    const { c, p } = await abrir({}, BASE_JUGADO);
    await p.waitForSelector('.jugar-invitado');
    comprobar(!(await p.locator('.portada').count()), 'un aparato que ya jugó no ve la portada');
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
if (fallos.length) { console.log(`\n${fallos.length} fallas`); process.exit(1); }
console.log('\nTodo bien');
