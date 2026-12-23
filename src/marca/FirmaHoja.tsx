// Firma de El Cuaderno de Goma en las hojas que se imprimen (docs/fichas/firma-de-marca.md).
//
// Dos maneras, según la hoja:
//  - `modo="margen"` (por defecto): una firma en el margen inferior derecho de CADA hoja física, también en los
//    documentos de varias páginas. Va en el margen de la página (`@page`, caja `@bottom-right`), así que no tapa
//    contenido ni añade hojas. Mientras el componente está montado se agrega esa regla; al salir, se quita.
//    Los navegadores sin cajas de margen (Firefox, Safari) dibujan una sola firma al final del documento.
//  - `modo="pie"`: la firma va en el flujo, dentro del pie de una hoja concreta. Sirve para las hojas que se
//    recortan (dos por hoja carta, una en cada mitad) y para las que traen su propio pie.
//
// En pantalla no se ve (salvo `visible`): es parte de la hoja, no de la interfaz.
import { useEffect } from 'react';
import './firma.css';

const BASE = `${import.meta.env.BASE_URL}marca/firma/`;
/** El PNG a color es para pantalla y láminas; en papel se usa el gris, que sale bien en fotocopia y blanco y negro. */
export const firmaPng = (gris = true) => `${BASE}firma-${gris ? 'gris' : 'color'}.png`;
const firmaPie = (gris: boolean) => `${BASE}firma-${gris ? 'gris' : 'color'}-pie.svg`;

const hayCajasDeMargen = () => 'CSSMarginRule' in window;

interface Props {
  modo?: 'margen' | 'pie';
  /** Gris para fotocopia (por defecto). `false` si la hoja se imprime a color. */
  gris?: boolean;
  /** Mostrarla también en pantalla (vistas previas que son la hoja misma). */
  visible?: boolean;
  className?: string;
}

export function FirmaHoja({ modo = 'margen', gris = true, visible = false, className = '' }: Props) {
  useEffect(() => {
    if (modo !== 'margen') return;
    // Se precarga: el navegador no espera imágenes de `@page` si se imprime de inmediato.
    const img = new Image();
    img.src = firmaPie(gris);
    if (!hayCajasDeMargen()) return;
    const estilo = document.createElement('style');
    estilo.dataset.firmaHoja = '';
    estilo.textContent = `@page { @bottom-right { content: url("${firmaPie(gris)}"); vertical-align: middle; } }`;
    document.head.appendChild(estilo);
    return () => estilo.remove();
  }, [modo, gris]);

  if (modo === 'margen' && hayCajasDeMargen()) return null;
  const clases = ['firma-hoja', `firma-hoja--${modo}`, visible ? 'firma-hoja--visible' : '', className].filter(Boolean).join(' ');
  return <img className={clases} src={firmaPng(gris)} alt="El Cuaderno de Goma" width={962} height={184} data-firma-hoja={modo} draggable={false} />;
}
