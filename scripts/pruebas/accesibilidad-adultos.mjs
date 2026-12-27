// Accesibilidad de los paneles de adultos: contraste del texto (WCAG AA: 4,5:1, o 3:1 en letra
// grande) y teclado (todo lo que se toca se alcanza con Tab y el foco se ve). Supabase simulado.
// Uso: `npm run build`, luego `node scripts/pruebas/accesibilidad-adultos.mjs [--detalle]`.
import { chromium, servir, URL_APP, adultoPorRuta } from './comun.mjs';

const DETALLE = process.argv.includes('--detalle');
const RUTAS = ['/adultos', '/docente', '/docente/grupos', '/docente/notas', '/docente/planear', '/docente/calendario', '/docente/juegos',
  '/docente/biblioteca', '/docente/ayuda', '/docente/cuenta', '/colegio', '/colegio/docentes', '/colegio/planeaciones',
  '/colegio/cierre', '/plataforma', '/plataforma/tablero', '/plataforma/cartillas'];

const fallos = [];
const comprobar = (ok, texto, extra = []) => {
  console.log(ok ? 'bien ' : 'FALLA', texto);
  if (!ok) { fallos.push(texto); for (const e of extra.slice(0, DETALLE ? 50 : 6)) console.log('      ·', e); }
};

/** Corre en la página: texto con contraste bajo (fondo liso calculado subiendo por los padres). */
function contrasteBajo() {
  const rgba = (c) => { const m = c.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0]; return [m[0], m[1], m[2], m[3] ?? 1]; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const mezcla = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  function fondo(el) {
    const capas = [];
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.backgroundImage !== 'none' && !s.backgroundImage.startsWith('url(')) return null; // degradado: no se mide
      if (s.backgroundImage.startsWith('url(')) return null; // imagen: no se mide
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) { capas.push(c); if (c[3] >= 1) break; }
    }
    let f = [255, 255, 255, 1];
    for (const c of capas.reverse()) f = mezcla(c, f);
    return f;
  }
  const malos = [];
  const vistos = new Set();
  const paseo = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = paseo.nextNode(); n; n = paseo.nextNode()) {
    const t = n.textContent.trim();
    const el = n.parentElement;
    if (!t || !el || vistos.has(el)) continue;
    vistos.add(el);
    const s = getComputedStyle(el);
    const caja = el.getBoundingClientRect();
    if (s.visibility === 'hidden' || +s.opacity === 0 || caja.width === 0 || caja.height === 0) continue;
    if (el.closest('[aria-hidden="true"], svg, .sr-only, .solo-lector')) continue;
    // Botones deshabilitados no exigen contraste (WCAG 1.4.3, excepción de componentes inactivos).
    if (el.closest('button:disabled, [aria-disabled="true"]')) continue;
    const f = fondo(el);
    if (!f) continue;
    let c = rgba(s.color);
    let op = 1; for (let e = el; e; e = e.parentElement) op *= +getComputedStyle(e).opacity;
    c = mezcla([c[0], c[1], c[2], c[3] * op], f);
    const [a, b] = [lum(c), lum(f)].sort((x, y) => y - x);
    const razon = (a + 0.05) / (b + 0.05);
    const px = parseFloat(s.fontSize), negrita = +s.fontWeight >= 700;
    const grande = px >= 24 || (negrita && px >= 18.66);
    const meta = grande ? 3 : 4.5;
    if (razon < meta) malos.push(`${razon.toFixed(2)}:1 (meta ${meta}) "${t.slice(0, 40)}" ${s.color} sobre rgb(${f.slice(0, 3).map(Math.round).join(',')}) <${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''}>`);
  }
  return malos;
}

/** Corre en la página: cosas que se tocan con el ratón pero no se alcanzan con Tab. */
function noAlcanzables() {
  const enfocable = 'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
  const malos = [];
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if (s.cursor !== 'pointer' || el.matches(enfocable) || el.closest(enfocable) || el.closest('label')) continue;
    if (el.parentElement && getComputedStyle(el.parentElement).cursor === 'pointer') continue; // solo el de más arriba
    const caja = el.getBoundingClientRect();
    if (caja.width === 0 || caja.height === 0 || el.closest('[aria-hidden="true"]')) continue;
    malos.push(`<${el.tagName.toLowerCase()}${typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : ''}> "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}"`);
  }
  return malos;
}

/** Corre en la página: ¿el elemento enfocado muestra el foco (contorno o sombra)? */
function focoVisible() {
  const el = document.activeElement;
  if (!el || el === document.body) return { nada: true };
  const s = getComputedStyle(el);
  const visible = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none';
  return { visible, quien: `<${el.tagName.toLowerCase()}${typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : ''}> "${(el.textContent || el.getAttribute('aria-label') || el.getAttribute('placeholder') || '').trim().slice(0, 30)}"` };
}

const servidor = await servir();
const navegador = await chromium.launch();
try {
  for (const ancho of [1280, 390]) {
    const c = await navegador.newContext({ viewport: { width: ancho, height: 900 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
    await adultoPorRuta(c);
    const p = await c.newPage();
    for (const ruta of RUTAS) {
      await p.goto(new URL(ruta, URL_APP).href);
      await p.waitForSelector('h1', { timeout: 15000 }).catch(() => {});
      await p.waitForTimeout(400);
      const bajos = await p.evaluate(contrasteBajo);
      comprobar(bajos.length === 0, `${ancho} ${ruta}: contraste del texto${bajos.length ? ` (${bajos.length} con poco)` : ''}`, bajos);
      if (ancho !== 1280) continue; // el teclado se mide en computador
      const sueltos = await p.evaluate(noAlcanzables);
      comprobar(sueltos.length === 0, `${ancho} ${ruta}: todo lo que se toca se alcanza con Tab`, sueltos);
      // Recorre con Tab y mira que el foco se vea en cada parada.
      await p.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
      const sinFoco = new Set();
      let paradas = 0;
      for (let i = 0; i < 80; i++) {
        await p.keyboard.press('Tab');
        const f = await p.evaluate(focoVisible);
        if (f.nada) break;
        paradas++;
        if (!f.visible) sinFoco.add(f.quien);
      }
      comprobar(paradas > 0 && sinFoco.size === 0, `${ancho} ${ruta}: el foco se ve en ${paradas} paradas de Tab`, [...sinFoco]);
    }
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
