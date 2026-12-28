// Panel "Tareas para casa" del grupo (ficha docs/fichas/tareas-y-materias.md): dejar un juego de
// la cartilla como tarea, ver cuántos niños ya lo jugaron y quiénes, y quitarla.
// Si la base todavía no tiene la migración 016, el panel lo dice en una línea y no hace nada más.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Boton, Panel, Vacio } from './base';
import { Icono } from './Icono';
import { CampoOpciones, Confirmar, textoAccion, useCarga } from './comun';
import { cartillaDeGrupo, cargarGrupos, hoyCo, type GrupoDoc, type Nino } from './docente';
import { fechaCorta } from './docenteComun';
import { gradoANumero } from './gradosGrupo';
import { MATERIAS } from '../pensum/datos';
import { temasRepaso } from '../repaso/datos';
import { abierta, asignarRepaso, asignarTarea, cargarTareas, quitarTarea, type TareaConAvance } from './tareas';
import { rutaCartilla } from '../cartillas';
import { cargarSala, type CartillaJuegos } from '../sala/Sala';

/** El juego que llega desde la Sala de juegos (?tarea=cartilla/juego). */
/** Lo elegido en la Sala: un juego («cartilla/juego») o el repaso de un tema («repaso:cartilla/tema»). */
const pedidoDeSala = () => new URLSearchParams(location.search).get('tarea') ?? '';
const repasoPedido = () => /^repaso:([a-z]+-[0-5])\/(.+)$/.exec(pedidoDeSala());

function sumarDiasIso(iso: string, dias: number): string {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, d + dias)).toISOString().slice(0, 10);
}

function proximoViernesIso(iso: string): string {
  const [a, m, d] = iso.split('-').map(Number);
  const dow = new Date(Date.UTC(a, m - 1, d)).getUTCDay();
  const faltan = dow < 5 ? 5 - dow : dow === 5 ? 7 : 6;
  return sumarDiasIso(iso, faltan);
}

