// Docente con grupos de cartillas distintas, a 390 × 844 y con Supabase simulado (no sale a la red).
// Criterio del plan del 24 nov: un docente con grupos de cartillas distintas ve los materiales correctos
// de la cartilla que abre en Biblioteca (se cambia con los botones de materia y grado de Biblioteca > Recursos) y Proyectar y la página del grupo leen la cartilla que corresponde.
// Uso: `npm run build`, luego `node scripts/pruebas/docente-cartillas.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const url = (r) => new URL(r, URL_APP).href;
const foto = (p, n) => p.screenshot({ path: `${CAPTURAS}/docente-cartillas-${n}.png`, fullPage: true });

const GRUPOS = {
  g1: { id: 'g1', nombre: '3B', grado: '3°', colegio_id: 'c1', cartilla_id: 'ingles-3', codigo: 'K7M2P' },
  g2: { id: 'g2', nombre: '1A', grado: '1°', colegio_id: 'c1', cartilla_id: 'matematicas-1', codigo: 'M2N3C' },
};
const CARTILLAS = [
  { id: 'ingles-3', titulo: 'El Cuaderno de Goma', materia: 'Inglés', grado: '3' },
  { id: 'matematicas-1', titulo: 'El Cuaderno de Goma', materia: 'Matemáticas', grado: '1' },
];

async function docente(navegador, ids) {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } }))]);
  await simularSupabase(c, (u, q) => {
    if (u.pathname === '/rest/v1/grupos' && q.method() === 'GET') return { json: ids.map((id) => { const { codigo, ...g } = GRUPOS[id]; return g; }) };
    if (u.pathname === '/rest/v1/rpc/mis_codigos') return { json: ids.map((id) => ({ grupo_id: id, codigo: GRUPOS[id].codigo })) };
    if (u.pathname === '/rest/v1/cartillas') return { json: CARTILLAS };
    if (u.pathname === '/rest/v1/estudiantes') return { json: [] };
    return null;
  });
  const p = await c.newPage();
  const errores = [];
  const pedidos = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|ERR_FAILED/.test(m.text()) && errores.push(m.text()));
  p.on('request', (q) => pedidos.push(new URL(q.url()).pathname));
  return { c, p, errores, pedidos };
}

const servidor = await servir();
const navegador = await chromium.launch();
try {
  // 1. Dos grupos, dos cartillas: Biblioteca abre con la cartilla del primer grupo y trae las demás.
  const { c, p, errores, pedidos } = await docente(navegador, ['g1', 'g2']);
  const abierta = (materia, grado) => p.waitForFunction(([m, g]) => { const t = [...document.querySelectorAll('.elegir-pensum [aria-pressed="true"]')].map((x) => x.innerText.trim()); return t.includes(m) && t.includes(g); }, [materia, grado], { timeout: 15000 });
  await p.goto(url('/docente/biblioteca/recursos'));
  await abierta('Inglés', '3.°'); await p.waitForTimeout(1200);
  comprobar(true, 'Biblioteca empieza con la cartilla del primer grupo (Inglés · 3.°)');
  comprobar(pedidos.includes('/cartillas/ingles-3/biblioteca/recursos.json'), 'Biblioteca lee los materiales de inglés 3');
  const ancho = await p.evaluate(() => document.documentElement.scrollWidth);
  comprobar(ancho <= 390, `sin desplazamiento lateral a 390 px (${ancho})`);
  await foto(p, '01-biblioteca-ingles-390');

  // 2. Abre otra cartilla desde el estante: Biblioteca lee sus archivos.
  await p.getByRole('button', { name: 'Matemáticas', exact: true }).first().click();
  await p.locator('button', { hasText: /^1\.°/ }).first().click();
  await abierta('Matemáticas', '1.°');
  comprobar(true, 'los botones abren Matemáticas · 1.°');
  await p.waitForTimeout(800);
  comprobar(pedidos.includes('/cartillas/matematicas-1/materiales/indice.json'), 'Biblioteca pide el índice de la otra cartilla');
  await foto(p, '02-biblioteca-matematicas-390');

  // 3. Proyectar abre la misma cartilla.
  const antes = pedidos.length;
  await p.goto(url('/proyectar'));
  await p.waitForTimeout(1500);
  comprobar(pedidos.slice(antes).includes('/cartillas/matematicas-1/materiales/indice.json'), 'Proyectar abre la cartilla elegida');

  // 4. La página del grupo usa los personajes de su cartilla.
  await p.goto(url('/docente/grupos/g2'));
  await p.waitForTimeout(1200);
  comprobar(pedidos.includes('/cartillas/matematicas-1/cartilla.json'), 'el grupo 1A lee los personajes de su cartilla');
  comprobar(!errores.length, `sin errores en la consola${errores.length ? ': ' + errores.join(' | ') : ''}`);
  await c.close();
} finally {
  await navegador.close();
  servidor.kill();
}

if (fallos.length) {
  console.error(`\n${fallos.length} comprobaciones fallaron`);
  process.exit(1);
}
console.log('\nTodo bien');
