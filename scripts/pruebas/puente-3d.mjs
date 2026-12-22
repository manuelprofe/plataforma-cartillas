// Puente entre el panel docente y el juego 3D (tareas para casa con juegos del mundo 3D, migración 028).
// Recorrido completo con Supabase simulado (nunca sale a la red ni toca la base real):
//   1. El docente abre la Sala, ve el catálogo REAL /mundo/juegos3d.json (el del 3D compilado dentro
//      del sitio), filtra con el grupo como valor inicial, valida los parámetros (desde <= hasta, mínimos
//      y máximos) y deja dos tareas: se comprueba la carga exacta que viaja a asignar_tarea_juego3d.
//   2. Sin la migración 028 (función inexistente): aviso amable, no se guarda nada ni se finge éxito.
//   3. El niño entra a su casa (390 px), abre la tarea 3D y llega a /mundo/ sin el apodo en la URL.
//   4. En el 3D REAL (compilado en public/mundo) el niño llega directo a su grado, sin otro código, y el
//      juego lee la tarea con la sesión compartida (pc_aparato_v1 + pc_nino_activo_v1), la juega y envía el
//      resultado a registrar_resultado_tarea3d.
//   5. El niño vuelve con la casita y ve el sello de hecha; el docente ve el resultado en el panel del grupo.
// Lo único simulado es el servidor (Supabase).
// Uso: `npm run build`, luego `PUERTO=4331 node scripts/pruebas/puente-3d.mjs`.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { chromium, servir, URL_APP, CAPTURAS, CLAVE, BASE_JUGADO, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const foto = (p, n) => p.screenshot({ path: `${CAPTURAS}/puente-3d-${n}.png` });
const sinDesborde = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
const RUIDO = /Failed to load resource|ERR_FAILED|ERR_INTERNET|mp4|GPU stall|WebGL|GL Driver|swiftshader/i;

const GRUPO = { id: 'g1', nombre: 'Transición A', grado: 'Preescolar', colegio_id: 'c1', cartilla_id: 'matematicas-0' };
const NINO = { id: '00000000-0000-0000-0000-00000000aaaa', apodo: 'Ana', avatar: 'tavi', grupo: 'Transición A', cartilla: 'matematicas-0', materias: ['matematicas-0'], codigo: 'K7M2P', tareas: [] };
const NINOS = [{ id: NINO.id, apodo: 'Ana', avatar: 'coco', autorizacion: '2026-11-01' }, { id: 'n2', apodo: 'Luis', avatar: 'nube', autorizacion: '2026-11-01' }];
const TAREA = { titulo: 'Mi cuerpo en el espacio', juegoId: 'mision:transicion-n1-mat-cuerpo-espacio' };
// Respuestas correctas de esa misión en el 3D (src/data/misiones/transicion-matematicas.ts del repo 3D).
const PIN = ['sol', 'luna', 'pez', 'hoja', 'corazón', 'casa', 'gota', 'estrella', 'nube', 'flor'];
const CORRECTAS = ['Pájaro arriba en el cielo', 'Pelota dentro de la caja', 'Regadera delante de las flores'];

/** "Base de datos" simulada compartida por el docente y el niño. */
function nuevaBd() { return { tareas: [], resultados: [], asignadas: [], registros: [], pendientes: [], pedidosAuth: [] }; }

const ID_VALIDO = /^(mision|minijuego):[a-z0-9._-]{2,80}$/;
/** Replica las reglas de contenido_tarea_valido y asignar_tarea_juego3d de la migración 028. */
function validar028(b) {
  const c = b.p_contenido;
  if (!b.p_titulo || b.p_titulo.length > 80) return 'título';
  if (!c || c.motor !== 'juego3d' || 'items' in c) return 'motor';
  if (Object.keys(c).some((k) => !['motor', 'juegoId', 'parametros', 'mensaje'].includes(k))) return 'llaves';
  if (!ID_VALIDO.test(c.juegoId ?? '')) return 'juegoId';
  if (c.mensaje !== undefined && c.mensaje.length > 120) return 'mensaje';
  if (c.parametros && Object.values(c.parametros).some((v) => !['number', 'boolean', 'string'].includes(typeof v))) return 'parametros';
  if (b.p_hasta && b.p_hasta < new Date().toISOString().slice(0, 10)) return 'fecha';
  return null;
}

