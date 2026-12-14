// Refuerzo y recuperación por niño y ajustes razonables (PIAR) conectados a la migración 025
// (`refuerzos_recuperacion` y `ajustes_piar`). Mantiene respaldo local por cuenta (`miId()`),
// cola sin conexión que sube sola al volver la señal, migración única de registros previos sin
// duplicar ni pisar datos más nuevos de la nube y degradación amable a local si una tabla falla.
import { useSyncExternalStore } from 'react';
import { alCerrarSesion, ErrorCuenta, escribir, leer, miId } from './cuenta';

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

export type ModoNubeApoyo = 'nube' | 'sin-red' | 'local';

export interface EstadoSyncApoyo {
  modoRefuerzos: ModoNubeApoyo;
  modoPiar: ModoNubeApoyo;
  refuerzosPorSubir: number;
  piarPorSubir: number;
  totalPorSubir: number;
  cargando: boolean;
}

// ---------------------------------------------------------------- Constantes y helpers

const LLAVE_REFUERZOS_LEGADO = 'pc_refuerzos_v1';
const LLAVE_PIAR_LEGADO = 'pc_piar_v1';
const LLAVE_CACHE_REFUERZOS = 'pc_cache_refuerzos_v1';
const LLAVE_CACHE_PIAR = 'pc_cache_piar_v1';
const LLAVE_COLA_REFUERZOS = 'pc_cola_refuerzos_v1';
const LLAVE_COLA_PIAR = 'pc_cola_piar_v1';

const SELECT_REFUERZO =
  'id,estudiante_id,grupo_id,materia,periodo,que_reforzar,actividad_apoyo,fecha_compromiso,estado,creado_en,actualizado_en';
const SELECT_PIAR = 'id,estudiante_id,barrera,apoyo,creado_en,actualizado_en';

const REINTENTO_MS = 15_000;
const ES_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type PendienteRefuerzo =
  | { tipo: 'crear'; dato: Refuerzo }
  | { tipo: 'editar'; id: string; cambios: Refuerzo };

type PendientePiar =
  | { tipo: 'crear'; dato: AjustePiar }
  | { tipo: 'editar'; id: string; cambios: AjustePiar };

interface SnapshotApoyo {
  uid: string | undefined;
  refuerzos: Refuerzo[];
  piar: AjustePiar[];
}

const tablaNoDisponible = (e: unknown): boolean =>
  e instanceof ErrorCuenta &&
  (e.falla === 'sin-config' ||
    e.status === 404 ||
    e.status >= 500 ||
    e.codigo === 'PGRST205' ||
    e.codigo === 'PGRST202' ||
    e.codigo === '42P01' ||
    e.codigo === '42883');

const esFallaRed = (e: unknown): boolean =>
  (e instanceof ErrorCuenta && e.falla === 'red') ||
  (typeof navigator !== 'undefined' && !navigator.onLine);

const enLineaAhora = (): boolean => (typeof navigator === 'undefined' ? true : navigator.onLine);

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

function leerCacheUid<T>(llave: string, uid: string | undefined): T[] {
  if (!uid || typeof localStorage === 'undefined') return [];
  try {
    const crudo = JSON.parse(localStorage.getItem(llave) ?? '{}') as { uid?: string; datos?: unknown };
    return crudo.uid === uid && Array.isArray(crudo.datos) ? (crudo.datos as T[]) : [];
  } catch {
    return [];
  }
}

function guardarCacheUid<T>(llave: string, uid: string | undefined, datos: T[]) {
  if (!uid || typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(llave, JSON.stringify({ uid, datos }));
  } catch {
    // Sin almacenamiento no detiene el trabajo en clase.
  }
}

