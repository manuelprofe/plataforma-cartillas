// Firma de El Cuaderno de Goma en las hojas que se imprimen (docs/fichas/firma-de-marca.md): sale en cada hoja
// y no agrega páginas. Imprime cada documento con la firma y sin ella, y compara. Guarda los PDF en CAPTURAS.
// Uso: `npm run build`, luego `node scripts/pruebas/firma-hojas.mjs`.
import { writeFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const paginas = (b) => (b.toString('latin1').match(/\/Type\s*\/Page(?![s\w])/g) ?? []).length;
// [nombre, ruta, 'margen' | 'pie']
const DOCUMENTOS = [
  ['pensum', '/docente/biblioteca/pensum', 'margen'],
  ['guia', '/docente/temas/cuerpo/cuerpo-guia', 'margen'],
  ['prueba', '/docente/temas/colores/colores-prueba', 'margen'],
  ['ficha', '/docente/temas/colores/colores-ficha-1', 'pie'],
];
const servidor = await servir();
const nav = await chromium.launch();
try {
  const c = await nav.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Ana', colegio_id: 'c1' } }))]);
  await simularSupabase(c, async (u) => (u.pathname === '/rest/v1/rpc/mi_perfil' ? { json: { rol: 'docente', nombre: 'Ana', colegio_id: 'c1', activo: true } } : undefined));
  await Promise.all(DOCUMENTOS.map(async ([nombre, ruta, modo]) => {
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    await p.goto(new URL(ruta, URL_APP).href);
    await p.waitForSelector(modo === 'margen' ? 'style[data-firma-hoja]' : 'img[data-firma-hoja="pie"]', { state: 'attached', timeout: 20000 });
    await p.waitForLoadState('networkidle');
    const imprimir = () => p.pdf({ format: 'Letter', preferCSSPageSize: true, printBackground: true });
    const con = await imprimir();
    writeFileSync(`${CAPTURAS}/firma-${nombre}.pdf`, con);
    if (modo === 'pie') {
      const [hojas, firmas] = await p.evaluate(() => [document.querySelectorAll('.mat-imp--media-carta .mat-hoja').length, document.querySelectorAll('.mat-imp--media-carta img[data-firma-hoja="pie"]').length]);
      comprobar(hojas > 0 && hojas === firmas, `${nombre}: una firma en cada mitad que se recorta (${firmas} de ${hojas})`);
    }
    await p.evaluate(() => document.querySelectorAll('[data-firma-hoja]').forEach((e) => e.remove()));
    const sin = await imprimir();
    comprobar(paginas(con) > 0 && paginas(con) === paginas(sin), `${nombre}: la firma no agrega hojas (${paginas(con)} con, ${paginas(sin)} sin)`);
    comprobar(con.length !== sin.length, `${nombre}: la firma sí sale en el papel`);
    comprobar(errores.length === 0, `${nombre}: sin errores ${errores.join(' | ')}`);
  }));
} finally {
  await nav.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
