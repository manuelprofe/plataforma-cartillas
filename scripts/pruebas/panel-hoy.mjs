// Prueba del Panel del profe "Hoy" (ficha docs/fichas/panel-hoy.md, migración 022, rediseño E20/E20b).
// Comprueba a 390 px, 1280 px y 1440 px sin salir a la red (Supabase simulado):
//   1. Botones fijos abajo en celular (Hoy, Planear, Preparar, Clase, Revisar) y en PC menú lateral + "Su día" a la izquierda.
//   2. Buscador único sin internet (niño, herramienta, guía de Goma), tarjeta "Sigue ahora" con hoja de clase,
//      botones diarios (asistencia, notas, tareas, proyectar), lo pendiente a un toque, "Mi grupo" y "Tres tiempos de la clase".
//   3. Cuadrícula de pelotas sincronizadas desde estudiantes.pelota; hoja rápida (<= 2 toques) con caritas
//      de ánimo privadas (Contento, Tranquilo, Necesita apoyo) y las 4 estelas (Buen compañero, Superación,
//      Participar y Colaborar) con deshacer de 5 segundos.
//   4. Tres herramientas de aula en modo avión (Temporizador con Goma, Equipos al azar, Medidor de ruido).
//   5. Vista al proyectar (desde "Abrir clase" -> "Proyectar"): pelotas con apodos y estelas del día,
//      NUNCA caritas ni alertas, y cortina al terminar.
//   6. Recordar correo al entrar (nunca la contraseña) y sincronización de pelota desde el aparato del niño.
//   7. Sin migración 022: todo sigue funcionando con aviso amable y sin errores en consola.
// Cambios del rediseño respecto a la versión anterior (funciones retiradas o movidas):
//   - La tarjeta desplegable/lateral "Brújula del profe" (`summary.hoy-brujula-desplegable__resumen` / `.hoy-brujula`)
//     y el "consejo diario de Goma con aviso de buzón pendiente" fueron reemplazados por la sección
//     "Tres tiempos de la clase" (1. Inicio, 2. Desarrollo, 3. Cierre) y el panel lateral izquierdo "Su día" (`.hoy-dia`).
//   - Las 4 tarjetas KPI (`.hoy-kpis`) fueron reemplazadas por la fila "Falta por hacer" (27 dic: arriba, con un toque por
//     pendiente; ya no hay hoja lateral intermedia) y el widget "Mi grupo".
//   - "Proyectar" pasó de `.hoy-clase-panel` a la hoja lateral de "Abrir clase" (`.hoy-sigue__tarjeta` -> "Proyectar").
//   - En la pantalla "Más" de celular, "Mi día y buzón" pasó a llamarse "Mi día".
// Uso: `npm run build`, luego `node scripts/pruebas/panel-hoy.mjs`.
import { mkdirSync } from 'node:fs';
import { abrirParteFamilia, chromium, servir, abrir, URL_APP, CAPTURAS, LLAVE_ADULTO, BASE_JUGADO, CLAVE, FAROLES, conMisiones, sesionAdulto, simularSupabase } from './comun.mjs';

const CAPTURAS_REPO = 'scripts/pruebas/capturas';
mkdirSync(CAPTURAS_REPO, { recursive: true });

const url = (r) => new URL(r, URL_APP).href;
const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const foto = (p, n) => p.screenshot({ path: `${CAPTURAS}/panel-hoy-${n}.png` });
const hoyCo = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());

const medir = (p, selector) =>
  p.evaluate((sel) => {
    const desborde = document.documentElement.scrollWidth > innerWidth;
    const elems = [...document.querySelectorAll(sel)].filter((b) => b.offsetParent && getComputedStyle(b).visibility !== 'hidden');
    const toque = elems.length ? Math.min(...elems.map((b) => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); })) : 99;
    return { desborde, toque };
  }, selector);

function nuevaBase({ sin022 = false } = {}) {
  return {
    sin022,
    grupo: { id: 'g1', nombre: 'Transición A', grado: 'Preescolar', colegio_id: 'c1', codigo: 'PAT34', cartilla_id: 'ingles-3' },
    ninos: [
      { id: 's1', grupo_id: 'g1', apodo: 'Andrés', avatar: 'tavi', autorizacion: '2026-11-01', archivado_en: null, pelota: 'futbol' },
      { id: 's2', grupo_id: 'g1', apodo: 'Camila', avatar: 'mika', autorizacion: '2026-11-01', archivado_en: null, pelota: 'colores' },
      { id: 's3', grupo_id: 'g1', apodo: 'Isabela', avatar: 'bruno', autorizacion: '2026-11-01', archivado_en: null, pelota: 'voleibol' },
      { id: 's4', grupo_id: 'g1', apodo: 'Samuel', avatar: 'tavi', autorizacion: '2026-11-01', archivado_en: null, pelota: 'basquet' },
    ],
    planes: [{ grupo_id: 'g1', cartilla_id: 'ingles-3', tema_id: 'escuela', clase1: hoyCo, clase2: null, estado: 'en-curso' }],
    tareas: [{ id: 't1', grupo_id: 'g1', cartilla_id: 'ingles-3', mision_id: 'bosque-school', desde: '2026-11-01', hasta: '2099-12-31' }],
    progreso: [{ estudiante_id: 's1', cartilla_id: 'ingles-3', mision_id: 'bosque-school', actualizado: hoyCo }],
    mensajes: [
      {
        id: 'm1',
        grupo_id: 'g1',
        estudiante_id: 's3',
        mensaje: 'Buenos días profe, hoy Isabela llegó cansada, así que le aviso por si necesita descansar.',
        estado: 'pendiente',
        fuera_horario: false,
        respuesta_automatica: null,
        respuesta: null,
        creado: '2026-12-07T11:30:00Z',
        respondido_en: null,
      },
    ],
    animos: [{ estudiante_id: 's1', grupo_id: 'g1', fecha: hoyCo, animo: 'contento' }],
    estrellas: [{ estudiante_id: 's2', motivo: 'buen_companero', cantidad: 1, creado: hoyCo }],
    llamadas: [],
    asistencias: [],
    pelotasGuardadas: [],
  };
}

