// Botón «Crear» de la barra superior del docente y su hoja con cinco accesos rápidos:
// Ficha, Planeación, Evaluación, Tarea y Juego. Solo vive en el apartado del docente.
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { RUTA_FICHAS } from '../armador/fichas/ruta';
import { navegar } from '../navegacion';
import { Boton, Vacio } from './base';
import { Cuadro, Cuadros } from './Cuadros';
import { cargarGrupos, type GrupoDoc } from './docente';
import { elegirGrupo, useGrupoElegido } from './grupoElegido';
import { Icono } from './Icono';
import { RUTA_JUEGOS_AULA } from './JuegosAula';

const RUTA_FICHA_HOJA = `${RUTA_FICHAS}?familia=hoja`;
const RUTA_FICHA_EVAL = `${RUTA_FICHAS}?familia=evaluacion`;
const rutaTareasGrupo = (id: string) => `/docente/grupos/${encodeURIComponent(id)}/tareas`;

/** Botón «Crear» de la barra superior del docente (mínimo 48 px). */
export function BotonCrear({
  abierto,
  alAlternar,
  botonRef,
}: {
  abierto: boolean;
  alAlternar: () => void;
  botonRef?: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={botonRef}
      type="button"
      className="barra__crear"
      aria-haspopup="dialog"
      aria-expanded={abierto}
      aria-controls="hoja-crear-docente"
      onClick={alAlternar}
    >
      <Icono nombre="crear" tam={20} />
      <span>Crear</span>
    </button>
  );
}

