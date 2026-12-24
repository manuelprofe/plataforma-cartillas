// Datos de ejemplo y contratos TypeScript para el panel del estudiante y la familia.
// Sustituibles por las funciones RPC de la migración 024 cuando esté aplicada en Supabase
// (ver encargos/estudiante-plan.md §3). No depende de Supabase ni guarda datos personales reales.
import type { DatosMiDiaFamilia, MensajeBuzon } from '../horarioEscolar';
import type { Conducta } from '../progreso';

// ---------------------------------------------------------------- Contratos (migración 024)

export interface ContenidoTareaJuego {
  motor: string;
  items: string[];
}

export interface TareaJuego {
  id: string;
  titulo: string;
  /** 'Mundo 3D' en las tareas con juego 3D cuando el id no dice la materia. */
  materia: 'Matemáticas' | 'Español' | 'Inglés' | 'Artística' | 'Mundo 3D';
  tema: string;
  cartilla_id: string;
  mision_id: string | null;
  contenido: ContenidoTareaJuego;
  hasta: string | null;
  hecha: boolean;
  hecha_en: string | null;
  /** Explicación breve en lenguaje cercano para decirle al niño en voz alta. */
  descripcionNino: string;
}

export interface RegistroAsistencia {
  fecha: string;
  estado: 'asistio' | 'falto' | 'excusa';
  nota: string | null;
}

export interface ResumenAsistencia {
  periodo: number;
  dias_asistidos: number;
  dias_faltados: number;
  aviso_hoy_enviado: boolean;
  registros: RegistroAsistencia[];
}

export interface NotaPublicada {
  id: string;
  materia: string;
  periodo: number;
  publicada: boolean;
  desempeno: 'Superior' | 'Alto' | 'Básico' | 'Bajo' | null;
  valoracion: number | null;
  comentario: string | null;
  publicada_en: string | null;
}

export interface MensajeChatGrupo {
  id: string;
  rol: 'docente' | 'familia';
  /** "El docente", "Ustedes" o "Una familia": nunca el apodo de otro niño (Ley 1581 de 2012). */
  autor_visible: string;
  texto: string;
  creado: string;
}

export interface EstadoChatGrupo {
  modo_anuncios: boolean;
  normas_aceptadas?: boolean;
  mensajes: MensajeChatGrupo[];
}

export interface CapituloVideoEjemplo {
  id: string;
  numero: number;
  titulo: string;
  tema: string;
  materia: string;
  duracion: string;
}

// ---------------------------------------------------------------- Nombres amigables de motores

export const NOMBRE_MOTOR: Record<string, string> = {
  recta: 'Recta numérica',
  bloques: 'Bloques para contar',
  silabas: 'Armar palabras',
  memoria: 'Parejas y memoria',
  escucha: 'Escuchar y elegir',
  juego3d: 'Juego en el mundo 3D',
  repaso: 'Repaso',
};

export function etiquetaMotor(motor: string): string {
  return NOMBRE_MOTOR[motor] ?? 'Juego de práctica';
}

// ---------------------------------------------------------------- Datos de ejemplo

const enIso = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(d);

/**
 * Día de clase contado desde hoy (0 = hoy, o el viernes si es fin de semana; los negativos ya pasaron), saltándose
 * sábados y domingos. Así el ejemplo del invitado nunca muestra tareas vencidas ni un «hoy» de otra fecha.
 */
export function diaClase(n: number, hora = '', ahora = new Date()): string {
  const d = new Date(`${enIso(ahora)}T12:00:00Z`);
  const finde = () => d.getUTCDay() === 0 || d.getUTCDay() === 6;
  while (finde()) d.setUTCDate(d.getUTCDate() - 1);
  for (let k = Math.abs(n); k > 0; ) {
    d.setUTCDate(d.getUTCDate() + Math.sign(n));
    if (!finde()) k--;
  }
  const iso = d.toISOString().slice(0, 10);
  return hora ? `${iso}T${hora}` : iso;
}

