// Horario semanal por clases del docente (guardado en el aparato, sin migración).
// Llave versionada en localStorage con lectura tolerante a datos dañados.
import { aMinutos, ahoraColombia, type AhoraColombia } from '../horarioEscolar';
import { claveMateria, type ClaveMateria } from './base';

export const LLAVE_HORARIO_CLASES = 'pc_horario_clases_v1';

export type DiaLaboral = 1 | 2 | 3 | 4 | 5;

export interface BloqueClase {
  id: string;
  dia: DiaLaboral;
  inicio: string; // HH:MM
  fin: string; // HH:MM
  grupoId: string;
  grupoNombre: string;
  materia: ClaveMateria;
}

export type EstadoBloque = 'pasada' | 'ahora' | 'proxima';

const HORA_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function esDiaLaboral(n: unknown): n is DiaLaboral {
  return n === 1 || n === 2 || n === 3 || n === 4 || n === 5;
}

function sanitizarBloque(raw: unknown): BloqueClase | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const dia = Number(r.dia);
  const inicio = typeof r.inicio === 'string' && HORA_RE.test(r.inicio) ? r.inicio : null;
  const fin = typeof r.fin === 'string' && HORA_RE.test(r.fin) ? r.fin : null;
  const grupoId = typeof r.grupoId === 'string' ? r.grupoId.trim() : '';
  const grupoNombre = typeof r.grupoNombre === 'string' ? r.grupoNombre.trim() : '';
  const materia = claveMateria(typeof r.materia === 'string' ? r.materia : undefined);
  if (!esDiaLaboral(dia) || !inicio || !fin || !grupoNombre || !materia) return null;
  const id = typeof r.id === 'string' && r.id.trim() ? r.id.trim() : `${dia}-${inicio}-${grupoId || grupoNombre}-${materia}`;
  return { id, dia, inicio, fin, grupoId, grupoNombre, materia };
}

export function cargarHorarioClases(): BloqueClase[] {
  try {
    const crudo = localStorage.getItem(LLAVE_HORARIO_CLASES);
    if (!crudo) return [];
    const parsed = JSON.parse(crudo) as unknown;
    const lista = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object' && Array.isArray((parsed as { bloques?: unknown }).bloques)
        ? (parsed as { bloques: unknown[] }).bloques
        : [];
    const limpios: BloqueClase[] = [];
    for (const item of lista) {
      const b = sanitizarBloque(item);
      if (b) limpios.push(b);
    }
    return ordenarBloques(limpios);
  } catch {
    return [];
  }
}

export function guardarHorarioClases(bloques: BloqueClase[]): BloqueClase[] {
  const limpios = ordenarBloques(
    bloques
      .map((b) => sanitizarBloque(b))
      .filter((b): b is BloqueClase => b !== null),
  );
  try {
    localStorage.setItem(
      LLAVE_HORARIO_CLASES,
      JSON.stringify({ version: 1, bloques: limpios }),
    );
  } catch {
    // Sin almacenamiento solo vale durante esta visita.
  }
  return limpios;
}

export function ordenarBloques(bloques: BloqueClase[]): BloqueClase[] {
  return [...bloques].sort((a, b) => a.dia - b.dia || aMinutos(a.inicio) - aMinutos(b.inicio));
}

export function clasesDelDia(bloques: BloqueClase[], dia: number): BloqueClase[] {
  return ordenarBloques(bloques.filter((b) => b.dia === dia));
}

export function estadoBloque(bloque: BloqueClase, ahora: AhoraColombia = ahoraColombia()): EstadoBloque {
  if (ahora.diaSemana !== bloque.dia) return 'proxima';
  const ini = aMinutos(bloque.inicio);
  const fin = aMinutos(bloque.fin);
  if (ahora.minutos >= fin) return 'pasada';
  if (ahora.minutos >= ini && ahora.minutos < fin) return 'ahora';
  return 'proxima';
}

/** Devuelve la clase en curso ahora, o la próxima pendiente del día, o la última si ya terminaron todas. */
export function bloqueSiguiente(bloquesHoy: BloqueClase[], ahora: AhoraColombia = ahoraColombia()): BloqueClase | null {
  if (!bloquesHoy.length) return null;
  const enCurso = bloquesHoy.find((b) => estadoBloque(b, ahora) === 'ahora');
  if (enCurso) return enCurso;
  const proxima = bloquesHoy.find((b) => estadoBloque(b, ahora) === 'proxima');
  if (proxima) return proxima;
  return bloquesHoy[bloquesHoy.length - 1] ?? null;
}

export function nuevoIdBloque(): string {
  return `blk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}
