// Avisos que solo salen si hacen falta (ficha docs/fichas/phva-organico.md): uno por pantalla y con descansos.
// Uso: `npm run build`, luego `node scripts/pruebas/avisos.mjs`.
import { readFileSync } from 'node:fs';
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const aMedias = (tema, clase1, fecha) => ({ grupo_id: 'g1', cartilla_id: 'ingles-3', tema_id: tema, clase1, clase2: null, estado: 'en-curso', ajustes: { cierre: { como: 'a-medias', fecha } } });

async function abrir(nav, ruta, { planes = [], ahora = '2027-02-10T15:00', ancho = 390, alto = 844, guardado = {}, conApoyo = false } = {}) {
  const base = { planes };
  const refuerzo = { id: 'r1', estudiante_id: 'n1', grupo_id: 'g1', materia: 'Inglés', periodo: 1, que_reforzar: 'x', actividad_apoyo: 'y', fecha_compromiso: '2027-02-20', estado: 'pendiente', creado_en: '2027-02-01', actualizado_en: '2027-02-01' };
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO', acceptDownloads: true });
  const sesion = sesionAdulto('docente', { vence: Date.parse('2099-01-01'), perfil: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1' } });
  await c.addInitScript((todo) => { if (sessionStorage.getItem('puesto')) return; sessionStorage.setItem('puesto', '1'); for (const [k, v] of todo) localStorage.setItem(k, v); }, Object.entries({ [LLAVE_ADULTO]: JSON.stringify(sesion), ...guardado }));
  await simularSupabase(c, async (u, q) => {
    const p = u.pathname;
    if (p === '/rest/v1/rpc/mi_perfil') return { json: { rol: 'docente', nombre: 'Profe', colegio_id: 'c1', activo: true } };
    if (p === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: 'g1', codigo: 'PAT34' }] };
    if (p === '/rest/v1/grupos') return { json: [{ id: 'g1', nombre: 'Tercero A', grado: '3°', colegio_id: 'c1', cartilla_id: 'ingles-3' }] };
    if (p === '/rest/v1/refuerzos_recuperacion') return { json: conApoyo ? [refuerzo] : [] };
    if (p === '/rest/v1/estudiantes') return { json: [{ id: 'n1', apodo: 'Sol', avatar: 'a1', autorizacion: true, archivado_en: null }] };
    if (p === '/rest/v1/planes_tema') {
      if (q.method() === 'GET') return { json: base.planes };
      const nuevas = [JSON.parse(q.postData())].flat();
      base.planes = [...base.planes.filter((x) => !nuevas.some((n) => n.tema_id === x.tema_id)), ...nuevas];
      return { json: nuevas };
    }
    return null;
  });
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  await p.clock.setFixedTime(new Date(`${ahora}:00-05:00`));
  await p.goto(new URL(ruta, URL_APP).href);
  await p.waitForLoadState('networkidle');
  await p.waitForTimeout(500);
  return { c, p, base, errores };
}
const aviso = (p) => p.locator('.aviso-util');
const boton = (p, t) => aviso(p).getByRole('button', { name: t, exact: true });
const recargar = async (p) => { await p.reload(); await p.waitForLoadState('networkidle'); await p.waitForTimeout(500); };

/** Toca el botón de descarga visible y devuelve cuántas hojas trae el PDF. */
const hojasPdf = async (p, nombre) => {
  const espera = p.waitForEvent('download', { timeout: 60000 });
  await p.locator('button:visible', { hasText: nombre }).first().click();
  const texto = readFileSync(await (await espera).path(), 'latin1');
  return (texto.match(/\/Type \/Page /g) ?? []).length;
};