export const TAREAS_EJEMPLO: readonly TareaJuego[] = [
  {
    id: 'tarea-demo-1',
    titulo: 'Saltos en la recta numérica',
    materia: 'Matemáticas',
    tema: 'Sumas y restas hasta 10',
    cartilla_id: 'matematicas-1',
    mision_id: null,
    contenido: { motor: 'recta', items: ['3+4', '8-2', '5+3', '9-4'] },
    hasta: diaClase(2),
    hecha: false,
    hecha_en: null,
    descripcionNino: 'Da saltos con tu pelota para resolver cuatro sumas y restas divertidas.',
  },
  {
    id: 'tarea-demo-2',
    titulo: 'Armamos palabras del salón',
    materia: 'Español',
    tema: 'Sílabas directas',
    cartilla_id: 'espanol-1',
    mision_id: null,
    contenido: { motor: 'silabas', items: ['ma-pa', 'me-sa', 'lu-pa', 'so-pa'] },
    hasta: diaClase(3),
    hecha: false,
    hecha_en: null,
    descripcionNino: 'Escucha cada dibujo y junta sus sílabas en orden.',
  },
  {
    id: 'tarea-demo-3',
    titulo: 'Saludos y útiles en inglés',
    materia: 'Inglés',
    tema: 'Mi salón de clases',
    cartilla_id: 'ingles-3',
    mision_id: null,
    contenido: { motor: 'memoria', items: ['book', 'pencil', 'ruler', 'desk'] },
    hasta: diaClase(0),
    hecha: true,
    hecha_en: diaClase(-1, '16:15:00-05:00'),
    descripcionNino: 'Encuentra las parejas de los útiles del salón y repítelos en voz alta.',
  },
  {
    id: 'tarea-demo-4',
    titulo: 'Contamos decenas con Cuadrito',
    materia: 'Matemáticas',
    tema: 'Conteo y agrupación',
    cartilla_id: 'matematicas-1',
    mision_id: null,
    contenido: { motor: 'bloques', items: ['10+2', '10+5', '10+8'] },
    hasta: diaClase(-2),
    hecha: true,
    hecha_en: diaClase(-3, '15:40:00-05:00'),
    descripcionNino: 'Forma grupos de diez para descubrir el número escondido.',
  },
];

export const CALCOMANIAS_EJEMPLO: Partial<Record<Exclude<Conducta, 'anterior'>, number>> = {
  participar: 3,
  completar: 4,
  pronunciar: 2,
  colaborar: 2,
  mejorar: 1,
  autoevaluar: 3,
};

export const CAPITULOS_VIDEO_EJEMPLO: readonly CapituloVideoEjemplo[] = [
  {
    id: 'vid-1',
    numero: 1,
    titulo: 'Goma y el secreto de la recta numérica',
    tema: 'Sumas dando saltos',
    materia: 'Matemáticas',
    duracion: '3 min',
  },
  {
    id: 'vid-2',
    numero: 2,
    titulo: 'Renglón busca las sílabas perdidas',
    tema: 'Armar palabras',
    materia: 'Español',
    duracion: '4 min',
  },
  {
    id: 'vid-3',
    numero: 3,
    titulo: 'Postal llega con una carta al salón',
    tema: 'Útiles escolares en inglés',
    materia: 'Inglés',
    duracion: '3 min',
  },
];

export const ASISTENCIA_EJEMPLO: ResumenAsistencia = {
  periodo: 1,
  dias_asistidos: 18,
  dias_faltados: 2,
  aviso_hoy_enviado: false,
  registros: [
    { fecha: diaClase(0), estado: 'asistio', nota: null },
    { fecha: diaClase(-1), estado: 'asistio', nota: null },
    { fecha: diaClase(-2), estado: 'asistio', nota: null },
    { fecha: diaClase(-3), estado: 'excusa', nota: 'Cita médica reportada por la familia.' },
    { fecha: diaClase(-4), estado: 'asistio', nota: null },
    { fecha: diaClase(-5), estado: 'asistio', nota: null },
    { fecha: diaClase(-6), estado: 'falto', nota: 'Sin reporte previo.' },
  ],
};