export function TareasGrupo({ grupo, ninos, sinRed }: { grupo: GrupoDoc; ninos: Nino[]; sinRed: boolean }) {
  const ids = ninos.map((n) => n.id);
  const tareas = useCarga(() => cargarTareas(grupo.id, ids), `tareas-${grupo.id}-${ids.length}`);
  const sala = useCarga(cargarSala, 'sala');
  const [abiertaId, setAbiertaId] = useState('');

  if (tareas.datos === null)
    return (
      <Panel titulo="Tareas para casa">
        <p className="meta">Las tareas se activan con la próxima actualización de la plataforma.</p>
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
            texto="Elija un repaso o un juego en el formulario de abajo para enviarlo a casa, y aquí verá quién ya lo hizo."
            personaje={null}
          >
            {(
              <Boton
                variante="primario"
                icono="lista"
                onClick={() => {
                  const sel = document.getElementById('tarea-tema') ?? document.getElementById('tarea-juego');
                  sel?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  sel?.focus();
                }}
              >
                Elegir la tarea
              </Boton>
            )}
          </Vacio>
        </div>
      ) : (
        <ul className="lista">
          {tareas.datos.map((t) => {
            const j = t.juego3d || t.repaso ? undefined : juegoDe(t);
            const c = t.juego3d ? undefined : sala.datos?.find((x) => x.id === t.cartilla_id);
            const nombre = t.juego3d ? t.juego3d.titulo : t.repaso ? t.repaso.titulo : (j?.titulo ?? t.mision_id);
            const vigente = abierta(t, hoy);
            const abiertaAqui = abiertaId === t.id;
            const si = ninos.filter((n) => t.hicieron.includes(n.id));
            const no = ninos.filter((n) => !t.hicieron.includes(n.id));
            return (
              <li key={t.id} className="tarea">
                <button type="button" className="tarea__fila" aria-expanded={abiertaAqui} onClick={() => setAbiertaId(abiertaAqui ? '' : t.id)}>
                  <span className="tarea__dibujo" aria-hidden="true">
                    {(t.juego3d || t.repaso) && <Icono nombre={t.repaso ? 'lista' : 'juegos'} tam={28} />}
                    {j?.icono && <img src={rutaCartilla(t.cartilla_id) + j.icono} alt="" width="32" height="32" loading="lazy" />}
                  </span>
                  <span className="fila__texto">
                    <span>{nombre}</span>
                    <span className="meta">
                      {t.juego3d ? 'Juego 3D · ' : t.repaso ? `Repaso · ${materiaDe(t.repaso.cartilla)} · ` : ''}
                      {c && !t.repaso ? `${c.materia} · ` : ''}
                      {t.hasta ? (vigente ? `entrega ${fechaCorta(t.hasta)}` : `venció el ${fechaCorta(t.hasta)}`) : 'sin fecha de entrega'}
                    </span>
                  </span>
                  <span className={si.length === ninos.length && ninos.length ? 'tarea__cuenta tarea__cuenta--todos' : 'tarea__cuenta'}>
                    {si.length} de {ninos.length}
                    <span className="meta"> ya la {t.repaso ? 'hicieron' : 'jugaron'}</span>
                  </span>
                </button>
                {abiertaAqui && (
                  <div className="tarea__detalle">
                    <p>
                      <strong>Ya la {t.repaso ? 'hicieron' : 'jugaron'}:</strong>{' '}
                      {si.length ? si.map((n) => { const r = t.resultados?.[n.id]; return r ? `${n.apodo} (${r.aciertos} de ${r.total})` : n.apodo; }).join(', ') : 'todavía nadie.'}
                    </p>
                    {no.length > 0 && (
                      <p>
                        <strong>Todavía no:</strong> {no.map((n) => n.apodo).join(', ')}
                      </p>
                    )}
                    {t.repaso ? (
                      <>
                        <p className="meta">Muestra cuántas preguntas acertó cada niño a la primera en su mejor intento, entre los que entraron con su código y su PIN.</p>
                        <Boton icono="proyectar" ruta={`/proyectar/${encodeURIComponent(t.repaso.tema)}/repaso?cartilla=${t.repaso.cartilla}`}>
                          Repasarlo en clase
                        </Boton>
                      </>
                    ) : t.juego3d ? (
                      <p className="meta">Cuenta lo que los niños hicieron en el juego 3D con su código y su PIN; el resultado muestra los aciertos de su mejor intento.</p>
                    ) : (
                      <p className="meta">Cuenta solo lo jugado desde el {fechaCorta(t.desde)}, con la cuenta del niño, así que lo que hagan sin cuenta no aparece.</p>
                    )}
                    <Quitar id={t.id} titulo={t.juego3d || t.repaso ? nombre : (j?.titulo ?? 'esta tarea')} sinRed={sinRed} alListo={tareas.recargar} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {tareas.datos && sala.datos && <DejarTarea grupo={grupo} materias={materias} sinRed={sinRed} alListo={tareas.recargar} />}
    </Panel>
  );
}

function Quitar({ id, titulo, sinRed, alListo }: { id: string; titulo: string; sinRed: boolean; alListo: () => void }) {
  const [error, setError] = useState('');
  return (
    <>
      <Confirmar
        etiqueta="Quitar la tarea"
        pregunta={`¿Quitar «${titulo}» de las tareas? Lo que ya hicieron los niños no se borra.`}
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

const PREFIJO: Record<string, string> = { Matemáticas: 'matematicas', Español: 'espanol', Inglés: 'ingles', Artística: 'artistica' };
const materiaDe = (cartilla: string) => MATERIAS.find((m) => cartilla.startsWith(`${PREFIJO[m]}-`)) ?? '';

function DejarTarea({ grupo, materias, sinRed, alListo }: { grupo: GrupoDoc; materias: CartillaJuegos[]; sinRed: boolean; alListo: () => void }) {
  const opciones = materias.flatMap((c) => c.juegos.map((j) => ({ valor: `${c.id}/${j.id}`, etiqueta: materias.length > 1 ? `${c.materia} · ${j.titulo}` : j.titulo })));
  const cargaGrupos = useCarga(cargarGrupos, 'grupos');
  const otrosMismoGrado = (cargaGrupos.datos ?? []).filter((g) => g.id !== grupo.id && g.grado === grupo.grado);

  // Repaso: cualquier materia del grado del grupo. Juego: solo si ese grado ya tiene juegos.
  const propiaId = grupo.cartilla_id ?? '';
  const grado = /-([0-5])$/.exec(propiaId)?.[1] ?? gradoANumero(grupo.grado ?? '')?.toString();
  const [clase, setClase] = useState<'repaso' | 'juego'>((pedidoDeSala() && !repasoPedido()) || !grado ? 'juego' : 'repaso');
  const [materia, setMateria] = useState<string>(materiaDe(repasoPedido()?.[1] ?? propiaId) || MATERIAS[0]);
  const cartillaRepaso = `${PREFIJO[materia]}-${grado}`;
  const temas = useCarga(async () => (grado ? temasRepaso(cartillaRepaso) : []), `repasos-${cartillaRepaso}`);
  const [tema, setTema] = useState(repasoPedido()?.[2] ?? '');

  const [juego, setJuego] = useState(() => (opciones.some((o) => o.valor === pedidoDeSala()) ? pedidoDeSala() : ''));
  const [hasta, setHasta] = useState('');
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [estado, setEstado] = useState<{ enviando?: boolean; error?: string; sinJuego?: string; listo?: string }>({});
  const hoy = hoyCo();
  const forma = useRef<HTMLFormElement>(null);

  const fechasRapidas = [
    { etiqueta: 'Para mañana', fecha: sumarDiasIso(hoy, 1) },
    { etiqueta: 'Para el viernes', fecha: proximoViernesIso(hoy) },
    { etiqueta: 'Próxima semana', fecha: sumarDiasIso(hoy, 7) },
  ];

  // Si llegó desde la Sala de juegos, se muestra el formulario con el juego ya elegido.
  useEffect(() => {
    if (pedidoDeSala()) forma.current?.scrollIntoView({ block: 'center' });
  }, []);

  const alternarExtra = (id: string) => {
    setExtraIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const todosExtrasSeleccionados =
    otrosMismoGrado.length > 0 && otrosMismoGrado.every((g) => extraIds.includes(g.id));

  const alternarTodosExtras = () => {
    setExtraIds(todosExtrasSeleccionados ? [] : otrosMismoGrado.map((g) => g.id));
  };

  const gruposDestino = [grupo, ...otrosMismoGrado.filter((g) => extraIds.includes(g.id))];
  const nombresDestino =
    gruposDestino.length === 1
      ? grupo.nombre
      : `${gruposDestino.slice(0, -1).map((g) => g.nombre).join(', ')} y ${gruposDestino[gruposDestino.length - 1].nombre}`;

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    if (clase === 'juego' ? !juego : !tema) return setEstado({ sinJuego: clase === 'juego' ? 'Elija el juego que van a jugar en casa.' : 'Elija el tema que van a repasar en casa.' });
    const [cartilla, mision] = juego.split('/');
    const nombreTema = temas.datos?.find((t) => t.id === tema)?.nombre ?? 'Repaso';
    const etiquetaJuego = clase === 'repaso' ? `Repaso de ${nombreTema}` : (opciones.find((o) => o.valor === juego)?.etiqueta ?? mision);
    setEstado({ enviando: true });
    const resultados = await Promise.allSettled(
      gruposDestino.map((g) => (clase === 'repaso' ? asignarRepaso(g.id, nombreTema.slice(0, 80), cartillaRepaso, tema, hasta || null) : asignarTarea(g.id, cartilla, mision, hasta || null))),
    );
    const exitosos = gruposDestino.filter((_, idx) => resultados[idx].status === 'fulfilled');
    const fallidos = gruposDestino.filter((_, idx) => resultados[idx].status === 'rejected');

    if (exitosos.length === 0) {
      const primerError = resultados.find((r): r is PromiseRejectedResult => r.status === 'rejected')?.reason;
      setEstado({ error: textoAccion(primerError) });
      return;
    }

    if (exitosos.some((g) => g.id === grupo.id)) {
      alListo();
    }

    const textoExitos =
      exitosos.length === 1
        ? `Listo: «${etiquetaJuego}» quedó de tarea.`
        : `Listo: «${etiquetaJuego}» quedó de tarea en ${exitosos.slice(0, -1).map((g) => g.nombre).join(', ')} y ${exitosos[exitosos.length - 1].nombre}.`;

    setJuego('');
    setTema('');
    setHasta('');
    setExtraIds([]);

    if (fallidos.length > 0) {
      setEstado({
        listo: textoExitos,
        error: `No se pudo dejar en ${fallidos.map((g) => g.nombre).join(', ')}. Intente de nuevo desde ese grupo.`,
      });
    } else {
      setEstado({ listo: textoExitos });
    }
  };

  return (
    <form ref={forma} className="dejar-tarea panel__relleno" id="dejar-tarea" onSubmit={enviar} noValidate>
      <h3 className="h3">Dejar una tarea</h3>
      {grado && opciones.length > 0 && (
        <>
          <div className="tarea-rapidas" role="group" aria-label="Qué dejar de tarea">
            {(['repaso', 'juego'] as const).map((k) => (
              <button key={k} type="button" className="tarea-chip" aria-pressed={clase === k} onClick={() => { setClase(k); setEstado({}); }}>
                {k === 'repaso' ? 'Repaso de un tema' : 'Juego de la cartilla'}
              </button>
            ))}
          </div>
          <p className="meta">
            Repaso de un tema: preguntas cortas · Juego de la cartilla: un juego del tema.
          </p>
        </>
      )}
      {clase === 'repaso' && grado ? (
        <>
          <div className="tarea-rapidas" role="group" aria-label="Materia">
            {MATERIAS.map((m) => (
              <button key={m} type="button" className="tarea-chip" aria-pressed={materia === m} onClick={() => { setMateria(m); setTema(''); }}>
                {m}
              </button>
            ))}
          </div>
          <CampoOpciones id="tarea-tema" etiqueta="Tema" valor={tema} alCambiar={(v) => { setTema(v); setEstado({}); }} opciones={(temas.datos ?? []).map((t) => ({ valor: t.id, etiqueta: t.nombre }))} vacio={temas.error ? 'No se pudieron cargar los temas' : 'Elija un tema'} error={estado.sinJuego} />
        </>
      ) : (
        <CampoOpciones id="tarea-juego" etiqueta="Juego" valor={juego} alCambiar={(v) => { setJuego(v); setEstado({}); }} opciones={opciones} vacio="Elija un juego" error={estado.sinJuego} />
      )}
      <div className="campo">
        <label htmlFor="tarea-hasta">Fecha de entrega (si quiere)</label>
        <input id="tarea-hasta" type="date" value={hasta} min={hoy} onChange={(e) => setHasta(e.target.value)} />
        <div className="tarea-rapidas" role="group" aria-label="Fechas rápidas de entrega">
          {fechasRapidas.map((op) => {
            const activo = hasta === op.fecha;
            return (
              <button
                key={op.etiqueta}
                type="button"
                className="tarea-chip"
                aria-pressed={activo}
                onClick={() => setHasta(activo ? '' : op.fecha)}
              >
                {op.etiqueta}
              </button>
            );
          })}
        </div>
      </div>
      {otrosMismoGrado.length > 0 && (
        <div className="tarea-grupos-extra">
          <p className="tarea-grupos-extra__titulo">También dejarla en otros grupos de {grupo.grado}</p>
          <div className="tarea-rapidas" role="group" aria-label={`Otros grupos de ${grupo.grado}`}>
            {otrosMismoGrado.map((g) => {
              const activo = extraIds.includes(g.id);
              return (
                <button
                  key={g.id}
                  type="button"
                  className="tarea-chip"
                  aria-pressed={activo}
                  onClick={() => alternarExtra(g.id)}
                >
                  {g.nombre}
                </button>
              );
            })}
            {otrosMismoGrado.length > 1 && (
              <button
                type="button"
                className="tarea-chip"
                aria-pressed={todosExtrasSeleccionados}
                onClick={alternarTodosExtras}
              >
                Todos los de {grupo.grado}
              </button>
            )}
          </div>
        </div>
      )}
      <p className="meta">
        {clase === 'repaso'
          ? `Los niños de ${nombresDestino} lo verán en Tareas, con unas ocho preguntas cortas, y usted verá cuántas acertó cada uno a la primera.`
          : `Al entrar, los niños de ${nombresDestino} verán esta tarea y podrán jugarla de una vez.`}
      </p>
      <div className="acciones">
        <Boton variante="primario" tipo="submit" icono="lista" disabled={sinRed || estado.enviando}>
          {estado.enviando ? 'Dejando la tarea…' : 'Dejar la tarea'}
        </Boton>
      </div>
      {sinRed && <p className="meta">Necesita internet.</p>}
      {estado.error && <p className="mensaje mensaje--error" role="alert">{estado.error}</p>}
      {estado.listo && <p role="status">{estado.listo}</p>}
    </form>
  );
}
