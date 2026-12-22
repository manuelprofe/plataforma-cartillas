// Repaso como tarea, de punta a punta y con Supabase simulado: el docente lo deja, el niño lo hace
// (con internet y sin él) y el docente ve cuántas acertó a la primera.
// Uso: `npm run build`, luego `node scripts/pruebas/tareas-repaso.mjs`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, BASE_JUGADO, LLAVE_ADULTO, sesionAdulto, simularSupabase, menorToque } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const cabe = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
const errores = [];
const servidor = await servir();
const navegador = await chromium.launch();
const ESPERA = 12000;

async function docente() {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe Prueba', colegio_id: 'c1' } }))]);
  const dejadas = [];
  let filas = [];
  await simularSupabase(c, (u, q) => {
    const r = u.pathname;
    if (r === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'K7M2P' }] };
    if (r === '/rest/v1/grupos' && q.method() === 'GET') return { json: [{ id: 'g1', nombre: '3B', grado: '3°', colegio_id: 'c1', cartilla_id: 'espanol-3' }] };
    if (r === '/rest/v1/estudiantes') return { json: u.search.includes('select=grupo_id') ? [{ grupo_id: 'g1' }, { grupo_id: 'g1' }] : [{ id: 'n1', apodo: 'Ana', avatar: 'coco' }, { id: 'n2', apodo: 'Luis', avatar: 'nube' }] };
    if (r === '/rest/v1/tareas_grupo') return { json: filas };
    if (r === '/rest/v1/tareas_resultados') return { json: [{ tarea_id: 'r1', estudiante_id: 'n1', aciertos: 7, total: 8, veces: 2 }] };
    if (r === '/rest/v1/rpc/asignar_tarea_juego') {
      const b = JSON.parse(q.postData());
      dejadas.push(b);
      filas = [{ id: 'r1', cartilla_id: null, mision_id: null, titulo: b.p_titulo, contenido: b.p_contenido, desde: '2026-12-01', hasta: b.p_hasta }];
      return { json: 'r1' };
    }
    return null;
  });
  const p = await c.newPage();
  p.setDefaultTimeout(ESPERA);
  p.on('pageerror', (e) => errores.push(String(e)));
  await p.goto(url('/docente/grupos/g1/tareas'));
  await p.locator('#dejar-tarea').waitFor();
  await p.locator('#tarea-tema option').nth(5).waitFor({ state: 'attached' });
  comprobar(await p.locator('#tarea-tema option').count() === 13, 'abre en la materia del grupo con sus 12 temas');
  await p.getByRole('button', { name: 'Dejar la tarea' }).click();
  comprobar(await p.getByText('Elija el tema que van a repasar en casa.').isVisible(), 'sin tema, lo pide');
  await p.getByRole('group', { name: 'Materia' }).getByRole('button', { name: 'Matemáticas' }).click();
  await p.locator('#tarea-tema option[value="fracciones"]').waitFor({ state: 'attached' });
  await p.selectOption('#tarea-tema', 'fracciones');
  await p.getByRole('button', { name: 'Para mañana' }).click();
  comprobar(await cabe(p) && (await menorToque(p, '#dejar-tarea .tarea-chip')) >= 48, 'el formulario cabe a 390 y sus botones miden 48 px o más');
  await p.locator('#dejar-tarea').screenshot({ path: `${CAPTURAS}/tarea-repaso-docente.png` });
  await p.getByRole('button', { name: 'Dejar la tarea' }).click();
  await p.locator('.tarea__fila').waitFor();
  const b = dejadas[0];
  comprobar(JSON.stringify(b.p_contenido) === '{"motor":"repaso","items":["matematicas-3/fracciones"]}' && b.p_hasta && b.p_titulo.length > 3, `se guarda solo el tema, sin datos de niños (${JSON.stringify(b)})`);
  comprobar(/1 de 2/.test(await p.locator('.tarea__cuenta').innerText()), 'cuenta 1 de 2');
  await p.locator('.tarea__fila').click();
  const detalle = await p.locator('.tarea__detalle').innerText();
  comprobar(/Ana \(7 de 8\)/.test(detalle) && /Todavía no: Luis/.test(detalle), 'dice cómo le fue a Ana y que falta Luis');
  await p.screenshot({ path: `${CAPTURAS}/tarea-repaso-resultado.png`, fullPage: true });
  await c.close();
}

