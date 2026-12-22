// Capturas de láminas y ejercicios de un tema. Uso: PUERTO=… node scripts/pruebas/repaso-capturas.mjs cartilla/tema ...
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS } from './comun.mjs';
const servidor = await servir(); const nav = await chromium.launch();
await Promise.all(process.argv.slice(2).map(async (x) => {
  const [c, t] = x.split('/');
  const p = await nav.newPage({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
  const lam = JSON.parse(readFileSync(`public/cartillas/${c}/materiales/${t}.json`, 'utf8')).materiales.find((m) => m.tipo === 'laminas');
  await p.goto(new URL(`/proyectar/${t}/${lam.id}?cartilla=${c}`, URL_APP).href);
  for (let k = 0; k < 3; k++) { await p.locator('.lamx').waitFor(); await p.waitForTimeout(500); await p.screenshot({ path: `${CAPTURAS}/repaso-${c}-${t}-lam${k}.png` }); await p.keyboard.press('ArrowRight'); }
  const { ejercicios } = JSON.parse(readFileSync(`public/cartillas/${c}/repasos/${t}.json`, 'utf8'));
  await p.goto(new URL(`/proyectar/${t}/repaso?cartilla=${c}`, URL_APP).href);
  for (const [n, e] of ejercicios.slice(0, 4).entries()) {
    await p.locator('.rep h2').waitFor(); await p.waitForTimeout(400); await p.screenshot({ path: `${CAPTURAS}/repaso-${c}-${t}-ej${n}.png` });
    const toca = (s) => p.evaluate((s) => document.querySelector(s)?.click(), s);
    if (e.opciones) await toca(`[data-op="${e.correcta}"]`); else if (e.piezas) for (let k = 0; k < e.piezas.length; k++) await toca(`[data-pieza="${k}"]:not(:disabled)`);
    else for (let k = 0; k < e.parejas.length; k++) { await toca(`[data-a="${k}"]`); await toca(`[data-b="${k}"]`); }
    await p.locator('.rep__btn--si').click();
  }
}));
await nav.close(); servidor.kill?.();
