// Banco de preguntas del mundo 3D: la primera vez sale el juego de siempre y al repetir salen preguntas nuevas de la unidad;
// el «Gran reto» se juega completo, y sin internet la misión repetida vuelve al juego de siempre.
// Uso: `npm run build`, luego `node scripts/pruebas/banco-3d.mjs`.
import { readFileSync, readdirSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const RUIDO = /Failed to load resource|ERR_|GPU stall|WebGL|GL Driver|swiftshader|THREE/i;
const ANA = '00000000-0000-0000-0000-00000000aaaa';
const catalogo = JSON.parse(readFileSync('public/mundo/juegos3d.json', 'utf8')).juegos.filter((j) => j.tipo === 'mision' && j.grado === 3);
const MISION = catalogo.find((j) => j.periodo === 1 && j.materia === 'Matemáticas' && j.tema.startsWith('U1 ') && !/taller/.test(j.id));
const servidor = await servir();
const nav = await chromium.launch();

/** `libre` entra como docente: ahí el cuaderno muestra la lista «Todos». */
async function abrir(ancho, alto, hechas = [], libre = false) {
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await simularSupabase(c);
  await c.addInitScript(([id, hechas]) => {
    if (sessionStorage.sembrado) return;
    sessionStorage.sembrado = '1';
    localStorage.setItem('pc_perfiles_v1', JSON.stringify([{ id, apodo: 'Ana', avatar: 'tavi', grupo: 'A', cartilla: 'espanol-3', materias: ['espanol-3'], codigo: 'ABCDE', tareas: [] }]));
    localStorage.setItem('pc_nino_activo_v1', id);
    localStorage.setItem('cuaderno_goma_v2_grade_tercero', JSON.stringify(hechas));
  }, [ANA, hechas]);
  const p = await c.newPage();
  p.setDefaultTimeout(40000);
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !RUIDO.test(m.text()) && errores.push(m.text()));
  await entrar(p, libre);
  return { p, errores };
}

