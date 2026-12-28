// Pausa de juego acordada en familia y canales de ayuda (Decreto 769 de 2026): se propone entre un juego y otro, nunca
// bloquea, la familia la cambia, sin tarjeta no se cuenta, y el niño y su familia ven a quién pedirle ayuda.
// Uso: `npm run build`, luego `node scripts/pruebas/pausa-ayuda.mjs`.
import { abrirParteFamilia, chromium, servir, URL_APP, CAPTURAS, simularSupabase } from './comun.mjs';

const servidor = await servir();
const navegador = await chromium.launch();
let fallas = 0;
const comprobar = (ok, texto) => {
  console.log(`${ok ? 'bien ' : 'FALLA'} ${texto}`);
  if (!ok) fallas++;
};
const HOY = '(() => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; })()';
const jugo = (min, hace = 0) => `localStorage.setItem('pc_pausa_jugado_v1', JSON.stringify({ n1: { dia: ${HOY}, hoy: ${min * 60000}, seguido: ${min * 60000}, ultimo: Date.now() - ${hace * 60000}, desde: 0 } }))`;
const sinDesborde = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const abrirFamilia = async (p) => {
  await p.locator('.casa__puerta-familia').scrollIntoViewIfNeeded();
  const c = await p.locator('.casa__puerta-familia').boundingBox();
  await p.mouse.move(c.x + c.width / 2, c.y + c.height / 2);
  await p.mouse.down();
  await p.waitForTimeout(2600);
  await p.mouse.up();
  await p.waitForSelector('.zfamilia__pestanas');
};