function rutasDocente(bd, { sin028 = false } = {}) {
  return (u, q) => {
    const p = u.pathname;
    if (p === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'K7M2P' }] };
    if (p === '/rest/v1/grupos' && q.method() === 'GET') return { json: [GRUPO] };
    if (p === '/rest/v1/estudiantes') return { json: u.search.includes('select=grupo_id') ? NINOS.map(() => ({ grupo_id: 'g1' })) : NINOS };
    if (p === '/rest/v1/tareas_grupo') return { json: bd.tareas };
    if (p === '/rest/v1/tareas_resultados') return { json: bd.resultados };
    if (p === '/rest/v1/progreso_misiones') return { json: [] };
    if (p === '/rest/v1/rpc/asignar_tarea_juego3d') {
      const b = JSON.parse(q.postData());
      bd.asignadas.push(b);
      if (sin028) return { status: 404, json: { code: 'PGRST202', message: 'Could not find the function public.asignar_tarea_juego3d(p_contenido, p_grupo, p_hasta, p_titulo) in the schema cache' } };
      const malo = validar028(b);
      if (malo) return { status: 400, json: { message: `El contenido no corresponde a una tarea 3D válida (${malo})` } };
      const id = `11111111-1111-1111-1111-11111111000${bd.tareas.length + 1}`;
      bd.tareas.unshift({ id, cartilla_id: null, mision_id: null, titulo: b.p_titulo, contenido: b.p_contenido, desde: new Date().toISOString().slice(0, 10), hasta: b.p_hasta });
      return { json: id };
    }
    return null;
  };
}

