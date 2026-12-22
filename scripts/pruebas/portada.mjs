// La pantalla de inicio (`/`), la única: cuatro puertas siempre a la vista, con y sin niños guardados, en
// celular chico, celular y PC. Uso: `npm run build`, luego `node scripts/pruebas/portada.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, BASE_JUGADO } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const servidor = await servir();
const navegador = await chromium.launch();
const NINOS = ['Sara', 'Mateo'].map((apodo, i) => ({ id: `s${i}`, apodo, avatar: 'mika', grupo: '3B', cartilla: 'ingles-3', codigo: 'K7M2P' }));
const abrir = async (opciones = {}, guardado = {}) => {
  const c = await navegador.newContext({ portada: true, viewport: { width: 390, height: 844 }, ...opciones });
  await c.addInitScript((g) => { for (const [k, v] of Object.entries(g)) localStorage.setItem(k, JSON.stringify(v)); }, guardado);
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errores.push(m.text()));
  await p.goto(URL_APP);
  await p.waitForSelector('.acceso');
  return { c, p, errores };
};
const TITULOS = 'Estudiante,Familia,Docente,Coordinación';
const titulos = async (p) => (await p.locator('.acceso__titulo').allTextContents()).join();
const donde = (p) => { const u = new URL(p.url()); return u.pathname + u.search; };
try {
  for (const [ancho, alto] of [[360, 640], [390, 844], [1280, 800]]) for (const con of [false, true]) {
    const n = `${ancho}${con ? ' con niños' : ''}`;
    const { c, p, errores } = await abrir({ viewport: { width: ancho, height: alto } }, con ? { pc_perfiles_v1: NINOS } : {});
    comprobar((await titulos(p)) === TITULOS, `${n}: las cuatro puertas`);
    comprobar((await p.locator('.bienvenida__cara').count()) === (con ? 2 : 0), `${n}: las pelotas de los niños guardados`);
    comprobar(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${n}: sin desborde`);
    const menor = await p.evaluate(() => Math.min(...[...document.querySelectorAll('.bienvenida button, .bienvenida a')].map((b) => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); })));
    comprobar(menor >= 48, `${n}: toques de 48 px o más (${Math.round(menor)})`);
    comprobar(await p.evaluate(() => [...document.querySelectorAll('.acceso')].every((b) => b.getBoundingClientRect().bottom <= innerHeight)), `${n}: las cuatro puertas se ven sin bajar`);
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${CAPTURAS}/inicio-${n.replace(' ', '-')}.png` });
    comprobar(!errores.length, `${n}: sin errores (${errores.join(' | ')})`);
    await c.close();
  }
  for (const [puerta, destino, h1] of [['docente', '/adultos?para=docente', 'Docente'], ['coordinacion', '/adultos?para=coordinacion', 'Coordinación']]) {
    const { c, p } = await abrir();
    await p.click(`.acceso--${puerta}`);
    await p.waitForSelector(`h1:has-text("${h1}")`);
    comprobar(donde(p) === destino, `"${h1}" lleva a su entrada con cuenta`);
    await p.click('text=Volver al inicio');
    await p.waitForSelector('.acceso');
    comprobar((await titulos(p)) === TITULOS, `${h1}: "Volver al inicio" regresa a la misma pantalla`);
    await c.close();
  }
  {
    const { c, p } = await abrir();
    await p.click('.acceso--estudiante');
    await p.waitForSelector('.teclado-codigo');
    comprobar(donde(p) === '/tarjeta', '"Estudiante" pide la tarjeta');
    await p.click('[aria-label="Volver"]');
    await p.waitForSelector('.acceso');
    await p.waitForSelector('.cortina', { state: 'detached' });
    await p.click('.acceso--familia');
    await p.waitForSelector('.teclado-codigo');
    comprobar(donde(p) === '/tarjeta', '"Familia" sin niños guardados pide la tarjeta del niño');
    await c.close();
  }
  {
    const { c, p } = await abrir({}, { pc_perfiles_v1: NINOS });
    const caja = await p.locator('.acceso--familia').boundingBox();
    await p.mouse.move(caja.x + 40, caja.y + 40);
    await p.mouse.down(); await p.waitForTimeout(300); await p.mouse.up();
    comprobar(await p.locator('.quien__pista-acudiente').isVisible(), '"Familia" con niños: un toque corto solo muestra cómo abrir');
    await p.mouse.down(); await p.waitForTimeout(2300); await p.mouse.up();
    await p.waitForSelector('.quien__acudiente-aviso');
    comprobar(!(await p.locator('.acceso').count()), '"Familia" sostenida pregunta de qué niño');
    await c.close();
  }
  {
    const { c, p } = await abrir({ reducedMotion: 'reduce' }, { [CLAVE]: BASE_JUGADO });
    comprobar((await titulos(p)) === TITULOS, 'un aparato que ya jugó ve el mismo inicio');
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
if (fallos.length) { console.log(`\n${fallos.length} fallas`); process.exit(1); }
console.log('\nTodo bien');
