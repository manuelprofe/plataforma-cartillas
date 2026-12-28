// Plan por grupo (tanda 5 del calendario, 27 nov; actualizado al rediseño E20/E20b), a 390 × 844 con Supabase simulado y con estado.
// Criterio: el docente pone fecha a la clase 1 y la clase 2 de un tema de su grupo, y Hoy
// («Sigue ahora» + hoja «Abrir clase») muestra la próxima clase real según ese plan. Además:
// sin plan, Hoy sugiere el primer tema listo en la hoja «Abrir clase»; la clase 2 no puede ir
// antes de la 1; mover fechas actualiza Hoy; marcar un tema como dado pasa a la clase del siguiente;
// Planear refleja los faroles por tema junto al armador; el plan se ve sin red con la última lectura;
// nada de esto toca el progreso de los niños.
// Cambios del rediseño respecto a la versión anterior:
//   - En Hoy (/docente), la tarjeta «Próxima clase · 3B» con el aviso «Su grupo 3B no tiene tema planeado»,
//     el enlace directo a `/docente/planear/escuela`, el farol en la tarjeta y el botón «Proyectar» directo
//     fueron reemplazados por la tarjeta «Sigue ahora» (`.hoy-sigue__tarjeta`) y la hoja lateral «Abrir clase»
//     (`.hoja-lateral`, que muestra el tema, la clase y el botón «Proyectar»).
//   - En Planear (/docente/planear), la pestaña «Todo el año» y el panel «Grupo 3B» con textos «Sin fecha» /
//     «Dado · Clase 1» fueron reemplazados por las pestañas de periodo (`Periodo 1`..`Periodo 4`) con tarjetas
//     de temas (`.plan-tema-tarjeta`) y sus faroles (`.faroles`), junto a la columna lateral del armador.
//   - El plan por grupo no tiene cola de escritura sin señal: solo guarda la última lectura local (`pc_docente_planes_v1`).
// Uso: `npm run build`, luego `node scripts/pruebas/plan-grupo.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const foto = (p, n) => p.screenshot({ path: `${CAPTURAS}/plan-grupo-${n}.png`, fullPage: true });

const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
const masDias = (n) => { const [a, m, d] = hoy.split('-').map(Number); const f = new Date(Date.UTC(a, m - 1, d + n)); return f.toISOString().slice(0, 10); };

const GRUPO = { id: 'g1', nombre: '3B', grado: '3°', colegio_id: 'c1', cartilla_id: 'ingles-3' };
const base = { planes: [], escrituras: [], caida: false, tocaProgreso: 0 };

async function docente(navegador) {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe Prueba', colegio_id: 'c1' } }))]);
  await simularSupabase(c, (u, q) => {
    if (base.caida && u.pathname.startsWith('/rest/')) return { abortar: true };
    const m = q.method();
    if (u.pathname === '/rest/v1/grupos' && m === 'GET') return { json: [GRUPO] };
    if (u.pathname === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'K7M2P' }] };
    if (u.pathname === '/rest/v1/colegios') return { json: [{ nombre: 'I.E. de prueba' }] };
    if (/progreso|registro|estrellas/.test(u.pathname) && m !== 'GET') base.tocaProgreso++;
    if (u.pathname === '/rest/v1/planes_tema') {
      if (m === 'GET') {
        const gId = u.searchParams.get('grupo_id')?.replace('eq.', '');
        const cId = u.searchParams.get('cartilla_id')?.replace('eq.', '');
        return { json: base.planes.filter((p) => (!gId || p.grupo_id === gId) && (!cId || p.cartilla_id === cId)) };
      }
      if (m === 'POST') {
        const f = JSON.parse(q.postData());
        base.escrituras.push({ f, prefer: q.headers().prefer, consulta: u.search });
        base.planes = base.planes.filter((p) => !(p.grupo_id === f.grupo_id && p.cartilla_id === f.cartilla_id && p.tema_id === f.tema_id));
        const { actualizado, ...fila } = f;
        base.planes.push(fila);
        return { json: [fila] };
      }
    }
    return null;
  });
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|ERR_FAILED|ERR_INTERNET/.test(m.text()) && errores.push(m.text()));
  return { c, p, errores };
}

