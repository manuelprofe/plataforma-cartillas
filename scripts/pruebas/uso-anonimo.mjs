// Conteo de uso sin identificar a nadie (migración 031): intercepta la red y FALLA si sale algún campo
// no permitido. Prueba también la cola sin internet (solo conteos sumados, con tope) y el tablero del dueño
// a 390 y 1440 px. Usa el servidor de desarrollo con VITE_USO_ANONIMO_PRUEBA=1 (en producción el conteo está apagado).
// Uso: `PUERTO=4338 node scripts/pruebas/uso-anonimo.mjs`
import { spawn } from 'node:child_process';
import { chromium, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const PUERTO = Number(process.env.PUERTO ?? 4338);
const BASE = `http://localhost:${PUERTO}`;
const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };

const EVENTOS = {
  ficha_dibujos_faltantes: ['', null],
  juego_abierto: ['base', 'propio'],
  sugerencia_regla: ['aplicar', 'ignorar'],
  ficha_embudo: ['abierta', 'descargada'],
  ficha_descarga: ['ahorrar_tinta', 'dos_por_hoja', 'ambas', 'ninguna'],
  lamina_uso: ['con_internet', 'sin_internet'],
};
const LLAVES_ITEM = new Set(['evento', 'cartilla', 'tema', 'opcion', 'n']);
/** Devuelve un texto con el problema, o null si el cuerpo es 100 % permitido. */
function problema(cuerpo) {
  let o;
  try { o = JSON.parse(cuerpo); } catch { return 'cuerpo no es JSON'; }
  if (Object.keys(o).join() !== 'p_lote') return `llaves de primer nivel: ${Object.keys(o)}`;
  if (!Array.isArray(o.p_lote) || o.p_lote.length < 1 || o.p_lote.length > 20) return 'lote fuera de 1 a 20';
  for (const it of o.p_lote) {
    for (const k of Object.keys(it)) if (!LLAVES_ITEM.has(k)) return `campo no permitido: ${k}`;
    if (!(it.evento in EVENTOS)) return `evento no permitido: ${it.evento}`;
    if (!EVENTOS[it.evento].includes(it.opcion) && !(it.evento === 'ficha_dibujos_faltantes' && it.opcion === '')) return `opción no permitida: ${it.opcion}`;
    if (!Number.isInteger(it.n) || it.n < 1 || it.n > 50) return `n fuera de rango: ${it.n}`;
    for (const k of ['cartilla', 'tema', 'opcion']) if (typeof it[k] !== 'string' || !/^[a-z0-9_-]{0,40}$/.test(it[k])) return `${k} con forma no permitida: ${it[k]}`;
  }
  return null;
}

