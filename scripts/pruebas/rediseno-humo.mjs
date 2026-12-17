// Prueba de humo del rediseño del panel docente: cada pantalla carga, tiene título, sin desborde
// horizontal y sin errores de página, a 390 y 1600 px (sin grupo).
import { chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';
const RUTAS = ['/docente', '/docente/grupos', '/docente/planear', '/docente/fichas', '/docente/mi-dia', '/docente/calendario', '/docente/juegos', '/docente/biblioteca', '/docente/informe', '/docente/ayuda', '/docente/cuenta'];
const fallos = [];
const servidor = await servir();
const nav = await chromium.launch();
try {
  for (const [ancho, alto] of [[390, 844], [1600, 1000]]) {
    const c = await nav.newContext({ viewport: { width: ancho, height: alto }, serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } }))]);
    await simularSupabase(c, async (u) => (u.pathname === '/rest/v1/rpc/mi_perfil' ? { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } } : undefined));
    const p = await c.newPage(); const errores = [];
    p.on('pageerror', (e) => errores.push(e.message));
    for (const r of RUTAS) {
      await p.goto(new URL(r, URL_APP).href); await p.waitForLoadState('networkidle'); await p.waitForTimeout(400);
      const d = await p.evaluate(() => ({ h1: document.querySelector('h1')?.innerText ?? '', desborde: document.documentElement.scrollWidth > window.innerWidth + 1 }));
      const ok = d.h1 && !d.desborde && !errores.length;
      console.log(ok ? 'bien ' : 'FALLA', `${ancho}px ${r} · ${d.h1}${d.desborde ? ' · DESBORDE' : ''}${errores.length ? ' · ' + errores[0] : ''}`);
      if (!ok) fallos.push(`${ancho}px ${r}`);
      errores.length = 0;
    }
    await c.close();
  }
} finally { await nav.close(); servidor.kill(); }
if (fallos.length) { console.log('Fallos:', fallos.join(', ')); process.exit(1); }
console.log('Todas las pantallas del panel pasaron la prueba de humo.');
