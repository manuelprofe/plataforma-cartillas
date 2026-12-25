// Papel: abre cada material para imprimir y mide si cabe en su hoja (media carta o carta), en las 24
// cartillas. Lo que se pasa del pie queda cortado sin avisar, y por eso nadie lo nota en pantalla.
// Uso: `npm run build`, luego `node scripts/pruebas/papel.mjs 1/4 [ficha-1,prueba,…]` (y 2/4, 3/4, 4/4 al
// mismo tiempo, cada una con su PUERTO). SOLO=ingles-4/chatarra mira un tema; ROMPER=1 comprueba que avisa.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';
const [parte, tipos = 'ficha-1,ficha-2,prueba,caritas,casa,decir'] = [process.argv[2] ?? '1/1', ...process.argv.slice(3)]; const [a, b] = parte.split('/').map(Number);
const url = (r) => new URL(r, URL_APP).href; const T = tipos.split(','); const cola = [];
for (const c of readdirSync('public/cartillas')) { const f = `public/cartillas/${c}/materiales/indice.json`; if (!existsSync(f)) continue; for (const t of JSON.parse(readFileSync(f, 'utf8')).temas) cola.push([c, t.id]); }
if (process.env.SOLO) cola.splice(0, cola.length, ...process.env.SOLO.split(',').map((x) => x.split('/')));
const porCartilla = {}; cola.forEach(([c, t]) => (porCartilla[c] ??= []).push(t));
// Trozos de cuatro temas de la misma cartilla: una sola carga y el resto navegando por dentro.
const trozos = Object.entries(porCartilla).flatMap(([c, ts]) => Array.from({ length: Math.ceil(ts.length / 4) }, (_, i) => [c, ts.slice(i * 4, i * 4 + 4)]));
const mia = trozos.filter((_, i) => i % b === a - 1); const servidor = await servir(); const nav = await chromium.launch(); let n = 0; const malas = [];
const medir = async (p, c, tema, t) => {
  await p.evaluate((r) => { history.pushState({}, '', r); dispatchEvent(new PopStateEvent('popstate')); }, `/docente/temas/${tema}/${tema}-${t}`);
  await p.waitForFunction((id) => document.querySelector('.mat-pantalla h1') && document.querySelector('.mat-pantalla')?.closest('[data-material]')?.dataset.material !== '' && location.pathname.endsWith(id), `${tema}-${t}`, { timeout: 9000 });
  await p.waitForTimeout(60);
  const btn = p.getByRole('button', { name: /^Imprimir/ }).first(); if (await btn.count()) await btn.click({ timeout: 4000 }); await p.waitForTimeout(60);
  const m = await p.evaluate(async () => { const h1 = document.querySelector('.mat-pantalla h1').innerText; const imp = [...document.querySelectorAll('.mat-imp')];
    await Promise.all(imp.flatMap((d) => [...d.querySelectorAll('img')]).map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 2500); }))); return { h1, n: imp.length }; });
  await p.emulateMedia({ media: 'print' });
  const r = await p.evaluate(async () => { await document.fonts.ready; return [...document.querySelectorAll('.mat-imp')].map((d) => ({ formato: d.dataset.formato, hojas: [...d.querySelectorAll('.mat-hoja')].map((h) => { const pie = h.querySelector('.mat-hoja__pie'); const cu = h.querySelector('.mat-hoja__cuerpo'); const fin = Math.max(...[...cu.children].map((e) => e.getBoundingClientRect().bottom)); const H = h.getBoundingClientRect(); return { sobra: Math.round(fin - (d.dataset.formato === 'media-carta' ? pie.getBoundingClientRect().top : H.bottom)), alto: Math.round(H.height) }; }) })); });
  await p.emulateMedia({ media: 'screen' }); n++;
  if (!r.length) malas.push(`${c}/${tema}/${t}: no arma la hoja (${m.h1})`);
  // La evaluación del niño cabe en una sola hoja carta (259 mm de alto útil).
  for (const d of r) if (t === 'prueba' && d.formato === 'carta' && d.hojas[0].alto > 979) malas.push(`${c}/${tema}/${t} (carta): ocupa ${(d.hojas[0].alto / 979).toFixed(2)} hojas`);
  for (const d of r) for (const [i, h] of d.hojas.entries()) if (h.sobra > 0) malas.push(`${c}/${tema}/${t} hoja ${i + 1} (${d.formato}): se corta ${h.sobra}px`);
  // Cerrar el menú de imprimir, si quedó abierto.
  await p.keyboard.press('Escape');
};
try {
  await Promise.all([0, 1, 2].map(async () => { for (let x; (x = mia.shift()); ) {
    const [c, temas] = x;
    const ctx = await nav.newContext({ viewport: { width: 740, height: 979 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
    await ctx.addInitScript(([k, v, c, romper]) => { localStorage.setItem(k, v); localStorage.setItem('pc_docente_cartilla_v1', c); window.print = () => {}; if (romper) addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '@media print{.mat-consigna p{font-size:70pt!important}}'; document.head.append(s); }); }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', colegio_id: 'c1', nombre: 'Profe', estado: 'activo' } })), c, process.env.ROMPER]);
    await simularSupabase(ctx, (u, q) => u.pathname === '/rest/v1/grupos' && q.method() === 'GET' ? { json: [{ id: 'g1', nombre: 'A', grado: c.split('-')[1], colegio_id: 'c1', cartilla_id: c }] } : u.pathname === '/rest/v1/cartillas' ? { json: [{ id: c, titulo: 'El Cuaderno de Goma', materia: c.split('-')[0], grado: c.split('-')[1] }] } : u.pathname === '/rest/v1/estudiantes' ? { json: [] } : null);
    const p = await ctx.newPage(); await p.goto(url(`/docente/temas/${temas[0]}/${temas[0]}-guia`)); await p.waitForSelector('.mat-pantalla h1', { timeout: 15000 });
    for (const tema of temas) for (const t of T) await medir(p, c, tema, t).catch((e) => malas.push(`${c}/${tema}/${t}: ${e.message.slice(0, 120).replaceAll('\n', ' ')}`));
    await ctx.close();
  } }));
} finally { await nav.close(); servidor.kill(); }
console.log(n, 'materiales mirados;', malas.length, 'con algo cortado'); console.log(malas.join('\n'));
console.log(malas.length ? `\n${malas.length} fallas` : '\nTodo bien');
process.exit(malas.length ? 1 : 0);
