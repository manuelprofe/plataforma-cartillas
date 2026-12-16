// Capturas de todas las pantallas del docente a 390 y 1600 px (revisión de diseño).
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';
const RUTAS = [['hoy', '/docente'], ['grupo', '/docente/grupos'], ['planear', '/docente/planear'], ['fichas', '/docente/fichas'], ['mi-dia', '/docente/mi-dia'], ['mi-mes', '/docente/calendario'], ['juegos', '/docente/juegos'], ['biblioteca', '/docente/biblioteca'], ['informe', '/docente/informe'], ['ayuda', '/docente/ayuda'], ['cuenta', '/docente/cuenta'], ['mas', '/docente/mas']];
const servidor = await servir();
const nav = await chromium.launch();
try {
  for (const [ancho, alto, sufijo] of [[390, 844, 'm'], [1600, 1000, 'pc']]) {
    const c = await nav.newContext({ viewport: { width: ancho, height: alto }, serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } }))]);
    await simularSupabase(c, async (u) => (u.pathname === '/rest/v1/rpc/mi_perfil' ? { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } } : undefined));
    const p = await c.newPage();
    for (const [n, r] of RUTAS) {
      if (sufijo === 'pc' && n === 'mas') continue;
      await p.goto(new URL(r, URL_APP).href); await p.waitForLoadState('networkidle'); await p.waitForTimeout(600);
      await p.screenshot({ path: `${CAPTURAS}/doc-${n}-${sufijo}.png` });
      console.log(n, sufijo, 'ok');
    }
    await c.close();
  }
} finally { await nav.close(); servidor.kill(); }
