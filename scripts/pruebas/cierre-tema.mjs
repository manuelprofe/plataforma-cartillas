// Cierre de un toque en Hoy (ficha docs/fichas/phva-organico.md), con Supabase simulado y reloj fijo.
// Uso: `npm run build`, luego `node scripts/pruebas/cierre-tema.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const bloque = (dia, inicio, fin) => ({ id: `b${dia}`, dia, inicio, fin, grupoId: 'g1', grupoNombre: 'Tercero A', materia: 'ingles' });
const LUN_MIE = [bloque(1, '08:00', '09:00'), bloque(3, '08:00', '09:00')];
const fila = (clase1, clase2, extra = {}) => ({ grupo_id: 'g1', cartilla_id: 'ingles-3', tema_id: 'escuela', clase1, clase2, estado: 'en-curso', ajustes: {}, ...extra });

async function abrir(nav, { ahora, planes, horario = LUN_MIE, ancho = 390, alto = 844 }) {
  const base = { planes, guardados: [], sinRed: false };
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  const sesion = sesionAdulto('docente', { vence: Date.parse('2099-01-01'), perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } });
  await c.addInitScript(([k, v, h]) => { localStorage.setItem(k, v); localStorage.setItem('pc_horario_clases_v1', h); }, [LLAVE_ADULTO, JSON.stringify(sesion), JSON.stringify({ version: 1, bloques: horario })]);
  await simularSupabase(c, async (u, q) => {
    const p = u.pathname;
    if (p === '/rest/v1/rpc/mi_perfil') return { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } };
    if (p === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'PAT34' }] };
    if (p === '/rest/v1/grupos') return { json: [{ id: 'g1', nombre: 'Tercero A', grado: '3°', colegio_id: 'c1', cartilla_id: 'ingles-3' }] };
    if (p === '/rest/v1/planes_tema') {
      if (base.sinRed) return { abortar: true };
      if (q.method() === 'GET') return { json: base.planes };
      const nuevas = [JSON.parse(q.postData())].flat().map(({ actualizado, ...n }) => n);
      base.envios = (base.envios ?? 0) + 1;
      // La fila del tema cerrado va primero: queda de última en guardados para leerla con at(-1).
      base.guardados.push(...[...nuevas].reverse());
      base.planes = [...base.planes.filter((x) => !nuevas.some((n) => n.tema_id === x.tema_id)), ...nuevas];
      return { json: nuevas };
    }
    return null;
  });
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  await p.clock.setFixedTime(new Date(`${ahora}:00-05:00`));
  await p.goto(new URL('/docente', URL_APP).href);
  await p.waitForSelector('.hoy-sigue');
  await p.waitForLoadState('networkidle');
  return { c, p, base, errores };
}
const cierre = (p) => p.locator('.hoy-cierre');
const boton = (p, t) => cierre(p).getByRole('button', { name: t, exact: true });