const servidor = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--port', String(PUERTO), '--strictPort'], { stdio: 'ignore', env: { SIN_VIGILAR: '1', VITE_SUPABASE_URL: 'https://prueba.invalid', VITE_SUPABASE_CLAVE_PUBLICA: 'clave-de-prueba', ...process.env, VITE_USO_ANONIMO_PRUEBA: '1' } });
for (let i = 0; i < 80; i++) { try { if ((await fetch(BASE)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
const navegador = await chromium.launch();
try {
  // ------------------------------------------------ Docente: lo que sale por la red
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Prueba', colegio_id: 'c1' } }))]);
  const enviados = [];
  let sinRed = false;
  await simularSupabase(c, (url, q) => {
    if (url.pathname === '/rest/v1/rpc/registrar_uso') {
      if (sinRed) return { abortar: true };
      enviados.push(q.postData());
      return { json: 1 };
    }
    return null;
  });
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  await p.goto(`${BASE}/docente`);
  await p.waitForSelector('h1');
  await p.evaluate(async () => {
    const { contarUso } = await import('/src/uso/index.ts');
    // Permitidos
    contarUso('lamina_uso', { opcion: 'sin_internet' });
    contarUso('lamina_uso', { opcion: 'sin_internet' });
    contarUso('juego_abierto', { cartilla: 'ingles-3', opcion: 'base' });
    contarUso('ficha_dibujos_faltantes', { cartilla: 'espanol-1', tema: 'mpsl' });
    contarUso('sugerencia_regla', { tema: 'ahorrar_tinta', opcion: 'aplicar' });
    contarUso('ficha_descarga', { opcion: 'ambas' });
    // NO permitidos: se descartan sin avisar y nunca salen
    contarUso('lamina_uso', { opcion: 'sin_internet', usuario: 'ana', hora: '10:00' });
    contarUso('ficha_dibujos_faltantes', { cartilla: 'espanol-1', tema: 'Ana Pérez 3A' });
    contarUso('inventado', { opcion: 'x' });
    contarUso('juego_abierto', { cartilla: 'ingles-3', opcion: 'otra' });
    contarUso('ficha_descarga', { cartilla: 'ingles-3', opcion: 'ambas' });
    contarUso('lamina_uso', null);
  });
  await p.evaluate(async () => (await import('/src/uso/index.ts')).vaciar());
  await p.waitForTimeout(500);
  comprobar(enviados.length === 1, `se envía un solo lote (${enviados.length})`);
  const malos = enviados.map(problema).filter(Boolean);
  comprobar(malos.length === 0, `todo lo enviado es permitido ${malos.join(' | ')}`);
  const lote = JSON.parse(enviados[0] ?? '{"p_lote":[]}').p_lote;
  comprobar(lote.length === 5, `5 conteos distintos (${lote.length}); los inválidos no salen`);
  comprobar(lote.find((x) => x.evento === 'lamina_uso')?.n === 3, 'los repetidos se suman (n = 3: el tercero traía usuario y hora, que se descartan y solo cuenta el evento)');
  const cuerpoTodo = enviados.join('');
  comprobar(!/ana|10:00|P[eé]rez|inventado|usuario|hora/i.test(cuerpoTodo), 'ni usuario, ni hora, ni texto libre en lo enviado');
  comprobar(await p.evaluate(() => localStorage.getItem('pc_uso_cola_v1') === null), 'la cola queda vacía tras enviar');

  // ------------------------------------------------ Sin internet: solo conteos sumados y con tope
  sinRed = true;
  await p.evaluate(async () => {
    const { contarUso, vaciar } = await import('/src/uso/index.ts');
    for (let i = 0; i < 3; i++) contarUso('juego_abierto', { cartilla: 'ingles-3', opcion: 'propio' });
    for (let i = 0; i < 150; i++) contarUso('ficha_dibujos_faltantes', { cartilla: 'ingles-3', tema: `tema-${i}` });
    await vaciar();
  });
  const cola = await p.evaluate(() => JSON.parse(localStorage.getItem('pc_uso_cola_v1') ?? '{}'));
  comprobar(Object.keys(cola).length <= 100, `la cola tiene tope de 100 claves (${Object.keys(cola).length})`);
  comprobar(cola['juego_abierto|ingles-3||propio'] === 3, 'la cola guarda el conteo sumado (3)');
  comprobar(Object.values(cola).every((v) => Number.isInteger(v)) && !/\d{4}-\d\d-\d\d|usuario|hora|sesion/i.test(JSON.stringify(cola)), 'la cola solo tiene clave → número, sin fechas ni identificadores');
  const antes = enviados.length;
  sinRed = false;
  for (let i = 0; i < 8; i++) await p.evaluate(async () => (await import('/src/uso/index.ts')).vaciar());
  await p.waitForTimeout(500);
  comprobar(enviados.length > antes && enviados.slice(antes).every((b) => problema(b) === null), `al volver la red se envía lo pendiente, todo permitido (${enviados.length - antes} lotes)`);
  comprobar(await p.evaluate(() => localStorage.getItem('pc_uso_cola_v1') === null), 'la cola queda vacía');
  comprobar(errores.length === 0, `sin errores en la página ${errores.join(' | ')}`);
  await c.close();

  // ------------------------------------------------ Apagado: sin la variable no hay nada (se simula con otro servidor no; se revisa la lista cerrada)
  // ------------------------------------------------ Dueño: tablero
  const FILAS = [
    { evento: 'ficha_dibujos_faltantes', cartilla: 'espanol-1', tema: 'mpsl', opcion: '', total: 42, oculto: false },
    { evento: 'ficha_dibujos_faltantes', cartilla: 'ingles-3', tema: 'colors', opcion: '', total: null, oculto: true },
    { evento: 'juego_abierto', cartilla: 'ingles-3', tema: '', opcion: 'base', total: 30, oculto: false },
    { evento: 'juego_abierto', cartilla: 'ingles-3', tema: '', opcion: 'propio', total: 12, oculto: false },
    { evento: 'juego_abierto', cartilla: 'espanol-1', tema: '', opcion: 'base', total: null, oculto: true },
    { evento: 'sugerencia_regla', cartilla: '', tema: 'ahorrar_tinta', opcion: 'aplicar', total: 18, oculto: false },
    { evento: 'sugerencia_regla', cartilla: '', tema: 'ahorrar_tinta', opcion: 'ignorar', total: 6, oculto: false },
    { evento: 'sugerencia_regla', cartilla: '', tema: 'copia_apoyo', opcion: 'aplicar', total: null, oculto: true },
    { evento: 'ficha_embudo', cartilla: '', tema: '', opcion: 'abierta', total: 50, oculto: false },
    { evento: 'ficha_embudo', cartilla: '', tema: '', opcion: 'descargada', total: 35, oculto: false },
    { evento: 'ficha_descarga', cartilla: '', tema: '', opcion: 'ambas', total: 20, oculto: false },
    { evento: 'ficha_descarga', cartilla: '', tema: '', opcion: 'ninguna', total: 15, oculto: false },
    { evento: 'lamina_uso', cartilla: '', tema: '', opcion: 'sin_internet', total: 9, oculto: false },
    { evento: 'lamina_uso', cartilla: '', tema: '', opcion: 'con_internet', total: 21, oculto: false },
  ];
  for (const [ancho, alto] of [[390, 844], [1440, 900]]) {
    for (const modo of ['datos', 'vacio', 'sin031']) {
      const d = await navegador.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
      await d.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('dueno'))]);
      let cuerpoLectura = '';
      await simularSupabase(d, (url, q) => {
        if (url.pathname === '/rest/v1/rpc/uso_resumen') { cuerpoLectura = q.postData() ?? ''; return modo === 'sin031' ? { status: 404, json: { message: 'no function' } } : { json: modo === 'datos' ? FILAS : [] }; }
        if (url.pathname === '/rest/v1/cartillas') return { json: [{ id: 'ingles-3', titulo: 'El Cuaderno de Goma', materia: 'Inglés', grado: '3', publicada: true }, { id: 'espanol-1', titulo: 'Cuaderno', materia: 'Español', grado: '1', publicada: true }] };
        return null;
      });
      const q = await d.newPage();
      const errs = [];
      q.on('pageerror', (e) => errs.push(String(e)));
      await q.goto(`${BASE}/plataforma/uso`);
      await q.waitForSelector('h1:has-text("Uso de las herramientas")');
      await q.waitForTimeout(800);
      const texto = await q.locator('main, body').first().innerText();
      if (modo === 'datos') {
        comprobar(texto.includes('Qué significa') && texto.includes('Qué decisión ayuda a tomar'), `${ancho}: cada indicador dice qué significa y qué decisión ayuda a tomar`);
        comprobar(texto.includes('menos de 5'), `${ancho}: las cifras pequeñas dicen «menos de 5»`);
        comprobar(texto.includes('75 % aplicada') && texto.includes('70 %') && texto.includes('30'), `${ancho}: porcentajes calculados (75 % aplicada, 70 % descargan)`);
        comprobar(/Dibujos que faltan por tema/.test(texto) && /Láminas sin internet/.test(texto), `${ancho}: están los indicadores`);
      }
      if (modo === 'vacio') comprobar(texto.includes('Todavía no hay conteos') && !/\d+ %/.test(texto), `${ancho}: estado vacío claro y sin cifras inventadas`);
      if (modo === 'sin031') comprobar(texto.includes('Los conteos todavía no están encendidos'), `${ancho}: avisa que falta la 031`);
      comprobar(Object.keys(JSON.parse(cuerpoLectura || '{}')).join() === 'p_desde', `${ancho}/${modo}: la lectura solo manda p_desde`);
      comprobar(!(await q.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)), `${ancho}/${modo}: sin desborde horizontal`);
      comprobar(errs.length === 0, `${ancho}/${modo}: sin errores ${errs.join(' | ')}`);
      await q.screenshot({ path: `${CAPTURAS}/uso-${modo}-${ancho}.png`, fullPage: true });
      await d.close();
    }
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nTODO BIEN');
process.exitCode = fallos.length ? 1 : 0;