async function entrar(p, libre) {
  await p.goto(new URL(libre ? '/mundo/?libre=1' : '/mundo/', URL_APP).href);
  if (libre) {
    await p.getByRole('button', { name: /Explorar libremente/ }).first().click();
    await p.getByRole('button', { name: /3\.°/ }).first().click();
  }
  await p.getByRole('button', { name: CUADERNO }).waitFor();
}
const CUADERNO = 'Abrir mi Cuaderno de hoy y lugares';
const ventana = (p) => p.getByRole('dialog', { name: /^Minijuego/ });
async function abrirMision(p, titulo) {
  await p.getByRole('button', { name: CUADERNO }).click();
  await p.getByRole('button', { name: /^Todos \(/ }).click();
  await p.getByRole('heading', { name: titulo, exact: true }).first().click();
  await ventana(p).waitFor();
}

// El banco viaja dentro del compilado: se lee de ahí para saber la respuesta de cada pregunta.
const respuestas = new Map();
for (const e of Object.values(JSON.parse(readFileSync('../wt-juego3d/src/data/banco/tercero.json', 'utf8'))).flat()) respuestas.set(e.id, e);

async function resolver(p) {
  const vistas = [];
  for (;;) {
    const id = await p.locator('[data-banco]').getAttribute('data-banco');
    const e = respuestas.get(id);
    vistas.push(id);
    if (e.tipo === 'ordenar') for (let j = 0; j < e.piezas.length; j++) await p.locator(`[data-pieza="${j}"]`).click();
    else if (e.tipo === 'unir') for (let j = 0; j < e.parejas.length; j++) for (const l of ['a', 'b']) await p.locator(`[data-lado="${l}"][data-par="${j}"]`).click();
    else await p.locator(`[data-op="${e.correcta}"]`).click();
    const fin = p.getByRole('button', { name: 'Terminar' });
    if (await fin.count()) { await fin.click(); break; }
    await p.getByRole('button', { name: 'Siguiente' }).click();
  }
  await ventana(p).getByRole('button', { name: /Ver cómo/ }).click();
  await ventana(p).waitFor({ state: 'detached' });
  return vistas;
}

async function repetir() {
  const nueva = await abrir(390, 844, [], true);
  await abrirMision(nueva.p, MISION.titulo);
  comprobar(!(await nueva.p.locator('[data-banco]').count()), 'la primera vez sale el juego de siempre');
  await nueva.p.context().close();
  const { p, errores } = await abrir(390, 844, [MISION.id.slice(7)], true);
  await abrirMision(p, MISION.titulo);
  await p.locator('[data-banco]').waitFor();
  await p.screenshot({ path: `${CAPTURAS}/banco-repetir-390.png` });
  const una = await resolver(p);
  await p.waitForTimeout(1500);
  await entrar(p, true);
  await abrirMision(p, MISION.titulo);
  await p.locator('[data-banco]').waitFor();
  const otra = await resolver(p);
  const iguales = otra.filter((x) => una.includes(x)).length;
  comprobar(una.length === 5 && otra.length === 5 && iguales <= 2, `al repetir salen preguntas nuevas (${iguales} de 5 repetidas en un banco de 8)`);
  comprobar(!errores.length, `repetir sin errores (${errores.join(' | ')})`);
}

async function granReto(ancho, alto) {
  const { p, errores } = await abrir(ancho, alto);
  await p.getByRole('button', { name: CUADERNO }).click();
  await p.getByRole('button', { name: /^Jugar el Gran reto/ }).scrollIntoViewIfNeeded();
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${CAPTURAS}/banco-hoy-${ancho}.png` });
  await p.getByRole('button', { name: /^Jugar el Gran reto/ }).click();
  await p.locator('[data-banco]').waitFor();
  await p.screenshot({ path: `${CAPTURAS}/banco-reto-${ancho}.png` });
  const n = (await resolver(p)).length;
  await p.context().close();
  comprobar(n === 8, `${ancho}: el Gran reto se juega completo (${n} preguntas)`);
  comprobar(!errores.length, `${ancho}: Gran reto sin errores (${errores.join(' | ')})`);
}

async function sinInternet() {
  const { p } = await abrir(390, 844, [MISION.id.slice(7)], true);
  const archivo = readdirSync('public/mundo/assets').find((f) => /^tercero-.*\.js$/.test(f) && readFileSync(`public/mundo/assets/${f}`, 'utf8').includes('miles/'));
  comprobar(Boolean(archivo), 'el banco va en un archivo aparte');
  await p.route(`**/${archivo}`, (r) => r.abort());
  await abrirMision(p, MISION.titulo);
  await ventana(p).getByRole('button', { name: /[Ee]scuchar/ }).first().waitFor();
  await p.waitForTimeout(500);
  comprobar(!(await p.locator('[data-banco]').count()) && !(await ventana(p).getByText('no hay internet').count()), 'sin internet, la misión repetida vuelve al juego de siempre');
  await p.getByRole('button', { name: 'Cerrar minijuego' }).click();
  await abrirMision(p, 'Gran reto de Matemáticas');
  await ventana(p).getByText('Ahora no hay internet').waitFor();
  await p.unroute(`**/${archivo}`);
  comprobar(true, 'sin internet, el Gran reto lo dice y ofrece probar otra vez');
}

const partes = { repetir, 'reto 390': () => granReto(390, 844), 'reto 1280': () => granReto(1280, 720), sinInternet };
// De a dos: cada mundo 3D ocupa mucho al computador, y con más a la vez los botones tardan en salir.
const cola = Object.entries(partes).filter(([n]) => !process.env.SOLO || n.includes(process.env.SOLO));
const turno = async () => {
  for (let t = cola.shift(); t; t = cola.shift()) await t[1]().catch((e) => comprobar(false, `${t[0]}: ${e.message.split('\n').slice(0, 3).join(' ')}`));
};
await Promise.all([turno(), turno()]);
await nav.close();
servidor.kill?.();
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nBanco 3D: todo bien');
process.exit(fallos.length ? 1 : 0);
