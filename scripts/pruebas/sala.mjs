// Sala de juegos, armador de juegos y temas del año del docente, a 390 × 844 con Supabase simulado.
// Criterios (27 nov, Manuel): todos los juegos de las cartillas en un solo lugar, filtrables; el
// docente arma un juego con palabras del banco y lo juega sin tocar el progreso de ningún niño;
// Planear muestra los temas de las tres materias de transición a 5.°.
// Uso: `npm run build`, luego `node scripts/pruebas/sala.mjs`.
import { mkdirSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const CAPTURAS_REPO = 'scripts/pruebas/capturas';
mkdirSync(CAPTURAS_REPO, { recursive: true });

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const foto = (p, n) => p.screenshot({ path: `${CAPTURAS}/sala-${n}.png`, fullPage: true });

const servidor = await servir();
const navegador = await chromium.launch();
try {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe Prueba', colegio_id: 'c1' } }))]);
  await simularSupabase(c, (u, q) => {
    if (u.pathname === '/rest/v1/grupos' && q.method() === 'GET') return { json: [{ id: 'g1', nombre: '3B', grado: '3°', colegio_id: 'c1', cartilla_id: 'ingles-3' }] };
    if (u.pathname === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'K7M2P' }] };
    if (u.pathname === '/rest/v1/cartillas') return { json: [{ id: 'ingles-3', titulo: 'El Cuaderno de Goma', materia: 'Inglés', grado: '3' }] };
    if (u.pathname === '/rest/v1/estudiantes') return { json: [] };
    if (u.pathname === '/rest/v1/planes_tema') return { json: [] };
    return null;
  });
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(m.text()) && errores.push(m.text()));

  // 1. En celular a 390 px, Preparar lleva a Juegos y abre la sala (rediseñada: tarjetas, filtros rápidos y bloques).
  await p.goto(url('/docente'));
  await p.locator('main a[href="/docente/preparar"]').first().click(); // En celular, Hoy lleva por sus cuadros grandes, sin barra abajo.
  await p.waitForSelector('h1:has-text("Preparar")');
  await p.locator('main .cuadro', { hasText: 'Juegos' }).click();
  await p.waitForFunction(() => location.pathname === '/docente/juegos');
  await p.waitForSelector('.ruta__tema');
  // Los grupos del docente llegan un momento después que la ruta: se espera a que marque su grado.
  await p.waitForFunction(() => [...document.querySelectorAll('.ruta-filtros [aria-pressed="true"]')].map((b) => b.innerText).join() === 'Inglés,3.°', null, { timeout: 5000 }).catch(() => {});
  const textoSala = await p.locator('main').innerText();
  comprobar(textoSala.includes('Sala de juegos') && textoSala.includes('Armar un juego') && textoSala.includes('Periodo 1') && textoSala.includes('Juegos 3D para casa'), 'la sala trae la ruta del año, «Armar un juego» y los juegos 3D');
  comprobar((await p.locator('.ruta-filtros [aria-pressed="true"]').allInnerTexts()).join() === 'Inglés,3.°', 'abre en la cartilla de su grupo');
  await p.locator('.ruta__dibujo img').first().waitFor();
  await foto(p, '1-sala');
  await p.screenshot({ path: `${CAPTURAS_REPO}/juegos-390.png`, fullPage: true, clip: { x: 0, y: 0, width: 390, height: 1400 } });
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${CAPTURAS_REPO}/juegos-1440.png`, fullPage: true, clip: { x: 0, y: 0, width: 1440, height: 1350 } });
  await p.setViewportSize({ width: 390, height: 844 });

  // 2. Todas las materias y grados traen su ruta: 24 cartillas, cada tema con dibujo y sin desborde.
  let temas = 0;
  const flojas = [];
  for (const m of ['Matemáticas', 'Español', 'Inglés', 'Artística']) {
    await p.click(`.ruta-filtros >> text="${m}"`);
    for (const g of ['Transición', '1.°', '2.°', '3.°', '4.°', '5.°']) {
      await p.click(`.ruta-filtros >> text="${g}"`);
      const r = await p.evaluate(() => ({ n: document.querySelectorAll('.ruta__tema').length, sin: [...document.querySelectorAll('.ruta__tema')].filter((x) => !x.querySelector('img')).length, ancho: document.documentElement.scrollWidth }));
      temas += r.n;
      if (!r.n || r.sin || r.ancho > 390) flojas.push(`${m} ${g} ${JSON.stringify(r)}`);
    }
  }
  comprobar(temas === 232 && !flojas.length, `las 24 rutas salen completas (${temas} temas) ${flojas.join(' · ')}`);

  // 3. Un tema abre su repaso y un juego abre en el mismo formato, sin guardar progreso; volver regresa a la sala.
  await p.click('.ruta-filtros >> text="Matemáticas"');
  await p.click('.ruta-filtros >> text="3.°"');
  await p.locator('.ruta__tema').first().click();
  await p.click('text=Jugar con el salón');
  await p.waitForURL(/\/proyectar\/.+\/repaso/);
  await p.waitForSelector('.rep h2');
  await p.goBack();
  await p.waitForSelector('.ruta__tema');
  comprobar((await p.locator('.ruta-filtros [aria-pressed="true"]').allInnerTexts()).join() === 'Matemáticas,3.°', 'al volver sigue en la misma ruta');
  await p.click('.ruta-filtros >> text="Transición"');
  await p.locator('.ruta__juego').first().click();
  await foto(p, '2-detalle');
  await p.click('text=Jugar con el salón');
  await p.waitForURL(/\/jugar\/matematicas-0/);
  await p.waitForSelector('.rep h2');
  await foto(p, '2-jugar');
  const progreso = await p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('pc_') && !k.startsWith('pc_cola')));
  comprobar(!progreso.some((k) => k.includes('prueba')), `jugar en la sala no guarda progreso (${progreso.join(',') || 'nada'})`);
  await p.goBack();
  await p.waitForSelector('.ruta__tema');

  // 4. Armar un juego: inglés 3, memoria, 4 palabras.
  await p.click('text=Armar un juego >> nth=0');
  await p.waitForSelector('.armar-juego');
  await p.click('.armar-juego .sala-chip >> text=Inglés · 3.°');
  await p.waitForSelector('.palabra-chip');
  await p.click('.armar-actividad >> text=Unir parejas');
  for (const i of [0, 1, 2, 3]) await p.locator('.palabra-chip').nth(i).click();
  await p.fill('#nombre-juego', 'Memoria de los útiles');
  await foto(p, '3-armar');
  await p.click('text=Guardar en Mis juegos');
  await p.waitForSelector('.sala-listo');
  comprobar((await p.locator('main').innerText()).includes('Memoria de los útiles'), 'el juego queda en Mis juegos armados');
  await p.click('.sala-listo >> text=Jugar ahora');
  await p.waitForURL(/\/jugar\/ingles-3\/propio-/);
  await p.waitForTimeout(1200);
  comprobar((await p.locator('.rep__unir [data-a]').count()) === 4, 'el juego propio abre con sus cuatro parejas');
  await foto(p, '4-propio');
  const cola = await p.evaluate(() => localStorage.getItem('pc_cola_v1'));
  comprobar(!cola, 'nada sube a la nube desde la sala');

  // (Los temas del año en Planear ya los cubren pensum.mjs, materiales.mjs y planeacion-colegio.mjs.)

  comprobar(errores.length === 0, `sin errores en consola${errores.length ? `: ${errores.join(' | ')}` : ''}`);

  // 7. En la cuenta (migración 014): lo creado en otro aparato baja, lo nuevo sube y borrar lo quita.
  const c2 = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c2.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe Prueba', colegio_id: 'c1' } }))]);
  const nube = { planeacion: [{ id: 'pnube1', datos: { cartilla: 'ingles-3', tema: 'colores', nombreTema: 'Plan hecho en el computador', duracion: 55, actividades: ['bingo', 'memoria'], creada: '2026-11-20T10:00:00.000Z' } }], juego: [] };
  const envios = [];
  await simularSupabase(c2, (u, q) => {
    if (u.pathname !== '/rest/v1/creaciones_docente') return null;
    if (q.method() === 'GET') return { json: nube[u.searchParams.get('tipo').slice(3)] };
    const cuerpo = q.postData() ? JSON.parse(q.postData()) : null;
    envios.push({ metodo: q.method(), cuerpo, consulta: u.search });
    return { json: [{ id: cuerpo?.id ?? 'x' }] };
  });
  const p2 = await c2.newPage();
  await p2.goto(url('/docente/planear'));
  await p2.waitForSelector('text=Plan hecho en el computador');
  comprobar(true, 'la planeación hecha en otro aparato aparece en Mis planeaciones');
  await p2.goto(url('/docente/juegos/armar'));
  await p2.click('.armar-juego .sala-chip >> text=Inglés · 3.°');
  await p2.waitForSelector('.palabra-chip');
  await p2.click('.armar-actividad >> text=Escucha y toca');
  for (const i of [0, 1, 2]) await p2.locator('.palabra-chip').nth(i).click();
  await p2.click('text=Guardar en Mis juegos');
  await p2.waitForSelector('.sala-listo');
  await p2.waitForTimeout(300);
  const subido = envios.find((e) => e.metodo === 'POST' && e.cuerpo?.tipo === 'juego');
  comprobar(subido && subido.cuerpo.datos.palabras.length === 3 && !('uid' in subido.cuerpo.datos) && subido.consulta.includes('on_conflict=docente_id,id'), 'el juego nuevo sube a la cuenta, sin datos internos');
  p2.on('dialog', (d) => d.accept());
  await p2.locator('.sala-tarjeta', { hasText: 'Borrar' }).first().locator('text=Borrar').click();
  const si = p2.locator('text=Sí, borrar');
  if (await si.count()) await si.click();
  await p2.waitForTimeout(300);
  comprobar(envios.some((e) => e.metodo === 'DELETE' && e.consulta.includes(`id=eq.${subido?.cuerpo.id}`)), 'borrar el juego lo quita de la cuenta');
  await c2.close();

  // 8. El niño juega solo (?nino): al terminar queda guardado su avance y vuelve a su casa con la tarea hecha.
  const p3 = await (await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' })).newPage();
  await p3.goto(url('/jugar/ingles-3/bosque-time-2?nino=&tarea=t9'));
  for (let n = 0; n < 40 && !(await p3.locator('.rep--fin').count()); n++) {
    await p3.locator('.rep h2').waitFor();
    for (let k = 0; k < 4 && !(await p3.locator('.rep__btn--si').count()); k++) await p3.evaluate((k) => document.querySelector(`[data-op="${k}"]:not(:disabled)`)?.click(), k);
    await p3.locator('.rep__btn--si').click();
    await p3.waitForTimeout(40);
  }
  const avance = await p3.evaluate(() => JSON.parse(localStorage.getItem('pc_progreso_v4') ?? '{}').misiones ?? {});
  comprobar(Boolean(avance['bosque-time-2']), 'el niño que juega solo guarda su avance');
  comprobar((await p3.locator('a:has-text("Tarea lista")').getAttribute('href')) === '/familia?tarea-hecha=t9', 'al terminar vuelve a su casa con la tarea hecha');
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