async function docente(navegador, bd, ancho, opciones) {
  const c = await navegador.newContext({ viewport: { width: ancho, height: ancho > 800 ? 1000 : 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe Prueba', colegio_id: 'c1' } }))]);
  const pedidos = await simularSupabase(c, rutasDocente(bd, opciones));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !RUIDO.test(m.text()) && errores.push(m.text()));
  return { c, p, errores, pedidos };
}

const filtro = (p, que) => p.locator(`select[aria-label="Filtrar juegos 3D por ${que}"]`);
const tarjeta = (p, titulo) => p.locator('.tareas3d__lista .sala-tarjeta', { has: p.locator('.sala-tarjeta__titulo', { hasText: new RegExp(`^${titulo}$`) }) });

const servidor = await servir();
const navegador = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  // 0. Lo que se publica dentro del sitio: peso, sin mapas ni claves secretas, y el service worker no precarga /mundo/.
  const archivos = (d, raiz = d) => readdirSync(d).flatMap((n) => { const r = join(d, n); return statSync(r).isDirectory() ? archivos(r, raiz) : [r.slice(raiz.length + 1).replaceAll('\\', '/')]; });
  const raizMundo = join('dist', 'mundo');
  comprobar(existsSync(join(raizMundo, 'index.html')), 'dist/mundo/index.html existe (corra `npm run mundo` y `npm run build`)');
  const delMundo = archivos(raizMundo);
  const pesos = delMundo.map((f) => statSync(join(raizMundo, f)).size);
  const mb = pesos.reduce((a, b) => a + b, 0) / 1048576;
  console.log(`     /mundo/: ${delMundo.length} archivos, ${mb.toFixed(1)} MB, el mayor ${(Math.max(...pesos) / 1048576).toFixed(1)} MB`);
  comprobar(Math.max(...pesos) <= 25 * 1048576, 'ningún archivo de /mundo/ pasa de 25 MB');
  comprobar(!delMundo.some((f) => /\.map$/.test(f)), 'sin mapas de código en /mundo/');
  comprobar(!delMundo.filter((f) => /\.(js|css|html|json)$/.test(f)).some((f) => /sb_secret_|service_role/.test(readFileSync(join(raizMundo, f), 'utf8'))), 'sin claves secretas en /mundo/');
  const sw = readFileSync(join('dist', 'sw.js'), 'utf8');
  const configSw = JSON.parse(/const CONFIG = (\{.*\});/.exec(sw)[1]);
  comprobar(!Object.keys(configSw.armazon).some((k) => k.startsWith('mundo/')) && !Object.keys(configSw.cartillas).some((k) => k.startsWith('mundo/')) && /privacidad\|mundo/.test(sw), 'el service worker no precarga /mundo/ y deja pasar su navegación a la red');

  // 1. Docente a 390 px: catálogo real, filtros iniciales del grupo, validación y carga exacta.
  const bd = nuevaBd();
  const d = await docente(navegador, bd, 390);
  const pedidosAlCatalogo = [];
  d.p.on('request', (q) => /juegos3d\.json/.test(q.url()) && pedidosAlCatalogo.push(`${q.resourceType()} ${q.url()}`));
  await d.p.goto(url('/docente/juegos'));
  await d.p.waitForSelector('.tareas3d__lista .sala-tarjeta', { timeout: 20000 });
  comprobar(pedidosAlCatalogo.length === 1, `el catálogo se pide aparte, una sola vez, al abrir la Sala (${pedidosAlCatalogo.join(' | ')})`);
  comprobar((await filtro(d.p, 'materia').inputValue()) === 'Matemáticas' && (await filtro(d.p, 'grado').inputValue()) === '0' && /^[1-4]$/.test(await filtro(d.p, 'periodo').inputValue()), 'los filtros arrancan con el grupo elegido (Matemáticas, Transición, periodo en curso)');
  const total = await d.p.locator('.tareas3d > p[role="status"]').first().innerText();
  console.log(`     ${total}`);
  comprobar(await d.p.locator('.tareas3d__lista .sala-tarjeta .sala-tarjeta__btn-principal').count() === (await d.p.locator('.tareas3d__lista .sala-tarjeta').count()), 'un solo botón por tarjeta');
  const desc = await d.p.locator('.tareas3d__desc').allInnerTexts();
  comprobar(desc.every((t) => t.replace('…', '').split(/\s+/).filter(Boolean).length <= 10), 'las descripciones tienen 10 palabras o menos');
  comprobar(await sinDesborde(d.p), 'Sala con juegos 3D sin desplazamiento lateral a 390 px');
  await d.p.locator('#tareas-casa').scrollIntoViewIfNeeded();
  await foto(d.p, '01-catalogo-390');

  // 1a. Un minijuego con parámetros: desde > hasta y fuera de rango se rechazan sin llamar a la base.
  await filtro(d.p, 'grado').selectOption('1');
  await filtro(d.p, 'periodo').selectOption('');
  await tarjeta(d.p, 'Rally del Cuaderno 3D').locator('button:has-text("Dejar de tarea")').click();
  await d.p.waitForSelector('.sala-hoja[role="dialog"]');
  comprobar(await d.p.inputValue('#tarea3d-p-desde') === '1' && await d.p.inputValue('#tarea3d-p-hasta') === '20' && await d.p.inputValue('#tarea3d-p-retos') === '8', 'el formulario sale de los parámetros del catálogo, con sus valores por defecto');
  await d.p.fill('#tarea3d-p-desde', '30');
  await d.p.fill('#tarea3d-p-hasta', '10');
  await d.p.fill('#tarea3d-p-retos', '99');
  await d.p.click('.sala-hoja button:has-text("Dejar la tarea")');
  const e1 = await d.p.locator('.sala-hoja .mensaje--error').allInnerTexts();
  comprobar(e1.some((t) => /Debe estar entre 3 y 15/.test(t)) && e1.some((t) => /no puede ser mayor/.test(t)), `valida mínimo, máximo y desde <= hasta (${e1.join(' | ')})`);
  comprobar(bd.asignadas.length === 0, 'con errores no se llama a la base');
  await foto(d.p, '02-hoja-errores-390');
  await d.p.fill('#tarea3d-p-desde', '1');
  await d.p.fill('#tarea3d-p-hasta', '20');
  await d.p.fill('#tarea3d-p-retos', '5');
  await d.p.selectOption('#tarea3d-p-operacion', 'sumas');
  await d.p.fill('#tarea3d-mensaje', '¡Con calma, tú puedes!');
  await d.p.fill('#tarea3d-hasta', '2099-12-31');
  comprobar(await sinDesborde(d.p), 'la hoja de «Dejar de tarea» no desborda a 390 px');
  await d.p.click('.sala-hoja button:has-text("Dejar la tarea")');
  await d.p.waitForSelector('text=quedó de tarea');
  const a1 = bd.asignadas[0];
  comprobar(
    a1 && a1.p_grupo === 'g1' && a1.p_titulo === 'Rally del Cuaderno 3D' && a1.p_hasta === '2099-12-31' &&
      JSON.stringify(a1.p_contenido) === JSON.stringify({ motor: 'juego3d', juegoId: 'minijuego:rally_cuaderno', parametros: { desde: 1, hasta: 20, retos: 5, operacion: 'sumas' }, mensaje: '¡Con calma, tú puedes!' }),
    `carga exacta a asignar_tarea_juego3d (${JSON.stringify(a1)})`,
  );

  // 1b. La tarea con la misión que se jugará de punta a punta (periodo 1 de Transición).
  await filtro(d.p, 'grado').selectOption('0');
  await filtro(d.p, 'periodo').selectOption('1');
  await tarjeta(d.p, TAREA.titulo).locator('button:has-text("Dejar de tarea")').click();
  await d.p.waitForSelector('.sala-hoja[role="dialog"]');
  await d.p.fill('#tarea3d-p-retos', '3');
  await d.p.click('.sala-hoja button:has-text("Dejar la tarea")');
  await d.p.waitForFunction(() => document.querySelectorAll('.sala-hoja').length === 0);
  const a2 = bd.asignadas[1];
  comprobar(
    a2 && a2.p_titulo === TAREA.titulo && a2.p_hasta === null && JSON.stringify(a2.p_contenido) === JSON.stringify({ motor: 'juego3d', juegoId: TAREA.juegoId, parametros: { retos: 3 } }),
    `segunda carga exacta, sin mensaje ni fecha (${JSON.stringify(a2)})`,
  );
  await d.p.locator('.tareas3d .mensaje[role="status"]').scrollIntoViewIfNeeded();
  await foto(d.p, '03-tarea-dejada-390');
  comprobar(d.errores.length === 0, `sin errores en la consola del docente${d.errores.length ? ': ' + d.errores.join(' | ') : ''}`);
  await d.c.close();

  // 2. Sin la migración 028: aviso amable, nada guardado.
  const bdSin = nuevaBd();
  const s = await docente(navegador, bdSin, 390, { sin028: true });
  await s.p.goto(url('/docente/juegos'));
  await s.p.waitForSelector('.tareas3d__lista .sala-tarjeta', { timeout: 20000 });
  await s.p.locator('.tareas3d__lista .sala-tarjeta button:has-text("Dejar de tarea")').first().click();
  await s.p.click('.sala-hoja button:has-text("Dejar la tarea")');
  await s.p.waitForSelector('text=todavía no están activas');
  comprobar(bdSin.tareas.length === 0 && (await s.p.locator('text=quedó de tarea').count()) === 0, 'sin la 028 avisa con calma, no guarda nada y no finge éxito');
  await foto(s.p, '04-sin-028-390');
  comprobar(s.errores.length === 0, `sin errores en la consola sin la 028${s.errores.length ? ': ' + s.errores.join(' | ') : ''}`);
  await s.c.close();

  // 3. Docente a 1600 px: la rejilla se ve completa y sin desborde.
  const g = await docente(navegador, bd, 1600);
  await g.p.goto(url('/docente/juegos'));
  await g.p.waitForSelector('.tareas3d__lista .sala-tarjeta', { timeout: 20000 });
  comprobar(await sinDesborde(g.p), 'Sala con juegos 3D sin desplazamiento lateral a 1600 px');
  await g.p.locator('#tareas-casa').scrollIntoViewIfNeeded();
  await foto(g.p, '05-catalogo-1600');
  comprobar(g.errores.length === 0, `sin errores en la consola a 1600 px${g.errores.length ? ': ' + g.errores.join(' | ') : ''}`);
  await g.c.close();

  // 4. El niño: casa → tareas → /mundo/ (3D real) → juega → resultado → vuelve con "atrás".
  const hoyIso = new Date().toISOString().slice(0, 10);
  const nino = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  // Solo se siembra el avance (para saltar las introducciones): el aparato y el niño entran de verdad con el
  // código del grupo y el PIN, y es la plataforma la que deja la sesión y pc_nino_activo_v1 para el 3D.
  await nino.addInitScript(([clave, prog, perfil]) => {
    if (sessionStorage.sembrado) return;
    localStorage.setItem(`${clave}:${perfil.id}`, prog);
    sessionStorage.sembrado = '1';
  }, [CLAVE, JSON.stringify({ ...BASE_JUGADO, heroe: 'tavi' }), NINO]);
  await nino.addInitScript(() => { speechSynthesis.speak = (f) => setTimeout(() => f.onend?.(), 30); });
  await nino.route(/\/(auth|rest)\/v1\//, async (r) => {
    const q = r.request();
    const u = new URL(q.url());
    const cuerpo = q.postData() ? JSON.parse(q.postData()) : {};
    const h = q.headers();
    const ok = (json, status = 200) => r.fulfill({ status, contentType: 'application/json', body: json === undefined ? '' : JSON.stringify(json) });
    if (u.pathname === '/auth/v1/signup') return ok({ access_token: 'anon-1', refresh_token: 'ra', expires_in: 3600, user: { id: 'aparato' } });
    if (u.pathname === '/rest/v1/rpc/lista_grupo') return ok(cuerpo.p_codigo === 'K7M2P' ? [{ id: NINO.id, apodo: NINO.apodo, avatar: NINO.avatar, grupo: NINO.grupo, cartilla: NINO.cartilla, materias: NINO.materias }] : []);
    if (u.pathname === '/rest/v1/rpc/entrar_estudiante') return ok(cuerpo.p_estudiante === NINO.id && cuerpo.p_pin === '172' ? 'ok' : 'errado');
    if (u.pathname === '/rest/v1/rpc/mis_tareas_juego') {
      return ok(bd.tareas.map((t) => { const r2 = bd.resultados.find((x) => x.tarea_id === t.id && x.estudiante_id === cuerpo.p_estudiante); return { id: t.id, titulo: t.titulo, contenido: t.contenido, desde: t.desde, hasta: t.hasta, hecha: Boolean(r2), aciertos: r2?.aciertos ?? null, total: r2?.total ?? null }; }));
    }
    if (u.pathname === '/rest/v1/rpc/tareas_3d_pendientes') {
      bd.pedidosAuth.push({ auth: h.authorization, apikey: Boolean(h.apikey), cuerpo });
      const lista = bd.tareas.filter((t) => !bd.resultados.some((x) => x.tarea_id === t.id && x.estudiante_id === cuerpo.p_estudiante) && (!t.hasta || t.hasta >= hoyIso));
      return ok(lista.map((t) => ({ id: t.id, titulo: t.titulo, juego_id: t.contenido.juegoId, parametros: t.contenido.parametros ?? {}, mensaje: t.contenido.mensaje ?? null, hasta: t.hasta })));
    }
    if (u.pathname === '/rest/v1/rpc/registrar_resultado_tarea3d') {
      bd.registros.push({ auth: h.authorization, cuerpo });
      bd.resultados.push({ tarea_id: cuerpo.p_tarea, estudiante_id: cuerpo.p_estudiante, aciertos: cuerpo.p_aciertos, total: cuerpo.p_total, veces: 1 });
      return ok(undefined, 204);
    }
    if (u.pathname === '/rest/v1/rpc/mis_tareas') return ok([]);
    if (q.method() === 'GET' && !u.pathname.includes('/rpc/')) return ok([]);
    return ok({ message: 'sin simular' }, 404);
  });
  const n = await nino.newPage();
  const erroresNino = [];
  const pedidosMundo = [];
  n.on('pageerror', (e) => erroresNino.push(String(e)));
  n.on('console', (m) => m.type() === 'error' && !RUIDO.test(m.text()) && erroresNino.push(m.text()));
  n.on('request', (q) => /\/mundo\//.test(new URL(q.url()).pathname) && pedidosMundo.push(q.url()));

  await n.goto(URL_APP);
  await n.click('.acceso--estudiante');
  await n.waitForSelector('.teclado-codigo');
  for (const l of 'K7M2P') await n.click(`.teclado-codigo button:text-is("${l}")`);
  await n.waitForSelector('.cara');
  await n.click('.cara:has-text("Ana")');
  await n.waitForSelector('.teclado-pin');
  for (const c of '172') { await n.click(`.tecla-pin[aria-label="${PIN[Number(c)]}"]`); await n.waitForTimeout(60); }
  await n.waitForSelector('.casa', { timeout: 15000 });
  comprobar(pedidosMundo.length === 0, 'la primera carga de la plataforma no pide nada de /mundo/');
  comprobar((await n.evaluate(() => localStorage.getItem('pc_nino_activo_v1'))) === NINO.id, 'la plataforma deja el id del niño en pc_nino_activo_v1 para que el 3D lo lea');
  await n.click('.casa__tarjeta--tareas');
  await n.waitForSelector('.tarea-card');
  const tarea3d = n.locator('.tarea-card', { hasText: TAREA.titulo });
  await tarea3d.waitFor();
  comprobar(/Juego en el mundo 3D|Mundo 3D|Matemáticas/.test(await tarea3d.innerText()), 'la tarea 3D aparece en las tareas del niño con su título');
  comprobar(await sinDesborde(n), 'tareas del niño sin desplazamiento lateral a 390 px');
  await foto(n, '06-nino-tareas-390');
  await tarea3d.locator('.btn-nino-principal').click();
  await n.waitForURL(/\/mundo\//, { timeout: 15000 });
  const enlace = new URL(n.url());
  comprobar(enlace.pathname === '/mundo/' && enlace.search === '' && !/Ana/i.test(n.url()), `abre /mundo/ sin parámetros ni apodo (${n.url()})`);

  // 3D real: llega directo, sin volver a decir quién es.
  await n.getByRole('button', { name: 'Volver a mi casa' }).waitFor({ timeout: 30000 });
  comprobar((await n.getByText('Soy estudiante').count()) === 0, 'el 3D reconoce al niño y no le pide otro código');
  for (let i = 0; i < 60 && !bd.pedidosAuth.length; i++) await n.waitForTimeout(250);
  comprobar(bd.pedidosAuth.length >= 1 && bd.pedidosAuth[0].auth === 'Bearer anon-1' && bd.pedidosAuth[0].apikey && bd.pedidosAuth[0].cuerpo.p_estudiante === NINO.id && Object.keys(bd.pedidosAuth[0].cuerpo).join() === 'p_estudiante', 'el 3D lee las tareas con la sesión compartida (Bearer del aparato, apikey, solo p_estudiante)');
  // Las tareas del profe van primero en los pasos de hoy (ronda 24), con su marca naranja.
  await n.getByRole('button', { name: 'Abrir mi Cuaderno de hoy y lugares' }).click();
  const marcas = n.locator('[aria-label="Tarea de tu profe"]');
  await marcas.first().waitFor({ timeout: 15000 });
  await foto(n, '07-3d-aviso-390');
  comprobar((await n.locator('div.rounded-3xl:has(> div [aria-label="Tarea de tu profe"])').count()) >= 2, 'el Cuaderno marca las dos tareas del docente');
  comprobar(await sinDesborde(n), 'el 3D con las tareas sin desplazamiento lateral a 390 px');
  const paso = n.locator('div.rounded-3xl.p-2\\.5:has([aria-label="Tarea de tu profe"])').first();
  const lugar = (await paso.locator('p.texto-escolar').first().innerText()).trim();
  comprobar((await paso.getByRole('button', { name: 'Ir' }).count()) === 1, `el niño ve a dónde ir para hacer la tarea (${lugar})`);
  await n.mouse.click(5, 420); // toque fuera: cierra el Cuaderno
  // El niño camina hasta allá; la prueba usa el atajo del docente (3 segundos sobre el Cuaderno) para no manejar la pelota.
  const libro = n.getByRole('button', { name: 'Abrir mi Cuaderno de hoy y lugares' });
  await libro.click({ delay: 3200 });
  await n.getByRole('button', { name: /Lugares/ }).last().click();
  await n.locator('div:has(> div > button:text-is("Ir rápido"))', { hasText: lugar }).last().getByRole('button', { name: 'Ir rápido' }).click();
  const jugar = n.getByRole('button', { name: 'Jugar', exact: true });
  await jugar.first().waitFor({ timeout: 20000 });
  await foto(n, '08a-3d-llegada-390');
  await jugar.first().click();
  await n.waitForTimeout(1500);
  await foto(n, '08-3d-reto-390');
  for (const correcta of CORRECTAS) {
    await n.locator('button', { hasText: correcta }).first().click({ force: true });
    await n.waitForTimeout(1500);
  }
  await n.waitForSelector('text=¡Tarea hecha!', { timeout: 20000 });
  await foto(n, '09-3d-cierre-390');
  await n.click('button:has-text("Volver a la ciudad")');
  for (let i = 0; i < 40 && !bd.registros.length; i++) await n.waitForTimeout(250);
  const reg = bd.registros[0];
  comprobar(
    reg && reg.auth === 'Bearer anon-1' && reg.cuerpo.p_estudiante === NINO.id && reg.cuerpo.p_tarea === bd.tareas.find((t) => t.titulo === TAREA.titulo)?.id && reg.cuerpo.p_total === 3 && reg.cuerpo.p_aciertos >= 0 && reg.cuerpo.p_aciertos <= 3 &&
      Object.keys(reg.cuerpo).sort().join() === 'p_aciertos,p_estudiante,p_tarea,p_total',
    `el 3D envía el resultado a registrar_resultado_tarea3d (${JSON.stringify(reg?.cuerpo)})`,
  );
  comprobar(erroresNino.length === 0, `sin errores en la consola del niño ni del 3D${erroresNino.length ? ': ' + erroresNino.join(' | ') : ''}`);

  // El niño vuelve con la casita y ve su sello.
  await n.getByRole('button', { name: 'Volver a mi casa' }).click();
  await n.waitForSelector('.casa', { timeout: 20000 });
  await n.click('.casa__tarjeta--tareas');
  await n.locator('.tarea-card', { hasText: TAREA.titulo }).locator('.sello-hecha').waitFor({ timeout: 15000 });
  comprobar(true, 'al volver a su casa la tarea tiene el sello de hecha');
  await foto(n, '10-nino-hecha-390');
  await nino.close();

  // 5. El docente ve el resultado donde ve las demás tareas del grupo.
  const v = await docente(navegador, bd, 390);
  await v.p.goto(url('/docente/grupos/g1/tareas'));
  await v.p.waitForSelector('.tarea__fila');
  const filas = await v.p.locator('.tarea__fila').allInnerTexts();
  const fila = v.p.locator('.tarea__fila', { hasText: TAREA.titulo });
  const textoFila = (await fila.innerText()).replace(/\s+/g, ' ');
  comprobar(filas.length === 2 && /Juego 3D/.test(textoFila) && /1 de 2/.test(textoFila), `el panel de tareas del grupo lista la tarea 3D con «1 de 2» (${textoFila})`);
  await fila.click();
  const detalle = (await v.p.locator('.tarea__detalle').innerText()).replace(/\s+/g, ' ');
  comprobar(new RegExp(`Ya la jugaron: Ana \\(${reg?.cuerpo.p_aciertos} de 3\\)`).test(detalle) && /Todavía no: Luis/.test(detalle), `muestra quién la hizo con su resultado y quién falta (${detalle})`);
  comprobar(await sinDesborde(v.p), 'panel de tareas del grupo sin desplazamiento lateral a 390 px');
  await v.p.locator('.tarea__detalle').scrollIntoViewIfNeeded();
  await foto(v.p, '11-docente-resultado-390');
  comprobar(v.errores.length === 0, `sin errores en el panel de tareas${v.errores.length ? ': ' + v.errores.join(' | ') : ''}`);
  await v.c.close();
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(`Capturas en ${CAPTURAS}`);
if (fallos.length) { console.error(`\n${fallos.length} fallas`); process.exit(1); }
console.log('\nPuente con el juego 3D: todo bien');
