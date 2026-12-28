// Prueba de "Mi día y buzón de familias" (ficha docs/fichas/mi-dia-y-buzon.md, migración 021, rediseño E20b).
// Comprueba a 390 px, sin salir a la red (Supabase simulado):
//   1. El docente entra por Grupo -> Abrir -> Mi día, configura horario y uniformes (SVG) una sola vez
//      y publica novedades (normal y cambio) desde los widgets y hojas laterales.
//   2. La familia ve en "Mi día" la fecha, las horas, temas de clase, el dibujo del uniforme cambiando
//      según el día de la semana, el texto en rojo solo cuando el docente marcó cambio, la lectura en
//      voz alta de Goma y confirma lectura.
//   3. El docente entra por Más -> Mi día y ve la lista de confirmación de lectura (quién leyó y quién falta).
//   4. En el buzón, Goma responde primero desde buzon-familias.json; si no está, el mensaje llega al
//      docente y fuera del horario configurado se activa la respuesta automática de Goma.
//   5. El docente responde en su bandeja privada (widget Buzón -> hoja lateral).
//   6. Sin la migración 021 aplicada, docente y familia avisan con amabilidad sin romperse ni dar errores.
// Cambios del rediseño E20b respecto a la versión anterior:
//   - El título de la pantalla docente pasó de "Mi día y buzón · 3B" a "Mi día · 3B".
//   - "Mi día" vive en "Más" (celular) y dentro del grupo (abierto con "Abrir").
//   - Las pestañas `.midia-tab` fueron reemplazadas por el tablero de 4 widgets (Horario, Uniforme,
//     Buzón, Novedades) que abren cada sección en `.hoja-lateral`.
//   - El aviso docente sin migración 021 pasó a "Aún no está activo".
// Uso: `npm run build`, luego `node scripts/pruebas/mi-dia.mjs`.
import { abrirParteFamilia, chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, BASE_JUGADO, CLAVE, sesionAdulto, simularSupabase } from './comun.mjs';

const url = (r) => new URL(r, URL_APP).href;
const fallos = [];
const comprobar = (ok, texto) => { console.log(ok ? 'bien ' : 'FALLA', texto); if (!ok) fallos.push(texto); };
const foto = (p, n) => p.screenshot({ path: `${CAPTURAS}/mi-dia-${n}.png` });

const enLetras = (n) => {
  const U = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const V = ['', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  const D = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  return n < 30 ? V[n - 20] : `${D[Math.floor(n / 10)]} y ${U[n % 10]}`;
};

const sostener = async (pagina, selector, ms) => {
  const caja = await pagina.locator(selector).boundingBox();
  await pagina.mouse.move(caja.x + caja.width / 2, caja.y + caja.height / 2);
  await pagina.mouse.down();
  await pagina.waitForTimeout(ms);
  await pagina.mouse.up();
};

const entrarFamilia = async (pagina) => {
  await pagina.goto(url('/familia'));
  await pagina.waitForSelector('.casa');
};

const medir = (p, selector) =>
  p.evaluate((sel) => {
    const desborde = document.documentElement.scrollWidth > innerWidth;
    const elems = [...document.querySelectorAll(sel)].filter((b) => b.offsetParent && getComputedStyle(b).visibility !== 'hidden');
    const toque = elems.length ? Math.min(...elems.map((b) => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); })) : 99;
    return { desborde, toque };
  }, selector);

// ---------------------------------------------------------------- Base simulada 021

function nuevaBase({ sinMigracion = false, fecha = '2026-12-07', diaSemana = 1, fueraHorario = true } = {}) {
  return {
    sinMigracion,
    fecha,
    diaSemana,
    fueraHorario,
    grupo: { id: 'g1', nombre: '3B', grado: '3°', colegio_id: 'c1', codigo: 'K7M2P', cartilla_id: 'ingles-3' },
    ninos: [
      { id: 's1', grupo_id: 'g1', apodo: 'Sara', avatar: 'mika', autorizacion: '2026-11-10', archivado_en: null },
      { id: 's2', grupo_id: 'g1', apodo: 'Leo', avatar: 'bruno', autorizacion: '2026-11-10', archivado_en: null },
    ],
    calendario: [],
    temas: [{ cartilla_id: 'ingles-3', tema_id: 'escuela', clase1: fecha, clase2: null, estado: 'en-curso' }],
    novedades: [],
    lecturas: [],
    mensajes: [],
    seq: 1,
  };
}