const servidor = await servir();
const nav = await chromium.launch();
try {
  for (const [ancho, alto] of [[390, 844], [1600, 1000]]) {
    const { c, p, base, errores } = await abrir(nav, { ahora: '2027-02-10T15:00', planes: [fila('2027-02-08', '2027-02-10')], ancho, alto });
    await cierre(p).waitFor();
    const m = await p.evaluate(() => ({ desborde: document.documentElement.scrollWidth > innerWidth, alto: Math.min(...[...document.querySelectorAll('.hoy-cierre button')].map((b) => b.getBoundingClientRect().height)) }));
    comprobar(!m.desborde && m.alto >= 48, `${ancho}px: pregunta visible, sin desborde, toque ${Math.round(m.alto)} px`);
    await p.screenshot({ path: `${CAPTURAS}/cierre-1-${ancho}.png` });
    await boton(p, 'A medias').click();
    await boton(p, 'Mover').waitFor();
    const t = await cierre(p).innerText();
    comprobar(t.includes('lunes, 15 de febrero') || t.includes('lunes 15 de febrero'), `${ancho}px: propone el siguiente día de clase (${t.split('\n')[0]})`);
    await p.screenshot({ path: `${CAPTURAS}/cierre-2-${ancho}.png` });
    await boton(p, 'Mover').click();
    await boton(p, 'Deshacer').waitFor();
    const g = base.guardados.at(-1);
    comprobar(g.clase1 === '2027-02-08' && g.clase2 === '2027-02-15' && g.ajustes.cierre.como === 'a-medias', `${ancho}px: mueve la clase 2 y anota «a medias»`);
    await p.screenshot({ path: `${CAPTURAS}/cierre-3-${ancho}.png` });
    await boton(p, 'Deshacer').click();
    await boton(p, 'Listo').waitFor();
    comprobar(base.guardados.at(-1).clase2 === '2027-02-10' && !base.guardados.at(-1).ajustes.cierre, `${ancho}px: deshacer devuelve el plan y vuelve a preguntar`);
    comprobar(!errores.length, `${ancho}px: sin errores ${errores[0] ?? ''}`);
    await c.close();
  }
  {
    const { c, p, base } = await abrir(nav, { ahora: '2027-03-17T15:00', planes: [fila('2027-03-17', null)] });
    await boton(p, 'No se dio').click();
    await boton(p, 'Mover').click();
    await boton(p, 'Deshacer').waitFor();
    const g = base.guardados.at(-1);
    comprobar(g.clase1 === '2027-03-24' && g.clase2 === null && g.estado === 'por-hacer', `salta el festivo del lunes 22 de marzo (${g.clase1})`);
    await c.close();
  }
  {
    const otra = { ...fila('2027-02-15', '2027-02-17'), tema_id: 'colores', estado: 'por-hacer' };
    const lejos = { ...fila('2027-03-01', null), tema_id: 'animales', estado: 'por-hacer' };
    const { c, p, base } = await abrir(nav, { ahora: '2027-02-10T15:00', planes: [fila('2027-02-10', null), otra, lejos] });
    await boton(p, 'A medias').click();
    await boton(p, 'Mover').waitFor();
    comprobar((await cierre(p).innerText()).includes('Se corren 2 clases'), 'mes lleno: avisa cuántas clases se corren');
    await p.screenshot({ path: `${CAPTURAS}/cierre-corre-390.png` });
    const envios = base.envios;
    await boton(p, 'Mover').click();
    await boton(p, 'Deshacer').waitFor();
    const de = (t) => base.planes.find((x) => x.tema_id === t);
    comprobar(de('escuela').clase2 === '2027-02-15' && de('colores').clase1 === '2027-02-17' && de('colores').clase2 === '2027-02-22' && de('animales').clase1 === '2027-03-01', 'corre las siguientes hasta el primer día libre y no toca las demás');
    comprobar(base.envios === envios + 1, 'todo el corrimiento va en un solo envío');
    await boton(p, 'Deshacer').click();
    await boton(p, 'Listo').waitFor();
    comprobar(de('escuela').clase2 === null && de('colores').clase1 === '2027-02-15' && de('colores').clase2 === '2027-02-17', 'deshacer devuelve todas las clases');
    await c.close();
  }
  for (const [nombre, o] of [
    ['la clase de hoy no ha terminado', { ahora: '2027-02-10T07:30', planes: [fila('2027-02-08', '2027-02-10')] }],
    ['el tema ya está hecho', { ahora: '2027-02-10T15:00', planes: [fila('2027-02-08', null, { estado: 'hecho' })] }],
    ['ya se cerró sin mover', { ahora: '2027-02-10T15:00', planes: [fila('2027-02-08', null, { ajustes: { cierre: { como: 'a-medias', fecha: '2027-02-08' } } })] }],
    ['pasó hace más de 21 días', { ahora: '2027-02-10T15:00', planes: [fila('2027-01-11', null)] }],
  ]) {
    const { c, p } = await abrir(nav, o);
    await p.waitForTimeout(400);
    comprobar((await cierre(p).count()) === 0, `no pregunta si ${nombre}`);
    await c.close();
  }
  {
    const { c, p, base } = await abrir(nav, { ahora: '2027-02-10T15:00', planes: [fila('2027-02-08', null)] });
    await cierre(p).waitFor();
    base.sinRed = true;
    await boton(p, 'Listo').click();
    await boton(p, 'Deshacer').waitFor();
    comprobar((await cierre(p).innerText()).includes('Sube cuando vuelva la señal') && !base.guardados.length, 'sin señal: queda en el aparato y lo dice');
    await p.reload();
    await p.waitForSelector('.hoy-sigue');
    await p.waitForTimeout(600);
    comprobar((await cierre(p).count()) === 0, 'sin señal y al recargar: recuerda el cierre');
    base.sinRed = false;
    await p.evaluate(() => window.dispatchEvent(new Event('online')));
    await p.waitForFunction(() => !localStorage.getItem('pc_cola_planes_v1'), null, { timeout: 20000 });
    comprobar(base.guardados.length === 1 && base.guardados[0].estado === 'hecho', 'al volver la señal sube una sola vez');
    await c.close();
  }
} finally { await nav.close(); servidor.kill(); }
if (fallos.length) { console.log('Fallos:', fallos.join(' | ')); process.exit(1); }
console.log('Cierre de tema: todo bien.');
