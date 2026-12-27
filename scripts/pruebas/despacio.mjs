// «Despacio» (pedido de Manuel, 26 dic 2026): en las láminas y en el repaso la palabra se oye por sílabas y al final completa.
// También comprueba que la barra espaciadora la repita una sola vez, aunque el foco esté en un botón.
// Uso: npm run build && node scripts/pruebas/despacio.mjs
import { chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const servidor = await servir();
const navegador = await chromium.launch();

/** La voz del aparato se cambia por una que solo anota lo que le piden, y termina enseguida. */
async function abrir(ruta, ancho, alto) {
  const p = await navegador.newPage({ viewport: { width: ancho, height: alto }, hasTouch: true });
  p.on('pageerror', (e) => comprobar(false, `${ruta}: ${e.message}`));
  await p.addInitScript(() => {
    window.__dicho = [];
    const S = window.speechSynthesis;
    let va = 0;
    S.speak = (u) => { const n = va; window.__dicho.push([u.text, u.rate]); setTimeout(() => n === va && u.onend?.(new Event('end')), 30); };
    S.cancel = () => { va++; };
  });
  await p.goto(new URL(ruta, URL_APP).href);
  return p;
}
const oir = async (p, accion, ms = 2600) => { await p.evaluate(() => { window.__dicho = []; }); await accion(); await p.waitForTimeout(ms); return p.evaluate(() => window.__dicho); };

for (const [ancho, alto] of [[1280, 720], [390, 844]]) {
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
  await p.locator('.deck__btn--tortuga').focus();
  const e = await oir(p, () => p.keyboard.press(' '), 900);
  comprobar(e.filter(([t]) => t === e[0]?.[0]).length === 1, `lámina a ${ancho}: Espacio la repite una sola vez (${e.length} frases)`);
  comprobar(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `lámina a ${ancho}: los botones caben`);
  await p.screenshot({ path: `${CAPTURAS}/despacio-lamina-${ancho}.png` });
  await p.close();

  const r = await abrir('/proyectar/oracion/repaso?cartilla=espanol-3', ancho, alto);
  await r.locator('.rep__oir--tortuga').waitFor();
  const normal = await oir(r, () => r.locator('.rep__oir').first().click(), 700);
  const lento = await oir(r, () => r.locator('.rep__oir--tortuga').click(), 3500);
  console.log('   repaso:', lento.map(([t]) => t).join(' … '));
  comprobar(normal.length > 0 && lento.length > normal.length, `repaso a ${ancho}: la tortuga la dice en más pedazos que el altavoz`);
  comprobar(await r.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelector('.rep__oir--tortuga img').naturalWidth > 0), `repaso a ${ancho}: la tortuga se ve y cabe`);
  await r.screenshot({ path: `${CAPTURAS}/despacio-repaso-${ancho}.png` });
  await r.close();
}
await navegador.close();
servidor.kill?.();
console.log(fallos.length ? `\nFallas: ${fallos.length}` : '\nDespacio: todo bien');
process.exit(fallos.length ? 1 : 0);
