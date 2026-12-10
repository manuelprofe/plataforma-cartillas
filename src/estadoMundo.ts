// Estado efímero del mundo explorable mientras la app está abierta, para volver al mismo punto
// tras una misión sin cargar Mundo.tsx desde la portada o desde la pantalla de la familia.
import type { Palabra } from './tipos';

export const estadoMundo = {
  ultimaPosicion: null as { x: number; y: number } | null,
  luzAnterior: 0,
  /** Cuánto ha crecido la luz de cada zona (0 a 1), para no repetir el encendido al volver. */
  brilloZona: new Map<string, number>(),
  /** Misiones cuyo color ya se destapó con su animación: al volver no se repite. */
  pintadas: new Set<string>(),
  atrapadas: new Set<number>(),
  saludadas: new Map<number, number>(),
  cargaGuardada: null as Palabra | null,
};

/** Devuelve el mundo a su estado inicial cuando el niño empieza de nuevo. */
export function olvidarMundo() {
  estadoMundo.ultimaPosicion = null;
  estadoMundo.luzAnterior = 0;
  estadoMundo.brilloZona.clear();
  estadoMundo.pintadas.clear();
  estadoMundo.atrapadas.clear();
  estadoMundo.saludadas.clear();
  estadoMundo.cargaGuardada = null;
}
