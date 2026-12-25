// Materiales del docente generados (herramientas/materiales_unidad.py) para todas las cartillas que
// los traen, menos inglés 3 (tiene su propia prueba): datos completos, imágenes existentes y, a 390 px,
// Planear, el plan, cada material y Proyectar sin "Aquí irá" ni errores de consola.
// Uso: `npm run build`, luego `node scripts/pruebas/materiales-grados.mjs [cartilla ...]`.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const RANURAS = ['guia', 'planeador-1', 'planeador-2', 'laminas', 'ficha-1', 'ficha-2', 'decir', 'prueba', 'caritas', 'casa'];

// Un dibujo de Gemini basta con su nombre: se muestra a color en pantalla y en línea en papel, sin SVG en la cartilla.
const [COLOR, LINEA] = ['src/dibujosColor.json', 'src/materiales/dibujosPropios.json'].map((r) => JSON.parse(readFileSync(r, 'utf8')));
const DIBUJADO = (i) => { const n = i.replace(/^iconos\/|\.svg$/g, ''); return !!(COLOR[n] && LINEA[n]); };
const todas = readdirSync('public/cartillas').filter((c) => c !== 'ingles-3' && existsSync(`public/cartillas/${c}/materiales/indice.json`));
const elegidas = process.argv.slice(2).length ? process.argv.slice(2) : todas;

// ---------------------------------------------------------------- 1. Datos
for (const c of elegidas) {
  const PAQ = `public/cartillas/${c}/`;
  const indice = JSON.parse(readFileSync(PAQ + 'materiales/indice.json', 'utf8'));
  const pensum = JSON.parse(readFileSync(PAQ + 'pensum.json', 'utf8'));
  const unidadesConTema = new Set(indice.temas.map((t) => JSON.parse(readFileSync(PAQ + t.archivo, 'utf8')).referentes?.unidad).filter(Boolean));
  comprobar(indice.temas.length > 0 && indice.temas.every((t) => t.estado === 'listo'), `${c}: ${indice.temas.length} temas, todos listos`);
  let malos = [];
  for (const t of indice.temas) {
    const d = JSON.parse(readFileSync(PAQ + t.archivo, 'utf8'));
    const ids = d.materiales.map((m) => m.id.replace(`${t.id}-`, ''));
    if (!RANURAS.every((r) => ids.includes(r))) malos.push(`${t.id}: faltan ranuras`);
    for (const i of new Set(JSON.stringify(d).match(/(?:iconos|personajes)\/[\w.\-]+\.(?:svg|webp)/g) ?? [])) if (!DIBUJADO(i) && !existsSync(PAQ + i)) malos.push(`${t.id}: falta ${i}`);
    if (/Aquí irá/.test(JSON.stringify(d))) malos.push(`${t.id}: dice "Aquí irá"`);
  }
  comprobar(!malos.length, `${c}: cada tema trae sus 10 materiales y sus imágenes ${malos.slice(0, 4).join('; ')}`);
  void unidadesConTema;
  void pensum;
}

// ---------------------------------------------------------------- 2. Navegador a 390 px
const servidor = await servir();
const navegador = await chromium.launch();
try {
  for (const c of elegidas) {
    const indice = JSON.parse(readFileSync(`public/cartillas/${c}/materiales/indice.json`, 'utf8'));
    const ctx = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
    await ctx.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Prueba docente', colegio_id: 'c1' } }))]);
    await simularSupabase(ctx, (u, q) => {
      if (u.pathname === '/rest/v1/grupos' && q.method() === 'GET') return { json: [{ id: 'g1', nombre: 'A', grado: c.split('-')[1], colegio_id: 'c1', cartilla_id: c }] };
      if (u.pathname === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'K7M2P' }] };
      if (u.pathname === '/rest/v1/cartillas') return { json: [{ id: c, titulo: 'El Cuaderno de Goma', materia: c.split('-')[0], grado: c.split('-')[1] }] };
      if (u.pathname === '/rest/v1/estudiantes') return { json: [] };
      return null;
    });
    const p = await ctx.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(m.text()) && errores.push(m.text()));
    await p.goto(url('/docente/planear'));
    // Planear se rediseñó (lista unidades del Pensum): basta con que abra.
    await p.waitForSelector('h1:has-text("Planear")', { timeout: 15000 });
    await p.screenshot({ path: `${CAPTURAS}/grados-${c}-planear.png`, fullPage: true });
    const huecos = [];
    const ancho = [];
    // Un tema por periodo: el primero de cada territorio.
    const porPeriodo = [...new Map(indice.temas.map((t) => [t.territorio, t])).values()];
    for (const t of porPeriodo) {
      for (const r of [`/docente/planear/${t.id}`, ...RANURAS.map((x) => `/docente/temas/${t.id}/${t.id}-${x}`), `/proyectar/${t.id}`]) {
        await p.goto(url(r));
        await p.waitForTimeout(450);
        const texto = await p.locator('body').innerText();
        if (/Aquí irá|Aquí irán/.test(texto)) huecos.push(r);
        const sobra = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (sobra > 1) ancho.push(`${r} (+${sobra})`);
      }
      await p.goto(url(`/docente/temas/${t.id}/${t.id}-ficha-1`));
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${CAPTURAS}/grados-${c}-${t.id}-ficha.png`, fullPage: true });
    }
    // Desde la ficha del tema del pensum se llega a sus materiales, aunque sea de otra cartilla.
    const ultimo = indice.temas.at(-1);
    await p.goto(url('/docente/planear'));
    await p.evaluate(() => localStorage.setItem('pc_docente_cartilla_v1', 'ingles-3'));
    await p.goto(url(`/docente/planear/tema/${c}/${ultimo.unidad}`));
    await p.waitForSelector('text=Materiales de clase', { timeout: 10000 });
    await p.locator('.fila', { hasText: ultimo.nombre }).first().click();
    await p.waitForSelector(`h1:has-text("${ultimo.nombre}")`, { timeout: 10000 }).catch(() => {});
    comprobar(new URL(p.url()).pathname === `/docente/planear/${ultimo.id}` && (await p.locator('h1').innerText()).includes(ultimo.nombre), `${c}: la ficha de la unidad ${ultimo.unidad} abre el plan de ${ultimo.id}`);
    comprobar(!huecos.length, `${c}: plan, materiales y proyectar sin "Aquí irá" (${porPeriodo.length} periodos) ${huecos.slice(0, 3).join(' ')}`);
    comprobar(!ancho.length, `${c}: nada se sale a 390 px ${ancho.slice(0, 3).join(' ')}`);
    comprobar(!errores.length, `${c}: sin errores de consola ${errores.slice(0, 2).join(' | ')}`);
    await ctx.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