export const MOTIVOS_INASISTENCIA: readonly string[] = [
  'Cita médica',
  'Malestar en casa',
  'Calamidad familiar',
  'Otro motivo',
];

export const NOTAS_EJEMPLO: readonly NotaPublicada[] = [
  {
    id: 'nota-mate',
    materia: 'Matemáticas',
    periodo: 1,
    publicada: true,
    desempeno: 'Superior',
    valoracion: 4.7,
    comentario: 'Resuelve sumas y restas apoyándose en la recta numérica y explica cómo llegó al resultado.',
    publicada_en: diaClase(-3, '14:30:00-05:00'),
  },
  {
    id: 'nota-espa',
    materia: 'Español',
    periodo: 1,
    publicada: true,
    desempeno: 'Alto',
    valoracion: 4.3,
    comentario: 'Escucha con atención los cuentos del grupo y ordena con claridad lo que sucede al inicio y al final.',
    publicada_en: diaClase(-3, '14:30:00-05:00'),
  },
  {
    id: 'nota-ingl',
    materia: 'Inglés',
    periodo: 1,
    publicada: true,
    desempeno: 'Alto',
    valoracion: 4.4,
    comentario: 'Reconoce y pronuncia con entusiasmo el vocabulario de saludos y útiles del salón.',
    publicada_en: diaClase(-2, '10:15:00-05:00'),
  },
  {
    id: 'nota-arti',
    materia: 'Artística',
    periodo: 1,
    publicada: false,
    desempeno: null,
    valoracion: null,
    comentario: null,
    publicada_en: null,
  },
];

export const CHAT_GRUPO_EJEMPLO: EstadoChatGrupo = {
  modo_anuncios: false,
  mensajes: [
    {
      id: 'chat-1',
      rol: 'docente',
      autor_visible: 'El docente',
      texto: 'Buenas tardes, familias. Recuerden que mañana es día de sudadera de educación física y conviene traer termo con agua.',
      creado: diaClase(-1, '13:20:00-05:00'),
    },
    {
      id: 'chat-2',
      rol: 'familia',
      autor_visible: 'Una familia',
      texto: 'Muchas gracias por el recordatorio, profe. ¿También deben llevar la cartilla de matemáticas?',
      creado: diaClase(-1, '14:05:00-05:00'),
    },
    {
      id: 'chat-3',
      rol: 'docente',
      autor_visible: 'El docente',
      texto: 'Sí, por favor, porque haremos el taller de saltos en la recta numérica durante la primera hora.',
      creado: diaClase(-1, '14:18:00-05:00'),
    },
  ],
};