const sinDesborde = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

async function abrirHojaClase(p, textoEsperado) {
  await p.click('.hoy-sigue__tarjeta');
  await p.waitForSelector(`.hoja-lateral:has-text("${textoEsperado}")`);
  return p.locator('.hoja-lateral').innerText();
}

const texto = (p) => p.locator('main').innerText();

/** Busca en las tarjetas del periodo 1 la que trae la clase de ese tema y la deja abierta. */
async function abrirTema(p, nombre) {
  await p.goto(url('/docente/planear'));
  await p.click('button[aria-label^="Periodo 1"]');
  await p.waitForSelector('.pensum__lista .pensum__tarjeta');
  if (await p.locator(`.pensum__clase:has-text("${nombre}")`).count()) return;
  const n = await p.locator('.pensum__lista .pensum__tarjeta').count();
  for (let i = 0; i < n; i += 1) {
    await p.locator('.pensum__lista .pensum__tarjeta').nth(i).click();
    await p.waitForSelector('.pensum__cuatro');
    if (await p.locator(`.pensum__clase:has-text("${nombre}")`).count()) return;
    await p.click('.pensum__atras');
  }
  throw new Error(`Ningún tema del periodo 1 trae la clase ${nombre}`);
}

async function faroles(p, nombre) {
  await abrirTema(p, nombre);
  const fila = p.locator(`.pensum__clase:has-text("${nombre}")`);
  await fila.locator('.farol').first().waitFor();
  const de = (que) => fila.locator(`.farol--${que}`).count();
  return { encendido: await de('encendido'), medio: await de('medio'), apagado: await de('apagado') };
}

async function cerrarHoja(p) {
  await p.click('.hoja-lateral__cerrar');
  await p.waitForSelector('.hoja-lateral', { state: 'detached' });
}

