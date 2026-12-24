// Niveles de desempeño del Decreto 1290 de 2009 y las notas de 1,0 a 5,0 que les pone cada colegio.
// El decreto (artículo 5) solo fija los cuatro niveles; los números son del SIEE de cada colegio, así que
// los rangos por defecto son una sugerencia para empezar. Los textos que ve el docente también están aquí
// (TEXTOS_ESCALA), porque el Ministerio prepara un decreto nuevo de evaluación y habrá que ajustarlos.
// Los rangos por defecto viven separados de los componentes y se derivan de tres mínimos
// (Básico, Alto y Superior) para garantizar que nunca existan huecos ni traslapes.
// La configuración institucional por colegio vive en `escalas_colegio` (migración 025),
// con respaldo local, cola sin señal y degradación amable si la tabla no responde.
import { useSyncExternalStore } from 'react';
import { alCerrarSesion, ErrorCuenta, escribir, leer, miId, type Rol } from './cuenta';

export const NOTA_MINIMA = 1.0;
export const NOTA_MAXIMA = 5.0;
export const PASO_ESCALA = 0.1;

export type NivelDesempeno = 'superior' | 'alto' | 'basico' | 'bajo';

export interface Desempeno {
  nivel: NivelDesempeno;
  etiqueta: 'Superior' | 'Alto' | 'Básico' | 'Bajo';
}

export interface EscalaDesempeno {
  minBasico: number;
  minAlto: number;
  minSuperior: number;
}

export interface RangoDesempeno extends Desempeno {
  min: number;
  max: number;
}

export const ESCALA_SUGERIDA: Readonly<EscalaDesempeno> = {
  minBasico: 3.0,
  minAlto: 4.0,
  minSuperior: 4.6,
};

const COMPARTIDOS = 'Los cuatro niveles son los mismos en todo el país, pero cada colegio decide en su SIEE a qué notas equivalen.';
export const TEXTOS_ESCALA = {
  titulo: 'Niveles de desempeño',
  propia: 'Escala del colegio',
  volver: 'Volver a los rangos sugeridos',
  editar: `${COMPARTIDOS} Al ajustar aquí los mínimos, el cambio queda guardado para todos los docentes del colegio y no altera lo que se copia para Web Colegios.`,
  sinNube: `${COMPARTIDOS} Por ahora se usan los que hay en este aparato, y los del colegio los ajusta coordinación.`,
  sugerida: `${COMPARTIDOS} Estos números son una sugerencia mientras coordinación pone los de su colegio.`,
  delColegio: 'Estos son los rangos que su colegio definió en el SIEE, y si algo cambió los ajusta coordinación.',
} as const;

const ETIQUETAS: Record<NivelDesempeno, Desempeno['etiqueta']> = {
  superior: 'Superior',
  alto: 'Alto',
  basico: 'Básico',
  bajo: 'Bajo',
};

function redondearDecima(valor: number): number {
  return Math.round(valor * 10) / 10;
}

function acotar(valor: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, valor));
}

/**
 * Normaliza una escala para que siempre cumpla 1,0 < minBasico < minAlto < minSuperior <= 5,0
 * en pasos de 0,1, evitando huecos o traslapes entre niveles.
 */
export function normalizarEscala(escala: EscalaDesempeno): EscalaDesempeno {
  const minBasico = redondearDecima(
    acotar(escala.minBasico, NOTA_MINIMA + PASO_ESCALA, NOTA_MAXIMA - PASO_ESCALA * 2),
  );
  const minAlto = redondearDecima(
    acotar(escala.minAlto, minBasico + PASO_ESCALA, NOTA_MAXIMA - PASO_ESCALA),
  );
  const minSuperior = redondearDecima(
    acotar(escala.minSuperior, minAlto + PASO_ESCALA, NOTA_MAXIMA),
  );
  return { minBasico, minAlto, minSuperior };
}

/** Devuelve los límites válidos (min y max) para ajustar uno de los tres umbrales sin romper el orden. */
export function limitesUmbral(
  escala: EscalaDesempeno,
  campo: keyof EscalaDesempeno,
): { min: number; max: number } {
  const e = normalizarEscala(escala);
  if (campo === 'minBasico') {
    return {
      min: redondearDecima(NOTA_MINIMA + PASO_ESCALA),
      max: redondearDecima(e.minAlto - PASO_ESCALA),
    };
  }
  if (campo === 'minAlto') {
    return {
      min: redondearDecima(e.minBasico + PASO_ESCALA),
      max: redondearDecima(e.minSuperior - PASO_ESCALA),
    };
  }
  return {
    min: redondearDecima(e.minAlto + PASO_ESCALA),
    max: NOTA_MAXIMA,
  };
}

