// Sección del docente para "Mi día y buzón de familias" (ficha docs/fichas/mi-dia-y-buzon.md):
// configura una sola vez el horario y los uniformes de lunes a viernes tocando dibujos SVG,
// publica novedades con marca de cambio importante, revisa quién leyó cada novedad y responde
// los mensajes privados del buzón. Si falta la migración 021, avisa con amabilidad y no falla.
import { useEffect, useState, type FormEvent } from 'react';
import './miDia.css';
import { Boton, Encabezado, HojaLateral, Panel, TableroWidgets, Vacio, Widget } from './base';
import { Cargado, Confirmar, textoAccion, useCarga, useTitulo } from './comun';
import { cargarGrupos, cargarNinos, hoyCo, type GrupoDoc, type Nino } from './docente';
import { ConCortina, fechaCorta } from './docenteComun';
import {
  archivarNovedad,
  cargarPanelMiDia,
  guardarCalendario,
  publicarNovedad,
  responderMensaje,
  type NovedadConLecturas,
} from './miDia';
import {
  calendarioInicial,
  DIAS_ESCOLARES,
  fechaHoraCo,
  formatearHoraCo,
  type DiaHorario,
  type MensajeBuzon,
} from '../horarioEscolar';
import { infoUniforme, UNIFORMES, UniformeSvg, type TipoUniforme } from '../UniformeSvg';

type Pestana = 'horario' | 'novedades' | 'buzon';

const LETRA_DIA: Record<number, string> = { 1: 'L', 2: 'M', 3: 'X', 4: 'J', 5: 'V' };

function horaCorta(h: string): string {
  return h.slice(0, 5);
}

/** Estado sin grupos: los mismos 4 widgets en ejemplo apagado + botón Crear grupo. */
function MiDiaSinGrupos() {
  const ejemplo = calendarioInicial();
  return (
    <>
      <Encabezado titulo="Mi día y buzón" ilustracion="mi-dia" />
      <TableroWidgets label="Mi día y buzón (ejemplo)">
        <Widget
          cols={6}
          ilustracion="mi-dia"
          icono="buzon"
          arteGrande
          titulo="Activa Mi día y buzón"
          linea="Crea tu grupo para definir horario, uniformes y mensajes."
          pie={
            <Boton variante="primario" icono="crear" ruta="/docente/grupos">
              Crear grupo
            </Boton>
          }
        />
        <Widget cols={3} icono="reloj" titulo="Horario" linea="Lunes a viernes" className="midia-widget--apagado">
          <div className="midia-mini-semana" aria-hidden="true">
            {ejemplo.map((d) => (
              <div key={d.dia_semana} className="midia-mini-dia">
                <strong>{LETRA_DIA[d.dia_semana] ?? d.dia_semana}</strong>
                <span>{horaCorta(d.hora_entrada)}</span>
              </div>
            ))}
          </div>
        </Widget>
        <Widget cols={3} icono="mochila" titulo="Uniforme" linea="Diario y educación física" className="midia-widget--apagado">
          <div className="midia-mini-semana" aria-hidden="true">
            {ejemplo.map((d) => (
              <div key={d.dia_semana} className="midia-mini-dia">
                <strong>{LETRA_DIA[d.dia_semana] ?? d.dia_semana}</strong>
                <UniformeSvg tipo={d.uniforme} tamano={28} />
              </div>
            ))}
          </div>
        </Widget>
        <Widget cols={3} icono="buzon" titulo="Buzón" dato={0} linea="Mensajes pendientes" className="midia-widget--apagado" />
        <Widget cols={3} icono="documento" titulo="Novedades" dato={0} linea="Avisos para las familias" className="midia-widget--apagado" />
      </TableroWidgets>
    </>
  );
}