function atender(base) {
  return async (u, q) => {
    const p = u.pathname;
    const m = q.method();
    const cuerpo = q.postData() ? JSON.parse(q.postData()) : {};
    if (p === '/auth/v1/signup') return { json: { access_token: 'anon-1', refresh_token: 'ra', expires_in: 3600, user: { id: 'aparato' } } };
    if (p === '/rest/v1/rpc/mi_perfil') return { json: { rol: 'docente', nombre: 'Profe Prueba', colegio_id: 'c1', activo: true } };
    if (p === '/rest/v1/rpc/mis_codigos') return { json: [{ grupo_id: base.grupo.id, codigo: base.grupo.codigo }] };
    if (p === '/rest/v1/grupos' && m === 'GET') return { json: [base.grupo] };
    if (p === '/rest/v1/colegios') return { json: [{ nombre: 'I.E. Jorge Barco Mora' }] };
    if (p === '/rest/v1/estudiantes') {
      if (u.searchParams.get('select')?.startsWith('grupo_id')) return { json: base.ninos.map((n) => ({ grupo_id: n.grupo_id, archivado_en: null })) };
      return { json: base.ninos };
    }
    if (p === '/rest/v1/tareas_grupo') return { json: [] };
    if (p === '/rest/v1/rpc/mis_tareas') return { json: [] };

    // Migración 021 ausente: devuelve 404 PGRST205 / PGRST202
    const rutas021 = [
      '/rest/v1/calendario_escolar',
      '/rest/v1/novedades_muro',
      '/rest/v1/novedades_lecturas',
      '/rest/v1/mensajes_buzon',
      '/rest/v1/rpc/guardar_calendario_escolar',
      '/rest/v1/rpc/publicar_novedad',
      '/rest/v1/rpc/archivar_novedad',
      '/rest/v1/rpc/responder_mensaje_buzon',
      '/rest/v1/rpc/mi_dia_familia',
      '/rest/v1/rpc/marcar_novedad_leida',
      '/rest/v1/rpc/enviar_mensaje_buzon',
    ];
    if (base.sinMigracion && rutas021.includes(p)) {
      return { status: 404, json: { code: p.includes('/rpc/') ? 'PGRST202' : 'PGRST205', message: 'relation does not exist' } };
    }

    if (p === '/rest/v1/calendario_escolar' && m === 'GET') return { json: base.calendario };
    if (p === '/rest/v1/rpc/guardar_calendario_escolar') {
      base.calendario = cuerpo.p_dias.map((d) => ({ ...d, grupo_id: cuerpo.p_grupo }));
      return { status: 204 };
    }
    if (p === '/rest/v1/novedades_muro' && m === 'GET') return { json: base.novedades.filter((n) => !n.archivada_en) };
    if (p === '/rest/v1/novedades_lecturas' && m === 'GET') return { json: base.lecturas };
    if (p === '/rest/v1/rpc/publicar_novedad') {
      const id = `nov-${base.seq++}`;
      base.novedades.unshift({
        id,
        grupo_id: cuerpo.p_grupo,
        texto: cuerpo.p_texto,
        es_cambio: Boolean(cuerpo.p_es_cambio),
        fecha: cuerpo.p_fecha || base.fecha,
        creada: '2026-12-07T12:00:00Z',
        archivada_en: null,
      });
      return { json: id };
    }
    if (p === '/rest/v1/rpc/archivar_novedad') {
      const n = base.novedades.find((x) => x.id === cuerpo.p_novedad);
      if (n) n.archivada_en = '2026-12-07T13:00:00Z';
      return { status: 204 };
    }
    if (p === '/rest/v1/mensajes_buzon' && m === 'GET') return { json: base.mensajes };
    if (p === '/rest/v1/rpc/responder_mensaje_buzon') {
      const msg = base.mensajes.find((x) => x.id === cuerpo.p_mensaje);
      if (msg) {
        msg.respuesta = cuerpo.p_respuesta;
        msg.estado = 'respondido';
        msg.respondido_en = '2026-12-08T12:15:00Z';
      }
      return { status: 204 };
    }
    if (p === '/rest/v1/rpc/mi_dia_familia') {
      const est = cuerpo.p_estudiante;
      const hoy = base.calendario.find((c) => c.dia_semana === base.diaSemana) ?? null;
      return {
        json: {
          fecha: base.fecha,
          dia_semana: base.diaSemana,
          grupo: base.grupo.nombre,
          cartilla_id: base.grupo.cartilla_id,
          calendario: base.calendario,
          hoy,
          temas: base.temas,
          novedades: base.novedades
            .filter((n) => !n.archivada_en)
            .map((n) => {
              const l = base.lecturas.find((x) => x.novedad_id === n.id && x.estudiante_id === est);
              return { ...n, leida: Boolean(l), leida_en: l?.leida_en ?? null };
            }),
          mensajes: base.mensajes.filter((msg) => msg.estudiante_id === est),
        },
      };
    }
    if (p === '/rest/v1/rpc/marcar_novedad_leida') {
      if (!base.lecturas.some((x) => x.novedad_id === cuerpo.p_novedad && x.estudiante_id === cuerpo.p_estudiante)) {
        base.lecturas.push({ novedad_id: cuerpo.p_novedad, estudiante_id: cuerpo.p_estudiante, leida_en: '2026-12-07T14:30:00Z' });
      }
      return { status: 204 };
    }
    if (p === '/rest/v1/rpc/enviar_mensaje_buzon') {
      const id = `msg-${base.seq++}`;
      const auto = base.fueraHorario
        ? 'Su mensaje ya quedó en la bandeja privada del docente, pero en este momento estamos fuera del horario escolar, así que le responderán mañana martes desde las 7:00 a. m.'
        : null;
      const nuevo = {
        id,
        grupo_id: base.grupo.id,
        estudiante_id: cuerpo.p_estudiante,
        mensaje: cuerpo.p_mensaje,
        estado: 'pendiente',
        fuera_horario: base.fueraHorario,
        respuesta_automatica: auto,
        respuesta: null,
        creado: '2026-12-08T00:30:00Z',
        respondido_en: null,
      };
      base.mensajes.unshift(nuevo);
      return { json: nuevo };
    }
    // ZonaFamilia (modo adulto) consulta estos RPC al montar el buzón; no pertenecen a la
    // migración 021 ni al flujo Mi día/buzón, así que devuelven vacío en lugar de 404.
    if (p === '/rest/v1/rpc/asistencia_familia') return { json: [] };
    if (p === '/rest/v1/rpc/mis_tareas_juego') return { json: [] };
    if (p === '/rest/v1/rpc/chat_familia') return { json: [] };
    return null;
  };
}

