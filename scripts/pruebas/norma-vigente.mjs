// Lo que la norma colombiana vigente pide y la plataforma debe cumplir (docs/pedagogia/norma-vigente-2026.md):
// citas del MEN textuales, transición sin notas, niveles del Decreto 1290 sin números impuestos,
// formación integral y apoyos en el planeador, y juegos reales en cada unidad del pensum.
// Uso: `npm run build`, luego `PUERTO=4341 node scripts/pruebas/norma-vigente.mjs`.
import { readdirSync, readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase, CAPTURAS } from './comun.mjs';

const fallos = [];
const comprobar = (ok, t) => { console.log(ok ? 'bien ' : 'FALLA', t); if (!ok) fallos.push(t); };
const url = (r) => new URL(r, URL_APP).href;
const leer = (r) => JSON.parse(readFileSync(r, 'utf8'));

// 1. Citas del Ministerio: iguales a las selladas después de contrastarlas con los PDF.
const sello = leer('docs/pedagogia/pensum/citas-oficiales.json').citas;
const cambiadas = [];
let unidades = 0;
const sinIntegral = [];
const internos = [];
const juegos = leer('public/cartillas/juegos-unidad.json');
const sinJuegos = [];
for (const id of readdirSync('public/cartillas').filter((c) => /^[a-z]+-[0-5]$/.test(c))) {
  const p = leer(`public/cartillas/${id}/pensum.json`);
  const citas = Object.fromEntries([...p.dba.map((d) => [`DBA ${d.id}`, d.texto]), ...p.unidades.flatMap((u) => (u.factores ?? []).map((f) => [`Estándar ${f.id}`, f.texto]))]);
  for (const [k, t] of Object.entries(sello[id] ?? {})) if (citas[k] !== t) cambiadas.push(`${id} ${k}`);
  for (const u of p.unidades) {
    unidades++;
    if (!u.integral?.seNota) sinIntegral.push(`${id} ${u.id}`);
    const j = juegos[id]?.[u.id];
    if (!j?.repasos.length || !j?.juegos3d.length) sinJuegos.push(`${id} ${u.id}`);
    if (/plantilla nueva|escucha-toca|escucha-atrapa|di-brilla|contar-toca|decisión de Manuel/.test(JSON.stringify(u))) internos.push(`${id} ${u.id}`);
  }
}
// 1b. Cada planeador dice los mismos referentes que el pensum, con el estándar textual, y nada promete lo que no existe.
const DBA = /^DBA (T-3[abc]|\d+)\. /;
const apartados = [];
const sinEstandar = [];
const prometen = [];
const sinRutina = [];
let planeadores = 0;
for (const id of Object.keys(juegos)) {
  const p = leer(`public/cartillas/${id}/pensum.json`);
  const textos = new Set(p.dba.map((d) => d.texto));
  for (const t of leer(`public/cartillas/${id}/materiales/indice.json`).temas) {
    const crudo = readFileSync(`public/cartillas/${id}/${t.archivo}`, 'utf8');
    if (/por verificar|pendiente de cotejo|confirmar con Manuel|Lienzo Digital|Banda de Goma|Taller de Cuadrito|simulador coreográfico|galería virtual/i.test(crudo)) prometen.push(`${id}/${t.id}`);
    const u = p.unidades.find((x) => x.id === t.unidad);
    for (const m of JSON.parse(crudo).materiales.filter((x) => x.tipo === 'planeador')) {
      planeadores++;
      const r = m.referentes;
      if (!r?.integral || !r.dba?.length || !r.desempenos?.length) apartados.push(m.id);
      else if (u && (!r.dba.every((d) => textos.has(d.replace(DBA, ''))) || r.desempenos.length !== u.desempenos.length)) apartados.push(`${id}/${m.id}`);
      if (p.materia === 'Inglés' && u && (!u.rutina || r?.rutina !== u.rutina.frase)) sinRutina.push(`${id}/${m.id}`);
      const esperado = p.grado && p.materia !== 'Artística' ? (u?.factores?.map((f) => `${f.nombre}: ${f.texto}`) ?? r.ebc) : r.ebc;
      if (!r?.ebc?.length || esperado.join('|') !== r.ebc.join('|')) sinEstandar.push(`${id}/${m.id}`);
    }
  }
}
comprobar(planeadores > 450 && !apartados.length, `${planeadores} planeadores con los referentes del pensum (${apartados.slice(0, 5).join(', ')})`);
comprobar(!sinEstandar.length, `${planeadores} planeadores con el texto del estándar (${sinEstandar.slice(0, 5).join(', ')})`);
comprobar(!sinRutina.length, `todas las clases de Inglés empiezan con la rutina de su periodo (${sinRutina.slice(0, 5).join(', ')})`);
comprobar(!prometen.length, `ningún material promete herramientas que no existen ni trae notas internas (${prometen.join(', ')})`);
comprobar(!cambiadas.length, `las citas del MEN están textuales (${cambiadas.join(', ') || Object.values(sello).reduce((n, c) => n + Object.keys(c).length, 0)})`);
comprobar(!sinIntegral.length, `${unidades} unidades con su formación integral (${sinIntegral.join(', ')})`);
comprobar(!sinJuegos.length, `${unidades} unidades con repaso y juego 3D (${sinJuegos.join(', ')})`);
comprobar(!internos.length, `sin notas internas a la vista del docente (${internos.join(', ')})`);

