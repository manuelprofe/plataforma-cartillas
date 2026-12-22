// Dónde vive cada cartilla. Una cartilla es un paquete de datos en public/cartillas/<id>/; el
// código nunca escribe la ruta a mano: la pide aquí por el id de la cartilla.
import type { Cartilla } from './tipos';

/** La cartilla que se usa cuando todavía no se sabe la del grupo (la primera de la plataforma). */
export const CARTILLA_PREDETERMINADA = 'ingles-3';

/** El mismo formato que exige la base (cartillas.id). */
const ID_VALIDO = /^[a-z0-9-]{1,40}$/;

export const esIdCartilla = (id: unknown): id is string => typeof id === 'string' && ID_VALIDO.test(id);

/** Ruta (con barra final) del paquete de una cartilla. Un id raro cae en la predeterminada. */
export function rutaCartilla(id: string = CARTILLA_PREDETERMINADA): string {
  return `${import.meta.env.BASE_URL}cartillas/${esIdCartilla(id) ? id : CARTILLA_PREDETERMINADA}/`;
}

const MATERIA_DE: Record<string, string> = { matematicas: 'Matemáticas', espanol: 'Español', ingles: 'Inglés', artistica: 'Artística' };

/** Para una materia sin juegos cortos: personajes y frases de `c`, sin sus juegos, historia ni canciones. */
export function prestarCartilla(c: Cartilla, id: string): Cartilla {
  const [materia, grado = ''] = id.split('-');
  return { ...c, id, materia: MATERIA_DE[materia] ?? c.materia, grado, idiomaVoz: materia === 'ingles' ? c.idiomaVoz : 'es-CO', territorios: c.territorios.slice(0, 1).map((t) => ({ ...t, misiones: [] })), canciones: undefined, cinematicas: undefined, vista: undefined, prestada: true };
}

/** Lo que la puerta de materias del niño necesita de cada cartilla (sale de juegos.json). */
export interface MateriaIndice {
  id: string;
  materia: string;
  guia: string;
  grado: number;
  gradoNombre: string;
  portada?: string;
  /** Con su periodo, para que el niño sin tarjeta elija periodo (los opcionales no cuentan para pasar). */
  juegos: { id: string; titulo: string; icono: string; periodo: number; opcional?: boolean }[];
}

const LLAVE_INDICE = 'pc_indice_materias_v2';
let indice: Promise<MateriaIndice[]> | null = null;

/** Índice liviano de las cartillas. Queda guardado en el aparato para abrir la puerta sin red. */
export function cargarMaterias(): Promise<MateriaIndice[]> {
  indice ??= fetch(`${import.meta.env.BASE_URL}cartillas/juegos.json`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((d: { cartillas: MateriaIndice[] }) => {
      const lista = d.cartillas.map(({ id, materia, guia, grado, gradoNombre, portada, juegos }) => ({ id, materia, guia, grado, gradoNombre, portada, juegos: juegos.map(({ id, titulo, icono, periodo, opcional }) => ({ id, titulo, icono, periodo, opcional })) }));
      try {
        localStorage.setItem(LLAVE_INDICE, JSON.stringify(lista));
      } catch {
        // Sin almacenamiento: con red se vuelve a pedir.
      }
      return lista;
    })
    .catch((e) => {
      indice = null;
      try {
        const guardado = JSON.parse(localStorage.getItem(LLAVE_INDICE) ?? 'null') as MateriaIndice[] | null;
        if (Array.isArray(guardado)) return guardado;
      } catch {
        // Nada guardado.
      }
      throw e;
    });
  return indice;
}
