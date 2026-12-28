// Inicio del coordinador "Hoy en el colegio" (/colegio) y tablero movido a /colegio/avance,
// a 390 y a 1280 con Supabase simulado: avisos agrupados, cifras, tarjetas "Ir a", sin nombres
// de niños y sin desbordes. Uso: `npm run build`, luego `node scripts/pruebas/inicio-colegio.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const hace = (d) => new Date(Date.now() - d * 864e5).toISOString();

const CIFRAS = [
  { grupo_id: 'g1', nombre: '3B', grado: '3°', docente: 'Ana Docente', con_cifras: true, ninos: 20, autorizaciones: 18, practicaron_semana: 12, practicaron_mes: 16, misiones: { 'ingles-3/bosque-school': 14 }, estrellas: { participar: 30 }, plan: { 'ingles-3/school': { estado: 'hecho' }, 'ingles-3/colors': { estado: 'en-curso' } } },
  { grupo_id: 'g2', nombre: '3A', grado: '3°', docente: 'Luis Docente', con_cifras: true, ninos: 22, autorizaciones: 20, practicaron_semana: 0, practicaron_mes: 5, misiones: {}, estrellas: {}, plan: {} },
  { grupo_id: 'g4', nombre: '2A', grado: '2°', docente: 'Ana Docente', con_cifras: true, ninos: 25, autorizaciones: 22, practicaron_semana: 0, practicaron_mes: 3, misiones: {}, estrellas: {}, plan: { 'matematicas-2/x': { estado: 'hecho' } } },
  { grupo_id: 'g3', nombre: 'Transición A', grado: 'Preescolar', docente: 'Luis Docente', con_cifras: false, ninos: null, autorizaciones: null, practicaron_semana: null, plan: { 'matematicas-0/arriba': { estado: 'hecho' } } },
];
const ENTREGAS = [
  { docente_id: 'u1', planeacion_id: 'p1', docente_nombre: 'Ana Docente', titulo: 'Colores', datos: {}, entregada: '2026-11-20T10:00:00Z', estado: 'revisada', comentario: null, revisada: null },
  { docente_id: 'u2', planeacion_id: 'p2', docente_nombre: 'Luis Docente', titulo: 'Números', datos: {}, entregada: '2026-11-25T10:00:00Z', estado: 'por-revisar', comentario: null, revisada: null },
];
const INVITACIONES = [
  { id: 'i1', correo: 'marta@x.co', nombre: 'Marta Docente', rol: 'docente', colegio_id: 'c1', creado: hace(20), aceptada: null, del_dueno: false },
  { id: 'i2', correo: 'pedro@x.co', nombre: 'Pedro Docente', rol: 'docente', colegio_id: 'c1', creado: hace(2), aceptada: null, del_dueno: false },
];

function datos(vacio) {
  return (u) => {
    const p = u.pathname;
    if (p === '/rest/v1/rpc/cifras_grupos') return { json: vacio ? [] : CIFRAS };
    if (p === '/rest/v1/entregas_planeacion') return { json: vacio ? [] : ENTREGAS };
    if (p === '/rest/v1/rpc/lista_invitaciones') return { json: vacio ? [] : INVITACIONES };
    if (p === '/rest/v1/colegios') return { json: [{ id: 'c1', nombre: 'I.E. Prueba', municipio: 'Los Patios', convenio: null }] };
    return null;
  };
}

async function abrir(navegador, ancho, vacio = false) {
  const c = await navegador.newContext({ viewport: { width: ancho, height: 900 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('coordinador', { perfil: { rol: 'coordinador', nombre: 'Rosa Rectora', colegio_id: 'c1' } }))]);
  await simularSupabase(c, datos(vacio));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(m.text()) && errores.push(m.text()));
  return { c, p, errores };
}
const desborda = (p) => p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

