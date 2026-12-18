// Panel del estudiante y la familia (ficha panel-estudiante-familia.md): portada con "Estudiante y familia",
// bienvenida de Goma, casa del niño con sus tarjetas, "Jugar" que abre el mundo y "Soy el acudiente"
// (mantener presionado) que abre la zona "Para la familia" en "Mi semana", a 390 px y 1280 px, sin errores,
// sin desborde y sin Supabase en la primera carga.
// Uso: `npm run build`, luego `node scripts/pruebas/casa-familia.mjs`.
import { chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';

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
    await p.waitForSelector('.portada .soy-estudiante');
    comprobar(!pedidos.some((u) => /supabase|datosFamilia/.test(u)), `${ancho}: la primera carga no trae Supabase`);
    comprobar((await p.locator('.portada').textContent()).includes('Estudiante y familia') && !(await p.locator('text=Soy familia').count()), `${ancho}: la portada une "Estudiante y familia" en un solo botón`);
    await p.click('.soy-estudiante');
    await p.waitForSelector('.bienvenida');
    comprobar(!(await p.locator('text=¿Quién va a jugar?').count()) && (await p.locator('text=Entrar con mi tarjeta').count()) === 1, `${ancho}: la bienvenida de Goma con "Entrar con mi tarjeta"`);
    comprobar(!(await desborde(p)), `${ancho}: bienvenida sin desborde`);
    await p.screenshot({ path: `${CAPTURAS}/casa-bienvenida-${ancho}.png` });

    // Un toque corto en "Soy el acudiente" no abre nada; sostenido abre la zona de la familia.
    await p.click('.pie-acudiente');
    await p.waitForTimeout(500);
    comprobar(!(await p.locator('.casa').count()), `${ancho}: un toque corto en "Soy el acudiente" no abre la zona`);
    await sostener(p, '.pie-acudiente', 2600);
    await p.waitForSelector('[class*="zfamilia"]', { timeout: 10000 });
    await p.waitForTimeout(1200);
    const texto = await p.locator('body').textContent();
    comprobar(texto.includes('Mi semana'), `${ancho}: "Soy el acudiente" sostenido abre "Para la familia" en "Mi semana"`);
    comprobar(!/migración|base de datos/i.test(texto), `${ancho}: sin textos técnicos para el acudiente`);
    comprobar(!(await desborde(p)), `${ancho}: zona de la familia sin desborde`);
    await p.screenshot({ path: `${CAPTURAS}/casa-familia-${ancho}.png` });

    // Casa del niño (invitado): tarjetas y "Jugar" abre el mundo.
    await p.goto(new URL('/familia', URL_APP).href);
    await p.waitForSelector('.casa__tarjeta--jugar');
    const casa = await p.locator('.casa').textContent();
    comprobar(['Jugar', 'Tareas', 'Mis logros', 'Mi día', 'Lo que aprendo', 'Videos', 'Para la familia'].every((t) => casa.includes(t)), `${ancho}: la casa tiene sus tarjetas y "Para la familia"`);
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