/** Ruta directa /docente/mi-dia: elige grupo si el docente tiene varios y respeta la cortina de privacidad. */
export function PaginaMiDiaDocente({ sinRed }: { sinRed: boolean }) {
  useTitulo('Mi día y buzón');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const [elegidoId, setElegidoId] = useState('');
  const lista = grupos.datos ?? [];
  const grupo = lista.find((g) => g.id === elegidoId) ?? lista[0];
  const todos = useCarga(
    () => (grupo ? cargarNinos(grupo.id) : Promise.resolve([] as Nino[])),
    grupo ? `ninos-${grupo.id}` : 'ninos-vacio',
  );
  const ninos = (todos.datos ?? []).filter((n) => !n.archivado_en);

  if (!grupos.datos) {
    return (
      <>
        <Encabezado titulo="Mi día y buzón" ilustracion="mi-dia" />
        <Cargado carga={grupos}>{() => null}</Cargado>
      </>
    );
  }
  if (!grupo) {
    return <MiDiaSinGrupos />;
  }

  return (
    <ConCortina>
      <PanelMiDia
        grupo={grupo}
        ninos={ninos}
        sinRed={sinRed}
        otrosGrupos={lista.length > 1 ? { lista, activo: grupo.id, alElegir: setElegidoId } : undefined}
      />
    </ConCortina>
  );
}

