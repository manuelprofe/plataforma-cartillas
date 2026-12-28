// Panel del estudiante y la familia (ficha panel-estudiante-familia.md): inicio con sus cuatro puertas,
// casa del niño con sus tarjetas, "Jugar" que abre el mundo y "Para la familia" (mantener presionado)
// que abre la zona "Para la familia" en "Mi semana", a 390 px y 1280 px, sin errores,
// sin desborde y sin Supabase en la primera carga.
// Uso: `npm run build`, luego `node scripts/pruebas/casa-familia.mjs`.
import { abrirParteFamilia, chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';

const servidor = await servir();
const navegador = await chromium.launch();
let fallas = 0;
const comprobar = (ok, texto) => {
  console.log(`${ok ? 'bien ' : 'FALLA'} ${texto}`);
  if (!ok) fallas++;
};
const desborde = (p) => p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
const sostener = async (p, selector, ms) => {
  const caja = await p.locator(selector).boundingBox();
  await p.mouse.move(caja.x + caja.width / 2, caja.y + caja.height / 2);
  await p.mouse.down();
  await p.waitForTimeout(ms);
  await p.mouse.up();
};

try {
  for (const [ancho, alto] of [[390, 844], [1280, 800]]) {
    const c = await navegador.newContext({ portada: true, viewport: { width: ancho, height: alto } });
    const p = await c.newPage();
    const errores = [];
    const pedidos = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    p.on('request', (r) => pedidos.push(r.url()));
    await p.goto(URL_APP);
    await p.waitForSelector('.acceso--estudiante');
    comprobar(!pedidos.some((u) => /supabase|datosFamilia/.test(u)), `${ancho}: la primera carga no trae Supabase`);
    comprobar((await p.locator('.acceso__titulo').allTextContents()).join() === 'Estudiante,Familia,Colegio', `${ancho}: el inicio tiene las tres puertas`);
    comprobar(!(await desborde(p)), `${ancho}: inicio sin desborde`);
    await p.screenshot({ path: `${CAPTURAS}/casa-bienvenida-${ancho}.png` });

    // Sin niños guardados, "Familia" pide la tarjeta; desde la casa, "Para la familia" se sostiene.
    await p.click('.acceso--familia');
    await p.waitForSelector('.teclado-codigo');
    comprobar(new URL(p.url()).pathname === '/tarjeta', `${ancho}: "Familia" pide la tarjeta del niño`);
    await p.goto(new URL('/familia', URL_APP).href);
    await p.waitForSelector('.casa__puerta-familia');
    await p.locator('.casa__puerta-familia').scrollIntoViewIfNeeded();
    await p.click('.casa__puerta-familia');
    await p.waitForSelector('[class*="zfamilia"]', { timeout: 10000 });
    await p.waitForTimeout(1200);
    const texto = await p.locator('body').textContent();
    comprobar(['Semana', 'Cómo va', 'Mensajes', 'no va'].every((t) => texto.includes(t)), `${ancho}: "Para la familia" abre de un toque en la semana`);
    comprobar(!/migración|base de datos/i.test(texto), `${ancho}: sin textos técnicos para el acudiente`);
    comprobar(!(await desborde(p)), `${ancho}: zona de la familia sin desborde`);
    await p.screenshot({ path: `${CAPTURAS}/casa-familia-${ancho}.png` });

    // Lo privado y los avisos piden un adulto, una sola vez.
    await p.click('.hoy-no-va');
    await p.waitForSelector('.puerta-adulto[open]');
    comprobar(!(await p.locator('#puerta-adulto-ano').getAttribute('placeholder')), `${ancho}: el candado no muestra un año de ejemplo`);
    await p.keyboard.press('Escape');
    await p.waitForSelector('.puerta-adulto', { state: 'detached' });
    await abrirParteFamilia(p, 'Cómo va');
    await p.waitForSelector('.familia__hoja');
    await p.click('.zfamilia__pestanas [role="tab"]:has-text("Mensajes")');
    await p.waitForSelector('#buzon-buscar, .buzon__subtabs');
    comprobar(!(await p.locator('.puerta-adulto').count()), `${ancho}: el candado se abre una sola vez por visita`);
    await p.click('.zfamilia__pestanas [role="tab"]:has-text("Semana")');
    await p.click('.hoy-no-va');
    await p.waitForSelector('form');
    comprobar(!(await desborde(p)), `${ancho}: el aviso de que no va cabe`);
    await p.screenshot({ path: `${CAPTURAS}/casa-hoy-no-va-${ancho}.png` });

    // Casa del niño (invitado): tarjetas y "Jugar" abre el mundo.
    await p.goto(new URL('/familia', URL_APP).href);
    await p.waitForSelector('.casa__tarjeta--jugar');
    const casa = await p.locator('.casa').textContent();
    comprobar(['Jugar', 'Tareas', 'Mis logros', 'Repasar', 'niforme', 'Para la familia'].every((t) => casa.includes(t)), `${ancho}: la casa tiene sus tarjetas y "Para la familia"`);
    comprobar(!/[\u{1F300}-\u{1FAFF}⭐★]/u.test(casa), `${ancho}: sin emojis ni estrellas`);
    comprobar(!(await desborde(p)), `${ancho}: casa sin desborde`);
    const menor = await p.evaluate(() => Math.min(...[...document.querySelectorAll('.casa button')].filter((b) => b.offsetParent).map((b) => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); })));
    comprobar(menor >= 44, `${ancho}: botones de la casa de 44 px o más (${Math.round(menor)})`);
    await p.screenshot({ path: `${CAPTURAS}/casa-nino-${ancho}.png` });
    await p.click('.casa__tarjeta--jugar');
    // Desde el 17 dic «Jugar» lleva al juego 3D (/mundo/).
    await p.waitForURL(/\/mundo\//, { timeout: 15000 });
    comprobar(new URL(p.url()).pathname.startsWith('/mundo/'), `${ancho}: "Jugar" sale de la casa hacia el juego 3D`);
    comprobar(!errores.length, `${ancho}: sin errores (${errores.join(' | ')})`);
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallas ? `\n${fallas} fallas` : '\nTodo bien');
process.exit(fallas ? 1 : 0);