const servidor = await servir();
const navegador = await chromium.launch();
try {
  const { c, p, errores } = await docente(navegador);

  // 1. Sin plan: Hoy muestra «Sigue ahora» para 3B y la hoja «Abrir clase» sugiere el primer tema listo.
  const esperaPlanInicial = p.waitForResponse((r) => r.url().includes('/rest/v1/planes_tema'));
  await p.goto(url('/docente'));
  await esperaPlanInicial;
  await p.waitForSelector('h1:has-text("Hoy")');
  await p.waitForSelector('.hoy-sigue__tarjeta');
  await p.waitForLoadState('networkidle');
  const sigueSinPlan = await p.locator('.hoy-sigue').innerText();
  comprobar(
    /sigue ahora/i.test(sigueSinPlan) && sigueSinPlan.includes('3B') && sigueSinPlan.includes('Abrir clase') && /\bHoy\b/.test(sigueSinPlan),
    `sin plan: Hoy muestra "Sigue ahora" para 3B sin clase programada (${sigueSinPlan.replace(/\s+/g, ' ')})`,
  );
  comprobar(await sinDesborde(p), 'Hoy sin plan sin desborde a 390');
  const hojaSinPlan = await abrirHojaClase(p, 'Útiles escolares');
  comprobar(
    hojaSinPlan.includes('3B') && hojaSinPlan.includes('Jornada de hoy') && hojaSinPlan.includes('Útiles escolares') && hojaSinPlan.includes('Proyectar'),
    'sin plan: la hoja "Abrir clase" sugiere el primer tema listo (Útiles escolares) y Proyectar',
  );
  await foto(p, '01-inicio-sin-plan-390');
  await cerrarHoja(p);

  // 2. Planear abre en la cartilla de 3B; cada tema del periodo 1 lleva a su clase con los faroles apagados.
  await p.goto(url('/docente/planear'));
  await p.waitForSelector('h1:has-text("Planear")');
  await p.click('button[aria-label^="Periodo 1"]');
  comprobar((await p.locator('.ciclo-tema').innerText()).includes('Inglés') && (await p.locator('.pensum__clase').count()) === 3, 'Planear: abre en la cartilla de 3B, con los temas de entrada en el periodo 1');
  comprobar((await texto(p)).includes('Armar planeación') && (await texto(p)).includes('Mi mes'), 'Planear: Armar planeación y Mi mes a un toque');
  comprobar(await sinDesborde(p), 'Planear sin desborde a 390');
  comprobar((await faroles(p, 'Útiles escolares')).apagado === 2, 'Planear: el tema sin fecha tiene los dos faroles apagados');

  // 3. Fechas de Colores (abriendo desde Planear): la clase 2 antes de la 1 no se guarda.
  await abrirTema(p, 'Colores');
  await p.click('.pensum__clase:has-text("Colores")');
  await p.waitForSelector('text=Fechas de 3B');
  await p.fill('#fechas-g1-1', masDias(5));
  await p.fill('#fechas-g1-2', masDias(2));
  await p.click('button:has-text("Guardar fechas")');
  await p.waitForSelector('.mensaje--error');
  comprobar(/después de la clase 1/.test(await p.locator('.mensaje--error').innerText()) && base.escrituras.length === 0, 'la clase 2 antes de la 1 avisa y no guarda');
  await p.fill('#fechas-g1-2', masDias(12));
  await p.click('button:has-text("Guardar fechas")');
  await p.waitForSelector('text=Fechas guardadas');
  const e = base.escrituras.at(-1);
  comprobar(e && e.f.tema_id === 'colores' && e.f.clase1 === masDias(5) && e.f.clase2 === masDias(12) && e.f.estado === 'por-hacer' && e.f.cartilla_id === 'ingles-3', `guarda tema, fechas y estado (${JSON.stringify(e?.f)})`);
  comprobar(/merge-duplicates/.test(e?.prefer ?? '') && /on_conflict=grupo_id,cartilla_id,tema_id/.test(e?.consulta ?? ''), 'guarda con upsert (una fila por grupo y tema)');
  comprobar((await p.locator('#fechas-g1-1').evaluate((el) => el.getBoundingClientRect().height)) >= 48, 'los campos de fecha miden 48 px o más');
  comprobar(await sinDesborde(p), 'plan del tema sin desborde a 390');
  await foto(p, '02-fechas-colores-390');

  // Útiles escolares ya empezó: clase 1 ayer, clase 2 en 3 días.
  await p.goto(url('/docente/planear/escuela'));
  await p.waitForSelector('text=Fechas de 3B');
  await p.fill('#fechas-g1-1', masDias(-1));
  await p.fill('#fechas-g1-2', masDias(3));
  await p.click('button:has-text("Guardar fechas")');
  await p.waitForSelector('text=Fechas guardadas');
  comprobar(base.escrituras.at(-1).f.estado === 'en-curso', 'con la clase 1 ya pasada el tema queda en curso');
  comprobar((await p.locator('.panel:has-text("Fechas de 3B") .farol--encendido').count()) === 1, 'el farol de la clase 1 (ya dada) queda encendido en Fechas de 3B');

  // 4. Hoy muestra la próxima clase real: clase 2 de Útiles escolares (en 3 días), no Colores.
  await p.goto(url('/docente'));
  await p.waitForSelector('.hoy-sigue__hora:has-text("Clase 2")');
  const sigueProxima = await p.locator('.hoy-sigue').innerText();
  comprobar(/3B/.test(sigueProxima) && /Clase 2/.test(sigueProxima), `Hoy: próxima clase = Clase 2 (${sigueProxima.replace(/\s+/g, ' ')})`);
  const hojaProxima = await abrirHojaClase(p, 'Útiles escolares');
  comprobar(
    /Clase 2/.test(hojaProxima) && /Útiles escolares/.test(hojaProxima),
    `hoja Abrir clase: muestra Clase 2 de Útiles escolares (${hojaProxima.replace(/\s+/g, ' ')})`,
  );
  comprobar((await p.locator('.hoja-lateral button:has-text("Proyectar")').count()) === 1, 'hoja Abrir clase: botón Proyectar disponible');
  comprobar(await sinDesborde(p), 'hoja Abrir clase sin desborde a 390');
  await foto(p, '03-inicio-proxima-390');
  await cerrarHoja(p);

  // 5. Marcar Útiles escolares como dado: la próxima pasa a la clase 1 de Colores.
  await p.goto(url('/docente/planear/escuela'));
  await p.waitForSelector('button:has-text("Marcar como dado")');
  await p.click('button:has-text("Marcar como dado")');
  await p.waitForSelector('text=Marcado como dado');
  comprobar(base.escrituras.at(-1).f.estado === 'hecho', 'marcar como dado guarda el estado hecho');
  await p.goto(url('/docente'));
  await p.waitForSelector('.hoy-sigue__hora:has-text("Clase 1")');
  const hojaSiguiente = await abrirHojaClase(p, 'Colores');
  comprobar(/Clase 1/.test(hojaSiguiente) && /Colores/.test(hojaSiguiente), `tras darlo, la próxima es la clase 1 de Colores (${hojaSiguiente.replace(/\s+/g, ' ')})`);
  await cerrarHoja(p);

  // 5b. Mover/ajustar fecha de Colores a hoy: Hoy actualiza a «Hoy · Clase 1» y el estado a en-curso.
  await p.goto(url('/docente/planear/colores'));
  await p.waitForSelector('text=Fechas de 3B');
  await p.fill('#fechas-g1-1', hoy);
  await p.click('button:has-text("Guardar fechas")');
  await p.waitForSelector('text=Fechas guardadas');
  comprobar(base.escrituras.at(-1).f.clase1 === hoy && base.escrituras.at(-1).f.estado === 'en-curso', 'mover clase 1 a hoy actualiza fecha y estado a en-curso');
  await p.goto(url('/docente'));
  await p.waitForSelector('.hoy-sigue__hora:has-text("Hoy · Clase 1")');
  const hojaHoy = await abrirHojaClase(p, 'Colores');
  comprobar(/Hoy · Clase 1/.test(hojaHoy) && /Colores/.test(hojaHoy), 'al mover la fecha a hoy, Hoy muestra "Hoy · Clase 1" de Colores');
  await cerrarHoja(p);

  // 6. Planear refleja los faroles actualizados de cada tema.
  const deUtiles = await faroles(p, 'Útiles escolares');
  const deColores = await faroles(p, 'Colores');
  const deNumeros = await faroles(p, 'Números');
  comprobar(
    deUtiles.encendido === 2 && deColores.medio === 1 && deColores.apagado === 1 && deNumeros.apagado === 2,
    `Planear: faroles actualizados (Útiles ${JSON.stringify(deUtiles)}; Colores ${JSON.stringify(deColores)}; Números ${JSON.stringify(deNumeros)})`,
  );
  comprobar(await sinDesborde(p), 'Planear con fechas sin desborde a 390');
  await foto(p, '04-planear-plan-390');

  // 7. Sin red: Hoy sigue mostrando la próxima clase con la última lectura guardada.
  base.caida = true;
  await p.goto(url('/docente'));
  await p.waitForSelector('.hoy-sigue__hora:has-text("Hoy · Clase 1")');
  await p.waitForTimeout(800);
  const hojaSinRed = await abrirHojaClase(p, 'Colores');
  comprobar(/Colores/.test(hojaSinRed) && /Hoy · Clase 1/.test(hojaSinRed), 'sin red, Hoy muestra la próxima clase guardada');
  await cerrarHoja(p);
  base.caida = false;

  comprobar(base.tocaProgreso === 0, 'cambiar el plan no escribe progreso, registro ni estrellas de ningún niño');
  comprobar(errores.length === 0, `sin errores (${errores.join(' | ')})`);
  await c.close();
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\ntodo bien');
process.exit(fallos.length ? 1 : 0);
