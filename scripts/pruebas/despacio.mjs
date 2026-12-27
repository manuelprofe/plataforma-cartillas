// «Despacio» (pedido de Manuel, 26 dic 2026): en las láminas y en el repaso la palabra se oye por sílabas y al final completa.
// También comprueba que la palabra se vaya marcando mientras suena (pedido de Manuel, 27 dic 2026) sin cambiar de tamaño, y
// que la barra espaciadora la repita una sola vez, aunque el foco esté en un botón.
// Uso: npm run build && node scripts/pruebas/despacio.mjs
import { chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const servidor = await servir();
const navegador = await chromium.launch();

/** La voz del aparato se cambia por una que solo anota lo que le piden, y termina enseguida. */
async function abrir(ruta, ancho, alto, conGrabadas = false) {
  const p = await navegador.newPage({ viewport: { width: ancho, height: alto }, hasTouch: true, serviceWorkers: 'block' });
  p.on('pageerror', (e) => comprobar(false, `${ruta}: ${e.message}`));
  await p.addInitScript(() => {
    window.__dicho = [];
    const S = window.speechSynthesis;
    let va = 0;
    S.speak = (u) => { const n = va; window.__dicho.push([u.text, u.rate]); setTimeout(() => n === va && u.onend?.(new Event('end')), 30); };
    S.cancel = () => { va++; };
    // Se cuenta desde el toque mismo: lo que venía sonando de antes no es respuesta a ese botón.
    for (const e of ['click', 'keydown']) window.addEventListener(e, () => { window.__dicho = []; }, true);
  });
  // Sin las voces grabadas en español se comprueba el respaldo; con ellas, que suenen en vez de la voz del aparato.
  if (!conGrabadas) await p.route('**/voz-es/**', (r) => r.abort());
  await p.goto(new URL(ruta, URL_APP).href);
  return p;
}
const oir = async (p, accion, ms = 2600) => { await p.evaluate(() => { window.__dicho = []; }); await accion(); await p.waitForTimeout(ms); return p.evaluate(() => window.__dicho); };
/** Lo que se va marcando en la palabra mientras suena, y si la palabra cambió de tamaño. */
const PALABRA = '.deck__palabra, .lamx__palabra, .rep__pregunta h2';
const mirarMarca = (p) => p.evaluate((cual) => {
  const palabra = document.querySelector(cual);
  const medida = () => { const c = palabra.getBoundingClientRect(); return `${Math.round(c.width)}x${Math.round(c.height)}`; };
  window.__marcas = []; window.__medidas = new Set([medida()]);
  const mira = () => {
    const m = (palabra.querySelector('.suena-ahora') ?? document.querySelector('.rep__frase .suena-ahora'))?.textContent ?? '';
    if (window.__marcas.at(-1) !== m) { window.__marcas.push(m); window.__medidas.add(medida()); }
    window.__mira = requestAnimationFrame(mira);
  };
  cancelAnimationFrame(window.__mira); mira();
}, PALABRA);
const marcas = (p) => p.evaluate((cual) => ({ marcas: window.__marcas.filter(Boolean), alFinal: window.__marcas.at(-1), medidas: [...window.__medidas], palabra: [cual, '.rep__frase'].map((c) => document.querySelector(c)?.textContent ?? '').join(' ').trim() }), PALABRA);

/** La marca avanza por pedazos de la palabra, se quita al terminar y no mueve la letra. */
function revisarMarca(m, donde) {
  console.log(`   marca ${donde}:`, m.marcas.join(' · '));
  comprobar(m.marcas.length > 1 && m.marcas.every((x) => m.palabra.toLowerCase().includes(x.trim().toLowerCase())), `${donde}: la palabra se marca por pedazos mientras suena`);
  comprobar(m.alFinal === '' && m.medidas.length === 1, `${donde}: la marca se quita al final y la palabra no se mueve (${m.medidas.join(', ')})`);
}

// Cada caso va en su página, todos a la vez.
const espanol = async ([ancho, alto]) => {
  const p = await abrir('/proyectar/oracion?cartilla=espanol-3', ancho, alto);
  await p.locator('a.tarjeta-t', { hasText: 'Láminas' }).click();
  await p.locator('.deck__btn--tortuga').waitFor();
  const largas = async () => {
    for (let k = 0; k < 8; k++) {
      const d = await oir(p, () => p.locator('.deck__btn--tortuga').click());
      if (d.length > 2) return d;
      await p.locator('.deck__btn[aria-label="Siguiente"]').click();
    }
    return [];
  };
  const d = await largas();
  console.log('   lámina:', d.map(([t]) => t).join(' … '));
  comprobar(d.length > 2 && d.every(([, r]) => r < 0.8), `lámina a ${ancho}: «Despacio» la dice por partes`);
  comprobar(d.slice(0, -1).map(([t]) => t).join('').toLowerCase() === d.at(-1)?.[0].replace(/\s/g, '').toLowerCase(), `lámina a ${ancho}: las sílabas completan la palabra y termina diciéndola entera`);
  await mirarMarca(p);
  await oir(p, () => p.locator('.deck__btn--tortuga').click());
  revisarMarca(await marcas(p), `lámina a ${ancho}`);
  await p.locator('.deck__btn--tortuga').focus();
  const e = await oir(p, () => p.keyboard.press(' '), 900);
  comprobar(e.filter(([t]) => t === e[0]?.[0]).length === 1, `lámina a ${ancho}: Espacio la repite una sola vez (${e.length} frases)`);
  comprobar(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `lámina a ${ancho}: los botones caben`);
  await p.screenshot({ path: `${CAPTURAS}/despacio-lamina-${ancho}.png` });
  await p.close();

  const r = await abrir('/proyectar/oracion/repaso?cartilla=espanol-3', ancho, alto);
  await r.locator('.rep__oir--tortuga').waitFor();
  const normal = await oir(r, () => r.locator('.rep__oir').first().click(), 700);
  await mirarMarca(r);
  const lento = await oir(r, () => r.locator('.rep__oir--tortuga').click(), 3500);
  revisarMarca(await marcas(r), `repaso a ${ancho}`);
  console.log('   repaso:', lento.map(([t]) => t).join(' … '));
  comprobar(normal.length > 0 && lento.length > normal.length, `repaso a ${ancho}: la tortuga la dice en más pedazos que el altavoz`);
  comprobar(await r.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelector('.rep__oir--tortuga img').naturalWidth > 0), `repaso a ${ancho}: la tortuga se ve y cabe`);
  await r.screenshot({ path: `${CAPTURAS}/despacio-repaso-${ancho}.png` });
  await r.close();
};
// Inglés: la tortuga pone la grabación de la profe (no la voz del aparato) y, si no llega, la dice el aparato.
const ingles = async (conRed) => {
  const p = await abrir('/proyectar/iguales?cartilla=ingles-5', 390, 844);
  if (!conRed) await p.route('**/voz-lenta/**', (r) => r.abort());
  await p.evaluate(() => {
    window.__grabado = [];
    const pone = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      const anota = { src: this.src, ritmo: this.playbackRate, tono: this.preservesPitch, termino: false };
      window.__grabado.push(anota);
      this.addEventListener('ended', () => { anota.termino = true; }, { once: true });
      return pone.call(this);
    };
  });
  await p.locator('a.tarjeta-t', { hasText: 'Láminas' }).click();
  await p.locator('.deck__btn--tortuga').waitFor();
  const oido = async () => {
    for (let k = 0; k < 6; k++) {
      await p.evaluate(() => { window.__grabado = []; });
      const dicho = await oir(p, () => p.locator('.deck__btn--tortuga').click(), 4500);
      const grabado = (await p.evaluate(() => window.__grabado)).filter((g) => g.src.includes('/voz-lenta/en/'));
      if (grabado.length) return { dicho, grabado };
      await p.locator('.deck__btn[aria-label="Siguiente"]').click();
    }
    return { dicho: [], grabado: [] };
  };
  const { dicho, grabado } = await oido();
  console.log(`   inglés ${conRed ? 'con red' : 'sin red'}:`, JSON.stringify(grabado.map((g) => [g.src.split('/').pop(), g.ritmo, g.termino])), dicho.map(([x]) => x).join(' … '));
  if (conRed) {
    comprobar(grabado.length > 0 && grabado[0].termino && dicho.length === 0, 'inglés: suena la grabación lenta hasta el final, sin la voz del aparato');
    comprobar(grabado.every((g) => g.ritmo > 0.88 && g.ritmo < 1 && g.tono), 'inglés: la grabación va apenas más despacio y con el mismo tono');
    await mirarMarca(p);
    await oir(p, () => p.locator('.deck__btn--tortuga').click(), 4500);
    revisarMarca(await marcas(p), 'inglés');
    await p.locator('.deck__btn--tortuga').click();
    await p.locator('.suena-ahora').first().waitFor();
    await p.waitForTimeout(350);
    await p.screenshot({ path: `${CAPTURAS}/despacio-ingles-marca.png` });
  } else comprobar(dicho.length > 0, 'inglés sin red: la dice la voz del aparato');
  await p.close();
};
// Español con la voz grabada de una profe: el altavoz la pone en vez de la voz del aparato, y la tortuga termina con ella.
const grabadasEspanol = async () => {
  const p = await abrir('/proyectar/oracion?cartilla=espanol-3', 390, 844, true);
  await p.evaluate(() => {
    const pone = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { if (this.src.startsWith('blob:')) { const a = { dura: 0 }; window.__blobs.push(a); this.addEventListener('ended', () => { a.dura = this.duration; }, { once: true }); } return pone.call(this); };
    window.__blobs = [];
  });
  await p.locator('a.tarjeta-t', { hasText: 'Láminas' }).click();
  await p.locator('.deck__btn--tortuga').waitFor();
  await p.waitForTimeout(1500);
  const probar = async (boton, ms) => {
    await p.evaluate(() => { window.__blobs = []; });
    const dicho = await oir(p, () => p.locator(boton).click(), ms);
    return { dicho: dicho.map(([t]) => t), blobs: await p.evaluate(() => window.__blobs.map((b) => b.dura)) };
  };
  let conVoz = 0, vistas = 0, tortuga;
  for (let k = 0; k < 8; k++) {
    const palabra = await p.locator('.deck__palabra, .lamx__palabra').first().textContent({ timeout: 800 }).catch(() => '');
    if (palabra) {
      const n = await probar('.deck__btn--primario', 1700);
      vistas += 1;
      if (n.blobs.length && !n.dicho.includes(palabra)) conVoz += 1;
      console.log('   grabada:', palabra, JSON.stringify(n));
      if (!tortuga && n.blobs.length) tortuga = { palabra, ...(await probar('.deck__btn--tortuga', 4500)) };
    }
    const sigue = p.locator('.deck__btn[aria-label="Siguiente"]');
    if (await sigue.isDisabled()) break;
    await sigue.click();
  }
  console.log('   tortuga:', JSON.stringify(tortuga));
  comprobar(vistas > 0 && conVoz === vistas, `español: ${conVoz} de ${vistas} palabras suenan con la voz grabada`);
  comprobar(tortuga?.blobs.length === 1 && tortuga.blobs[0] > 0.3 && !tortuga.dicho.includes(tortuga.palabra), 'español: la tortuga dice las sílabas y termina con la palabra grabada');
  await p.close();
};
// El repaso en inglés mezcla los dos idiomas en la pregunta: lo que va entre comillas se marca ahí.
const repasoIngles = async () => {
  const p = await abrir('/proyectar/iguales/repaso?cartilla=ingles-5', 390, 844);
  await p.locator('.rep__oir--tortuga').waitFor();
  await mirarMarca(p);
  const dicho = await oir(p, () => p.locator('.rep__oir--tortuga').click(), 9000);
  console.log('   repaso inglés:', dicho.map(([x]) => x).join(' … '));
  revisarMarca(await marcas(p), 'repaso en inglés');
  await p.locator('.rep__oir--tortuga').click();
  await p.locator('.suena-ahora', { hasText: 'noi' }).waitFor().catch(() => {});
  await p.screenshot({ path: `${CAPTURAS}/despacio-repaso-ingles-marca.png` });
  await p.close();
};
await Promise.all([repasoIngles(), grabadasEspanol(), espanol([1280, 720]), espanol([390, 844]), ingles(true), ingles(false)]);
await navegador.close();
servidor.kill?.();
console.log(fallos.length ? `\nFallas: ${fallos.length}` : '\nDespacio: todo bien');
process.exit(fallos.length ? 1 : 0);
