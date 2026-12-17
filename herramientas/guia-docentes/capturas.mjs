// Capturas reales del docente para la guía rápida, con Supabase simulado (ningún dato de niños reales).
// Uso: npm run build; PUERTO=4333 node herramientas/guia-docentes/capturas.mjs
// Escribe herramientas/guia-docentes/capturas/*.png. Se puede repetir cuando cambie el estilo de una pantalla.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, servir, URL_APP, LLAVE_ADULTO, sesionAdulto, simularSupabase } from '../../scripts/pruebas/comun.mjs';

const aqui = dirname(fileURLToPath(import.meta.url));
const SALIDA = process.env.SALIDA_CAPTURAS ?? join(aqui, 'capturas');
const url = (r) => new URL(r, URL_APP).href;
const hoyCo = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());

const NOMBRES = ['Sol', 'Luna', 'Tomás', 'Mariana', 'Pablo', 'Valeria'];
const AVATARES = ['tavi', 'mika', 'bruno'];

function nuevaBase({ conGrupo = true, ninos = 0 } = {}) {
  return {
    grupo: conGrupo ? { id: 'g1', nombre: 'Ejemplo 3B', grado: '3°', colegio_id: 'c1', codigo: 'K7M2P', cartilla_id: 'ingles-3' } : null,
    ninos: NOMBRES.slice(0, ninos).map((apodo, i) => ({ id: `s${i + 1}`, grupo_id: 'g1', apodo, avatar: AVATARES[i % 3], autorizacion: i < 5 ? '2026-12-01' : null, archivado_en: null, pelota: ['futbol', 'colores', 'voleibol', 'basquet'][i % 4] })),
    tareas: [], siguiente: 1,
  };
}

function atender(base) {
  return async (u, q) => {
    const p = u.pathname; const m = q.method();
    const cuerpo = q.postData() ? JSON.parse(q.postData()) : {};
    if (p === '/auth/v1/signup') return { json: { access_token: 'anon-1', refresh_token: 'ra', expires_in: 3600, user: { id: 'aparato' } } };
    if (p === '/rest/v1/rpc/mi_perfil') return { json: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1', activo: true } };
    if (p === '/rest/v1/rpc/mis_codigos') return { json: base.grupo ? [{ grupo_id: 'g1', codigo: base.grupo.codigo }] : [] };
    if (p === '/rest/v1/grupos' && m === 'GET') return { json: base.grupo ? [base.grupo] : [] };
    if (p === '/rest/v1/colegios') return { json: [{ nombre: 'Colegio Testeadores' }] };
    if (p === '/rest/v1/rpc/crear_grupo') { base.grupo = { id: 'g1', nombre: cuerpo.p_nombre, grado: cuerpo.p_grado, colegio_id: 'c1', codigo: 'K7M2P', cartilla_id: 'ingles-3' }; return { json: base.grupo }; }
    if (p === '/rest/v1/planes_tema') return { json: [{ grupo_id: 'g1', cartilla_id: 'ingles-3', tema_id: 'escuela', clase1: hoyCo, clase2: null, estado: 'en-curso' }] };
    if (p === '/rest/v1/tareas_grupo') return { json: base.tareas };
    if (p === '/rest/v1/rpc/asignar_tarea') { base.tareas = [{ id: 't1', cartilla_id: cuerpo.p_cartilla, mision_id: cuerpo.p_mision, desde: hoyCo, hasta: cuerpo.p_hasta }]; return { json: 't1' }; }
    if (p === '/rest/v1/estudiantes') {
      if (m !== 'GET') return { json: [] };
      if ((u.searchParams.get('select') ?? '').startsWith('grupo_id')) return { json: base.ninos.map((n) => ({ grupo_id: n.grupo_id, archivado_en: null })) };
      return { json: base.ninos };
    }
    if (p === '/rest/v1/rpc/crear_estudiante') {
      const id = `s${base.ninos.length + 1}`;
      base.ninos.push({ id, grupo_id: 'g1', apodo: cuerpo.p_apodo, avatar: cuerpo.p_avatar, autorizacion: null, archivado_en: null, pelota: 'futbol' });
      return { json: id };
    }
    if (['/rest/v1/progreso_misiones', '/rest/v1/estrellas', '/rest/v1/animo_diario', '/rest/v1/mensajes_buzon', '/rest/v1/calendario_escolar', '/rest/v1/novedades_muro'].includes(p)) return { json: [] };
    return null;
  };
}

async function abrir(nav, base, ancho, alto) {
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'es-CO', deviceScaleFactor: 2 });
  await c.addInitScript(([k, v]) => localStorage.setItem(k, v), [LLAVE_ADULTO, JSON.stringify(sesionAdulto('docente', { correo: 'profe.laura@colegio.test', perfil: { rol: 'docente', nombre: 'Profe Laura', colegio_id: 'c1' } }))]);
  await simularSupabase(c, atender(base));
  return { c, p: await c.newPage() };
}

