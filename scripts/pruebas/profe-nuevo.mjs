// Recorrido completo del primer día de un docente nuevo (390 × 844 y 1366 × 768), con Supabase
// simulado en memoria: todo lo que el docente crea aparece después, tanto en su sesión como en el
// navegador del niño.
// Uso: `npm run build`, luego `node scripts/pruebas/profe-nuevo.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';
import { nuevaBase as nuevaBaseRoles, atender as atenderRoles } from './datosRoles.mjs';

const url = (r) => new URL(r, URL_APP).href;
const ruta = (p) => new URL(p.url()).pathname;
const hoyCo = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());

const PIN = ['sol', 'luna', 'pez', 'hoja', 'corazón', 'casa', 'gota', 'estrella', 'nube', 'flor'];
const RUIDO_RED = /Failed to load resource|ERR_FAILED|ERR_INTERNET|mp4/i;
const RUIDO_3D = /Failed to load resource|ERR_|GPU stall|WebGL|GL Driver|swiftshader|THREE|mp4/i;
const PATRON_TECNICO =
  /\[object Object\]|\b(PGRST\d+|HTTP\s*\d{3}|error\s+(?:400|401|403|404|500|502|503)|TypeError|ReferenceError|SyntaxError|RangeError|undefined|NaN|null|Supabase|PostgREST|ERR_[A-Z_]+|migraci[oó]n\s+\d+|SQL|UUID|JSON|stack\s*trace)\b/i;

const fallos = [];
const comprobar = (ok, texto) => {
  console.log(ok ? 'bien ' : 'FALLA', texto);
  if (!ok) fallos.push(texto);
};

const foto = (pagina, paso, ancho) =>
  pagina.screenshot({ path: `${CAPTURAS}/profe-nuevo-${paso}-${ancho}.png` });

// ---------------------------------------------------------------- Base simulada en memoria

function cartillaPorGrado(grado) {
  const limpio = String(grado ?? '').trim().toLowerCase();
  if (/preescolar|transici|(^0)/.test(limpio)) return 'matematicas-0';
  if (/1/.test(limpio)) return 'matematicas-1';
  if (/2/.test(limpio)) return 'matematicas-2';
  if (/3/.test(limpio)) return 'ingles-3';
  if (/4/.test(limpio)) return 'matematicas-4';
  if (/5/.test(limpio)) return 'matematicas-5';
  return 'ingles-3';
}

function crearBaseVacia() {
  const plantilla = nuevaBaseRoles();
  return {
    ...plantilla,
    grupo: null,
    grupos: [],
    ninos: [],
    planes: [],
    tareas: [],
    tareasResultados: [],
    progreso: [],
    mensajes: [],
    animos: [],
    estrellas: [],
    asistencia: [],
    gradosAdicionales: [],
    pines: new Map(),
    llamadas: [],
    pelotasGuardadas: [],
    siguiente: 1,
  };
}