/** Hoja modal con cinco cuadros para crear materiales, tareas y juegos desde cualquier pantalla. */
export function HojaCrear({
  abierta,
  alCerrar,
  botonRef,
}: {
  abierta: boolean;
  alCerrar: () => void;
  botonRef?: RefObject<HTMLButtonElement | null>;
}) {
  const hojaRef = useRef<HTMLDivElement | null>(null);
  const [vista, setVista] = useState<'menu' | 'tarea' | 'juego'>('menu');
  const [grupos, setGrupos] = useState<GrupoDoc[] | null>(null);
  const [sinRed, setSinRed] = useState(false);
  const [intento, setIntento] = useState(0);
  const grupoElegido = useGrupoElegido(grupos ?? []);

  // Cierra la hoja y devuelve el foco al botón «Crear» antes de desmontar el diálogo.
  const cerrarDevolviendoFoco = useCallback(() => {
    botonRef?.current?.focus();
    alCerrar();
  }, [alCerrar, botonRef]);

  const irA = useCallback(
    (ruta: string) => {
      alCerrar();
      navegar(ruta, location.pathname + location.search === ruta);
    },
    [alCerrar],
  );

  // Al abrir, reinicia la vista y consulta los grupos del docente (sin romper si falta internet).
  useEffect(() => {
    if (abierta) setVista('menu');
  }, [abierta]);

  useEffect(() => {
    if (!abierta) return;
    setGrupos(null);
    setSinRed(false);
    let vivo = true;
    void cargarGrupos()
      .then((lista) => {
        if (vivo) setGrupos(lista);
      })
      .catch(() => {
        if (vivo) setSinRed(true);
      });
    return () => {
      vivo = false;
    };
  }, [abierta, intento]);

  // Si el docente tocó «Tarea» mientras cargaban los grupos y solo tiene uno, entra directo.
  useEffect(() => {
    if (!abierta || vista !== 'tarea' || grupos === null) return;
    if (grupos.length === 1) {
      irA(rutaTareasGrupo(grupos[0].id));
    }
  }, [abierta, vista, grupos, irA]);

  // Mueve el foco al interior de la hoja al abrir o al cambiar entre el menú, juego y tarea.
  const claveFoco = !abierta
    ? ''
    : vista === 'menu'
      ? 'menu'
      : vista === 'juego'
        ? 'juego'
        : grupos === null
          ? 'tarea-cargando'
          : 'tarea-listo';
  useEffect(() => {
    if (!claveFoco) return;
    const nodo = hojaRef.current;
    if (!nodo) return;
    const primero =
      nodo.querySelector<HTMLElement>('.cuadro, .crear-grupo-btn, .boton--primario') ??
      nodo.querySelector<HTMLElement>('button:not([disabled])');
    (primero ?? nodo).focus();
  }, [claveFoco]);

  // Cierra con Escape y mantiene la navegación con Tab dentro de la hoja.
  useEffect(() => {
    if (!abierta) return;
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        cerrarDevolviendoFoco();
        return;
      }
      if (e.key !== 'Tab') return;
      const nodo = hojaRef.current;
      if (!nodo) return;
      const enfocables = [
        ...nodo.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ];
      if (enfocables.length === 0) return;
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      const activo = document.activeElement;
      if (e.shiftKey) {
        if (activo === primero || activo === nodo || !nodo.contains(activo)) {
          e.preventDefault();
          ultimo.focus();
        }
      } else if (activo === ultimo || !nodo.contains(activo)) {
        e.preventDefault();
        primero.focus();
      }
    };
    window.addEventListener('keydown', alTecla);
    return () => window.removeEventListener('keydown', alTecla);
  }, [abierta, cerrarDevolviendoFoco]);

  if (!abierta) return null;

  const alTocarTarea = () => {
    if (grupos !== null && grupos.length === 1) {
      irA(rutaTareasGrupo(grupos[0].id));
      return;
    }
    setVista('tarea');
  };

  const tituloHoja = vista === 'menu' ? 'Crear' : vista === 'juego' ? 'Crear juego' : 'Crear tarea';
  const subtituloHoja =
    vista === 'juego'
      ? 'Elija para quién es este juego'
      : vista === 'tarea' && grupos && grupos.length >= 2
        ? 'Elija el grupo para esta tarea'
        : undefined;

  return (
    <div
      className="hoja-lateral-fondo"
      onClick={(e) => {
        if (e.target === e.currentTarget) cerrarDevolviendoFoco();
      }}
    >
      <div
        id="hoja-crear-docente"
        ref={hojaRef}
        tabIndex={-1}
        className="hoja-lateral crear-hoja"
        role="dialog"
        aria-modal="true"
        aria-labelledby="crear-hoja-titulo"
      >
        <div className="hoja-lateral__cabeza">
          <div className="crear-hoja__titulos">
            <h2 id="crear-hoja-titulo" className="h3">
              {tituloHoja}
            </h2>
            {subtituloHoja && <p className="meta">{subtituloHoja}</p>}
          </div>
          <button type="button" className="crear-hoja__cerrar" onClick={cerrarDevolviendoFoco}>
            <Icono nombre="cerrar" tam={20} />
            <span>Cerrar</span>
          </button>
        </div>

        {vista === 'menu' ? (
          <Cuadros nombre="Qué quiere crear">
            <Cuadro icono="imprimir" titulo="Ficha" alTocar={() => irA(RUTA_FICHA_HOJA)} />
            <Cuadro icono="planear" titulo="Planeación" alTocar={() => irA('/docente/planear/armar')} />
            <Cuadro icono="meta" titulo="Evaluación" alTocar={() => irA(RUTA_FICHA_EVAL)} />
            <Cuadro icono="mochila" titulo="Tarea" alTocar={alTocarTarea} />
            <Cuadro icono="juegos" titulo="Juego" alTocar={() => setVista('juego')} />
          </Cuadros>
        ) : vista === 'juego' ? (
          <>
            <Cuadros nombre="Tipo de juego">
              <Cuadro
                icono="proyectar"
                titulo="Para el aula"
                detalle="Con todo el salón"
                alTocar={() => irA(RUTA_JUEGOS_AULA)}
              />
              <Cuadro
                icono="juegos"
                titulo="Para cada niño"
                detalle="Armar y dejar de tarea"
                alTocar={() => irA('/docente/juegos/armar')}
              />
            </Cuadros>
            <div className="crear-acciones">
              <Boton icono="volver" onClick={() => setVista('menu')}>
                Volver
              </Boton>
            </div>
          </>
        ) : sinRed ? (
          <Vacio titulo="No se pudieron cargar sus grupos" texto="Revise la conexión a internet y vuelva a intentarlo.">
            <div className="crear-acciones">
              <Boton variante="primario" onClick={() => setIntento((x) => x + 1)}>
                Reintentar
              </Boton>
              <Boton icono="volver" onClick={() => setVista('menu')}>
                Volver
              </Boton>
            </div>
          </Vacio>
        ) : grupos === null ? (
          <p className="sec" role="status">
            Cargando sus grupos…
          </p>
        ) : grupos.length === 0 ? (
          <Vacio
            titulo="Cree un grupo para empezar"
            texto="Con un grupo creado puede dejar tareas para sus estudiantes."
          >
            <div className="crear-acciones">
              <Boton variante="primario" icono="crear" onClick={() => irA('/docente/grupos')}>
                Crear grupo
              </Boton>
              <Boton icono="volver" onClick={() => setVista('menu')}>
                Volver
              </Boton>
            </div>
          </Vacio>
        ) : (
          <>
            <div className="crear-grupos" role="group" aria-label="Elegir grupo para la tarea">
              {grupos.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`crear-grupo-btn${grupoElegido?.id === g.id ? ' crear-grupo-btn--activo' : ''}`}
                  onClick={() => {
                    elegirGrupo(g);
                    irA(rutaTareasGrupo(g.id));
                  }}
                >
                  <span className="crear-grupo-btn__nombre">{g.nombre}</span>
                  <Icono nombre="siguiente" tam={20} />
                </button>
              ))}
            </div>
            <div className="crear-acciones">
              <Boton icono="volver" onClick={() => setVista('menu')}>
                Volver
              </Boton>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
