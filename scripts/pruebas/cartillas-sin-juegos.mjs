// Cartillas de 1.° a 5.° sin juegos cortos (sin cartilla.json): el niño ve que su juego está en el mundo 3D y el
// grupo del docente abre sin error, con los personajes de la cartilla predeterminada.
// Uso: `npm run build`, luego `PUERTO=4356 node scripts/pruebas/cartillas-sin-juegos.mjs`.
import { chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const servidor = await servir();
const nav = await chromium.launch();
try {
  // 1. Niño de una cartilla sin juegos cortos (vista previa abierta por ?cartilla=).
  {
    const c = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    await simularSupabase(c);
    const p = await c.newPage();
    await p.goto(new URL('/?cartilla=matematicas-3', URL_APP).href);
    await p.waitForSelector('.sin-cortos');
    const texto = await p.locator('.sin-cortos').innerText();
    comprobar(/mundo 3D/.test(texto) && !/No se pudo/.test(texto), 'el niño de 3.° ve que su juego está en el mundo 3D, sin error');
    comprobar((await p.locator('.sin-cortos__jugar').getAttribute('href')) === '/mundo/', 'el botón Jugar lleva a /mundo/');
    const h = await p.locator('.sin-cortos__jugar').boundingBox();
    comprobar(h.height >= 56, `botón grande (${Math.round(h.height)} px)`);
    await c.close();
  }
  // 2. Grupo de 3.° de matemáticas en el panel docente.
  {
    const c = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } }))]);
    await simularSupabase(c, (u, q) => {
      if (u.pathname === '/rest/v1/rpc/mi_perfil') return { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } };
      if (u.pathname === '/rest/v1/grupos' && q.method() === 'GET') return { json: [{ id: 'g1', nombre: '3B', grado: '3°', colegio_id: 'c1', cartilla_id: 'matematicas-3' }] };
      if (u.pathname === '/rest/v1/cartillas') return { json: [{ id: 'matematicas-3', titulo: 'Matemáticas 3.°', materia: 'Matemáticas', grado: '3' }] };
      if (u.pathname.startsWith('/rest/v1/')) return { json: [] };
      return null;
    });
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    const pedidos = [];
    p.on('response', (r) => { if (/cartilla\.json/.test(r.url())) pedidos.push(`${r.status()} ${r.url().split('/cartillas/')[1]}`); });
    await p.goto(new URL('/docente/grupos', URL_APP).href);
    await p.getByRole('button', { name: /Abrir/ }).first().click().catch(() => {});
    await p.waitForTimeout(2500);
    const cuerpo = await p.locator('body').innerText();
    comprobar(!/sin conexión|No se pudo|Algo salió mal/i.test(cuerpo), 'la pantalla Grupo con un grupo de matemáticas 3.° carga sin error (no llega a pedir el paquete: ese cambio solo lo cubre tsc)');
    comprobar(errores.length === 0, `sin errores de página (${errores.join('|')})`);
    console.log('  cartilla.json pedidos:', pedidos.join(', '));
    await c.close();
  }
} finally { await nav.close(); servidor.kill?.(); }
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nTodo bien: las cartillas sin juegos cortos no rompen al niño ni al docente.');
process.exit(fallos.length ? 1 : 0);