function sanearRefuerzos(crudos: Refuerzo[]): Refuerzo[] {
  return crudos
    .filter(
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
    )
    .map((r) => ({
      ...r,
      materia: r.materia.slice(0, 80),
      que_reforzar: r.que_reforzar.slice(0, MAX_QUE_REFORZAR),
      actividad_apoyo: r.actividad_apoyo.slice(0, MAX_ACTIVIDAD_APOYO),
    }));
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

function combinarRefuerzos(base: Refuerzo[], legado: Refuerzo[], cola: PendienteRefuerzo[]): Refuerzo[] {
  const mapa = new Map<string, Refuerzo>();
  for (const r of legado) mapa.set(r.id, r);
  for (const r of base) {
    const prev = mapa.get(r.id);
    if (!prev || r.actualizado_en >= prev.actualizado_en) {
      mapa.set(r.id, r);
    }
  }
  for (const p of cola) {
    const dato = p.tipo === 'crear' ? p.dato : p.cambios;
    mapa.set(dato.id, dato);
  }
  return [...mapa.values()];
}

function combinarPiar(base: AjustePiar[], legado: AjustePiar[], cola: PendientePiar[]): AjustePiar[] {
  const mapa = new Map<string, AjustePiar>();
  for (const p of legado) mapa.set(p.id, p);
  for (const p of base) {
    const prev = mapa.get(p.id);
    if (!prev || p.actualizado_en >= prev.actualizado_en) {
      mapa.set(p.id, p);
    }
  }
  for (const item of cola) {
    const dato = item.tipo === 'crear' ? item.dato : item.cambios;
    mapa.set(dato.id, dato);
  }
  return [...mapa.values()];
}

function firmaRefuerzo(r: Refuerzo): string {
  return [
    r.estudiante_id,
    r.grupo_id,
    r.materia.trim().toLowerCase(),
    r.periodo,
    r.que_reforzar.trim().toLowerCase(),
    r.fecha_compromiso.trim(),
  ].join('|');
}

function firmaPiar(p: AjustePiar): string {
  return [
    p.estudiante_id,
    p.barrera.trim().toLowerCase(),
    p.apoyo.trim().toLowerCase(),
  ].join('|');
}

// ---------------------------------------------------------------- Estado observable

let snapshot: SnapshotApoyo = {
  uid: undefined,
  refuerzos: [],
  piar: [],
};
let baseRefuerzos: Refuerzo[] = [];
let basePiar: AjustePiar[] = [];
let colaRefuerzos: PendienteRefuerzo[] = [];
let colaPiar: PendientePiar[] = [];
let degradadoRefuerzos = false;
let degradadoPiar = false;
let cargandoNube = false;
let cargadoParaUid: string | undefined;
let cargaEnVuelo: Promise<void> | null = null;
let subiendo = false;
let reloj: number | undefined;
let vigilando = false;

let estadoSyncSnapshot: EstadoSyncApoyo = {
  modoRefuerzos: 'nube',
  modoPiar: 'nube',
  refuerzosPorSubir: 0,
  piarPorSubir: 0,
  totalPorSubir: 0,
  cargando: false,
};

const oyentes = new Set<() => void>();

function calcularModo(degradado: boolean): ModoNubeApoyo {
  if (degradado) return 'local';
  if (!enLineaAhora()) return 'sin-red';
  return 'nube';
}

function actualizarSnapshotSync() {
  estadoSyncSnapshot = {
    modoRefuerzos: calcularModo(degradadoRefuerzos),
    modoPiar: calcularModo(degradadoPiar),
    refuerzosPorSubir: colaRefuerzos.length,
    piarPorSubir: colaPiar.length,
    totalPorSubir: colaRefuerzos.length + colaPiar.length,
    cargando: cargandoNube,
  };
}

function emitir() {
  actualizarSnapshotSync();
  oyentes.forEach((fn) => fn());
}

function cargarDesdeLocal(uid: string | undefined) {
  if (!uid) {
    baseRefuerzos = [];
    basePiar = [];
    colaRefuerzos = [];
    colaPiar = [];
    snapshot = { uid: undefined, refuerzos: [], piar: [] };
    return;
  }
  const cacheRef = sanearRefuerzos(leerCacheUid<Refuerzo>(LLAVE_CACHE_REFUERZOS, uid));
  const legadoRef = sanearRefuerzos(leerPorUid<Refuerzo>(LLAVE_REFUERZOS_LEGADO, uid));
  const cachePiar = sanearPiar(leerCacheUid<AjustePiar>(LLAVE_CACHE_PIAR, uid));
  const legadoPiar = sanearPiar(leerPorUid<AjustePiar>(LLAVE_PIAR_LEGADO, uid));
  colaRefuerzos = leerPorUid<PendienteRefuerzo>(LLAVE_COLA_REFUERZOS, uid);
  colaPiar = leerPorUid<PendientePiar>(LLAVE_COLA_PIAR, uid);
  baseRefuerzos = cacheRef;
  basePiar = cachePiar;
  snapshot = {
    uid,
    refuerzos: combinarRefuerzos(baseRefuerzos, legadoRef, colaRefuerzos),
    piar: combinarPiar(basePiar, legadoPiar, colaPiar),
  };
}

function sincronizarUid(notificar = false) {
  const uid = miId();
  if (uid === snapshot.uid) return;
  cargadoParaUid = undefined;
  degradadoRefuerzos = false;
  degradadoPiar = false;
  cargarDesdeLocal(uid);
  if (notificar) emitir();
  else actualizarSnapshotSync();
}

function programarReintento() {
  if (typeof window === 'undefined') return;
  window.clearTimeout(reloj);
  const hayRefPend = !degradadoRefuerzos && colaRefuerzos.length > 0;
  const hayPiarPend = !degradadoPiar && colaPiar.length > 0;
  if (!hayRefPend && !hayPiarPend) return;
  reloj = window.setTimeout(() => void subirApoyo(), REINTENTO_MS);
}

function asegurarListeners() {
  if (vigilando || typeof window === 'undefined') return;
  vigilando = true;
  window.addEventListener('online', () => {
    degradadoRefuerzos = false;
    degradadoPiar = false;
    emitir();
    void subirApoyo().then(() => cargarApoyoEnNube(true));
  });
  window.addEventListener('offline', () => {
    emitir();
  });
  window.addEventListener('storage', (ev) => {
    if (
      ev.key === LLAVE_CACHE_REFUERZOS ||
      ev.key === LLAVE_CACHE_PIAR ||
      ev.key === LLAVE_COLA_REFUERZOS ||
      ev.key === LLAVE_COLA_PIAR ||
      ev.key === LLAVE_REFUERZOS_LEGADO ||
      ev.key === LLAVE_PIAR_LEGADO ||
      ev.key === null
    ) {
      cargarDesdeLocal(miId());
      emitir();
    }
  });
}

alCerrarSesion(() => {
  if (typeof window !== 'undefined') window.clearTimeout(reloj);
  cargadoParaUid = undefined;
  cargaEnVuelo = null;
  degradadoRefuerzos = false;
  degradadoPiar = false;
  cargandoNube = false;
  baseRefuerzos = [];
  basePiar = [];
  colaRefuerzos = [];
  colaPiar = [];
  snapshot = { uid: undefined, refuerzos: [], piar: [] };
  // Limpia las cachés de lectura (especialmente PIAR) para que nunca queden visibles a otra cuenta.
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(LLAVE_CACHE_REFUERZOS);
      localStorage.removeItem(LLAVE_CACHE_PIAR);
    }
  } catch {
    // Nada que borrar.
  }
  emitir();
});

