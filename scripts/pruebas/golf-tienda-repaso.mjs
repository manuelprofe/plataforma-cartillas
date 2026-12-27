// Golf, repaso por tema y Tienda de Goma dentro del mundo 3D.
// Uso: `npm run build`, luego `node scripts/pruebas/golf-tienda-repaso.mjs` (con SOLO=golf|repaso|tienda se corre una parte).
import { AsyncLocalStorage } from 'node:async_hooks';
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const RUIDO = /Failed to load resource|ERR_|GPU stall|WebGL|GL Driver|swiftshader|THREE/i;
const CUADERNO = 'Abrir mi Cuaderno de hoy y lugares';
const GRADOS = ['Transición', '1.°', '2.°', '3.°', '4.°', '5.°'];
const servidor = await servir();
// Con la tarjeta gráfica del computador: sin ella, el campo de golf entero tumba el navegador de pruebas.
const nav = await chromium.launch({ channel: 'chromium', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio'] });
const abiertos = new AsyncLocalStorage(); // lo que abre cada parte se cierra aunque falle: un mundo 3D olvidado ahoga a los demás

async function abrir(ancho, alto, grado, guardado = {}) {
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  abiertos.getStore()?.push(c);
  await simularSupabase(c);
  await c.addInitScript((g) => {
    if (sessionStorage.sembrado) return;
    sessionStorage.sembrado = '1';
    for (const [k, v] of Object.entries(g)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
  }, guardado);
  const p = await c.newPage();
  p.setDefaultTimeout(40000);
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !RUIDO.test(m.text()) && errores.push(m.text()));
  await entrar(p, grado);
  return { p, errores };
}
async function entrar(p, grado) {
  await p.goto(new URL(grado === null ? '/mundo/' : '/mundo/?libre=1', URL_APP).href);
  if (grado === null) return p.getByRole('button', { name: CUADERNO }).waitFor();
  await p.getByRole('button', { name: /Explorar libremente/ }).first().click();
  await p.getByRole('button', { name: new RegExp(GRADOS[grado].replace('.', '\\.')) }).first().click();
  await p.getByRole('button', { name: CUADERNO }).waitFor();
}
const foto = (p, n) => p.screenshot({ path: `${CAPTURAS}/gtr-${n}.png` });
const monedas = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('cuaderno_goma_garaje_kart_v1') ?? '{}').monedas ?? 0);
const sinDesborde = async (p, t) =>
  comprobar(await p.evaluate(() => [...document.querySelectorAll('[role=dialog], [role=dialog] *')].every((e) => e.scrollWidth <= e.clientWidth + 1 || getComputedStyle(e).overflowX !== 'visible' || !e.clientWidth || getComputedStyle(e).display === 'inline')), t);

const catalogo = JSON.parse(readFileSync('public/mundo/juegos3d.json', 'utf8')).juegos;
const golfDe = (grado) => catalogo.find((j) => j.id.startsWith('mision:golf') && j.grado === grado);

