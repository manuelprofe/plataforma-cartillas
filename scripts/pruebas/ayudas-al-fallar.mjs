// Al fallar, el niño ve y oye una ayuda nueva; si vuelve a fallar, otra más concreta. Ninguna dice la respuesta.
// Revisa los datos de todas las cartillas y juega de verdad los cinco tipos de ejercicio y los juegos cortos.
// Uso: `npm run build`, luego `PUERTO=43xx node scripts/pruebas/ayudas-al-fallar.mjs`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const json = (r) => JSON.parse(readFileSync(r, 'utf8'));
const llano = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\d]+/gu, ' ').trim();

// ---------------------------------------------------------------- Datos
const catalogo = json('public/cartillas/repasos.json');
let n = 0;
const malos = [];
for (const [cartilla, temas] of Object.entries(catalogo)) for (const tema of temas) {
  for (const e of json(`public/cartillas/${cartilla}/repasos/${tema}.json`).ejercicios) {
    if (!e.opciones) continue;
    n++;
    if (!e.pista2 || llano(e.pista2) === llano(e.pista) || llano(e.pista2) === llano(e.pregunta) || !/^[^\p{L}\d]*[\p{Lu}\d]/u.test(e.pista2)) malos.push(`${cartilla}/${tema}/${e.id}`);
  }
}
comprobar(n > 1000 && malos.length === 0, `las ${n} preguntas de escoger y completar tienen dos ayudas distintas ${malos}`);
for (const c of ['espanol-0', 'matematicas-0']) {
  const sin = json(`public/cartillas/${c}/cartilla.json`).territorios.flatMap((t) => t.misiones).flatMap((m) => [
    ...(m.cuento?.preguntas ?? []).filter((q) => q.tipo === 'elegir' && q.pistas?.length !== 2).map((q) => q.dice),
    ...(m.plataformas ?? []).flatMap((p) => p.retos ?? []).filter((r) => !r.ver && r.pistas?.length !== 2).map((r) => r.dice),
  ]);
  comprobar(sin.length === 0, `${c}: los cuentos y juegos cortos traen sus propias ayudas ${sin}`);
}

// ---------------------------------------------------------------- Navegador
const servidor = await servir();
const navegador = await chromium.launch();
const abrir = async (ruta, ancho, alto, quieto = false) => {
  const pagina = await navegador.newPage({ viewport: { width: ancho, height: alto }, hasTouch: true, reducedMotion: quieto ? 'reduce' : 'no-preference' });
  pagina.errores = [];
  pagina.on('pageerror', (e) => pagina.errores.push(e.message));
  // Se anota lo que diría la voz, con su idioma.
  await pagina.addInitScript(() => {
    window.dicho = [];
    const s = { speak(u) { window.dicho.push([u.lang, u.text]); setTimeout(() => u.onend?.(new Event('end')), 5); }, cancel() {}, getVoices: () => [], addEventListener() {}, removeEventListener() {}, resume() {}, pause() {} };
    try { Object.defineProperty(window, 'speechSynthesis', { value: s }); } catch { /* ya definida */ }
  });
  await pagina.goto(new URL(ruta, URL_APP).href);
  await pagina.locator('.rep h2').waitFor();
  return pagina;
};
const mensaje = (p) => p.locator('.rep__mensaje').innerText();
// La ayuda puede salir en dos voces (español e inglés) y la grabada tarda un poco en llegar: se espera a que calle.
const oido = async (p) => {
  await p.waitForTimeout(900);
  for (let i = 0, n = -1; i < 8; i++) { const k = await p.evaluate(() => window.dicho.length); if (k > 0 && k === n) break; n = k; await p.waitForTimeout(700); }
  return p.evaluate(() => window.dicho.splice(0));
};