/** Ajusta uno de los mínimos manteniendo los cuatro rangos continuos, sin huecos ni traslapes. */
export function ajustarUmbralEscala(
  escala: EscalaDesempeno,
  campo: keyof EscalaDesempeno,
  valor: number,
): EscalaDesempeno {
  const actual = normalizarEscala(escala);
  if (!Number.isFinite(valor)) return actual;
  const { min, max } = limitesUmbral(actual, campo);
  return {
    ...actual,
    [campo]: redondearDecima(acotar(valor, min, max)),
  };
}

/** Genera la lista de décimas válidas dentro de un intervalo inclusivo [min, max]. */
export function opcionesDecimas(min: number, max: number): number[] {
  const inicio = Math.round(min * 10);
  const fin = Math.round(max * 10);
  const resultado: number[] = [];
  for (let i = inicio; i <= fin; i++) {
    resultado.push(i / 10);
  }
  return resultado;
}

/** Devuelve los cuatro rangos continuos derivados de la escala (Superior, Alto, Básico y Bajo). */
export function rangosDeEscala(escala: EscalaDesempeno = ESCALA_SUGERIDA): RangoDesempeno[] {
  const e = normalizarEscala(escala);
  return [
    {
      nivel: 'superior',
      etiqueta: ETIQUETAS.superior,
      min: e.minSuperior,
      max: NOTA_MAXIMA,
    },
    {
      nivel: 'alto',
      etiqueta: ETIQUETAS.alto,
      min: e.minAlto,
      max: redondearDecima(e.minSuperior - PASO_ESCALA),
    },
    {
      nivel: 'basico',
      etiqueta: ETIQUETAS.basico,
      min: e.minBasico,
      max: redondearDecima(e.minAlto - PASO_ESCALA),
    },
    {
      nivel: 'bajo',
      etiqueta: ETIQUETAS.bajo,
      min: NOTA_MINIMA,
      max: redondearDecima(e.minBasico - PASO_ESCALA),
    },
  ];
}

/** Indica si la escala sigue siendo la sugerida, porque el colegio todavía no puso la suya. */
export function esEscalaSugerida(escala: EscalaDesempeno): boolean {
  const e = normalizarEscala(escala);
  return (
    e.minBasico === ESCALA_SUGERIDA.minBasico &&
    e.minAlto === ESCALA_SUGERIDA.minAlto &&
    e.minSuperior === ESCALA_SUGERIDA.minSuperior
  );
}

/** Convierte una nota numérica o en texto (con coma o punto decimal) a décimas dentro de [1,0; 5,0]. */
function leerNotaValida(nota: number | string | null | undefined): number | null {
  if (nota === null || nota === undefined) return null;
  if (typeof nota === 'string') {
    const limpio = nota.trim().replace(',', '.');
    if (!limpio) return null;
    const n = Number(limpio);
    if (!Number.isFinite(n) || n < NOTA_MINIMA || n > NOTA_MAXIMA) return null;
    return redondearDecima(n);
  }
  if (!Number.isFinite(nota) || nota < NOTA_MINIMA || nota > NOTA_MAXIMA) return null;
  return redondearDecima(nota);
}

/**
 * Función pura que devuelve el desempeño de la escala nacional para una nota dada
 * (número o texto con punto o coma decimal), o null si está vacía o fuera de rango.
 */
export function desempenoDe(
  nota: number | string | null | undefined,
  escala: EscalaDesempeno = ESCALA_SUGERIDA,
): Desempeno | null {
  const valor = leerNotaValida(nota);
  if (valor === null) return null;
  const e = normalizarEscala(escala);
  if (valor >= e.minSuperior) return { nivel: 'superior', etiqueta: ETIQUETAS.superior };
  if (valor >= e.minAlto) return { nivel: 'alto', etiqueta: ETIQUETAS.alto };
  if (valor >= e.minBasico) return { nivel: 'basico', etiqueta: ETIQUETAS.basico };
  return { nivel: 'bajo', etiqueta: ETIQUETAS.bajo };
}

// ---------------------------------------------------------------- Persistencia en Supabase (`escalas_colegio`)

interface FilaEscalaColegio {
  colegio_id: string;
  min_basico: number | string;
  min_alto: number | string;
  min_superior: number | string;
  actualizado_en: string;
}

