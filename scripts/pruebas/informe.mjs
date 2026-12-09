// Informe de periodo (/docente/grupos/g1/informe): cifras correctas, el informe del grupo sin
// nombres de niños, impresión del grupo en 1 hoja y de las familias en 2 niños por hoja.
// Uso: `npm run build`, luego `node scripts/pruebas/informe.mjs`.
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const CAPTURAS_REPO = 'scripts/pruebas/capturas';
mkdirSync(CAPTURAS_REPO, { recursive: true });

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
const antes = (n) => new Date(Date.parse(`${hoy}T00:00:00Z`) - n * 864e5).toISOString().slice(0, 10);

const NINOS = ['Ana', 'Beto', 'Caro', 'Dani', 'Eli', 'Fer'].map((a, i) => ({ id: `e${i}`, apodo: a, avatar: 'coco', autorizacion: i < 5 ? '2026-10-01' : null }));
const PROGRESO = [
  { estudiante_id: 'e0', mision_id: 'bosque-school', mejor_errores: 0, autoeval: 3, actualizado: `${antes(1)}T10:00:00Z` },
  { estudiante_id: 'e0', mision_id: 'bosque-colors', mejor_errores: 1, autoeval: 3, actualizado: `${antes(2)}T10:00:00Z` },
  { estudiante_id: 'e1', mision_id: 'bosque-school', mejor_errores: 4, autoeval: 1, actualizado: `${antes(3)}T10:00:00Z` },
  { estudiante_id: 'e1', mision_id: 'bosque-colors', mejor_errores: 3, autoeval: 2, actualizado: `${antes(3)}T10:00:00Z` },
  { estudiante_id: 'e2', mision_id: 'bosque-school', mejor_errores: 0, autoeval: 2, actualizado: `${antes(4)}T10:00:00Z` },
];
// Misión hecha en un periodo anterior y repetida ahora (hallazgo 5b): su `actualizado` cae en este
// periodo, pero su estrella de completar no; no debe contarse.
PROGRESO.push({ estudiante_id: 'e2', mision_id: 'bosque-colors', mejor_errores: 0, autoeval: 3, actualizado: `${antes(1)}T10:00:00Z` });
const ESTRELLAS = [{ estudiante_id: 'e0', motivo: 'participar', cantidad: 2 }, { estudiante_id: 'e2', motivo: 'colaborar', cantidad: 1 },
  ...PROGRESO.slice(0, 5).map((x) => ({ estudiante_id: x.estudiante_id, motivo: 'completar', cantidad: 1, mision_id: x.mision_id }))];
const DIAS = [{ estudiante_id: 'e0', fecha: hoy }, { estudiante_id: 'e0', fecha: antes(1) }, { estudiante_id: 'e1', fecha: antes(10) }, { estudiante_id: 'e2', fecha: antes(2) }, { estudiante_id: 'e2', fecha: antes(20) }];
const consultas = [];

function datos(u) {
  const p = u.pathname;
  const sel = u.searchParams.get('select') ?? '';
  if (p === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'ABC123' }] };
  if (p === '/rest/v1/grupos') return { json: [{ id: 'g1', nombre: '3B', grado: '3°', colegio_id: 'c1', cartilla_id: 'ingles-3' }] };
  if (p === '/rest/v1/estudiantes') return { json: sel.includes('apodo') ? NINOS : NINOS.map(() => ({ grupo_id: 'g1' })) };
  if (p === '/rest/v1/progreso_misiones') { consultas.push(u.search); return { json: PROGRESO }; }
  if (p === '/rest/v1/estrellas') return { json: sel.includes('motivo,cantidad') ? ESTRELLAS : [] };
  if (p === '/rest/v1/dias_practica') return { json: DIAS };
  if (p === '/rest/v1/planes_tema') return { json: [{ tema_id: 'school', estado: 'hecho', clase1: antes(5), clase2: null }] };
  return null;
}

