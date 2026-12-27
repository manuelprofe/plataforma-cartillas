// Consolidado de notas (/docente/notas) con niños inventados: promedios sin contar lo que falta, vistas,
// corrección de una sola nota, sin señal, celular, transición y permisos de lectura.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const ANO = Number(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date()).slice(0, 4));
const NOMBRES = ['Ana', 'Beto', 'Carla', 'Dani', 'Elisa', 'Fabio', 'Gina', 'Hugo', 'Irma', 'Joel', 'Karen', 'Leo', 'Mara', 'Nico', 'Olga', 'Pablo', 'Rita', 'Saúl', 'Tania', 'Úrsula', 'Valeria del Mar', 'Yesid'];
const HEROES = ['mika', 'tavi', 'bruno'];
const GRUPOS = [
  { id: 'g1', nombre: '3B', grado: '3°', colegio_id: 'c1', cartilla_id: 'espanol-3' },
  { id: 'g2', nombre: 'Transición A', grado: 'Preescolar', colegio_id: 'c1', cartilla_id: 'ingles-0' },
];
const ninos = [
  ...NOMBRES.map((apodo, i) => ({ id: `n${i}`, grupo_id: 'g1', apodo, avatar: HEROES[i % 3], autorizacion: `${ANO}-02-01`, archivado_en: null, pelota: null })),
  { id: 'viejo', grupo_id: 'g1', apodo: 'Archivado', avatar: 'mika', autorizacion: null, archivado_en: `${ANO}-05-01`, pelota: null },
  ...['Luz', 'Teo'].map((apodo, i) => ({ id: `t${i}`, grupo_id: 'g2', apodo, avatar: HEROES[i], autorizacion: null, archivado_en: null, pelota: null })),
];
const notas = [];
const poner = (nino, materia, periodo, valor, publicada = false) => notas.push({ grupo_id: 'g1', estudiante_id: nino, periodo, materia, valor, observacion: null, publicada, actualizado_en: `${ANO}-04-10T10:00:00Z` });
const MATERIAS = ['Español', 'Matemáticas', 'Inglés', 'Ciencias naturales'];
NOMBRES.forEach((_, i) => MATERIAS.forEach((m, k) => {
  for (const p of [1, 2, 3]) if (i > 1) poner(`n${i}`, m, p, Math.round((2.6 + ((i * 7 + k * 5 + p * 3) % 24) / 10) * 10) / 10, p < 3);
}));
// Ana: 4,5 y 3,2 en Español y nada más; debe promediar 3,9 «de 2 periodos». Beto no tiene ninguna nota.
poner('n0', 'Español', 2, 4.5, true);
poner('n0', 'Español', 3, 3.2, true);
const asistencia = [];
for (let d = 0; d < 60; d++) {
  const fecha = new Date(Date.UTC(ANO, 6, 6 + d)).toISOString().slice(0, 10);
  NOMBRES.forEach((_, i) => asistencia.push({ grupo_id: 'g1', estudiante_id: `n${i}`, fecha, estado: i === 0 && d % 10 < 2 ? (d % 20 === 0 ? 'excusa' : 'ausente') : 'presente' }));
}
const guardadas = [];

