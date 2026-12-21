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

  // 1. En celular a 390 px, Más lleva a Juegos y abre la sala (rediseñada: tarjetas, filtros rápidos y bloques).
  await p.goto(url('/docente'));
  await p.click('.pestanas >> text=Más');
  await p.waitForSelector('h1:has-text("Más")');
  await p.locator('main a[href="/docente/juegos"]').click();
  await p.waitForSelector('.sala-tarjeta');
  const textoSala = await p.locator('main').innerText();
  comprobar(textoSala.includes('Sala de juegos') && textoSala.includes('Armar un juego') && textoSala.includes('Para proyectar en clase') && textoSala.includes('Tareas para casa'), 'la sala trae sus dos bloques y «Armar un juego»');
  const total = await p.locator('.sala-tarjeta').count();
  comprobar(total >= 6, `muestra juegos sugeridos para el grupo (${total})`);
  await foto(p, '1-sala');
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.screenshot({ path: `${CAPTURAS_REPO}/juegos-390.png`, fullPage: true, clip: { x: 0, y: 0, width: 390, height: 1400 } });
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.waitForTimeout(200);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.screenshot({ path: `${CAPTURAS_REPO}/juegos-1440.png`, fullPage: true, clip: { x: 0, y: 0, width: 1440, height: 1350 } });
  await p.setViewportSize({ width: 390, height: 844 });
  await p.waitForTimeout(150);

  // 2. Filtro rápido por materia: el bloque «Juegos filtrados» solo trae esa materia.
  await p.locator('.sala-filtros-fila__chips .sala-chip-sm', { hasText: 'Matemáticas' }).first().click();
  await p.waitForSelector('.sala-bloque[aria-label="Juegos filtrados"] .sala-tarjeta');
  const filtradas = await p.locator('.sala-bloque[aria-label="Juegos filtrados"] .sala-tarjeta').allInnerTexts();
  comprobar(filtradas.length > 0 && filtradas.every((t) => t.includes('Matemáticas')), `filtra por materia (${filtradas.length})`);
  const ancho = await p.evaluate(() => document.documentElement.scrollWidth);
  comprobar(ancho <= 390, `sin desborde a 390 px (${ancho})`);

  // 3. «Probar ahora» abre el juego en pantalla completa sin guardar progreso y volver regresa a la sala.
  await p.locator('.sala-bloque[aria-label="Juegos filtrados"] .sala-tarjeta__zona-toque').first().click();
  await p.locator('button:has-text("Probar ahora")').click();
  await p.waitForURL(/\/jugar\/matematicas-/);
  await p.waitForSelector('.mision, main', { timeout: 10000 });
  await p.waitForTimeout(800);
  await foto(p, '2-jugar');
  const progreso = await p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('pc_') && !k.startsWith('pc_cola')));
  comprobar(!progreso.some((k) => k.includes('prueba')), `jugar en la sala no guarda progreso (${progreso.join(',') || 'nada'})`);
  await p.goBack();
  await p.waitForSelector('.sala-tarjeta');

  // 4. Armar un juego: inglés 3, memoria, 4 palabras.
  await p.click('text=Armar un juego >> nth=0');
  await p.waitForSelector('.armar-juego');
  await p.click('.armar-juego .sala-chip >> text=Inglés · 3.°');
  await p.waitForSelector('.palabra-chip');
  await p.click('.armar-actividad >> text=Memoria');
  for (const i of [0, 1, 2, 3]) await p.locator('.palabra-chip').nth(i).click();
  await p.fill('#nombre-juego', 'Memoria de los útiles');
  await foto(p, '3-armar');
  await p.click('text=Guardar en Mis juegos');
  await p.waitForSelector('.sala-listo');
  comprobar((await p.locator('main').innerText()).includes('Memoria de los útiles'), 'el juego queda en Mis juegos armados');
  await p.click('.sala-listo >> text=Jugar ahora');
  await p.waitForURL(/\/jugar\/ingles-3\/propio-/);
  await p.waitForTimeout(1200);
  const cartas = await p.locator('.memoria, [class*="memoria"]').count();
  comprobar(cartas > 0, 'el juego propio abre con la plantilla de memoria');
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
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
