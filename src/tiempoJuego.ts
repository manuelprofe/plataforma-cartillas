// Pausa de juego acordada en familia. No bloquea, no muestra cuenta regresiva y no quita nada: después de un rato
// seguido, la casa del niño y la plaza del mundo 3D proponen descansar entre un juego y otro, nunca en la mitad.
// Todo se queda en el aparato. El mundo 3D usa estas mismas llaves (allá, src/tareas/tiempoJuego.ts).
// Por qué: docs/pedagogia/norma-vigente-2026.md (Decreto 769 y Directiva 01 de 2026).
import { useEffect } from 'react';
import { INVITADO, PRUEBA } from './progreso';

const ACUERDO = 'pc_pausa_acuerdo_v1';
const JUGADO = 'pc_pausa_jugado_v1';
const MINUTO = 60_000;
const CADA_MS = 15_000;
/** Sin tocar la pantalla durante este rato, no cuenta como juego. */
const QUIETO_MS = MINUTO;
/** Con este rato sin jugar ya hubo descanso: la cuenta empieza de nuevo. */
const DESCANSO_MS = 15 * MINUTO;
/** Si el niño decide seguir, se vuelve a proponer después de este rato. */
const OTRO_RATO_MS = 10 * MINUTO;

/** Minutos de juego seguido que puede escoger la familia; 0 = no proponer pausas. */
export const OPCIONES_PAUSA = [20, 30, 45, 0] as const;
const DE_ENTRADA = 30;

interface Jugado {
  dia: string;
  /** Lo jugado hoy y lo jugado seguido, en milisegundos. */
  hoy: number;
  seguido: number;
  ultimo: number;
  /** No proponer antes de llegar a este rato seguido. */
  desde: number;
}

function leer<T>(llave: string): Record<string, T> {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(llave) ?? '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, T>) : {};
  } catch {
    return {};
  }
}

function escribir(llave: string, perfil: string, valor: unknown) {
  try {
    localStorage.setItem(llave, JSON.stringify({ ...leer(llave), [perfil]: valor }));
  } catch {
    /* sin almacenamiento local no hay cuenta, y el juego sigue igual */
  }
}

const deHoy = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
/** Sin tarjeta no se cuenta: en el salón varios niños usan el mismo aparato. */
const seCuenta = (perfil: string) => perfil !== INVITADO && perfil !== PRUEBA;

function jugado(perfil: string, ahora = Date.now()): Jugado {
  const g = leer<Jugado>(JUGADO)[perfil];
  const vacio: Jugado = { dia: deHoy(), hoy: 0, seguido: 0, ultimo: ahora, desde: 0 };
  if (!g || typeof g.seguido !== 'number') return vacio;
  const hoy = g.dia === vacio.dia ? g.hoy : 0;
  return ahora - g.ultimo > DESCANSO_MS ? { ...vacio, hoy } : { ...g, dia: vacio.dia, hoy };
}

export function pausaAcordada(perfil: string): number {
  const m = leer<number>(ACUERDO)[perfil];
  return (OPCIONES_PAUSA as readonly number[]).includes(m) ? m : DE_ENTRADA;
}

export const acordarPausa = (perfil: string, minutos: number) => escribir(ACUERDO, perfil, minutos);

export const minutosJugadosHoy = (perfil: string) => Math.round(jugado(perfil).hoy / MINUTO);

export function tocaPausa(perfil: string): boolean {
  const acuerdo = pausaAcordada(perfil) * MINUTO;
  const j = jugado(perfil);
  return seCuenta(perfil) && acuerdo > 0 && j.seguido >= Math.max(acuerdo, j.desde);
}

/** Cerró el aviso y sigue: se vuelve a proponer después de otro rato. */
export function seguirOtroRato(perfil: string) {
  const j = jugado(perfil);
  escribir(JUGADO, perfil, { ...j, ultimo: Date.now(), desde: j.seguido + OTRO_RATO_MS });
}

/** Cuenta mientras la pantalla está abierta y el niño la usa. */
export function useContarJuego(perfil: string, jugando: boolean) {
  useEffect(() => {
    if (!jugando || !seCuenta(perfil)) return;
    let tocado = Date.now();
    const tocar = () => (tocado = Date.now());
    const reloj = window.setInterval(() => {
      const ahora = Date.now();
      if (document.visibilityState !== 'visible' || ahora - tocado > QUIETO_MS) return;
      const j = jugado(perfil, ahora);
      escribir(JUGADO, perfil, { ...j, hoy: j.hoy + CADA_MS, seguido: j.seguido + CADA_MS, ultimo: ahora });
    }, CADA_MS);
    window.addEventListener('pointerdown', tocar, { passive: true });
    window.addEventListener('keydown', tocar);
    return () => {
      window.clearInterval(reloj);
      window.removeEventListener('pointerdown', tocar);
      window.removeEventListener('keydown', tocar);
    };
  }, [perfil, jugando]);
}