async function contextoDocente(navegador, base) {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  await c.addInitScript(
    ([k, v]) => { if (!sessionStorage.sembrado) { localStorage.setItem(k, v); sessionStorage.sembrado = '1'; } },
    [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { perfil: { rol: 'docente', nombre: 'Profe Prueba', colegio_id: 'c1' } }))],
  );
  await simularSupabase(c, atender(base));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !(base.sinMigracion && /Failed to load resource/.test(m.text())) && errores.push(m.text()));
  return { c, p, errores };
}

async function contextoFamilia(navegador, base, { horaIso = '2026-12-08T00:30:00Z' } = {}) {
  const c = await navegador.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO' });
  // Fija el reloj para probar dentro o fuera del horario escolar en Colombia (UTC-5).
  await c.addInitScript(
    ([kProg, vProg, fijo]) => {
      const RealDate = Date;
      const ms = new RealDate(fijo).getTime();
      if (!sessionStorage.sembrado) {
        localStorage.setItem(kProg, vProg);
        localStorage.setItem('pc_perfiles_v1', JSON.stringify([{ id: 's1', apodo: 'Sara', avatar: 'mika', grupo: '3B', cartilla: 'ingles-3', codigo: 'K7M2P' }]));
        localStorage.setItem('pc_activo_v1', JSON.stringify({ perfil: 's1', actividad: ms }));
        localStorage.setItem('pc_aparato_v1', JSON.stringify({ access: 'anon-1', refresh: 'ra', vence: ms + 3600e3 }));
        sessionStorage.sembrado = '1';
      }
      // Congela únicamente Date() sin argumentos para que las horas de Colombia sean deterministas.
      window.Date = class extends RealDate {
        constructor(...a) {
          super(...(a.length === 0 ? [ms] : a));
        }
        static now() {
          return ms;
        }
      };
      // Espía speechSynthesis para comprobar el botón de voz de Goma sin depender de audio del sistema.
      window.__hablado = [];
      if ('speechSynthesis' in window) {
        window.speechSynthesis.speak = (u) => { window.__hablado.push(u.text); u.onend?.(); };
        window.speechSynthesis.cancel = () => {};
      }
    },
    [CLAVE, JSON.stringify(BASE_JUGADO), horaIso],
  );
  const externos = [];
  await c.route('**/*', (ruta) => {
    const u = new URL(ruta.request().url());
    if (u.hostname !== 'localhost' && !u.pathname.includes('/rest/v1/') && !u.pathname.includes('/auth/v1/')) {
      externos.push(u.href);
      return ruta.abort();
    }
    return ruta.fallback();
  });
  const pedidos = await simularSupabase(c, atender(base));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && !(base.sinMigracion && /Failed to load resource/.test(m.text())) && errores.push(m.text()));
  return { c, p, errores, pedidos, externos };
}

