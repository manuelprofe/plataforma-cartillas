// Prueba de las pantallas del docente con cuatro grupos de grados distintos y con un solo grupo,
// en 390×844 y 1366×768, con Supabase simulado en memoria (sin salir a la red).
// Comprueba:
//   1. Un color fijo por grupo (1..6 según id ordenado, día y noche, contraste >= 3:1) y cambio en un toque
//      en Hoy, Planear, Preparar, Clase y Revisar.
//   2. En Hoy, pendientes de todos los grupos: punto + nombre en los de grupo, sin grupo en los generales,
//      primero los del grupo activo, dos visibles + «Ver más», fallo silencioso de un grupo y navegación
//      a las tareas del grupo tocado.
//   3. En Clase, distinción entre «Proyectar la clase» (con tema de hoy) y «Otro tema» («Elegir y proyectar»).
//   4. Asistencia en Revisar para todos los grados (junto a Notas en 1.° a 5.°) y sincronizada en Clase entre
//      BotonAsistencia + HojaAsistenciaHoy y la cuadrícula («¿Quién faltó hoy?»).
//   5. Cuadro «Mi grupo» en Revisar solo en celular, barra inferior con 5 sitios y «Más» sin cambios.
//   6. Preparar abre directo Fichas/Láminas/Evaluación aunque el índice tarde, y en Tarjetas aparece la línea
//      aclaratoria antes de «Dar código a…».
//   7. Con un solo grupo: sin puntos de color ni selector de grupos.
// Uso: `npm run build`, luego `node scripts/pruebas/docente-grupos.mjs`.
import { CAPTURAS, chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';

const url = (r) => new URL(r, URL_APP).href;
const ruta = (p) => new URL(p.url()).pathname;
const hoyCo = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
const RUIDO_RED = /Failed to load resource|ERR_FAILED|ERR_INTERNET|mp4/i;

const fallos = [];
const comprobar = (ok, texto) => {
  console.log(ok ? 'bien ' : 'FALLA', texto);
  if (!ok) fallos.push(texto);
};

function baseCuatroGrupos({ grupoFallando = null, invertirOrden = false } = {}) {
  const gruposBase = [
    { id: 'g1', nombre: 'Transición A', grado: 'Preescolar', colegio_id: 'c1', codigo: 'TRN12', cartilla_id: 'matematicas-0' },
    { id: 'g2', nombre: '1.° A', grado: '1°', colegio_id: 'c1', codigo: 'UNO34', cartilla_id: 'matematicas-1' },
    { id: 'g3', nombre: '3.° B', grado: '3°', colegio_id: 'c1', codigo: 'TRE56', cartilla_id: 'ingles-3' },
    { id: 'g4', nombre: '5.° A', grado: '5°', colegio_id: 'c1', codigo: 'CIN78', cartilla_id: 'matematicas-5' },
  ];
  const grupos = invertirOrden ? [...gruposBase].reverse() : gruposBase;
  return {
    grupoFallando,
    grupos,
    ninos: [
      { id: 's1', grupo_id: 'g1', apodo: 'Andrés', avatar: 'tavi', autorizacion: '2026-11-01', archivado_en: null, pelota: 'futbol' },
      { id: 's2', grupo_id: 'g1', apodo: 'Camila', avatar: 'mika', autorizacion: '2026-11-01', archivado_en: null, pelota: 'colores' },
      { id: 's3', grupo_id: 'g2', apodo: 'Isabela', avatar: 'bruno', autorizacion: '2026-11-01', archivado_en: null, pelota: 'voleibol' },
      { id: 's4', grupo_id: 'g2', apodo: 'Samuel', avatar: 'tavi', autorizacion: '2026-11-01', archivado_en: null, pelota: 'basquet' },
      { id: 's5', grupo_id: 'g3', apodo: 'Sara', avatar: 'mika', autorizacion: '2026-11-01', archivado_en: null, pelota: 'futbol' },
      { id: 's6', grupo_id: 'g3', apodo: 'Leo', avatar: 'bruno', autorizacion: '2026-11-01', archivado_en: null, pelota: 'tenis' },
      { id: 's7', grupo_id: 'g4', apodo: 'Mateo', avatar: 'tavi', autorizacion: '2026-11-01', archivado_en: null, pelota: 'basquet' },
      { id: 's8', grupo_id: 'g4', apodo: 'Sofía', avatar: 'mika', autorizacion: '2026-11-01', archivado_en: null, pelota: 'voleibol' },
    ],
    planes: [
      { grupo_id: 'g3', cartilla_id: 'ingles-3', tema_id: 'escuela', clase1: hoyCo, clase2: null, estado: 'en-curso' },
    ],
    tareas: [
      { id: 't1', grupo_id: 'g1', cartilla_id: 'ingles-3', mision_id: 'bosque-school', desde: '2026-11-01', hasta: '2099-12-31' },
      { id: 't2', grupo_id: 'g2', cartilla_id: 'ingles-3', mision_id: 'bosque-colors', desde: '2026-11-01', hasta: '2099-12-31' },
      { id: 't3', grupo_id: 'g3', cartilla_id: 'ingles-3', mision_id: 'bosque-numbers', desde: '2026-11-01', hasta: '2099-12-31' },
      { id: 't4', grupo_id: 'g4', cartilla_id: 'ingles-3', mision_id: 'bosque-family', desde: '2026-11-01', hasta: '2099-12-31' },
    ],
    progreso: [
      { estudiante_id: 's1', cartilla_id: 'ingles-3', mision_id: 'bosque-school', actualizado: hoyCo },
      { estudiante_id: 's5', cartilla_id: 'ingles-3', mision_id: 'bosque-numbers', actualizado: hoyCo },
    ],
    mensajes: [
      {
        id: 'm1',
        grupo_id: 'g1',
        estudiante_id: 's1',
        mensaje: 'Buenos días profe, Andrés trae excusa para mañana.',
        estado: 'pendiente',
        fuera_horario: false,
        respuesta_automatica: null,
        respuesta: null,
        creado: '2026-12-07T11:30:00Z',
        respondido_en: null,
      },
    ],
    ajustes: [{ planeacion_id: 'pl1', titulo: 'Números · 45 min' }],
    animos: [{ estudiante_id: 's1', grupo_id: 'g1', fecha: hoyCo, animo: 'contento' }],
    asistencia: [],
    asistenciasGuardadas: [],
  };
}

function baseUnGrupo() {
  const b = baseCuatroGrupos();
  return {
    ...b,
    grupos: [b.grupos[2]],
    ninos: b.ninos.filter((n) => n.grupo_id === 'g3'),
    tareas: b.tareas.filter((t) => t.grupo_id === 'g3'),
    mensajes: [],
    ajustes: [],
  };
}

function atender(base) {
  return async (u, q) => {
    const p = u.pathname;
    const m = q.method();
    const eq = (k) => {
      const v = u.searchParams.get(k);
      return v?.startsWith('eq.') ? v.slice(3) : undefined;
    };
    const cuerpo = q.postData() ? JSON.parse(q.postData()) : {};

    if (p === '/rest/v1/rpc/mi_perfil') return { json: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1', activo: true } };
    if (p === '/rest/v1/colegios' && m === 'GET') return { json: [{ id: 'c1', nombre: 'I.E. Jorge Barco Mora', sigla: 'JBM', escudo: null, color_1: null, color_2: null }] };
    if (p === '/rest/v1/rpc/mis_codigos') return { json: base.grupos.map((g) => ({ grupo_id: g.id, codigo: g.codigo })) };
    if (p === '/rest/v1/grupos' && m === 'GET') {
      const id = eq('id');
      return { json: id ? base.grupos.filter((g) => g.id === id) : base.grupos };
    }
    if (p === '/rest/v1/estudiantes' && m === 'GET') {
      const sel = u.searchParams.get('select') ?? '';
      const gid = eq('grupo_id');
      if (gid && base.grupoFallando && gid === base.grupoFallando) {
        return { status: 500, json: { message: 'fallo simulado del grupo' } };
      }
      const lista = gid ? base.ninos.filter((n) => n.grupo_id === gid) : base.ninos;
      if (sel.startsWith('grupo_id')) return { json: lista.map((n) => ({ grupo_id: n.grupo_id, archivado_en: n.archivado_en })) };
      return { json: lista };
    }
    if (p === '/rest/v1/tareas_grupo' && m === 'GET') {
      const gid = eq('grupo_id');
      if (gid && base.grupoFallando && gid === base.grupoFallando) {
        return { status: 500, json: { message: 'fallo simulado del grupo' } };
      }
      return { json: gid ? base.tareas.filter((t) => t.grupo_id === gid) : base.tareas };
    }
    if (p === '/rest/v1/progreso_misiones' && m === 'GET') return { json: base.progreso };
    if (p === '/rest/v1/planes_tema' && m === 'GET') {
      const gid = eq('grupo_id');
      return { json: gid ? base.planes.filter((x) => x.grupo_id === gid) : base.planes };
    }
    if (p === '/rest/v1/entregas_planeacion' && u.searchParams.get('estado') === 'eq.ajustar') return { json: base.ajustes };
    if (p === '/rest/v1/mensajes_buzon' && m === 'GET') {
      const gid = eq('grupo_id');
      return { json: gid ? base.mensajes.filter((x) => x.grupo_id === gid) : base.mensajes };
    }
    if (p === '/rest/v1/animo_diario' && m === 'GET') {
      const gid = eq('grupo_id');
      return { json: gid ? base.animos.filter((x) => x.grupo_id === gid) : base.animos };
    }
    if (p === '/rest/v1/asistencia' && m === 'GET') {
      const gid = eq('grupo_id');
      return { json: gid ? base.asistencia.filter((x) => x.grupo_id === gid) : base.asistencia };
    }
    if (p === '/rest/v1/avisos_ausencia' && m === 'GET') return { json: [] };
    if (p === '/rest/v1/rpc/guardar_asistencia') {
      const marcas = cuerpo.p_marcas ?? [];
      base.asistenciasGuardadas.push({ grupo: cuerpo.p_grupo, fecha: cuerpo.p_fecha, marcas });
      for (const item of marcas) {
        base.asistencia = base.asistencia.filter(
          (a) => !(a.grupo_id === cuerpo.p_grupo && a.estudiante_id === item.estudiante && a.fecha === cuerpo.p_fecha),
        );
        base.asistencia.push({ grupo_id: cuerpo.p_grupo, estudiante_id: item.estudiante, fecha: cuerpo.p_fecha, estado: item.estado });
      }
      return { json: marcas.length };
    }
    if (p === '/rest/v1/rpc/tarjetas_estudiantes') {
      const gid = cuerpo.p_grupo;
      return {
        json: base.ninos
          .filter((n) => (!gid || n.grupo_id === gid) && !n.archivado_en)
          .map((n) => ({ estudiante_id: n.id, grupo_id: n.grupo_id, codigo_acceso: null })),
      };
    }
    if (p === '/rest/v1/estrellas' || p === '/rest/v1/calendario_escolar' || p === '/rest/v1/novedades_muro' || p === '/rest/v1/grupo_grados_adicionales') {
      return { json: [] };
    }
    if (p.startsWith('/rest/v1/rpc/')) return { json: [] };
    return null;
  };
}

async function abrirDocente(navegador, base, { ancho, alto, modo = 'dia' }) {
  const c = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
    locale: 'es-CO',
  });
  await c.addInitScript(
    ([llave, valor, modoIni]) => {
      if (!sessionStorage.sembrado) {
        localStorage.setItem(llave, valor);
        localStorage.setItem('pc_apariencia_v1', JSON.stringify({ modo: modoIni, color: 'colegio', colegio: null }));
        sessionStorage.sembrado = '1';
      }
    },
    [
      LLAVE_ADULTO,
      JSON.stringify(
        sesionAdulto('docente', {
          correo: 'profe.laura@colegio.test',
          perfil: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1' },
        }),
      ),
      modo,
    ],
  );
  await c.route('**/*.mp4', (r) => r.abort());
  await simularSupabase(c, atender(base));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(`pageerror: ${e}`));
  p.on('console', (m) => {
    if (m.type() === 'error' && !(base.grupoFallando && RUIDO_RED.test(m.text()))) {
      errores.push(`console.error: ${m.text()}`);
    }
  });
  return { c, p, errores };
}