const paginas = (pdf) => (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;

const servidor = await servir();
const navegador = await chromium.launch();
try {
  for (const ancho of [390, 1280]) {
    const c = await navegador.newContext({ viewport: { width: ancho, height: 900 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(([k, v]) => { localStorage.setItem(k, v); window.print = () => { window.__impreso = (window.__impreso ?? 0) + 1; }; }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Prueba', colegio_id: 'c1' } }))]);
    await simularSupabase(c, datos);
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    await p.goto(url('/docente/grupos/g1'));
    await p.click('main >> a:has-text("Periodo y familias")');
    await p.waitForSelector('.informe-grupo .t-cifra');
    const cifras = await p.locator('.informe-grupo .t-cifra').allInnerTexts();
    comprobar(cifras[0].startsWith('3') && cifras[0].includes('de 5'), `${ancho}: practicaron 3 de 5 con autorización (${cifras[0].replace(/\n/g, ' ')})`);
    comprobar(cifras.some((t) => t.startsWith('5') && t.includes('Misiones')), `${ancho}: 5 misiones completadas`);
    comprobar(cifras.some((t) => t.startsWith('3') && t.includes('refuerzo')), `${ancho}: 3 necesitan refuerzo (Beto, Dani, Eli)`);
    comprobar(consultas.length > 0 && !consultas.some((q) => q.includes('actualizado=')), `${ancho}: el periodo de cada misión sale de su primera vez, no de la última repetición`);
    const grupo = await p.locator('.informe-grupo').innerText();
    comprobar(!NINOS.some((n) => new RegExp(`\\b${n.apodo}\\b`).test(grupo)), `${ancho}: el informe del grupo no nombra niños`);
    const hojas = await p.locator('.hoja-nino').count();
    comprobar(hojas === 5, `${ancho}: una hoja por niño con autorización (${hojas})`);
    const beto = await p.locator('.hoja-nino', { hasText: 'Beto' }).innerText();
    comprobar(/seguir practicando en casa:.*\(juego/i.test(beto.replace(/\n/g, ' ')), `${ancho}: a Beto le sugiere un juego para practicar en casa`);
    const ana = await p.locator('.hoja-nino', { hasText: 'Ana' }).innerText();
    comprobar(!ana.includes('Beto') && ana.includes('Practicó 2 días'), `${ancho}: la hoja de Ana solo trae lo suyo`);
    await p.fill('#obs-grupo', 'Buen periodo, falta reforzar colores.');
    comprobar(!(await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)), `${ancho}: sin desborde a lo ancho`);
    await p.screenshot({ path: `${CAPTURAS}/informe-${ancho}.png`, fullPage: true });
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(100);
    if (ancho === 390) await p.screenshot({ path: `${CAPTURAS_REPO}/informe-390.png`, fullPage: true });
    if (ancho === 1280) {
      await p.setViewportSize({ width: 1440, height: 900 });
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${CAPTURAS_REPO}/informe-1440.png`, fullPage: true });
      await p.setViewportSize({ width: 1280, height: 900 });
    }
    if (ancho === 1280) {
      await p.click('button:has-text("Imprimir el grupo")');
      await p.waitForTimeout(150);
      comprobar(await p.evaluate(() => window.__impreso === 1), 'el botón abre la impresión');
      const pg = await p.pdf({ format: 'Letter', printBackground: true });
      writeFileSync(`${CAPTURAS}/informe-grupo.pdf`, pg);
      comprobar(paginas(pg) === 1, `el informe del grupo sale en 1 hoja (${paginas(pg)})`);
      await p.emulateMedia({ media: 'print' });
      comprobar(await p.locator('.informe__obs-impresa', { hasText: 'Buen periodo' }).isVisible(), 'la observación sale impresa');
      await p.screenshot({ path: `${CAPTURAS}/informe-grupo-impreso.png`, fullPage: true });
      await p.emulateMedia({ media: null });
      await p.click('button:has-text("Imprimir hojas de los niños")');
      await p.waitForTimeout(150);
      const pn = await p.pdf({ format: 'Letter', printBackground: true });
      writeFileSync(`${CAPTURAS}/informe-ninos.pdf`, pn);
      comprobar(paginas(pn) === 3, `las 5 hojas de familia salen en 3 hojas carta (${paginas(pn)})`);
      await p.emulateMedia({ media: 'print' });
      await p.screenshot({ path: `${CAPTURAS}/informe-ninos-impreso.png`, fullPage: true });
    }
    comprobar(errores.length === 0, `${ancho}: sin errores (${errores.join(' | ')})`);
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
if (fallos.length) { console.log(`\n${fallos.length} fallas`); process.exit(1); }
console.log('\nTodo bien');