// ---------------------------------------------------------------- Sincronización con Supabase (migración 025)

async function subirUnRefuerzo(uid: string, item: PendienteRefuerzo): Promise<Refuerzo> {
  if (item.tipo === 'crear' || !ES_UUID.test(item.id)) {
    const r = item.tipo === 'crear' ? item.dato : item.cambios;
    const cuerpo: Record<string, unknown> = {
      estudiante_id: r.estudiante_id,
      grupo_id: r.grupo_id,
      docente_id: uid,
      materia: r.materia.slice(0, 80),
      periodo: r.periodo,
      que_reforzar: r.que_reforzar.slice(0, MAX_QUE_REFORZAR),
      actividad_apoyo: r.actividad_apoyo.slice(0, MAX_ACTIVIDAD_APOYO),
      fecha_compromiso: r.fecha_compromiso,
      estado: r.estado,
      creado_en: r.creado_en,
      actualizado_en: r.actualizado_en,
    };
    const conUuid = ES_UUID.test(r.id);
    if (conUuid) cuerpo.id = r.id;
    const filas = await escribir<Refuerzo>(
      'refuerzos_recuperacion',
      'POST',
      `${conUuid ? 'on_conflict=id&' : ''}select=${SELECT_REFUERZO}`,
      cuerpo,
      conUuid,
    );
    return filas[0] ?? r;
  }
  const c = item.cambios;
  const filas = await escribir<Refuerzo>(
    'refuerzos_recuperacion',
    'PATCH',
    `id=eq.${encodeURIComponent(item.id)}&select=${SELECT_REFUERZO}`,
    {
      materia: c.materia.slice(0, 80),
      periodo: c.periodo,
      que_reforzar: c.que_reforzar.slice(0, MAX_QUE_REFORZAR),
      actividad_apoyo: c.actividad_apoyo.slice(0, MAX_ACTIVIDAD_APOYO),
      fecha_compromiso: c.fecha_compromiso,
      estado: c.estado,
      actualizado_en: c.actualizado_en,
    },
  );
  return filas[0] ?? c;
}

