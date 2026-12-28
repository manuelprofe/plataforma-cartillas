// Los mapas con agua (río, periodo 2; bosque, periodo 3; páramo, periodo 4): se ven bien, la cámara no se mete en las casas, se cruza por el puente
// tocando un lugar de la otra orilla y cambiar de mapa no deja memoria ocupada.
// Uso: `npm run build`, luego `PUERTO=4362 node scripts/pruebas/mapa-rio.mjs` (MAPA=bosque para el otro; SOLO=cruce para una parte).
import { chromium, servir, URL_APP, CAPTURAS, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const RUIDO = /Failed to load resource|ERR_|GPU stall|WebGL|GL Driver|swiftshader|THREE/i;
const ANA = '00000000-0000-0000-0000-00000000aaaa';
const servidor = await servir();
const navs = [];

// El motor vive dentro de React: se busca en sus referencias para no abrirle una puerta al juego publicado.
const buscarMotor = () => {
  const raiz = document.getElementById('root');
  const cola = [raiz[Object.keys(raiz).find((k) => k.startsWith('__reactContainer'))]];
  while (cola.length) {
    const f = cola.shift();
    if (!f) continue;
    for (let h = f.memoizedState; h && typeof h === 'object' && 'next' in h; h = h.next) {
      const v = h.memoizedState?.current;
      if (v?.renderer && v?.playerPos) { window.motor = v; return true; }
    }
    cola.push(f.child, f.sibling);
  }
  return false;
};

async function abrir(ancho, alto, periodo, hechas = []) {
  const nav = await chromium.launch({ channel: 'chromium', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--mute-audio'] });
  navs.push(nav);
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await simularSupabase(c);
  await c.addInitScript(([id, per, hechas]) => {
    if (sessionStorage.sembrado) return;
    sessionStorage.sembrado = '1';
    localStorage.setItem('pc_perfiles_v1', JSON.stringify([{ id, apodo: 'Ana', avatar: 'tavi', grupo: 'A', cartilla: 'espanol-3', materias: ['espanol-3'], codigo: 'ABCDE', tareas: [] }]));
    localStorage.setItem('pc_nino_activo_v1', id);
    localStorage.setItem(`cuaderno_goma_v2_code_plataforma-${id}_periodos_v4`, JSON.stringify({ ciudadPeriodo: per }));
    localStorage.setItem(`cuaderno_goma_v2_code_plataforma-${id}`, JSON.stringify(hechas));
  }, [ANA, periodo, hechas]);
  const p = await c.newPage();
  p.setDefaultTimeout(30000);
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !RUIDO.test(m.text()) && errores.push(m.text()));
  await p.goto(new URL('/mundo/', URL_APP).href);
  await p.getByRole('button', { name: 'Volver a mi casa' }).waitFor();
  await p.waitForFunction(buscarMotor);
  return { p, errores };
}
const MAPA = process.env.MAPA ?? 'rio';
const { periodo: P, orilla: ORILLA, lugares: LUGARES, vistas: VISTAS } = {
  rio: { periodo: 2, orilla: 8.6, lugares: ['muelle_pamplonita', 'mercado_ribera', 'puesto_salud_rio', 'plazoleta_puente', 'taller_barcas', 'escuela_ribera', 'casa_cuentos_rio', 'taller_acuarela', 'pista_karts', 'estadio_pueblo', 'patio_bloques', 'bolera_parque', 'hangar_avion', 'mirador_silabas', 'casa_musica', 'bosque_montana'], vistas: [['puente', 0, 4], ['puente-piedra', -26, 11], ['puente-guadua', 26, 11], ['esquina', 50, 50]] },
  bosque: { periodo: 3, orilla: 6, lugares: ['bosque_montana', 'mirador_silabas', 'escuela_vereda', 'taller_hojas', 'hangar_avion', 'cabana_cuentos', 'casa_musica', 'rio_pamplonita', 'mercado_vereda', 'puesto_salud_bosque', 'refugio_guardabosques', 'taller_madera', 'pista_karts', 'estadio_pueblo', 'patio_bloques', 'bolera_parque'], vistas: [['puente', 0, 4], ['vereda', -26, 30], ['loma', 24, -30], ['esquina', 50, 50]] },
  paramo: { periodo: 4, orilla: 5, lugares: ['mirador_silabas', 'casa_agua_paramo', 'bosque_montana', 'escuela_paramo', 'cabana_leyendas', 'taller_telar', 'casa_musica', 'hangar_avion', 'pista_karts', 'rio_pamplonita', 'mercado_paramo', 'taller_piedra', 'puesto_salud_paramo', 'estadio_pueblo', 'patio_bloques', 'bolera_parque'], vistas: [['pasarela', 0, 4], ['laguna', -20, 9], ['mirador', 0, -14], ['esquina', 50, 50]] },
}[MAPA];
const enMapa = (p, tipo) => p.waitForFunction((t) => window.motor.loadedMapKind === t && window.motor.city, tipo);
const camaraLibre = () => {
  const m = window.motor;
  const { x, y, z } = m.camera.position;
  return !m.city.buildings.some((b) => b.collisionBoxes.some((c) => x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ && y < 4));
};

async function vistas(ancho, alto) {
  const { p, errores } = await abrir(ancho, alto, P);
  await enMapa(p, MAPA);
  await p.waitForTimeout(2000);
  await p.screenshot({ path: `${CAPTURAS}/${MAPA}-inicio-${ancho}.png` });
  let libres = 0;
  for (const id of LUGARES) {
    await p.evaluate((i) => window.motor.goToBuilding(i, false), id);
    await p.waitForTimeout(250);
    if (await p.evaluate(camaraLibre)) libres++; else console.log('  cámara dentro de una casa en', id);
    await p.screenshot({ path: `${CAPTURAS}/${MAPA}-${id}-${ancho}.png` });
  }
  comprobar(libres === LUGARES.length, `${ancho}: la cámara queda fuera de las casas en los ${libres} de ${LUGARES.length} lugares`);
  for (const [n, x, z] of VISTAS) {
    await p.evaluate(([a, b]) => { const m = window.motor; m.playerPos.set(a, m.city.groundHeightAt(a, b), b); m.camYaw = m.camTargetYaw = 0; m.snapCameraImmediate(); }, [x, z]);
    await p.waitForTimeout(250);
    await p.screenshot({ path: `${CAPTURAS}/${MAPA}-${n}-${ancho}.png` });
  }
  comprobar(!errores.length, `${ancho}: sin errores (${errores.join(' | ')})`);
}

async function cruce() {
  const { p } = await abrir(390, 844, P);
  await enMapa(p, MAPA);
  const r = await p.evaluate(async () => {
    const m = window.motor;
    // Se adelanta el motor a mano: así no depende de qué tan rápido dibuje este computador.
    m.setPaused(false);
    const V = m.playerPos.constructor;
    const correr = (seg) => { let puente = false; for (let t = 0; t < seg * 30 && m.tapTarget; t++) { m.updatePlayer(1 / 30, t / 30); if (Math.abs(m.playerPos.z) < 5) puente = true; } return puente; };
    m.playerPos.set(-34, 0, 39);
    m.tapTarget = new V(34, 0, -40.8);
    const puente = correr(20);
    const llego = Math.hypot(m.playerPos.x - 34, m.playerPos.z + 40.8);
    m.playerPos.set(-10, 0, 13);
    m.tapTarget = new V(-10, 0, 0);
    correr(5);
    return { llego, puente, quieta: !m.tapTarget, x: m.playerPos.x, z: m.playerPos.z };
  });
  comprobar(r.puente && r.llego < 1.5, `al tocar un lugar de la otra orilla cruza por el puente y llega (${r.llego.toFixed(1)} m)`);
  comprobar(r.quieta && (Math.abs(r.z) > ORILLA || Math.abs(r.x) < 3.2), `al tocar el agua para en suelo firme (${r.x.toFixed(1)}, ${r.z.toFixed(1)})`);
}

// Al terminar la última obligatoria del periodo 1 se celebra y se ofrece cruzar; también se vuelve por el cuaderno.
const HECHAS_P1 = ['3-n1-mat-numeros-hasta-9999', '3-n1-mat-problemas-aditivos', '3-n1-esp-la-comunicacion', '3-n1-esp-el-narrador', '3-n1-esp-escribo-cuentos', '3-n1-ing-sintomas-salud', '3-n1-ing-prevencion-dengue', '3-n1-art-mandalas-simetricos', '3-n1-art-fracciones-sonoras'];
const HECHAS_P2 = ['g3-n2-mat-multiplicacion', 'g3-n2-mat-division', 'g3-n2-esp-comprension-oracion', 'g3-n2-esp-oracion-y-partes', 'g3-n2-esp-mitos-leyendas', 'g3-n2-ing-duties-and-rules', 'g3-n2-ing-telling-time-routines', 'g3-n2-art-bailes-regional-planimetria'];
const HECHAS_P3 = ['3-n3-mat-fracciones', '3-n3-mat-medir-estimar', '3-n3-esp-diptongo-hiato', '3-n3-esp-ortografia', '3-n3-esp-poesia', '3-n3-ing-cuido-ciudad', '3-n3-art-cualidades-sonido'];

// Al terminar la última obligatoria del periodo anterior sale la tarjeta que lleva a este mapa.
async function llegada() {
  const antes = {
    rio: { periodo: 1, mapa: 'pueblo', lugar: 'iglesia_parque', hechas: HECHAS_P1.slice(0, -1), ir: 'Cruzar al Río Pamplonita', volver: 'Volver al Pueblo' },
    bosque: { periodo: 2, mapa: 'rio', lugar: 'plazoleta_puente', hechas: [...HECHAS_P1, ...HECHAS_P2], ir: 'Subir al Bosque de Montaña', volver: 'Ir al Río Pamplonita' },
    paramo: { periodo: 3, mapa: 'bosque', lugar: 'taller_hojas', hechas: [...HECHAS_P1, ...HECHAS_P2, 'g3-n2-art-teatro-kamishibai', ...HECHAS_P3], ir: 'Subir al Páramo de Santurbán', volver: 'Bajar al Bosque de Montaña' },
  }[MAPA];
  const { p, errores } = await abrir(390, 844, antes.periodo, antes.hechas);
  await enMapa(p, antes.mapa);
  await p.evaluate((l) => window.motor.goToBuilding(l, true), antes.lugar);
  await p.getByRole('button', { name: /^Jugar / }).first().click();
  const completar = () => {
    const raiz = document.getElementById('root');
    const cola = [raiz[Object.keys(raiz).find((k) => k.startsWith('__reactContainer'))].stateNode.current];
    while (cola.length) {
      const f = cola.shift();
      if (!f) continue;
      const q = f.memoizedProps;
      if (q?.onCompletar && q?.mision) { q.onCompletar(q.mision); return true; }
      cola.push(f.child, f.sibling);
    }
    return false;
  };
  await p.waitForFunction(completar);
  const cruzar = p.getByRole('button', { name: antes.ir });
  await cruzar.waitFor();
  const tapado = await cruzar.evaluate((b) => { const r = b.getBoundingClientRect(); return !b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); });
  await p.screenshot({ path: `${CAPTURAS}/${MAPA}-tarjeta-390.png` });
  comprobar(!tapado, `al terminar el periodo ${antes.periodo} sale la tarjeta y nada tapa «${antes.ir}»`);
  await cruzar.click();
  await enMapa(p, MAPA);
  await p.getByRole('button', { name: /Cuaderno/ }).first().click();
  await p.getByText('Lugares', { exact: true }).click();
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${CAPTURAS}/${MAPA}-cuaderno-390.png` });
  await p.getByRole('button', { name: antes.volver }).click();
  await enMapa(p, antes.mapa);
  comprobar(!errores.length, `llega al mapa nuevo y vuelve al anterior por el cuaderno, sin errores (${errores.join(' | ')})`);
}

// Un niño sin datos, uno que cambia de idea rápido y uno que entra y sale de los juegos del mapa.
async function tropiezos() {
  const { p, errores } = await abrir(390, 844, 1);
  await enMapa(p, 'pueblo');
  await p.evaluate(() => { window.motor.setPeriodo(2); window.motor.setPeriodo(3); window.motor.setPeriodo(1); });
  await p.waitForTimeout(2500);
  const r = await p.evaluate(() => [window.motor.loadedMapKind, window.motor.currentPeriodo]);
  comprobar(r[0] === 'pueblo' && r[1] === 1, `cambiar de idea mientras baja un mapa no los mezcla (${r})`);
  comprobar(!errores.length, `sin errores (${errores.join(' | ')})`);
}
async function sinInternet() {
  const { p } = await abrir(390, 844, 1, HECHAS_P1);
  await enMapa(p, 'pueblo');
  await p.route(/ribera-/, (x) => x.abort());
  await p.getByRole('button', { name: /Cuaderno/ }).first().click();
  await p.getByText('Lugares', { exact: true }).click();
  await p.getByRole('button', { name: 'Ir al Río Pamplonita' }).click();
  await p.getByText('Ese mapa necesita internet').first().waitFor();
  await p.screenshot({ path: `${CAPTURAS}/sin-internet-390.png` });
  await p.waitForTimeout(600);
  const r = await p.evaluate(() => [window.motor.loadedMapKind, window.motor.currentPeriodo, window.motor.paused, JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.endsWith('_periodos_v4')))).ciudadPeriodo]);
  comprobar(r.join() === 'pueblo,1,false,1', `sin internet avisa y el niño sigue jugando donde estaba (${r})`);
}
async function juegos() {
  const { p, errores } = await abrir(390, 844, P);
  await enMapa(p, MAPA);
  for (const id of ['mirador_silabas', 'casa_musica', 'bosque_montana']) {
    await p.evaluate((i) => window.motor.goToBuilding(i, false), id);
    await p.getByRole('button', { name: /^Jugar / }).first().click();
    const salir = p.getByRole('button', { name: /Volver al cuaderno|Volver al taller|Volver a misiones|Cerrar minijuego/ }).first();
    await salir.waitFor();
    await salir.click();
    await p.waitForFunction(() => !window.motor.paused);
    const d = await p.evaluate((i) => { const m = window.motor; const b = m.city.buildings.find((x) => x.edificio.id === i).edificio.puntoLlegada; return Math.hypot(m.playerPos.x - b.x, m.playerPos.z - b.z); }, id);
    comprobar(d < 1 && (await p.evaluate(() => window.motor.loadedMapKind)) === MAPA, `${id}: se juega y se vuelve a su puerta en el mismo mapa`);
  }
  comprobar(!errores.length, `juegos sin errores (${errores.join(' | ')})`);
}

async function memoria() {
  const { p, errores } = await abrir(390, 844, 1);
  await enMapa(p, 'pueblo');
  await p.waitForTimeout(1500);
  const cambiar = async (per, tipo) => {
    await p.evaluate((n) => window.motor.setPeriodo(n), per);
    await enMapa(p, tipo);
    await p.waitForTimeout(900);
    return p.evaluate(() => ({ g: window.motor.renderer.info.memory.geometries, t: window.motor.renderer.info.memory.textures, i: window.instancias }));
  };
  await p.evaluate(() => {
    // Las posiciones de árboles y piedras no salen en `info.memory`: se cuentan los buffers de la tarjeta gráfica.
    const gl = window.motor.renderer.getContext();
    window.instancias = 0;
    const [crear, borrar] = [gl.createBuffer.bind(gl), gl.deleteBuffer.bind(gl)];
    gl.createBuffer = () => { window.instancias++; return crear(); };
    gl.deleteBuffer = (b) => { window.instancias--; borrar(b); };
  });
  const usos = [];
  for (let i = 0; i < 4; i++) { await cambiar(P, MAPA); usos.push(await cambiar(1, 'pueblo')); }
  const [a, b] = [usos[1], usos[3]];
  comprobar(b.g <= a.g * 1.03 && b.t <= a.t + 2 && b.i <= a.i + 4, `ir y volver no acumula memoria (${usos.map((u) => `${u.g}/${u.t}/${u.i}`).join(' → ')})`);
  comprobar(!errores.length, `sin errores al cambiar de mapa (${errores.join(' | ')})`);
}

const partes = { 'vistas 390': () => vistas(390, 844), 'vistas 1280': () => vistas(1280, 720), cruce, llegada, tropiezos, sinInternet, juegos, memoria };
const elegidas = Object.entries(partes).filter(([n]) => !process.env.SOLO || n.includes(process.env.SOLO));
// De a una: varios mundos 3D a la vez se quitan la tarjeta gráfica y fallan por espera.
for (const [n, f] of elegidas) await f().catch((e) => comprobar(false, `${n}: ${e.message.split('\n').slice(0, 3).join(' ')}`));
await Promise.all(navs.map((n) => n.close()));
servidor.kill?.();
console.log(fallos.length ? `\n${fallos.length} FALLAS` : `\nMapa (${MAPA}): todo bien`);
process.exit(fallos.length ? 1 : 0);
