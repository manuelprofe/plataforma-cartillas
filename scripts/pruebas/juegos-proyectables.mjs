// Juegos para proyectar (ficha docs/fichas/phva-organico.md, parte B y C): juega cada juego completo con varias materias,
// sin conexión una vez cargado el tema, a 390 px (el docente conecta su celular al proyector) y revisa los cartones.
// Uso: `npm run build`, luego `PUERTO=4327 node scripts/pruebas/juegos-proyectables.mjs`.
// Con COBERTURA=1 recorre todos los temas de las 24 cartillas y cuenta qué juegos ofrece cada uno.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const CASOS = [
  ['ingles-3', 'escuela'],
  ['matematicas-2', 'centenas'],
  ['artistica-2', 'mosaicos'],
  ['espanol-1', 'conversamos'],
  ['matematicas-0', 'espacio'],
];
const servidor = await servir();
const nav = await chromium.launch();

async function abrirMenu(c, cartilla, tema, ancho = 1366, alto = 768) {
  const p = await c.newPage();
  await p.setViewportSize({ width: ancho, height: alto });
  p.on('pageerror', (e) => fallos.push(`error de página: ${e}`));
  const enCamino = new Set();
  p.on('request', (r) => enCamino.add(r));
  for (const fin of ['requestfinished', 'requestfailed']) p.on(fin, (r) => enCamino.delete(r));
  p.enCamino = enCamino;
  await p.goto(url(`/proyectar?cartilla=${cartilla}`));
  await p.waitForSelector('.tarjeta-t');
  await p.goto(url(`/proyectar/${tema}`));
  await p.waitForSelector('.telon__menu');
  return p;
}
const desborda = (p) => p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
const tarjeta = (p, nombre) => p.locator('a.tarjeta-t--juego', { hasText: nombre });

// Con la portada del juego abierta ya bajó todo; de ahí en adelante se juega sin conexión (en el caso de computador).
async function sinRed(p, ancho) {
  if (ancho <= 700) return;
  // «networkidle» ya se cumplió al abrir la página; aquí se espera a que no quede ninguna descarga por 400 ms.
  for (let quieto = 0, k = 0; quieto < 4 && k < 150; k++) {
    await p.waitForTimeout(100);
    quieto = p.enCamino.size ? 0 : quieto + 1;
  }
  await p.context().setOffline(true);
}
const sinDibujo = (p) => p.evaluate(() => [...document.querySelectorAll('.jp img')].filter((i) => i.complete && !i.naturalWidth).length);