export function crearMiDiaEjemplo(cartillaId: string): DatosMiDiaFamilia {
  const mensajesEjemplo: MensajeBuzon[] = [
    {
      id: 'msg-demo-1',
      mensaje: 'Profe, ayer practicamos la lectura en casa y le encantó el cuento de Renglón.',
      estado: 'respondido',
      fuera_horario: false,
      respuesta_automatica: null,
      respuesta: 'Qué alegría saberlo, porque hoy participó con mucha seguridad cuando recordamos la historia en clase.',
      creado: diaClase(-2, '11:15:00-05:00'),
      respondido_en: diaClase(-2, '12:10:00-05:00'),
    },
  ];
  const fecha = diaClase(0);
  const dia = new Date(`${fecha}T12:00:00Z`).getUTCDay();
  const calendario: DatosMiDiaFamilia['calendario'] = [
    { dia_semana: 1, hora_entrada: '07:00', hora_salida: '12:00', uniforme: 'diario' },
    { dia_semana: 2, hora_entrada: '07:00', hora_salida: '12:00', uniforme: 'diario' },
    { dia_semana: 3, hora_entrada: '07:00', hora_salida: '12:00', uniforme: 'educacion-fisica' },
    { dia_semana: 4, hora_entrada: '07:00', hora_salida: '12:00', uniforme: 'diario' },
    { dia_semana: 5, hora_entrada: '07:00', hora_salida: '11:30', uniforme: 'gala' },
  ];
  return {
    fecha,
    dia_semana: dia,
    grupo: '1.° A',
    cartilla_id: cartillaId,
    calendario,
    hoy: calendario[dia - 1]!,
    temas: [
      {
        cartilla_id: cartillaId,
        tema_id: 'sumas-y-restas-en-la-recta',
        clase1: diaClase(0),
        clase2: null,
        estado: 'en-curso',
      },
      {
        cartilla_id: cartillaId,
        tema_id: 'silabas-y-palabras-del-salon',
        clase1: null,
        clase2: diaClase(0),
        estado: 'en-curso',
      },
    ],
    novedades: [
      {
        id: 'nov-demo-1',
        texto: 'El viernes la salida será a las 11:30 a. m. porque tendremos la muestra de cuadernos en el patio.',
        es_cambio: true,
        fecha: diaClase(0),
        creada: diaClase(0, '07:30:00-05:00'),
        leida: false,
        leida_en: null,
      },
      {
        id: 'nov-demo-2',
        texto: 'Durante esta semana reforzaremos sumas cortas con juegos de la cartilla y material concreto.',
        es_cambio: false,
        fecha: diaClase(-1),
        creada: diaClase(-1, '08:00:00-05:00'),
        leida: true,
        leida_en: diaClase(-1, '10:15:00-05:00'),
      },
    ],
    mensajes: mensajesEjemplo,
  };
}

// ---------------------------------------------------------------- Estado local de ejemplo

const CLAVE_DEMO = 'pc_familia_demo_v1';

interface EstadoDemoGuardado {
  asistenciaAvisoHoy?: { fecha: string; motivo: string; nota: string };
  mensajesChatExtra?: MensajeChatGrupo[];
  tareasHechasDemo?: string[];
  normasChatAceptadas?: boolean;
}

function leerDemo(): EstadoDemoGuardado {
  try {
    const crudo = localStorage.getItem(CLAVE_DEMO);
    return crudo ? (JSON.parse(crudo) as EstadoDemoGuardado) : {};
  } catch {
    return {};
  }
}

function guardarDemo(datos: EstadoDemoGuardado) {
  try {
    localStorage.setItem(CLAVE_DEMO, JSON.stringify(datos));
  } catch {
    // Sin almacenamiento: los cambios duran mientras siga abierta la pestaña.
  }
}

export function obtenerTareasEjemplo(): TareaJuego[] {
  const hechas = new Set(leerDemo().tareasHechasDemo ?? []);
  return TAREAS_EJEMPLO.map((t) =>
    hechas.has(t.id) ? { ...t, hecha: true, hecha_en: t.hecha_en ?? new Date().toISOString() } : t,
  );
}

export function marcarTareaHechaEjemplo(tareaId: string): TareaJuego[] {
  const demo = leerDemo();
  const actuales = new Set(demo.tareasHechasDemo ?? []);
  actuales.add(tareaId);
  guardarDemo({ ...demo, tareasHechasDemo: [...actuales] });
  return obtenerTareasEjemplo();
}

const ASISTENCIA_POR_PERIODO: Record<number, ResumenAsistencia> = {
  1: ASISTENCIA_EJEMPLO,
  2: {
    periodo: 2,
    dias_asistidos: 14,
    dias_faltados: 1,
    aviso_hoy_enviado: false,
    registros: [
      { fecha: '2026-05-15', estado: 'asistio', nota: null },
      { fecha: '2026-05-14', estado: 'asistio', nota: null },
      { fecha: '2026-05-13', estado: 'excusa', nota: 'Control odontológico informado por la familia.' },
      { fecha: '2026-05-12', estado: 'asistio', nota: null },
    ],
  },
  3: {
    periodo: 3,
    dias_asistidos: 0,
    dias_faltados: 0,
    aviso_hoy_enviado: false,
    registros: [],
  },
  4: {
    periodo: 4,
    dias_asistidos: 0,
    dias_faltados: 0,
    aviso_hoy_enviado: false,
    registros: [],
  },
};

