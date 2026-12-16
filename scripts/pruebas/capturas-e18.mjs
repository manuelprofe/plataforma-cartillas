// Capturas de revisión de E18: Biblioteca y Sala de juegos a 390 y 1900 px, con desborde.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';
const servidor = await servir();
const nav = await chromium.launch();
try {
  for (const ancho of [1900]) {
    const c = await nav.newContext({ viewport: { width: ancho, height: ancho > 1000 ? 1000 : 844 }, serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } }))]);
    await simularSupabase(c, async (u) => (u.pathname === '/rest/v1/rpc/mi_perfil' ? { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } } : undefined));
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    for (const r of ['','grupo']) {
      await p.goto(new URL('/docente/' + r, URL_APP).href); await p.waitForLoadState('networkidle'); await p.waitForTimeout(700);
      const d = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      await p.screenshot({ path: `${CAPTURAS}/e18-hoy${r}-${ancho}.png`, fullPage: false });
      console.log(r, ancho, 'desborda:', d);
    }
    console.log('errores de página:', errores.length, errores.slice(0, 2).join(' | '));
    await c.close();
  }
} finally { await nav.close(); servidor.kill(); }
console.log('capturas en', CAPTURAS);