/** Pantalla completa de "Mi día y buzón" para un grupo específico del docente. */
export function PanelMiDia({
  grupo,
  ninos,
  sinRed,
  volver,
  otrosGrupos,
}: {
  grupo: GrupoDoc;
  ninos: Nino[];
  sinRed: boolean;
  volver?: { ruta: string; etiqueta: string };
  otrosGrupos?: { lista: GrupoDoc[]; activo: string; alElegir: (id: string) => void };
}) {
  useTitulo(`Mi día y buzón · ${grupo.nombre}`);
  const datos = useCarga(() => cargarPanelMiDia(grupo.id), `mi-dia-${grupo.id}`);
  const [hoja, setHoja] = useState<Pestana | null>(null);

  const pendientes = (datos.datos?.mensajes ?? []).filter((m) => m.estado === 'pendiente').length;
  const novedades = datos.datos?.novedades ?? [];
  const semana = mezclarSemana(datos.datos?.calendario ?? []);
  const hoyNum = new Date(`${hoyCo()}T12:00:00`).getDay();
  const diaHoy = semana.find((d) => d.dia_semana === hoyNum) ?? semana[0];
  const infoHoy = diaHoy ? infoUniforme(diaHoy.uniforme) : undefined;

  return (
    <>
      <Encabezado
        titulo={`Mi día · ${grupo.nombre}`}
        volver={volver}
        ilustracion="mi-dia"
      />

      {otrosGrupos && (
        <div className="midia-grupos" role="group" aria-label="Cambiar de grupo">
          {otrosGrupos.lista.map((g) => (
            <Boton
              key={g.id}
              variante={g.id === otrosGrupos.activo ? 'primario' : 'secundario'}
              onClick={() => otrosGrupos.alElegir(g.id)}
            >
              {g.nombre}
            </Boton>
          ))}
        </div>
      )}

      {datos.error ? (
        <Panel>
          <p className="mensaje mensaje--error" role="alert">
            {datos.error}
          </p>
        </Panel>
      ) : datos.datos === undefined ? (
        <Panel>
          <p className="meta">Cargando Mi día y buzón…</p>
        </Panel>
      ) : datos.datos === null ? (
        <TableroWidgets label="Mi día y buzón">
          <Widget
            cols={6}
            ilustracion="mi-dia"
            icono="buzon"
            arteGrande
            titulo="Aún no está activo"
            linea="Esta función se activará pronto en tu colegio."
          />
        </TableroWidgets>
      ) : (
        <>
          <TableroWidgets label="Mi día y buzón">
            <Widget
              cols={3}
              icono="reloj"
              titulo="Horario"
              linea={diaHoy ? `${formatearHoraCo(diaHoy.hora_entrada)} a ${formatearHoraCo(diaHoy.hora_salida)}` : 'Lunes a viernes'}
              alTocar={() => setHoja('horario')}
            >
              <div className="midia-mini-semana">
                {semana.map((d) => (
                  <div
                    key={d.dia_semana}
                    className={`midia-mini-dia${d.dia_semana === hoyNum ? ' midia-mini-dia--hoy' : ''}`}
                  >
                    <strong>{LETRA_DIA[d.dia_semana] ?? d.dia_semana}</strong>
                    <span>{horaCorta(d.hora_entrada)}</span>
                  </div>
                ))}
              </div>
            </Widget>

            <Widget
              cols={3}
              icono="mochila"
              titulo="Uniforme"
              linea={infoHoy ? `Hoy: ${infoHoy.nombre}` : 'Uniforme semanal'}
              alTocar={() => setHoja('horario')}
            >
              <div className="midia-mini-semana">
                {semana.map((d) => (
                  <div
                    key={d.dia_semana}
                    className={`midia-mini-dia${d.dia_semana === hoyNum ? ' midia-mini-dia--hoy' : ''}`}
                  >
                    <strong>{LETRA_DIA[d.dia_semana] ?? d.dia_semana}</strong>
                    <UniformeSvg tipo={d.uniforme} tamano={28} />
                  </div>
                ))}
              </div>
            </Widget>

            <Widget
              cols={3}
              icono="buzon"
              titulo="Buzón"
              dato={pendientes}
              linea={pendientes === 0 ? 'Todo al día' : pendientes === 1 ? 'Mensaje pendiente' : 'Mensajes pendientes'}
              alTocar={() => setHoja('buzon')}
            />

            <Widget
              cols={3}
              icono="documento"
              titulo="Novedades"
              dato={novedades.length}
              linea={novedades[0] ? novedades[0].texto.slice(0, 48) : 'Publicar aviso a familias'}
              alTocar={() => setHoja('novedades')}
            />
          </TableroWidgets>

          {hoja === 'horario' && (
            <HojaLateral
              titulo="Horario y uniformes"
              subtitulo={grupo.nombre}
              ancha
              alCerrar={() => setHoja(null)}
            >
              <SeccionHorario
                grupo={grupo}
                inicial={datos.datos.calendario}
                sinRed={sinRed}
                alGuardar={datos.recargar}
              />
            </HojaLateral>
          )}

          {hoja === 'novedades' && (
            <HojaLateral
              titulo="Novedades"
              subtitulo={grupo.nombre}
              ancha
              alCerrar={() => setHoja(null)}
            >
              <SeccionNovedades
                grupo={grupo}
                ninos={ninos}
                novedades={novedades}
                sinRed={sinRed}
                alCambiar={datos.recargar}
              />
            </HojaLateral>
          )}

          {hoja === 'buzon' && (
            <HojaLateral
              titulo="Buzón"
              subtitulo={grupo.nombre}
              ancha
              alCerrar={() => setHoja(null)}
            >
              <SeccionBuzon
                ninos={ninos}
                mensajes={datos.datos.mensajes}
                sinRed={sinRed}
                alResponder={datos.recargar}
              />
            </HojaLateral>
          )}
        </>
      )}
    </>
  );
}

// ---------------------------------------------------------------- Horario y uniformes

function mezclarSemana(guardados: DiaHorario[]): DiaHorario[] {
  const base = calendarioInicial();
  return base.map((b) => guardados.find((g) => g.dia_semana === b.dia_semana) ?? b);
}

