// Puente liviano hacia el armador de fichas para que el resto de pantallas no cargue su paquete.
import { navegar } from '../../navegacion';
import { elegirPensum } from '../../pensum/datos';

export const RUTA_FICHAS = '/docente/fichas';

let temaPendiente: string | null = null;

/** Abre el armador de fichas con la cartilla y unidad ya elegidas ("Fichas del tema"). */
export function abrirFichasConTema(cartilla: string, unidad: string) {
  elegirPensum(cartilla);
  temaPendiente = `p:${unidad}`;
  navegar(RUTA_FICHAS);
}

/** Lee y consume el tema pendiente al montar ArmadorFichas. */
export function tomarTemaPendienteFichas(): string | null {
  const t = temaPendiente;
  temaPendiente = null;
  return t;
}