interface EntradaCacheEscala {
  escala: EscalaDesempeno;
  actualizado_en: string | null;
}

interface PendienteEscala {
  colegioId: string;
  escala: EscalaDesempeno;
  actualizado_en: string;
}

export interface ResultadoEscalaColegio {
  escala: EscalaDesempeno;
  activoEnNube: boolean;
  personalizada: boolean;
  pendiente: boolean;
  sinRed: boolean;
  actualizadoEn: string | null;
}

export interface ResultadoGuardarEscala {
  escala: EscalaDesempeno;
  enNube: boolean;
  degradado: boolean;
  pendiente: boolean;
}

export interface EstadoColaEscala {
  porSubir: number;
  degradado: boolean;
}

const LLAVE_CACHE_ESCALA = 'pc_cache_escala_v1';
const LLAVE_COLA_ESCALA = 'pc_cola_escala_v1';
const REINTENTO_MS = 15_000;

/** Según las políticas de `escalas_colegio`, solo coordinación del colegio o el dueño pueden editar los rangos. */
export function puedeEditarEscala(rol?: Rol | null): boolean {
  return rol === 'coordinador' || rol === 'dueno';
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

function escalaDesdeFila(fila: FilaEscalaColegio): EscalaDesempeno {
  return normalizarEscala({
    minBasico: Number(fila.min_basico),
    minAlto: Number(fila.min_alto),
    minSuperior: Number(fila.min_superior),
  });
}

function leerCacheEscala(uid: string | undefined): Record<string, EntradaCacheEscala> {
  if (!uid || typeof localStorage === 'undefined') return {};
  try {
    const crudo = JSON.parse(localStorage.getItem(LLAVE_CACHE_ESCALA) ?? '{}') as {
      uid?: string;
      datos?: Record<string, EntradaCacheEscala>;
    };
    return crudo.uid === uid && crudo.datos ? crudo.datos : {};
  } catch {
    return {};
  }
}

function guardarCacheEscala(uid: string | undefined, colegioId: string, entrada: EntradaCacheEscala) {
  if (!uid || typeof localStorage === 'undefined') return;
  try {
    const actual = leerCacheEscala(uid);
    localStorage.setItem(
      LLAVE_CACHE_ESCALA,
      JSON.stringify({ uid, datos: { ...actual, [colegioId]: entrada } }),
    );
  } catch {
    // Sin almacenamiento no detiene la planilla.
  }
}

function leerColaPorUid(uid: string | undefined): PendienteEscala[] {
  if (!uid || typeof localStorage === 'undefined') return [];
  try {
    const todo = JSON.parse(localStorage.getItem(LLAVE_COLA_ESCALA) ?? '{}') as Record<string, unknown>;
    const lista = todo[uid];
    return Array.isArray(lista) ? (lista as PendienteEscala[]) : [];
  } catch {
    return [];
  }
}

function guardarColaPorUid(uid: string | undefined, lista: PendienteEscala[]) {
  if (!uid || typeof localStorage === 'undefined') return;
  try {
    const todo = JSON.parse(localStorage.getItem(LLAVE_COLA_ESCALA) ?? '{}') as Record<string, PendienteEscala[]>;
    if (lista.length > 0) todo[uid] = lista;
    else delete todo[uid];
    if (Object.keys(todo).length > 0) localStorage.setItem(LLAVE_COLA_ESCALA, JSON.stringify(todo));
    else localStorage.removeItem(LLAVE_COLA_ESCALA);
  } catch {
    // Sin almacenamiento: queda en memoria durante esta visita.
  }
}

let uidActual: string | undefined;
let colaEscala: PendienteEscala[] = [];
let degradadoEscala = false;
let subiendoEscala = false;
let relojEscala: number | undefined;
let vigilandoEscala = false;
let snapshotCola: EstadoColaEscala = { porSubir: 0, degradado: false };
const oyentesEscala = new Set<() => void>();

function emitirEscala() {
  snapshotCola = { porSubir: colaEscala.length, degradado: degradadoEscala };
  oyentesEscala.forEach((fn) => fn());
}

function sincronizarUidEscala(notificar = false) {
  const uid = miId();
  if (uid === uidActual) return;
  uidActual = uid;
  degradadoEscala = false;
  colaEscala = leerColaPorUid(uid);
  if (notificar) emitirEscala();
  else snapshotCola = { porSubir: colaEscala.length, degradado: degradadoEscala };
}

function programarReintentoEscala() {
  if (typeof window === 'undefined') return;
  window.clearTimeout(relojEscala);
  if (degradadoEscala || colaEscala.length === 0) return;
  relojEscala = window.setTimeout(() => void subirEscalaPendiente(), REINTENTO_MS);
}

export function useColaEscala(): EstadoColaEscala {
  sincronizarUidEscala(false);
  return useSyncExternalStore(
    (fn) => {
      oyentesEscala.add(fn);
      return () => oyentesEscala.delete(fn);
    },
    () => snapshotCola,
    () => ({ porSubir: 0, degradado: false }),
  );
}

/** Sube los cambios de escala pendientes en cola para la cuenta actual. */
export async function subirEscalaPendiente(): Promise<void> {
  sincronizarUidEscala(false);
  if (subiendoEscala || !uidActual || degradadoEscala || !enLineaAhora()) return;
  subiendoEscala = true;
  const uid = uidActual;
  try {
    while (colaEscala.length > 0 && uid === miId() && !degradadoEscala) {
      const item = colaEscala[0];
      try {
        const filas = await escribir<FilaEscalaColegio>(
          'escalas_colegio',
          'POST',
          'on_conflict=colegio_id&select=colegio_id,min_basico,min_alto,min_superior,actualizado_en',
          {
            colegio_id: item.colegioId,
            min_basico: item.escala.minBasico,
            min_alto: item.escala.minAlto,
            min_superior: item.escala.minSuperior,
            actualizado_por: uid,
            actualizado_en: item.actualizado_en,
          },
          true,
        );
        if (uid !== miId()) break;
        const guardada = filas[0] ? escalaDesdeFila(filas[0]) : item.escala;
        guardarCacheEscala(uid, item.colegioId, {
          escala: guardada,
          actualizado_en: filas[0]?.actualizado_en ?? item.actualizado_en,
        });
        colaEscala = colaEscala.slice(1);
        guardarColaPorUid(uid, colaEscala);
        emitirEscala();
      } catch (e) {
        if (tablaNoDisponible(e)) {
          degradadoEscala = true;
          emitirEscala();
          break;
        }
        if (esFallaRed(e)) {
          break;
        }
        // Sin permiso o error permanente: se retira para no reintentar en bucle.
        colaEscala = colaEscala.slice(1);
        guardarColaPorUid(uid, colaEscala);
        emitirEscala();
      }
    }
  } finally {
    subiendoEscala = false;
    programarReintentoEscala();
  }
}

export function iniciarColaEscala() {
  if (!vigilandoEscala && typeof window !== 'undefined') {
    vigilandoEscala = true;
    window.addEventListener('online', () => {
      degradadoEscala = false;
      emitirEscala();
      void subirEscalaPendiente();
    });
  }
  uidActual = undefined;
  degradadoEscala = false;
  sincronizarUidEscala(true);
  programarReintentoEscala();
  void subirEscalaPendiente();
}

alCerrarSesion(() => {
  if (typeof window !== 'undefined') window.clearTimeout(relojEscala);
  uidActual = undefined;
  colaEscala = [];
  degradadoEscala = false;
  emitirEscala();
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(LLAVE_CACHE_ESCALA);
    }
  } catch {
    // Nada que borrar.
  }
});