const NINO = { id: '00000000-0000-0000-0000-00000000aaaa', apodo: 'Ana', avatar: 'tavi', grupo: '3B', cartilla: 'espanol-3', materias: ['espanol-3'], codigo: 'ABCDE', tareas: [] };
async function nino(sinRed) {
  const nombre = sinRed ? 'sin internet' : 'con internet';
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([clave, prog, n]) => {
    speechSynthesis.speak = (f) => setTimeout(() => f.onend?.(), 20);
    if (localStorage.sembrado) return;
    localStorage.setItem(`${clave}:${n.id}`, prog);
    localStorage.setItem('pc_perfiles_v1', JSON.stringify([n]));
    localStorage.setItem('pc_nino_activo_v1', n.id);
    localStorage.setItem('pc_aparato_v1', JSON.stringify({ access: 'anon-1', refresh: 'r', vence: Date.now() + 36e5 }));
    localStorage.sembrado = '1';
  }, [CLAVE, JSON.stringify({ ...BASE_JUGADO, heroe: 'tavi' }), NINO]);
  const guardados = [];
  await c.route(/\/(auth|rest)\/v1\//, (r) => {
    const q = r.request();
    const ruta = new URL(q.url()).pathname;
    const responder = (json) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(json) });
    if (ruta.startsWith('/auth/')) return responder({ access_token: 'anon-1', refresh_token: 'r', expires_in: 3600, user: { id: 'aparato' } });
    if (ruta.endsWith('/mis_tareas_juego')) return responder([{ id: 'r1', titulo: 'Fracciones', contenido: { motor: 'repaso', items: ['matematicas-3/fracciones'] }, desde: '2026-12-01', hasta: null, hecha: guardados.length > 0 }]);
    if (ruta.endsWith('/guardar_resultado_tarea')) { guardados.push(JSON.parse(q.postData())); return responder(null); }
    return responder([]);
  });
  const p = await c.newPage();
  p.setDefaultTimeout(ESPERA);
  p.on('pageerror', (e) => errores.push(String(e)));
  await p.goto(url('/familia'));
  await p.locator('.casa__tarea-dia').first().waitFor().catch(async (e) => { await p.screenshot({ path: `${CAPTURAS}/tarea-repaso-mal.png` }); throw e; });
  comprobar(/Fracciones/.test(await p.locator('.casa__tarea-dia').first().innerText()), `${nombre}: la casa del niño muestra el repaso como tarea`);
  await p.getByText('Hacer tarea').click();
  await p.waitForURL(/\/repasar\/matematicas-3\/fracciones\?tarea=r1/);
  const { ejercicios } = JSON.parse(readFileSync('public/cartillas/matematicas-3/repasos/fracciones.json', 'utf8'));
  await p.locator('.rep h2').waitFor();
  if (sinRed) { await p.waitForLoadState('networkidle'); await c.setOffline(true); }
  for (let n = 0; n < 20 && !(await p.locator('.rep--fin').count()); n++) {
    const texto = await p.locator('.rep').innerText();
    const ej = ejercicios.find((e) => texto.includes(e.pregunta));
    if (ej.opciones) {
      if (n === 0) await p.locator(`[data-op="${(ej.correcta + 1) % ej.opciones.length}"]`).click();
      await p.locator(`[data-op="${ej.correcta}"]`).click();
    } else if (ej.piezas) for (let k = 0; k < ej.piezas.length; k++) await p.locator(`[data-pieza="${k}"]`).click();
    else for (let k = 0; k < ej.parejas.length; k++) { await p.locator(`[data-a="${k}"]`).click(); await p.locator(`[data-b="${k}"]`).click(); }
    await p.locator('.rep__btn--si').click();
    await p.locator('.rep h2').waitFor();
  }
  await p.locator('.rep--fin').waitFor();
  await p.getByText('Tarea lista').waitFor();
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${CAPTURAS}/tarea-repaso-fin.png` });
  if (sinRed) {
    comprobar(guardados.length === 0 && await p.evaluate(() => Object.keys(localStorage).some((k) => localStorage[k].includes('"tareaId":"r1"'))), 'sin internet: el resultado queda guardado en el aparato');
    await c.setOffline(false);
  }
  await p.getByText('Tarea lista').click();
  await p.waitForURL(/\/familia/);
  await p.locator('.casa__tarjeta-sello--hecha').waitFor();
  await p.waitForTimeout(600);
  comprobar(guardados.length === 1 && guardados[0].p_aciertos === 7 && guardados[0].p_total === 8 && guardados[0].p_tarea === 'r1', `${nombre}: sube una sola vez 7 de 8 a la primera (${JSON.stringify(guardados)})`);
  comprobar(Object.keys(guardados[0] ?? {}).sort().join() === 'p_aciertos,p_estudiante,p_tarea,p_total', `${nombre}: no viaja ningún otro dato del niño`);
  comprobar(!/tarea-hecha|guardada/.test(p.url()), `${nombre}: vuelve a su casa a celebrar`);
  await p.screenshot({ path: `${CAPTURAS}/tarea-repaso-casa.png` });
  await c.close();
}

try {
  await Promise.all([docente(), nino(false), nino(true)]);
  comprobar(errores.length === 0, `sin errores en la página ${errores.join(' | ')}`);
} finally {
  await navegador.close();
  servidor.kill?.();
}
console.log(fallos.length ? `${fallos.length} FALLAS` : 'TODO BIEN');
process.exit(fallos.length ? 1 : 0);
