// Vista previa de la hoja tal como saldrá: es el mismo dibujo que se imprime y se descarga en PDF.
import { useEffect, useRef, useState } from 'react';
import { nombreFormato } from './hoja';
import { renderizarHojas } from './pdf';
import { formatoDeEvaluacion, renderizarPaginaEvaluacion, type VistaEvaluacionModo } from './pdfEvaluacion';
import { formatoDeGuia, renderizarPaginaGuia } from './pdfGuia';
import type {
  EncabezadoInstitucional,
  EvaluacionGenerada,
  FichaGenerada,
  FormatoHoja,
  GuiaTemaGenerada,
  Papel,
} from './tipos';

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
  const [total, setTotal] = useState(1);

  useEffect(() => {
    let vivo = true;
    setEstado('dibujando');
    const espera = window.setTimeout(() => {
      renderizarHojas(ficha, [apodo], formato, encabezado, true)
        .then((hojas) => {
          if (!vivo || !hojas[0]) return;
          hojas.forEach((lienzo, i) => {
            lienzo.className = 'ficha-vista__lienzo';
            lienzo.setAttribute('role', 'img');
            lienzo.setAttribute('aria-label', `Vista previa de la hoja ${i + 1} de ${hojas.length}: ${ficha.titulo}`);
          });
          contenedor.current?.replaceChildren(...hojas);
          setTotal(hojas.length);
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
      <div className="ficha-vista__hoja papel" ref={contenedor} aria-busy={estado === 'dibujando'} />
      {estado === 'dibujando' && <p className="sec" role="status">Dibujando la hoja…</p>}
      {estado === 'error' && <p className="mensaje mensaje--error" role="alert">No se pudo dibujar la vista previa. Intente de nuevo.</p>}
      <figcaption className="meta ficha-vista__pie">
        Así saldrá impresa: {nombreFormato(formato)}
        {total > 1 ? ` · ${total} hojas por niño, para que los dibujos salgan grandes` : ''}
      </figcaption>
    </figure>
  );
}

export function VistaGuia({
  guia,
  apodo,
  papel,
  encabezado,
  paginaActiva,
  alCambiarPagina,
}: {
  guia: GuiaTemaGenerada;
  apodo?: string;
  papel: Papel;
  encabezado?: EncabezadoInstitucional;
  paginaActiva: number;
  alCambiarPagina: (pagina: number) => void;
}) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<'ancho' | 'ajustar'>('ancho');
  const [estado, setEstado] = useState<'dibujando' | 'lista' | 'error'>('dibujando');

  const totalPaginas = guia.totalPaginasEstudiante + (guia.incluirRespuestas ? 1 : 0);
  const paginaSegura = Math.max(0, Math.min(paginaActiva, totalPaginas - 1));
  const formato = formatoDeGuia(papel);

  useEffect(() => {
    if (paginaSegura !== paginaActiva) alCambiarPagina(paginaSegura);
  }, [paginaSegura, paginaActiva, alCambiarPagina]);

  useEffect(() => {
    let vivo = true;
    setEstado('dibujando');
    const espera = window.setTimeout(() => {
      renderizarPaginaGuia(guia, paginaSegura, apodo, encabezado, papel)
        .then((lienzo) => {
          if (!vivo) return;
          lienzo.className = 'ficha-vista__lienzo';
          lienzo.setAttribute('role', 'img');
          lienzo.setAttribute(
            'aria-label',
            `Vista previa de la guía ${guia.tituloTema}, página ${paginaSegura + 1} de ${totalPaginas}`,
          );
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    guia,
    paginaSegura,
    apodo,
    papel,
    encabezado?.institucion,
    encabezado?.gradoGrupo,
    encabezado?.periodo,
    encabezado?.logoDataUrl,
  ]);

  const esPaginaRespuestas = guia.incluirRespuestas && paginaSegura === totalPaginas - 1;
  const etiquetaPaginaActual = esPaginaRespuestas
    ? 'Hoja de respuestas del docente'
    : `Página ${paginaSegura + 1} de ${guia.totalPaginasEstudiante}`;

  return (
    <figure className="ficha-vista" data-orientacion="vertical" data-zoom={zoom}>
      <div className="ficha-vista__zoom no-imprimir" role="group" aria-label="Tamaño de la vista previa">
        <button type="button" className="boton boton--secundario" aria-pressed={zoom === 'ancho'} onClick={() => setZoom('ancho')}>Grande</button>
        <button type="button" className="boton boton--secundario" aria-pressed={zoom === 'ajustar'} onClick={() => setZoom('ajustar')}>Ver toda la hoja</button>
      </div>

      <nav className="ficha-vista__paginacion no-imprimir" aria-label="Páginas de la guía">
        <button
          type="button"
          className="boton boton--secundario"
          disabled={paginaSegura <= 0}
          onClick={() => alCambiarPagina(Math.max(0, paginaSegura - 1))}
        >
          Anterior
        </button>
        <div className="ficha-vista__pag-nums" role="group" aria-label="Elegir página">
          {Array.from({ length: totalPaginas }, (_, idx) => {
            const esResp = guia.incluirRespuestas && idx === totalPaginas - 1;
            const texto = esResp ? 'Resp.' : String(idx + 1);
            return (
              <button
                key={idx}
                type="button"
                className="boton boton--secundario ficha-vista__pag-num"
                aria-current={paginaSegura === idx ? 'page' : undefined}
                aria-pressed={paginaSegura === idx}
                aria-label={esResp ? 'Hoja de respuestas del docente' : `Página ${idx + 1}`}
                onClick={() => alCambiarPagina(idx)}
              >
                {texto}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="boton boton--secundario"
          disabled={paginaSegura >= totalPaginas - 1}
          onClick={() => alCambiarPagina(Math.min(totalPaginas - 1, paginaSegura + 1))}
        >
          Siguiente
        </button>
      </nav>

      <div className="ficha-vista__hoja papel" ref={contenedor} aria-busy={estado === 'dibujando'} />
      {estado === 'dibujando' && <p className="sec" role="status">Dibujando la página de la guía…</p>}
      {estado === 'error' && <p className="mensaje mensaje--error" role="alert">No se pudo dibujar esta página. Intente de nuevo.</p>}
      <figcaption className="meta ficha-vista__pie">
        {etiquetaPaginaActual} · {nombreFormato(formato)}
      </figcaption>
    </figure>
  );
}

export function VistaEvaluacion({
  evaluacion,
  apodo,
  papel,
  encabezado,
  vistaActiva,
  alCambiarVista,
  paginaActiva,
  alCambiarPagina,
}: {
  evaluacion: EvaluacionGenerada;
  apodo?: string;
  papel: Papel;
  encabezado?: EncabezadoInstitucional;
  vistaActiva: VistaEvaluacionModo;
  alCambiarVista: (vista: VistaEvaluacionModo) => void;
  paginaActiva: number;
  alCambiarPagina: (pagina: number) => void;
}) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<'ancho' | 'ajustar'>('ancho');
  const [estado, setEstado] = useState<'dibujando' | 'lista' | 'error'>('dibujando');

  const vistaSegura: VistaEvaluacionModo =
    vistaActiva === 'B' && !evaluacion.versionesAB
      ? 'A'
      : vistaActiva === 'docente' && !evaluacion.incluirRespuestas
        ? 'A'
        : vistaActiva;

  const versionActual = vistaSegura === 'B' && evaluacion.versionB ? evaluacion.versionB : evaluacion.versionA;
  const totalPaginasVista = vistaSegura === 'docente' ? 1 : versionActual.totalPaginas;
  const paginaSegura = Math.max(1, Math.min(paginaActiva, totalPaginasVista));
  const formato = formatoDeEvaluacion(papel);

  useEffect(() => {
    if (vistaSegura !== vistaActiva) alCambiarVista(vistaSegura);
  }, [vistaSegura, vistaActiva, alCambiarVista]);

  useEffect(() => {
    if (paginaSegura !== paginaActiva) alCambiarPagina(paginaSegura);
  }, [paginaSegura, paginaActiva, alCambiarPagina]);

  useEffect(() => {
    let vivo = true;
    setEstado('dibujando');
    const espera = window.setTimeout(() => {
      renderizarPaginaEvaluacion(evaluacion, papel, vistaSegura, paginaSegura, apodo, encabezado)
        .then((lienzo) => {
          if (!vivo) return;
          lienzo.className = 'ficha-vista__lienzo';
          lienzo.setAttribute('role', 'img');
          lienzo.setAttribute(
            'aria-label',
            vistaSegura === 'docente'
              ? `Vista previa de la hoja del docente de ${evaluacion.tituloTema}`
              : `Vista previa de la evaluación ${evaluacion.tituloTema}, versión ${vistaSegura}, página ${paginaSegura} de ${totalPaginasVista}`,
          );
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    evaluacion,
    papel,
    vistaSegura,
    paginaSegura,
    apodo,
    encabezado?.institucion,
    encabezado?.gradoGrupo,
    encabezado?.periodo,
    encabezado?.logoDataUrl,
  ]);

  const etiquetaPie =
    vistaSegura === 'docente'
      ? `Hoja del docente (guion y clave) · ${nombreFormato(formato)}`
      : `${evaluacion.versionesAB ? `Versión ${versionActual.version} (${versionActual.codigo}) · ` : `Cód. ${versionActual.codigo} · `}Página ${paginaSegura} de ${totalPaginasVista} · ${nombreFormato(formato)}`;

  return (
    <figure className="ficha-vista" data-orientacion="vertical" data-zoom={zoom}>
      <div className="ficha-vista__zoom no-imprimir" role="group" aria-label="Tamaño de la vista previa">
        <button type="button" className="boton boton--secundario" aria-pressed={zoom === 'ancho'} onClick={() => setZoom('ancho')}>Grande</button>
        <button type="button" className="boton boton--secundario" aria-pressed={zoom === 'ajustar'} onClick={() => setZoom('ajustar')}>Ver toda la hoja</button>
      </div>

      <nav className="ficha-vista__paginacion no-imprimir" aria-label="Vistas y páginas de la evaluación">
        <div className="ficha-vista__pag-nums" role="group" aria-label="Elegir versión o hoja del docente">
          <button
            type="button"
            className="boton boton--secundario"
            aria-pressed={vistaSegura === 'A'}
            onClick={() => {
              alCambiarVista('A');
              alCambiarPagina(1);
            }}
          >
            {evaluacion.versionesAB ? 'Versión A' : 'Estudiante'}
          </button>
          {evaluacion.versionesAB && (
            <button
              type="button"
              className="boton boton--secundario"
              aria-pressed={vistaSegura === 'B'}
              onClick={() => {
                alCambiarVista('B');
                alCambiarPagina(1);
              }}
            >
              Versión B
            </button>
          )}
          {evaluacion.incluirRespuestas && (
            <button
              type="button"
              className="boton boton--secundario"
              aria-pressed={vistaSegura === 'docente'}
              onClick={() => {
                alCambiarVista('docente');
                alCambiarPagina(1);
              }}
            >
              Docente
            </button>
          )}
        </div>

        {vistaSegura !== 'docente' && totalPaginasVista > 1 && (
          <div className="ficha-vista__pag-nums" role="group" aria-label="Elegir página de la evaluación">
            {Array.from({ length: totalPaginasVista }, (_, i) => {
              const num = i + 1;
              return (
                <button
                  key={num}
                  type="button"
                  className="boton boton--secundario ficha-vista__pag-num"
                  aria-current={paginaSegura === num ? 'page' : undefined}
                  aria-pressed={paginaSegura === num}
                  onClick={() => alCambiarPagina(num)}
                >
                  Pág. {num}
                </button>
              );
            })}
          </div>
        )}
      </nav>

      <div className="ficha-vista__hoja papel" ref={contenedor} aria-busy={estado === 'dibujando'} />
      {estado === 'dibujando' && <p className="sec" role="status">Dibujando la evaluación…</p>}
      {estado === 'error' && <p className="mensaje mensaje--error" role="alert">No se pudo dibujar la evaluación. Intente de nuevo.</p>}
      <figcaption className="meta ficha-vista__pie">{etiquetaPie}</figcaption>
    </figure>
  );
}