const servidor = await servir();
const nav = await chromium.launch();
try {
  {
    const { c, p } = await abrir(nav, '/docente/fichas');
    comprobar((await aviso(p).count()) === 0, 'sin nada que decir, Armar ficha no muestra aviso');
    await c.close();
  }
  for (const [ancho, alto] of [[390, 844], [1600, 1000]]) {
    const { c, p, errores } = await abrir(nav, '/docente/fichas', { planes: [aMedias('numeros', '2027-02-08', '2027-02-08')], ancho, alto });
    const temas = await p.evaluate(() => [...document.querySelectorAll('select option')].map((o) => o.value).filter((v) => /^[mp]:/.test(v)));
    if (!(await aviso(p).count())) console.log('      temas del selector:', temas.slice(0, 8).join(' '));
    comprobar((await aviso(p).count()) === 1 && (await aviso(p).getAttribute('data-regla')) === 'kit-repaso', `${ancho}px: un solo aviso, repaso del tema a medias`);
    const m = await p.evaluate(() => ({ desborde: document.documentElement.scrollWidth > innerWidth, alto: Math.min(...[...document.querySelectorAll('.aviso-util button')].map((b) => b.getBoundingClientRect().height)) }));
    comprobar(!m.desborde && m.alto >= 48, `${ancho}px: sin desborde, toque ${Math.round(m.alto)} px`);
    await p.screenshot({ path: `${CAPTURAS}/aviso-ficha-${ancho}.png` });
    comprobar(!errores.length, `${ancho}px: sin errores ${errores[0] ?? ''}`);
    await c.close();
  }
  {
    const { c, p } = await abrir(nav, '/docente/fichas', { planes: [aMedias('numeros', '2027-02-08', '2027-02-08')] });
    await boton(p, 'Ignorar').click();
    comprobar((await aviso(p).count()) === 0, 'ignorar lo quita y no sale otro detrás');
    await recargar(p);
    comprobar((await aviso(p).count()) === 1, 'ignorado una vez: vuelve a salir');
    await boton(p, 'Ignorar').click();
    await recargar(p);
    comprobar((await aviso(p).count()) === 0, 'ignorado dos veces: descansa');
    await p.clock.setFixedTime(new Date('2027-02-16T15:00:00-05:00'));
    await recargar(p);
    comprobar((await aviso(p).count()) === 0, 'a los 6 días sigue descansando');
    await p.clock.setFixedTime(new Date('2027-02-17T15:00:00-05:00'));
    await recargar(p);
    comprobar((await aviso(p).count()) === 1, 'a los 7 días vuelve');
    await boton(p, 'No volver a mostrar').click();
    await p.clock.setFixedTime(new Date('2027-06-17T15:00:00-05:00'));
    await recargar(p);
    comprobar((await aviso(p).count()) === 0, '«No volver a mostrar» lo quita para siempre');
    await c.close();
  }
  {
    const { c, p } = await abrir(nav, '/docente/fichas', { planes: [aMedias('numeros', '2027-02-08', '2027-02-08')], ancho: 1600, alto: 1000 });
    comprobar((await hojasPdf(p, 'Kit de la semana')) === 3, 'sin aplicar, el kit trae 3 hojas');
    await boton(p, 'Sumar').click();
    comprobar((await hojasPdf(p, 'Kit de la semana')) === 4, 'con el repaso, el kit trae 4 hojas');
    const antes = await hojasPdf(p, 'Descargar PDF');
    await recargar(p);
    comprobar((await aviso(p).getAttribute('data-regla')) === 'ficha-repetida' && antes > 0, 'la misma ficha otra vez: ofrece ejercicios nuevos');
    await boton(p, 'Cambiar').click();
    comprobar((await aviso(p).count()) === 0, 'al cambiar los ejercicios se quita');
    await c.close();
  }
  {
    const o = { conApoyo: true, ancho: 1600, alto: 1000 };
    const { c, p } = await abrir(nav, '/docente/fichas', o);
    comprobar((await aviso(p).getAttribute('data-regla').catch(() => null)) === 'copia-apoyo', 'con apoyos abiertos ofrece una copia más grande');
    const texto = await p.locator('body').innerText();
    comprobar(!/PIAR|refuerzo abierto|Sol\b/i.test(await aviso(p).innerText()) && !/PIAR/.test(texto), 'no nombra a nadie ni dice PIAR');
    await p.screenshot({ path: `${CAPTURAS}/aviso-apoyo-1600.png` });
    const sin = await hojasPdf(p, 'Descargar PDF');
    await boton(p, 'Sumar').click();
    comprobar((await hojasPdf(p, 'Descargar PDF')) === sin + 1, 'la copia sale como una hoja más');
    await c.close();
    const b = await abrir(nav, '/docente/fichas', { ...o, guardado: { pc_proyectando: String(Date.parse('2027-02-10T14:50:00-05:00')) } });
    comprobar((await aviso(b.p).count()) === 0, 'si se proyectó hace poco, no habla de apoyos');
    await b.c.close();
  }
  {
    const { c, p } = await abrir(nav, '/docente/calendario', { planes: [aMedias('escuela', '2027-04-12', '2027-04-12')], ahora: '2027-04-20T15:00' });
    comprobar((await aviso(p).getAttribute('data-regla').catch(() => null)) === 'nivelacion', 'al empezar el periodo 2 ofrece retomar lo pendiente del 1');
    await p.screenshot({ path: `${CAPTURAS}/aviso-nivelacion-390.png` });
    await c.close();
  }
  {
    const { c, p } = await abrir(nav, '/docente/calendario', { planes: [aMedias('escuela', '2027-04-12', '2027-04-12')], ahora: '2027-05-20T15:00' });
    comprobar((await aviso(p).count()) === 0, 'a mitad de periodo ya no lo ofrece');
    await c.close();
  }
} finally {
  await nav.close();
  servidor.kill?.();
}
console.log(fallos.length ? `Avisos: ${fallos.length} fallas.` : 'Avisos: todo bien.');
process.exit(fallos.length ? 1 : 0);