async function ruleta(p, id, ancho) {
  await tarjeta(p, 'Ruleta de retos').first().click();
  await sinRed(p, ancho);
  await p.getByRole('button', { name: 'Empezar' }).click();
  comprobar((await p.locator('.jp__firma').count()) === 0, `${id}: ruleta sin firma durante la partida`);
  for (let i = 0; i < 6; i++) {
    await p.getByRole('button', { name: 'Girar la ruleta' }).click();
    await p.waitForSelector('.jp__reto', { timeout: 8000 });
    const consigna = await p.locator('.jp__consigna').innerText();
    if (i === 0) comprobar(!/\{palabra\}/.test(consigna) && consigna.length > 10, `${id}: la ruleta da un reto con palabra («${consigna}»)`);
    if (i === 0) {
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${CAPTURAS}/jp-ruleta-${ancho}.png` });
      const cabe = await p.evaluate(() => { const c = document.querySelector('.jp__panel'); return c.scrollHeight <= c.clientHeight + 1; });
      comprobar(cabe, `${id}: el reto cabe entero en la pantalla`);
      comprobar((await sinDibujo(p)) === 0, `${id}: ruleta con sus dibujos`);
    }
    if (i === 0) comprobar(!(await desborda(p)), `${id}: ruleta sin desborde horizontal a ${ancho}`);
    await p.getByRole('button', { name: '30 segundos' }).click();
    await p.waitForSelector('.jp__tiempo');
    await p.waitForTimeout(1200);
    const resto = Number(await p.locator('.jp__tiempo').getAttribute('data-restante'));
    if (i === 0) comprobar(resto < 30, `${id}: el temporizador corre (${resto})`);
  }
  await p.getByRole('button', { name: 'Terminar la ruleta' }).click();
  await p.waitForSelector('text=¡Muy bien, salón!');
  comprobar((await p.locator('.jp__firma').count()) === 1, `${id}: ruleta con firma en el cierre`);
  await p.getByRole('link', { name: 'Volver al menú del tema' }).click();
  await p.context().setOffline(false);
  await p.waitForSelector('.telon__menu');
}

async function bingo(p, id, ancho) {
  await tarjeta(p, 'Bingo del salón').first().click();
  comprobar((await p.locator('.jp__firma').count()) === 1, `${id}: bingo con firma en la portada`);
  // Cartones antes de jugar.
  await p.getByRole('link', { name: 'Cartones para imprimir' }).click();
  await p.waitForSelector('.carton');
  const nC = await p.locator('.carton').count();
  const celdas = await p.locator('.carton').first().locator('.carton__rejilla li').count();
  const firmas = await p.locator('.carton .carton__firma').count();
  comprobar(nC === 8 && celdas === 9 && firmas === 8, `${id}: 2 hojas = ${nC} cartones de ${celdas} casillas, cada uno con su firma (${firmas})`);
  const palabras = await p.locator('.carton').first().locator('.carton__rejilla span').allInnerTexts();
  comprobar(new Set(palabras).size === 9, `${id}: casillas sin repetir`);
  await p.emulateMedia({ media: 'print' });
  comprobar(!(await p.locator('.cartones__barra').isVisible()), `${id}: al imprimir no sale la barra`);
  await p.emulateMedia({ media: 'screen' });
  await p.screenshot({ path: `${CAPTURAS}/jp-cartones-${ancho}.png`, fullPage: true });
  await p.getByRole('link', { name: 'Volver al bingo' }).click();
  await sinRed(p, ancho);
  await p.getByRole('button', { name: 'Empezar' }).click();
  comprobar((await p.locator('.jp__firma').count()) === 0, `${id}: bingo sin firma durante la partida`);
  let bolas = 0;
  let rotos = 0;
  for (let i = 0; i < 20 && !(await p.locator('text=¡Muy bien, salón!').count()); i++) {
    await p.locator('.jp__bola .jp__grande').click();
    bolas++;
    rotos += await sinDibujo(p);
    if (i === 2) await p.screenshot({ path: `${CAPTURAS}/jp-bingo-${ancho}.png` });
  }
  comprobar(rotos === 0, `${id}: todas las bolas con su dibujo`);
  comprobar(bolas >= 10 && bolas <= 17, `${id}: la balotera sacó todas las bolas (${bolas})`);
  await p.waitForSelector('text=¡Muy bien, salón!');
  await p.getByRole('link', { name: 'Volver al menú del tema' }).click();
  await p.context().setOffline(false);
  await p.waitForSelector('.telon__menu');
}

async function memoria(p, id, ancho) {
  await tarjeta(p, 'Memoria gigante').first().click();
  await sinRed(p, ancho);
  await p.getByRole('button', { name: 'Empezar' }).click();
  const cartas = p.locator('.jp__carta');
  const n = await cartas.count();
  comprobar(n === 12 || n === 16, `${id}: memoria con ${n} cartas numeradas`);
  const nums = await p.locator('.jp__numero').allInnerTexts();
  comprobar(nums.join(',') === Array.from({ length: n }, (_, i) => i + 1).join(','), `${id}: números del 1 al ${n}`);
  const texto = async (i) => ((await cartas.nth(i).getAttribute('aria-label')) ?? '').replace(/^Carta \d+: ?/, '');
  const parejas = async () => Number(/(\d+) de/.exec((await p.locator('.jp__contador').innerText().catch(() => '')) ?? '')?.[1] ?? -1);
  const lugares = new Map();
  // Primero mira todas de dos en dos; las que no son pareja se tapan (con el botón o solas).
  for (let i = 0; i < n; i += 2) {
    await cartas.nth(i).click();
    await cartas.nth(i + 1).click();
    const par = [await texto(i), await texto(i + 1)];
    par.forEach((t, k) => lugares.set(t, [...(lugares.get(t) ?? []), i + k]));
    if (i === 0) {
      await p.screenshot({ path: `${CAPTURAS}/jp-memoria-${ancho}.png` });
      const partida = await p.evaluate(() => [...document.querySelectorAll('.jp__carta strong')].some((e) => e.getBoundingClientRect().height > parseFloat(getComputedStyle(e).lineHeight) * (e.textContent.trim().split(' ').length + 0.4)));
      comprobar(!partida, `${id}: ninguna palabra se parte en la carta`);
    }
    if (par[0] !== par[1]) await p.getByRole('button', { name: 'Tapar las cartas' }).click({ timeout: 1500 }).catch(() => {});
    await p.waitForFunction(() => document.querySelectorAll('.jp__carta--arriba:not(.jp__carta--hallada)').length === 0);
  }
  comprobar([...lugares.values()].every((l) => l.length === 2), `${id}: cada palabra tiene su pareja y ninguna se repite`);
  for (const [x, y] of lugares.values()) {
    if (/hallada/.test((await cartas.nth(x).getAttribute('class')) ?? '')) continue;
    const antes = await parejas();
    await cartas.nth(x).click();
    await cartas.nth(y).click();
    await p.waitForFunction((k) => !document.querySelector('.jp--memoria') || Number(/(\d+) de/.exec(document.querySelector('.jp__contador').textContent)[1]) > k, antes);
  }
  await p.waitForSelector('text=¡Muy bien, salón!', { timeout: 8000 });
  comprobar(true, `${id}: memoria completa: todas las parejas halladas`);
  await p.getByRole('link', { name: 'Volver al menú del tema' }).click();
  await p.context().setOffline(false);
  await p.waitForSelector('.telon__menu');
}

const porTema = async ([cartilla, tema]) => {
  const c = await nav.newContext({ serviceWorkers: 'block' });
  const p = await abrirMenu(c, cartilla, tema);
  await p.waitForSelector('a.tarjeta-t--juego', { timeout: 15000 });
  const ofrecidos = await p.locator('a.tarjeta-t--juego .tarjeta-t__titulo').allInnerTexts();
  comprobar(ofrecidos.length >= 2, `${cartilla}/${tema}: ofrece ${ofrecidos.join(', ')}`);
  const id = `${cartilla}/${tema} sin conexión`;
  if (ofrecidos.includes('Ruleta de retos')) await ruleta(p, id, 1366);
  if (ofrecidos.includes('Bingo del salón')) await bingo(p, id, 1366);
  if (ofrecidos.includes('Memoria gigante')) await memoria(p, id, 1366);
  await c.close();
};

// El docente en su celular: de «Clase» a Proyectar y a un juego, a 390 px.
const enCelular = async () => {
  const c = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  const sesion = sesionAdulto('docente', { vence: Date.parse('2099-01-01'), perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesion)]);
  await simularSupabase(c, async (u) => {
    if (u.pathname === '/rest/v1/rpc/mi_perfil') return { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } };
    return null;
  });
  const p = await c.newPage();
  p.on('pageerror', (e) => fallos.push(`error de página: ${e}`));
  await p.goto(url('/docente'));
  await p.locator('main a[href="/docente/clase"]').first().click(); // En celular, Hoy no trae barra abajo.
  await p.waitForSelector('h1:has-text("Clase")');
  await p.locator('main a[href="/proyectar"]').click();
  await p.waitForURL('**/proyectar');
  comprobar(true, 'celular: de Hoy a Proyectar en dos toques (Clase → Proyectar)');
  await p.goto(url('/proyectar?cartilla=ingles-3'));
  await p.goto(url('/proyectar/escuela'));
  await p.waitForSelector('a.tarjeta-t--juego');
  comprobar(!(await desborda(p)), 'celular: el menú del tema no desborda');
  await p.screenshot({ path: `${CAPTURAS}/jp-menu-390.png`, fullPage: true });
  const menorToque = await p.evaluate(() => Math.min(...[...document.querySelectorAll('.tarjeta-t, .telon__terminar')].map((b) => b.getBoundingClientRect().height)));
  comprobar(menorToque >= 48, `celular: toques de 48 px o más (${Math.round(menorToque)})`);
  await ruleta(p, 'celular 390', 390);
  await bingo(p, 'celular 390', 390);
  await memoria(p, 'celular 390', 390);
  const menorJuego = await (async () => {
    await tarjeta(p, 'Memoria gigante').first().click();
    await p.getByRole('button', { name: 'Empezar' }).click();
    return p.evaluate(() => Math.min(...[...document.querySelectorAll('.jp button, .jp a')].filter((b) => b.offsetParent).map((b) => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height))));
  })();
  comprobar(menorJuego >= 48, `celular: botones del juego de 48 px o más (${Math.round(menorJuego)})`);
  await c.close();
};
await Promise.all([...CASOS.map(porTema), enCelular()]);

if (process.env.COBERTURA) {
  const cat = await (await fetch(url('/cartillas/catalogo.json'))).json();
  const ids = (cat.cartillas ?? cat).map((x) => x.id);
  const c = await nav.newContext({ serviceWorkers: 'block' });
  const p = await c.newPage();
  let total = 0, con = 0;
  const porCartilla = {};
  for (const id of ids) {
    const idx = await (await fetch(url(`/cartillas/${id}/materiales/indice.json`))).json();
    await p.goto(url(`/proyectar?cartilla=${id}`));
    let n = 0;
    for (const t of idx.temas.filter((t) => t.archivo)) {
      await p.goto(url(`/proyectar/${t.id}`));
      await p.waitForSelector('.telon__menu');
      await p.waitForTimeout(500);
      const k = await p.locator('a.tarjeta-t--juego').count();
      total++; if (k) { con++; n++; }
    }
    porCartilla[id] = `${n}/${idx.temas.filter((t) => t.archivo).length}`;
  }
  console.log('COBERTURA temas con al menos un juego proyectable:', con, 'de', total, JSON.stringify(porCartilla));
  await c.close();
}

await nav.close();
servidor.kill();
if (fallos.length) { console.log(`\n${fallos.length} fallo(s).`); process.exit(1); }
console.log('Juegos proyectables: todo bien.');