async function esperarListo(p, timeout = 12000) {
  await p.waitForSelector('main h1', { timeout });
  await p.waitForFunction(
    () => {
      const main = document.querySelector('main');
      if (!main || main.getAttribute('aria-busy') === 'true') return false;
      if (main.querySelector('[aria-busy="true"]')) return false;
      const cargando = [...main.querySelectorAll('[role="status"]')].some(
        (el) => el.offsetParent !== null && /^cargando/i.test((el.textContent ?? '').trim()),
      );
      return !cargando;
    },
    null,
    { timeout },
  );
}

/** Comprueba puntos de 12 px, contraste >= 3:1 en los no seleccionados, sin desborde y botones >= 48 px. */
async function medirPuntosYBotones(p) {
  return p.evaluate(() => {
    const lienzo = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const rgba = (c) => {
      lienzo.clearRect(0, 0, 1, 1);
      lienzo.fillStyle = c;
      lienzo.fillRect(0, 0, 1, 1);
      const d = lienzo.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2]];
    };
    const luz = ([r, g, b]) => {
      const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
      return 0.2126 * x + 0.7152 * y + 0.0722 * z;
    };
    const contraste = (a, b) => {
      const [la, lb] = [luz(rgba(a)), luz(rgba(b))];
      return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    };

    const chips = [...document.querySelectorAll('.ciclo-grupos .hoy-chip')];
    const puntos = chips.map((btn) => {
      const dot = btn.querySelector('.grupo-punto');
      const r = dot?.getBoundingClientRect();
      const csDot = dot ? getComputedStyle(dot) : null;
      const csBtn = getComputedStyle(btn);
      const presionado = btn.getAttribute('aria-pressed') === 'true';
      return {
        nombre: (btn.textContent ?? '').trim(),
        colorId: dot?.getAttribute('data-grupo-color') ?? null,
        bg: csDot?.backgroundColor ?? '',
        ancho: r ? Math.round(r.width) : 0,
        alto: r ? Math.round(r.height) : 0,
        presionado,
        contraste: !presionado && csDot ? contraste(csDot.backgroundColor, csBtn.backgroundColor) : null,
      };
    });

    const desborde = document.documentElement.scrollWidth > window.innerWidth + 1;
    const bajitos = [...document.querySelectorAll('main button, main a.boton, main a.cuadro, .ciclo-grupos button')]
      .filter((el) => el.checkVisibility() && (el.getBoundingClientRect().height < 47.5 || el.getBoundingClientRect().width < 47.5))
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} (${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)})`);

    return { puntos, desborde, bajitos };
  });
}

let servidor;
let navegador;

try {
  servidor = await servir();
  navegador = await chromium.launch();

  for (const [ancho, alto] of [
    [390, 844],
    [1366, 768],
  ]) {
    const tam = `${ancho}×${alto}`;
    const esCelular = ancho < 1024;

    // ================================================================ A. Cuatro grupos de grados distintos (con g4 fallando)
    {
      const base = baseCuatroGrupos({ grupoFallando: 'g4' });
      const { c, p, errores } = await abrirDocente(navegador, base, { ancho, alto, modo: 'dia' });
      try {
        // 1. Hoy: selector con 4 grupos, puntos de 12 px, contraste >= 3:1, cambio en un toque
        await p.goto(url('/docente'));
        await esperarListo(p);
        await p.waitForSelector('.ciclo-grupos .hoy-chip');
        await p.waitForSelector('.hoy-pendientes__item');

        const medDia = await medirPuntosYBotones(p);
        const coloresUnicos = new Set(medDia.puntos.map((x) => x.bg));
        const contrastesOk = medDia.puntos.filter((x) => x.contraste !== null).every((x) => x.contraste >= 3);
        comprobar(
          medDia.puntos.length === 4 &&
            medDia.puntos.every((x) => x.ancho === 12 && x.alto === 12 && x.nombre.length > 0) &&
            coloresUnicos.size === 4 &&
            contrastesOk &&
            !medDia.desborde &&
            medDia.bajitos.length === 0,
          `${tam} día: 4 grupos con punto de 12 px, 4 colores distintos, contraste >= 3:1, sin desborde ni botones < 48 px`,
        );

        const mapaColores = Object.fromEntries(medDia.puntos.map((x) => [x.nombre, x.colorId]));

        // 2. Pendientes en Hoy: 2 visibles + «Ver más», generales sin grupo, activo primero, otros grupos con punto y nombre, g4 falla sin error
        const visiblesIniciales = await p.locator('.hoy-pendientes__item').count();
        const btnVerMas = p.locator('.hoy-pendientes__mas');
        comprobar(
          visiblesIniciales === 2 && (await btnVerMas.isVisible()),
          `${tam} Hoy: muestra 2 pendientes al inicio y botón «Ver más» (${visiblesIniciales})`,
        );

        await btnVerMas.click();
        const itemsPend = await p.locator('.hoy-pendientes__item').evaluateAll((els) =>
          els.map((el) => ({
            id: el.getAttribute('data-pendiente'),
            texto: (el.textContent ?? '').replace(/\s+/g, ' ').trim(),
            tienePunto: Boolean(el.querySelector('.grupo-punto')),
            grupoTexto: el.querySelector('.hoy-pendientes__grupo')?.textContent?.trim() ?? '',
          })),
        );
        const ajustesItem = itemsPend.find((x) => x.id === 'ajustes');
        const buzonItem = itemsPend.find((x) => x.id === 'buzon');
        const activoTareasIdx = itemsPend.findIndex((x) => x.id === 'tareas');
        const otroG2Idx = itemsPend.findIndex((x) => x.id === 'tareas-g2');
        const otroG3Idx = itemsPend.findIndex((x) => x.id === 'tareas-g3');
        const otroG4Idx = itemsPend.findIndex((x) => x.id === 'tareas-g4');
        await p.screenshot({ path: `${CAPTURAS}/grupos-hoy-${ancho}.png` });
        const erroresDom = await p.locator('.mensaje--error:visible').count();

        comprobar(
          Boolean(ajustesItem && !ajustesItem.tienePunto && !ajustesItem.grupoTexto) &&
            Boolean(buzonItem && !buzonItem.tienePunto && !buzonItem.grupoTexto),
          `${tam} Hoy: pendientes generales (ajustes y mensajes) van sin punto ni nombre de grupo`,
        );
        comprobar(
          activoTareasIdx >= 0 &&
            otroG2Idx > activoTareasIdx &&
            otroG3Idx > activoTareasIdx &&
            otroG4Idx === -1 &&
            itemsPend[activoTareasIdx].tienePunto &&
            itemsPend[activoTareasIdx].grupoTexto === 'Transición A' &&
            itemsPend[otroG2Idx].tienePunto &&
            itemsPend[otroG2Idx].grupoTexto === '1.° A' &&
            itemsPend[otroG3Idx].tienePunto &&
            itemsPend[otroG3Idx].grupoTexto === '3.° B' &&
            erroresDom === 0,
          `${tam} Hoy: pendientes del grupo activo primero, luego los de 1.° A y 3.° B con punto y nombre; 5.° A falla sin mostrar error`,
        );

        // Tocar pendiente de otro grupo (1.° A): lo elige y abre /docente/grupos/g2/tareas
        await p.locator('.hoy-pendientes__item[data-pendiente="tareas-g2"]').click();
        await p.waitForFunction(() => location.pathname === '/docente/grupos/g2/tareas', null, { timeout: 10000 });
        await esperarListo(p);
        const elegidoTrasPend = await p.evaluate(() => sessionStorage.getItem('pc_docente_grupo_elegido_v1'));
        comprobar(
          ruta(p) === '/docente/grupos/g2/tareas' && elegidoTrasPend === 'g2',
          `${tam} Hoy: tocar pendiente de 1.° A lo elige como activo y abre sus tareas`,
        );

        // 1b. Cambio en un toque en Hoy, Planear, Preparar, Clase y Revisar
        for (const [rutaPantalla, nombrePantalla] of [
          ['/docente', 'Hoy'],
          ['/docente/planear', 'Planear'],
          ['/docente/preparar', 'Preparar'],
          ['/docente/clase', 'Clase'],
          ['/docente/revisar', 'Revisar'],
        ]) {
          await p.goto(url(rutaPantalla));
          await esperarListo(p);
          await p.waitForSelector('.ciclo-grupos .hoy-chip');
          await p.locator('.ciclo-grupos .hoy-chip', { hasText: '3.° B' }).click();
          const activo = await p.locator('.ciclo-grupos .hoy-chip[aria-pressed="true"]', { hasText: '3.° B' }).count();
          const desborde = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
          comprobar(activo === 1 && !desborde, `${tam} ${nombrePantalla}: cambia a 3.° B en un toque sin desborde`);
        }

        // 3 y 4b. En Clase (con 3.° B activo): distinción de botones de proyectar + BotonAsistencia sincronizado con la cuadrícula
        await p.goto(url('/docente/clase'));
        await esperarListo(p);
        await p.waitForSelector('.hoy-sigue__tarjeta:has-text("Útiles escolares")');
        const heroTxt = (await p.locator('.hoy-sigue__tarjeta').innerText()).replace(/\s+/g, ' ');
        const otroTemaLink = p.locator('.clase-accesos a[href="/proyectar"]');
        const otroTemaTxt = (await otroTemaLink.innerText()).replace(/\s+/g, ' ');
        const btnAsistClase = p.locator('.clase-accesos .hoy-asistir:has-text("Asistencia")');

        comprobar(
          heroTxt.includes('Proyectar la clase') && heroTxt.includes('Útiles escolares'),
          `${tam} Clase: el botón principal dice «Proyectar la clase» con el tema de hoy («Útiles escolares»)`,
        );
        comprobar(
          otroTemaTxt.includes('Otro tema') && otroTemaTxt.includes('Elegir y proyectar'),
          `${tam} Clase: el segundo botón dice «Otro tema» y «Elegir y proyectar»`,
        );
        comprobar(
          await btnAsistClase.isVisible(),
          `${tam} Clase: muestra BotonAsistencia a la vista`,
        );

        // Abrir asistencia en Clase: usa la misma hoja de Hoy y marca a Sara ausente
        await btnAsistClase.click();
        await p.waitForSelector('.hoja-lateral:has-text("Asistencia de hoy")');
        await p.locator('.hoy-lista-asist__nino', { hasText: 'Sara' }).click();
        await p.locator('.hoja-lateral button:has-text("Guardar: faltó 1")').click();
        await p.waitForSelector('.clase-accesos .hoy-asistir:has-text("Faltó 1")');
        const saraAusente = (await p.locator('.nino-pelota-card--ausente:has-text("Sara")').count()) === 1;
        const unaSola = (await p.locator('button:has-text("¿Quién faltó hoy?")').count()) === 0;
        comprobar(
          saraAusente && unaSola,
          `${tam} Clase: la hoja de asistencia guarda y marca a Sara ausente en la cuadrícula, y es la única manera de marcarla`,
        );
        await p.screenshot({ path: `${CAPTURAS}/grupos-clase-${ancho}.png` });

        // Sin señal, el docente sabe que quedó guardada en el aparato.
        await c.setOffline(true);
        await btnAsistClase.click();
        await p.locator('.hoy-lista-asist__nino', { hasText: 'Sara' }).click();
        await p.locator('.hoja-lateral button:has-text("Guardar")').click();
        const avisoSinSenal = await p.waitForSelector('text=/quedó guardada en este aparato|se guarda en este aparato/', { timeout: 6000 }).then(() => true, () => false);
        comprobar(avisoSinSenal, `${tam} Clase: sin señal avisa que la asistencia quedó en el aparato`);
        await c.setOffline(false);

        // El botón principal sigue abriendo el detalle de clase con Proyectar
        await p.locator('.hoy-sigue__tarjeta').click();
        await p.waitForSelector('.hoja-lateral button:has-text("Proyectar")');
        await p.locator('.hoja-lateral__cerrar').click();
        await p.waitForSelector('.hoja-lateral', { state: 'detached' });

        // 4a y 5. En Revisar: Asistencia para todos los grados, Notas en 1.° a 5.°, «Mi grupo» solo en celular
        await p.goto(url('/docente/revisar'));
        await esperarListo(p);
        await p.locator('.ciclo-grupos .hoy-chip', { hasText: 'Transición A' }).click();
        await p.waitForSelector('.ciclo-grupos .hoy-chip[aria-pressed="true"]:has-text("Transición A")');
        const cuadrosTrans = await p.locator('main .cuadro:visible .cuadro__titulo').allInnerTexts();
        comprobar(
          cuadrosTrans.includes('Asistencia') &&
            !cuadrosTrans.includes('Notas') &&
            cuadrosTrans.includes('Mi grupo') === esCelular,
          `${tam} Revisar (Transición A): cuadros visibles = ${cuadrosTrans.join(', ')}`,
        );

        await p.locator('.ciclo-grupos .hoy-chip', { hasText: '3.° B' }).click();
        await p.waitForSelector('.ciclo-grupos .hoy-chip[aria-pressed="true"]:has-text("3.° B")');
        const cuadrosTercero = await p.locator('main .cuadro:visible .cuadro__titulo').allInnerTexts();
        const cabeRevisar = await p.evaluate(() => {
          const visibles = [...document.querySelectorAll('main .cuadro')].filter((el) => el.checkVisibility());
          const barra = document.querySelector('.pestanas')?.getBoundingClientRect();
          const tope = barra && barra.top > window.innerHeight / 2 ? barra.top : window.innerHeight;
          const fondo = Math.max(0, ...visibles.map((el) => el.getBoundingClientRect().bottom));
          return { cantidad: visibles.length, cabe: fondo <= tope + 1, desborde: document.documentElement.scrollWidth > window.innerWidth + 1 };
        });
        comprobar(
          cuadrosTercero.includes('Asistencia') &&
            cuadrosTercero.includes('Notas') &&
            cuadrosTercero.includes('Mi grupo') === esCelular &&
            cabeRevisar.cantidad <= 6 &&
            cabeRevisar.cabe &&
            !cabeRevisar.desborde,
          `${tam} Revisar (3.° B): muestra Notas y Asistencia (${cuadrosTercero.join(', ')}), caben sin desplazar y sin desborde`,
        );

        // En celular, barra de abajo sigue con 5 sitios y «Más» sin cambios
        if (esCelular) {
          const tabs = await p.locator('nav.pestanas a:visible').allInnerTexts();
          comprobar(tabs.join(',') === 'Hoy,Planear,Preparar,Clase,Revisar', `${tam}: barra de abajo conserva sus 5 sitios`);
        }

        await p.screenshot({ path: `${CAPTURAS}/grupos-revisar-${ancho}.png` });
        // Asistencia en 3.° B abre /docente/grupos/g3/asistencia sin error
        await p.locator('main .cuadro:visible', { hasText: 'Asistencia' }).click();
        await p.waitForFunction(() => location.pathname === '/docente/grupos/g3/asistencia', null, { timeout: 10000 });
        await p.waitForSelector('h1:has-text("Asistencia · 3.° B")');
        comprobar(ruta(p) === '/docente/grupos/g3/asistencia', `${tam} Revisar: Asistencia de 3.° B abre /asistencia sin error`);

        if (esCelular) {
          await p.goto(url('/docente/revisar'));
          await esperarListo(p);
          await p.locator('main .cuadro:visible', { hasText: 'Mi grupo' }).click();
          await p.waitForFunction(() => location.pathname === '/docente/grupos/g3', null, { timeout: 10000 });
          comprobar(ruta(p) === '/docente/grupos/g3', `${tam} Revisar: cuadro «Mi grupo» abre el grupo activo`);

          await p.goto(url('/docente/mas'));
          await esperarListo(p);
          const masCuadros = await p.locator('main .cuadro:visible .cuadro__titulo').allInnerTexts();
          comprobar(
            masCuadros.join(',') === 'Mi grupo,Mi día,Biblioteca,Colores,Ayuda,Cuenta',
            `${tam}: «Más» no cambió (${masCuadros.join(', ')})`,
          );
        }

        // 6a. Preparar: Fichas, Láminas y Evaluación van directo al material (4 tramos en la ruta), incluso si el índice demora
        await p.route('**/materiales/indice.json', async (r) => {
          await new Promise((ok) => setTimeout(ok, 250));
          await r.continue();
        });
        for (const titulo of ['Fichas', 'Láminas', 'Evaluación']) {
          await p.goto(url('/docente/preparar'));
          await esperarListo(p);
          await p.waitForSelector('.ciclo-tema');
          await p.locator(`main .cuadro:has(.cuadro__titulo:text-is("${titulo}"))`).click();
          await p.waitForFunction(() => location.pathname.startsWith('/docente/temas/'), null, { timeout: 10000 });
          const tramos = ruta(p).split('/').filter(Boolean);
          comprobar(
            tramos.length === 4,
            `${tam} Preparar -> ${titulo}: abre directo el material (${ruta(p)}) y no la lista del tema`,
          );
        }
        await p.unroute('**/materiales/indice.json');

        // 6b. Códigos: en Tarjetas, línea aclaratoria antes de «Dar código a…»
        await p.goto(url('/docente/grupos/g3/tarjetas'));
        await esperarListo(p);
        await p.waitForSelector('button:has-text("Dar código a")');
        const ordenCodigo = await p.evaluate(() => {
          const frase = 'Para la clase basta el código del grupo. El código propio es para entrar directo.';
          const pNota = [...document.querySelectorAll('main p')].find((el) => (el.textContent ?? '').trim() === frase);
          const btn = [...document.querySelectorAll('main button')].find((el) => /Dar código a/.test(el.textContent ?? ''));
          if (!pNota || !btn) return false;
          return Boolean(pNota.compareDocumentPosition(btn) & Node.DOCUMENT_POSITION_FOLLOWING);
        });
        comprobar(ordenCodigo, `${tam} Tarjetas: aparece la línea sobre el código del grupo justo antes de «Dar código a…»`);

        // El segundo botón de Clase («Otro tema») sigue llevando a /proyectar
        await p.goto(url('/docente/clase'));
        await esperarListo(p);
        await p.locator('.clase-accesos a[href="/proyectar"]').click();
        await p.waitForFunction(() => location.pathname === '/proyectar', null, { timeout: 10000 });
        comprobar(ruta(p) === '/proyectar', `${tam} Clase: «Otro tema» abre /proyectar`);

        comprobar(errores.length === 0, `${tam} 4 grupos (día): sin errores de consola (${errores.join(' | ')})`);

        // Modo noche + orden invertido de grupos desde el servidor: mismos colores por id y contraste >= 3:1
        const baseNoche = baseCuatroGrupos({ invertirOrden: true });
        const { c: cNoche, p: pNoche, errores: errNoche } = await abrirDocente(navegador, baseNoche, { ancho, alto, modo: 'noche' });
        try {
          await pNoche.goto(url('/docente'));
          await esperarListo(pNoche);
          await pNoche.waitForSelector('.ciclo-grupos .hoy-chip');
          const medNoche = await medirPuntosYBotones(pNoche);
          const mapaNoche = Object.fromEntries(medNoche.puntos.map((x) => [x.nombre, x.colorId]));
          const mismosColores = Object.keys(mapaColores).every((k) => mapaColores[k] === mapaNoche[k]);
          const contrastesNocheOk = medNoche.puntos.filter((x) => x.contraste !== null).every((x) => x.contraste >= 3);
          comprobar(
            mismosColores && contrastesNocheOk && !medNoche.desborde && errNoche.length === 0,
            `${tam} noche: mismos colores aunque cambie el orden, contraste >= 3:1, sin desborde ni errores`,
          );
        } finally {
          await cNoche.close();
        }
      } finally {
        await c.close();
      }
    }

    // ================================================================ B. Un solo grupo: sin selector ni puntos de color
    {
      const baseSolo = baseUnGrupo();
      const { c, p, errores } = await abrirDocente(navegador, baseSolo, { ancho, alto, modo: 'dia' });
      try {
        for (const [rutaPantalla, nombrePantalla] of [
          ['/docente', 'Hoy'],
          ['/docente/planear', 'Planear'],
          ['/docente/preparar', 'Preparar'],
          ['/docente/clase', 'Clase'],
          ['/docente/revisar', 'Revisar'],
        ]) {
          await p.goto(url(rutaPantalla));
          await esperarListo(p);
          if (rutaPantalla === '/docente') await p.waitForSelector('.hoy-pendientes__item');
          const selectores = await p.locator('.ciclo-grupos').count();
          const puntos = await p.locator('.grupo-punto').count();
          const desborde = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
          comprobar(
            selectores === 0 && puntos === 0 && !desborde,
            `${tam} un solo grupo (${nombrePantalla}): sin selector, sin puntos y sin desborde`,
          );
        }
        comprobar(errores.length === 0, `${tam} un solo grupo: sin errores de consola (${errores.join(' | ')})`);
      } finally {
        await c.close();
      }
    }
  }
} catch (error) {
  comprobar(false, `error inesperado en la prueba: ${error instanceof Error ? error.stack || error.message : String(error)}`);
} finally {
  await navegador?.close?.();
  servidor?.kill?.();
}

console.log(fallos.length ? `\n${fallos.length} fallas:\n- ${fallos.join('\n- ')}` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
