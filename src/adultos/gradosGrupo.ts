// Configuración de aulas multigrado (Escuela Nueva) conectada a `grupo_grados_adicionales`
// (migración 025). El grado principal vive en `grupos.grado` y los grados adicionales se leen
// y sincronizan con la nube con respaldo local, cola sin señal, migración única de registros
// locales previos sin duplicar ni pisar datos de la nube y degradación amable si la tabla falla.
import { useSyncExternalStore } from 'react';
import { esIdCartilla } from '../cartillas';
import { alCerrarSesion, ErrorCuenta, escribir, leer, miId } from './cuenta';
import type { GrupoDoc } from './docente';

export const GRADOS_MULTIGRADO = ['Preescolar', '1°', '2°', '3°', '4°', '5°'] as const;
export type GradoMultigrado = (typeof GRADOS_MULTIGRADO)[number];

export type ModoNubeGrados = 'nube' | 'sin-red' | 'local';

export interface EstadoSyncGrados {
  modo: ModoNubeGrados;
  porSubir: number;
  cargando: boolean;
}

const LLAVE_MULTIGRADO_LEGADO = 'cuaderno.multigrado.v1';
const LLAVE_CACHE_MULTIGRADO = 'pc_cache_multigrado_v1';
const LLAVE_COLA_MULTIGRADO = 'pc_cola_multigrado_v1';
const REINTENTO_MS = 15_000;

type MapaMultigrado = Record<string, GradoMultigrado[]>;

interface FilaGradoAdicional {
  grupo_id: string;
  grado: string;
}