/** Carga la escala vigente de un colegio (o la sugerida si no tiene cortes propios). */
export async function cargarEscalaColegio(
  colegioId: string | null | undefined,
): Promise<ResultadoEscalaColegio> {
  sincronizarUidEscala(false);
  if (!colegioId) {
    return {
      escala: { ...ESCALA_SUGERIDA },
      activoEnNube: !degradadoEscala,
      personalizada: false,
      pendiente: false,
      sinRed: !enLineaAhora(),
      actualizadoEn: null,
    };
  }

  const uid = miId();
  const cache = leerCacheEscala(uid)[colegioId];
  const pendiente = colaEscala.find((p) => p.colegioId === colegioId);

  try {
    const filas = await leer<FilaEscalaColegio>(
      'escalas_colegio',
      `select=colegio_id,min_basico,min_alto,min_superior,actualizado_en&colegio_id=eq.${encodeURIComponent(colegioId)}`,
    );
    degradadoEscala = false;
    const fila = filas[0];
    if (pendiente && (!fila || pendiente.actualizado_en > fila.actualizado_en)) {
      return {
        escala: pendiente.escala,
        activoEnNube: true,
        personalizada: !esEscalaSugerida(pendiente.escala),
        pendiente: true,
        sinRed: !enLineaAhora(),
        actualizadoEn: pendiente.actualizado_en,
      };
    }
    if (fila) {
      const escala = escalaDesdeFila(fila);
      guardarCacheEscala(uid, colegioId, { escala, actualizado_en: fila.actualizado_en });
      return {
        escala,
        activoEnNube: true,
        personalizada: !esEscalaSugerida(escala),
        pendiente: false,
        sinRed: false,
        actualizadoEn: fila.actualizado_en,
      };
    }
    guardarCacheEscala(uid, colegioId, {
      escala: { ...ESCALA_SUGERIDA },
      actualizado_en: null,
    });
    return {
      escala: { ...ESCALA_SUGERIDA },
      activoEnNube: true,
      personalizada: false,
      pendiente: false,
      sinRed: false,
      actualizadoEn: null,
    };
  } catch (e) {
    const base = pendiente?.escala ?? cache?.escala ?? { ...ESCALA_SUGERIDA };
    if (tablaNoDisponible(e)) {
      degradadoEscala = true;
      emitirEscala();
      return {
        escala: base,
        activoEnNube: false,
        personalizada: !esEscalaSugerida(base),
        pendiente: false,
        sinRed: false,
        actualizadoEn: cache?.actualizado_en ?? null,
      };
    }
    if (esFallaRed(e)) {
      return {
        escala: base,
        activoEnNube: true,
        personalizada: !esEscalaSugerida(base),
        pendiente: Boolean(pendiente),
        sinRed: true,
        actualizadoEn: pendiente?.actualizado_en ?? cache?.actualizado_en ?? null,
      };
    }
    // Ante cualquier otro error inesperado, degrada sin romper la planilla de notas.
    return {
      escala: base,
      activoEnNube: false,
      personalizada: !esEscalaSugerida(base),
      pendiente: false,
      sinRed: false,
      actualizadoEn: cache?.actualizado_en ?? null,
    };
  }
}