async function subirUnPiar(uid: string, item: PendientePiar): Promise<AjustePiar> {
  if (item.tipo === 'crear' || !ES_UUID.test(item.id)) {
    const p = item.tipo === 'crear' ? item.dato : item.cambios;
    const cuerpo: Record<string, unknown> = {
      estudiante_id: p.estudiante_id,
      docente_id: uid,
      barrera: p.barrera.slice(0, MAX_TEXTO_PIAR),
      apoyo: p.apoyo.slice(0, MAX_TEXTO_PIAR),
      activo: true,
      creado_en: p.creado_en,
      actualizado_en: p.actualizado_en,
    };
    const conUuid = ES_UUID.test(p.id);
    if (conUuid) cuerpo.id = p.id;
    const filas = await escribir<AjustePiar>(
      'ajustes_piar',
      'POST',
      `${conUuid ? 'on_conflict=id&' : ''}select=${SELECT_PIAR}`,
      cuerpo,
      conUuid,
    );
    return filas[0] ?? p;
  }
  const c = item.cambios;
  const filas = await escribir<AjustePiar>(
    'ajustes_piar',
    'PATCH',
    `id=eq.${encodeURIComponent(item.id)}&select=${SELECT_PIAR}`,
    {
      barrera: c.barrera.slice(0, MAX_TEXTO_PIAR),
      apoyo: c.apoyo.slice(0, MAX_TEXTO_PIAR),
      actualizado_en: c.actualizado_en,
    },
  );
  return filas[0] ?? c;
}

async function migrarRefuerzosLocales(uid: string, nube: Refuerzo[]): Promise<Refuerzo[]> {
  const locales = sanearRefuerzos(leerPorUid<Refuerzo>(LLAVE_REFUERZOS_LEGADO, uid));
  if (locales.length === 0) return nube;

  const resultado = nube.slice();
  const porId = new Map(resultado.map((r) => [r.id, r]));
  const porFirma = new Map(resultado.map((r) => [firmaRefuerzo(r), r]));
  const restantes: Refuerzo[] = [];

  for (let i = 0; i < locales.length; i++) {
    if (uid !== miId()) return resultado;
    const local = locales[i];
    const existente = porId.get(local.id) ?? porFirma.get(firmaRefuerzo(local));
    try {
      if (existente) {
        if (local.actualizado_en > existente.actualizado_en) {
          const actualizado = await subirUnRefuerzo(uid, {
            tipo: 'editar',
            id: existente.id,
            cambios: { ...local, id: existente.id },
          });
          const idx = resultado.findIndex((x) => x.id === existente.id);
          if (idx >= 0) resultado[idx] = actualizado;
          porId.set(actualizado.id, actualizado);
        }
        // Si la nube ya tiene el dato igual o más nuevo, se confirma sin pisarlo.
      } else {
        const creado = await subirUnRefuerzo(uid, { tipo: 'crear', dato: local });
        resultado.unshift(creado);
        porId.set(creado.id, creado);
        porFirma.set(firmaRefuerzo(creado), creado);
      }
    } catch (e) {
      if (tablaNoDisponible(e)) {
        degradadoRefuerzos = true;
        restantes.push(...locales.slice(i));
        break;
      }
      if (esFallaRed(e)) {
        restantes.push(...locales.slice(i));
        break;
      }
      // Si el registro local ya no pertenece a un estudiante o grupo válido del docente, no bloquea el resto.
    }
  }

  guardarPorUid(LLAVE_REFUERZOS_LEGADO, uid, restantes);
  return resultado;
}

