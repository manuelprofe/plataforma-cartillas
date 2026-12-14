// Refuerzo y recuperación por niño y lista de refuerzos abiertos en el grupo.
// Se sincroniza con la nube a través de `apoyoEscolar.ts` y funciona también sin conexión.
// Nunca muestra puestos, puntajes ni comparaciones entre niños.
import { useMemo, useState, type FormEvent } from 'react';
import './registro.css';
import './apoyoEscolar.css';
import { Boton, Panel } from './base';
import type { GrupoDoc, Nino, Paquete } from './docente';
import { hoyCo } from './docente';
import { Cara, fechaCorta } from './docenteComun';
import { Icono } from './Icono';
import {
  leerPeriodos,
  MATERIAS_SUGERIDAS,
  periodoActual,
} from './registro';
import {
  actualizarEstadoRefuerzo,
  crearRefuerzo,
  ESTADOS_REFUERZO,
  ETIQUETA_ESTADO_REFUERZO,
  MAX_ACTIVIDAD_APOYO,
  MAX_QUE_REFORZAR,
  useEstadoApoyo,
  useRefuerzosAbiertosGrupo,
  useRefuerzosNino,
  type EstadoRefuerzo,
  type Refuerzo,
} from './apoyoEscolar';

const PERIODOS = [1, 2, 3, 4] as const;

function claseInsigniaEstado(estado: EstadoRefuerzo): string {
  if (estado === 'superado') return 'reg-insignia reg-insignia--ok';
  if (estado === 'en_curso') return 'reg-insignia apoyo-insignia--curso';
  return 'reg-insignia reg-insignia--aviso';
}

// ---------------------------------------------------------------- Por niño (en FilaNino)