try {
  for (const [ancho, alto] of (process.argv[2] === 'reloj' ? [] : [[390, 844], [844, 390], [1280, 800]])) {
    const c = await navegador.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
    await simularSupabase(c, () => null);
    await c.addInitScript(() => {
      if (localStorage.getItem('pc_perfiles_v1')) return;
      localStorage.setItem('pc_perfiles_v1', JSON.stringify([{ id: 'n1', apodo: 'Luna', avatar: 'mika', grupo: 'g1', cartilla: 'ingles-3' }]));
      localStorage.setItem('pc_nino_activo_v1', 'n1');
    });
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    const casa = async () => { await p.goto(new URL('/familia', URL_APP).href); await p.waitForSelector('.casa__tarjeta--jugar'); await p.waitForTimeout(300); };
    const aviso = () => p.locator('.casa__pausa').count();

    await casa();
    comprobar(!(await aviso()), `${ancho}: al llegar, sin haber jugado, no se propone la pausa`);
    await p.evaluate(jugo(29)); await casa();
    comprobar(!(await aviso()), `${ancho}: con 29 minutos seguidos todavía no`);
    await p.evaluate(jugo(31)); await casa();
    comprobar((await aviso()) === 1, `${ancho}: con 31 minutos seguidos se propone la pausa`);
    comprobar((await p.locator('.casa__tarjeta--jugar').isEnabled()) && !/\d/.test(await p.locator('.casa__pausa').innerText()), `${ancho}: no bloquea el juego ni muestra un reloj`);
    comprobar(await p.evaluate(() => [...document.querySelectorAll('.casa__pausa button')].every((b) => b.getBoundingClientRect().height >= 48)), `${ancho}: los botones de la pausa miden 48 px o más`);
    comprobar(await sinDesborde(p), `${ancho}: la casa con la pausa no se desborda`);
    const letra = await p.evaluate(() => ['strong', 'p', '.btn-nino-principal', '.btn-nino-suave'].map((s) => parseFloat(getComputedStyle(document.querySelector(`.casa__pausa ${s}`)).fontSize)));
    comprobar(letra[0] >= 24 && letra.slice(1).every((t) => t >= 20), `${ancho}: la letra de la pausa es del tamaño del mundo 3D (${letra.join(', ')})`);
    await p.waitForTimeout(500); await p.screenshot({ path: `${CAPTURAS}/pausa-casa-${ancho}.png` });
    await p.getByRole('button', { name: 'Seguir un rato más' }).click();
    comprobar(!(await aviso()), `${ancho}: «Seguir un rato más» la cierra`);
    await casa();
    comprobar(!(await aviso()), `${ancho}: y no insiste enseguida`);
    await p.evaluate(jugo(31, 20)); await casa();
    comprobar(!(await aviso()), `${ancho}: después de 20 minutos sin jugar, la cuenta empieza de nuevo`);

    // Pedir ayuda, para el niño.
    const ayuda = p.locator('.casa__ayuda-boton');
    await ayuda.scrollIntoViewIfNeeded();
    comprobar((await ayuda.boundingBox()).height >= 48, `${ancho}: el botón para pedir ayuda se toca cómodo`);
    await ayuda.click();
    comprobar(/adulto en quien confíes/.test(await p.locator('.casa__ayuda-texto').innerText()) && (await p.locator('.casa__ayuda-texto a[href="tel:141"]').count()) === 1, `${ancho}: dice a quién contarle y el 141`);
    comprobar(await sinDesborde(p), `${ancho}: la ayuda no se desborda`);
    await p.waitForTimeout(200);
    const visto = await p.locator('.casa__ayuda-texto').evaluate((e) => { const r = e.getBoundingClientRect(); return r.top >= document.querySelector('.casa__barra').getBoundingClientRect().bottom && r.bottom <= innerHeight; });
    comprobar(visto, `${ancho}: al tocar, la respuesta queda entera en la pantalla`);
    await p.screenshot({ path: `${CAPTURAS}/ayuda-nino-${ancho}.png` });

    // La familia cambia el acuerdo y ve los canales.
    await p.evaluate(jugo(21));
    await abrirFamilia(p);
    await p.locator('.zfamilia__ayuda summary').click();
    const canales = await p.locator('.zfamilia__ayuda a').evaluateAll((e) => e.map((a) => [a.href, a.getBoundingClientRect().height]));
    comprobar(['tel:141', 'https://teprotejocolombia.org/', 'mailto:'].every((r) => canales.some(([h]) => h.startsWith(r))) && canales.every(([, h]) => h >= 44), `${ancho}: la familia ve el 141, Te Protejo y el correo`);
    await p.locator('.zfamilia__ayuda').evaluate((e) => e.scrollIntoView({ block: 'start' }));
    const tapa = await p.evaluate(() => { const b = document.querySelector('.zfamilia__barra').getBoundingClientRect(); const t = document.querySelector('.zfamilia__ayuda summary').getBoundingClientRect(); return b.bottom > t.top && b.top < t.bottom; });
    comprobar(!tapa, `${ancho}: al bajar, el título de arriba no tapa el texto`);
    await p.screenshot({ path: `${CAPTURAS}/ayuda-familia-${ancho}.png` });
    await abrirParteFamilia(p, 'Cómo va');
    await p.locator('.zfamilia__plegable summary').click();
    comprobar(/Hoy Luna ha jugado 21 minutos/.test(await p.locator('.zfamilia__hoy').innerText()), `${ancho}: la familia ve cuánto jugó hoy`);
    await p.getByRole('button', { name: '20 minutos' }).click();
    comprobar((await p.getByRole('button', { name: '20 minutos' }).getAttribute('aria-pressed')) === 'true', `${ancho}: la familia escoge cada 20 minutos`);
    comprobar(await sinDesborde(p), `${ancho}: la zona de la familia no se desborda`);
    await p.locator('.zfamilia__opciones').scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${CAPTURAS}/pausa-familia-${ancho}.png` });
    await casa();
    comprobar((await aviso()) === 1, `${ancho}: con el acuerdo de 20, a los 21 minutos se propone`);
    await p.evaluate(() => localStorage.setItem('pc_pausa_acuerdo_v1', JSON.stringify({ n1: 0 }))); await casa();
    comprobar(!(await aviso()), `${ancho}: si la familia escoge «Sin pausas», no aparece`);
    comprobar(!errores.length, `${ancho}: sin errores (${errores.join(' | ')})`);
    await c.close();
  }
  // Se cuenta de verdad mientras juega: el reloj adelantado suma en el repaso y no suma si no toca nada.
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await simularSupabase(c, () => null);
  await c.addInitScript(() => {
    localStorage.setItem('pc_perfiles_v1', JSON.stringify([{ id: 'n1', apodo: 'Luna', avatar: 'mika', grupo: 'g1', cartilla: 'ingles-3' }]));
    localStorage.setItem('pc_nino_activo_v1', 'n1');
  });
  const p = await c.newPage();
  // Como en la vida real: entra a su casa y de ahí al repaso.
  await p.goto(new URL('/familia', URL_APP).href);
  await p.waitForSelector('.casa__tarjeta--jugar');
  await p.clock.install();
  await p.goto(new URL('/repasar/ingles-3/colores', URL_APP).href);
  await p.waitForSelector('.rep-nino .rep__btn, .rep-nino button');
  const seguido = () => p.evaluate(() => (JSON.parse(localStorage.getItem('pc_pausa_jugado_v1') ?? '{}').n1?.seguido ?? 0) / 60000);
  for (let k = 0; k < 4; k++) { await p.mouse.click(5, 5); await p.clock.runFor(45_000); }
  const activo = await seguido();
  comprobar(activo >= 2.5 && activo <= 3.1, `jugando tres minutos cuenta tres (${activo})`);
  await p.clock.runFor(10 * 60_000);
  comprobar((await seguido()) - activo <= 1, `con el celular quieto no sigue contando (${await seguido()})`);
  await c.close();
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallas ? `\n${fallas} fallas` : '\nTodo bien: la pausa se propone sin bloquear y los canales de ayuda están a la vista.');
process.exit(fallas ? 1 : 0);
