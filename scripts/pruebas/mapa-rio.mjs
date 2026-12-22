// El Río Pamplonita (periodo 2): se ve bien, la cámara no se mete en las casas, se cruza por el puente
// tocando un lugar de la otra orilla y cambiar de mapa no deja memoria ocupada.
// Uso: `npm run build`, luego `PUERTO=4362 node scripts/pruebas/mapa-rio.mjs`.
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
  const nav = await chromium.launch();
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
const enMapa = (p, tipo) => p.waitForFunction((t) => window.motor.loadedMapKind === t && window.motor.city, tipo);
const LUGARES = ['muelle_pamplonita', 'mercado_ribera', 'puesto_salud_rio', 'plazoleta_puente', 'taller_barcas', 'escuela_ribera', 'casa_cuentos_rio', 'taller_acuarela', 'pista_karts', 'estadio_pueblo', 'patio_bloques', 'bolera_parque', 'hangar_avion', 'mirador_silabas', 'casa_musica', 'bosque_montana'];
const camaraLibre = () => {
  const m = window.motor;
  const { x, y, z } = m.camera.position;
  return !m.city.buildings.some((b) => b.collisionBoxes.some((c) => x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ && y < 4));
};

async function vistas(ancho, alto) {
  const { p, errores } = await abrir(ancho, alto, 2);
  await enMapa(p, 'rio');
  await p.waitForTimeout(2000);
  await p.screenshot({ path: `${CAPTURAS}/rio-inicio-${ancho}.png` });
  let libres = 0;
  for (const id of LUGARES) {
    await p.evaluate((i) => window.motor.goToBuilding(i, false), id);
    await p.waitForTimeout(250);
    if (await p.evaluate(camaraLibre)) libres++; else console.log('  cámara dentro de una casa en', id);
    await p.screenshot({ path: `${CAPTURAS}/rio-${id}-${ancho}.png` });
  }
  comprobar(libres === LUGARES.length, `${ancho}: la cámara queda fuera de las casas en los ${libres} de ${LUGARES.length} lugares`);
  for (const [n, x, z] of [['puente', 0, 4], ['puente-piedra', -26, 11], ['puente-guadua', 26, 11], ['loma', -14, -52], ['esquina', 50, 50]]) {
    await p.evaluate(([a, b]) => { const m = window.motor; m.playerPos.set(a, m.city.groundHeightAt(a, b), b); m.camYaw = m.camTargetYaw = 0; m.snapCameraImmediate(); }, [x, z]);
    await p.waitForTimeout(250);
    await p.screenshot({ path: `${CAPTURAS}/rio-${n}-${ancho}.png` });
  }
  comprobar(!errores.length, `${ancho}: sin errores (${errores.join(' | ')})`);
}

async function cruce() {
  const { p } = await abrir(390, 844, 2);
  await enMapa(p, 'rio');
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
  comprobar(r.quieta && (Math.abs(r.z) > 8.6 || Math.abs(r.x) < 3.2), `al tocar el agua para en suelo firme (${r.x.toFixed(1)}, ${r.z.toFixed(1)})`);
}

// Al terminar la última obligatoria del periodo 1 se celebra y se ofrece cruzar; también se vuelve por el cuaderno.
async function llegada() {
  const hechas = ['3-n1-mat-numeros-hasta-9999', '3-n1-mat-problemas-aditivos', '3-n1-esp-la-comunicacion', '3-n1-esp-el-narrador', '3-n1-esp-escribo-cuentos', '3-n1-ing-sintomas-salud', '3-n1-ing-prevencion-dengue', '3-n1-art-mandalas-simetricos'];
  const { p, errores } = await abrir(390, 844, 1, hechas);
  await enMapa(p, 'pueblo');
  await p.evaluate(() => window.motor.goToBuilding('iglesia_parque', true));
  await p.getByRole('button', { name: 'Jugar', exact: true }).first().click();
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
  const cruzar = p.getByRole('button', { name: 'Cruzar al Río Pamplonita' });
  await cruzar.waitFor();
  const tapado = await cruzar.evaluate((b) => { const r = b.getBoundingClientRect(); return !b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); });
  await p.screenshot({ path: `${CAPTURAS}/rio-tarjeta-390.png` });
  comprobar(!tapado, 'al terminar el periodo 1 sale la tarjeta y nada tapa «Cruzar al Río Pamplonita»');
  await cruzar.click();
  await enMapa(p, 'rio');
  await p.getByRole('button', { name: /Cuaderno/ }).first().click();
  await p.getByText('Lugares', { exact: true }).click();
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${CAPTURAS}/rio-cuaderno-390.png` });
  await p.getByRole('button', { name: 'Volver al Pueblo' }).click();
  await enMapa(p, 'pueblo');
  comprobar(!errores.length, `cruza al río y vuelve al pueblo por el cuaderno, sin errores (${errores.join(' | ')})`);
}

async function memoria() {
  const { p, errores } = await abrir(390, 844, 1);
  await enMapa(p, 'pueblo');
  await p.waitForTimeout(1500);
  const cambiar = async (per, tipo) => {
    await p.evaluate((n) => window.motor.setPeriodo(n), per);
    await enMapa(p, tipo);
    await p.waitForTimeout(900);
    return p.evaluate(() => ({ g: window.motor.renderer.info.memory.geometries, t: window.motor.renderer.info.memory.textures }));
  };
  const usos = [];
  for (let i = 0; i < 4; i++) { await cambiar(2, 'rio'); usos.push(await cambiar(1, 'pueblo')); }
  const [a, b] = [usos[1], usos[3]];
  comprobar(b.g <= a.g * 1.03 && b.t <= a.t + 2, `ir y volver no acumula memoria (${usos.map((u) => `${u.g}/${u.t}`).join(' → ')})`);
  comprobar(!errores.length, `sin errores al cambiar de mapa (${errores.join(' | ')})`);
}

const partes = { 'vistas 390': () => vistas(390, 844), 'vistas 1280': () => vistas(1280, 720), cruce, llegada, memoria };
const elegidas = Object.entries(partes).filter(([n]) => !process.env.SOLO || n.includes(process.env.SOLO));
await Promise.all(elegidas.map(([n, f]) => f().catch((e) => comprobar(false, `${n}: ${e.message.split('\n').slice(0, 3).join(' ')}`))));
await Promise.all(navs.map((n) => n.close()));
servidor.kill?.();
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nMapa del río: todo bien');
process.exit(fallos.length ? 1 : 0);
