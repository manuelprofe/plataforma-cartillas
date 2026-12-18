// Firma de marca de los recursos que genera la plataforma (ver docs/fichas/firma-de-marca.md).
// La versión gris, la de las hojas que se imprimen, va incrustada en el código (?inline), de modo que
// una hoja nunca sale sin firma, ni siquiera sin internet. La de color se pide a public/marca/firma/.
import firmaGrisIncrustada from '../../public/marca/firma/firma-gris.png?inline';

export type VarianteFirma = 'gris' | 'color';

/** Proporción del archivo (962 × 184 px). */
const PROPORCION = 184 / 962;
/** Ancho de la firma en carta: 30 mm (entre 28 y 34), a 150 puntos por pulgada. */
export const ANCHO_FIRMA_150PPP = Math.round((30 / 25.4) * 150);

const cache = new Map<VarianteFirma, Promise<HTMLImageElement>>();

const origen = (v: VarianteFirma) => (v === 'gris' ? firmaGrisIncrustada : `${import.meta.env.BASE_URL}marca/firma/firma-color.png`);

/** Carga la firma una sola vez; si no se puede, falla, para no entregar nunca una hoja sin firma. */
export function cargarFirma(variante: VarianteFirma = 'gris'): Promise<HTMLImageElement> {
  let p = cache.get(variante);
  if (!p) {
    p = new Promise<HTMLImageElement>((ok, no) => {
      const img = new Image();
      img.onload = () => ok(img);
      img.onerror = () => {
        cache.delete(variante);
        no(new Error('No se pudo cargar la firma de marca.'));
      };
      img.src = origen(variante);
    });
    cache.set(variante, p);
  }
  return p;
}

export interface CajaFirma {
  x: number;
  y: number;
  ancho: number;
  alto: number;
}

/** Alto que ocupa una firma del ancho dado. */
export const altoFirma = (ancho: number) => ancho * PROPORCION;

/**
 * Dibuja la firma en el canvas. `x` e `y` son la esquina inferior derecha de la firma (alineacion «derecha», la
 * normal) o la inferior izquierda («izquierda»). Devuelve la caja que ocupó, para que el resto no la tape.
 */
export function dibujarFirma(
  ctx: CanvasRenderingContext2D,
  firma: HTMLImageElement,
  x: number,
  y: number,
  ancho: number,
  alineacion: 'derecha' | 'izquierda' = 'derecha',
): CajaFirma {
  const alto = altoFirma(ancho);
  const x0 = alineacion === 'derecha' ? x - ancho : x;
  const y0 = y - alto;
  ctx.drawImage(firma, x0, y0, ancho, alto);
  return { x: x0, y: y0, ancho, alto };
}