async function irAGolf(p, grado) {
  await p.getByRole('button', { name: CUADERNO }).click();
  await p.getByRole('button', { name: /^Todos \(/ }).click();
  await p.getByRole('heading', { name: golfDe(grado).titulo, exact: true }).first().click();
  await p.getByRole('button', { name: /A jugar/ }).click();
  await p.locator('[data-pregunta]').waitFor();
  await p.locator('[data-ver-campo]').waitFor({ timeout: 60000 }); // solo sale cuando ya es el turno del niño
  await p.waitForTimeout(800);
}

/** Cada grado abre su golf y recibe un golpe con el dedo. La partida entera la juega auditoria-herramientas/jugar_golf.mjs. */
const golfGrado = (grado, ancho, alto) => async () => {
  const { p, errores } = await abrir(ancho, alto, grado);
  await irAGolf(p, grado);
  const t = `golf ${GRADOS[grado]} a ${ancho}`;
  await foto(p, `golf-${grado}-${ancho}`);
  const fichas = await p.locator('[data-ficha]').evaluateAll((l) => l.map((e) => [e.getAttribute('aria-label'), e.getBoundingClientRect()]).map(([v, r]) => ({ v, dentro: r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.height >= 44 })));
  comprobar(fichas.length >= 2 && new Set(fichas.map((f) => f.v)).size === fichas.length, `${t}: respuestas distintas (${fichas.map((f) => f.v).join(' / ')})`);
  comprobar(fichas.every((f) => f.dentro), `${t}: las respuestas caben y se pueden tocar`);
  await p.mouse.move(ancho / 2, alto * 0.62);
  await p.mouse.down();
  await p.mouse.move(ancho / 2, alto * 0.62 + Math.min(ancho, alto) * 0.16, { steps: 8 });
  const barra = p.getByRole('progressbar', { name: 'Fuerza del golpe' });
  await barra.waitFor({ timeout: 8000 }).catch(() => {});
  comprobar(Number(await barra.getAttribute('aria-valuenow', { timeout: 2000 }).catch(() => 0)) > 0, `${t}: al halar se ve la fuerza`);
  await p.mouse.up();
  await p.locator('[data-ver-campo]').waitFor({ state: 'hidden', timeout: 15000 }).then(() => comprobar(true, `${t}: al soltar, la pelota sale`), () => comprobar(false, `${t}: al soltar, la pelota sale`));
  comprobar(!errores.length, `${t}: sin errores (${errores.join(' | ')})`);
  await p.context().close();
};

/** Entra como niño: sin herramientas de docente y solo con los temas de su periodo. */
async function repasoNino() {
  const id = '00000000-0000-0000-0000-00000000aaaa';
  const { p, errores } = await abrir(390, 844, null, {
    pc_perfiles_v1: [{ id, apodo: 'Ana', avatar: 'tavi', grupo: 'A', cartilla: 'espanol-3', materias: ['espanol-3'], codigo: 'ABCDE', tareas: [] }],
    pc_nino_activo_v1: id,
  });
  await p.getByRole('button', { name: CUADERNO }).click();
  await p.getByRole('button', { name: 'Repasar', exact: true }).click();
  await p.waitForTimeout(4500);
  await foto(p, 'repaso-nino');
  const n = await p.getByRole('button', { name: /^Repasar ./ }).count();
  comprobar(n === 2, `repaso del niño: solo los temas del primer periodo (${n})`);
  comprobar(!errores.length, `repaso del niño sin errores (${errores.join(' | ')})`);
  await p.context().close();
}

async function repaso() {
  const banco = new Map();
  for (const e of Object.values(JSON.parse(readFileSync('../wt-consola/src/data/banco/tercero.json', 'utf8'))).flat()) banco.set(e.id, e);
  const { p, errores } = await abrir(390, 844, 3);
  await p.getByRole('button', { name: CUADERNO }).click();
  await foto(p, 'repaso-hoy');
  await p.getByRole('button', { name: 'Repasar', exact: true }).click();
  await p.waitForTimeout(400);
  await foto(p, 'repaso-lista');
  await sinDesborde(p, 'repaso: nada se sale a 390');
  for (const m of ['Español', 'Inglés', 'Artística', 'Matemáticas']) {
    await p.getByRole('button', { name: m, exact: true }).click();
    const n = await p.getByRole('button', { name: /^Repasar ./ }).count();
    comprobar(n >= 4, `repaso: ${m} trae sus temas (${n})`);
  }
  const antes = await monedas(p);
  await p.getByRole('button', { name: /^Repasar ./ }).first().click();
  await p.locator('[data-juego="tarjetas"]').waitFor();
  const juegos = await p.locator('[data-juego]').evaluateAll((l) => l.map((e) => e.dataset.juego));
  comprobar(juegos.length >= 6 && juegos.includes('bolos_bajada'), `repaso: se escoge el juego (${juegos.join(', ')})`);
  await foto(p, 'repaso-escoger');
  await p.locator('[data-juego="tarjetas"]').click();
  for (let n = 1; ; n++) {
    const id = await p.locator('[data-banco]').getAttribute('data-banco');
    const e = banco.get(id);
    if (e.tipo === 'ordenar') for (let j = 0; j < e.piezas.length; j++) await p.locator(`[data-pieza="${j}"]`).click();
    else if (e.tipo === 'unir') for (let j = 0; j < e.parejas.length; j++) for (const l of ['a', 'b']) await p.locator(`[data-lado="${l}"][data-par="${j}"]`).click();
    else await p.locator(`[data-op="${e.correcta}"]`).click();
    const fin = p.getByRole('button', { name: 'Terminar' });
    if (await fin.count()) { await fin.click(); comprobar(n === 8, `repaso: ${n} preguntas del tema`); break; }
    await p.getByRole('button', { name: 'Siguiente' }).click();
  }
  await p.getByRole('button', { name: 'Escoger otro tema' }).waitFor();
  await foto(p, 'repaso-fin');
  comprobar((await monedas(p)) - antes === 24, `repaso: da monedas (${(await monedas(p)) - antes})`);
  await p.getByRole('button', { name: 'Escoger otro tema' }).click();
  await p.getByRole('button', { name: /^Repasar ./ }).first().waitFor();
  comprobar(await p.evaluate(() => !/repaso-/.test(localStorage.getItem('cuaderno_goma_v2_grade_tercero') ?? '')), 'repaso: vuelve a la lista y no cuenta como misión');
  comprobar(!errores.length, `repaso sin errores (${errores.join(' | ')})`);
  await p.context().close();
}

const tienda = (ancho, alto) => async () => {
  const { p, errores } = await abrir(ancho, alto, 2, { cuaderno_goma_garaje_kart_v1: { monedas: 65 } });
  const armario = () => p.getByRole('button', { name: 'Abrir el armario de tu pelota' }).click();
  await armario();
  await foto(p, `armario-${ancho}`);
  await p.getByRole('button', { name: 'Tienda', exact: true }).click();
  await p.getByRole('button', { name: /^Guacamaya/ }).click();
  await p.waitForTimeout(300);
  await foto(p, `tienda-${ancho}`);
  await sinDesborde(p, `tienda: nada se sale a ${ancho}`);
  await p.getByRole('button', { name: 'Comprar por 60' }).click();
  await p.getByText('Puesto').waitFor();
  comprobar((await monedas(p)) === 5, `tienda ${ancho}: descuenta el precio (${await monedas(p)})`);
  await p.getByRole('button', { name: /^Confeti/ }).click();
  await p.getByRole('button', { name: 'Te faltan 85' }).click();
  comprobar((await monedas(p)) === 5 && await p.evaluate(() => localStorage.getItem('cuaderno_goma_tienda_v1')) === '["guacamaya"]', `tienda ${ancho}: sin monedas no se compra`);
  await p.getByRole('button', { name: 'Cerrar armario' }).click();
  await p.waitForTimeout(900);
  await foto(p, `pelota-${ancho}`);
  await entrar(p, 2);
  await armario();
  comprobar(await p.getByRole('button', { name: 'Guacamaya', exact: true }).getAttribute('aria-pressed') === 'true', `tienda ${ancho}: al volver sigue puesto y está en el armario`);
  comprobar(!errores.length, `tienda ${ancho} sin errores (${errores.join(' | ')})`);
  await p.context().close();
};

const partes = {
  'golf-1': golfGrado(1, 390, 844), 'golf-2': golfGrado(2, 390, 844), 'golf-3': golfGrado(3, 390, 844), 'golf-4': golfGrado(4, 1280, 720), 'golf-5': golfGrado(5, 390, 844),
  repaso, 'repaso-nino': repasoNino, 'tienda-390': tienda(390, 844), 'tienda-1280': tienda(1280, 720),
};
// De a dos: cada mundo 3D ocupa mucho al computador.
const cola = Object.entries(partes).filter(([n]) => !process.env.SOLO || n.startsWith(process.env.SOLO));
const turno = async () => {
  for (let t = cola.shift(); t; t = cola.shift()) {
    const mios = [];
    await abiertos.run(mios, t[1]).catch((e) => comprobar(false, `${t[0]}: ${e.message.split('\n').slice(0, 3).join(' ')}`));
    for (const c of mios) await c.close().catch(() => {});
  }
};
await Promise.all([turno(), turno()]);
await nav.close();
servidor.kill?.();
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nGolf, repaso y tienda: todo bien');
process.exit(fallos.length ? 1 : 0);