function atenderProfeNuevo(base) {
  const respaldoRoles = atenderRoles(base);

  return async (u, q) => {
    const p = u.pathname;
    const m = q.method();
    const eq = (k) => {
      const v = u.searchParams.get(k);
      return v?.startsWith('eq.') ? v.slice(3) : undefined;
    };
    const coincide = (k, valor) => {
      const v = u.searchParams.get(k);
      if (!v) return true;
      if (v === 'is.null') return valor == null;
      if (v === 'not.is.null') return valor != null;
      if (v.startsWith('eq.')) return String(valor ?? '') === v.slice(3);
      if (v.startsWith('neq.')) return String(valor ?? '') !== v.slice(4);
      if (v.startsWith('in.(') && v.endsWith(')')) {
        const lista = v.slice(4, -1).split(',').filter(Boolean);
        return lista.includes(String(valor ?? ''));
      }
      if (v.startsWith('gte.')) return String(valor ?? '') >= v.slice(4);
      if (v.startsWith('lte.')) return String(valor ?? '') <= v.slice(4);
      return true;
    };
    let cuerpo = {};
    if (q.postData()) {
      try {
        cuerpo = JSON.parse(q.postData());
      } catch {
        cuerpo = {};
      }
    }

    // Sesión y perfil del docente recién aprobado
    if (p === '/auth/v1/signup') {
      return { json: { access_token: 'anon-1', refresh_token: 'ra', expires_in: 3600, user: { id: 'aparato' } } };
    }
    if (p === '/auth/v1/token') {
      return { json: { access_token: 'falso-docente', refresh_token: 'r-d', expires_in: 3600, user: { email: cuerpo.email ?? 'profe.nueva@colegio.test' } } };
    }
    if (p === '/rest/v1/rpc/mi_perfil') {
      return { json: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1', activo: true } };
    }
    if (p === '/rest/v1/colegios' && m === 'GET') {
      return { json: [{ id: 'c1', nombre: 'I.E. Jorge Barco Mora', sigla: 'JBM', escudo: null, color_1: null, color_2: null }] };
    }

    // Grupos y códigos
    if (p === '/rest/v1/rpc/mis_codigos') {
      return { json: base.grupos.map((g) => ({ grupo_id: g.id, codigo: g.codigo })) };
    }
    if (p === '/rest/v1/grupos' && m === 'GET') {
      return { json: base.grupos.filter((g) => coincide('id', g.id)) };
    }
    if (p === '/rest/v1/rpc/crear_grupo') {
      const id = `g${base.grupos.length + 1}`;
      const grado = cuerpo.p_grado || '3°';
      const nuevo = {
        id,
        nombre: cuerpo.p_nombre,
        grado,
        colegio_id: 'c1',
        codigo: id === 'g1' ? 'K7M2P' : `K7M${base.grupos.length + 1}P`,
        cartilla_id: cartillaPorGrado(grado),
      };
      base.grupos.push(nuevo);
      base.grupo = nuevo;
      base.llamadas.push(`crear_grupo ${nuevo.nombre} ${nuevo.grado}`);
      return { json: nuevo };
    }
    if (p === '/rest/v1/grupo_grados_adicionales') {
      if (m === 'GET') return { json: base.gradosAdicionales };
      if (m === 'POST') {
        const filas = Array.isArray(cuerpo) ? cuerpo : [cuerpo];
        for (const f of filas) {
          if (!base.gradosAdicionales.some((x) => x.grupo_id === f.grupo_id && x.grado === f.grado)) {
            base.gradosAdicionales.push({ grupo_id: f.grupo_id, grado: f.grado });
          }
        }
        return { json: filas };
      }
      if (m === 'DELETE') {
        const gid = eq('grupo_id');
        const gr = eq('grado');
        base.gradosAdicionales = base.gradosAdicionales.filter((x) => !(x.grupo_id === gid && x.grado === gr));
        return { json: [] };
      }
    }

    // Estudiantes
    if (p === '/rest/v1/estudiantes') {
      if (m === 'GET') {
        const sel = u.searchParams.get('select') ?? '';
        const lista = base.ninos.filter((n) => coincide('grupo_id', n.grupo_id) && coincide('id', n.id));
        if (sel.startsWith('grupo_id')) {
          return { json: lista.map((n) => ({ grupo_id: n.grupo_id, archivado_en: n.archivado_en ?? null })) };
        }
        return { json: lista };
      }
      const id = eq('id');
      const n = base.ninos.find((x) => x.id === id);
      if (!n) return { json: [] };
      if (m === 'PATCH') {
        Object.assign(n, cuerpo);
        return { json: [n] };
      }
      if (m === 'DELETE') {
        base.ninos = base.ninos.filter((x) => x !== n);
        return { json: [n] };
      }
    }
    if (p === '/rest/v1/rpc/crear_estudiante') {
      if (!/^[0-9]{3}$/.test(String(cuerpo.p_pin ?? ''))) {
        return { status: 400, json: { message: 'El PIN son tres imágenes' } };
      }
      const repetido = base.ninos.some(
        (n) => n.grupo_id === cuerpo.p_grupo && n.apodo.toLowerCase() === String(cuerpo.p_apodo ?? '').toLowerCase(),
      );
      if (repetido) {
        return { status: 409, json: { code: '23505', message: 'duplicate key value violates unique constraint' } };
      }
      const id = `e${base.siguiente++}`;
      base.ninos.push({
        id,
        grupo_id: cuerpo.p_grupo,
        apodo: cuerpo.p_apodo,
        avatar: cuerpo.p_avatar || 'tavi',
        autorizacion: null,
        archivado_en: null,
        pelota: 'futbol',
        codigo_acceso: null,
      });
      base.pines.set(id, String(cuerpo.p_pin));
      base.llamadas.push(`crear_estudiante ${cuerpo.p_apodo}`);
      return { json: id };
    }
    if (p === '/rest/v1/rpc/tarjetas_estudiantes') {
      return {
        json: base.ninos
          .filter((n) => !n.archivado_en)
          .map((n) => ({ estudiante_id: n.id, grupo_id: n.grupo_id, codigo_acceso: n.codigo_acceso ?? null })),
      };
    }
    if (p === '/rest/v1/rpc/asignar_codigos_grupo') {
      let hechos = 0;
      for (const n of base.ninos.filter((x) => x.grupo_id === cuerpo.p_grupo && !x.archivado_en && !x.codigo_acceso)) {
        n.codigo_acceso = `JBM-${3000 + base.siguiente++}`;
        hechos++;
      }
      base.llamadas.push(`asignar_codigos_grupo ${cuerpo.p_grupo}`);
      return { json: hechos };
    }
    if (p === '/rest/v1/rpc/cambiar_pin') {
      base.pines.set(cuerpo.p_estudiante, String(cuerpo.p_pin));
      return { json: null };
    }

    // Planes de tema
    if (p === '/rest/v1/planes_tema') {
      if (m === 'GET') {
        return { json: base.planes.filter((x) => coincide('grupo_id', x.grupo_id) && coincide('cartilla_id', x.cartilla_id)) };
      }
      if (m === 'POST') {
        const filas = Array.isArray(cuerpo) ? cuerpo : [cuerpo];
        for (const f of filas) {
          base.planes = base.planes.filter(
            (x) => !(x.grupo_id === f.grupo_id && x.cartilla_id === f.cartilla_id && x.tema_id === f.tema_id),
          );
          const { actualizado: _a, ...limpia } = f;
          base.planes.push(limpia);
        }
        return { json: filas };
      }
    }

    // Tareas
    if (p === '/rest/v1/tareas_grupo' && m === 'GET') {
      return { json: base.tareas.filter((t) => coincide('grupo_id', t.grupo_id)) };
    }
    if (p === '/rest/v1/tareas_resultados' && m === 'GET') {
      return { json: base.tareasResultados };
    }
    if (p === '/rest/v1/rpc/asignar_tarea') {
      const id = `t${base.siguiente++}`;
      base.tareas.unshift({
        id,
        grupo_id: cuerpo.p_grupo,
        cartilla_id: cuerpo.p_cartilla,
        mision_id: cuerpo.p_mision,
        titulo: null,
        contenido: null,
        desde: hoyCo,
        hasta: cuerpo.p_hasta ?? null,
      });
      base.llamadas.push(`asignar_tarea ${cuerpo.p_cartilla}/${cuerpo.p_mision}`);
      return { json: id };
    }
    if (p === '/rest/v1/rpc/asignar_tarea_juego' || p === '/rest/v1/rpc/asignar_tarea_juego3d') {
      const id = `t${base.siguiente++}`;
      base.tareas.unshift({
        id,
        grupo_id: cuerpo.p_grupo,
        cartilla_id: null,
        mision_id: null,
        titulo: cuerpo.p_titulo,
        contenido: cuerpo.p_contenido,
        desde: hoyCo,
        hasta: cuerpo.p_hasta ?? null,
      });
      base.llamadas.push(`${p.split('/').pop()} ${cuerpo.p_titulo}`);
      return { json: id };
    }
    if (p === '/rest/v1/rpc/quitar_tarea') {
      base.tareas = base.tareas.filter((t) => t.id !== cuerpo.p_tarea);
      return { status: 204 };
    }

    // Asistencia (tabla o RPC)
    if (/^\/rest\/v1\/.*asistencia/.test(p) && !p.includes('/rpc/')) {
      if (m === 'GET') {
        return {
          json: base.asistencia.filter((a) => coincide('grupo_id', a.grupo_id) && coincide('fecha', a.fecha)),
        };
      }
      if (m === 'POST' || m === 'PATCH') {
        const filas = Array.isArray(cuerpo) ? cuerpo : [cuerpo];
        for (const f of filas) {
          base.asistencia = base.asistencia.filter(
            (a) => !(a.grupo_id === f.grupo_id && a.estudiante_id === f.estudiante_id && a.fecha === f.fecha),
          );
          base.asistencia.push(f);
        }
        base.llamadas.push(`guardar_asistencia ${filas.length}`);
        return { json: filas };
      }
    }
    if (/^\/rest\/v1\/rpc\/.*asistencia/.test(p)) {
      const gid = cuerpo.p_grupo ?? base.grupo?.id;
      const fecha = cuerpo.p_fecha ?? hoyCo;
      const marcas = cuerpo.p_marcas ?? cuerpo.p_registros ?? cuerpo.p_estados ?? cuerpo.p_datos ?? [];
      const lista = Array.isArray(marcas)
        ? marcas
        : Object.entries(marcas).map(([estudiante_id, estado]) => ({ estudiante_id, estado }));
      for (const item of lista) {
        const estudiante_id = item.estudiante_id ?? item.estudiante;
        const estado = item.estado;
        if (!estudiante_id || !estado) continue;
        base.asistencia = base.asistencia.filter(
          (a) => !(a.grupo_id === gid && a.estudiante_id === estudiante_id && a.fecha === fecha),
        );
        base.asistencia.push({ grupo_id: gid, estudiante_id, fecha, estado });
      }
      base.llamadas.push(`rpc_asistencia ${lista.length}`);
      return { json: lista.length };
    }
    if (/ausencia/i.test(p)) {
      return { json: [] };
    }

    // Entrada y tareas del aparato del niño
    if (p === '/rest/v1/rpc/lista_grupo') {
      const g = base.grupos.find((x) => x.codigo === cuerpo.p_codigo);
      if (!g) return { json: [] };
      return {
        json: base.ninos
          .filter((n) => n.grupo_id === g.id && !n.archivado_en && n.autorizacion)
          .map((n) => ({
            id: n.id,
            apodo: n.apodo,
            avatar: n.avatar,
            grupo: g.nombre,
            cartilla: g.cartilla_id,
            materias: [g.cartilla_id],
          })),
      };
    }
    if (p === '/rest/v1/rpc/entrar_estudiante') {
      return { json: base.pines.get(cuerpo.p_estudiante) === String(cuerpo.p_pin) ? 'ok' : 'errado' };
    }
    if (p === '/rest/v1/rpc/entrar_por_codigo') {
      const n = base.ninos.find((x) => x.codigo_acceso === cuerpo.p_codigo && !x.archivado_en);
      const g = n ? base.grupos.find((x) => x.id === n.grupo_id) : null;
      if (n && g && base.pines.get(n.id) === String(cuerpo.p_pin)) {
        return {
          json: {
            estado: 'ok',
            estudiante_id: n.id,
            apodo: n.apodo,
            avatar: n.avatar,
            grupo: g.nombre,
            cartilla: g.cartilla_id,
            materias: [g.cartilla_id],
            recordar: true,
            duracion_horas: null,
          },
        };
      }
      return { json: { estado: 'errado' } };
    }
    if (p === '/rest/v1/rpc/mi_dia_familia') {
      return { json: null };
    }
    if (p === '/rest/v1/rpc/mis_tareas') {
      const gid =
        cuerpo.p_grupo ??
        base.ninos.find((n) => n.id === cuerpo.p_estudiante)?.grupo_id ??
        base.grupo?.id;
      const filas = base.tareas
        .filter((t) => (!gid || t.grupo_id === gid) && t.cartilla_id && t.mision_id)
        .map((t) => ({
          id: t.id,
          cartilla: t.cartilla_id,
          mision: t.mision_id,
          hasta: t.hasta,
          hecha: false,
        }));
      return { json: filas };
    }
    if (p.startsWith('/rest/v1/rpc/') && /tarea/i.test(p)) {
      if (/guardar|registrar|completar/i.test(p)) return { status: 204 };
      const gid =
        cuerpo.p_grupo ??
        base.ninos.find((n) => n.id === cuerpo.p_estudiante)?.grupo_id ??
        base.grupo?.id;
      const filas = base.tareas
        .filter((t) => (!gid || t.grupo_id === gid) && t.contenido)
        .map((t) => ({
          ...t,
          hecha: false,
        }));
      return { json: filas };
    }

    // Rutas comunes compartidas con datosRoles.mjs (ánimo, estrellas, buzón, progreso, calendario)
    if (
      [
        '/rest/v1/progreso_misiones',
        '/rest/v1/calendario_escolar',
        '/rest/v1/novedades_muro',
        '/rest/v1/mensajes_buzon',
        '/rest/v1/animo_diario',
        '/rest/v1/estrellas',
      ].includes(p) ||
      (base.grupo &&
        [
          '/rest/v1/rpc/registrar_animo',
          '/rest/v1/rpc/guardar_pelota',
          '/rest/v1/rpc/dar_estrellas',
          '/rest/v1/rpc/responder_mensaje_buzon',
        ].includes(p))
    ) {
      return respaldoRoles(u, q);
    }

    // Otros RPC de lectura/telemetría opcionales del niño o del docente (evitan 404 ruidosos)
    if (p.startsWith('/rest/v1/rpc/')) {
      return { json: [] };
    }
    return null;
  };
}

// ---------------------------------------------------------------- Ayudas de pantalla

async function abrirDocente(navegador, base, { ancho, alto }) {
  const c = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
    locale: 'es-CO',
  });
  await c.addInitScript(
    ([llave, valor]) => {
      if (!sessionStorage.sembrado) {
        localStorage.setItem(llave, valor);
        sessionStorage.sembrado = '1';
      }
    },
    [
      LLAVE_ADULTO,
      JSON.stringify(
        sesionAdulto('docente', {
          correo: 'profe.nueva@colegio.test',
          perfil: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1' },
        }),
      ),
    ],
  );
  await c.route('**/*.mp4', (r) => r.abort());
  await simularSupabase(c, atenderProfeNuevo(base));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(`pageerror: ${e}`));
  p.on('console', (m) => {
    if (m.type() === 'error' && !RUIDO_RED.test(m.text())) errores.push(`console.error: ${m.text()}`);
  });
  return { c, p, errores };
}

