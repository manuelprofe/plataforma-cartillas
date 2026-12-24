// Pensum del año rediseñado (bocetos 4 y 5): unidades por periodo, pantalla del tema con cuatro tarjetas,
// sin desborde a 390 y 1280 px, toque >= 48 px y el documento completo solo al imprimir.
// Uso: `npm run build`, luego `PUERTO=4340 node scripts/pruebas/pensum.mjs`.
import { chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase, CAPTURAS } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const servidor = await servir();
const nav = await chromium.launch();
try {
  for (const ancho of [390, 1280]) {
    const c = await nav.newContext({ viewport: { width: ancho, height: 900 }, serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } }))]);
    await simularSupabase(c, async (u) => (u.pathname === '/rest/v1/rpc/mi_perfil' ? { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } } : undefined));
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    await p.goto(new URL('/docente/biblioteca/pensum', URL_APP).href);
    await p.waitForSelector('.pensum__lista');
    const medir = () => p.evaluate(() => ({
      desborde: document.documentElement.scrollWidth > innerWidth + 1,
      toque: Math.min(...[...document.querySelectorAll('main button, main a')].filter((b) => b.offsetParent).map((b) => b.getBoundingClientRect().height)),
    }));
    const m1 = await medir();
    comprobar(!m1.desborde && m1.toque >= 48, `${ancho}: unidades sin desborde, toque mínimo ${Math.round(m1.toque)}`);
    comprobar(await p.locator('.pensum__volver').isVisible() && (await p.locator('.pensum__volver').getAttribute('href'))?.endsWith('/docente/biblioteca'), `${ancho}: se ve el enlace de volver a Biblioteca`);
    comprobar((await p.locator('.pensum__tarjeta:visible').count()) >= 1, `${ancho}: hay tarjetas de unidades`);
    comprobar(!(await p.locator('.pensum__doc').isVisible()), `${ancho}: el documento largo no se ve en pantalla`);
    await p.waitForTimeout(900); await p.screenshot({ path: `${CAPTURAS}/pensum-unidades-${ancho}.png` });
    await p.getByRole('button', { name: /Periodo 2/ }).click();
    comprobar((await p.getByRole('button', { name: /Periodo 2/ }).getAttribute('aria-pressed')) === 'true', `${ancho}: se puede cambiar de periodo`);
    await p.getByRole('button', { name: /Periodo 1/ }).click();
    await p.locator('.pensum__lista .pensum__tarjeta').first().click();
    await p.waitForSelector('.pensum__cuatro');
    comprobar((await p.locator('.pensum__cuatro .pensum__tarjeta').count()) === 4, `${ancho}: la pantalla del tema trae cuatro tarjetas`);
    // Inglés (la cartilla elegida por omisión): rutina de entrada con sonido, palabras para reconocer y enlaces gratuitos.
    await p.getByRole('button', { name: /Qué aprenden/ }).click();
    const caja = await p.locator('.pensum__detalle-caja').innerText();
    comprobar(/Para empezar cada clase/.test(caja) && /Suena:/.test(caja) && /Quiere decir:/.test(caja) && /Solo para reconocer/.test(caja), `${ancho}: inglés trae la rutina de entrada, cómo suena y las palabras para reconocer`);
    const fuera = await p.locator('.pensum__detalle-caja a.pensum__juego').evaluateAll((e) => e.map((a) => ({ alto: a.getBoundingClientRect().height, ruta: a.href, abre: a.target, rel: a.rel })));
    comprobar(fuera.length === 2 && fuera.every((a) => a.alto >= 48 && a.ruta.startsWith('https://learnenglishkids.britishcouncil.org/') && a.abre === '_blank' && /noopener/.test(a.rel)), `${ancho}: los recursos gratuitos del British Council abren aparte`);
    comprobar((await p.locator('.pensum__oir').boundingBox()).height >= 48, `${ancho}: la rutina se puede oír con un toque cómodo`);
    await p.screenshot({ path: `${CAPTURAS}/pensum-aprenden-${ancho}.png`, fullPage: true });
    await p.getByRole('button', { name: /Metas/ }).click();
    comprobar((await p.locator('.pensum__detalle-caja li').count()) > 0, `${ancho}: Metas muestra DBA y desempeños`);
    comprobar(/Formación integral:/.test(await p.locator('.pensum__detalle-caja').innerText()), `${ancho}: Metas trae la formación integral`);
    const estandares = p.locator('.pensum__estandares summary');
    if (await estandares.count()) {
      comprobar((await estandares.boundingBox()).height >= 48, `${ancho}: los estándares se abren con un toque cómodo`);
      await estandares.click();
      comprobar((await p.locator('.pensum__estandares li').first().innerText()).length > 30, `${ancho}: los estándares salen con su texto`);
      await p.screenshot({ path: `${CAPTURAS}/pensum-metas-${ancho}.png`, fullPage: true });
    } else comprobar(false, `${ancho}: Metas trae los estándares`);
    await p.getByRole('button', { name: /Juegos/ }).click();
    const juegos = await p.locator('.pensum__juego').evaluateAll((e) => e.map((x) => ({ alto: x.getBoundingClientRect().height, ruta: x.getAttribute('href') })));
    comprobar(juegos.length > 0 && juegos.every((j) => j.alto >= 48 && /[?&]abrir=(repaso|juego|3d):/.test(j.ruta)), `${ancho}: Juegos lleva a cada uno de los ${juegos.length} juegos del tema`);
    comprobar((await p.getByRole('link', { name: 'Abrir materiales del tema' }).getAttribute('href'))?.includes('/docente/planear/tema/') ?? false, `${ancho}: abre los materiales del tema`);
    const m2 = await medir();
    comprobar(!m2.desborde && m2.toque >= 48, `${ancho}: tema sin desborde, toque mínimo ${Math.round(m2.toque)}`);
    await p.screenshot({ path: `${CAPTURAS}/pensum-tema-${ancho}.png` });
    await p.emulateMedia({ media: 'print' });
    comprobar(await p.locator('.pensum__doc').isVisible() && !(await p.locator('.pensum__cuatro').isVisible()), `${ancho}: al imprimir sale el documento completo`);
    comprobar(errores.length === 0, `${ancho}: sin errores (${errores.join('|')})`);
    await c.close();
  }
} finally { await nav.close(); servidor.kill?.(); }
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nTodo bien: Pensum con tarjetas, tema y documento de impresión.');
process.exit(fallos.length ? 1 : 0);