async function migrarPiarLocales(uid: string, nube: AjustePiar[]): Promise<AjustePiar[]> {
  const locales = sanearPiar(leerPorUid<AjustePiar>(LLAVE_PIAR_LEGADO, uid));
  if (locales.length === 0) return nube;

  const resultado = nube.slice();
  const porId = new Map(resultado.map((p) => [p.id, p]));
  const porFirma = new Map(resultado.map((p) => [firmaPiar(p), p]));
  const restantes: AjustePiar[] = [];

  for (let i = 0; i < locales.length; i++) {
    if (uid !== miId()) return resultado;
    const local = locales[i];
    const existente = porId.get(local.id) ?? porFirma.get(firmaPiar(local));
    try {
      if (existente) {
        if (local.actualizado_en > existente.actualizado_en) {
          const actualizado = await subirUnPiar(uid, {
            tipo: 'editar',
            id: existente.id,
            cambios: { ...local, id: existente.id },
          });
          const idx = resultado.findIndex((x) => x.id === existente.id);
          if (idx >= 0) resultado[idx] = actualizado;
          porId.set(actualizado.id, actualizado);
        }
      } else {
        const creado = await subirUnPiar(uid, { tipo: 'crear', dato: local });
        resultado.unshift(creado);
        porId.set(creado.id, creado);
        porFirma.set(firmaPiar(creado), creado);
      }
    } catch (e) {
      if (tablaNoDisponible(e)) {
        degradadoPiar = true;
        restantes.push(...locales.slice(i));
        break;
      }
      if (esFallaRed(e)) {
        restantes.push(...locales.slice(i));
        break;
      }
      // Registro local inválido o sin permiso (por ejemplo, estudiante de otra cuenta): se omite sin romper.
    }
  }

  guardarPorUid(LLAVE_PIAR_LEGADO, uid, restantes);
  return resultado;
}

/** Sube los refuerzos y ajustes PIAR pendientes en cola para la cuenta actual. */
export async function subirApoyo(): Promise<void> {
  sincronizarUid(false);
  const uid = snapshot.uid;
  if (subiendo || !uid || !enLineaAhora()) return;
  subiendo = true;
  try {
    // 1. Cola de refuerzos
    while (colaRefuerzos.length > 0 && uid === miId() && !degradadoRefuerzos) {
      const item = colaRefuerzos[0];
      try {
        const guardado = await subirUnRefuerzo(uid, item);
        if (uid !== miId()) break;
        const idViejo = item.tipo === 'crear' ? item.dato.id : item.id;
        colaRefuerzos = colaRefuerzos.slice(1);
        guardarPorUid(LLAVE_COLA_REFUERZOS, uid, colaRefuerzos);
        baseRefuerzos = [
          guardado,
          ...baseRefuerzos.filter((r) => r.id !== guardado.id && r.id !== idViejo),
        ];
        guardarCacheUid(LLAVE_CACHE_REFUERZOS, uid, baseRefuerzos);
        const legadoRef = sanearRefuerzos(leerPorUid<Refuerzo>(LLAVE_REFUERZOS_LEGADO, uid));
        snapshot = {
          ...snapshot,
          refuerzos: combinarRefuerzos(baseRefuerzos, legadoRef, colaRefuerzos),
        };
        emitir();
      } catch (e) {
        if (tablaNoDisponible(e)) {
          degradadoRefuerzos = true;
          emitir();
          break;
        }
        if (esFallaRed(e)) {
          emitir();
          break;
        }
        // Error permanente de validación o permisos: se retira para no bloquear el resto de la cola.
        colaRefuerzos = colaRefuerzos.slice(1);
        guardarPorUid(LLAVE_COLA_REFUERZOS, uid, colaRefuerzos);
        emitir();
      }
    }

    // 2. Cola de PIAR
    while (colaPiar.length > 0 && uid === miId() && !degradadoPiar) {
      const item = colaPiar[0];
      try {
        const guardado = await subirUnPiar(uid, item);
        if (uid !== miId()) break;
        const idViejo = item.tipo === 'crear' ? item.dato.id : item.id;
        colaPiar = colaPiar.slice(1);
        guardarPorUid(LLAVE_COLA_PIAR, uid, colaPiar);
        basePiar = [
          guardado,
          ...basePiar.filter((p) => p.id !== guardado.id && p.id !== idViejo),
        ];
        guardarCacheUid(LLAVE_CACHE_PIAR, uid, basePiar);
        const legadoPiar = sanearPiar(leerPorUid<AjustePiar>(LLAVE_PIAR_LEGADO, uid));
        snapshot = {
          ...snapshot,
          piar: combinarPiar(basePiar, legadoPiar, colaPiar),
        };
        emitir();
      } catch (e) {
        if (tablaNoDisponible(e)) {
          degradadoPiar = true;
          emitir();
          break;
        }
        if (esFallaRed(e)) {
          emitir();
          break;
        }
        colaPiar = colaPiar.slice(1);
        guardarPorUid(LLAVE_COLA_PIAR, uid, colaPiar);
        emitir();
      }
    }
  } finally {
    subiendo = false;
    programarReintento();
  }
}