interface PendienteGrado {
  grupoId: string;
  grado: GradoMultigrado;
  accion: 'agregar' | 'quitar';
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

export function normalizarGrado(grado: string | null | undefined): GradoMultigrado | null {
  if (!grado) return null;
  const limpio = grado
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (
    limpio === 'preescolar' ||
    limpio === 'transicion' ||
    limpio === '0' ||
    limpio === '0°' ||
    limpio === '0.°'
  ) {
    return 'Preescolar';
  }
  const digito = /^([1-5])(?:\.?°)?$/.exec(limpio)?.[1];
  if (digito) return `${digito}°` as GradoMultigrado;
  return null;
}

export function gradoANumero(grado: string): number | null {
  const norm = normalizarGrado(grado);
  if (!norm) return null;
  if (norm === 'Preescolar') return 0;
  return Number(norm.slice(0, 1));
}

/** Etiqueta completa del grado para encabezados y secciones ("Transición", "Grado 3.°"). */
export function etiquetaGrado(grado: string): string {
  const norm = normalizarGrado(grado);
  if (!norm) return grado;
  return norm === 'Preescolar' ? 'Transición' : `Grado ${norm.slice(0, 1)}.°`;
}

/** Etiqueta compacta del grado para chips y resúmenes ("Transición", "3.°"). */
export function etiquetaGradoCorta(grado: string): string {
  const norm = normalizarGrado(grado);
  if (!norm) return grado;
  return norm === 'Preescolar' ? 'Transición' : `${norm.slice(0, 1)}.°`;
}

/**
 * Obtiene el identificador de la cartilla de la misma materia para otro grado
 * (por ejemplo, de "ingles-3" y grado "4°" devuelve "ingles-4").
 */
export function cartillaParaGrado(cartillaBase: string, grado: string): string {
  const num = gradoANumero(grado);
  if (num === null) return cartillaBase;
  const prefijo = cartillaBase.replace(/-\d+$/, '');
  const candidata = `${prefijo}-${num}`;
  return esIdCartilla(candidata) ? candidata : cartillaBase;
}

function ordenarGrados(lista: Iterable<GradoMultigrado>): GradoMultigrado[] {
  const unicos = new Set(lista);
  return GRADOS_MULTIGRADO.filter((g) => unicos.has(g));
}

function sanearMapa(crudo: unknown): MapaMultigrado {
  if (!crudo || typeof crudo !== 'object') return {};
  const limpio: MapaMultigrado = {};
  for (const [grupoId, lista] of Object.entries(crudo as Record<string, unknown>)) {
    if (!Array.isArray(lista)) continue;
    const validos = lista
      .map((x) => (typeof x === 'string' ? normalizarGrado(x) : null))
      .filter((x): x is GradoMultigrado => x !== null);
    const ordenados = ordenarGrados(validos);
    if (ordenados.length > 0) limpio[grupoId] = ordenados;
  }
  return limpio;
}

function leerLegado(): MapaMultigrado {
  if (typeof localStorage === 'undefined') return {};
  try {
    const crudo = localStorage.getItem(LLAVE_MULTIGRADO_LEGADO);
    if (!crudo) return {};
    return sanearMapa(JSON.parse(crudo));
  } catch {
    return {};
  }
}

function guardarLegado(mapa: MapaMultigrado) {
  if (typeof localStorage === 'undefined') return;
  try {
    if (Object.keys(mapa).length === 0) {
      localStorage.removeItem(LLAVE_MULTIGRADO_LEGADO);
    } else {
      localStorage.setItem(LLAVE_MULTIGRADO_LEGADO, JSON.stringify(mapa));
    }
  } catch {
    // Sin almacenamiento local no detiene la clase.
  }
}

function leerCacheMapa(uid: string | undefined): MapaMultigrado {
  if (!uid || typeof localStorage === 'undefined') return {};
  try {
    const crudo = JSON.parse(localStorage.getItem(LLAVE_CACHE_MULTIGRADO) ?? '{}') as {
      uid?: string;
      datos?: unknown;
    };
    return crudo.uid === uid ? sanearMapa(crudo.datos) : {};
  } catch {
    return {};
  }
}

function guardarCacheMapa(uid: string | undefined, mapa: MapaMultigrado) {
  if (!uid || typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(LLAVE_CACHE_MULTIGRADO, JSON.stringify({ uid, datos: mapa }));
  } catch {
    // Sin almacenamiento local, la configuración sigue activa durante esta visita.
  }
}

function leerCola(uid: string | undefined): PendienteGrado[] {
  if (!uid || typeof localStorage === 'undefined') return [];
  try {
    const todo = JSON.parse(localStorage.getItem(LLAVE_COLA_MULTIGRADO) ?? '{}') as Record<string, unknown>;
    const lista = todo[uid];
    return Array.isArray(lista) ? (lista as PendienteGrado[]) : [];
  } catch {
    return [];
  }
}

function guardarCola(uid: string | undefined, lista: PendienteGrado[]) {
  if (!uid || typeof localStorage === 'undefined') return;
  try {
    const todo = JSON.parse(localStorage.getItem(LLAVE_COLA_MULTIGRADO) ?? '{}') as Record<
      string,
      PendienteGrado[]
    >;
    if (lista.length > 0) todo[uid] = lista;
    else delete todo[uid];
    if (Object.keys(todo).length > 0) localStorage.setItem(LLAVE_COLA_MULTIGRADO, JSON.stringify(todo));
    else localStorage.removeItem(LLAVE_COLA_MULTIGRADO);
  } catch {
    // Sin almacenamiento: queda en memoria durante esta visita.
  }
}

function combinarMapas(
  base: MapaMultigrado,
  legado: MapaMultigrado,
  cola: PendienteGrado[],
): MapaMultigrado {
  const resultado: MapaMultigrado = {};
  for (const [grupoId, lista] of Object.entries(legado)) {
    resultado[grupoId] = lista.slice();
  }
  for (const [grupoId, lista] of Object.entries(base)) {
    resultado[grupoId] = lista.slice();
  }
  for (const op of cola) {
    const actual = new Set<GradoMultigrado>(resultado[op.grupoId] ?? []);
    if (op.accion === 'agregar') actual.add(op.grado);
    else actual.delete(op.grado);
    const ordenados = ordenarGrados(actual);
    if (ordenados.length > 0) resultado[op.grupoId] = ordenados;
    else delete resultado[op.grupoId];
  }
  return resultado;
}

// ---------------------------------------------------------------- Estado observable

let uidActual: string | undefined;
let baseMapa: MapaMultigrado = {};
let colaGrados: PendienteGrado[] = [];
let snapshot: MapaMultigrado = {};
let degradadoGrados = false;
let cargandoGrados = false;
let cargadoParaUid: string | undefined;
let cargaEnVuelo: Promise<void> | null = null;
let subiendoGrados = false;
let relojGrados: number | undefined;
let vigilando = false;

let estadoSync: EstadoSyncGrados = {
  modo: 'nube',
  porSubir: 0,
  cargando: false,
};

const oyentes = new Set<() => void>();

function actualizarEstadoSync() {
  estadoSync = {
    modo: degradadoGrados ? 'local' : !enLineaAhora() ? 'sin-red' : 'nube',
    porSubir: colaGrados.length,
    cargando: cargandoGrados,
  };
}

function emitir() {
  actualizarEstadoSync();
  oyentes.forEach((fn) => fn());
}

function cargarDesdeLocal(uid: string | undefined) {
  if (!uid) {
    baseMapa = {};
    colaGrados = [];
    snapshot = {};
    return;
  }
  baseMapa = leerCacheMapa(uid);
  colaGrados = leerCola(uid);
  snapshot = combinarMapas(baseMapa, leerLegado(), colaGrados);
}

function sincronizarUid(notificar = false) {
  const uid = miId();
  if (uid === uidActual) return;
  uidActual = uid;
  cargadoParaUid = undefined;
  degradadoGrados = false;
  cargarDesdeLocal(uid);
  if (notificar) emitir();
  else actualizarEstadoSync();
}

function programarReintento() {
  if (typeof window === 'undefined') return;
  window.clearTimeout(relojGrados);
  if (degradadoGrados || colaGrados.length === 0) return;
  relojGrados = window.setTimeout(() => void subirGradosPendientes(), REINTENTO_MS);
}

function asegurarListeners() {
  if (vigilando || typeof window === 'undefined') return;
  vigilando = true;
  window.addEventListener('online', () => {
    degradadoGrados = false;
    emitir();
    void subirGradosPendientes().then(() => cargarGradosAdicionalesNube(true));
  });
  window.addEventListener('offline', () => {
    emitir();
  });
  window.addEventListener('storage', (ev) => {
    if (
      ev.key === LLAVE_CACHE_MULTIGRADO ||
      ev.key === LLAVE_COLA_MULTIGRADO ||
      ev.key === LLAVE_MULTIGRADO_LEGADO ||
      ev.key === null
    ) {
      cargarDesdeLocal(miId());
      emitir();
    }
  });
}

alCerrarSesion(() => {
  if (typeof window !== 'undefined') window.clearTimeout(relojGrados);
  uidActual = undefined;
  cargadoParaUid = undefined;
  cargaEnVuelo = null;
  degradadoGrados = false;
  cargandoGrados = false;
  baseMapa = {};
  colaGrados = [];
  snapshot = {};
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(LLAVE_CACHE_MULTIGRADO);
    }
  } catch {
    // Nada que borrar.
  }
  emitir();
});

