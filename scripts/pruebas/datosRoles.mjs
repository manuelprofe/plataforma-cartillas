// Datos inventados y respuestas simuladas de Supabase para recorrer las pantallas de adultos (album.mjs y
// recorrido-roles.mjs). Ningún dato es real y nada sale a la red.
const hoyCo = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());

export function nuevaBase({ sin022 = false } = {}) {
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
    pelotasGuardadas: [],
  };
}

export function atender(base) {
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

const hace = (d) => new Date(Date.now() - d * 864e5).toISOString();

export const CIFRAS = [
  { grupo_id: 'g1', nombre: '3B', grado: '3°', docente: 'Ana Docente', con_cifras: true, ninos: 20, autorizaciones: 18, practicaron_semana: 12, practicaron_mes: 16, misiones: { 'ingles-3/bosque-school': 14 }, estrellas: { participar: 30 }, plan: { 'ingles-3/school': { estado: 'hecho' }, 'ingles-3/colors': { estado: 'en-curso' } } },
  { grupo_id: 'g2', nombre: '3A', grado: '3°', docente: 'Luis Docente', con_cifras: true, ninos: 22, autorizaciones: 20, practicaron_semana: 0, practicaron_mes: 5, misiones: {}, estrellas: {}, plan: {} },
  { grupo_id: 'g4', nombre: '2A', grado: '2°', docente: 'Ana Docente', con_cifras: true, ninos: 25, autorizaciones: 22, practicaron_semana: 0, practicaron_mes: 3, misiones: {}, estrellas: {}, plan: { 'matematicas-2/x': { estado: 'hecho' } } },
  { grupo_id: 'g3', nombre: 'Transición A', grado: 'Preescolar', docente: 'Luis Docente', con_cifras: false, ninos: null, autorizaciones: null, practicaron_semana: null, plan: { 'matematicas-0/arriba': { estado: 'hecho' } } },
];
const ENTREGAS = [
  { docente_id: 'u1', planeacion_id: 'p1', docente_nombre: 'Ana Docente', titulo: 'Colores', datos: {}, entregada: '2026-11-20T10:00:00Z', estado: 'revisada', comentario: null, revisada: null },
  { docente_id: 'u2', planeacion_id: 'p2', docente_nombre: 'Luis Docente', titulo: 'Números', datos: {}, entregada: '2026-11-25T10:00:00Z', estado: 'por-revisar', comentario: null, revisada: null },
];
const INVITACIONES = [
  { id: 'i1', correo: 'marta@x.co', nombre: 'Marta Docente', rol: 'docente', colegio_id: 'c1', creado: hace(20), aceptada: null, del_dueno: false },
  { id: 'i2', correo: 'pedro@x.co', nombre: 'Pedro Docente', rol: 'docente', colegio_id: 'c1', creado: hace(2), aceptada: null, del_dueno: false },
];

// Con las formas que devuelven las migraciones 029 y 031.
const ENLACES = [
  { id: 'e1', colegio_id: 'c1', codigo: 'ABCDEFGH2345', creado: hace(3), vence: hace(-27), cupo: 20, usados: 4, activo: true, vigente: true },
  { id: 'e2', colegio_id: 'c1', codigo: 'JKMNPQRS6789', creado: hace(40), vence: hace(10), cupo: 5, usados: 5, activo: true, vigente: false },
];
const uso = (evento, cartilla, tema, opcion, total) => ({ evento, cartilla, tema, opcion, total, oculto: total === null });
const USO = [
  uso('ficha_dibujos_faltantes', 'matematicas-3', 'fracciones', '', 18), uso('ficha_dibujos_faltantes', 'ingles-4', 'chatarra', '', 9),
  uso('juego_abierto', 'ingles-3', '', 'base', 41), uso('juego_abierto', 'ingles-3', '', 'propio', 12), uso('juego_abierto', 'matematicas-1', '', 'base', 27),
  uso('ficha_embudo', '', '', 'abierta', 60), uso('ficha_embudo', '', '', 'descargada', 38),
  uso('ficha_descarga', '', '', 'ahorrar_tinta', 14), uso('ficha_descarga', '', '', 'dos_por_hoja', 9), uso('ficha_descarga', '', '', 'ambas', null), uso('ficha_descarga', '', '', 'ninguna', 10),
  uso('lamina_uso', '', '', 'con_internet', 80), uso('lamina_uso', '', '', 'sin_internet', 20),
];

export function datos(vacio) {
  return (u) => {
    const p = u.pathname;
    if (p === '/rest/v1/rpc/cifras_grupos') return { json: vacio ? [] : CIFRAS };
    if (p === '/rest/v1/entregas_planeacion') return { json: vacio ? [] : ENTREGAS };
    if (p === '/rest/v1/rpc/lista_enlaces_registro') return { json: vacio ? [] : ENLACES };
    if (p === '/rest/v1/rpc/uso_resumen') return { json: vacio ? [] : USO };
    if (p === '/rest/v1/rpc/lista_invitaciones') return { json: vacio ? [] : INVITACIONES };
    if (p === '/rest/v1/colegios') return { json: [{ id: 'c1', nombre: 'I.E. Prueba', municipio: 'Los Patios', convenio: null }] };
    return null;
  };
}
