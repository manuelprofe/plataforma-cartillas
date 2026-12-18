// Puerta de materias y tareas del niño, a 390 × 844 (ficha docs/fichas/tareas-y-materias.md).
// Un niño con tres materias en su grupo entra y ve la puerta; la tarea de matemáticas lleva la
// mochila; elige matemáticas, ve el botón de su tarea en el camino, la abre, vuelve, cambia a
// español y regresa sin perder nada. Sin red de por medio: las tareas vienen sembradas.
// Uso: `npm run build`, luego `node scripts/pruebas/puerta-tareas.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, BASE_JUGADO, cerrarCharla, menorToque } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const NINO = {
  id: '00000000-0000-0000-0000-00000000aaaa', apodo: 'Ana', avatar: 'tavi', grupo: 'Transición A', cartilla: 'ingles-0',
  materias: ['ingles-0', 'matematicas-0', 'espanol-0'], codigo: 'ABCDE',
  tareas: [{ id: 't1', cartilla: 'matematicas-0', mision: 'cuadrito-dentro', hasta: null, hecha: false }],
};

const servidor = await servir();
const navegador = await chromium.launch();
try {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', offline: false });
  const progreso = { ...BASE_JUGADO, heroe: 'tavi' };
  await c.addInitScript(([clave, prog, nino]) => {
    if (sessionStorage.sembrado) return;
    localStorage.setItem(`${clave}:${nino.id}`, prog);
    localStorage.setItem('pc_perfiles_v1', JSON.stringify([nino]));
    sessionStorage.sembrado = '1';
  }, [CLAVE, JSON.stringify(progreso), NINO]);
  await c.addInitScript(() => { window.__dicho = []; speechSynthesis.speak = (f) => { window.__dicho.push(f.text); setTimeout(() => f.onend?.(), 30); }; });
  // Sin Supabase en la prueba: las tareas son las sembradas.
  await c.route(/supabase\.co/, (r) => r.abort());
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  await p.goto(URL_APP);
  await p.click('.cara >> text=Ana');
  // Entrar lleva a la casa del niño; "Jugar" abre la puerta de materias (tiene 3 en su grupo).
  await p.waitForSelector('.casa', { timeout: 15000 });
  await p.click('.casa__tarjeta--jugar');
  // Desde el 17 dic «Jugar» lleva al juego 3D (/mundo/); la puerta de materias sigue en /materias.
  await p.waitForURL(/\/mundo\//, { timeout: 15000 });
  await p.goto(new URL('/materias', p.url()).href);
  await p.waitForSelector('.nino--puerta .materia', { timeout: 15000 });
  await p.waitForTimeout(600);
  comprobar(await p.locator('.materia').count() === 3, 'la puerta muestra las 3 materias');
  const conTarea = await p.locator('.materia:has(.materia__tarea) .materia__nombre').allTextContents();
  comprobar(conTarea.join() === 'Matemáticas', `la mochila está en matemáticas (${conTarea})`);
  comprobar(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'puerta sin desborde a 390');
  comprobar((await menorToque(p, '.materia')) >= 48, 'tarjetas de 48 px o más');
  await p.screenshot({ path: `${CAPTURAS}/puerta.png` });

  await p.click('.materia >> text=Matemáticas');
  await p.waitForSelector('.camino', { timeout: 15000 });
  comprobar(await p.evaluate(() => window.__dicho.includes('Matemáticas')), 'al tocar dice el nombre de la materia');
  await cerrarCharla(p);
  comprobar(await p.locator('.boton-mapa--tarea').count() === 1, 'en el camino está el botón de la tarea');
  comprobar(await p.locator('.boton-mapa--materias').count() === 1, 'y el de cambiar de materia');
  await p.screenshot({ path: `${CAPTURAS}/puerta-camino-tarea.png` });
  await p.click('.boton-mapa--tarea');
  await p.waitForURL(/\/mision\/cuadrito-dentro/, { timeout: 10000 });
  comprobar(true, 'la tarea abre su juego');
  await p.goBack();
  await p.waitForSelector('.camino', { timeout: 10000 });

  await p.click('.boton-mapa--materias');
  await p.waitForSelector('.nino--puerta .materia', { timeout: 10000 });
  await p.waitForTimeout(400);
  await p.click('.materia >> text=Español');
  await p.waitForSelector('.biblioteca', { timeout: 15000 });
  comprobar(await p.locator('.boton-mapa--tarea').count() === 0, 'en español no hay tarea');
  comprobar(await p.locator('.boton-mapa--materias .boton-mapa__punto').count() === 1, 'el botón de materias avisa que hay tarea en otra');
  const guardado = await p.evaluate(() => JSON.parse(localStorage.getItem('pc_perfiles_v1'))[0].materia);
  comprobar(guardado === 'espanol-0', 'recuerda la materia elegida');
  await p.reload();
  await p.waitForSelector('.biblioteca', { timeout: 15000 });
  comprobar(true, 'al recargar sigue en español');
  comprobar(errores.length === 0, `sin errores en la página ${errores.join(' | ')}`);
  await c.close();
} finally {
  await navegador.close();
  servidor.kill();
}
if (fallos.length) { console.error(`\n${fallos.length} fallas`); process.exit(1); }
console.log('\nPuerta y tareas: todo bien');