async function abrirNino(navegador, base, { ancho, alto }) {
  const c = await navegador.newContext({
    portada: true,
    viewport: { width: ancho, height: alto },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
    locale: 'es-CO',
  });
  // Quita la bandera de vista previa que agrega comun.mjs para probar el acceso real sin ?vista-previa=1.
  await c.addInitScript(() => {
    try {
      localStorage.removeItem('pc_vista_previa_v1');
      localStorage.removeItem('pc_soy_v1');
      sessionStorage.removeItem('pc_cartilla_prueba');
    } catch {}
  });
  await c.route('**/*.mp4', (r) => r.abort());
  await simularSupabase(c, atenderProfeNuevo(base));
  const p = await c.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(`pageerror: ${e}`));
  p.on('console', (m) => {
    if (m.type() === 'error' && !RUIDO_3D.test(m.text())) errores.push(`console.error: ${m.text()}`);
  });
  return { c, p, errores };
}

async function esperarListo(p, timeout = 12000) {
  await p.waitForSelector('main, .casa, .nino', { timeout });
  await p.waitForFunction(
    () => {
      const raiz = document.querySelector('main') ?? document.body;
      if (!raiz || raiz.getAttribute('aria-busy') === 'true') return false;
      if (raiz.querySelector('[aria-busy="true"]')) return false;
      const cargando = [...raiz.querySelectorAll('[role="status"]')].some(
        (el) => el.offsetParent !== null && /^cargando/i.test((el.textContent ?? '').trim()),
      );
      if (cargando) return false;
      return (raiz.innerText ?? '').trim().length > 15;
    },
    null,
    { timeout },
  );
}

async function revisarPantalla(p, etiqueta, errores, { desborde = true } = {}) {
  const info = await p.evaluate(() => {
    const raiz = document.querySelector('main') ?? document.body;
    const texto = (raiz?.innerText ?? '').replace(/\s+/g, ' ').trim();
    const mensajesError = [...document.querySelectorAll('.mensaje--error')]
      .filter((el) => el.offsetParent !== null && (el.textContent ?? '').trim().length > 0)
      .map((el) => el.textContent.trim());
    const falloCarga = /No se pudo cargar|No encontramos|Este enlace ya no sirve|Algo salió mal/i.test(texto);
    return {
      largo: texto.length,
      texto,
      mensajesError,
      falloCarga,
      desborde: document.documentElement.scrollWidth > window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    };
  });
  const tecnico = PATRON_TECNICO.exec(info.texto)?.[0] ?? null;
  const problemas = [];
  if (errores.length) problemas.push(`errores: ${errores.join(' | ')}`);
  if (info.largo < 20) problemas.push(`pantalla vacía (${info.largo} car.)`);
  if (info.falloCarga) problemas.push('aviso de fallo de carga');
  if (info.mensajesError.length) problemas.push(`mensaje error: ${info.mensajesError.join('; ')}`);
  if (tecnico) problemas.push(`texto técnico «${tecnico}»`);
  if (desborde && info.desborde) problemas.push(`desborde horizontal (${info.scrollWidth} > ${info.innerWidth})`);
  comprobar(problemas.length === 0, `${etiqueta}: pantalla limpia${problemas.length ? ` (${problemas.join('; ')})` : ''}`);
}

