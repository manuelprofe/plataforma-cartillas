// Tareas del lado del docente (ficha docs/fichas/tareas-y-materias.md), a 390 × 844 y con Supabase
// simulado. Comprueba: el panel "Tareas para casa" del grupo con "1 de 3 ya la jugaron", quién sí y
// quién no, dejar una tarea con fecha, quitarla, el botón "Dejar de tarea" de la Sala de juegos y que
// sin la migración 016 el panel solo avisa.
// Uso: `npm run build`, luego `node scripts/pruebas/tareas-docente.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const foto = (p, n) => p.screenshot({ path: `${CAPTURAS}/tareas-docente-${n}.png`, fullPage: true });

const GRUPO = { id: 'g1', nombre: 'Transición A', grado: 'Preescolar', colegio_id: 'c1', cartilla_id: 'matematicas-0' };
const NINOS = [
  { id: 'n1', apodo: 'Ana', avatar: 'coco', autorizacion: '2026-11-01' },
  { id: 'n2', apodo: 'Luis', avatar: 'nube', autorizacion: '2026-11-01' },
  { id: 'n3', apodo: 'Sara', avatar: 'rulo', autorizacion: '2026-11-01' },
];

async function docente(navegador, { sinMigracion = false } = {}) {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe Prueba', colegio_id: 'c1' } }))]);
  const estado = { tareas: [{ id: 't1', cartilla_id: 'matematicas-0', mision_id: 'cuadrito-dentro', desde: '2026-11-20', hasta: '2099-12-05' }], asignadas: [], quitadas: [] };
  const pedidos = await simularSupabase(c, (u, q) => {
    const p = u.pathname;
    if (p === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'K7M2P' }] };
    if (p === '/rest/v1/grupos' && q.method() === 'GET') return { json: [GRUPO] };
    if (p === '/rest/v1/estudiantes') return { json: u.search.includes('select=grupo_id') ? NINOS.map(() => ({ grupo_id: 'g1' })) : NINOS };
    if (p === '/rest/v1/tareas_grupo') return sinMigracion ? { status: 404, json: { code: 'PGRST205', message: "Could not find the table 'public.tareas_grupo'" } } : { json: estado.tareas };
    if (p === '/rest/v1/progreso_misiones') return { json: [{ estudiante_id: 'n1', cartilla_id: 'matematicas-0', mision_id: 'cuadrito-dentro', actualizado: '2026-11-22' }, { estudiante_id: 'n2', cartilla_id: 'matematicas-0', mision_id: 'cuadrito-dentro', actualizado: '2026-11-10' }] };
    if (p === '/rest/v1/rpc/asignar_tarea') {
      const b = JSON.parse(q.postData());
      estado.asignadas.push(b);
      estado.tareas = [{ id: 't2', cartilla_id: b.p_cartilla, mision_id: b.p_mision, desde: '2026-11-28', hasta: b.p_hasta }, ...estado.tareas];
      return { json: 't2' };
    }
    if (p === '/rest/v1/rpc/quitar_tarea') {
      const b = JSON.parse(q.postData());
      estado.quitadas.push(b.p_tarea);
      estado.tareas = estado.tareas.filter((t) => t.id !== b.p_tarea);
      return { status: 204 };
    }
    return null;
  });
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(m.text()) && errores.push(m.text()));
  return { c, p, errores, estado, pedidos };
}

