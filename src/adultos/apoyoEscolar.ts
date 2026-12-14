// Almacenamiento local aislado para refuerzo y recuperación por niño y ajustes razonables (PIAR).
// Mientras se habilitan las tablas de la migración 025 en la nube, los registros se guardan
// únicamente en este aparato separados por la cuenta del docente (`miId()`), tal como hace
// `registro.ts`. Todas las lecturas y escrituras viven aquí para cambiarlas después por Supabase
// sin tocar los componentes de interfaz.
import { useSyncExternalStore } from 'react';
import { alCerrarSesion, miId } from './cuenta';

// ---------------------------------------------------------------- Tipos

export const ESTADOS_REFUERZO = ['pendiente', 'en_curso', 'superado'] as const;
export type EstadoRefuerzo = (typeof ESTADOS_REFUERZO)[number];

export const ETIQUETA_ESTADO_REFUERZO: Record<EstadoRefuerzo, string> = {
  pendiente: 'Pendiente',
  en_curso: 'En curso',
  superado: 'Superado',
};

export interface Refuerzo {
  id: string;
  estudiante_id: string;
  grupo_id: string;
  materia: string;
  periodo: number;
  que_reforzar: string;
  actividad_apoyo: string;
  fecha_compromiso: string;
  estado: EstadoRefuerzo;
  creado_en: string;
  actualizado_en: string;
}

export interface NuevoRefuerzo {
  estudiante_id: string;
  grupo_id: string;
  materia: string;
  periodo: number;
  que_reforzar: string;
  actividad_apoyo: string;
  fecha_compromiso: string;
  estado?: EstadoRefuerzo;
}

export type CambiosRefuerzo = Partial<
  Pick<
    Refuerzo,
    'materia' | 'periodo' | 'que_reforzar' | 'actividad_apoyo' | 'fecha_compromiso' | 'estado'
  >
>;

/** Límite estricto por campo para ajustes razonables (PIAR): solo barrera y apoyo en una frase. */
export const MAX_TEXTO_PIAR = 140;
export const MAX_QUE_REFORZAR = 140;
export const MAX_ACTIVIDAD_APOYO = 240;

export interface AjustePiar {
  id: string;
  estudiante_id: string;
  barrera: string;
  apoyo: string;
  creado_en: string;
  actualizado_en: string;
}

export interface EntradaPiar {
  estudiante_id: string;
  barrera: string;
  apoyo: string;
}

// ---------------------------------------------------------------- Almacenamiento por cuenta

const LLAVE_REFUERZOS = 'pc_refuerzos_v1';
const LLAVE_PIAR = 'pc_piar_v1';

interface SnapshotApoyo {
  uid: string | undefined;
  refuerzos: Refuerzo[];
  piar: AjustePiar[];
}