/** Carga refuerzos y ajustes PIAR de la cuenta actual desde Supabase y migra copias locales una sola vez. */
export async function cargarApoyoEnNube(forzar = false): Promise<void> {
  sincronizarUid(false);
  const uid = snapshot.uid;
  if (!uid) return;
  if (!forzar && cargadoParaUid === uid) return;
  if (cargaEnVuelo) return cargaEnVuelo;
  if (!enLineaAhora()) {
    emitir();
    return;
  }

  cargandoNube = true;
  emitir();

  cargaEnVuelo = (async () => {
    try {
      await subirApoyo();
      if (uid !== miId()) return;

      // 1. Refuerzos
      if (!degradadoRefuerzos) {
        try {
          const filas = await leer<Refuerzo>(
            'refuerzos_recuperacion',
            `select=${SELECT_REFUERZO}&docente_id=eq.${encodeURIComponent(uid)}&order=actualizado_en.desc`,
          );
          if (uid !== miId()) return;
          const saneadas = sanearRefuerzos(filas);
          const migradas = await migrarRefuerzosLocales(uid, saneadas);
          if (uid !== miId()) return;
          baseRefuerzos = migradas;
          guardarCacheUid(LLAVE_CACHE_REFUERZOS, uid, baseRefuerzos);
          degradadoRefuerzos = false;
        } catch (e) {
          if (tablaNoDisponible(e)) {
            degradadoRefuerzos = true;
          }
          // Si falla la red o no hay permiso (p. ej. rol no docente), conserva la copia local sin romper.
        }
      }

      // 2. Ajustes PIAR (estrictamente privados del docente)
      if (!degradadoPiar) {
        try {
          const filas = await leer<AjustePiar>(
            'ajustes_piar',
            `select=${SELECT_PIAR}&docente_id=eq.${encodeURIComponent(uid)}&activo=eq.true&order=actualizado_en.desc`,
          );
          if (uid !== miId()) return;
          const saneadas = sanearPiar(filas);
          const migradas = await migrarPiarLocales(uid, saneadas);
          if (uid !== miId()) return;
          basePiar = migradas;
          guardarCacheUid(LLAVE_CACHE_PIAR, uid, basePiar);
          degradadoPiar = false;
        } catch (e) {
          if (tablaNoDisponible(e)) {
            degradadoPiar = true;
          }
        }
      }

      if (uid !== miId()) return;
      const legadoRef = sanearRefuerzos(leerPorUid<Refuerzo>(LLAVE_REFUERZOS_LEGADO, uid));
      const legadoPiar = sanearPiar(leerPorUid<AjustePiar>(LLAVE_PIAR_LEGADO, uid));
      snapshot = {
        uid,
        refuerzos: combinarRefuerzos(baseRefuerzos, legadoRef, colaRefuerzos),
        piar: combinarPiar(basePiar, legadoPiar, colaPiar),
      };
      cargadoParaUid = uid;
    } finally {
      cargandoNube = false;
      cargaEnVuelo = null;
      emitir();
      programarReintento();
    }
  })();

  return cargaEnVuelo;
}