const servidor = await servir();
const navegador = await chromium.launch();
try {
  // 1. Flujo completo: Docente configura horario/uniformes y publica novedades -> Familia revisa -> Docente ve lecturas -> Buzón.
  const base = nuevaBase({ fecha: '2026-12-07', diaSemana: 1, fueraHorario: true });

  // 1a. Docente abre su grupo con "Abrir" -> "Mi día", configura horario y uniformes por día y publica novedades.
  {
    const { c, p, errores } = await contextoDocente(navegador, base);
    await p.goto(url('/docente/grupos'));
    await p.waitForSelector('h1:has-text("Mis grupos")');
    await p.click('a:has-text("Abrir")');
    await p.waitForSelector('h1:has-text("Grupo 3B")');
    await p.click('.tarjeta-nav:has-text("Mi día")');
    await p.waitForSelector('h1:has-text("Mi día · 3B")');
    await p.waitForSelector('button.widget:has-text("Horario")');

    const medTablero = await medir(p, '.tablero-widgets .widget, nav.pestanas a');
    comprobar(!medTablero.desborde && medTablero.toque >= 56, `Docente Mi día (tablero) a 390 px: sin desborde, toque mínimo ${Math.round(medTablero.toque)} px (>= 56)`);

    // Abre la hoja lateral de Horario y uniformes.
    await p.click('button.widget:has-text("Horario")');
    await p.waitForSelector('.hoja-lateral:has-text("Horario y uniformes")');

    // Lunes: diario (por omisión); Martes: educación física; Miércoles: gala; Jueves: educación física; Viernes: diario.
    await p.click('[data-dia-semana="2"] button:has-text("Ed. física")');
    await p.click('[data-dia-semana="3"] button:has-text("Gala")');
    await p.click('[data-dia-semana="4"] button:has-text("Ed. física")');
    const medDoc = await medir(p, '.midia-uniforme-btn, .midia-form button, .midia-form input');
    comprobar(!medDoc.desborde && medDoc.toque >= 56, `Docente horario a 390 px: sin desborde, toque mínimo ${Math.round(medDoc.toque)} px (>= 56)`);
    await foto(p, 'docente-horario-390');

    await p.click('button:has-text("Guardar horario y uniformes")');
    await p.waitForSelector('.mensaje--ok:has-text("quedaron guardados")');
    comprobar(
      base.calendario.length === 5 &&
      base.calendario.find((d) => d.dia_semana === 1)?.uniforme === 'diario' &&
      base.calendario.find((d) => d.dia_semana === 2)?.uniforme === 'educacion-fisica' &&
      base.calendario.find((d) => d.dia_semana === 3)?.uniforme === 'gala',
      'el docente guardó los 5 días con uniformes distintos (diario, educación física y gala)',
    );
    await p.click('.hoja-lateral__cerrar');
    await p.waitForSelector('.hoja-lateral', { state: 'detached' });

    // Publica una novedad normal y otra marcada como cambio importante desde el widget Novedades.
    await p.click('button.widget:has-text("Novedades")');
    await p.waitForSelector('.hoja-lateral:has-text("Novedades")');
    await p.fill('#novedad-texto', 'Recuerden enviar el cuaderno de inglés firmado.');
    await p.click('button:has-text("Publicar novedad")');
    await p.waitForSelector('.midia-novedad:has-text("cuaderno de inglés")');

    await p.fill('#novedad-texto', 'Cambio de horario: mañana salimos a las 11:00 a. m.');
    await p.click('.midia-cambio-check');
    await p.click('button:has-text("Publicar novedad")');
    await p.waitForSelector('.midia-novedad--cambio:has-text("11:00 a. m.")');
    await foto(p, 'docente-novedades-390');
    comprobar(base.novedades.length === 2 && base.novedades[0].es_cambio && !base.novedades[1].es_cambio, 'se publicaron una novedad con marca de cambio y otra normal');
    comprobar(!errores.length, `docente sin errores de consola ${errores.join(' | ')}`);
    await c.close();
  }

  // 1b. Familia abre "Mi día" (lunes) -> comprueba uniforme, cambio por día, rojo solo en cambio, voz de Goma y confirma lectura.
  {
    // 2026-12-08T00:30:00Z = lunes 7 dic 2026, 7:30 p. m. hora de Colombia (fuera del horario 7:00-12:00).
    const { c: cDia, p: pDia, errores: erroresDia } = await contextoFamilia(navegador, base, { horaIso: '2026-12-08T00:30:00Z' });
    await pDia.goto(url('/'));
    await pDia.waitForSelector('.acceso--familia');
    await sostener(pDia, '.acceso--familia', 3300);
    await pDia.waitForSelector('.zfamilia');
    await pDia.waitForSelector('.fmidia__rutina');

    const uniformeLunes = await pDia.locator('.fmidia__uniforme-caja svg').getAttribute('data-uniforme');
    comprobar(uniformeLunes === 'diario', `el lunes muestra dibujo de uniforme diario (${uniformeLunes})`);
    comprobar((await pDia.locator('.fmidia__horas').innerText()).includes('7:00 a. m.') && (await pDia.locator('.fmidia__horas').innerText()).includes('12:00 p. m.'), 'muestra horas de entrada y salida');
    comprobar((await pDia.locator('.fmidia__temas li').count()) >= 1, 'muestra los temas de clase planeados del grupo');

    // Cambiar de día de la semana cambia el dibujo del uniforme.
    await pDia.click('.fmidia__dia-btn:has-text("Mar")');
    const uniformeMartes = await pDia.locator('.fmidia__uniforme-caja svg').getAttribute('data-uniforme');
    await pDia.click('.fmidia__dia-btn:has-text("Mié")');
    const uniformeMiercoles = await pDia.locator('.fmidia__uniforme-caja svg').getAttribute('data-uniforme');
    comprobar(uniformeMartes === 'educacion-fisica' && uniformeMiercoles === 'gala', `el dibujo del uniforme cambia según el día (Mar: ${uniformeMartes}, Mié: ${uniformeMiercoles})`);
    await pDia.click('.fmidia__dia-btn:has-text("Lun")');

    // Rojo solo cuando el docente marcó modificación.
    const enRojo = await pDia.locator('.fmidia__novedad--cambio').count();
    const sinRojo = await pDia.locator('.fmidia__novedad[data-cambio="no"]:not(.fmidia__novedad--cambio)').count();
    comprobar(enRojo === 1 && sinRojo === 1, `novedades en rojo solo cuando hay cambio (${enRojo} roja, ${sinRojo} normal)`);

    // Botón de Goma lee en voz alta con el audio de la plataforma.
    await pDia.click('.fmidia__goma-voz');
    const hablado = await pDia.evaluate(() => window.__hablado);
    comprobar(hablado.some((h) => h.includes('uniforme de diario') && h.includes('cambio importante')), 'Goma lee Mi día en voz alta incluyendo uniforme y cambio importante');

    const medFam = await medir(pDia, '.familia__pestana, .fmidia button');
    comprobar(!medFam.desborde && medFam.toque >= 48, `Familia Mi día a 390 px: sin desborde, toque mínimo ${Math.round(medFam.toque)} px (>= 48, regla de toque)`);
    await foto(pDia, 'familia-midia-390');

    // La familia toca "Confirmar lectura" en la novedad de cambio (no se mete a mano en la base).
    await pDia.click('.fmidia__novedad--cambio .fmidia__confirmar-btn');
    await pDia.waitForSelector('.fmidia__novedad--cambio .fmidia__leida');
    comprobar(await pDia.locator('.fmidia__novedad--cambio .fmidia__leida').count() === 1, 'aparece "Lectura confirmada" tras tocar Confirmar lectura');
    comprobar(!erroresDia.length, `familia Mi día sin errores de consola ${erroresDia.join(' | ')}`);

    // Buzón: entrar por el modo acudiente (sostener el pie del acudiente hasta la zona de adultos).
    const { c: cBuzon, p: pBuzon, errores: erroresBuzon, pedidos, externos } = await contextoFamilia(navegador, base, { horaIso: '2026-12-08T00:30:00Z' });
    await pBuzon.goto(url('/'));
    await pBuzon.waitForSelector('.acceso--familia');
    await sostener(pBuzon, '.acceso--familia', 3300);
    await pBuzon.waitForSelector('.zfamilia');
    await abrirParteFamilia(pBuzon, 'Mensajes');
    await pBuzon.waitForSelector('#buzon-buscar');
    const pedidosAntes = pedidos.length;
    await pBuzon.fill('#buzon-buscar', 'uniforme');
    await pBuzon.waitForSelector('.fbuzon__respuesta-goma:has-text("Mi día")');
    comprobar(pedidos.length === pedidosAntes, 'Goma responde dudas comunes desde buzon-familias.json sin enviar nada fuera');

    // Duda que no está en el JSON: se envía al docente y fuera de horario se activa la respuesta automática de Goma.
    await pBuzon.fill('#buzon-buscar', 'cita odontológica jueves');
    await pBuzon.waitForSelector('#buzon-mensaje');
    await pBuzon.fill('#buzon-mensaje', 'Buenos días profe, Sara tiene cita odontológica el jueves a las 10.');
    await pBuzon.click('button:has-text("Enviar mensaje al docente")');
    await pBuzon.waitForSelector('[data-respuesta-automatica="si"]');
    const textoAuto = await pBuzon.locator('[data-respuesta-automatica="si"]').first().innerText();
    comprobar(textoAuto.includes('fuera del horario escolar') && textoAuto.includes('martes'), `respuesta automática de Goma fuera de horario: "${textoAuto.slice(0, 90)}"`);
    comprobar(externos.length === 0, `no salió ningún dato a IAs ni servidores externos (${externos.length})`);
    const medBuzon = await medir(pBuzon, '.familia__pestana, .fmidia button, .fmidia input');
    comprobar(!medBuzon.desborde && medBuzon.toque >= 56, `Familia Buzón a 390 px: sin desborde, toque mínimo ${Math.round(medBuzon.toque)} px (>= 56)`);
    await foto(pBuzon, 'familia-buzon-390');
    comprobar(!erroresBuzon.length, `familia sin errores de consola ${erroresBuzon.join(' | ')}`);
    await cBuzon.close();
    await cDia.close();
  }

  // 1c. Al entrar en otro día (martes), "Mi día" arranca automáticamente con el uniforme del martes.
  {
    base.fecha = '2026-12-08';
    base.diaSemana = 2;
    const { c, p, errores } = await contextoFamilia(navegador, base, { horaIso: '2026-12-08T14:00:00Z' });
    await p.goto(url('/'));
    await p.waitForSelector('.acceso--familia');
    await entrarFamilia(p);
    await p.click('.casa__midia');
    await p.waitForSelector('.fmidia__rutina');
    const uni = await p.locator('.fmidia__uniforme-caja svg').getAttribute('data-uniforme');
    comprobar(uni === 'educacion-fisica', `el martes arranca automáticamente con el dibujo de educación física (${uni})`);
    comprobar(!errores.length, `martes familia sin errores de consola ${errores.join(' | ')}`);
    await c.close();
  }

  // 1d. Docente entra por "Más" -> "Mi día", revisa la lista de confirmación de lectura y responde el mensaje privado del buzón.
  {
    // La familia confirmó la lectura (clic en 1b) y envió un mensaje al buzón (en 1b); la base ya las tiene.
    const { c, p, errores } = await contextoDocente(navegador, base);
    await p.goto(url('/docente'));
    await p.waitForSelector('h1:has-text("Hoy")');
    await p.click('[aria-label="Más"]');
    await p.waitForSelector('h1:has-text("Más")');
    await p.click('.cuadro:has-text("Mi día")');
    await p.waitForSelector('h1:has-text("Mi día · 3B")');
    await p.waitForSelector('button.widget:has-text("Novedades")');

    await p.click('button.widget:has-text("Novedades")');
    await p.waitForSelector('.hoja-lateral:has-text("Novedades")');
    await p.waitForSelector('.midia-novedad--cambio');
    await p.click('.midia-novedad--cambio .midia-novedad__fila');
    await p.waitForSelector('.midia-lecturas-lista');
    const txtLecturas = await p.locator('.midia-novedad__detalle').innerText();
    comprobar(txtLecturas.includes('Sara') && txtLecturas.includes('Faltan por leer: Leo'), 'el docente ve quién confirmó lectura (Sara) y quién falta (Leo)');
    await foto(p, 'docente-lecturas-390');
    await p.click('.hoja-lateral__cerrar');
    await p.waitForSelector('.hoja-lateral', { state: 'detached' });

    await p.click('button.widget:has-text("Buzón")');
    await p.waitForSelector('.hoja-lateral:has-text("Buzón")');
    await p.waitForSelector('.midia-msg:has-text("Familia de Sara")');
    await p.fill('.midia-buzon-resp textarea', 'Recibido, con gusto le entregamos el permiso al llegar.');
    await p.click('button:has-text("Enviar respuesta")');
    await p.waitForSelector('.midia-msg__resp:has-text("permiso al llegar")');
    const medBuzonDoc = await medir(p, '.midia-msg button');
    comprobar(!medBuzonDoc.desborde, 'Docente buzón a 390 px: sin desborde');
    await foto(p, 'docente-buzon-390');
    comprobar(base.mensajes[0].estado === 'respondido', 'el docente respondió el mensaje privado en el buzón');
    comprobar(!errores.length, `docente lecturas/buzón sin errores ${errores.join(' | ')}`);
    await c.close();
  }

  // 2. Sin la migración 021 aplicada: docente y familia avisan con amabilidad y nada se rompe.
  {
    const baseSin021 = nuevaBase({ sinMigracion: true });
    const d = await contextoDocente(navegador, baseSin021);
    await d.p.goto(url('/docente/grupos/g1/mi-dia'));
    await d.p.waitForSelector('text=Aún no está activo');
    comprobar(!d.errores.length, `docente sin migración 021 avisa con amabilidad y sin errores (${d.errores.join(' | ')})`);
    await d.c.close();

    const f = await contextoFamilia(navegador, baseSin021);
    await f.p.goto(url('/'));
    await f.p.waitForSelector('.acceso--familia');
    await entrarFamilia(f.p);
    await f.p.click('.casa__midia');
    await f.p.waitForSelector('.fmidia:has-text("Apenas tu profe guarde el horario")');
    comprobar(!(await f.p.locator('.fmidia__rutina').count()), 'sin horario del colegio no se inventa un uniforme');
    comprobar(!f.errores.length, `familia sin migración 021 avisa con amabilidad, Goma sigue respondiendo y sin errores (${f.errores.join(' | ')})`);
    await f.c.close();
  }
} finally {
  await navegador.close();
  servidor.kill();
}
console.log(fallos.length ? `\n${fallos.length} fallas:\n- ${fallos.join('\n- ')}` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
