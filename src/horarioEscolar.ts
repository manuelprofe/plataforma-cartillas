// Utilidades compartidas de "Mi día y buzón de familias" (migración 021, ficha docs/fichas/mi-dia-y-buzon.md).
// Tipos, formato de horas y fechas en Colombia (America/Bogota) y cálculo de horario escolar.
import { ErrorCuenta } from './supabase';
import type { TipoUniforme } from './UniformeSvg';

export interface DiaHorario {
  /** Día ISO: 1 = lunes ... 5 = viernes (6 = sábado, 7 = domingo). */
  dia_semana: number;
  /** Formato HH:MM (24 h). */
  hora_entrada: string;
  /** Formato HH:MM (24 h). */
  hora_salida: string;
  uniforme: TipoUniforme;
}

export interface TemaPlaneado {
  cartilla_id: string;
  tema_id: string;
  clase1: string | null;
  clase2: string | null;
  estado: 'por-hacer' | 'en-curso' | 'hecho';
}

export interface NovedadMuro {
  id: string;
  grupo_id?: string;
  texto: string;
  es_cambio: boolean;
  fecha: string;
  creada: string;
  archivada_en?: string | null;
}

export interface NovedadFamilia extends NovedadMuro {
  leida: boolean;
  leida_en: string | null;
}

export interface LecturaNovedad {
  novedad_id: string;
  estudiante_id: string;
  leida_en: string;
}

export interface MensajeBuzon {
  id: string;
  grupo_id?: string;
  estudiante_id?: string;
  mensaje: string;
  estado: 'pendiente' | 'respondido' | 'archivado';
  fuera_horario: boolean;
  respuesta_automatica: string | null;
  respuesta: string | null;
  creado: string;
  respondido_en: string | null;
}

export interface DatosMiDiaFamilia {
  fecha: string;
  dia_semana: number;
  grupo: string;
  cartilla_id: string | null;
  calendario: DiaHorario[];
  hoy: DiaHorario | null;
  temas: TemaPlaneado[];
  novedades: NovedadFamilia[];
  mensajes: MensajeBuzon[];
}

export const DIAS_ESCOLARES: readonly { dia: number; nombre: string; corto: string }[] = [
  { dia: 1, nombre: 'Lunes', corto: 'Lun' },
  { dia: 2, nombre: 'Martes', corto: 'Mar' },
  { dia: 3, nombre: 'Miércoles', corto: 'Mié' },
  { dia: 4, nombre: 'Jueves', corto: 'Jue' },
  { dia: 5, nombre: 'Viernes', corto: 'Vie' },
];

export const NOMBRE_DIA: Record<number, string> = {
  1: 'Lunes',
  2: 'Martes',
  3: 'Miércoles',
  4: 'Jueves',
  5: 'Viernes',
  6: 'Sábado',
  7: 'Domingo',
};

/** Plantilla inicial de lunes a viernes cuando el docente configura el horario por primera vez. */
export function calendarioInicial(): DiaHorario[] {
  return DIAS_ESCOLARES.map(({ dia }) => ({
    dia_semana: dia,
    hora_entrada: '07:00',
    hora_salida: '12:00',
    uniforme: 'diario',
  }));
}

/** Detecta si la base de datos todavía no tiene aplicada la migración 021. */
export const esFaltaMigracion = (e: unknown): boolean =>
  e instanceof ErrorCuenta &&
  (e.status === 404 || e.codigo === 'PGRST205' || e.codigo === 'PGRST202' || e.codigo === '42P01' || e.codigo === '42883');

export interface AhoraColombia {
  fechaIso: string;
  diaSemana: number;
  minutos: number;
  horaTexto: string;
}

