// Avisos que solo salen si hacen falta (ficha docs/fichas/phva-organico.md). Aquí viven los
// candados contra la fatiga; cada pantalla decide sus reglas y muestra como máximo uno.
import { hoyCo } from './docente';
import { sumarDias } from './calendario/datos';

export type ReglaAviso = 'ficha-repetida' | 'pocos-dibujos' | 'copia-apoyo' | 'kit-repaso' | 'sin-juegos' | 'nivelacion';

export interface Aviso {
  regla: ReglaAviso;
  texto: string;
  boton: string;
  aplicar: () => void;
}

const LLAVE = 'pc_avisos_v1';
const DESCANSO_DIAS = 7;

interface Memoria {
  /** Veces seguidas que se ignoró. */
  ignorado?: number;
  /** Descansa hasta esta fecha (sin incluirla). */
  hasta?: string;
  nunca?: boolean;
}

function leer(): Partial<Record<ReglaAviso, Memoria>> {
  try {
    const m = JSON.parse(localStorage.getItem(LLAVE) ?? '{}') as unknown;
    return m && typeof m === 'object' ? (m as Partial<Record<ReglaAviso, Memoria>>) : {};
  } catch {
    return {};
  }
}

function poner(regla: ReglaAviso, m: Memoria) {
  try {
    localStorage.setItem(LLAVE, JSON.stringify({ ...leer(), [regla]: m }));
  } catch {
    // Sin almacenamiento el descanso dura lo que dure la pantalla.
  }
}

export function avisoActivo(regla: ReglaAviso): boolean {
  const m = leer()[regla];
  return !m?.nunca && !(m?.hasta && hoyCo() < m.hasta);
}

export const avisoAplicado = (regla: ReglaAviso) => poner(regla, {});

/** A la segunda vez seguida que se ignora, la regla descansa una semana. */
export function avisoIgnorado(regla: ReglaAviso) {
  const veces = (leer()[regla]?.ignorado ?? 0) + 1;
  poner(regla, veces >= 2 ? { hasta: sumarDias(hoyCo(), DESCANSO_DIAS) } : { ignorado: veces });
}

export const avisoNunca = (regla: ReglaAviso) => poner(regla, { nunca: true });