function atender(base) {
  return async (u, q) => {
    const p = u.pathname;
    const m = q.method();
    const cuerpo = q.postData() ? JSON.parse(q.postData()) : {};
    if (p === '/auth/v1/signup') return { json: { access_token: 'anon-1', refresh_token: 'ra', expires_in: 3600, user: { id: 'aparato' } } };
    if (p === '/auth/v1/token') return { json: { access_token: 'falso-docente', refresh_token: 'r-d', expires_in: 3600, user: { email: cuerpo.email } } };
    if (p === '/rest/v1/rpc/mi_perfil') return { json: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1', activo: true } };
    if (p === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: base.grupo.id, codigo: base.grupo.codigo }] };
    if (p === '/rest/v1/grupos' && m === 'GET') return { json: [base.grupo] };
    if (p === '/rest/v1/colegios') return { json: [{ nombre: 'I.E. Jorge Barco Mora' }] };
    if (p === '/rest/v1/planes_tema') return { json: base.planes };
    if (p === '/rest/v1/tareas_grupo') return { json: base.tareas };
    if (p === '/rest/v1/progreso_misiones') return { json: base.progreso };
    if (p === '/rest/v1/calendario_escolar') return { json: [] };
    if (p === '/rest/v1/novedades_muro') return { json: [] };
    if (p === '/rest/v1/mensajes_buzon') return { json: base.mensajes };
    if (p === '/rest/v1/entregas_planeacion' && u.searchParams.get('estado') === 'eq.ajustar') return { json: [{ planeacion_id: 'pl1', titulo: 'Números · 45 min' }] };

    if (p === '/rest/v1/estudiantes') {
      const sel = u.searchParams.get('select') ?? '';
      if (base.sin022 && sel.includes('pelota')) {
        return { status: 400, json: { code: '42703', message: 'column estudiantes.pelota does not exist' } };
      }
      if (sel.startsWith('grupo_id')) return { json: base.ninos.map((n) => ({ grupo_id: n.grupo_id, archivado_en: n.archivado_en })) };
      return { json: base.ninos };
    }

    if (p === '/rest/v1/animo_diario') {
      if (base.sin022) return { status: 404, json: { code: 'PGRST205', message: 'relation public.animo_diario does not exist' } };
      return { json: base.animos };
    }
    if (p === '/rest/v1/rpc/registrar_animo') {
      if (base.sin022) return { status: 404, json: { code: 'PGRST202', message: 'Could not find the function public.registrar_animo' } };
      base.llamadas.push(`registrar_animo ${cuerpo.p_estudiante} ${cuerpo.p_animo}`);
      base.animos = base.animos.filter((a) => !(a.estudiante_id === cuerpo.p_estudiante && a.fecha === cuerpo.p_fecha));
      base.animos.push({ estudiante_id: cuerpo.p_estudiante, grupo_id: base.grupo.id, fecha: cuerpo.p_fecha, animo: cuerpo.p_animo });
      return { status: 204 };
    }
    if (p === '/rest/v1/rpc/guardar_pelota') {
      if (base.sin022) return { status: 404, json: { code: 'PGRST202', message: 'Could not find the function public.guardar_pelota' } };
      base.pelotasGuardadas.push(cuerpo);
      const n = base.ninos.find((x) => x.id === cuerpo.p_estudiante);
      if (n) n.pelota = cuerpo.p_pelota;
      return { status: 204 };
    }

    if (p === '/rest/v1/asistencia') return { json: [] };
    if (p === '/rest/v1/avisos_ausencia') return { json: base.avisos ?? [] };
    if (p === '/rest/v1/rpc/guardar_asistencia') {
      base.asistencias.push(cuerpo.p_marcas ?? Object.values(cuerpo).find(Array.isArray));
      return { json: base.ninos.length };
    }
    if (p === '/rest/v1/estrellas') {
      return { json: base.estrellas };
    }
    if (p === '/rest/v1/rpc/dar_estrellas') {
      if (base.sin022 && (cuerpo.p_motivo === 'buen_companero' || cuerpo.p_motivo === 'superacion')) {
        return { status: 400, json: { code: 'P0001', message: 'Ese reconocimiento no lo da el docente' } };
      }
      base.llamadas.push(`dar_estrellas ${cuerpo.p_motivo} ${cuerpo.p_estudiantes.join(',')}`);
      for (const e of cuerpo.p_estudiantes) {
        base.estrellas.push({ estudiante_id: e, motivo: cuerpo.p_motivo, cantidad: 1, creado: hoyCo });
      }
      return { json: cuerpo.p_estudiantes.length };
    }
    if (p === '/rest/v1/rpc/responder_mensaje_buzon') {
      const msg = base.mensajes.find((x) => x.id === cuerpo.p_mensaje);
      if (msg) {
        msg.respuesta = cuerpo.p_respuesta;
        msg.estado = 'respondido';
      }
      return { status: 204 };
    }
    return null;
  };
}