const atender = (rol) => async (u, q) => {
  const p = u.pathname.replace('/rest/v1/', '');
  const id = (k) => u.searchParams.get(k)?.replace(/^eq\./, '');
  // Igual que la nube: nunca más de 1.000 filas por consulta.
  const pagina = (filas) => { const d = Number(u.searchParams.get('offset') ?? 0); return { json: filas.slice(d, d + Math.min(1000, Number(u.searchParams.get('limit') ?? 1000))) }; };
  if (p === 'rpc/mi_perfil') return { json: { rol, nombre: 'Profe Laura', colegio_id: 'c1', activo: true } };
  if (p === 'rpc/mis_codigos') return { json: GRUPOS.map((g) => ({ grupo_id: g.id, codigo: 'PAT34' })) };
  if (p === 'grupos') return { json: u.search.includes('not.is.null') ? [] : GRUPOS };
  if (p === 'colegios') return { json: [{ nombre: 'I.E. Prueba', escudo: null, color_1: null, color_2: null }] };
  if (p === 'escalas_colegio') return { json: [{ colegio_id: 'c1', min_basico: 3, min_alto: 4, min_superior: 4.6, actualizado_en: `${ANO}-01-01` }] };
  if (p === 'estudiantes') return { json: id('grupo_id') && !id('grupo_id').startsWith('in') ? ninos.filter((n) => n.grupo_id === id('grupo_id')) : ninos };
  if (p === 'notas_periodo') return pagina(notas.filter((n) => (!id('grupo_id') || n.grupo_id === id('grupo_id')) && (!id('periodo') || n.periodo === Number(id('periodo'))) && (!id('materia') || n.materia === id('materia'))));
  if (p === 'asistencia') return pagina(asistencia.filter((a) => a.grupo_id === id('grupo_id')));
  if (p === 'rpc/guardar_notas') {
    const c = JSON.parse(q.postData());
    guardadas.push(c);
    for (const n of c.p_notas) {
      const v = notas.find((x) => x.estudiante_id === n.estudiante && x.periodo === c.p_periodo && x.materia === c.p_materia);
      if (v) Object.assign(v, { valor: n.valor, observacion: n.observacion || null, publicada: false });
      else notas.push({ grupo_id: c.p_grupo, estudiante_id: n.estudiante, periodo: c.p_periodo, materia: c.p_materia, valor: n.valor, observacion: n.observacion || null, publicada: false, actualizado_en: new Date().toISOString() });
    }
    return { json: c.p_notas.length };
  }
  return undefined;
};

