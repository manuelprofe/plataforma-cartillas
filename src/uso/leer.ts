// Lectura del resumen de uso (solo el dueño; la base ya oculta toda cifra menor de 5).
import { rpc } from '../adultos/cuenta';

export interface FilaUso {
  evento: string;
  cartilla: string;
  tema: string;
  opcion: string;
  /** Nulo cuando la suma es menor de 5. */
  total: number | null;
  oculto: boolean;
}

/** Fecha de Colombia (AAAA-MM-DD) de hace `dias - 1` días, el inicio de un rango de `dias` días. */
export function desdeHace(dias: number): string {
  return new Date(Date.now() - (dias - 1) * 86_400_000).toLocaleDateString('en-CA', { timeZone: 'America/Bogota' });
}

export const leerResumenUso = (dias: number) => rpc<FilaUso[]>('uso_resumen', { p_desde: desdeHace(dias) });
