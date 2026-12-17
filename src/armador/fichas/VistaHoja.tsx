// Vista previa de la hoja tal como saldrá: es el mismo dibujo que se imprime y se descarga en PDF.
import { useEffect, useRef, useState } from 'react';
import { nombreFormato } from './hoja';
import { renderizarHojas } from './pdf';
import type { EncabezadoInstitucional, FichaGenerada, FormatoHoja } from './tipos';

export function VistaHoja({
  ficha,
  apodo,
  formato,
  encabezado,
}: {
  ficha: FichaGenerada;
  apodo?: string;
  formato: FormatoHoja;
  encabezado?: EncabezadoInstitucional;
}) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<'ancho' | 'ajustar'>('ancho');
  const [estado, setEstado] = useState<'dibujando' | 'lista' | 'error'>('dibujando');

  useEffect(() => {
    let vivo = true;
    setEstado('dibujando');
    const espera = window.setTimeout(() => {
      renderizarHojas(ficha, [apodo], formato, encabezado, true)
        .then((hojas) => {
          if (!vivo || !hojas[0]) return;
          const lienzo = hojas[0];
          lienzo.className = 'ficha-vista__lienzo';
          lienzo.setAttribute('role', 'img');
          lienzo.setAttribute('aria-label', `Vista previa de la hoja: ${ficha.titulo}`);
          contenedor.current?.replaceChildren(lienzo);
          setEstado('lista');
        })
        .catch(() => {
          if (vivo) setEstado('error');
        });
    }, 90);
    return () => {
      vivo = false;
      window.clearTimeout(espera);
    };
    // El encabezado y el formato se comparan por contenido para no redibujar de más.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ficha, apodo, formato.papel, formato.orientacion, formato.hojasPorPagina, encabezado?.institucion, encabezado?.gradoGrupo, encabezado?.periodo, encabezado?.logoDataUrl]);

  return (
    <figure className="ficha-vista" data-orientacion={formato.orientacion} data-zoom={zoom}>
      <div className="ficha-vista__zoom no-imprimir" role="group" aria-label="Tamaño de la vista previa">
        <button type="button" className="boton boton--secundario" aria-pressed={zoom === 'ancho'} onClick={() => setZoom('ancho')}>Grande</button>
        <button type="button" className="boton boton--secundario" aria-pressed={zoom === 'ajustar'} onClick={() => setZoom('ajustar')}>Ver toda la hoja</button>
      </div>
      <div className="ficha-vista__hoja" ref={contenedor} aria-busy={estado === 'dibujando'} />
      {estado === 'dibujando' && <p className="sec" role="status">Dibujando la hoja…</p>}
      {estado === 'error' && <p className="mensaje mensaje--error" role="alert">No se pudo dibujar la vista previa. Intente de nuevo.</p>}
      <figcaption className="meta ficha-vista__pie">Así saldrá impresa: {nombreFormato(formato)}</figcaption>
    </figure>
  );
}
