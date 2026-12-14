// Configuración local de aulas multigrado (Escuela Nueva).
// Como el grado principal del grupo vive en Supabase (grupos.grado) y no se puede alterar el esquema,
// los grados adicionales de cada grupo se guardan en este aparato con localStorage y se observan
// de forma reactiva en Hoy, Planear y Grupo.
import { useSyncExternalStore } from 'react';
import { esIdCartilla } from '../cartillas';
import type { GrupoDoc } from './docente';

export const GRADOS_MULTIGRADO = ['Preescolar', '1°', '2°', '3°', '4°', '5°'] as const;
export type GradoMultigrado = (typeof GRADOS_MULTIGRADO)[number];

const LLAVE_MULTIGRADO = 'cuaderno.multigrado.v1';

type MapaMultigrado = Record<string, GradoMultigrado[]>;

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

function leerAlmacen(): MapaMultigrado {
  try {
    const crudo = localStorage.getItem(LLAVE_MULTIGRADO);
    if (!crudo) return {};
    const parsed = JSON.parse(crudo) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};
    const limpio: MapaMultigrado = {};
    for (const [grupoId, lista] of Object.entries(parsed)) {
      if (!Array.isArray(lista)) continue;
      const validos = lista
        .map((x) => (typeof x === 'string' ? normalizarGrado(x) : null))
        .filter((x): x is GradoMultigrado => x !== null);
      const ordenados = ordenarGrados(validos);
      if (ordenados.length > 0) limpio[grupoId] = ordenados;
    }
    return limpio;
  } catch {
    return {};
  }
}

let snapshot: MapaMultigrado = typeof localStorage === 'undefined' ? {} : leerAlmacen();
const oyentes = new Set<() => void>();
let escuchandoStorage = false;

function emitir() {
  oyentes.forEach((fn) => fn());
}

function guardarAlmacen(siguiente: MapaMultigrado) {
  snapshot = siguiente;
  try {
    if (Object.keys(siguiente).length === 0) {
      localStorage.removeItem(LLAVE_MULTIGRADO);
    } else {
      localStorage.setItem(LLAVE_MULTIGRADO, JSON.stringify(siguiente));
    }
  } catch {
    // Sin almacenamiento local, la configuración sigue activa durante esta visita.
  }
  emitir();
}

function asegurarListenerStorage() {
  if (escuchandoStorage || typeof window === 'undefined') return;
  escuchandoStorage = true;
  window.addEventListener('storage', (ev) => {
    if (ev.key === LLAVE_MULTIGRADO || ev.key === null) {
      snapshot = leerAlmacen();
      emitir();
    }
  });
}

export function useMapaMultigrado(): MapaMultigrado {
  return useSyncExternalStore(
    (fn) => {
      asegurarListenerStorage();
      oyentes.add(fn);
      return () => oyentes.delete(fn);
    },
    () => snapshot,
    () => ({}),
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

/** Guarda los grados adicionales de un grupo en este aparato. */
export function guardarGradosAdicionales(grupoId: string, grados: string[], gradoBase?: string): void {
  const baseNorm = normalizarGrado(gradoBase);
  const limpios = ordenarGrados(
    grados
      .map((g) => normalizarGrado(g))
      .filter((g): g is GradoMultigrado => g !== null && g !== baseNorm),
  );
  const siguiente: MapaMultigrado = { ...snapshot };
  if (limpios.length > 0) {
    siguiente[grupoId] = limpios;
  } else {
    delete siguiente[grupoId];
  }
  guardarAlmacen(siguiente);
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