/** Fecha, día ISO (1..7) y hora actual en Colombia (America/Bogota), independiente de la zona del aparato. */
export function ahoraColombia(fecha = new Date()): AhoraColombia {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Bogota',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(fecha);
  const val = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? '00';
  const a = Number(val('year'));
  const m = Number(val('month'));
  const d = Number(val('day'));
  const hh = Number(val('hour'));
  const mm = Number(val('minute'));
  const dow = new Date(Date.UTC(a, m - 1, d)).getUTCDay();
  return {
    fechaIso: `${val('year')}-${val('month')}-${val('day')}`,
    diaSemana: dow === 0 ? 7 : dow,
    minutos: hh * 60 + mm,
    horaTexto: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`,
  };
}

/** Convierte "HH:MM" (o "HH:MM:SS") a minutos desde medianoche. */
export function aMinutos(hora: string): number {
  const [h = 0, m = 0] = hora.split(':').map(Number);
  return h * 60 + m;
}

/** Formatea "07:00" como "7:00 a. m." y "13:30" como "1:30 p. m.". */
export function formatearHoraCo(hora: string): string {
  const [hRaw = 0, mRaw = 0] = hora.split(':').map(Number);
  const mm = String(mRaw).padStart(2, '0');
  if (hRaw === 0) return `12:${mm} a. m.`;
  if (hRaw < 12) return `${hRaw}:${mm} a. m.`;
  if (hRaw === 12) return `12:${mm} p. m.`;
  return `${hRaw - 12}:${mm} p. m.`;
}

/** "2026-12-07" -> "Lunes 7 de diciembre de 2026". */
export function fechaLargaCo(iso: string): string {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number);
  if (!a || !m || !d) return iso;
  const f = new Date(Date.UTC(a, m - 1, d, 12));
  const texto = new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(f);
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** La misma fecha dentro de una frase («para el viernes 11 de diciembre de 2026»), sin mayúscula en el día. */
export function fechaEnFrase(iso: string): string {
  const t = fechaLargaCo(iso);
  return t.charAt(0).toLowerCase() + t.slice(1);
}

/** Fecha y hora breve en Colombia para confirmaciones de lectura y mensajes del buzón. */
export function fechaHoraCo(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota',
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(d);
}

export interface EstadoHorario {
  configurado: boolean;
  fueraHorario: boolean;
  cuandoResponden: string | null;
  mensajeAuto: string | null;
}

/**
 * Determina si en este momento estamos dentro o fuera del horario escolar configurado del grupo
 * y construye la respuesta automática de Goma que indica cuándo contestará el docente.
 */
export function estadoHorarioEscolar(calendario: DiaHorario[], ahora = ahoraColombia()): EstadoHorario {
  if (!calendario.length) {
    return { configurado: false, fueraHorario: false, cuandoResponden: null, mensajeAuto: null };
  }
  const hoy = calendario.find((c) => c.dia_semana === ahora.diaSemana);
  if (hoy && ahora.minutos >= aMinutos(hoy.hora_entrada) && ahora.minutos <= aMinutos(hoy.hora_salida)) {
    return { configurado: true, fueraHorario: false, cuandoResponden: null, mensajeAuto: null };
  }
  let cuando: string | null = null;
  if (hoy && ahora.minutos < aMinutos(hoy.hora_entrada)) {
    cuando = `hoy desde las ${formatearHoraCo(hoy.hora_entrada)}`;
  } else {
    for (let offset = 1; offset <= 7; offset++) {
      const cand = ((ahora.diaSemana - 1 + offset) % 7) + 1;
      const sig = calendario.find((c) => c.dia_semana === cand);
      if (sig) {
        const diaNombre = (NOMBRE_DIA[cand] ?? 'próximo día escolar').toLowerCase();
        cuando =
          offset === 1
            ? `mañana ${diaNombre} desde las ${formatearHoraCo(sig.hora_entrada)}`
            : `el ${diaNombre} desde las ${formatearHoraCo(sig.hora_entrada)}`;
        break;
      }
    }
  }
  const textoCuando = cuando ?? 'en la próxima jornada escolar';
  const cierre = textoCuando.endsWith('.') ? '' : '.';
  return {
    configurado: true,
    fueraHorario: true,
    cuandoResponden: textoCuando,
    mensajeAuto: `Su mensaje ya quedó en la bandeja privada del docente, pero en este momento estamos fuera del horario escolar, así que le responderán ${textoCuando}${cierre}`,
  };
}

/** Encuentra el horario del día pedido o, si es fin de semana, el próximo día escolar configurado. */
export function proximoDiaEscolar(calendario: DiaHorario[], diaActual: number): DiaHorario | null {
  if (!calendario.length) return null;
  for (let offset = 1; offset <= 7; offset++) {
    const cand = ((diaActual - 1 + offset) % 7) + 1;
    const fila = calendario.find((c) => c.dia_semana === cand);
    if (fila) return fila;
  }
  return calendario[0] ?? null;
}

/** Normaliza texto español quitando tildes y mayúsculas para buscar en el JSON de preguntas de Goma. */
export const normalizarTexto = (t: string): string =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