async function tocarPin(p, cifras) {
  for (const c of cifras) {
    await p.click(`.tecla-pin[aria-label="${PIN[Number(c)]}"]`);
    await p.waitForTimeout(60);
  }
}

// ---------------------------------------------------------------- Ejecución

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
    const base = crearBaseVacia();
    const toques = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
    const { c, p, errores } = await abrirDocente(navegador, base, { ancho, alto });

    try {
      // ================================================================ Paso 1
      // Docente recién aprobado, sin grupos: entra a /docente, ve cómo empezar,
      // crea su grupo (nombre, grado) y agrega tres niños solo con apodo.
      await p.goto(url('/docente'));
      await esperarListo(p);
      await p.waitForSelector('h1:has-text("Hoy")');
      const textoHoySinGrupo = await p.locator('main').innerText();
      const btnPrimerGrupo = p.locator('main a:has-text("Cree su primer grupo"), main button:has-text("Cree su primer grupo")').first();
      const pasosSinGrupo = [
        'Cree su grupo',
        'Agregue a sus niños y marque las autorizaciones',
        'Imprima las tarjetas',
        'Prepare su primera clase',
      ];
      const sinBuscadorSinGrupo = (await p.locator('.hoy-buscador').count()) === 0;
      const veComoEmpezar =
        textoHoySinGrupo.includes('Cree su primer grupo') &&
        textoHoySinGrupo.includes('Cómo empezar') &&
        pasosSinGrupo.every((paso) => textoHoySinGrupo.includes(paso)) &&
        sinBuscadorSinGrupo &&
        (await btnPrimerGrupo.isVisible());
      comprobar(
        veComoEmpezar,
        `${tam} paso 1 (punto 4): al entrar sin grupos ve los 4 pasos para empezar, sin buscador y con el botón para crear grupo`,
      );
      await revisarPantalla(p, `${tam} paso 1 (Hoy sin grupos)`, errores);

      await btnPrimerGrupo.click();
      toques[1] += 1;
      await p.waitForSelector('h1:has-text("Mis grupos")');
      await esperarListo(p);

      const btnCrearGrupo = p.locator('main button:has-text("Crear grupo")').first();
      comprobar(await btnCrearGrupo.isVisible(), `${tam} paso 1: botón «Crear grupo» a la vista`);
      await btnCrearGrupo.click();
      toques[1] += 1;
      await p.waitForSelector('#grupo-nombre');

      await p.fill('#grupo-nombre', '3B');
      toques[1] += 1;

      const formCrear = p.locator('[role="dialog"], .hoja-lateral, main form').first();
      const selGrado = formCrear.locator('#grupo-grado, select').first();
      if (await selGrado.count()) {
        const opcionesGrado = await selGrado
          .locator('option')
          .evaluateAll((ops) => ops.map((o) => ({ valor: o.value, texto: (o.textContent ?? '').trim() })));
        const grado3 = opcionesGrado.find((o) => /3/.test(o.valor) || /3/.test(o.texto));
        if (grado3) {
          await selGrado.selectOption(grado3.valor);
          toques[1] += 1;
        }
      } else {
        const btnGrado = formCrear.locator('button:has-text("3"), label:has-text("3")').first();
        if (await btnGrado.count()) {
          await btnGrado.click();
          toques[1] += 1;
        }
      }

      await p
        .locator('[role="dialog"] button[type=submit], .hoja-lateral button[type=submit], form button:has-text("Crear grupo")')
        .first()
        .click();
      toques[1] += 1;
      await p.waitForSelector('h1:has-text("Grupo 3B")', { timeout: 10000 });
      await esperarListo(p);

      const btnAgregarNinos = p.locator('button:has-text("Agregar niños")').first();
      if (await btnAgregarNinos.isVisible().catch(() => false)) {
        await btnAgregarNinos.click();
        toques[1] += 1;
      }
      await p.waitForSelector('#nuevos-apodos');
      await p.fill('#nuevos-apodos', 'Sara\nLeo\nAna');
      toques[1] += 1;
      await p.locator('button[type=submit]:has-text("Agregar")').first().click();
      toques[1] += 1;

      await p.waitForFunction(() => document.querySelectorAll('.nino').length === 3, null, { timeout: 10000 });

      // Punto 1 (autorización) y punto 2 (aviso de PIN sin imprimir) en la pantalla del grupo.
      const textoGrupoAntes = (await p.locator('main').innerText()).replace(/\s+/g, ' ');
      const avisosFilaAntes = await p.locator('.nino .meta--aviso').allInnerTexts();
      const textoPanelCodigo = (await p.locator('.panel:has-text("Código del grupo")').innerText()).replace(/\s+/g, ' ');
      const sinBotonMarcarTodas =
        (await p.locator('button:has-text("Marcar todas"), button:has-text("Autorizar todos")').count()) === 0;
      comprobar(
        textoGrupoAntes.includes('3 niños no pueden entrar todavía. Marque su autorización cuando la familia la firme.') &&
          avisosFilaAntes.length === 3 &&
          avisosFilaAntes.every((t) => t.trim() === 'No puede entrar: falta la autorización') &&
          textoPanelCodigo.includes('3 niños no pueden entrar todavía con este código: falta la autorización.') &&
          sinBotonMarcarTodas,
        `${tam} paso 1 (punto 1): avisa arriba, en cada fila y junto al código que falta la autorización, sin botón masivo`,
      );
      comprobar(
        textoGrupoAntes.includes('Imprima hoy las tarjetas: el PIN no se vuelve a mostrar.') &&
          (await p.locator('main a:has-text("Imprimir tarjetas")').first().isVisible()),
        `${tam} paso 1 (punto 2): muestra el aviso de imprimir hoy las tarjetas con su botón`,
      );

      // Autorización de Sara para que pueda aparecer con el código del grupo en el paso 6.
      const casillaSara = p.locator('input[aria-label="Autorización recibida de Sara"]');
      if (await casillaSara.count()) {
        await casillaSara.click();
        toques[1] += 1;
        await p.waitForSelector('.nino:has-text("Sara"):has-text("Autorización:")', { timeout: 5000 }).catch(() => {});
      }

      // Botón que filtra a los niños sin autorización (quedan Ana y Leo).
      const btnFiltrarSinAut = p.locator('button:has-text("Ver sin autorización (2)")').first();
      comprobar(await btnFiltrarSinAut.isVisible(), `${tam} paso 1 (punto 1): botón para filtrar a los 2 niños sin autorización`);
      await btnFiltrarSinAut.click();
      await p.waitForFunction(() => document.querySelectorAll('.nino').length === 2, null, { timeout: 5000 });
      const apodosFiltrados = await p.$$eval('.nino__apodo', (els) => els.map((e) => (e.textContent ?? '').trim()));
      comprobar(
        apodosFiltrados.length === 2 &&
          apodosFiltrados.includes('Ana') &&
          apodosFiltrados.includes('Leo') &&
          !apodosFiltrados.includes('Sara'),
        `${tam} paso 1 (punto 1): el filtro deja solo a los niños sin autorización (${apodosFiltrados.join(', ')})`,
      );
      await p.locator('button:has-text("Ver todos")').first().click();
      await p.waitForFunction(() => document.querySelectorAll('.nino').length === 3, null, { timeout: 5000 });

      const apodosEnLista = await p.$$eval('.nino__apodo', (els) => els.map((e) => (e.textContent ?? '').trim()));
      comprobar(
        base.grupos.length === 1 &&
          base.ninos.length === 3 &&
          ['Ana', 'Leo', 'Sara'].every((a) => apodosEnLista.includes(a)),
        `${tam} paso 1 (${toques[1]} toques): creó grupo 3B y agregó 3 niños por apodo (${apodosEnLista.join(', ')})`,
      );
      await revisarPantalla(p, `${tam} paso 1 (grupo con 3 niños)`, errores);
      await foto(p, '1', ancho);

      // ================================================================ Paso 2
      // Ve el código del grupo y la hoja o tarjeta para que los niños entren.
      const codigoEl = p.locator('.codigo-grande').first();
      const codigoGrupo = (await codigoEl.innerText()).trim();
      const linkTarjetas = p.locator('main a:has-text("Imprimir QR y PIN")').first();
      comprobar(
        (await codigoEl.isVisible()) && codigoGrupo === base.grupo.codigo && (await linkTarjetas.isVisible()),
        `${tam} paso 2: ve el código del grupo (${codigoGrupo}) y el enlace «Imprimir QR y PIN»`,
      );

      await linkTarjetas.click();
      toques[2] += 1;
      await p.waitForSelector('.tarjetas', { timeout: 10000 });
      await p.waitForSelector('.tarjeta', { timeout: 10000 });
      await esperarListo(p);

      const totalTarjetas = await p.locator('.tarjeta').count();
      const textoTarjetas = await p.locator('main').innerText();
      const btnImprimirTarjetas = p.locator('main button:has-text("Imprimir")').first();
      await p.emulateMedia({ media: 'print' });
      const pinVisibleImpreso = await p.locator('.tarjeta__imagen svg').first().isVisible().catch(() => false);
      const barraOcultaImpreso = !(await p.locator('.barra').isVisible().catch(() => false));
      await p.emulateMedia({ media: 'screen' });

      comprobar(
        totalTarjetas === 3 &&
          ['Ana', 'Leo', 'Sara'].every((a) => textoTarjetas.includes(a)) &&
          (await btnImprimirTarjetas.isVisible()) &&
          pinVisibleImpreso &&
          barraOcultaImpreso,
        `${tam} paso 2 (${toques[2]} toques): ve las 3 tarjetas con código y PIN listo para imprimir (tarjetas=${totalTarjetas}, pinImpreso=${pinVisibleImpreso})`,
      );
      comprobar(
        textoTarjetas.includes('Imprima hoy las tarjetas: el PIN no se vuelve a mostrar.') &&
          textoTarjetas.includes('2 niños no pueden entrar todavía: falta la autorización') &&
          textoTarjetas.includes('Ana') &&
          textoTarjetas.includes('Leo'),
        `${tam} paso 2 (puntos 1 y 2): la hoja de tarjetas avisa que imprima hoy y quiénes no pueden entrar por falta de autorización`,
      );
      await revisarPantalla(p, `${tam} paso 2 (tarjetas)`, errores);
      await foto(p, '2', ancho);

      // Imprimir no quita el aviso del PIN por sí solo: el navegador no dice si se canceló, así que se pregunta.
      await p.evaluate(() => { window.print = () => {}; });
      const avisoPin = p.locator('main .nota', { hasText: 'Imprima hoy las tarjetas' });
      await btnImprimirTarjetas.click();
      await p.getByRole('button', { name: 'Todavía no', exact: true }).click();
      const sigueAviso = await avisoPin.isVisible();
      await btnImprimirTarjetas.click();
      await p.getByRole('button', { name: 'Sí', exact: true }).click();
      await p.waitForTimeout(150);
      comprobar(sigueAviso && (await avisoPin.count()) === 0, `${tam} paso 2: el aviso del PIN sigue si no se imprimió y se quita al confirmar`);

      // Al recargar sin haber impreso, no hay PIN guardados y la hoja explica cómo poner un PIN nuevo.
      await p.reload();
      await p.waitForSelector('h1:has-text("Tarjetas de entrada")', { timeout: 10000 });
      await esperarListo(p);
      const tarjetasTrasRecarga = await p.locator('.tarjeta').count();
      const textoTrasRecarga = (await p.locator('main').innerText()).replace(/\s+/g, ' ');
      comprobar(
        tarjetasTrasRecarga === 0 &&
          textoTrasRecarga.includes('PIN nuevo') &&
          textoTrasRecarga.includes('Generar PIN nuevos para 3 niños') &&
          textoTrasRecarga.includes('Cambiar PIN') &&
          textoTrasRecarga.includes('2 niños no pueden entrar todavía: falta la autorización'),
        `${tam} paso 2 (punto 2): al recargar sin imprimir no guarda los PIN y explica cómo poner uno nuevo`,
      );
      await p.locator('button:has-text("Generar PIN nuevos para 3 niños")').first().click();
      await p.locator('button:has-text("Sí, generar")').first().click();
      await p.waitForFunction(() => document.querySelectorAll('.tarjeta').length === 3, null, { timeout: 10000 });

      // ================================================================ Paso 3
      // En Preparar abre una ficha del tema y se ve la hoja lista para imprimir.
      const navPreparar = p.locator('nav a[href="/docente/preparar"]:visible').first();
      comprobar(await navPreparar.isVisible(), `${tam} paso 3: acceso a «Preparar» a la vista`);
      await navPreparar.click();
      toques[3] += 1;
      await p.waitForSelector('h1:has-text("Preparar")', { timeout: 10000 });
      await p.waitForSelector('.ciclo-tema', { timeout: 10000 });
      await p.waitForSelector('main .cuadro:has(.cuadro__titulo:text-is("Fichas"))', { timeout: 10000 });
      await p.waitForLoadState('networkidle').catch(() => {});

      const cuadroFichas = p.locator('main .cuadro:has(.cuadro__titulo:text-is("Fichas"))').first();
      comprobar(await cuadroFichas.isVisible(), `${tam} paso 3: cuadro «Fichas» visible en Preparar`);
      await cuadroFichas.click();
      toques[3] += 1;
      await p.waitForFunction(() => /^\/docente\/temas\//.test(location.pathname), null, { timeout: 10000 });
      await esperarListo(p);

      // Si cayó en la lista del tema (/docente/temas/<tema>), abre la ficha dentro del tema.
      if (ruta(p).split('/').filter(Boolean).length === 3) {
        const enlaceFicha = p
          .locator('main a[href^="/docente/temas/"]:has-text("Ficha"), main a:has-text("Ficha"), main button:has-text("Ficha")')
          .first();
        if (await enlaceFicha.count()) {
          await enlaceFicha.click();
          toques[3] += 1;
          await esperarListo(p);
        }
      }

      const btnImprimirFicha = p
        .locator('main button:has-text("Imprimir"), main button:has-text("PDF"), main button:has-text("Descargar"), main a:has-text("Imprimir")')
        .first();
      const tieneBotonImprimir = (await btnImprimirFicha.count()) > 0 && (await btnImprimirFicha.isVisible());
      await p.emulateMedia({ media: 'print' });
      const hojaImprimible = await p.evaluate(() => {
        const main = document.querySelector('main');
        const barra = document.querySelector('.barra');
        const rect = main?.getBoundingClientRect();
        const csBarra = barra ? getComputedStyle(barra) : null;
        const barraVisible = Boolean(
          barra &&
            csBarra &&
            csBarra.display !== 'none' &&
            csBarra.visibility !== 'hidden' &&
            barra.getBoundingClientRect().height > 0,
        );
        return Boolean(main && (main.innerText ?? '').trim().length > 60 && rect && rect.height > 150 && !barraVisible);
      });
      await p.emulateMedia({ media: 'screen' });

      comprobar(
        tieneBotonImprimir && hojaImprimible,
        `${tam} paso 3 (${toques[3]} toques): ficha abierta y lista para imprimir (${ruta(p)}, botón imprimir=${tieneBotonImprimir}, hojaImprimible=${hojaImprimible})`,
      );
      await revisarPantalla(p, `${tam} paso 3 (ficha imprimible)`, errores);
      await foto(p, '3', ancho);

      // ================================================================ Paso 4
      // En Clase proyecta una lámina y vuelve.
      const navClase = p.locator('nav a[href="/docente/clase"]:visible').first();
      comprobar(await navClase.isVisible(), `${tam} paso 4: acceso a «Clase» a la vista`);
      await navClase.click();
      toques[4] += 1;
      await p.waitForSelector('h1:has-text("Clase")', { timeout: 10000 });
      await p.waitForSelector('.hoy-sigue__tarjeta', { timeout: 10000 });
      await esperarListo(p);

      // Abre la clase, entra al proyector del salón y proyecta una lámina del tema.
      const btnAbrirClase = p.locator('.hoy-sigue__tarjeta').first();
      comprobar(await btnAbrirClase.isVisible(), `${tam} paso 4: botón «Abrir clase» a la vista`);
      await btnAbrirClase.click();
      toques[4] += 1;
      const btnProyectarHoja = p.locator('.hoja-lateral button:has-text("Proyectar"), [role="dialog"] button:has-text("Proyectar")').first();
      await btnProyectarHoja.waitFor({ state: 'visible', timeout: 8000 });
      await btnProyectarHoja.click();
      toques[4] += 1;

      const proyectorHoy = p.locator('.proyector-hoy, [data-proyector-hoy="si"]').first();
      await proyectorHoy.waitFor({ state: 'visible', timeout: 8000 });
      const btnAbrirLaminas = proyectorHoy.locator('button:has-text("Abrir láminas y juegos")').first();
      if (await btnAbrirLaminas.count()) {
        await btnAbrirLaminas.click();
        toques[4] += 1;
        await p.waitForSelector('.telon__menu a.tarjeta-t:has-text("Láminas")', { timeout: 10000 });
        await p.locator('.telon__menu a.tarjeta-t:has-text("Láminas")').first().click();
        toques[4] += 1;
        await p.waitForSelector('.deck', { timeout: 10000 });
        await p.waitForSelector('.deck__cuenta', { timeout: 10000 });
      }

      const textoProyeccion = (await p.locator('body').innerText()).replace(/\s+/g, ' ').trim();
      const sinDatosPrivados =
        !textoProyeccion.toLowerCase().includes('falta la autorización') && !textoProyeccion.includes('Bitácora privada');
      comprobar(
        textoProyeccion.length > 20 && sinDatosPrivados,
        `${tam} paso 4: proyecta sin datos privados (${ruta(p)})`,
      );
      await foto(p, '4', ancho);

      if (ruta(p).startsWith('/proyectar')) {
        const btnTerminarTelon = p.locator('button.telon__terminar:visible').first();
        comprobar(await btnTerminarTelon.isVisible(), `${tam} paso 4: botón para volver de la proyección a la vista`);
        await btnTerminarTelon.click();
        toques[4] += 1;
        await p.waitForSelector('.telon__confirmar button:has-text("Terminar")', { timeout: 5000 });
        await p.locator('.telon__confirmar button:has-text("Terminar")').first().click();
        toques[4] += 1;
        await p.waitForSelector('.telon__fin a[href="/docente"]', { timeout: 8000 });
        await p.locator('.telon__fin a[href="/docente"]').first().click();
        toques[4] += 1;
        const btnTermineClase = p.locator('.cortina-a button:has-text("Ya terminé la clase")').first();
        if (await btnTermineClase.waitFor({ state: 'visible', timeout: 8000 }).then(() => true).catch(() => false)) {
          await btnTermineClase.click();
          toques[4] += 1;
        }
      } else {
        const btnTerminarHoy = proyectorHoy.locator('button.proyector-hoy__terminar:visible').first();
        comprobar(await btnTerminarHoy.isVisible(), `${tam} paso 4: botón para volver de la proyección a la vista`);
        await btnTerminarHoy.click();
        toques[4] += 1;
        await p.waitForSelector('.cortina-hoy button:has-text("Ya desconecté el proyector")', { timeout: 5000 });
        await p.locator('.cortina-hoy button:has-text("Ya desconecté el proyector")').first().click();
        toques[4] += 1;
      }

      await p.waitForSelector('h1:has-text("Clase"), h1:has-text("Hoy")', { timeout: 10000 });
      await esperarListo(p);
      comprobar(
        ruta(p) === '/docente/clase' || ruta(p) === '/docente',
        `${tam} paso 4 (${toques[4]} toques): proyectó y volvió a ${ruta(p)}`,
      );
      await revisarPantalla(p, `${tam} paso 4 (vuelta de proyección)`, errores);

      // ================================================================ Paso 5
      // Deja una tarea al grupo y la ve en la lista.
      const btnCrear = p.locator('button.barra__crear:visible').first();
      comprobar(await btnCrear.isVisible(), `${tam} paso 5: botón «Crear» a la vista`);
      await btnCrear.click();
      toques[5] += 1;
      await p.waitForSelector('#hoja-crear-docente .cuadro:has-text("Tarea")', { timeout: 5000 });
      await p.locator('#hoja-crear-docente .cuadro', { hasText: 'Tarea' }).click();
      toques[5] += 1;

      await p.waitForFunction(() => /^\/docente\/grupos\/[^/]+\/tareas$/.test(location.pathname), null, { timeout: 10000 });
      await p.waitForSelector('#dejar-tarea', { timeout: 10000 });
      await esperarListo(p);

      // Punto 5: texto claro en Tareas, sin «mochila» ni «camino» y con distinción entre repaso y juego.
      await p.waitForSelector('button.tarea-chip:has-text("Juego de la cartilla")', { timeout: 10000 });
      const textoFormRepaso = (await p.locator('#dejar-tarea').innerText()).replace(/\s+/g, ' ');
      await p.locator('button.tarea-chip:has-text("Juego de la cartilla")').first().click();
      const textoFormJuego = (await p.locator('#dejar-tarea').innerText()).replace(/\s+/g, ' ');
      comprobar(
        textoFormRepaso.includes('Repaso de un tema: preguntas cortas') &&
          textoFormRepaso.includes('Juego de la cartilla: un juego del tema') &&
          textoFormJuego.includes('Al entrar, los niños de 3B verán esta tarea y podrán jugarla de una vez.') &&
          !/mochila|camino/i.test(textoFormRepaso) &&
          !/mochila|camino/i.test(textoFormJuego),
        `${tam} paso 5 (punto 5): distingue repaso y juego, usa el texto claro para el juego y no dice mochila ni camino`,
      );
      await p.locator('button.tarea-chip:has-text("Repaso de un tema")').first().click();

      let tituloTareaCreada = '';
      // Espera a que carguen las opciones de repaso o pasa a «Juego de la cartilla».
      await p
        .waitForFunction(() => (document.querySelectorAll('#tarea-tema option').length > 1) || Boolean(document.querySelector('#tarea-juego')), null, {
          timeout: 8000,
        })
        .catch(() => {});

      const opcionesTema = await p
        .locator('#tarea-tema option')
        .evaluateAll((ops) => ops.map((o) => ({ valor: o.value, texto: (o.textContent ?? '').trim() })))
        .catch(() => []);
      const temaValido = opcionesTema.find((o) => o.valor);

      if (temaValido) {
        await p.selectOption('#tarea-tema', temaValido.valor);
        toques[5] += 1;
        tituloTareaCreada = temaValido.texto;
      } else {
        const btnJuegoCartilla = p.locator('button:has-text("Juego de la cartilla")').first();
        if (await btnJuegoCartilla.isVisible().catch(() => false)) {
          await btnJuegoCartilla.click();
          toques[5] += 1;
        }
        await p.waitForSelector('#tarea-juego', { timeout: 8000 });
        const opcionesJuego = await p
          .locator('#tarea-juego option')
          .evaluateAll((ops) => ops.map((o) => ({ valor: o.value, texto: (o.textContent ?? '').trim() })));
        const juegoValido = opcionesJuego.find((o) => o.valor);
        comprobar(Boolean(juegoValido), `${tam} paso 5: hay al menos un juego o tema disponible para dejar de tarea`);
        if (juegoValido) {
          await p.selectOption('#tarea-juego', juegoValido.valor);
          toques[5] += 1;
          tituloTareaCreada = juegoValido.texto.includes('·')
            ? juegoValido.texto.split('·').pop().trim()
            : juegoValido.texto;
        }
      }

      const chipViernes = p.locator('button.tarea-chip:has-text("Para el viernes")').first();
      if (await chipViernes.isVisible().catch(() => false)) {
        await chipViernes.click();
        toques[5] += 1;
      }

      const btnDejarTarea = p.locator('button[type="submit"]:has-text("Dejar la tarea")').first();
      comprobar(await btnDejarTarea.isVisible(), `${tam} paso 5: botón «Dejar la tarea» a la vista`);
      await btnDejarTarea.click();
      toques[5] += 1;

      await p.waitForSelector('.tarea__fila', { timeout: 10000 });
      const textoFilaTarea = (await p.locator('.tarea__fila').first().innerText()).replace(/\s+/g, ' ').trim();
      comprobar(
        base.tareas.length === 1 &&
          tituloTareaCreada.length > 0 &&
          textoFilaTarea.toLowerCase().includes(tituloTareaCreada.toLowerCase()) &&
          /0 de 3/.test(textoFilaTarea),
        `${tam} paso 5 (${toques[5]} toques): dejó la tarea «${tituloTareaCreada}» y la ve en la lista («${textoFilaTarea}»)`,
      );
      await revisarPantalla(p, `${tam} paso 5 (tareas del grupo)`, errores);
      await foto(p, '5', ancho);

      // ================================================================ Paso 6
      // En otro contexto de navegador, un niño entra con el código o la tarjeta,
      // ve su tarea y toca «Jugar»: llega a /mundo/ sin ?vista-previa=1.
      const sara = base.ninos.find((n) => n.apodo === 'Sara');
      const { c: cNino, p: pNino, errores: erroresNino } = await abrirNino(navegador, base, { ancho, alto });
      try {
        await pNino.goto(url(`/t/${codigoGrupo}`));
        await pNino.waitForSelector('.nino--caras', { timeout: 25000 });
        const caraSara = pNino.locator('.cara:has-text("Sara")').first();
        const totalCaras = await pNino.locator('.cara').count();
        comprobar(
          totalCaras === 1 && (await caraSara.isVisible()),
          `${tam} paso 6 (punto 1): con el código ${codigoGrupo} solo aparece Sara (autorizada), no los niños sin autorización`,
        );
        await caraSara.click();
        toques[6] += 1;

        await pNino.waitForSelector('.teclado-pin', { timeout: 10000 });
        await tocarPin(pNino, base.pines.get(sara.id));
        toques[6] += 3;
        await pNino.waitForSelector('.es-bien', { timeout: 10000 });
        await pNino.waitForSelector('.casa', { timeout: 20000 });
        await pNino.waitForSelector('.casa__tarjeta--jugar', { timeout: 15000 });
        await pNino.waitForSelector('.casa__tarea-dia, .casa__tarjeta--tareas .casa__tarjeta-sello', { timeout: 10000 }).catch(() => {});

        // Punto 3: niña con tarjeta y sin actividades ve 0 calcomanías, sin «¡Nueva!», ni ejemplos en Mis logros ni Mi día.
        const textoTarjetaLogros = (await pNino.locator('.casa__tarjeta--logros').innerText()).replace(/\s+/g, ' ');
        const selloLogros = (await pNino.locator('.casa__tarjeta--logros .casa__tarjeta-sello').innerText()).trim();
        const textoCasaNino = (await pNino.locator('.casa').innerText()).replace(/\s+/g, ' ');
        comprobar(
          selloLogros === '0' &&
            !textoTarjetaLogros.includes('¡Nueva!') &&
            !textoCasaNino.includes('muestra de cuadernos') &&
            !textoCasaNino.includes('1.° A'),
          `${tam} paso 6 (punto 3): Sara ve 0 calcomanías, sin «¡Nueva!» y sin datos de ejemplo en su casa`,
        );

        await pNino.locator('.casa__tarjeta--logros').click();
        await pNino.waitForSelector('.logros__calcomanias', { timeout: 10000 });
        const textoLogros = (await pNino.locator('.casa').innerText()).replace(/\s+/g, ' ');
        const fiestaCount = await pNino.locator('.logros__fiesta').count();
        const tagsNuevaCount = await pNino.locator('.logros__calco-nueva-tag').count();
        const cuentasCalco = await pNino.locator('.logros__calco-cuenta').allInnerTexts();
        comprobar(
          textoLogros.includes('Llevas 0 calcomanías') &&
            fiestaCount === 0 &&
            tagsNuevaCount === 0 &&
            cuentasCalco.length > 0 &&
            cuentasCalco.every((x) => x.trim() === '0'),
          `${tam} paso 6 (punto 3): en «Mis logros» Sara ve 0 calcomanías y sin «¡Nueva!» ni fiesta`,
        );
        await pNino.locator('.casa__barra button:has-text("Casa")').first().click();
        await pNino.waitForSelector('.casa__tarjeta--jugar', { timeout: 10000 });

        await pNino.locator('.casa__puerta-familia').click();
        await pNino.waitForSelector('.zfamilia', { timeout: 10000 });
        await pNino.waitForTimeout(400);
        const textoMiDiaFamilia = (await pNino.locator('.zfamilia').innerText()).replace(/\s+/g, ' ');
        comprobar(
          !textoMiDiaFamilia.includes('muestra de cuadernos') && !textoMiDiaFamilia.includes('1.° A'),
          `${tam} paso 6 (punto 3): en «Mi día» de Sara no salen horarios ni novedades de ejemplo`,
        );
        await pNino.locator('.zfamilia__volver').first().click();
        await pNino.waitForSelector('.casa__tarjeta--jugar', { timeout: 10000 });

        let veSuTarea = (await pNino.locator('.casa').innerText())
          .toLowerCase()
          .includes(tituloTareaCreada.toLowerCase());
        if (!veSuTarea && (await pNino.locator('.casa__tarjeta--tareas').isVisible())) {
          await pNino.locator('.casa__tarjeta--tareas').click();
          toques[6] += 1;
          await pNino.waitForTimeout(800);
          veSuTarea = (await pNino.locator('.casa').innerText())
            .toLowerCase()
            .includes(tituloTareaCreada.toLowerCase());
          const btnCasa = pNino.locator('.casa__barra button:has-text("Casa")').first();
          if (await btnCasa.count()) {
            await btnCasa.click();
            toques[6] += 1;
            await pNino.waitForSelector('.casa__tarjeta--jugar', { timeout: 10000 });
          }
        }
        comprobar(veSuTarea, `${tam} paso 6: Sara ve su tarea «${tituloTareaCreada}» al entrar`);
        await revisarPantalla(pNino, `${tam} paso 6 (casa del niño)`, erroresNino);

        const btnJugar = pNino.locator('.casa__tarjeta--jugar').first();
        comprobar(await btnJugar.isVisible(), `${tam} paso 6: tarjeta «Jugar» a la vista`);
        await btnJugar.click();
        toques[6] += 1;

        await pNino.waitForURL(/\/mundo\//, { timeout: 25000 });
        await pNino.getByRole('button', { name: 'Volver a mi casa' }).waitFor({ timeout: 25000 });
        const urlMundo = new URL(pNino.url());
        const sinVistaPrevia =
          !urlMundo.searchParams.has('vista-previa') &&
          !pNino.url().includes('vista-previa') &&
          (await pNino.evaluate(() => localStorage.getItem('pc_vista_previa_v1'))) === null;
        comprobar(
          urlMundo.pathname.startsWith('/mundo/') && sinVistaPrevia && erroresNino.length === 0,
          `${tam} paso 6 (${toques[6]} toques): Sara toca «Jugar» y llega a ${urlMundo.pathname}${urlMundo.search} sin ?vista-previa=1${erroresNino.length ? ` (errores: ${erroresNino.join(' | ')})` : ''}`,
        );
        await foto(pNino, '6', ancho);
      } finally {
        await cNino.close();
      }

      // ================================================================ Paso 7
      // El docente ve la asistencia y puede marcarla.
      const navClase7 = p.locator('nav a[href="/docente/clase"]:visible').first();
      comprobar(await navClase7.isVisible(), `${tam} paso 7: acceso a «Clase» a la vista`);
      await navClase7.click();
      toques[7] += 1;
      await p.waitForSelector('h1:has-text("Clase")', { timeout: 10000 });
      await p.waitForSelector('.hoy-cuadricula .nino-pelota-card', { timeout: 10000 });

      const btnAsistenciaClase = p.locator('button.hoy-chip:has-text("¿Quién faltó hoy?")').first();
      comprobar(await btnAsistenciaClase.isVisible(), `${tam} paso 7: botón de asistencia «¿Quién faltó hoy?» a la vista`);
      await btnAsistenciaClase.click();
      toques[7] += 1;
      await p.waitForSelector('.hoy-modo-aviso', { timeout: 5000 });

      const tarjetaLeo = p.locator('.hoy-cuadricula .nino-pelota-card:has-text("Leo")').first();
      await tarjetaLeo.click();
      toques[7] += 1;
      await p.waitForSelector('.nino-pelota-card--ausente:has-text("Leo")', { timeout: 5000 });

      const textoPanelAsist = await p.locator('main').innerText();
      const leoAusente =
        (await p.locator('.nino-pelota-card--ausente:has-text("Leo") .nino-pelota-card__ausente-tag').innerText()).trim() ===
        'Ausente';
      await p.locator('button.hoy-chip:has-text("Listo con asistencia")').click();
      toques[7] += 1;
      await p.waitForSelector('button.hoy-chip:has-text("¿Quién faltó hoy? (1)")', { timeout: 5000 });

      comprobar(
        leoAusente && /2 presentes/.test(textoPanelAsist) && /1 ausente/.test(textoPanelAsist),
        `${tam} paso 7 (${toques[7]} toques): docente ve la asistencia y marca a Leo ausente (2 presentes · 1 ausente)`,
      );
      await revisarPantalla(p, `${tam} paso 7 (asistencia)`, errores);
      await foto(p, '7', ancho);

      const navHoy7 = p.locator('nav a[href="/docente"]:visible').first();
      if (await navHoy7.isVisible().catch(() => false)) {
        await navHoy7.click();
        await p.waitForSelector('h1:has-text("Hoy")', { timeout: 10000 });
        await esperarListo(p);
        comprobar(
          await p.locator('.hoy-buscador').isVisible(),
          `${tam} paso 7 (punto 4): cuando ya hay un grupo, el buscador sí aparece en Hoy`,
        );
      }

      const totalToques = Object.values(toques).reduce((acc, n) => acc + n, 0);
      comprobar(
        errores.length === 0,
        `${tam} resumen de toques: P1=${toques[1]}, P2=${toques[2]}, P3=${toques[3]}, P4=${toques[4]}, P5=${toques[5]}, P6=${toques[6]}, P7=${toques[7]} (total=${totalToques}; sin errores de página)`,
      );
    } catch (err) {
      comprobar(false, `${tam}: error inesperado durante el recorrido: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      await c.close();
    }
  }
} catch (error) {
  comprobar(false, `error general en la prueba: ${error instanceof Error ? error.stack || error.message : String(error)}`);
} finally {
  await navegador?.close?.();
  servidor?.kill?.();
}

console.log(fallos.length ? `\n${fallos.length} FALLAS` : '\nTodo bien');
process.exit(fallos.length ? 1 : 0);