function SeccionHorario({
  grupo,
  inicial,
  sinRed,
  alGuardar,
}: {
  grupo: GrupoDoc;
  inicial: DiaHorario[];
  sinRed: boolean;
  alGuardar: () => void;
}) {
  const [dias, setDias] = useState<DiaHorario[]>(() => mezclarSemana(inicial));
  const [entGeneral, setEntGeneral] = useState(() => dias[0]?.hora_entrada ?? '07:00');
  const [salGeneral, setSalGeneral] = useState(() => dias[0]?.hora_salida ?? '12:00');
  const [estado, setEstado] = useState<{ guardando?: boolean; ok?: string; error?: string }>({});

  useEffect(() => {
    const mezclados = mezclarSemana(inicial);
    setDias(mezclados);
    if (mezclados[0]) {
      setEntGeneral(mezclados[0].hora_entrada);
      setSalGeneral(mezclados[0].hora_salida);
    }
  }, [inicial]);

  const cambiarDia = (diaNum: number, cambio: Partial<DiaHorario>) => {
    setDias((prev) => prev.map((d) => (d.dia_semana === diaNum ? { ...d, ...cambio } : d)));
    setEstado({});
  };

  const aplicarATodos = () => {
    if (salGeneral <= entGeneral) {
      setEstado({ error: 'La hora de salida debe ir después de la hora de entrada.' });
      return;
    }
    setDias((prev) => prev.map((d) => ({ ...d, hora_entrada: entGeneral, hora_salida: salGeneral })));
    setEstado({ ok: 'Se aplicó el mismo horario de lunes a viernes, así que ahora toque Guardar horario y uniformes para confirmarlo.' });
  };

  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    const malo = dias.find((d) => d.hora_salida <= d.hora_entrada);
    if (malo) {
      const nombre = DIAS_ESCOLARES.find((x) => x.dia === malo.dia_semana)?.nombre ?? 'ese día';
      setEstado({ error: `En ${nombre} la hora de salida debe ser después de la hora de entrada.` });
      return;
    }
    setEstado({ guardando: true });
    try {
      await guardarCalendario(grupo.id, dias);
      setEstado({ ok: 'Listo: el horario y los uniformes de la semana quedaron guardados para que las familias los vean cada mañana.' });
      alGuardar();
    } catch (err) {
      setEstado({ error: textoAccion(err) });
    }
  };

  return (
    <form className="midia-form" onSubmit={guardar} noValidate>
      <Panel titulo="Horario general (opcional)">
        <p className="sec">
          Si el grupo entra y sale a la misma hora toda la semana, escriba el horario aquí una sola vez y aplíquelo a todos los días, aunque luego puede ajustar un día aparte si hace falta.
        </p>
        <div className="midia-general">
          <div className="campo">
            <label htmlFor="hora-gen-entrada">Entrada</label>
            <input id="hora-gen-entrada" type="time" value={entGeneral} onChange={(e) => setEntGeneral(e.target.value)} />
          </div>
          <div className="campo">
            <label htmlFor="hora-gen-salida">Salida</label>
            <input id="hora-gen-salida" type="time" value={salGeneral} onChange={(e) => setSalGeneral(e.target.value)} />
          </div>
          <div className="midia-general__aplicar">
            <Boton ancho onClick={aplicarATodos}>
              Aplicar de lunes a viernes
            </Boton>
          </div>
        </div>
      </Panel>

      <Panel titulo="Uniforme y horario por día">
        <p className="sec">
          Toque el dibujo del uniforme que corresponde cada día de la semana para que las familias lo vean automáticamente cada mañana.
        </p>
        <div className="midia-dias">
          {DIAS_ESCOLARES.map(({ dia, nombre }) => {
            const fila = dias.find((d) => d.dia_semana === dia) ?? {
              dia_semana: dia,
              hora_entrada: '07:00',
              hora_salida: '12:00',
              uniforme: 'diario' as TipoUniforme,
            };
            const info = infoUniforme(fila.uniforme);
            return (
              <div key={dia} className="midia-dia" data-dia-semana={dia}>
                <div className="midia-dia__cabeza">
                  <span className="midia-dia__nombre">{nombre}</span>
                  <span className="meta">
                    {info.nombre} · {formatearHoraCo(fila.hora_entrada)} a {formatearHoraCo(fila.hora_salida)}
                  </span>
                </div>
                <div className="midia-dia__horas">
                  <div className="campo">
                    <label htmlFor={`ent-${dia}`}>Entrada</label>
                    <input
                      id={`ent-${dia}`}
                      type="time"
                      value={fila.hora_entrada}
                      onChange={(e) => cambiarDia(dia, { hora_entrada: e.target.value })}
                    />
                  </div>
                  <div className="campo">
                    <label htmlFor={`sal-${dia}`}>Salida</label>
                    <input
                      id={`sal-${dia}`}
                      type="time"
                      value={fila.hora_salida}
                      onChange={(e) => cambiarDia(dia, { hora_salida: e.target.value })}
                    />
                  </div>
                </div>
                <div className="midia-uniformes" role="group" aria-label={`Uniforme de ${nombre}`}>
                  {UNIFORMES.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      className="midia-uniforme-btn"
                      aria-pressed={fila.uniforme === u.id}
                      onClick={() => cambiarDia(dia, { uniforme: u.id })}
                    >
                      <UniformeSvg tipo={u.id} tamano={44} />
                      <span>{u.corto}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <Boton variante="primario" tipo="submit" ancho disabled={sinRed || estado.guardando}>
          {sinRed ? 'Necesita internet' : estado.guardando ? 'Guardando…' : 'Guardar horario y uniformes'}
        </Boton>
        {estado.error && (
          <p className="mensaje mensaje--error" role="alert">
            {estado.error}
          </p>
        )}
        {estado.ok && (
          <p className="mensaje mensaje--ok" role="status">
            {estado.ok}
          </p>
        )}
      </Panel>
    </form>
  );
}

// ---------------------------------------------------------------- Novedades del muro

function SeccionNovedades({
  grupo,
  ninos,
  novedades,
  sinRed,
  alCambiar,
}: {
  grupo: GrupoDoc;
  ninos: Nino[];
  novedades: NovedadConLecturas[];
  sinRed: boolean;
  alCambiar: () => void;
}) {
  const [texto, setTexto] = useState('');
  const [esCambio, setEsCambio] = useState(false);
  const [fecha, setFecha] = useState(hoyCo);
  const [estado, setEstado] = useState<{ enviando?: boolean; ok?: string; error?: string }>({});
  const [abiertaId, setAbiertaId] = useState('');
  const [errorArchivo, setErrorArchivo] = useState('');

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    if (!texto.trim()) {
      setEstado({ error: 'Escriba primero el aviso que quiere compartir con las familias.' });
      return;
    }
    setEstado({ enviando: true });
    try {
      await publicarNovedad(grupo.id, texto, esCambio, fecha);
      setTexto('');
      setEsCambio(false);
      setFecha(hoyCo());
      setEstado({ ok: 'La novedad ya quedó publicada en el muro del grupo.' });
      alCambiar();
    } catch (err) {
      setEstado({ error: textoAccion(err) });
    }
  };

  return (
    <>
      <Panel titulo="Publicar una novedad">
        <form className="formulario midia-form" onSubmit={enviar} noValidate>
          <div className="campo">
            <label htmlFor="novedad-texto">Aviso para las familias</label>
            <textarea
              id="novedad-texto"
              rows={3}
              maxLength={500}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Ejemplo: Mañana salimos a las 11:00 a. m. por reunión de docentes."
            />
          </div>
          <div className="campo">
            <label htmlFor="novedad-fecha">Fecha del aviso</label>
            <input id="novedad-fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>
          <label className="midia-cambio-check">
            <input type="checkbox" checked={esCambio} onChange={(e) => setEsCambio(e.target.checked)} />
            <span>Marcar como cambio importante (se resalta en rojo para las familias)</span>
          </label>
          <Boton variante="primario" tipo="submit" ancho disabled={sinRed || estado.enviando}>
            {sinRed ? 'Necesita internet' : estado.enviando ? 'Publicando…' : 'Publicar novedad'}
          </Boton>
          {estado.error && (
            <p className="mensaje mensaje--error" role="alert">
              {estado.error}
            </p>
          )}
          {estado.ok && (
            <p className="mensaje mensaje--ok" role="status">
              {estado.ok}
            </p>
          )}
        </form>
      </Panel>

      <Panel titulo="Novedades publicadas y lecturas" filas>
        {novedades.length === 0 ? (
          <div className="panel__relleno">
            <Vacio
              titulo="Todavía no hay novedades"
              texto="Cuando publique un aviso aparecerá aquí, y podrá tocarlo para ver qué familias ya confirmaron lectura."
            />
          </div>
        ) : (
          <ul className="lista">
            {novedades.map((n) => {
              const abierta = abiertaId === n.id;
              const leidos = n.lecturas
                .map((l) => ({
                  id: l.estudiante_id,
                  apodo: ninos.find((x) => x.id === l.estudiante_id)?.apodo ?? 'Estudiante',
                  leida_en: l.leida_en,
                }));
              const leidosIds = new Set(n.lecturas.map((l) => l.estudiante_id));
              const faltan = ninos.filter((x) => !leidosIds.has(x.id));
              return (
                <li key={n.id} className={n.es_cambio ? 'midia-novedad midia-novedad--cambio' : 'midia-novedad'}>
                  <button
                    type="button"
                    className="midia-novedad__fila"
                    aria-expanded={abierta}
                    onClick={() => setAbiertaId(abierta ? '' : n.id)}
                  >
                    <span className="midia-novedad__cuerpo">
                      {n.es_cambio && <span className="midia-etiqueta-cambio">Cambio importante</span>}
                      <span className="midia-novedad__texto">{n.texto}</span>
                      <span className="meta">{fechaCorta(n.fecha)}</span>
                    </span>
                    <span className="midia-novedad__cuenta">
                      {leidos.length} de {ninos.length}
                      <span className="meta"> leyeron</span>
                    </span>
                  </button>
                  {abierta && (
                    <div className="midia-novedad__detalle">
                      <p>
                        <strong>Ya confirmaron lectura ({leidos.length}):</strong>
                      </p>
                      {leidos.length === 0 ? (
                        <p className="meta">Todavía ninguna familia ha confirmado la lectura de este aviso.</p>
                      ) : (
                        <ul className="midia-lecturas-lista">
                          {leidos.map((l) => (
                            <li key={l.id}>
                              <span>{l.apodo}</span>
                              <span className="meta">{fechaHoraCo(l.leida_en)}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {faltan.length > 0 && (
                        <p className="meta">
                          <strong>Faltan por leer:</strong> {faltan.map((x) => x.apodo).join(', ')}
                        </p>
                      )}
                      <Confirmar
                        etiqueta="Archivar novedad"
                        pregunta="¿Archivar esta novedad? Dejará de mostrarse a las familias, aunque su registro no se borra."
                        si="Sí, archivar"
                        disabled={sinRed}
                        alConfirmar={() => {
                          setErrorArchivo('');
                          void archivarNovedad(n.id).then(alCambiar, (err) => setErrorArchivo(textoAccion(err)));
                        }}
                      />
                      {errorArchivo && (
                        <p className="mensaje mensaje--error" role="alert">
                          {errorArchivo}
                        </p>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </>
  );
}

// ---------------------------------------------------------------- Buzón privado del docente

function SeccionBuzon({
  ninos,
  mensajes,
  sinRed,
  alResponder,
}: {
  ninos: Nino[];
  mensajes: MensajeBuzon[];
  sinRed: boolean;
  alResponder: () => void;
}) {
  return (
    <Panel titulo="Bandeja privada del buzón" filas>
      <p className="meta panel__relleno">
        Los mensajes que Goma no pudo resolver con las preguntas frecuentes llegan aquí de forma privada, porque cada familia solo ve los mensajes de su propio niño y sus respuestas.
      </p>
      {mensajes.length === 0 ? (
        <div className="panel__relleno">
          <Vacio
            titulo="Su buzón está al día"
            texto="Todavía no han llegado mensajes de las familias de este grupo, pero apenas una familia le escriba lo verá aquí."
          />
        </div>
      ) : (
        <ul className="lista">
          {mensajes.map((m) => (
            <FilaMensaje
              key={m.id}
              m={m}
              apodo={ninos.find((x) => x.id === m.estudiante_id)?.apodo ?? 'Familia'}
              sinRed={sinRed}
              alResponder={alResponder}
            />
          ))}
        </ul>
      )}
    </Panel>
  );
}

function FilaMensaje({
  m,
  apodo,
  sinRed,
  alResponder,
}: {
  m: MensajeBuzon;
  apodo: string;
  sinRed: boolean;
  alResponder: () => void;
}) {
  const [resp, setResp] = useState(m.respuesta ?? '');
  const [editando, setEditando] = useState(m.estado === 'pendiente');
  const [estado, setEstado] = useState<{ enviando?: boolean; error?: string; ok?: string }>({});

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    if (!resp.trim()) {
      setEstado({ error: 'Escriba su respuesta antes de enviarla a la familia.' });
      return;
    }
    setEstado({ enviando: true });
    try {
      await responderMensaje(m.id, resp);
      setEditando(false);
      setEstado({ ok: 'Respuesta enviada a la familia.' });
      alResponder();
    } catch (err) {
      setEstado({ error: textoAccion(err) });
    }
  };

  return (
    <li className="midia-msg">
      <div className="midia-msg__cabeza">
        <strong>Familia de {apodo}</strong>
        <span className={`etiqueta ${m.estado === 'respondido' ? 'etiqueta--ok' : 'etiqueta--aviso'}`}>
          {m.estado === 'respondido' ? 'Respondido' : 'Pendiente'}
        </span>
      </div>
      <p className="meta">
        Enviado el {fechaHoraCo(m.creado)}
        {m.fuera_horario ? ' · Llegó fuera del horario escolar' : ''}
      </p>
      <p className="midia-msg__texto">{m.mensaje}</p>

      {m.respuesta && !editando && (
        <div className="midia-msg__resp">
          <p>
            <strong>Su respuesta:</strong> {m.respuesta}
          </p>
          {m.respondido_en && <p className="meta">Respondido el {fechaHoraCo(m.respondido_en)}</p>}
        </div>
      )}

      {!editando ? (
        <div>
          <Boton onClick={() => setEditando(true)}>Editar respuesta</Boton>
        </div>
      ) : (
        <form className="midia-buzon-resp" onSubmit={enviar} noValidate>
          <label htmlFor={`resp-${m.id}`} className="meta">
            Respuesta privada para la familia de {apodo}
          </label>
          <textarea
            id={`resp-${m.id}`}
            rows={3}
            maxLength={1000}
            value={resp}
            onChange={(e) => setResp(e.target.value)}
            placeholder="Escriba aquí su respuesta…"
          />
          <div className="acciones">
            <Boton variante="primario" tipo="submit" disabled={sinRed || estado.enviando}>
              {sinRed ? 'Necesita internet' : estado.enviando ? 'Enviando…' : 'Enviar respuesta'}
            </Boton>
            {m.respuesta && (
              <Boton variante="texto" onClick={() => setEditando(false)}>
                Cancelar
              </Boton>
            )}
          </div>
          {estado.error && (
            <p className="mensaje mensaje--error" role="alert">
              {estado.error}
            </p>
          )}
          {estado.ok && (
            <p className="mensaje mensaje--ok" role="status">
              {estado.ok}
            </p>
          )}
        </form>
      )}
    </li>
  );
}