const NINOS = ['Ana', 'Beto', 'Caro'].map((a, i) => ({ id: `e${i}`, apodo: a, avatar: 'coco', autorizacion: '2026-10-01' }));
const grupo = (g) => (u) => {
  const sel = u.searchParams.get('select') ?? '';
  if (u.pathname === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'ABC123' }] };
  if (u.pathname === '/rest/v1/grupos') return { json: [{ id: 'g1', nombre: g.nombre, grado: g.grado, colegio_id: 'c1', cartilla_id: g.cartilla }] };
  if (u.pathname === '/rest/v1/grupo_grados_adicionales') return { json: (g.mas ?? []).map((grado) => ({ grupo_id: 'g1', grado })) };
  if (u.pathname === '/rest/v1/estudiantes') return { json: sel.includes('apodo') ? NINOS : NINOS.map(() => ({ grupo_id: 'g1' })) };
  return null;
};
const paginas = (pdf) => (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;

const servidor = await servir();
const nav = await chromium.launch();
const abrir = async (g, ancho = 390) => {
  const c = await nav.newContext({ viewport: { width: ancho, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO', acceptDownloads: true });
  await c.addInitScript(([k, v]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, v); }, [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Prueba', colegio_id: 'c1' } }))]);
  await simularSupabase(c, grupo(g));
  const p = await c.newPage();
  p.errores = [];
  p.on('pageerror', (e) => p.errores.push(String(e)));
  return { c, p };
};
try {
  // 2. Notas según el grado del grupo.
  {
    const { c, p } = await abrir({ nombre: 'Transición A', grado: 'Preescolar', cartilla: 'espanol-0' });
    await p.goto(url('/docente/grupos/g1'));
    await p.waitForSelector('main a[href$="/informe"]');
    comprobar((await p.locator('main a[href$="/g1/notas"]').count()) === 0, 'transición: el grupo no ofrece «Notas»');
    await p.goto(url('/docente/grupos/g1/notas'));
    await p.waitForSelector('text=En transición no se ponen notas');
    comprobar((await p.locator('main input, main select').count()) === 0, 'transición: sin casillas de nota');
    await p.screenshot({ path: `${CAPTURAS}/norma-notas-transicion.png` });
    await p.click('a:has-text("Abrir el informe del periodo")');
    await p.waitForURL('**/docente/grupos/g1/informe');
    comprobar(!p.errores.length, `transición: lleva al informe sin errores (${p.errores.join('|')})`);
    await c.close();
  }
  {
    const { c, p } = await abrir({ nombre: '3B', grado: '3°', cartilla: 'espanol-3' });
    await p.goto(url('/docente/grupos/g1/notas'));
    await p.waitForSelector('.notas-escala summary');
    await p.click('.notas-escala summary');
    const t = await p.locator('.notas-escala').innerText();
    comprobar(/cada colegio decide en su SIEE/.test(t) && !/Escala nacional|corresponden al Decreto/.test(t), 'tercero: los números de la escala se presentan como del colegio, no del decreto');
    comprobar((await p.locator('.notas-input-num').count()) > 0 && !(await p.getByText('Los niños de transición no llevan nota').count()), 'tercero: la planilla de notas sigue igual');
    await p.locator('.notas-escala').screenshot({ path: `${CAPTURAS}/norma-escala.png` });
    await c.close();
  }
  {
    const { c, p } = await abrir({ nombre: 'Rural', grado: 'Preescolar', cartilla: 'espanol-0', mas: ['1°', '2°'] });
    await p.goto(url('/docente/grupos/g1/notas'));
    await p.waitForSelector('text=Los niños de transición no llevan nota');
    comprobar((await p.locator('.notas-input-num').count()) > 0, 'multigrado con transición: planilla con su recordatorio');
    await c.close();
  }

  // 3. El planeador trae la formación integral y los apoyos, y sigue cabiendo en una hoja.
  for (const [cartilla, tema, area] of [['matematicas-3', 'miles', 'Matemáticas'], ['espanol-1', '', 'Español'], ['ingles-3', 'escuela', 'Inglés'], ['artistica-4', '', 'Artística']]) {
    const temas = leer(`public/cartillas/${cartilla}/materiales/indice.json`).temas;
    const t = temas.find((x) => x.id === tema) ?? temas[0];
    const { c, p } = await abrir({ nombre: '3B', grado: '3°', cartilla }, 1100);
    await p.addInitScript((v) => localStorage.setItem('pc_docente_cartilla_v1', v), cartilla);
    await p.goto(url(`/docente/temas/${t.id}/${t.id}-planeador-1`));
    await p.waitForSelector('.plan-formato', { timeout: 15000 });
    await p.waitForSelector('.plan-ref th:has-text("Formación integral")', { state: 'attached', timeout: 8000 }).catch(() => {});
    const hoja = await p.evaluate(() => ({
      integral: [...document.querySelectorAll('.plan-ref tr')].find((r) => r.querySelector('th')?.textContent === 'Formación integral')?.querySelector('td')?.textContent ?? '',
      rotulos: [...document.querySelectorAll('.plan-ref th')].map((x) => x.textContent).join(', '),
      apoyos: [...document.querySelectorAll('.plan-pie tr')].find((r) => r.querySelector('th')?.textContent === 'Para que todos participen')?.querySelectorAll('li').length ?? 0,
    }));
    comprobar(/Se nota cuando /.test(hoja.integral) && hoja.apoyos === 3, `${area}: planeador con formación integral y tres apoyos (${hoja.integral.slice(0, 60)}…)`);
    const con = paginas(await p.pdf({ format: 'Letter', preferCSSPageSize: true }));
    comprobar(con === 1, `${area}: impreso cabe en una hoja (${con})`);
    comprobar(area === 'Artística' ? !/DBA|EBC/.test(hoja.rotulos) : /DBA, Estándares/.test(hoja.rotulos), `${area}: sus filas se llaman como corresponde (${hoja.rotulos})`);
    await c.close();
  }

  // 4. Del pensum al juego: los nombres son reales y la Sala abre el que se escogió.
  {
    const { c, p } = await abrir({ nombre: '3B', grado: '3°', cartilla: 'matematicas-3' });
    await p.addInitScript(() => localStorage.setItem('pc_docente_pensum_v1', 'matematicas-3'));
    await p.goto(url('/docente/biblioteca/pensum'));
    await p.locator('.pensum__lista .pensum__tarjeta').first().click();
    await p.getByRole('button', { name: /Juegos/ }).click();
    const nombres = await p.locator('.pensum__juego').allInnerTexts();
    const alto = await p.locator('.pensum__juego').evaluateAll((e) => Math.min(...e.map((x) => x.getBoundingClientRect().height)));
    comprobar(nombres.length >= 2 && alto >= 48, `pensum: ${nombres.length} juegos del tema, toque de ${Math.round(alto)} px`);
    await p.screenshot({ path: `${CAPTURAS}/norma-pensum-juegos.png`, fullPage: true });
    await p.locator('.pensum__juego', { hasText: 'Repaso' }).first().click();
    await p.waitForSelector('.sala-detalle');
    comprobar(/Números hasta 9.999/.test(await p.locator('[role=dialog]').innerText()), 'la Sala abre el repaso escogido, listo para jugar o dejar de tarea');
    await p.screenshot({ path: `${CAPTURAS}/norma-sala-abierta.png` });
    await p.goBack();
    await p.locator('.pensum__lista .pensum__tarjeta').first().click().catch(() => {});
    await p.getByRole('button', { name: /Juegos/ }).click();
    await p.locator('.pensum__juego', { hasText: 'Juego 3D' }).first().click();
    await p.waitForSelector('#tarea3d-titulo', { timeout: 15000 });
    comprobar(/Dejar de tarea:/.test(await p.locator('#tarea3d-titulo').innerText()), 'la Sala abre el juego 3D escogido para dejarlo de tarea');
    comprobar(!p.errores.length, `sin errores (${p.errores.join('|')})`);
    await c.close();
  }
} finally { await nav.close(); servidor.kill?.(); }
console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nTodo bien: la plataforma cumple lo que la norma vigente pide en estos puntos.');
process.exit(fallos.length ? 1 : 0);
