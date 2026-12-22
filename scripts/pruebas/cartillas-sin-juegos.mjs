// Cartillas de 1.° a 5.° sin juegos cortos (sin cartilla.json): el niño llega igual a su casa y el
// grupo del docente abre sin error, con los personajes de la cartilla predeterminada.
// Uso: `npm run build`, luego `PUERTO=4356 node scripts/pruebas/cartillas-sin-juegos.mjs`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const servidor = await servir();
const nav = await chromium.launch();
try {
  // 1. Un niño con tarjeta de cada materia y grado llega a su casa y a lo que aprende.
  {
    const ids = Object.keys(JSON.parse(readFileSync('public/cartillas/repasos.json', 'utf8')));
    const uno = async (id) => {
      const c = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
      await simularSupabase(c);
      const n = { id: '00000000-0000-0000-0000-00000000aaaa', apodo: 'Ana', avatar: 'tavi', grupo: 'A', cartilla: id, materias: [id], codigo: 'ABCDE', tareas: [] };
      await c.addInitScript((x) => { localStorage.setItem('pc_perfiles_v1', JSON.stringify([x])); localStorage.setItem('pc_nino_activo_v1', x.id); }, n);
      const p = await c.newPage();
      p.setDefaultTimeout(12000);
      const errores = [];
      p.on('pageerror', (e) => errores.push(String(e)));
      let mal = '';
      try {
        await p.goto(new URL('/familia', URL_APP).href);
        await p.locator('.casa__tarjeta--tareas').waitFor();
        await p.goto(new URL('/familia?aprendo=1', URL_APP).href);
        await p.locator('.aprendo__repasar').first().waitFor();
        const rotas = await p.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src));
        if (rotas.length) mal = `imágenes rotas ${rotas.join(' ')}`;
      } catch (e) { mal = e.message.split('\n')[0]; await p.screenshot({ path: `${CAPTURAS}/sin-casa-${id}.png` }); }
      comprobar(!mal && !errores.length, `${id}: el niño llega a su casa y a lo que aprende ${mal} ${errores.join('|')}`);
      if (id === 'matematicas-2') {
        await p.goto(new URL('/canciones', URL_APP).href);
        await p.locator('.sin-cortos').waitFor();
        const jugar = p.locator('.sin-cortos__jugar');
        comprobar((await jugar.getAttribute('href')) === '/mundo/' && (await jugar.boundingBox()).height >= 56, 'las pantallas de los juegos viejos mandan al mundo 3D');
        await p.screenshot({ path: `${CAPTURAS}/sin-cortos.png` });
        await p.locator('.sin-cortos__casa').click();
        await p.locator('.casa__tarjeta--tareas').waitFor();
        comprobar(true, 'y dejan volver a la casa');
      }
      await c.close();
    };
    await Promise.all([0, 1, 2, 3].map(async () => { for (let id; (id = ids.shift()); ) await uno(id); }));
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