export function obtenerAsistenciaEjemplo(fechaHoyIso: string, periodo = 1): ResumenAsistencia {
  const base = ASISTENCIA_POR_PERIODO[periodo] ?? ASISTENCIA_EJEMPLO;
  const demo = leerDemo();
  const aviso = periodo === 1 && demo.asistenciaAvisoHoy?.fecha === fechaHoyIso ? demo.asistenciaAvisoHoy : null;
  if (!aviso) return base;
  const sinHoy = base.registros.filter((r) => r.fecha !== fechaHoyIso);
  return {
    ...base,
    dias_faltados: base.dias_faltados + 1,
    aviso_hoy_enviado: true,
    registros: [
      {
        fecha: fechaHoyIso,
        estado: 'excusa',
        nota: aviso.nota ? `${aviso.motivo}: ${aviso.nota}` : aviso.motivo,
      },
      ...sinHoy,
    ],
  };
}

export function registrarAvisoInasistenciaEjemplo(
  fechaHoyIso: string,
  motivo: string,
  nota: string,
  periodo = 1,
): ResumenAsistencia {
  const demo = leerDemo();
  guardarDemo({ ...demo, asistenciaAvisoHoy: { fecha: fechaHoyIso, motivo, nota } });
  return obtenerAsistenciaEjemplo(fechaHoyIso, periodo);
}

export function obtenerNotasEjemplo(periodo = 1): NotaPublicada[] {
  if (periodo === 1) return [...NOTAS_EJEMPLO];
  if (periodo === 2) {
    return [
      {
        id: 'nota-p2-mate',
        materia: 'Matemáticas',
        periodo: 2,
        publicada: true,
        desempeno: 'Alto',
        valoracion: 4.5,
        comentario: 'Agrupa decenas con facilidad y explica paso a paso cómo cuenta objetos.',
        publicada_en: '2026-06-12T15:00:00-05:00',
      },
      {
        id: 'nota-p2-espa',
        materia: 'Español',
        periodo: 2,
        publicada: false,
        desempeno: null,
        valoracion: null,
        comentario: null,
        publicada_en: null,
      },
      {
        id: 'nota-p2-ingl',
        materia: 'Inglés',
        periodo: 2,
        publicada: false,
        desempeno: null,
        valoracion: null,
        comentario: null,
        publicada_en: null,
      },
      {
        id: 'nota-p2-arti',
        materia: 'Artística',
        periodo: 2,
        publicada: false,
        desempeno: null,
        valoracion: null,
        comentario: null,
        publicada_en: null,
      },
    ];
  }
  return ['Matemáticas', 'Español', 'Inglés', 'Artística'].map((materia) => ({
    id: `nota-p${periodo}-${materia.toLowerCase()}`,
    materia,
    periodo,
    publicada: false,
    desempeno: null,
    valoracion: null,
    comentario: null,
    publicada_en: null,
  }));
}

export function obtenerChatGrupoEjemplo(): EstadoChatGrupo {
  const demo = leerDemo();
  const extra = demo.mensajesChatExtra ?? [];
  return {
    ...CHAT_GRUPO_EJEMPLO,
    normas_aceptadas: Boolean(demo.normasChatAceptadas),
    mensajes: [...CHAT_GRUPO_EJEMPLO.mensajes, ...extra],
  };
}

export function aceptarNormasChatEjemplo(): void {
  const demo = leerDemo();
  guardarDemo({ ...demo, normasChatAceptadas: true });
}

export function agregarMensajeChatEjemplo(_apodo: string, texto: string): EstadoChatGrupo {
  const demo = leerDemo();
  const nuevo: MensajeChatGrupo = {
    id: `chat-local-${Date.now()}`,
    rol: 'familia',
    autor_visible: 'Ustedes',
    texto,
    creado: new Date().toISOString(),
  };
  guardarDemo({ ...demo, normasChatAceptadas: true, mensajesChatExtra: [...(demo.mensajesChatExtra ?? []), nuevo] });
  return obtenerChatGrupoEjemplo();
}