// ---------------------------------------------------------------- Sincronización con Supabase

async function aplicarOperacionNube(op: PendienteGrado): Promise<void> {
  if (op.accion === 'agregar') {
    await escribir<FilaGradoAdicional>(
      'grupo_grados_adicionales',
      'POST',
      'on_conflict=grupo_id,grado&select=grupo_id,grado',
      { grupo_id: op.grupoId, grado: op.grado },
      true,
    );
  } else {
    await escribir<FilaGradoAdicional>(
      'grupo_grados_adicionales',
      'DELETE',
      `grupo_id=eq.${encodeURIComponent(op.grupoId)}&grado=eq.${encodeURIComponent(op.grado)}&select=grupo_id,grado`,
    );
  }
}

async function migrarLegadoNube(uid: string, mapaNube: MapaMultigrado): Promise<MapaMultigrado> {
  const legado = leerLegado();
  const entradas = Object.entries(legado);
  if (entradas.length === 0) return mapaNube;

  const resultado: MapaMultigrado = {};
  for (const [g, l] of Object.entries(mapaNube)) resultado[g] = l.slice();
  const restantes: MapaMultigrado = {};
  let interrumpido = false;

  for (let i = 0; i < entradas.length; i++) {
    const [grupoId, lista] = entradas[i];
    if (interrumpido || uid !== miId()) {
      restantes[grupoId] = lista;
      continue;
    }
    // Si la nube ya tiene grados para este grupo, se respeta lo de la nube sin pisarlo.
    if (resultado[grupoId] && resultado[grupoId].length > 0) {
      continue;
    }
    const subidos: GradoMultigrado[] = [];
    const pendientesGrupo: GradoMultigrado[] = [];
    for (let j = 0; j < lista.length; j++) {
      const grado = lista[j];
      try {
        await aplicarOperacionNube({ grupoId, grado, accion: 'agregar' });
        subidos.push(grado);
      } catch (e) {
        if (tablaNoDisponible(e)) {
          degradadoGrados = true;
          interrumpido = true;
          pendientesGrupo.push(...lista.slice(j));
          break;
        }
        if (esFallaRed(e)) {
          interrumpido = true;
          pendientesGrupo.push(...lista.slice(j));
          break;
        }
        // Si el grupo pertenece a otra cuenta o coincide con el grado principal, se omite sin bloquear.
      }
    }
    if (subidos.length > 0) {
      resultado[grupoId] = ordenarGrados([...(resultado[grupoId] ?? []), ...subidos]);
    }
    if (pendientesGrupo.length > 0) {
      restantes[grupoId] = pendientesGrupo;
    }
  }

  guardarLegado(restantes);
  return resultado;
}

