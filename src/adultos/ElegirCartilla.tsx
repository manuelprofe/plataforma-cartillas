// Qué cartilla ve el docente en Planear y Biblioteca: la de sus grupos. Si tiene grupos de
// cartillas distintas (por ejemplo inglés en tercero y matemáticas en primero), elige aquí; si
// todos sus grupos usan la misma, no se muestra nada y se usa esa.
import { useEffect } from 'react';
import { Panel } from './base';
import { EstantePortadas, PortadaCartilla, type DatosPortada } from './PortadaCartilla';
import { useCarga } from './comun';
import { cargarGrupos, cartillaDeGrupo, titulosCartillas } from './docente';
import { elegirCartillaMateriales, useCartillaMateriales } from '../materiales/datos';
import { cargarCatalogo } from '../pensum/datos';

export function ElegirCartilla() {
  const actual = useCartillaMateriales();
  const carga = useCarga(async () => {
    const grupos = await cargarGrupos();
    const ids = [...new Set(grupos.map(cartillaDeGrupo))];
    // Sin red se elige igual; solo faltan los nombres bonitos.
    const titulos = ids.length > 1 ? await titulosCartillas(ids).catch(() => ({}) as Record<string, string>) : {};
    const catalogo = ids.length > 1 ? await cargarCatalogo().catch(() => []) : [];
    return { ids, titulos, catalogo };
  }, 'cartillas-docente');
  const ids = carga.datos?.ids;

  // La cartilla guardada ya no es de ninguno de sus grupos: pasa a la del primero.
  useEffect(() => {
    if (ids?.length && !ids.includes(actual)) elegirCartillaMateriales(ids[0]);
  }, [ids, actual]);

  if (!ids || ids.length < 2) return null;
  return (
    <div className="elegir-cartilla">
      <Panel titulo="Cartilla que está viendo">
        <EstantePortadas>
          {ids.map((id) => {
            const e = carga.datos?.catalogo.find((c) => c.id === id);
            const datos: DatosPortada = e ?? { id, materia: carga.datos?.titulos[id] ?? id, gradoNombre: '' };
            return <PortadaCartilla key={id} datos={datos} activa={id === actual} alTocar={id === actual ? undefined : () => elegirCartillaMateriales(id)} />;
          })}
        </EstantePortadas>
      </Panel>
    </div>
  );
}
