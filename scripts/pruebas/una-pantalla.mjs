// Pantallas del docente de una sola mirada (skill «pantallas-cuaderno-de-goma»): que los cuadros quepan sin
// bajar, sean seis o menos, no haya desborde, los botones midan 48 px y todo texto se lea de día y de noche,
// con los colores de varios colegios. Con una carpeta como argumento guarda las fotos ahí.
// Uso: `npm run build`, luego `PUERTO=4361 node scripts/pruebas/una-pantalla.mjs [carpeta]`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const carpeta = process.argv[2];
const src = readFileSync(new URL('./panel-hoy.mjs', import.meta.url), 'utf8');
const codigo = src.slice(src.indexOf('const hoyCo ='), src.indexOf('const medir =')) + src.slice(src.indexOf('function nuevaBase('), src.indexOf('const servidor = await servir();'));
const { nuevaBase, abrirDocente } = new Function('LLAVE_ADULTO', 'sesionAdulto', 'simularSupabase', `${codigo};return {nuevaBase,abrirDocente};`)(LLAVE_ADULTO, sesionAdulto, simularSupabase);

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const CUADROS = { hoy: 4, preparar: 6, revisar: 4, mas: 6, biblioteca: 6 };
const RUTAS = ['', '/planear', '/preparar', '/clase', '/revisar', '/mas', '/biblioteca', '/colores', '/cuenta', '/notas', '/informe', '/calendario', '/mi-dia', '/juegos', '/grupos', '/ayuda', '/llegada'];
// Colegios con colores difíciles: amarillo y azul, vinotinto y blanco, verde claro y negro.
const COLEGIOS = [['#1b3f8f', '#f5c542'], ['#7a1230', '#ffffff'], ['#8fd14f', '#000000']];

/** Textos cuyo contraste con el fondo que tienen detrás no llega a 4,5 (3 si son grandes). */
const poco = () => {
  const lienzo = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgba = (c) => { lienzo.clearRect(0, 0, 1, 1); lienzo.fillStyle = c; lienzo.fillRect(0, 0, 1, 1); const d = lienzo.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const luz = ([r, g, b]) => { const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)); return 0.2126 * x + 0.7152 * y + 0.0722 * z; };
  const malos = new Map();
  const paso = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (paso.nextNode()) {
    const e = paso.currentNode.parentElement;
    if (!paso.currentNode.data.trim() || !e || !e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) || e.closest('.sr, option, :disabled, svg')) continue;
    const caja = e.getBoundingClientRect();
    if (caja.width < 3 || caja.height < 3) continue;
    let fondo = null; let imagen = false; const capas = [];
    for (let x = e; x; x = x.parentElement) {
      const cs = getComputedStyle(x);
      if (cs.backgroundImage !== 'none' && x !== document.body) { imagen = true; break; }
      const c = rgba(cs.backgroundColor);
      if (c[3] > 0) capas.push(c);
      if (c[3] >= 0.99) break;
    }
    if (imagen) continue;
    for (const c of capas.reverse()) fondo = fondo ? c.slice(0, 3).map((v, i) => v * c[3] + fondo[i] * (1 - c[3])) : c.slice(0, 3);
    if (!fondo) continue;
    const cs = getComputedStyle(e);
    const [a, b] = [luz(rgba(cs.color)), luz(fondo)];
    const k = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const grande = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.6 && Number(cs.fontWeight) >= 700);
    if (k < (grande ? 3 : 4.5)) malos.set(`${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}`, `${k.toFixed(1)} «${paso.currentNode.data.trim().slice(0, 24)}»`);
  }
  return [...malos].map(([q, t]) => `${q} ${t}`);
};

const servidor = await servir();
const nav = await chromium.launch();
try {
  for (const [ancho, alto, donde] of [[390, 844, 'celular'], [1366, 768, 'computador']]) {
    for (const [n, colores] of COLEGIOS.entries()) {
      for (const modo of ['dia', 'noche']) {
        const base = nuevaBase();
        base.planes[0].ajustes = { cierre: { como: 'a-medias', fecha: '2026-12-20' } };
        const { p, errores } = await abrirDocente(nav, base, { ancho, alto });
        await p.route('**/rest/v1/colegios*', (r) => r.fulfill({ json: [{ nombre: 'Colegio de prueba', escudo: null, color_1: colores[0], color_2: colores[1] }] }));
        await p.addInitScript((m) => localStorage.setItem('pc_apariencia_v1', JSON.stringify({ modo: m, color: 'colegio', colegio: null })), modo);
        // El primer colegio recorre todo; los otros dos, solo las pantallas de cuadros.
        for (const ruta of n === 0 ? RUTAS : ['', '/planear', '/preparar', '/colores']) {
          const nombre = ruta.slice(1) || 'hoy';
          await p.goto(new URL(`/docente${ruta}`, URL_APP).href);
          await p.waitForLoadState('networkidle');
          await p.waitForTimeout(450);
          const m = await p.evaluate(() => {
            const cuadros = [...document.querySelectorAll('.cuadro')].filter((c) => c.checkVisibility()).map((c) => c.getBoundingClientRect());
            const barra = document.querySelector('.pestanas')?.getBoundingClientRect();
            const tope = barra && barra.top > innerHeight / 2 ? barra.top : innerHeight;
            return {
              desborde: document.documentElement.scrollWidth > innerWidth + 1,
              cuadros: cuadros.length,
              sobra: Math.round(tope - Math.max(0, ...cuadros.map((c) => c.bottom))),
              bajitos: [...document.querySelectorAll('main button, main a.boton, main a.cuadro, .barra button')].filter((b) => b.checkVisibility() && b.getBoundingClientRect().height < 47.5 && !(innerWidth > 1000 && b.matches('.mes__numero')) /* el mes del computador se usa con ratón */).map((b) => b.className.toString().split(' ')[0]).slice(0, 4),
            };
          });
          const malos = await p.evaluate(poco);
          const quien = `${donde} ${modo} colegio ${n + 1} ${nombre}`;
          const esperados = nombre === 'revisar' && donde === 'celular' ? 5 : CUADROS[nombre];
          const razones = [m.desborde && 'se sale de lado', m.bajitos.length && `botones bajitos: ${m.bajitos.join(', ')}`, esperados && m.cuadros !== esperados && `${m.cuadros} cuadros`, esperados && m.sobra < 0 && `faltan ${-m.sobra} px para que quepan`, malos.length && `cuesta leer: ${malos.slice(0, 6).join(' | ')}`].filter(Boolean);
          comprobar(razones.length === 0, razones.length ? `${quien}: ${razones.join('; ')}` : quien);
          if (carpeta) await p.screenshot({ path: `${carpeta}/up-${donde}-${modo}-${n + 1}-${nombre}.png` });
        }
        comprobar(errores.length === 0, `${donde} ${modo} colegio ${n + 1}: sin errores (${errores.slice(0, 2).join(' | ')})`);
        await p.context().close();
      }
    }
  }
} finally {
  await nav.close();
  servidor.kill?.();
}
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nTodo bien: cada pantalla del docente se ve de una mirada, de día y de noche.');
process.exit(fallos.length ? 1 : 0);
