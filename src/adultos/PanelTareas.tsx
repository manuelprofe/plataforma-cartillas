// Panel "Tareas para casa" del grupo (ficha docs/fichas/tareas-y-materias.md): dejar un juego de
// la cartilla como tarea, ver cuántos niños ya lo jugaron y quiénes, y quitarla.
// Si la base todavía no tiene la migración 016, el panel lo dice en una línea y no hace nada más.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Boton, Panel, Vacio } from './base';
import { CampoOpciones, Confirmar, textoAccion, useCarga } from './comun';
import { cartillaDeGrupo, hoyCo, type GrupoDoc, type Nino } from './docente';
import { fechaCorta } from './docenteComun';
import { abierta, asignarTarea, cargarTareas, quitarTarea, type TareaConAvance } from './tareas';
import { rutaCartilla } from '../cartillas';
import { cargarSala, type CartillaJuegos } from '../sala/Sala';

/** El juego que llega desde la Sala de juegos (?tarea=cartilla/juego). */
const pedidoDeSala = () => new URLSearchParams(location.search).get('tarea') ?? '';

export function TareasGrupo({ grupo, ninos, sinRed }: { grupo: GrupoDoc; ninos: Nino[]; sinRed: boolean }) {
  const ids = ninos.map((n) => n.id);
  const tareas = useCarga(() => cargarTareas(grupo.id, ids), `tareas-${grupo.id}-${ids.length}`);
  const sala = useCarga(cargarSala, 'sala');
  const [abiertaId, setAbiertaId] = useState('');

  if (tareas.datos === null)
    return (
      <Panel titulo="Tareas para casa">
        <p className="meta">Las tareas se activan cuando se actualice la base de datos de la plataforma.</p>
      </Panel>
    );

  // Las materias del grupo: las cartillas del mismo grado que la suya.
  const propia = sala.datos?.find((c) => c.id === cartillaDeGrupo(grupo));
  const materias = sala.datos?.filter((c) => propia && c.grado === propia.grado) ?? [];
  const juegoDe = (t: TareaConAvance) => sala.datos?.find((c) => c.id === t.cartilla_id)?.juegos.find((j) => j.id === t.mision_id);
  const hoy = hoyCo();

  return (
    <Panel titulo="Tareas para casa" filas>
      {tareas.error ? (
        <p className="meta panel__relleno">{tareas.error}</p>
      ) : !tareas.datos ? (
        <p className="meta panel__relleno">Cargando tareas…</p>
      ) : tareas.datos.length === 0 ? (
        <div className="panel__relleno">
          <Vacio
            titulo="Todavía no ha dejado tareas"
            texto="Elija un juego en el formulario de abajo para enviarlo a casa, y aquí verá quién ya lo jugó."
            personaje={null}
          >
            {materias.length > 0 && (
              <Boton
                variante="primario"
                icono="lista"
                onClick={() => {
                  const sel = document.getElementById('tarea-juego');
                  sel?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  sel?.focus();
                }}
              >
                Elegir un juego
              </Boton>
            )}
          </Vacio>
        </div>
      ) : (
        <ul className="lista">
          {tareas.datos.map((t) => {
            const j = juegoDe(t);
            const c = sala.datos?.find((x) => x.id === t.cartilla_id);
            const vigente = abierta(t, hoy);
            const abiertaAqui = abiertaId === t.id;
            const si = ninos.filter((n) => t.hicieron.includes(n.id));
            const no = ninos.filter((n) => !t.hicieron.includes(n.id));
            return (
              <li key={t.id} className="tarea">
                <button type="button" className="tarea__fila" aria-expanded={abiertaAqui} onClick={() => setAbiertaId(abiertaAqui ? '' : t.id)}>
                  <span className="tarea__dibujo" aria-hidden="true">
                    {j?.icono && <img src={rutaCartilla(t.cartilla_id) + j.icono} alt="" width="32" height="32" loading="lazy" />}
                  </span>
                  <span className="fila__texto">
                    <span>{j?.titulo ?? t.mision_id}</span>
                    <span className="meta">
                      {c ? `${c.materia} · ` : ''}
                      {t.hasta ? (vigente ? `entrega ${fechaCorta(t.hasta)}` : `venció el ${fechaCorta(t.hasta)}`) : 'sin fecha de entrega'}
                    </span>
                  </span>
                  <span className={si.length === ninos.length && ninos.length ? 'tarea__cuenta tarea__cuenta--todos' : 'tarea__cuenta'}>
                    {si.length} de {ninos.length}
                    <span className="meta"> ya la jugaron</span>
                  </span>
                </button>
                {abiertaAqui && (
                  <div className="tarea__detalle">
                    <p>
                      <strong>Ya la jugaron:</strong> {si.length ? si.map((n) => n.apodo).join(', ') : 'todavía nadie.'}
                    </p>
                    {no.length > 0 && (
                      <p>
                        <strong>Todavía no:</strong> {no.map((n) => n.apodo).join(', ')}
                      </p>
                    )}
                    <p className="meta">Cuenta solo lo jugado desde el {fechaCorta(t.desde)}, con la cuenta del niño, así que lo que hagan sin cuenta no aparece.</p>
                    <Quitar id={t.id} titulo={j?.titulo ?? 'esta tarea'} sinRed={sinRed} alListo={tareas.recargar} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {tareas.datos && materias.length > 0 && <DejarTarea grupo={grupo} materias={materias} sinRed={sinRed} alListo={tareas.recargar} />}
    </Panel>
  );
}

function Quitar({ id, titulo, sinRed, alListo }: { id: string; titulo: string; sinRed: boolean; alListo: () => void }) {
  const [error, setError] = useState('');
  return (
    <>
      <Confirmar
        etiqueta="Quitar la tarea"
        pregunta={`¿Quitar «${titulo}» de las tareas? Lo que ya jugaron los niños no se borra.`}
        si="Sí, quitar"
        disabled={sinRed}
        alConfirmar={() => {
          setError('');
          quitarTarea(id).then(alListo, (e) => setError(textoAccion(e)));
        }}
      />
      {error && <p className="mensaje mensaje--error" role="alert">{error}</p>}
    </>
  );
}

function DejarTarea({ grupo, materias, sinRed, alListo }: { grupo: GrupoDoc; materias: CartillaJuegos[]; sinRed: boolean; alListo: () => void }) {
  const opciones = materias.flatMap((c) => c.juegos.map((j) => ({ valor: `${c.id}/${j.id}`, etiqueta: materias.length > 1 ? `${c.materia} · ${j.titulo}` : j.titulo })));
  const [juego, setJuego] = useState(() => (opciones.some((o) => o.valor === pedidoDeSala()) ? pedidoDeSala() : ''));
  const [hasta, setHasta] = useState('');
  const [estado, setEstado] = useState<{ enviando?: boolean; error?: string; sinJuego?: string; listo?: string }>({});
  const hoy = hoyCo();
  const forma = useRef<HTMLFormElement>(null);
  // Si llegó desde la Sala de juegos, se muestra el formulario con el juego ya elegido.
  useEffect(() => {
    if (pedidoDeSala()) forma.current?.scrollIntoView({ block: 'center' });
  }, []);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (!juego) return setEstado({ sinJuego: 'Elija el juego que van a jugar en casa.' });
    const [cartilla, mision] = juego.split('/');
    setEstado({ enviando: true });
    asignarTarea(grupo.id, cartilla, mision, hasta || null).then(
      () => {
        setEstado({ listo: opciones.find((o) => o.valor === juego)?.etiqueta });
        setJuego('');
        setHasta('');
        alListo();
      },
      (err) => setEstado({ error: textoAccion(err) }),
    );
  };

  return (
    <form ref={forma} className="dejar-tarea panel__relleno" id="dejar-tarea" onSubmit={enviar} noValidate>
      <h3 className="h3">Dejar una tarea</h3>
      <CampoOpciones id="tarea-juego" etiqueta="Juego" valor={juego} alCambiar={(v) => setJuego(v)} opciones={opciones} vacio="Elija un juego" error={estado.sinJuego} />
      <div className="campo">
        <label htmlFor="tarea-hasta">Fecha de entrega (si quiere)</label>
        <input id="tarea-hasta" type="date" value={hasta} min={hoy} onChange={(e) => setHasta(e.target.value)} />
      </div>
      <p className="meta">Al entrar, los niños de {grupo.nombre} verán el juego con una mochila, y se abre aunque todavía no hayan llegado a él en el camino.</p>
      <div className="acciones">
        <Boton variante="primario" tipo="submit" icono="lista" disabled={sinRed || estado.enviando}>
          {estado.enviando ? 'Dejando la tarea…' : 'Dejar la tarea'}
        </Boton>
      </div>
      {sinRed && <p className="meta">Necesita internet.</p>}
      {estado.error && <p className="mensaje mensaje--error" role="alert">{estado.error}</p>}
      {estado.listo && <p role="status">Listo: «{estado.listo}» quedó de tarea.</p>}
    </form>
  );
}