const servidor = await servir();
const nav = await chromium.launch();
const foto = (p, n, opc = {}) => p.screenshot({ path: join(SALIDA, `${n}.png`), ...opc });
const ir = async (p, r, espera) => { await p.goto(url(r)); await p.waitForLoadState('networkidle'); if (espera) await p.waitForSelector(espera, { timeout: 15000 }); await p.addStyleTag({ content: '.goma-boton{display:none!important}' }); await p.waitForTimeout(700); };
const recorte = (p, n, x, y, w, h) => foto(p, n, { clip: { x, y, width: w, height: h } });
const cortina = async (p) => { const b = p.getByRole('button', { name: 'Mostrar la lista aquí' }); if (await b.count()) { await b.click(); await p.waitForTimeout(600); } };
try {
  // 1. Primer grupo
  {
    const { c, p } = await abrir(nav, nuevaBase({ conGrupo: false }), 1024, 720);
    await ir(p, '/docente/grupos');
    await p.getByRole('button', { name: 'Crear grupo' }).first().click();
    await p.waitForSelector('#grupo-nombre');
    await p.fill('#grupo-nombre', 'Ejemplo 3B');
    await p.waitForTimeout(500);
    const d = await p.locator('[role=dialog]').first().boundingBox();
    await recorte(p, '01-crear-grupo', d.x, 84, d.width, 208);
    await c.close();
  }
  // 2. Agregar niños (se recorta el panel)
  {
    const { c, p } = await abrir(nav, nuevaBase({ ninos: 0 }), 1024, 720);
    await ir(p, '/docente/grupos/g1');
    await p.getByRole('button', { name: 'Agregar niños' }).first().click();
    await p.waitForSelector('#nuevos-apodos', { state: 'visible' });
    await p.fill('#nuevos-apodos', NOMBRES.slice(0, 5).join('\n'));
    await p.waitForTimeout(400);
    await p.locator('#nuevos-apodos').scrollIntoViewIfNeeded();
    const caja = await p.locator('.apodos-preview').boundingBox();
    const area = await p.locator('#nuevos-apodos').boundingBox();
    await recorte(p, '02-agregar-ninos', area.x - 12, area.y - 8, area.width + 24, Math.round((area.width + 24) / 3.1));
    await c.close();
  }
  // 3. Hoy, con el grupo ya armado
  {
    const { c, p } = await abrir(nav, nuevaBase({ ninos: 6 }), 1024, 720);
    await ir(p, '/docente');
    await recorte(p, '03-hoy', 530, 283, 480, 145);
    await ir(p, '/docente/grupos/g1/tareas');
    await cortina(p);
    await p.waitForSelector('#tarea-juego');
    await p.locator('#tarea-juego').scrollIntoViewIfNeeded();
    await p.selectOption('#tarea-juego', { index: 1 });
    await p.waitForTimeout(400);
    const fb = await p.locator('form:has(#tarea-juego)').boundingBox();
    await recorte(p, '06-tarea', fb.x, fb.y, fb.width, Math.round(fb.width / 4.15));
    await ir(p, '/docente/fichas');
    await recorte(p, '05-ficha', 625, 312, 385, 112);
    await ir(p, '/docente/ayuda');
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(300);
    await recorte(p, '07-ayuda', 235, 374, 780, 150);
    await c.close();
  }
  // 4. Proyectar (contexto propio: al proyectar, el panel pone una cortina de privacidad)
  {
    const { c, p } = await abrir(nav, nuevaBase({ ninos: 6 }), 1024, 720);
    await ir(p, '/proyectar');
    await recorte(p, '04-proyectar', 20, 100, 640, 168);
    await c.close();
  }
} finally { await nav.close(); servidor.kill(); }