/** Un ejercicio de cada tipo, jugado con dos fallos seguidos. */
async function tipo(cartilla, tema, busca, nombre, ancho, alto) {
  const datos = json(`public/cartillas/${cartilla}/repasos/${tema}.json`);
  const p = await abrir(ancho > alto ? `/proyectar/${tema}/repaso?cartilla=${cartilla}` : `/repasar/${cartilla}/${tema}`, ancho, alto);
  const toca = (s) => p.evaluate((s) => document.querySelector(s)?.click(), s);
  for (const e of datos.ejercicios) {
    await p.waitForFunction((q) => document.querySelector('.rep h2')?.textContent === q && !document.querySelector('.rep__pie--bien'), e.pregunta);
    const errar = async () => {
      if (e.opciones) await p.locator(`[data-op]:not(:disabled):not([data-op="${e.correcta}"])`).first().click();
      else if (e.piezas) { for (const k of e.piezas.map((_, i) => i).reverse()) { const b = p.locator(`[data-pieza="${k}"]:not(:disabled)`); if (await b.count()) await b.click(); } }
      else { const libres = await p.locator('[data-a]:not(:disabled)').evaluateAll((l) => l.map((b) => b.dataset.a)); await p.locator(`[data-a="${libres[0]}"]`).click(); await oido(p); await p.locator(`[data-b="${libres[1]}"]`).click(); }
    };
    if (busca(e)) {
      await oido(p);
      await errar();
      const una = await mensaje(p), voz1 = await oido(p);
      await p.screenshot({ path: `${CAPTURAS}/ayuda-${nombre}-1.png` });
      comprobar(una === e.pista && voz1.map(([, t]) => llano(t)).join(' ') === llano(e.pista), `${nombre}: al primer fallo se ve y se oye la primera ayuda («${una}»)`);
      if (!e.opciones || e.opciones.length > 2) {
        await errar();
        const dos = await mensaje(p), voz2 = await oido(p);
        await p.waitForTimeout(300);
        await p.screenshot({ path: `${CAPTURAS}/ayuda-${nombre}-2.png` });
        const brillan = await p.locator('.rep__brilla').count();
        comprobar(dos && dos !== una && (e.opciones ? dos === e.pista2 : brillan === (e.piezas ? 1 : 2)), `${nombre}: al segundo fallo sale otra más concreta («${dos}»${e.opciones ? '' : `, brillan ${brillan}`})`);
        comprobar(voz2.map(([, t]) => llano(t)).join(' ') === llano(dos), `${nombre}: la segunda también se oye ${JSON.stringify(voz2)}`);
        if (cartilla.startsWith('ingles')) {
          const mal = [...voz1, ...voz2].filter(([i, t]) => (i.startsWith('en') ? !(una + dos).includes(`«${t}`) : /«/.test(t)));
          comprobar(mal.length === 0, `${nombre}: lo que va entre «» suena en inglés y el resto en español ${JSON.stringify([...voz1, ...voz2])}`);
        }
        const cabe = await p.evaluate(() => { const r = document.querySelector('.rep'), f = document.querySelector('.rep__pie').getBoundingClientRect(); return r.scrollHeight - r.clientHeight <= 1 && f.bottom <= innerHeight + 1 && document.documentElement.scrollWidth <= innerWidth; });
        comprobar(cabe, `${nombre}: con la ayuda todo sigue cabiendo en ${ancho}×${alto}`);
      }
      break;
    }
    if (e.opciones) await toca(`[data-op="${e.correcta}"]`);
    else if (e.piezas) for (let k = 0; k < e.piezas.length; k++) await toca(`[data-pieza="${k}"]:not(:disabled)`);
    else for (let k = 0; k < e.parejas.length; k++) { await toca(`[data-a="${k}"]`); await toca(`[data-b="${k}"]`); }
    await p.locator('.rep__btn--si').click();
  }
  comprobar(p.errores.length === 0, `${nombre}: sin errores ${p.errores}`);
  await p.close();
}

/** Juegos cortos: pedir la pista dos veces da dos ayudas distintas en todas sus preguntas. */
async function juego(cartilla, id, ancho, alto) {
  // Sin animación, para no esperar a que la tarjeta que brilla se quede quieta.
  const p = await abrir(`/jugar/${cartilla}/${id}?nino=${cartilla}.1`, ancho, alto, true);
  const iguales = [];
  let vistas = 0;
  for (let k = 0; k < 14 && !(await p.locator('.rep--fin').count()); k++) {
    const pista = p.locator('.rep__pie .rep__btn:not(.rep__btn--si)');
    if (await pista.count()) {
      await pista.click();
      const una = await mensaje(p);
      await pista.click();
      const dos = await mensaje(p);
      vistas++;
      if (!una || !dos || una === dos) iguales.push([una, dos]);
      if (vistas === 1) await p.screenshot({ path: `${CAPTURAS}/ayuda-${id}.png` });
      // Se resuelve a toques: opciones hasta acertar, piezas y parejas guiadas por lo que brilla.
      for (let v = 0; v < 40 && !(await p.locator('.rep__btn--si').count()); v++) {
        const op = p.locator('[data-op]:not(:disabled)');
        if (await op.count()) await op.first().click();
        else {
          if (!(await p.locator('.rep__brilla').count())) await pista.click();
          for (const b of await p.locator('.rep__brilla').all()) await b.click();
        }
      }
    }
    await p.locator('.rep__btn--si').click();
  }
  comprobar(vistas > 0 && iguales.length === 0 && (await p.locator('.rep--fin').count()) === 1, `${id}: ${vistas} preguntas con dos ayudas distintas, y siguiendo lo que brilla se llega al final ${JSON.stringify(iguales)}`);
  comprobar(p.errores.length === 0, `${id}: sin errores ${p.errores}`);
  await p.close();
}

try {
  await Promise.all([
    tipo('espanol-3', 'oracion', (e) => e.tipo === 'completar' && e.opciones.length > 2, 'completar', 390, 844),
    tipo('espanol-3', 'oracion', (e) => e.piezas && !e.junto, 'ordenar', 390, 844),
    tipo('espanol-1', 'rimas', (e) => e.junto, 'armar', 360, 640),
    tipo('matematicas-2', 'repartos', (e) => e.parejas, 'unir', 390, 844),
    tipo('ingles-3', 'consejos', (e) => e.tipo === 'escoger' && e.opciones.length > 2, 'ingles', 844, 390),
    tipo('ingles-0', 'juguetes', (e) => e.parejas, 'ingles-unir', 390, 844),
    tipo('ingles-2', 'deportes', (e) => e.junto, 'ingles-armar', 1366, 768),
    juego('espanol-0', 'renglon-saludos', 390, 844),
    juego('espanol-0', 'renglon-animales', 390, 844),
    juego('matematicas-0', 'cuadrito-formas', 390, 844),
    juego('matematicas-0', 'cuadrito-p2-numeros-2', 390, 844),
    juego('ingles-0', 'postal-hello', 390, 844),
    juego('ingles-3', json('public/cartillas/ingles-3/cartilla.json').territorios[0].misiones.find((m) => m.plantilla === 'escucha-atrapa')?.id ?? 'x', 390, 844),
  ]);
} finally {
  await navegador.close();
  servidor.kill?.();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