/** Sube los cambios de grados adicionales pendientes en cola para la cuenta actual. */
export async function subirGradosPendientes(): Promise<void> {
  sincronizarUid(false);
  const uid = uidActual;
  if (subiendoGrados || !uid || degradadoGrados || !enLineaAhora()) return;
  subiendoGrados = true;
  try {
    while (colaGrados.length > 0 && uid === miId() && !degradadoGrados) {
      const op = colaGrados[0];
      try {
        await aplicarOperacionNube(op);
        if (uid !== miId()) break;
        const actual = new Set<GradoMultigrado>(baseMapa[op.grupoId] ?? []);
        if (op.accion === 'agregar') actual.add(op.grado);
        else actual.delete(op.grado);
        const ordenados = ordenarGrados(actual);
        if (ordenados.length > 0) baseMapa[op.grupoId] = ordenados;
        else delete baseMapa[op.grupoId];
        guardarCacheMapa(uid, baseMapa);

        colaGrados = colaGrados.slice(1);
        guardarCola(uid, colaGrados);
        snapshot = combinarMapas(baseMapa, leerLegado(), colaGrados);
        emitir();
      } catch (e) {
        if (tablaNoDisponible(e)) {
          degradadoGrados = true;
          emitir();
          break;
        }
        if (esFallaRed(e)) {
          emitir();
          break;
        }
        // Si la fila ya no existía al quitarla o no hay permiso, se retira de la cola sin bloquear.
        colaGrados = colaGrados.slice(1);
        guardarCola(uid, colaGrados);
        emitir();
      }
    }
  } finally {
    subiendoGrados = false;
    programarReintento();
  }
}