/** Guarda los tres umbrales de la escala institucional (solo coordinación del colegio o dueño). */
export async function guardarEscalaColegio(
  colegioId: string,
  escala: EscalaDesempeno,
): Promise<ResultadoGuardarEscala> {
  sincronizarUidEscala(false);
  const uid = miId();
  const norm = normalizarEscala(escala);
  const ahora = new Date().toISOString();

  guardarCacheEscala(uid, colegioId, { escala: norm, actualizado_en: ahora });

  if (degradadoEscala) {
    return { escala: norm, enNube: false, degradado: true, pendiente: false };
  }

  const encolar = (): ResultadoGuardarEscala => {
    const resto = colaEscala.filter((p) => p.colegioId !== colegioId);
    colaEscala = [...resto, { colegioId, escala: norm, actualizado_en: ahora }];
    guardarColaPorUid(uid, colaEscala);
    emitirEscala();
    programarReintentoEscala();
    return { escala: norm, enNube: false, degradado: false, pendiente: true };
  };

  if (!enLineaAhora()) {
    return encolar();
  }

  try {
    const filas = await escribir<FilaEscalaColegio>(
      'escalas_colegio',
      'POST',
      'on_conflict=colegio_id&select=colegio_id,min_basico,min_alto,min_superior,actualizado_en',
      {
        colegio_id: colegioId,
        min_basico: norm.minBasico,
        min_alto: norm.minAlto,
        min_superior: norm.minSuperior,
        actualizado_por: uid ?? null,
        actualizado_en: ahora,
      },
      true,
    );
    const guardada = filas[0] ? escalaDesdeFila(filas[0]) : norm;
    guardarCacheEscala(uid, colegioId, {
      escala: guardada,
      actualizado_en: filas[0]?.actualizado_en ?? ahora,
    });
    const filtrada = colaEscala.filter((p) => p.colegioId !== colegioId);
    if (filtrada.length !== colaEscala.length) {
      colaEscala = filtrada;
      guardarColaPorUid(uid, colaEscala);
      emitirEscala();
    }
    return { escala: guardada, enNube: true, degradado: false, pendiente: false };
  } catch (e) {
    if (tablaNoDisponible(e)) {
      degradadoEscala = true;
      emitirEscala();
      return { escala: norm, enNube: false, degradado: true, pendiente: false };
    }
    if (esFallaRed(e)) {
      return encolar();
    }
    throw e;
  }
}