async function abrirDocente(navegador, base, { ancho = 390, alto = 844, conSesion = true } = {}) {
  const c = await navegador.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  if (conSesion) {
    await c.addInitScript(
      ([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } },
      [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { correo: 'profe.laura@jorgebarcomora.edu.co', perfil: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1' } }))],
    );
  }
  const pedidos = await simularSupabase(c, atender(base));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !(base.sin022 && /Failed to load resource/.test(m.text())) && !/ERR_INTERNET|ERR_FAILED/.test(m.text()) && errores.push(m.text()));
  return { c, p, errores, pedidos };
}

const servidor = await servir();
const navegador = await chromium.launch();
try {
  // 1. Celular 390 px: menú 4 botones, aviso Goma, clase del día, alertas, buscador, cuadrícula con pelotas,
  //    hoja rápida (ánimo + 4 estelas + deshacer 5 s), 3 herramientas sin internet y proyector seguro.
  {
    const base = nuevaBase();
    const { c, p, errores, pedidos } = await abrirDocente(navegador, base, { ancho: 390, alto: 844 });
    await p.goto(url('/docente'));
    await p.waitForSelector('h1:has-text("Hoy")');
    await p.waitForSelector('.hoy-pendientes__item');


    // Toques >= 56 px y sin desborde en 390 px.
    const med = await medir(p, '.cuadro, .hoy-sigue__tarjeta, .hoy-asistir, .hoy-pendientes__item, nav.pestanas a');
    comprobar(!med.desborde && med.toque >= 48, `Hoy a 390 px: sin desborde, toque mínimo ${Math.round(med.toque)} px (>= 48)`);
    await foto(p, '01-hoy-390');

    // Tarjeta "Sigue ahora" y hoja lateral de detalle de clase (con tema planeado y botón Proyectar).
    // Esperamos a que cargue la próxima clase del plan ("Hoy · Clase 1") antes de abrir la hoja.
    await p.waitForSelector('.hoy-sigue__hora:has-text("Clase 1")');
    const sigueTxt = await p.locator('.hoy-sigue').innerText();
    comprobar(
      /sigue ahora/i.test(sigueTxt) && sigueTxt.includes('Transición A') && sigueTxt.includes('Abrir clase'),
      'muestra la tarjeta "Sigue ahora" con el grupo y el botón Abrir clase',
    );
    await p.click('.hoy-sigue__tarjeta');
    await p.waitForSelector('.hoja-lateral:has-text("Útiles escolares")');
    const detalleTxt = await p.locator('.hoja-lateral').innerText();
    comprobar(
      detalleTxt.includes('Transición A') && detalleTxt.includes('Útiles escolares') && detalleTxt.includes('Proyectar'),
      'la hoja de "Abrir clase" muestra el tema planeado del día y el botón Proyectar',
    );
    await p.click('.hoja-lateral__cerrar');
    await p.waitForSelector('.hoja-lateral', { state: 'detached' });

    // Lo de todos los días y lo pendiente, arriba y a un toque (3 ánimos, 1 mensaje y 3 tareas).
    await p.waitForSelector('.hoy-pendientes__item');
    comprobar(!(await p.locator('nav.pestanas').isVisible()), 'Hoy no repite la barra de abajo');
    const cabe = await p.locator('.cuadros').evaluate((e) => e.getBoundingClientRect().bottom + scrollY);
    comprobar(cabe <= 844, `clase, asistencia, pendientes y los cuatro cuadros caben sin bajar (${Math.round(cabe)} de 844)`);
    comprobar((await p.locator('.hoy-pendientes__item').count()) === 2, 'de entrada salen los dos pendientes más urgentes');
    await p.click('.hoy-pendientes__mas');
    const rapidoTxt = (await p.locator('main').innerText()).replace(/\s+/g, ' ');
    comprobar(
      ['Asistencia', 'Planear', 'Preparar', 'Clase', 'Revisar', 'Pendientes de hoy', '1 planeación con ajustes', '1 mensaje por responder', '3 tareas sin entregar', '3 niños sin registro de ánimo'].every((x) => rapidoTxt.includes(x)),
      `los cuatro cuadros y los pendientes con cifras (${rapidoTxt.slice(0, 240)})`,
    );
    const yRapido = (await p.locator('.cuadros').boundingBox()).y;
    comprobar(yRapido < (await p.locator('.hoy-buscador').boundingBox()).y && yRapido < (await p.locator('.hoy-dia').boundingBox()).y, 'los cuadros van antes del buscador y del horario');
    // Asistencia en dos toques: si nadie faltó, el día también queda guardado.
    await p.click('.hoy-asistir:has-text("Asistencia")');
    await p.waitForSelector('.hoja-lateral:has-text("Asistencia de hoy")');
    await foto(p, '01b-asistencia-390');
    await p.click('.hoja-lateral button:has-text("Guardar: todos vinieron")');
    await p.waitForSelector('.hoy-asistir:has-text("Vinieron todos")');
    await p.waitForTimeout(200);
    comprobar(base.asistencias.length === 1 && base.asistencias[0].length === 4 && base.asistencias[0].every((x) => x.estado === 'presente'), 'dos toques guardan a los 4 como presentes');
    // Uno falta y otro tiene excusa; cerrar con Escape no pierde lo marcado.
    await p.click('.hoy-asistir:has-text("Asistencia")');
    await p.click('.hoy-lista-asist__nino:has-text("Andrés")');
    await p.click('.hoy-lista-asist__nino:has-text("Camila")');
    await p.click('.hoy-lista-asist__nino:has-text("Camila")');
    comprobar((await p.locator('.hoy-lista-asist__pie').innerText()).includes('Guardar: faltaron 2'), 'el botón dice cuántos faltaron');
    await p.keyboard.press('Escape');
    await p.waitForSelector('.hoy-asistir:has-text("Faltaron 2")');
    await p.waitForTimeout(200);
    const ultima = Object.fromEntries(base.asistencias.at(-1).map((x) => [x.estudiante, x.estado]));
    comprobar(base.asistencias.length === 2 && ultima.s1 === 'ausente' && ultima.s2 === 'excusa' && ultima.s3 === 'presente', `cerrar con Escape guarda una sola vez lo marcado (${JSON.stringify(ultima)})`);
    // Abrir y cerrar sin tocar nada no guarda; luego todos vuelven a presentes para lo que sigue.
    await p.click('.hoy-asistir:has-text("Asistencia")');
    await p.click('.hoja-lateral__cerrar');
    await p.waitForTimeout(200);
    comprobar(base.asistencias.length === 2, 'mirar la hoja sin cambiar nada no vuelve a guardar');
    await p.click('.hoy-asistir:has-text("Asistencia")');
    await p.click('.hoy-lista-asist__nino:has-text("Andrés")');
    await p.click('.hoy-lista-asist__nino:has-text("Andrés")');
    await p.click('.hoy-lista-asist__nino:has-text("Camila")');
    await p.click('.hoja-lateral button:has-text("Guardar: todos vinieron")');
    await p.waitForSelector('.hoy-asistir:has-text("Vinieron todos")');

    // Tareas sin hacer y buzón, a un toque desde lo pendiente.
    await p.click('[data-pendiente="tareas"]');
    await p.waitForSelector('.hoy-hoja:has-text("Tareas sin hacer")');
    await p.click('.hoy-hoja__cerrar');
    await p.click('[data-pendiente="buzon"]');
    await p.waitForSelector('.hoy-hoja:has-text("Familia de Isabela")');
    await p.click('.hoy-hoja__cerrar');

    // Los niños, las herramientas y los tres tiempos están en Clase.
    await p.click('.cuadro:has-text("Clase")');
    await p.waitForSelector('nav.pestanas a:visible');
    const tabs = await p.locator('nav.pestanas a:visible').allInnerTexts();
    comprobar(tabs.join(',') === 'Hoy,Planear,Preparar,Clase,Revisar', `dentro de cada parte salen los cinco sitios abajo (${tabs.join(', ')})`);
    await p.waitForSelector('[data-cuadricula-hoy="si"] .nino-pelota-card');
    const medClase = await medir(p, '.hoy-chip, .hoy-sigue__tarjeta, .widget, .hoy-herramienta, .nino-pelota-card');
    comprobar(!medClase.desborde && medClase.toque >= 48, `Clase a 390 px: sin desborde, toque mínimo ${Math.round(medClase.toque)} px (>= 48)`);

    // Tres tiempos de la clase (reemplaza la antigua Brújula del profe) visible en Clase.
    const tiempos = p.locator('section[aria-label="Tres tiempos de la clase"]');
    comprobar(await tiempos.isVisible(), 'celular 390: sección "Tres tiempos de la clase" visible en Clase');
    const tiemposTxt = await tiempos.innerText();
    const medTiempos = await medir(p, 'section[aria-label="Tres tiempos de la clase"] .widget');
    comprobar(
      tiemposTxt.includes('Tres tiempos de la clase') &&
      tiemposTxt.includes('1. Inicio') &&
      tiemposTxt.includes('10 min') &&
      tiemposTxt.includes('2. Desarrollo') &&
      tiemposTxt.includes('25 min') &&
      tiemposTxt.includes('3. Cierre') &&
      tiemposTxt.includes('Goma'),
      'celular 390: "Tres tiempos de la clase" muestra Inicio, Desarrollo y Cierre con tiempos y Goma',
    );
    comprobar(!medTiempos.desborde && medTiempos.toque >= 56, `celular 390: "Tres tiempos de la clase" sin desborde, toque mínimo ${Math.round(medTiempos.toque)} px (>= 56)`);
    await p.screenshot({ path: `${CAPTURAS_REPO}/hoy-tiempos-390.png` });

    // Decisión 3: pelotas sincronizadas en la cuadrícula.
    const imgSamuel = await p.locator('.nino-pelota-card:has-text("Samuel") img').getAttribute('src');
    const imgIsabela = await p.locator('.nino-pelota-card:has-text("Isabela") img').getAttribute('src');
    comprobar(/basquet-icono\.webp$/.test(imgSamuel ?? '') && /voleibol-icono\.webp$/.test(imgIsabela ?? ''), `cuadrícula muestra la pelota elegida de cada niño (${imgSamuel}, ${imgIsabela})`);

    // Decisión 4 y 2: hoja rápida en <= 2 toques (ánimo privado + 4 estelas + deshacer de 5 s).
    await p.click('.nino-pelota-card:has-text("Isabela")');
    await p.waitForSelector('.hoy-hoja:has-text("Isabela")');
    const medHoja = await medir(p, '.hoy-hoja__cerrar, .hoy-animo-btn, .hoy-estela-btn, .reg-chip');
    comprobar(!medHoja.desborde && medHoja.toque >= 56, `hoja rápida del niño: sin desborde, toque mínimo ${Math.round(medHoja.toque)} px (>= 56)`);
    await foto(p, '02-hoja-nino-390');

    // Marcar carita Necesita apoyo.
    await p.click('.hoy-animo-btn[data-animo="apoyo"]');
    await p.waitForFunction(() => document.querySelector('.hoy-animo-btn[data-animo="apoyo"]')?.getAttribute('aria-pressed') === 'true');
    comprobar(base.llamadas.includes('registrar_animo s3 apoyo'), 'ánimo "Necesita apoyo" se registra con registrar_animo');

    // Las 4 estelas conviven en la hoja rápida.
    const estelasTxt = await p.locator('.hoy-estelas-lista').innerText();
    comprobar(
      estelasTxt.includes('Buen compañero') &&
      estelasTxt.includes('Superación') &&
      estelasTxt.includes('Participar') &&
      estelasTxt.includes('Colaborar'),
      'conviven las 4 estelas: Buen compañero, Superación, Participar y Colaborar',
    );

    // Entregar "Superación" y deshacer dentro de los 5 s.
    await p.click('.hoy-estela-btn:has-text("Superación")');
    await p.waitForSelector('.aviso-estrella:has-text("Isabela: Superación")');
    await p.click('.aviso-estrella button:has-text("Deshacer")');
    comprobar((await p.locator('.aviso-estrella').count()) === 0, 'Deshacer dentro de 5 s cancela la estela');

    // Entregar "Buen compañero" y dejar pasar los 5 s para subir a la base.
    await p.click('.nino-pelota-card:has-text("Samuel")');
    await p.waitForSelector('.hoy-hoja:has-text("Samuel")');
    await p.click('.hoy-estela-btn:has-text("Buen compañero")');
    await p.waitForSelector('.aviso-estrella:has-text("Samuel: Buen compañero")');
    await p.waitForFunction(() => document.querySelector('.barra__estado')?.textContent?.includes('Todo guardado'), null, { timeout: 9000 });
    comprobar(base.llamadas.some((l) => l === 'dar_estrellas buen_companero s4'), 'estela Buen compañero sube tras los 5 s');

    // Buscador único sin internet, en Hoy (encuentra niño, herramienta y pregunta de Goma).
    await p.click('nav.pestanas a:has-text("Hoy")');
    await p.waitForSelector('.hoy-pendientes__item');
    await p.waitForLoadState('networkidle');
    await c.setOffline(true);
    const pedidosAntes = pedidos.length;
    await p.fill('.hoy-buscador__input', 'isabela');
    await p.waitForSelector('.hoy-buscador__item:has-text("Isabela")');
    await p.click('.hoy-buscador__item:has-text("Isabela")');
    await p.waitForSelector('.hoy-hoja:has-text("Isabela")');
    await p.click('.hoy-hoja__cerrar');

    await p.fill('.hoy-buscador__input', 'timidos');
    await p.waitForSelector('.hoy-buscador__item:has-text("Guía de Goma")');
    await p.click('.hoy-buscador__item:has-text("Guía de Goma")');
    await p.waitForSelector('.hoy-hoja:has-text("Guía de Goma")');
    await p.click('.hoy-hoja__cerrar');
    comprobar(pedidos.length === pedidosAntes, 'buscador único encuentra niños y guía de Goma sin internet');

    // 3 herramientas de aula en modo avión, en Clase.
    await p.click('.cuadro:has-text("Clase")');
    await p.click('.hoy-herramienta:has-text("Temporizador")');
    await p.waitForSelector('[data-herramienta="temporizador"]');
    await p.click('.hoy-hoja button:has-text("1 min")');
    comprobar((await p.locator('.hoy-timer__cifra').innerText()) === '01:00', 'temporizador con Goma cambia a 01:00 en modo avión');
    await p.click('.hoy-hoja__cerrar');

    await p.click('.hoy-herramienta:has-text("Equipos")');
    await p.waitForSelector('[data-herramienta="equipos"]');
    comprobar((await p.locator('.hoy-equipo').count()) === 2 && (await p.locator('.hoy-equipo__pill').count()) === 4, 'armador de equipos reparte al grupo en modo avión');
    await p.click('.hoy-hoja__cerrar');

    await p.click('.hoy-herramienta:has-text("Medidor de ruido")');
    await p.waitForSelector('[data-herramienta="ruido"]');
    const notaRuido = await p.locator('.hoy-nota-privacidad').innerText();
    comprobar(notaRuido.includes('nunca graba') && notaRuido.includes('ni envía'), 'medidor de ruido explica que nunca graba ni envía audio');
    await p.click('.hoy-hoja button:has-text("Probar simulación")');
    await p.waitForTimeout(200);
    await p.click('.hoy-hoja button:has-text("Detener prueba")');
    await p.click('.hoy-hoja__cerrar');
    await c.setOffline(false);

    // Decisión 5: Vista al proyectar (desde "Abrir clase" -> "Proyectar", pelotas del salón con apodos y estelas, NUNCA caritas ni alertas) + cortina.
    await p.click('.hoy-sigue__tarjeta');
    await p.waitForSelector('.hoja-lateral button:has-text("Proyectar")');
    await p.click('.hoja-lateral button:has-text("Proyectar")');
    await p.waitForSelector('[data-proyector-hoy="si"]');
    await p.click('.proyector-hoy__tab:has-text("Pelotas del salón")');
    await p.waitForSelector('[data-proyector-pelotas="si"]');
    await foto(p, '03-proyector-pelotas-390');

    const proyTxt = await p.locator('[data-proyector-hoy="si"]').innerText();
    const proyAnimosDom = await p.locator('[data-proyector-hoy="si"] .nino-pelota-card__animo, [data-proyector-hoy="si"] [data-animo]').count();
    comprobar(
      proyTxt.includes('Andrés') &&
      proyTxt.includes('Camila') &&
      proyTxt.includes('Samuel') &&
      proyTxt.includes('+1') &&
      proyAnimosDom === 0 &&
      !proyTxt.includes('Contento') &&
      !proyTxt.includes('Tranquilo') &&
      !proyTxt.includes('Necesita apoyo') &&
      !proyTxt.includes('Pendientes de hoy') &&
      !proyTxt.includes('Tareas sin hacer') &&
      !proyTxt.includes('Familia de Isabela') &&
      !proyTxt.includes('Tres tiempos de la clase'),
      'al proyectar se ven las pelotas, apodos y estelas del día, nunca caritas de ánimo, alertas ni buzón',
    );

    // Al terminar proyección reaparece la cortina de privacidad antes de mostrar Hoy.
    await p.click('.proyector-hoy__terminar');
    await p.waitForSelector('.cortina-hoy:has-text("¿Su pantalla sigue en el proyector?")');
    await foto(p, '04-cortina-390');
    await p.click('.cortina-hoy button:has-text("Ya desconecté el proyector")');
    await p.waitForSelector('[data-proyector-hoy="si"]', { state: 'detached' });
    await p.waitForSelector('h1:has-text("Clase")');

    // Más trae lo que no es de todos los días.
    await p.click('[aria-label="Más"]');
    await p.waitForSelector('h1:has-text("Más")');
    const masTxt = await p.locator('main').innerText();
    comprobar(
      masTxt.includes('Mi día') &&
      masTxt.includes('Biblioteca') &&
      masTxt.includes('Mi grupo') &&
      masTxt.includes('Colores') &&
      masTxt.includes('Ayuda') &&
      masTxt.includes('Cuenta'),
      'Más trae Mi grupo, Mi día, Biblioteca, Colores, Ayuda y Cuenta',
    );
    comprobar(!errores.length, `celular 390 sin errores de consola (${errores.join(' | ')})`);
    await c.close();
  }

  // 1b. La familia avisó «Hoy no va»: llega propuesto en la fila del niño y se guarda solo cuando el docente lo confirma.
  {
    const base = nuevaBase();
    base.avisos = [{ estudiante_id: 's3', motivo: 'Cita médica' }];
    const { c, p, errores } = await abrirDocente(navegador, base, { ancho: 390, alto: 844 });
    await p.goto(url('/docente'));
    await p.waitForSelector('.hoy-asistir:has-text("Avisaron que 1 no va")');
    await p.click('.hoy-asistir');
    await p.waitForSelector('.hoy-lista-asist__nino[data-aviso]');
    const fila = await p.locator('.hoy-lista-asist__nino').first().innerText();
    comprobar(fila.includes('Isabela') && fila.includes('Cita médica') && fila.includes('Excusa'), `quien avisó sale de primeras con su motivo (${fila.replace(/\s+/g, ' ')})`);
    await foto(p, '01c-aviso-familia-390');
    await p.click('.hoja-lateral__cerrar');
    await p.waitForTimeout(300);
    comprobar(base.asistencias.length === 0, 'mirar el aviso sin confirmar no guarda nada');
    await p.click('.hoy-asistir');
    await p.click('.hoja-lateral button:has-text("Guardar: faltó 1")');
    await p.waitForSelector('.hoy-asistir:has-text("Faltó 1")');
    await p.waitForTimeout(200);
    const m = Object.fromEntries((base.asistencias.at(-1) ?? []).map((x) => [x.estudiante, x.estado]));
    comprobar(m.s3 === 'excusa' && m.s1 === 'presente', `confirmar guarda la excusa (${JSON.stringify(m)})`);
    comprobar(!errores.length, `aviso de la familia sin errores (${errores.join(' | ')})`);
    await c.close();
  }

  // 2. PC 1280 px y 1440 px: menú lateral, "Su día" a la izquierda, "Tres tiempos de la clase" y contenido usando >= 85 % del ancho.
  {
    const base = nuevaBase();
    const { c, p, errores } = await abrirDocente(navegador, base, { ancho: 1280, alto: 840 });
    await p.goto(url('/docente'));
    await p.waitForSelector('.hoy-dia');
    await p.waitForSelector('.cuadro');
    const cajaDia = await p.locator('.hoy-dia').boundingBox();
    const cajaPrinc = await p.locator('.hoy-principal').boundingBox();
    const navItems = await p.locator('nav.pestanas a:visible').allInnerTexts();
    comprobar(
      cajaDia && cajaPrinc && cajaPrinc.x >= cajaDia.x + cajaDia.width - 10,
      `PC 1280: columna "Su día" a la izquierda del tablero principal (día x=${Math.round(cajaDia?.x ?? 0)} w=${Math.round(cajaDia?.width ?? 0)}, principal x=${Math.round(cajaPrinc?.x ?? 0)})`,
    );
    comprobar(navItems.join() === 'Hoy,Planear,Preparar,Clase,Revisar,Mi grupo,Más', `PC 1280: menú lateral corto (${navItems.join(', ')})`);
    await foto(p, '05-hoy-1280');
    comprobar(!errores.length, `PC 1280 sin errores (${errores.join(' | ')})`);
    await c.close();
  }

  // 2b. PC 1440 px: Hoy, Grupo y Familia usan al menos el 85 % del ancho sin desborde + capturas.
  {
    const base = nuevaBase();
    const { c, p, errores } = await abrirDocente(navegador, base, { ancho: 1440, alto: 900 });
    await p.goto(url('/docente'));
    await p.waitForSelector('.hoy-dia');
    await p.waitForSelector('.cuadro');
    const anchoHoy = await p.evaluate(() => {
      const main = document.querySelector('main.contenido');
      const cuadros = [...document.querySelectorAll('.cuadro')].map((el) => Math.round(el.getBoundingClientRect().top));
      const unaFila = cuadros.length === 4 && Math.max(...cuadros) - Math.min(...cuadros) <= 4;
      const rect = main ? main.getBoundingClientRect() : null;
      return {
        pct: rect ? (rect.width / window.innerWidth) * 100 : 0,
        desborde: document.documentElement.scrollWidth > window.innerWidth,
        unaFila,
      };
    });
    comprobar(!anchoHoy.desborde && anchoHoy.pct >= 85, `Hoy a 1440 px usa ${anchoHoy.pct.toFixed(1)} % del ancho (>= 85 %) sin desborde`);
    comprobar(anchoHoy.unaFila, 'Hoy a 1440 px: los cuatro cuadros quedan en una sola fila');
    await p.screenshot({ path: `${CAPTURAS_REPO}/hoy-1440.png` });

    // Grupo a 1440 px
    await p.goto(url('/docente/grupos/g1'));
    await p.waitForSelector('h1:has-text("Grupo Transición A")');
    const anchoGrupo = await p.evaluate(() => {
      const main = document.querySelector('main.contenido');
      const rect = main ? main.getBoundingClientRect() : null;
      return {
        pct: rect ? (rect.width / window.innerWidth) * 100 : 0,
        desborde: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    comprobar(!anchoGrupo.desborde && anchoGrupo.pct >= 85, `Grupo a 1440 px usa ${anchoGrupo.pct.toFixed(1)} % del ancho (>= 85 %) sin desborde`);
    await p.screenshot({ path: `${CAPTURAS_REPO}/grupo-1440.png` });
    comprobar(!errores.length, `PC 1440 (Hoy y Grupo) sin errores (${errores.join(' | ')})`);
    await c.close();

    // Familia a 1440 px
    const progFam = conMisiones(FAROLES.slice(0, 7), {
      ayudados: ['caro', 'tito'],
      dias: [hoyCo],
      superadas: ['purple'],
      repasar: [
        { en: 'ruler', es: 'regla', icono: 'iconos/1f4cf.svg' },
        { en: 'pink', es: 'rosado', icono: 'iconos/color-pink.svg' },
      ],
    });
    const fam = await abrir(navegador, { progreso: progFam, ancho: 1440, alto: 900 });
    await fam.pagina.click('.jugar-invitado');
    await fam.pagina.waitForSelector('.casa__puerta-familia');
    await fam.pagina.waitForSelector('.cortina', { state: 'detached' });
    const botonAcudiente = fam.pagina.locator('.casa__puerta-familia');
    await botonAcudiente.scrollIntoViewIfNeeded();
    const cajaPie = await botonAcudiente.boundingBox();
    await fam.pagina.mouse.move(cajaPie.x + cajaPie.width / 2, cajaPie.y + cajaPie.height / 2);
    await fam.pagina.mouse.down();
    await fam.pagina.waitForTimeout(2300);
    await fam.pagina.mouse.up();
    await fam.pagina.waitForSelector('.zfamilia__cuerpo');
    await abrirParteFamilia(fam.pagina, 'Cómo va');
    await fam.pagina.waitForSelector('.familia__hoja');
    await fam.pagina.waitForTimeout(400);
    const anchoFam = await fam.pagina.evaluate(() => {
      const cuerpo = document.querySelector('.zfamilia__cuerpo');
      const rect = cuerpo ? cuerpo.getBoundingClientRect() : null;
      return {
        pct: rect ? (rect.width / window.innerWidth) * 100 : 0,
        desborde: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    comprobar(!anchoFam.desborde && anchoFam.pct >= 80, `Familia a 1440 px usa ${anchoFam.pct.toFixed(1)} % del ancho (>= 80 %, tope 1200 px) sin desborde`);
    await fam.pagina.screenshot({ path: `${CAPTURAS_REPO}/familia-1440.png` });
    comprobar(!fam.errores.length, `Familia a 1440 px sin errores (${fam.errores.join(' | ')})`);
    await fam.pagina.context().close();
  }

  // 3. Recordar correo al entrar (nunca la contraseña).
  {
    const base = nuevaBase();
    const { c, p, errores } = await abrirDocente(navegador, base, { ancho: 390, alto: 844, conSesion: false });
    await p.goto(url('/adultos'));
    await p.waitForSelector('#recordar-correo');
    await p.fill('#correo', 'profe.laura@jorgebarcomora.edu.co');
    await p.fill('#clave', 'clave-secreta-123');
    await p.click('#recordar-correo');
    await p.click('button:has-text("Entrar")');
    await p.waitForSelector('h1:has-text("Hoy")');
    const recordado = await p.evaluate(() => localStorage.getItem('pc_adulto_correo_v1'));
    const todoStorage = await p.evaluate(() => JSON.stringify(localStorage));
    comprobar(recordado === 'profe.laura@jorgebarcomora.edu.co' && !todoStorage.includes('clave-secreta-123'), 'recordar correo guarda únicamente el correo y nunca la contraseña');

    await p.click('[aria-label="Más"]');
    await p.click('main a:has-text("Cuenta")');
    await p.click('main button:has-text("Salir")');
    await p.waitForSelector('h1:has-text("Entrar")');
    comprobar((await p.locator('#correo').inputValue()) === 'profe.laura@jorgebarcomora.edu.co' && (await p.locator('#clave').inputValue()) === '', 'al volver a entrar el correo queda recordado y la contraseña vacía');
    comprobar(!errores.length, `recordar correo sin errores (${errores.join(' | ')})`);
    await c.close();
  }

  // 4. Sincronización de la pelota desde el aparato del niño (guardar_pelota).
  {
    const base = nuevaBase();
    const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
    await c.addInitScript(
      ([kProg, vProg]) => {
        if (sessionStorage.sembrado) return;
        localStorage.setItem(kProg, vProg);
        localStorage.setItem('pc_perfiles_v1', JSON.stringify([{ id: 's1', apodo: 'Andrés', avatar: 'tavi', grupo: 'Transición A', cartilla: 'ingles-3', codigo: 'PAT34' }]));
        localStorage.setItem('pc_activo_v1', JSON.stringify({ perfil: 's1', actividad: Date.now() }));
        localStorage.setItem('pc_aparato_v1', JSON.stringify({ access: 'anon-1', refresh: 'ra', vence: Date.now() + 3600e3 }));
        sessionStorage.sembrado = '1';
      },
      [`${CLAVE}:s1`, JSON.stringify(BASE_JUGADO)],
    );
    await simularSupabase(c, atender(base));
    const p = await c.newPage();
    const errores = [];
    p.on('pageerror', (e) => errores.push(String(e)));
    await p.goto(url('/mapa'));
    await p.waitForSelector('.utiles__vestidor', { timeout: 10000 });
    await p.click('.utiles__vestidor');
    await p.waitForSelector('.vestidor');
    await p.click('.vestidor__pelota[aria-label="Pelota de Tenis"]');
    await p.waitForTimeout(500);
    comprobar(
      base.pelotasGuardadas.some((x) => x.p_estudiante === 's1' && x.p_pelota === 'tenis'),
      `al cambiar de pelota en el aparato del niño se sincroniza con guardar_pelota (${JSON.stringify(base.pelotasGuardadas)})`,
    );
    comprobar(!errores.length, `sincronización de pelota sin errores (${errores.join(' | ')})`);
    await c.close();
  }

  // 5. Sin migración 022 aplicada: avisa con amabilidad y todo sigue funcionando sin errores.
  {
    const base = nuevaBase({ sin022: true });
    const { c, p, errores } = await abrirDocente(navegador, base, { ancho: 390, alto: 844 });
    await p.goto(url('/docente/clase'));
    await p.waitForSelector('h1:has-text("Clase")');
    await p.waitForSelector('[data-cuadricula-hoy="si"] .nino-pelota-card');
    await p.waitForSelector('text=próxima actualización');
    await p.click('.nino-pelota-card:has-text("Andrés")');
    await p.waitForSelector('.hoy-hoja:has-text("Andrés")');
    await p.click('.hoy-animo-btn[data-animo="contento"]');
    await p.click('.hoy-estela-btn:has-text("Participar")');
    await p.waitForSelector('.aviso-estrella:has-text("Andrés: Participar")');
    comprobar(!errores.length, `sin migración 022 avisa con amabilidad y sin errores (${errores.join(' | ')})`);
    await c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas:\n- ${fallos.join('\n- ')}` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
