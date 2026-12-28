// El grupo con el que está trabajando el docente: se elige una vez y lo recuerdan Hoy, Planear, Preparar,
// Dar clase y Revisar mientras dure la visita. Solo guarda el código interno del grupo.
import { useSyncExternalStore } from 'react';
import { elegirCartillaMateriales } from '../materiales/datos';
import { elegirPensum } from '../pensum/datos';
import { alCerrarSesion } from './cuenta';
import { cartillaDeGrupo, type GrupoDoc } from './docente';

const LLAVE = 'pc_docente_grupo_elegido_v1';
const LLAVE_JUEGOS_AULA = 'pc_docente_juegos_aula_v1';
let elegido: string | null = (() => {
  try {
    return sessionStorage.getItem(LLAVE);
  } catch {
    return null;
  }
})();
const oyentes = new Set<() => void>();

function olvidarJuegosAula() {
  try {
    localStorage.removeItem(LLAVE_JUEGOS_AULA);
  } catch {
    // Sin almacenamiento.
  }
}

function fijar(id: string | null) {
  elegido = id;
  try {
    if (id) sessionStorage.setItem(LLAVE, id);
    else sessionStorage.removeItem(LLAVE);
  } catch {
    // Sin almacenamiento vale hasta recargar la página.
  }
  oyentes.forEach((f) => f());
}

alCerrarSesion(() => {
  fijar(null);
  olvidarJuegosAula();
});

/** Cambia de grupo y deja a la mano los temas de su cartilla. */
export function elegirGrupo(g: GrupoDoc) {
  olvidarJuegosAula();
  fijar(g.id);
  usarCartilla(cartillaDeGrupo(g));
}

export function usarCartilla(cartilla: string) {
  elegirCartillaMateriales(cartilla);
  elegirPensum(cartilla);
}

/** El grupo elegido o, si no ha elegido, el primero. */
export function useGrupoElegido(lista: GrupoDoc[]): GrupoDoc | null {
  const id = useSyncExternalStore(
    (f) => {
      oyentes.add(f);
      return () => oyentes.delete(f);
    },
    () => elegido,
  );
  return lista.find((g) => g.id === id) ?? lista[0] ?? null;
}