function nuevoId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `loc-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function esEstadoRefuerzo(valor: unknown): valor is EstadoRefuerzo {
  return valor === 'pendiente' || valor === 'en_curso' || valor === 'superado';
}

function leerPorUid<T>(llave: string, uid: string | undefined): T[] {
  if (!uid || typeof localStorage === 'undefined') return [];
  try {
    const todo = JSON.parse(localStorage.getItem(llave) ?? '{}') as Record<string, unknown>;
    const lista = todo[uid];
    return Array.isArray(lista) ? (lista as T[]) : [];
  } catch {
    return [];
  }
}

function guardarPorUid<T>(llave: string, uid: string | undefined, lista: T[]) {
  if (!uid || typeof localStorage === 'undefined') return;
  try {
    const todo = JSON.parse(localStorage.getItem(llave) ?? '{}') as Record<string, T[]>;
    if (lista.length > 0) todo[uid] = lista;
    else delete todo[uid];
    if (Object.keys(todo).length > 0) localStorage.setItem(llave, JSON.stringify(todo));
    else localStorage.removeItem(llave);
  } catch {
    // Si el almacenamiento está lleno o bloqueado, los datos siguen en memoria durante esta visita.
  }
}

function sanearRefuerzos(crudos: Refuerzo[]): Refuerzo[] {
  return crudos.filter(
    (r) =>
      r &&
      typeof r.id === 'string' &&
      typeof r.estudiante_id === 'string' &&
      typeof r.grupo_id === 'string' &&
      typeof r.materia === 'string' &&
      typeof r.periodo === 'number' &&
      typeof r.que_reforzar === 'string' &&
      typeof r.actividad_apoyo === 'string' &&
      typeof r.fecha_compromiso === 'string' &&
      esEstadoRefuerzo(r.estado),
  );
}

function sanearPiar(crudos: AjustePiar[]): AjustePiar[] {
  return crudos
    .filter(
      (p) =>
        p &&
        typeof p.id === 'string' &&
        typeof p.estudiante_id === 'string' &&
        typeof p.barrera === 'string' &&
        typeof p.apoyo === 'string',
    )
    .map((p) => ({
      ...p,
      barrera: p.barrera.slice(0, MAX_TEXTO_PIAR),
      apoyo: p.apoyo.slice(0, MAX_TEXTO_PIAR),
    }));
}

let snapshot: SnapshotApoyo = {
  uid: undefined,
  refuerzos: [],
  piar: [],
};

const oyentes = new Set<() => void>();
let escuchandoStorage = false;

function emitir() {
  oyentes.forEach((fn) => fn());
}

function cargarDesdeLocal(uid: string | undefined): SnapshotApoyo {
  if (!uid) return { uid: undefined, refuerzos: [], piar: [] };
  return {
    uid,
    refuerzos: sanearRefuerzos(leerPorUid<Refuerzo>(LLAVE_REFUERZOS, uid)),
    piar: sanearPiar(leerPorUid<AjustePiar>(LLAVE_PIAR, uid)),
  };
}

function sincronizarUid(notificar = false) {
  const uid = miId();
  if (uid === snapshot.uid) return;
  snapshot = cargarDesdeLocal(uid);
  if (notificar) emitir();
}

function asegurarListenerStorage() {
  if (escuchandoStorage || typeof window === 'undefined') return;
  escuchandoStorage = true;
  window.addEventListener('storage', (ev) => {
    if (ev.key === LLAVE_REFUERZOS || ev.key === LLAVE_PIAR || ev.key === null) {
      snapshot = cargarDesdeLocal(miId());
      emitir();
    }
  });
}

alCerrarSesion(() => {
  snapshot = { uid: undefined, refuerzos: [], piar: [] };
  emitir();
});

function useSnapshotApoyo(): SnapshotApoyo {
  sincronizarUid(false);
  return useSyncExternalStore(
    (fn) => {
      asegurarListenerStorage();
      sincronizarUid(false);
      oyentes.add(fn);
      return () => oyentes.delete(fn);
    },
    () => snapshot,
    () => ({ uid: undefined, refuerzos: [], piar: [] }),
  );
}

// ---------------------------------------------------------------- Lectura y escritura: Refuerzo y recuperación

/** Devuelve los planes de refuerzo de un niño ordenados del más reciente al más antiguo. */
export function leerRefuerzosNino(estudianteId: string): Refuerzo[] {
  sincronizarUid(false);
  return snapshot.refuerzos
    .filter((r) => r.estudiante_id === estudianteId)
    .sort((a, b) => b.actualizado_en.localeCompare(a.actualizado_en));
}

/** Devuelve los refuerzos de un grupo (opcionalmente acotados a los niños activos del grupo). */
export function leerRefuerzosGrupo(grupoId: string, estudianteIds?: string[]): Refuerzo[] {
  sincronizarUid(false);
  const permitidos = estudianteIds ? new Set(estudianteIds) : null;
  return snapshot.refuerzos.filter(
    (r) => r.grupo_id === grupoId && (!permitidos || permitidos.has(r.estudiante_id)),
  );
}

/** Devuelve únicamente los refuerzos abiertos (pendiente o en curso) de un grupo. */
export function leerRefuerzosAbiertosGrupo(grupoId: string, estudianteIds?: string[]): Refuerzo[] {
  return leerRefuerzosGrupo(grupoId, estudianteIds).filter((r) => r.estado !== 'superado');
}

/** Crea un nuevo plan de refuerzo y recuperación para un niño en este aparato. */
export function crearRefuerzo(entrada: NuevoRefuerzo): Refuerzo {
  sincronizarUid(false);
  const uid = snapshot.uid;
  if (!uid) {
    throw new Error('Inicie sesión con su cuenta docente antes de guardar un refuerzo.');
  }
  const materia = entrada.materia.trim();
  const queReforzar = entrada.que_reforzar.trim().slice(0, MAX_QUE_REFORZAR);
  const actividadApoyo = entrada.actividad_apoyo.trim().slice(0, MAX_ACTIVIDAD_APOYO);
  const fechaCompromiso = entrada.fecha_compromiso.trim();
  const periodo = Math.min(4, Math.max(1, Math.round(entrada.periodo || 1)));

  if (!materia) throw new Error('Seleccione o escriba la materia del refuerzo.');
  if (!queReforzar) throw new Error('Escriba una frase corta sobre lo que se va a reforzar.');
  if (!actividadApoyo) throw new Error('Indique la actividad o el apoyo acordado para el refuerzo.');
  if (!fechaCompromiso) throw new Error('Seleccione la fecha de compromiso para revisar el avance.');

  const ahora = new Date().toISOString();
  const nuevo: Refuerzo = {
    id: nuevoId(),
    estudiante_id: entrada.estudiante_id,
    grupo_id: entrada.grupo_id,
    materia,
    periodo,
    que_reforzar: queReforzar,
    actividad_apoyo: actividadApoyo,
    fecha_compromiso: fechaCompromiso,
    estado: entrada.estado && esEstadoRefuerzo(entrada.estado) ? entrada.estado : 'pendiente',
    creado_en: ahora,
    actualizado_en: ahora,
  };

  const siguientes = [nuevo, ...snapshot.refuerzos];
  snapshot = { ...snapshot, refuerzos: siguientes };
  guardarPorUid(LLAVE_REFUERZOS, uid, siguientes);
  emitir();
  return nuevo;
}

/** Actualiza el estado de un refuerzo existente (pendiente, en curso o superado). */
export function actualizarEstadoRefuerzo(
  refuerzoId: string,
  estado: EstadoRefuerzo,
): Refuerzo | null {
  return actualizarRefuerzo(refuerzoId, { estado });
}

/** Actualiza los campos de un refuerzo existente sin borrar su historial. */
export function actualizarRefuerzo(
  refuerzoId: string,
  cambios: CambiosRefuerzo,
): Refuerzo | null {
  sincronizarUid(false);
  const uid = snapshot.uid;
  if (!uid) return null;
  const indice = snapshot.refuerzos.findIndex((r) => r.id === refuerzoId);
  if (indice < 0) return null;

  const actual = snapshot.refuerzos[indice];
  const actualizado: Refuerzo = {
    ...actual,
    materia: cambios.materia !== undefined ? cambios.materia.trim() || actual.materia : actual.materia,
    periodo:
      cambios.periodo !== undefined
        ? Math.min(4, Math.max(1, Math.round(cambios.periodo)))
        : actual.periodo,
    que_reforzar:
      cambios.que_reforzar !== undefined
        ? cambios.que_reforzar.trim().slice(0, MAX_QUE_REFORZAR) || actual.que_reforzar
        : actual.que_reforzar,
    actividad_apoyo:
      cambios.actividad_apoyo !== undefined
        ? cambios.actividad_apoyo.trim().slice(0, MAX_ACTIVIDAD_APOYO) || actual.actividad_apoyo
        : actual.actividad_apoyo,
    fecha_compromiso:
      cambios.fecha_compromiso !== undefined
        ? cambios.fecha_compromiso.trim() || actual.fecha_compromiso
        : actual.fecha_compromiso,
    estado: cambios.estado && esEstadoRefuerzo(cambios.estado) ? cambios.estado : actual.estado,
    actualizado_en: new Date().toISOString(),
  };

  const siguientes = snapshot.refuerzos.slice();
  siguientes[indice] = actualizado;
  snapshot = { ...snapshot, refuerzos: siguientes };
  guardarPorUid(LLAVE_REFUERZOS, uid, siguientes);
  emitir();
  return actualizado;
}

/** Hook reactivo con los refuerzos de un niño. */
export function useRefuerzosNino(estudianteId: string): Refuerzo[] {
  const estado = useSnapshotApoyo();
  return estado.refuerzos
    .filter((r) => r.estudiante_id === estudianteId)
    .sort((a, b) => b.actualizado_en.localeCompare(a.actualizado_en));
}

/** Hook reactivo con los refuerzos abiertos (pendiente o en curso) de un grupo. */
export function useRefuerzosAbiertosGrupo(grupoId: string, estudianteIds?: string[]): Refuerzo[] {
  const estado = useSnapshotApoyo();
  const permitidos = estudianteIds ? new Set(estudianteIds) : null;
  return estado.refuerzos.filter(
    (r) =>
      r.grupo_id === grupoId &&
      r.estado !== 'superado' &&
      (!permitidos || permitidos.has(r.estudiante_id)),
  );
}

// ---------------------------------------------------------------- Lectura y escritura: Ajustes razonables (PIAR)

/** Devuelve los ajustes razonables (PIAR) guardados para un niño en este aparato. */
export function leerPiarNino(estudianteId: string): AjustePiar[] {
  sincronizarUid(false);
  return snapshot.piar
    .filter((p) => p.estudiante_id === estudianteId)
    .sort((a, b) => b.actualizado_en.localeCompare(a.actualizado_en));
}

/** Guarda un ajuste razonable (solo barrera y apoyo, hasta 140 caracteres por campo). */
export function guardarAjustePiar(entrada: EntradaPiar): AjustePiar {
  sincronizarUid(false);
  const uid = snapshot.uid;
  if (!uid) {
    throw new Error('Inicie sesión con su cuenta docente antes de guardar un ajuste razonable.');
  }
  const barrera = entrada.barrera.trim().slice(0, MAX_TEXTO_PIAR);
  const apoyo = entrada.apoyo.trim().slice(0, MAX_TEXTO_PIAR);
  if (!barrera) throw new Error('Escriba en una frase la barrera para el aprendizaje.');
  if (!apoyo) throw new Error('Escriba en una frase el apoyo aplicado en el aula.');

  const ahora = new Date().toISOString();
  const nuevo: AjustePiar = {
    id: nuevoId(),
    estudiante_id: entrada.estudiante_id,
    barrera,
    apoyo,
    creado_en: ahora,
    actualizado_en: ahora,
  };

  const siguientes = [nuevo, ...snapshot.piar];
  snapshot = { ...snapshot, piar: siguientes };
  guardarPorUid(LLAVE_PIAR, uid, siguientes);
  emitir();
  return nuevo;
}

/** Actualiza la barrera o el apoyo de un ajuste razonable ya registrado. */
export function actualizarAjustePiar(
  ajusteId: string,
  cambios: Pick<AjustePiar, 'barrera' | 'apoyo'>,
): AjustePiar | null {
  sincronizarUid(false);
  const uid = snapshot.uid;
  if (!uid) return null;
  const barrera = cambios.barrera.trim().slice(0, MAX_TEXTO_PIAR);
  const apoyo = cambios.apoyo.trim().slice(0, MAX_TEXTO_PIAR);
  if (!barrera) throw new Error('Escriba en una frase la barrera para el aprendizaje.');
  if (!apoyo) throw new Error('Escriba en una frase el apoyo aplicado en el aula.');

  const indice = snapshot.piar.findIndex((p) => p.id === ajusteId);
  if (indice < 0) return null;

  const actualizado: AjustePiar = {
    ...snapshot.piar[indice],
    barrera,
    apoyo,
    actualizado_en: new Date().toISOString(),
  };

  const siguientes = snapshot.piar.slice();
  siguientes[indice] = actualizado;
  snapshot = { ...snapshot, piar: siguientes };
  guardarPorUid(LLAVE_PIAR, uid, siguientes);
  emitir();
  return actualizado;
}

/** Hook reactivo con los ajustes razonables (PIAR) de un niño. */
export function usePiarNino(estudianteId: string): AjustePiar[] {
  const estado = useSnapshotApoyo();
  return estado.piar
    .filter((p) => p.estudiante_id === estudianteId)
    .sort((a, b) => b.actualizado_en.localeCompare(a.actualizado_en));
}