const servidor = await servir();
const navegador = await chromium.launch();
try {
  const { c, p, errores, estado } = await docente(navegador);

  // 1. El panel del grupo enlaza a Tareas, que muestra el avance (Luis jugó antes de la tarea: no cuenta).
  await p.goto(url('/docente/grupos/g1'));
  await p.waitForSelector('main a[href="/docente/grupos/g1/tareas"]');
  await p.click('main a[href="/docente/grupos/g1/tareas"]');
  await p.waitForSelector('.tarea__fila');
  const fila = await p.locator('.tarea__fila').first().innerText();
  comprobar(fila.includes('Dentro y fuera') && fila.includes('Matemáticas') && /1 de 3/.test(fila), `la tarea dice juego, materia y 1 de 3 (${fila.replace(/\s+/g, ' ')})`);
  const altoFila = await p.locator('.tarea__fila').first().evaluate((e) => e.getBoundingClientRect().height);
  comprobar(altoFila >= 48, `la tarea se toca con 48 px o más (${Math.round(altoFila)})`);
  await p.click('.tarea__fila');
  const detalle = await p.locator('.tarea__detalle').innerText();
  comprobar(/Ya la jugaron:\s*Ana/.test(detalle) && /Todavía no:\s*Luis, Sara/.test(detalle), `quién sí y quién no (${detalle.replace(/\s+/g, ' ')})`);
  const ancho = await p.evaluate(() => document.documentElement.scrollWidth);
  comprobar(ancho <= 390, `sin desplazamiento lateral a 390 px (${ancho})`);
  await p.locator('.tarea__detalle').scrollIntoViewIfNeeded();
  await foto(p, '01-grupo-390');

  // 2. Dejar una tarea con fecha.
  await p.getByRole('button', { name: 'Juego de la cartilla' }).click(); // abre en «Repaso de un tema» (tareas-repaso.mjs)
  const opciones = await p.locator('#tarea-juego option').allTextContents();
  comprobar(opciones.length > 5 && opciones.some((o) => o.includes('Matemáticas ·')) && opciones.some((o) => o.includes('Español ·')), `ofrece los juegos de las materias del grado (${opciones.length} opciones)`);
  await p.click('button:has-text("Dejar la tarea")');
  comprobar((await p.locator('#tarea-juego-error').innerText()).includes('Elija el juego'), 'sin juego elegido pide elegirlo');
  await p.selectOption('#tarea-juego', 'matematicas-0/cuadrito-colores');
  await p.fill('#tarea-hasta', '2099-12-10');
  await p.click('button:has-text("Dejar la tarea")');
  await p.waitForSelector('text=quedó de tarea');
  const b = estado.asignadas[0];
  comprobar(b && b.p_grupo === 'g1' && b.p_cartilla === 'matematicas-0' && b.p_mision === 'cuadrito-colores' && b.p_hasta === '2099-12-10', `manda grupo, juego y fecha (${JSON.stringify(b)})`);
  await p.waitForFunction(() => document.querySelectorAll('.tarea__fila').length === 2);
  comprobar((await p.locator('.tarea__fila').first().innerText()).includes('El camino de colores'), 'la nueva tarea aparece arriba');

  // 3. Quitarla.
  await p.locator('.tarea__fila').first().click();
  await p.click('.tarea__detalle button:has-text("Quitar la tarea")');
  await p.click('button:has-text("Sí, quitar")');
  await p.waitForFunction(() => document.querySelectorAll('.tarea__fila').length === 1);
  comprobar(estado.quitadas[0] === 't2', 'quitar manda la tarea correcta');

  // 4. Desde la Sala de juegos: "Dejar de tarea" lleva al grupo con el juego elegido.
  await p.goto(url('/docente/juegos?materia=Español&grado=0'));
  // La Sala se rediseñó: tarjetas, hoja de detalle y elección de grupo.
  await p.waitForSelector('.sala-tarjeta');
  await p.locator('.sala-tarjeta__zona-toque').first().click();
  await p.locator('[role="dialog"] button:has-text("Dejar de tarea")').first().click();
  const eligeGrupo = p.locator('.sala-hoja__grupos button').first();
  if (await eligeGrupo.count()) await eligeGrupo.click();
  await p.waitForURL(/\/docente\/grupos\/g1\/tareas\?tarea=/);
  await p.waitForSelector('#tarea-juego');
  const elegido = await p.locator('#tarea-juego').inputValue();
  comprobar(elegido.startsWith('espanol-0/'), `el juego llega ya elegido (${elegido})`);
  await foto(p, '02-desde-sala-390');
  comprobar(!errores.length, `sin errores en la consola${errores.length ? ': ' + errores.join(' | ') : ''}`);
  await c.close();

  // 5. Sin la migración 016: el grupo sigue bien y la vista de Tareas solo avisa.
  const sin = await docente(navegador, { sinMigracion: true });
  await sin.p.goto(url('/docente/grupos/g1'));
  await sin.p.waitForSelector('.codigo-grande');
  const grupoOk = (await sin.p.locator('.codigo-grande').count()) === 1;
  await sin.p.click('main a[href="/docente/grupos/g1/tareas"]');
  await sin.p.waitForSelector('text=Las tareas se activan');
  comprobar((await sin.p.locator('#tarea-juego').count()) === 0 && grupoOk, 'sin la migración: aviso de una línea y el grupo funciona');
  comprobar(!sin.errores.length, `sin errores sin la migración${sin.errores.length ? ': ' + sin.errores.join(' | ') : ''}`);
  await sin.c.close();
} finally {
  await navegador.close();
  servidor.kill();
}
if (fallos.length) {
  console.log(`\n${fallos.length} fallas`);
  process.exit(1);
}
console.log('\nTareas del docente: todo bien');