/** Carga desde Supabase todos los grados adicionales visibles para el usuario y migra copias locales. */
export async function cargarGradosAdicionalesNube(forzar = false): Promise<void> {
  sincronizarUid(false);
  const uid = uidActual;
  if (!uid) return;
  if (!forzar && cargadoParaUid === uid) return;
  if (cargaEnVuelo) return cargaEnVuelo;
  if (!enLineaAhora()) {
    emitir();
    return;
  }

  cargandoGrados = true;
  emitir();

  cargaEnVuelo = (async () => {
    try {
      await subirGradosPendientes();
      if (uid !== miId()) return;

      if (!degradadoGrados) {
        try {
          const filas = await leer<FilaGradoAdicional>(
            'grupo_grados_adicionales',
            'select=grupo_id,grado',
          );
          if (uid !== miId()) return;
          const mapaNube: MapaMultigrado = {};
          for (const f of filas) {
            const norm = normalizarGrado(f.grado);
            if (!norm) continue;
            const lista = (mapaNube[f.grupo_id] ??= []);
            lista.push(norm);
          }
          for (const g of Object.keys(mapaNube)) {
            mapaNube[g] = ordenarGrados(mapaNube[g]);
          }
          const migrado = await migrarLegadoNube(uid, mapaNube);
          if (uid !== miId()) return;
          baseMapa = migrado;
          guardarCacheMapa(uid, baseMapa);
          degradadoGrados = false;
        } catch (e) {
          if (tablaNoDisponible(e)) {
            degradadoGrados = true;
          }
          // Si falla la red, mantiene caché + cola sin romper la pantalla.
        }
      }

      if (uid !== miId()) return;
      snapshot = combinarMapas(baseMapa, leerLegado(), colaGrados);
      cargadoParaUid = uid;
    } finally {
      cargandoGrados = false;
      cargaEnVuelo = null;
      emitir();
      programarReintento();
    }
  })();

  return cargaEnVuelo;
}

export function iniciarColaGrados() {
  asegurarListeners();
  sincronizarUid(true);
  programarReintento();
  void cargarGradosAdicionalesNube(true);
}

// ---------------------------------------------------------------- Hooks y funciones públicas

export function useMapaMultigrado(): MapaMultigrado {
  sincronizarUid(false);
  return useSyncExternalStore(
    (fn) => {
      asegurarListeners();
      sincronizarUid(false);
      oyentes.add(fn);
      if (uidActual && cargadoParaUid !== uidActual && !cargaEnVuelo && enLineaAhora()) {
        void cargarGradosAdicionalesNube(false);
      }
      return () => oyentes.delete(fn);
    },
    () => snapshot,
    () => ({}),
  );
}

export function useEstadoGrados(): EstadoSyncGrados {
  sincronizarUid(false);
  return useSyncExternalStore(
    (fn) => {
      asegurarListeners();
      sincronizarUid(false);
      oyentes.add(fn);
      return () => oyentes.delete(fn);
    },
    () => estadoSync,
    () => ({ modo: 'nube', porSubir: 0, cargando: false }),
  );
}

/** Grados adicionales guardados para un grupo (excluye siempre el grado principal). */
export function leerGradosAdicionales(
  grupoId: string,
  gradoBase?: string,
  mapa: MapaMultigrado = snapshot,
): GradoMultigrado[] {
  const baseNorm = normalizarGrado(gradoBase);
  const lista = mapa[grupoId] ?? [];
  return baseNorm ? lista.filter((g) => g !== baseNorm) : lista;
}

function encolarOperaciones(uid: string, ops: PendienteGrado[]) {
  let siguiente = colaGrados.slice();
  for (const op of ops) {
    siguiente = siguiente.filter((x) => !(x.grupoId === op.grupoId && x.grado === op.grado));
    siguiente.push(op);
  }
  colaGrados = siguiente;
  guardarCola(uid, colaGrados);
}

/** Guarda los grados adicionales de un grupo y los sincroniza con la nube. */
export function guardarGradosAdicionales(grupoId: string, grados: string[], gradoBase?: string): void {
  sincronizarUid(false);
  const uid = uidActual;
  const baseNorm = normalizarGrado(gradoBase);
  const anteriores = new Set<GradoMultigrado>(leerGradosAdicionales(grupoId, gradoBase));
  const limpios = ordenarGrados(
    grados
      .map((g) => normalizarGrado(g))
      .filter((g): g is GradoMultigrado => g !== null && g !== baseNorm),
  );
  const nuevos = new Set<GradoMultigrado>(limpios);

  const ops: PendienteGrado[] = [];
  for (const g of nuevos) {
    if (!anteriores.has(g)) ops.push({ grupoId, grado: g, accion: 'agregar' });
  }
  for (const g of anteriores) {
    if (!nuevos.has(g)) ops.push({ grupoId, grado: g, accion: 'quitar' });
  }

  const siguiente: MapaMultigrado = { ...snapshot };
  if (limpios.length > 0) siguiente[grupoId] = limpios;
  else delete siguiente[grupoId];
  snapshot = siguiente;

  if (limpios.length > 0) baseMapa[grupoId] = limpios;
  else delete baseMapa[grupoId];
  guardarCacheMapa(uid, baseMapa);

  if (degradadoGrados || !uid) {
    const legado = leerLegado();
    if (limpios.length > 0) legado[grupoId] = limpios;
    else delete legado[grupoId];
    guardarLegado(legado);
  } else if (ops.length > 0) {
    encolarOperaciones(uid, ops);
  }

  emitir();
  if (!degradadoGrados && uid && ops.length > 0) {
    if (enLineaAhora()) void subirGradosPendientes();
    else programarReintento();
  }
}