let malas = 0;
const comprobar = (ok, texto) => { console.log(`${ok ? 'ok' : 'FALLA'}  ${texto}`); if (!ok) malas++; };
const servidor = await servir();
const nav = await chromium.launch();
const errores = [];
async function abrir(ancho, alto) {
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, deviceScaleFactor: 2, serviceWorkers: 'block', locale: 'es-CO', acceptDownloads: true });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1' } }))]);
  await simularSupabase(c, atender('docente'));
  const p = await c.newPage();
  p.on('pageerror', (e) => errores.push(String(e)));
  return { c, p, ir: async (r) => { await p.goto(new URL(r, URL_APP).href); await p.waitForLoadState('networkidle'); await p.waitForTimeout(500); }, foto: (n, todo = false) => p.screenshot({ path: `${CAPTURAS}/notas-${n}.png`, fullPage: todo }) };
}
const sinDesborde = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const esp = encodeURIComponent('Español');
try {
  for (const [ancho, alto, s] of [[1440, 900, 'pc'], [390, 844, 'cel']]) {
    const { c, p, ir, foto } = await abrir(ancho, alto);
    await ir('/docente/notas');
    comprobar((await p.locator('main').innerText()).includes('3B') && (await p.locator('main').innerText()).includes('Transición A'), `${s}: primero se escoge el grupo`);
    await foto(`1-grupos-${s}`);
    await ir('/docente/notas/g1');
    const t = await p.locator('main').innerText();
    comprobar(MATERIAS.every((m) => t.includes(m)), `${s}: las cuatro materias con notas`);
    await foto(`2-materias-${s}`, true);
    comprobar(await sinDesborde(p), `${s}: materias sin desborde`);
    await p.getByRole('button', { name: /^(Periodo )?3$/ }).first().click();
    await p.waitForTimeout(200);
    await foto(`2b-materias-p3-${s}`, true);
    comprobar(/Ana/.test(await p.locator('main').innerText()), `${s}: aviso de Ana, que bajó y faltó`);
    await ir(`/docente/notas/g1/materia/${esp}`);
    const m = await p.locator('main').innerText();
    comprobar(/3,9/.test(m) && /de 2 periodos/.test(m), `${s}: Ana promedia 3,9 de 2 periodos, sin contar lo que falta`);
    comprobar(/Sin nota/.test(m) && !/Archivado/.test(m) && !/\b0,0\b/.test(m), `${s}: lo vacío dice «Sin nota», sin ceros ni niños archivados`);
    await foto(`3-materia-${s}`);
    comprobar(await sinDesborde(p), `${s}: materia sin desborde de página`);
    if (s === 'pc') {
      comprobar(await p.evaluate(() => { const t = document.querySelector('table'); let e = t; while (e && !/(auto|scroll)/.test(getComputedStyle(e).overflowY)) e = e.parentElement; if (!e) return false; e.scrollTop = 300; const h = t.querySelector('thead th').getBoundingClientRect(); return Math.abs(h.top - e.getBoundingClientRect().top) < 6; }), 'pc: el encabezado queda fijo al bajar');
      await foto('3b-materia-abajo-pc');
    } else comprobar((await p.locator('main table:visible').count()) === 0, 'cel: lista en vez de tabla');
    const antes = guardadas.length;
    await p.getByRole('button', { name: /Ana.*Español.*periodo 3/i }).first().click();
    await p.waitForSelector('[role=dialog]');
    await foto(`4-detalle-${s}`);
    await p.getByRole('button', { name: 'Corregir' }).click();
    comprobar(/dejarán de verla/.test(await p.locator('[role=dialog]').innerText()) === (s === 'pc'), `${s}: avisa solo si las familias la veían`);
    await p.locator('[role=dialog] input[inputmode=decimal]').fill('9');
    await p.getByRole('button', { name: 'Guardar' }).click();
    comprobar(guardadas.length === antes, `${s}: no guarda un 9`);
    await p.locator('[role=dialog] input[inputmode=decimal]').fill(s === 'pc' ? '3,3' : '3,6');
    await foto(`4b-corregir-${s}`);
    await p.getByRole('button', { name: 'Guardar' }).click();
    await p.waitForTimeout(600);
    comprobar(guardadas.length === antes + 1 && guardadas.at(-1).p_notas.length === 1, `${s}: guarda solo la nota corregida`);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(300);
    comprobar((await p.locator('[role=dialog]').count()) === 0, `${s}: Escape cierra el panel`);
    await ir('/docente/notas/g1/periodo');
    await foto(`5-periodo-${s}`);
    comprobar(await sinDesborde(p), `${s}: periodo sin desborde de página`);
    await ir('/docente/notas/g1/nino/n0');
    await foto(`6-nino-${s}`, true);
    comprobar(/Ana/.test(await p.locator('main').innerText()) && await sinDesborde(p), `${s}: la hoja de un niño`);
    const chicos = await p.evaluate(() => [...document.querySelectorAll('main button, main a.boton')].filter((b) => b.offsetParent && b.getBoundingClientRect().height < 44).map((b) => b.textContent.trim().slice(0, 30)));
    comprobar(!chicos.length, `${s}: botones de 44 px o más (${chicos.join(', ')})`);
    await ir('/docente/notas/g2');
    const tr = await p.locator('main').innerText();
    comprobar(/Luz/.test(tr) && !/\d,\d/.test(tr) && !/Promedio/.test(tr), `${s}: transición sin números`);
    await foto(`7-transicion-${s}`, true);
    if (s === 'pc') {
      await ir(`/docente/notas/g1/materia/${esp}`);
      const baja = p.waitForEvent('download', { timeout: 8000 });
      await p.getByRole('button', { name: 'Excel' }).first().click();
      comprobar(/\.xlsx$/.test((await baja).suggestedFilename()), 'pc: descarga el Excel');
      await p.emulateMedia({ media: 'print' });
      await foto('8-impreso-pc', true);
      await p.emulateMedia({ media: 'screen' });
      // Sin señal: dos correcciones seguidas de la misma materia deben quedar las dos en la cola.
      await c.setOffline(true);
      for (const [nino, v] of [['Carla', '4,1'], ['Dani', '4,2']]) {
        await p.getByRole('button', { name: new RegExp(`${nino}.*Español.*periodo 3`, 'i') }).first().click();
        await p.getByRole('button', { name: /Corregir|Poner nota/ }).click();
        await p.locator('[role=dialog] input[inputmode=decimal]').fill(v);
        await p.getByRole('button', { name: 'Guardar' }).click();
        await p.waitForTimeout(500);
        await p.keyboard.press('Escape');
        await p.waitForTimeout(200);
      }
      const cola = await p.evaluate(() => Object.values(JSON.parse(localStorage.getItem('pc_cola_notas_v1') ?? '{}')).flat().flatMap((x) => x.notas.map((n) => n.valor)));
      comprobar(cola.includes(4.1) && cola.includes(4.2), `pc: sin señal no se pierde ninguna corrección (${cola})`);
      comprobar(/4,1/.test(await p.locator('main').innerText()), 'pc: sin señal la nota nueva se ve en la tabla');
      await foto('9-sin-senal-pc');
    }
    await c.close();
  }
  comprobar(!errores.length, `sin errores de la página (${errores.slice(0, 3).join(' | ')})`);
} finally { await nav.close(); servidor.kill(); }
console.log(malas ? `${malas} fallas` : 'TODO BIEN', CAPTURAS);
process.exit(malas ? 1 : 0);
