// Prueba del armador de fichas en pantalla: papel, orientación, cantidad y vista previa = PDF.
// Uso: `npm run build`, luego `node scripts/pruebas/fichas-hoja.mjs`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const servidor = await servir();
const nav = await chromium.launch();
try {
  const c = await nav.newContext({ viewport: { width: 1400, height: 1000 }, serviceWorkers: 'block', locale: 'es-CO', acceptDownloads: true });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } }))]);
  await simularSupabase(c, async (u) => (u.pathname === '/rest/v1/rpc/mi_perfil' ? { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } } : undefined));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  await p.goto(new URL('/docente/fichas', URL_APP).href);
  // Abre con la ficha recomendada para el tema, y «hasta 20» en 1.° traza los números nuevos.
  await p.getByRole('button', { name: 'Matemáticas', exact: true }).first().click();
  await p.locator('button', { hasText: /^1\./ }).first().click();
  await p.locator('#ficha-paso-1 select, select').first().selectOption({ label: 'Números hasta 20' });
  await p.waitForFunction(() => /hasta 20/.test(document.querySelector('.fichas-recomendadas')?.textContent ?? ''));
  const [primera] = await p.locator('.fichas-recomendadas button').allInnerTexts();
  const activa = await p.locator('#ficha-paso-2 [aria-pressed="true"]').allInnerTexts();
  comprobar(activa.some((t) => t.trim() === primera.trim()), `abre con la primera recomendada (${primera})`);
  await p.locator('#ficha-paso-2 button', { hasText: 'Trazar números' }).first().click();
  comprobar((await p.locator('[aria-label="Rango de números"] [aria-pressed="true"]').innerText()) === '11 al 20', '1.°, números hasta 20: traza del 11 al 20');
  await p.getByRole('button', { name: 'Matemáticas', exact: true }).first().click();
  await p.getByRole('button', { name: 'Transición', exact: true }).first().click();
  await p.locator('#ficha-paso-2 button', { hasText: 'Secuencia numérica' }).last().click();
  await p.waitForSelector('.ficha-vista__lienzo');
  const ancho = () => p.evaluate(() => { const l = document.querySelector('.ficha-vista__lienzo'); return [l.width, l.height]; });
  const caja = async (formato) => {
    const [d] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Descargar PDF' }).first().click()]);
    const ruta = await d.path();
    const m = /\/MediaBox \[0 0 (\d+) (\d+)\]/.exec(readFileSync(ruta, 'latin1'));
    return m ? [Number(m[1]), Number(m[2])] : null;
  };
  const dim = async () => { await p.waitForTimeout(500); return ancho(); };

  let [w, h] = await dim();
  comprobar(w === 1275 && h === 1650, `carta vertical: vista previa ${w}×${h}`);
  const n0 = Number(await p.locator('.fichas-cantidad__valor').textContent());
  comprobar(n0 >= 4, `la cantidad se ajusta sola para llenar la hoja (${n0} secuencias)`);
  const c0 = await caja();
  comprobar(c0 && c0[0] === 612 && c0[1] === 792, `PDF carta vertical 612×792 (${c0})`);

  await p.getByRole('button', { name: /^Oficio/ }).click();
  [w, h] = await dim();
  comprobar(w === 1275 && h === 1950, `oficio vertical: vista previa ${w}×${h}`);
  const n1 = Number(await p.locator('.fichas-cantidad__valor').textContent());
  comprobar(n1 > n0, `en oficio caben más ejercicios (${n0} → ${n1})`);
  const c1 = await caja();
  comprobar(c1 && c1[0] === 612 && c1[1] === 936, `PDF oficio 612×936 (${c1})`);

  await p.getByRole('button', { name: /^A4/ }).click();
  await p.getByRole('button', { name: /^Horizontal/ }).click();
  [w, h] = await dim();
  comprobar(w === 1754 && Math.abs(h - 1240) <= 1, `A4 horizontal: vista previa ${w}×${h}`);

  await p.getByRole('button', { name: /^2 iguales/ }).click();
  await p.getByRole('button', { name: /^Carta/ }).click();
  [w, h] = await dim();
  comprobar(w === 1650 && h === 1275, `2 por hoja en carta horizontal: ${w}×${h}`);

  // La cantidad manual se respeta y "Llenar la hoja" la devuelve
  await p.getByRole('button', { name: 'Quitar uno' }).click();
  await p.waitForTimeout(300);
  const nm = Number(await p.locator('.fichas-cantidad__valor').textContent());
  await p.getByRole('button', { name: 'Llenar la hoja' }).click();
  await p.waitForTimeout(300);
  const nl = Number(await p.locator('.fichas-cantidad__valor').textContent());
  comprobar(nl === nm + 1, `quitar uno baja la cantidad y "Llenar la hoja" la restaura (${nm} → ${nl})`);
  comprobar(errores.length === 0, `sin errores de página ${errores.slice(0, 2)}`);
} finally { await nav.close(); servidor.kill(); }
if (fallos.length) { console.log(`\n${fallos.length} fallas`); process.exit(1); }
console.log('\nTodo bien: papel, orientación, cantidad y vista previa del armador de fichas.');