const servidor = await servir();
const navegador = await chromium.launch();
try {
  for (const ancho of [390, 1280]) {
    const { c, p, errores } = await abrir(navegador, ancho);
    await p.goto(url('/colegio'));
    await p.waitForSelector('h1:has-text("Hoy en el colegio")');
    await p.waitForSelector('text=Para atender hoy');
    comprobar(await p.locator('.inicio-atencion > .inicio-accion').count() === 3, `${ancho}: máximo 3 avisos a la vista`);
    await p.screenshot({ path: `${CAPTURAS}/inicio-colegio-${ancho}-arriba.png` });
    await p.locator('button:has-text("Ver los otros")').click();
    const texto = await p.locator('main').innerText();
    comprobar(/Buen(os|as) (días|tardes|noches)/.test(texto), `${ancho}: saluda según la hora`);
    comprobar(texto.includes('1 planeación por revisar'), `${ancho}: planeaciones por revisar`);
    comprobar(/\/colegio\/planeaciones\/[^/]+\/[^/]+$/.test(await p.locator('a:has-text("1 planeación por revisar")').first().getAttribute('href')), `${ancho}: la única por revisar se abre de un toque`);
    comprobar(texto.includes('1 invitación de docente vencida') && texto.includes('1 invitación de docente pendiente'), `${ancho}: invitaciones vencida y pendiente`);
    comprobar(texto.includes('2 grupos sin práctica esta semana'), `${ancho}: grupos sin práctica agrupados`);
    comprobar(texto.includes('1 grupo con menos de 5 autorizaciones'), `${ancho}: grupo sin autorizaciones`);
    comprobar(!/Ana\b(?! Docente)|Beto/.test(texto), `${ancho}: sin nombres de niños`);
    const resumen = await p.locator('a.inicio-resumen[href="/colegio/avance"]').innerText();
    comprobar(resumen.includes('12 de 60') && resumen.includes('Ver el tablero completo en Avance'), `${ancho}: resumen semanal enlaza a Avance`);
    for (const t of ['Inicio', 'Avance', 'Docentes', 'Planeaciones', 'Cuenta']) comprobar(await p.locator(`nav.pestanas >> text=${t}`).count() > 0, `${ancho}: navegación ${t}`);
    comprobar(!(await desborda(p)), `${ancho}: sin desborde en el inicio`);
    const chicos = await p.evaluate(() => [...document.querySelectorAll('main a, main button, main summary')].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).map((e) => e.textContent.trim().slice(0, 30)));
    comprobar(chicos.length === 0, `${ancho}: toques de 44 px o más (${chicos.join(' | ')})`);
    await p.screenshot({ path: `${CAPTURAS}/inicio-colegio-${ancho}.png`, fullPage: true });
    const avisoSinPractica = await p.locator('.inicio-accion:has-text("2 grupos sin práctica")').innerText();
    const avisoSinAut = await p.locator('.inicio-accion:has-text("menos de 5 autorizaciones")').innerText();
    comprobar(avisoSinPractica.includes('2A y 3A') && avisoSinAut.includes('Transición A (Luis Docente)'), `${ancho}: los avisos detallan grupos y docente sin desplegable`);
    await p.locator('a.inicio-resumen[href="/colegio/avance"]').click();
    await p.waitForSelector('h1:has-text("Uso y avance")');
    await p.waitForSelector('h2.tablero__seccion:has-text("Por grado y grupo")');
    comprobar(p.url().endsWith('/colegio/avance') && (await p.locator('h2.tablero__seccion:has-text("Por grado y grupo")').isVisible()), `${ancho}: el tablero completo vive en /colegio/avance`);
    comprobar(await p.locator('text=Para atender').count() === 0, `${ancho}: sin "Para atender" en el tablero`);
    const activa = await p.locator('[aria-current="page"]').allInnerTexts();
    comprobar(activa.some((t) => t.includes('Avance')), `${ancho}: menú marca Avance (${activa.join(', ')})`);
    comprobar(errores.length === 0, `${ancho}: sin errores (${errores.join(' | ')})`);
    await c.close();

    const v = await abrir(navegador, ancho, true);
    await v.p.goto(url('/colegio'));
    await v.p.waitForSelector('text=Crear el primer grupo o invitar docentes');
    comprobar(true, `${ancho}: colegio sin grupos muestra la tarjeta de primer paso`);
    await v.p.screenshot({ path: `${CAPTURAS}/inicio-colegio-vacio-${ancho}.png`, fullPage: true });
    await v.c.close();
  }
} finally {
  await navegador.close();
  servidor.kill?.() ?? servidor.close?.();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