export function RefuerzoNino({
  estudianteId,
  grupoId,
  apodo,
  materiaInicial,
}: {
  estudianteId: string;
  grupoId: string;
  apodo: string;
  materiaInicial: string;
}) {
  const refuerzos = useRefuerzosNino(estudianteId);
  const estadoSync = useEstadoApoyo();
  const abiertos = refuerzos.filter((r) => r.estado !== 'superado').length;

  const materiaSugerida = useMemo(
    () =>
      (MATERIAS_SUGERIDAS as readonly string[]).includes(materiaInicial)
        ? materiaInicial
        : MATERIAS_SUGERIDAS[0],
    [materiaInicial],
  );
  const periodoSugerido = useMemo(() => periodoActual(leerPeriodos()), []);

  const [mostrarForm, setMostrarForm] = useState(false);
  const [materiaSel, setMateriaSel] = useState<string>(materiaSugerida);
  const [otraMateria, setOtraMateria] = useState('');
  const [periodo, setPeriodo] = useState<number>(periodoSugerido);
  const [queReforzar, setQueReforzar] = useState('');
  const [actividadApoyo, setActividadApoyo] = useState('');
  const [fechaCompromiso, setFechaCompromiso] = useState(() => hoyCo());
  const [estado, setEstado] = useState<EstadoRefuerzo>('pendiente');
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null);

  const prefijoId = `ref-${estudianteId}`;

  const alGuardar = (e: FormEvent) => {
    e.preventDefault();
    const materiaFinal = materiaSel === '__otra__' ? otraMateria.trim() : materiaSel;
    try {
      crearRefuerzo({
        estudiante_id: estudianteId,
        grupo_id: grupoId,
        materia: materiaFinal,
        periodo,
        que_reforzar: queReforzar,
        actividad_apoyo: actividadApoyo,
        fecha_compromiso: fechaCompromiso,
        estado,
      });
      setQueReforzar('');
      setActividadApoyo('');
      setEstado('pendiente');
      setMostrarForm(false);
      setAviso({
        ok: true,
        texto:
          estadoSync.modoRefuerzos === 'local'
            ? `Refuerzo guardado para ${apodo} en este aparato porque el respaldo en la nube no responde en este momento.`
            : estadoSync.modoRefuerzos === 'sin-red'
              ? `Refuerzo guardado para ${apodo} en este aparato, y subirá solo a la nube cuando vuelva la señal.`
              : `Refuerzo guardado para ${apodo}, y se está respaldando en su cuenta docente.`,
      });
    } catch (err) {
      setAviso({
        ok: false,
        texto: err instanceof Error ? err.message : 'No se pudo guardar el refuerzo, así que revise los campos e intente de nuevo.',
      });
    }
  };

  const cambiarEstado = (item: Refuerzo, nuevo: EstadoRefuerzo) => {
    if (item.estado === nuevo) return;
    actualizarEstadoRefuerzo(item.id, nuevo);
    setAviso({
      ok: true,
      texto:
        estadoSync.modoRefuerzos === 'sin-red'
          ? `El refuerzo de ${item.materia} quedó marcado como ${ETIQUETA_ESTADO_REFUERZO[nuevo].toLowerCase()} en este aparato y subirá solo al volver la señal.`
          : `El refuerzo de ${item.materia} quedó marcado como ${ETIQUETA_ESTADO_REFUERZO[nuevo].toLowerCase()}.`,
    });
  };

  return (
    <section className="apoyo-bloque" aria-label={`Refuerzo y recuperación de ${apodo}`}>
      <div className="apoyo-bloque__cabeza">
        <span className="apoyo-bloque__titulo">
          <Icono nombre="registro" tam={18} />
          Refuerzo y recuperación
        </span>
        <span className={abiertos > 0 ? 'reg-insignia reg-insignia--aviso' : 'reg-insignia'}>
          {abiertos === 0
            ? 'Sin abiertos'
            : abiertos === 1
              ? '1 abierto'
              : `${abiertos} abiertos`}
        </span>
      </div>

      <p className="meta">
        {estadoSync.modoRefuerzos === 'local'
          ? 'La tabla de refuerzos en la nube no responde en este momento, así que sus registros siguen guardándose en este aparato bajo su cuenta docente sin interrumpir su trabajo.'
          : estadoSync.modoRefuerzos === 'sin-red' || estadoSync.refuerzosPorSubir > 0
            ? 'Estos registros se sincronizan con la nube bajo su cuenta docente, y lo que anote sin señal queda guardado aquí para subir solo cuando regrese internet.'
            : 'Estos registros se guardan en la nube bajo su cuenta docente para consultarlos desde cualquier aparato, y también funcionan sin señal.'}
      </p>

      <div>
        <Boton
          variante="secundario"
          icono={mostrarForm ? 'cerrar' : 'crear'}
          onClick={() => {
            setMostrarForm((v) => !v);
            setAviso(null);
          }}
        >
          {mostrarForm ? 'Ocultar formulario' : 'Registrar refuerzo'}
        </Boton>
      </div>

      {mostrarForm && (
        <form className="apoyo-form" onSubmit={alGuardar} noValidate>
          <div className="apoyo-fila-doble">
            <div className="campo">
              <label htmlFor={`${prefijoId}-materia`}>Materia</label>
              <select
                id={`${prefijoId}-materia`}
                value={materiaSel}
                onChange={(e) => setMateriaSel(e.target.value)}
              >
                {MATERIAS_SUGERIDAS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
                <option value="__otra__">Otra materia…</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor={`${prefijoId}-periodo`}>Periodo</label>
              <select
                id={`${prefijoId}-periodo`}
                value={String(periodo)}
                onChange={(e) => setPeriodo(Number(e.target.value))}
              >
                {PERIODOS.map((p) => (
                  <option key={p} value={String(p)}>
                    Periodo {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {materiaSel === '__otra__' && (
            <div className="campo">
              <label htmlFor={`${prefijoId}-otra-materia`}>Nombre de la materia</label>
              <input
                id={`${prefijoId}-otra-materia`}
                type="text"
                maxLength={60}
                value={otraMateria}
                placeholder="Por ejemplo, Religión o Convivencia"
                onChange={(e) => setOtraMateria(e.target.value)}
              />
            </div>
          )}

          <div className="campo">
            <label htmlFor={`${prefijoId}-que`}>Qué se va a reforzar</label>
            <input
              id={`${prefijoId}-que`}
              type="text"
              maxLength={MAX_QUE_REFORZAR}
              value={queReforzar}
              placeholder="Escriba una frase corta sobre el aprendizaje por fortalecer"
              onChange={(e) => setQueReforzar(e.target.value)}
            />
            <span className="meta apoyo-contador">
              {queReforzar.length} / {MAX_QUE_REFORZAR} caracteres
            </span>
          </div>

          <div className="campo">
            <label htmlFor={`${prefijoId}-actividad`}>Actividad o apoyo</label>
            <textarea
              id={`${prefijoId}-actividad`}
              className="apoyo-textarea"
              rows={2}
              maxLength={MAX_ACTIVIDAD_APOYO}
              value={actividadApoyo}
              placeholder="Indique la guía, práctica en clase o acompañamiento acordado"
              onChange={(e) => setActividadApoyo(e.target.value)}
            />
            <span className="meta apoyo-contador">
              {actividadApoyo.length} / {MAX_ACTIVIDAD_APOYO} caracteres
            </span>
          </div>

          <div className="campo">
            <label htmlFor={`${prefijoId}-fecha`}>Fecha de compromiso</label>
            <input
              id={`${prefijoId}-fecha`}
              type="date"
              value={fechaCompromiso}
              onChange={(e) => setFechaCompromiso(e.target.value)}
            />
          </div>

          <div className="campo">
            <span className="apoyo-etiqueta-campo" id={`${prefijoId}-estado-label`}>
              Estado
            </span>
            <div
              className="apoyo-estados"
              role="group"
              aria-labelledby={`${prefijoId}-estado-label`}
            >
              {ESTADOS_REFUERZO.map((est) => (
                <button
                  key={est}
                  type="button"
                  className="apoyo-estado-btn"
                  aria-pressed={estado === est}
                  onClick={() => setEstado(est)}
                >
                  {ETIQUETA_ESTADO_REFUERZO[est]}
                </button>
              ))}
            </div>
          </div>

          <div className="apoyo-acciones">
            <Boton variante="primario" tipo="submit" icono="marca">
              Guardar refuerzo
            </Boton>
            <Boton
              variante="texto"
              onClick={() => {
                setMostrarForm(false);
                setAviso(null);
              }}
            >
              Cancelar
            </Boton>
          </div>
        </form>
      )}

      {aviso && (
        <p
          className={`mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'}`}
          role={aviso.ok ? 'status' : 'alert'}
        >
          {aviso.texto}
        </p>
      )}

      {refuerzos.length > 0 ? (
        <ul className="apoyo-lista">
          {refuerzos.map((item) => (
            <li key={item.id} className="apoyo-item">
              <div className="apoyo-item__cabeza">
                <strong>
                  {item.materia} · Periodo {item.periodo}
                </strong>
                <span className={claseInsigniaEstado(item.estado)}>
                  {ETIQUETA_ESTADO_REFUERZO[item.estado]}
                </span>
              </div>
              <p className="apoyo-item__texto">{item.que_reforzar}</p>
              <p className="meta">Apoyo: {item.actividad_apoyo}</p>
              <p className="meta apoyo-item__fecha">
                <Icono nombre="calendario" tam={16} />
                Compromiso: {fechaCorta(item.fecha_compromiso)}
              </p>
              <div
                className="apoyo-estados"
                role="group"
                aria-label={`Cambiar estado del refuerzo de ${item.materia} para ${apodo}`}
              >
                {ESTADOS_REFUERZO.map((est) => (
                  <button
                    key={est}
                    type="button"
                    className="apoyo-estado-btn"
                    aria-pressed={item.estado === est}
                    onClick={() => cambiarEstado(item, est)}
                  >
                    {ETIQUETA_ESTADO_REFUERZO[est]}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="meta">
          Todavía no hay refuerzos registrados para {apodo}, así que puede agregar uno cuando acuerde una actividad de apoyo.
        </p>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- Lista del grupo (en Grupo)

export function RefuerzosGrupo({
  grupo,
  ninos,
  paquete,
  soloLectura = false,
}: {
  grupo: GrupoDoc;
  ninos: Nino[];
  paquete: Paquete;
  soloLectura?: boolean;
}) {
  const ids = useMemo(() => ninos.map((n) => n.id), [ninos]);
  const abiertos = useRefuerzosAbiertosGrupo(grupo.id, ids);
  const estadoSync = useEstadoApoyo();

  // Agrupa por niño conservando el orden alfabético de la lista del grupo, sin puestos ni comparaciones.
  const porNino = useMemo(() => {
    const mapa = new Map<string, Refuerzo[]>();
    for (const r of abiertos) {
      const lista = mapa.get(r.estudiante_id) ?? [];
      lista.push(r);
      mapa.set(r.estudiante_id, lista);
    }
    return ninos
      .filter((n) => mapa.has(n.id))
      .map((n) => ({
        nino: n,
        items: (mapa.get(n.id) ?? []).sort((a, b) =>
          a.fecha_compromiso.localeCompare(b.fecha_compromiso),
        ),
      }));
  }, [abiertos, ninos]);

  return (
    <Panel
      titulo="Refuerzo y recuperación"
      fin={
        porNino.length > 0 ? (
          <span className="reg-insignia reg-insignia--aviso">
            {porNino.length === 1 ? '1 niño' : `${porNino.length} niños`}
          </span>
        ) : undefined
      }
    >
      <p className="meta">
        {estadoSync.modoRefuerzos === 'local'
          ? `Aquí ve quiénes tienen un refuerzo abierto en ${grupo.nombre} para acompañar su proceso sin comparaciones, respaldados temporalmente en este aparato mientras vuelve la nube.`
          : estadoSync.modoRefuerzos === 'sin-red' || estadoSync.refuerzosPorSubir > 0
            ? `Aquí ve quiénes tienen un refuerzo abierto en ${grupo.nombre} para acompañar su proceso sin comparaciones, con cambios pendientes que subirán solos en cuanto regrese la señal.`
            : `Aquí ve quiénes tienen un refuerzo abierto en ${grupo.nombre} para acompañar su proceso sin comparaciones, sincronizados en la nube bajo su cuenta docente.`}
      </p>

      {porNino.length === 0 ? (
        <p className="sec">
          Ningún niño de este grupo tiene refuerzos abiertos en este momento, y cuando registre uno desde las opciones de cada niño aparecerá aquí para hacerle seguimiento.
        </p>
      ) : (
        <ul className="apoyo-grupo-lista">
          {porNino.map(({ nino, items }) => (
            <li key={nino.id} className="apoyo-grupo-nino">
              <div className="apoyo-grupo-nino__cabeza">
                <Cara paquete={paquete} avatar={nino.avatar} className="cara-d--32" />
                <strong className="nino__apodo">{nino.apodo}</strong>
              </div>
              <ul className="apoyo-lista">
                {items.map((item) => (
                  <li key={item.id} className="apoyo-item">
                    <div className="apoyo-item__cabeza">
                      <strong>
                        {item.materia} · Periodo {item.periodo}
                      </strong>
                      <span className={claseInsigniaEstado(item.estado)}>
                        {ETIQUETA_ESTADO_REFUERZO[item.estado]}
                      </span>
                    </div>
                    <p className="apoyo-item__texto">{item.que_reforzar}</p>
                    <p className="meta">Apoyo: {item.actividad_apoyo}</p>
                    <p className="meta apoyo-item__fecha">
                      <Icono nombre="calendario" tam={16} />
                      Compromiso: {fechaCorta(item.fecha_compromiso)}
                    </p>
                    {!soloLectura && (
                      <div
                        className="apoyo-estados"
                        role="group"
                        aria-label={`Actualizar estado del refuerzo de ${item.materia} para ${nino.apodo}`}
                      >
                        {ESTADOS_REFUERZO.map((est) => (
                          <button
                            key={est}
                            type="button"
                            className="apoyo-estado-btn"
                            aria-pressed={item.estado === est}
                            onClick={() => actualizarEstadoRefuerzo(item.id, est)}
                          >
                            {ETIQUETA_ESTADO_REFUERZO[est]}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
