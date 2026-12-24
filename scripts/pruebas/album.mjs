// Álbum de las pantallas de adultos, con datos simulados: una captura de cada una y la lista de lo que se sale,
// lo que se toca con menos de 44 px y la letra de menos de 12 px. No reemplaza las pruebas: ayuda a mirar.
// Uso: `npm run build`, luego `CAPTURAS=… node scripts/pruebas/album.mjs <ancho> [docente|coordinador]`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';
import { atender, datos, nuevaBase } from './datosRoles.mjs';

const ancho = Number(process.argv[2] ?? 390);
const soloRol = process.argv[3];
const ROLES = {
  docente: [atender(nuevaBase()), 'Profe Laura', ['', '/grupos', '/planear', '/planear/escuela', '/fichas', '/mi-dia', '/calendario', '/juegos', '/biblioteca', '/informe', '/ayuda', '/cuenta', '/mas']],
  coordinador: [datos(false), 'Rosa Rectora', ['', '/avance', '/docentes', '/planeaciones', '/ayuda', '/cuenta']],
};
const servidor = await servir();
const nav = await chromium.launch();
try {
  await Promise.all(Object.entries(ROLES).filter(([r]) => !soloRol || r === soloRol).map(async ([rol, [responde, nombre, rutas]]) => {
    const c = await nav.newContext({ viewport: { width: ancho, height: ancho < 700 ? 844 : 900 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto(rol, { perfil: { rol, nombre, colegio_id: 'c1' } }))]);
    await simularSupabase(c, responde);
    const p = await c.newPage();
    p.on('pageerror', (e) => console.log('ERROR', rol, String(e)));
    for (const r of rutas) {
      const base = rol === 'docente' ? '/docente' : '/colegio';
      await p.goto(new URL(base + r, URL_APP).href);
      await p.waitForSelector('h1', { timeout: 8000 }).catch(() => console.log('SIN H1', base + r));
      await p.waitForTimeout(900);
      const m = await p.evaluate(() => {
        const ve = (e) => e.offsetParent && getComputedStyle(e).visibility !== 'hidden';
        const nombre = (e) => (e.innerText || e.getAttribute('aria-label') || e.className || '').toString().trim().split('\n')[0].slice(0, 28);
        const chicos = [...document.querySelectorAll('button, a[href], select, input:not([type=hidden])')].filter((e) => ve(e) && !e.closest('p') && !['checkbox', 'radio', 'file'].includes(e.type) && (e.offsetHeight < 44 || e.offsetWidth < 44));
        const letra = [...document.querySelectorAll('main *, [class*=pantalla] *')].filter((e) => ve(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12);
        return { alto: document.documentElement.scrollHeight, sobra: document.documentElement.scrollWidth - innerWidth, chicos: [...new Set(chicos.map((e) => `${nombre(e)} ${e.offsetWidth}×${e.offsetHeight}`))].slice(0, 6), letra: [...new Set(letra.map(nombre))].slice(0, 5) };
      });
      console.log(`${rol}${r || '/inicio'} @${ancho}: alto ${m.alto}${m.sobra > 0 ? ` SOBRA ${m.sobra}` : ''}${m.chicos.length ? ` · toque chico: ${m.chicos.join(' | ')}` : ''}${m.letra.length ? ` · letra chica: ${m.letra.join(' | ')}` : ''}`);
      await p.screenshot({ path: `${CAPTURAS}/${ancho}-${rol}${(r || '/inicio').replaceAll('/', '-')}.png`, fullPage: true });
    }
  }));
} finally { await nav.close(); servidor.kill(); }
process.exit(0);
