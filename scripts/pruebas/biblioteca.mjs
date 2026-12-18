// Biblioteca del docente: historia (bilingüe, telón), recursos por tema, actividades con filtros
// y documentos. Sin desborde a 390 px; el acceso desde Inicio y desde Más.
// Uso: `npm run build`, luego `node scripts/pruebas/biblioteca.mjs`.
import { mkdirSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const CAPTURAS_REPO = 'scripts/pruebas/capturas';
mkdirSync(CAPTURAS_REPO, { recursive: true });

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const desborda = (p) => p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);

const servidor = await servir();
const nav = await chromium.launch();
try {
  for (const ancho of [390, 1280]) {
    const c = await nav.newContext({ viewport: { width: ancho, height: 844 }, serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } }))]);
    await c.route('**/i.ytimg.com/**', (r) => r.abort());
    await c.route('**/www.youtube-nocookie.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<p>video</p>' }));
    await simularSupabase(c, async (u) => (u.pathname === '/rest/v1/rpc/mi_perfil' ? { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } } : u.pathname.startsWith('/rest/v1/') ? { json: [] } : null));
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    const ir = async (r) => { await p.goto(new URL(r, URL_APP).href); await p.waitForLoadState('networkidle'); };

    await ir('/docente');
    if (ancho < 1024) {
      await p.locator('nav.pestanas a:has-text("Más")').click();
      await p.waitForSelector('h1:has-text("Más")');
      await p.locator('main').getByRole('link', { name: /^Biblioteca/ }).first().click();
    } else {
      await p.locator('nav.pestanas').getByRole('link', { name: /^Biblioteca/ }).first().click();
    }
    await p.waitForURL(/\/docente\/biblioteca$/);
    comprobar(true, `${ancho}: acceso a la biblioteca desde ${ancho < 1024 ? 'Más' : 'el menú lateral'}`);
    await p.waitForSelector('a[href$="/docente/biblioteca/doc/fundamentacion"]');
    const enlacesPortada = await p.locator('main a').evaluateAll((l) => l.map((x) => x.getAttribute('href')));
    comprobar(['/docente/biblioteca/pensum', '/docente/biblioteca/recursos', '/docente/biblioteca/laminas', '/docente/biblioteca/estrategias', '/docente/biblioteca/doc/fundamentacion'].every((h) => enlacesPortada.includes(h)), `${ancho}: la portada es un tablero con Pensum, Recursos, Láminas, Estrategias y Fundamentación`);
    const imgsRotas = await p.evaluate(() => [...document.querySelectorAll('main img')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
    comprobar(imgsRotas.length === 0, `${ancho}: ilustraciones 3D de biblioteca cargan sin errores (${imgsRotas.join(', ')})`);
    await p.screenshot({ path: `${CAPTURAS}/bib-${ancho}-inicio.png`, fullPage: true });
    if (ancho === 390) await p.screenshot({ path: `${CAPTURAS_REPO}/biblioteca-390.png`, fullPage: true });
    if (ancho === 1280) {
      await p.setViewportSize({ width: 1440, height: 900 });
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${CAPTURAS_REPO}/biblioteca-1440.png`, fullPage: true });
      await p.setViewportSize({ width: 1280, height: 844 });
    }

    await ir('/docente/biblioteca/historia');
    comprobar((await p.locator('.bib-personajes img').count()) === 5 && (await p.locator('.bib-escena img').count()) === 7, `${ancho}: personajes del cuaderno con su imagen`);
    const escenas = await p.locator('.bib-escena').count();
    comprobar(escenas === 7, `${ancho}: historia con 7 escenas (${escenas})`);
    const tituloEs = await p.locator('.bib-escena h2').first().textContent();
    await p.getByRole('button', { name: 'English' }).click();
    const tituloEn = await p.locator('.bib-escena h2').first().textContent();
    comprobar(tituloEs !== tituloEn, `${ancho}: cambia a inglés (${tituloEn})`);
    comprobar(!(await desborda(p)), `${ancho}: historia sin desborde`);
    await p.screenshot({ path: `${CAPTURAS}/bib-${ancho}-historia.png` });
    await p.getByRole('button', { name: 'Proyectar' }).click();
    await p.getByRole('button', { name: 'Siguiente' }).click();
    comprobar(await p.getByText('2 de 7').isVisible(), `${ancho}: telón avanza`);
    await p.screenshot({ path: `${CAPTURAS}/bib-${ancho}-telon.png` });
    await p.getByRole('button', { name: 'Terminar' }).click();

    await ir('/docente/biblioteca/recursos');
    const temas = await p.locator('.bib-tema').count();
    comprobar(temas >= 15, `${ancho}: recursos con ${temas} temas`);
    const periodos = await p.locator('.bib-nivel h2').allTextContents();
    comprobar(periodos.length === 5 && periodos[0].startsWith('Ruta de entrada') && periodos[4].startsWith('Periodo 4'), `${ancho}: recursos por periodo del pensum (${periodos.join(' / ')})`);
    comprobar((await p.locator('.bib-pensum').count()) === 5, `${ancho}: cada periodo trae meta, qué se ve y evidencia`);
    comprobar(await p.locator('.bib-enlaces a').count() > 10, `${ancho}: hay fichas y juegos enlazados`);
    comprobar(!(await desborda(p)), `${ancho}: recursos sin desborde`);
    // Videos de YouTube dentro de la página: miniatura primero; al tocarla, el reproductor.
    const portadas = await p.locator('.bib-video__portada').count();
    comprobar(portadas >= 10 && !(await p.locator('.bib-video iframe').count()), `${ancho}: ${portadas} videos como miniatura, sin cargar reproductores`);
    await p.locator('.bib-video__portada').first().click();
    const src = await p.locator('.bib-video iframe').first().getAttribute('src');
    comprobar(/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]+\?autoplay=1/.test(src ?? ''), `${ancho}: al tocar, el video se ve aquí (${src})`);
    comprobar(!(await desborda(p)), `${ancho}: video abierto sin desborde`);
    await p.screenshot({ path: `${CAPTURAS}/bib-${ancho}-video.png` });
    await p.screenshot({ path: `${CAPTURAS}/bib-${ancho}-recursos.png` });

    await ir('/docente/biblioteca/actividades');
    const todas = await p.locator('.bib-actividad').count();
    comprobar(todas === 13, `${ancho}: 13 estrategias (${todas})`);
    await p.getByRole('searchbox', { name: 'Buscar estrategias para el aula' }).fill('juego');
    const filtradas = await p.locator('.bib-actividad').count();
    comprobar(filtradas > 0 && filtradas < todas, `${ancho}: la búsqueda filtra (${filtradas})`);
    comprobar(await p.locator('.bib-fases script, .bib-fases [onclick]').count() === 0, `${ancho}: fases saneadas`);
    comprobar(!(await desborda(p)), `${ancho}: actividades sin desborde`);
    await p.screenshot({ path: `${CAPTURAS}/bib-${ancho}-actividades.png` });

    // Nada de la estructura anterior (la de la tesis) en la biblioteca.
    for (const r of ['/docente/biblioteca', '/docente/biblioteca/historia', '/docente/biblioteca/recursos', '/docente/biblioteca/actividades']) {
      await ir(r);
      const viejo = (await p.locator('main, body').first().innerText()).match(/Englishland|English Explorer|Word Builder|Sentence Hero|Bosque de los Sonidos|Mission Stars|Pixie|Lumi|Cosmo/);
      comprobar(!viejo, `${ancho}: ${r} sin rastros de la estructura anterior${viejo ? ` (${viejo[0]})` : ''}`);
    }

    for (const d of ['pensum', 'calcomanias', 'fundamentacion', 'referencias']) {
      await ir(`/docente/biblioteca/doc/${d}`);
      const n = await p.locator('.bib-doc p, .bib-doc li').count();
      comprobar(n > 5 && !(await desborda(p)), `${ancho}: documento ${d} (${n} bloques)`);
    }
    await p.screenshot({ path: `${CAPTURAS}/bib-${ancho}-doc.png` });

    await ir('/docente');
    if (ancho < 1024) {
      const tabs = await p.locator('nav.pestanas a:visible').allInnerTexts();
      comprobar(tabs.join(',') === 'Hoy,Grupo,Planear,Más', `${ancho}: 4 botones fijos abajo en celular (${tabs.join(', ')})`);
    } else {
      comprobar(await p.locator('nav.pestanas').getByRole('link', { name: /Biblioteca/ }).isVisible(), `${ancho}: Biblioteca está en el menú lateral`);
    }
    comprobar(errores.length === 0, `${ancho}: sin errores (${errores.join(' | ')})`);
    await c.close();
  }
} finally {
  await nav.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\ntodo bien');
process.exit(fallos.length ? 1 : 0);