/** Agrega o quita un grado adicional del grupo y devuelve la lista actualizada. */
export function alternarGradoAdicional(
  grupoId: string,
  grado: GradoMultigrado,
  gradoBase: string,
): GradoMultigrado[] {
  const baseNorm = normalizarGrado(gradoBase);
  if (grado === baseNorm) return leerGradosAdicionales(grupoId, gradoBase);
  const actuales = leerGradosAdicionales(grupoId, gradoBase);
  const siguientes = actuales.includes(grado)
    ? actuales.filter((g) => g !== grado)
    : [...actuales, grado];
  guardarGradosAdicionales(grupoId, siguientes, gradoBase);
  return leerGradosAdicionales(grupoId, gradoBase);
}

/** Todos los grados del grupo (principal + adicionales), ordenados de Transición a 5.°. */
export function gradosDelGrupo(
  grupo: Pick<GrupoDoc, 'id' | 'grado'>,
  mapa: MapaMultigrado = snapshot,
): GradoMultigrado[] {
  const baseNorm = normalizarGrado(grupo.grado);
  const extras = leerGradosAdicionales(grupo.id, grupo.grado, mapa);
  return ordenarGrados(baseNorm ? [baseNorm, ...extras] : extras);
}

/** Grupo que solo tiene niños de transición: allí el avance se describe y no se ponen notas. */
export function soloTransicion(grupo: Pick<GrupoDoc, 'id' | 'grado'>, mapa: MapaMultigrado = snapshot): boolean {
  const grados = gradosDelGrupo(grupo, mapa);
  return grados.length > 0 && grados.every((g) => g === 'Preescolar');
}

export function esMultigrado(
  grupo: Pick<GrupoDoc, 'id' | 'grado'>,
  mapa: MapaMultigrado = snapshot,
): boolean {
  return gradosDelGrupo(grupo, mapa).length >= 2;
}

export function useGradosGrupo(grupo: Pick<GrupoDoc, 'id' | 'grado'> | null | undefined) {
  const mapa = useMapaMultigrado();
  if (!grupo) {
    return {
      gradoBase: null as GradoMultigrado | null,
      adicionales: [] as GradoMultigrado[],
      grados: [] as GradoMultigrado[],
      esMulti: false,
    };
  }
  const gradoBase = normalizarGrado(grupo.grado);
  const adicionales = leerGradosAdicionales(grupo.id, grupo.grado, mapa);
  const grados = gradosDelGrupo(grupo, mapa);
  return {
    gradoBase,
    adicionales,
    grados,
    esMulti: grados.length >= 2,
  };
}

/**
 * Texto del grado del grupo para tarjetas y encabezados.
 * Si el grupo es de un solo grado devuelve exactamente el formato tradicional.
 */
export function resumenGradosGrupo(
  grupo: Pick<GrupoDoc, 'id' | 'grado'>,
  mapa: MapaMultigrado = snapshot,
): string {
  const grados = gradosDelGrupo(grupo, mapa);
  if (grados.length < 2) {
    return grupo.grado === 'Preescolar' ? grupo.grado : `Grado ${grupo.grado}`;
  }
  const etiquetas = grados.map(etiquetaGradoCorta);
  const unidos =
    etiquetas.length === 2
      ? `${etiquetas[0]} y ${etiquetas[1]}`
      : `${etiquetas.slice(0, -1).join(', ')} y ${etiquetas[etiquetas.length - 1]}`;
  return `Multigrado · ${unidos}`;
}