/** Activa los escuchas de red y sincroniza refuerzos y PIAR de la cuenta actual. */
export function iniciarColaApoyo() {
  asegurarListeners();
  sincronizarUid(true);
  programarReintento();
  void cargarApoyoEnNube(true);
}

function useSnapshotApoyo(): SnapshotApoyo {
  sincronizarUid(false);
  return useSyncExternalStore(
    (fn) => {
      asegurarListeners();
      sincronizarUid(false);
      oyentes.add(fn);
      if (snapshot.uid && cargadoParaUid !== snapshot.uid && !cargaEnVuelo && enLineaAhora()) {
        void cargarApoyoEnNube(false);
      }
      return () => oyentes.delete(fn);
    },
    () => snapshot,
    () => ({ uid: undefined, refuerzos: [], piar: [] }),
  );
}

/** Estado reactivo de sincronización de refuerzos y PIAR con la nube. */
export function useEstadoApoyo(): EstadoSyncApoyo {
  sincronizarUid(false);
  return useSyncExternalStore(
    (fn) => {
      asegurarListeners();
      sincronizarUid(false);
      oyentes.add(fn);
      return () => oyentes.delete(fn);
    },
    () => estadoSyncSnapshot,
    () => ({
      modoRefuerzos: 'nube',
      modoPiar: 'nube',
      refuerzosPorSubir: 0,
      piarPorSubir: 0,
      totalPorSubir: 0,
      cargando: false,
    }),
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

function encolarRefuerzo(uid: string, pendiente: PendienteRefuerzo) {
  const idObj = pendiente.tipo === 'crear' ? pendiente.dato.id : pendiente.id;
  const idx = colaRefuerzos.findIndex((p) => (p.tipo === 'crear' ? p.dato.id : p.id) === idObj);
  if (idx >= 0) {
    const prev = colaRefuerzos[idx];
    const actualizado: PendienteRefuerzo =
      prev.tipo === 'crear' && pendiente.tipo === 'editar'
        ? { tipo: 'crear', dato: pendiente.cambios }
        : pendiente;
    colaRefuerzos = colaRefuerzos.slice();
    colaRefuerzos[idx] = actualizado;
  } else {
    colaRefuerzos = [...colaRefuerzos, pendiente];
  }
  guardarPorUid(LLAVE_COLA_REFUERZOS, uid, colaRefuerzos);
}

/** Crea un nuevo plan de refuerzo y recuperación para un niño y lo sincroniza con la nube. */
export function crearRefuerzo(entrada: NuevoRefuerzo): Refuerzo {
  sincronizarUid(false);
  const uid = snapshot.uid;
  if (!uid) {
    throw new Error('Inicie sesión con su cuenta docente antes de guardar un refuerzo.');
  }
  const materia = entrada.materia.trim().slice(0, 80);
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
  baseRefuerzos = [nuevo, ...baseRefuerzos.filter((r) => r.id !== nuevo.id)];
  guardarCacheUid(LLAVE_CACHE_REFUERZOS, uid, baseRefuerzos);

  if (degradadoRefuerzos) {
    const legado = sanearRefuerzos(leerPorUid<Refuerzo>(LLAVE_REFUERZOS_LEGADO, uid));
    guardarPorUid(LLAVE_REFUERZOS_LEGADO, uid, [nuevo, ...legado.filter((r) => r.id !== nuevo.id)]);
  } else {
    encolarRefuerzo(uid, { tipo: 'crear', dato: nuevo });
  }

  emitir();
  if (!degradadoRefuerzos && enLineaAhora()) {
    void subirApoyo();
  } else {
    programarReintento();
  }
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
    materia:
      cambios.materia !== undefined
        ? cambios.materia.trim().slice(0, 80) || actual.materia
        : actual.materia,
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
  baseRefuerzos = [actualizado, ...baseRefuerzos.filter((r) => r.id !== actualizado.id)];
  guardarCacheUid(LLAVE_CACHE_REFUERZOS, uid, baseRefuerzos);

  if (degradadoRefuerzos) {
    const legado = sanearRefuerzos(leerPorUid<Refuerzo>(LLAVE_REFUERZOS_LEGADO, uid));
    guardarPorUid(LLAVE_REFUERZOS_LEGADO, uid, [
      actualizado,
      ...legado.filter((r) => r.id !== actualizado.id),
    ]);
  } else {
    encolarRefuerzo(uid, { tipo: 'editar', id: actualizado.id, cambios: actualizado });
  }

  emitir();
  if (!degradadoRefuerzos && enLineaAhora()) {
    void subirApoyo();
  } else {
    programarReintento();
  }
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

/** Devuelve los ajustes razonables (PIAR) privados del docente para un niño. */
export function leerPiarNino(estudianteId: string): AjustePiar[] {
  sincronizarUid(false);
  return snapshot.piar
    .filter((p) => p.estudiante_id === estudianteId)
    .sort((a, b) => b.actualizado_en.localeCompare(a.actualizado_en));
}

function encolarPiar(uid: string, pendiente: PendientePiar) {
  const idObj = pendiente.tipo === 'crear' ? pendiente.dato.id : pendiente.id;
  const idx = colaPiar.findIndex((p) => (p.tipo === 'crear' ? p.dato.id : p.id) === idObj);
  if (idx >= 0) {
    const prev = colaPiar[idx];
    const actualizado: PendientePiar =
      prev.tipo === 'crear' && pendiente.tipo === 'editar'
        ? { tipo: 'crear', dato: pendiente.cambios }
        : pendiente;
    colaPiar = colaPiar.slice();
    colaPiar[idx] = actualizado;
  } else {
    colaPiar = [...colaPiar, pendiente];
  }
  guardarPorUid(LLAVE_COLA_PIAR, uid, colaPiar);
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
  basePiar = [nuevo, ...basePiar.filter((p) => p.id !== nuevo.id)];
  guardarCacheUid(LLAVE_CACHE_PIAR, uid, basePiar);

  if (degradadoPiar) {
    const legado = sanearPiar(leerPorUid<AjustePiar>(LLAVE_PIAR_LEGADO, uid));
    guardarPorUid(LLAVE_PIAR_LEGADO, uid, [nuevo, ...legado.filter((p) => p.id !== nuevo.id)]);
  } else {
    encolarPiar(uid, { tipo: 'crear', dato: nuevo });
  }

  emitir();
  if (!degradadoPiar && enLineaAhora()) {
    void subirApoyo();
  } else {
    programarReintento();
  }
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
  basePiar = [actualizado, ...basePiar.filter((p) => p.id !== actualizado.id)];
  guardarCacheUid(LLAVE_CACHE_PIAR, uid, basePiar);

  if (degradadoPiar) {
    const legado = sanearPiar(leerPorUid<AjustePiar>(LLAVE_PIAR_LEGADO, uid));
    guardarPorUid(LLAVE_PIAR_LEGADO, uid, [
      actualizado,
      ...legado.filter((p) => p.id !== actualizado.id),
    ]);
  } else {
    encolarPiar(uid, { tipo: 'editar', id: actualizado.id, cambios: actualizado });
  }

  emitir();
  if (!degradadoPiar && enLineaAhora()) {
    void subirApoyo();
  } else {
    programarReintento();
  }
  return actualizado;
}

/** Hook reactivo con los ajustes razonables (PIAR) de un niño. */
export function usePiarNino(estudianteId: string): AjustePiar[] {
  const estado = useSnapshotApoyo();
  return estado.piar
    .filter((p) => p.estudiante_id === estudianteId)
    .sort((a, b) => b.actualizado_en.localeCompare(a.actualizado_en));
}
