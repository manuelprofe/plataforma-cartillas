// Pantallas de la familia: "Mi día" y "Buzón de familias" (ficha docs/fichas/mi-dia-y-buzon.md).
// Se cargan bajo demanda desde Familia.tsx para no sumar peso a la portada del niño.
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { SpeakerHigh, WifiSlash } from '@phosphor-icons/react';
import './miDia.css';
import { activarAudio, callar, decir, sonar } from '../audio';
import { rutaCartilla } from '../cartillas';
import { dibujo } from '../marca';
import { hayNube } from '../perfiles';
import { INVITADO } from '../progreso';
import { infoUniforme, UniformeSvg } from '../UniformeSvg';
import {
  actualizarCacheMiDia,
  estaSinInternet,
  leerMiDiaEnCache,
  miDia as cargarMiDia,
  useEstadoConexion,
} from './datosFamilia';
import {
  ahoraColombia,
  DIAS_ESCOLARES,
  estadoHorarioEscolar,
  fechaHoraCo,
  fechaEnFrase, fechaLargaCo,
  formatearHoraCo,
  NOMBRE_DIA,
  normalizarTexto,
  proximoDiaEscolar,
  type DatosMiDiaFamilia,
  type MensajeBuzon,
  type TemaPlaneado,
} from '../horarioEscolar';

interface PreguntaFrecuente {
  id: string;
  pregunta: string;
  palabras: string[];
  respuesta: string;
}

interface ContenidoBuzon {
  saludo: string;
  sinCoincidencia: string;
  preguntas: PreguntaFrecuente[];
}

let promesaFaq: Promise<ContenidoBuzon> | null = null;
function cargarFaq(): Promise<ContenidoBuzon> {
  return (promesaFaq ??= fetch(`${import.meta.env.BASE_URL}goma/buzon-familias.json`)
    .then((r) => (r.ok ? (r.json() as Promise<ContenidoBuzon>) : Promise.reject(new Error(`HTTP ${r.status}`))))
    .catch((e) => {
      promesaFaq = null;
      throw e;
    }));
}

function buscarPreguntas(lista: PreguntaFrecuente[], consulta: string): PreguntaFrecuente[] {
  const tokens = normalizarTexto(consulta)
    .split(/[^a-z0-9ñ]+/)
    .filter((p) => p.length > 2)
    .map((p) => (p.length > 5 ? p.replace(/(es|s)$/, '') : p));
  if (!tokens.length) return [];
  return lista
    .map((item) => {
      const claves = normalizarTexto(item.palabras.join(' '));
      const preg = normalizarTexto(item.pregunta);
      const resp = normalizarTexto(item.respuesta);
      const puntos = tokens.reduce(
        (acc, tok) => acc + (claves.includes(tok) ? 3 : 0) + (preg.includes(tok) ? 2 : 0) + (resp.includes(tok) ? 1 : 0),
        0,
      );
      return { item, puntos };
    })
    .filter((x) => x.puntos > 0)
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, 3)
    .map((x) => x.item);
}

/** Carga títulos legibles de los temas de una cartilla desde su índice de materiales, si existe. */
async function nombresTemas(cartillaId: string): Promise<Record<string, string>> {
  try {
    const r = await fetch(`${rutaCartilla(cartillaId)}materiales/indice.json`);
    if (!r.ok) return {};
    const d = (await r.json()) as { temas?: { id: string; nombre: string; titulo?: string }[] };
    return Object.fromEntries(
      (d.temas ?? []).map((t) => [t.id, t.titulo ? `${t.nombre} · ${t.titulo}` : t.nombre]),
    );
  } catch {
    return {};
  }
}

export function VistaMiDiaBuzon({
  vista,
  estudianteId,
  apodo,
  cartillaId,
  idiomaVoz,
  datosEjemplo,
  ocultarAvisoOffline = false,
  modoNino = false,
  entre,
}: {
  vista: 'mi-dia' | 'buzon';
  estudianteId: string;
  apodo: string;
  cartillaId: string;
  idiomaVoz: string;
  /** Datos locales de respaldo cuando todavía no hay conexión o migración aplicada. */
  datosEjemplo?: DatosMiDiaFamilia;
  /** Si el contenedor padre ya muestra el aviso "Sin internet: viendo lo último guardado". */
  ocultarAvisoOffline?: boolean;
  /** Cuando se abre desde la Casa del niño: usa tono infantil y oculta acciones de adultos. */
  modoNino?: boolean;
  /** Lo que va justo debajo del uniforme (en la familia, las tareas). */
  entre?: ReactNode;
}) {
  const sinTarjeta = estudianteId === INVITADO;
  const conexion = useEstadoConexion(estudianteId);
  const [estado, setEstado] = useState<{
    cargando: boolean;
    datos: DatosMiDiaFamilia | null | undefined;
    error: string;
    esEjemplo: boolean;
    desdeCache: boolean;
  }>(() => {
    const cache = leerMiDiaEnCache(estudianteId);
    if (cache) {
      return {
        cargando: false,
        datos: cache.datos,
        error: '',
        esEjemplo: cache.esEjemplo,
        desdeCache: estaSinInternet(),
      };
    }
    const modoEjemploInicial = Boolean(datosEjemplo && (sinTarjeta || !hayNube));
    return {
      cargando: !sinTarjeta && hayNube && !estaSinInternet(),
      datos: modoEjemploInicial ? datosEjemplo : undefined,
      error: '',
      esEjemplo: modoEjemploInicial,
      desdeCache: false,
    };
  });
  const [titulos, setTitulos] = useState<Record<string, string>>({});
  const [version, setVersion] = useState(0);

  useEffect(() => callar, []);

  useEffect(() => {
    let vivo = true;
    const cache = leerMiDiaEnCache(estudianteId);
    if (cache) {
      setEstado((e) => ({
        ...e,
        cargando: false,
        datos: cache.datos,
        error: '',
        esEjemplo: cache.esEjemplo,
        desdeCache: estaSinInternet(),
      }));
    } else if (!sinTarjeta && hayNube && !estaSinInternet()) {
      setEstado((e) => ({ ...e, cargando: true, error: '', esEjemplo: false, desdeCache: false }));
    }

    void cargarMiDia(estudianteId, cartillaId)
      .then((res) => {
        if (!vivo) return;
        const datosFinales = res.esEjemplo && datosEjemplo ? datosEjemplo : res.datos;
        if (res.esEjemplo && datosEjemplo) {
          actualizarCacheMiDia(estudianteId, datosEjemplo, true);
        }
        setEstado({
          cargando: false,
          datos: datosFinales,
          error: '',
          esEjemplo: res.esEjemplo,
          desdeCache: Boolean(res.desdeCache),
        });
      })
      .catch(() => {
        if (!vivo) return;
        const respaldo = leerMiDiaEnCache(estudianteId);
        if (respaldo) {
          setEstado({
            cargando: false,
            datos: respaldo.datos,
            error: '',
            esEjemplo: respaldo.esEjemplo,
            desdeCache: true,
          });
          return;
        }
        if (datosEjemplo && (sinTarjeta || !hayNube)) {
          setEstado({
            cargando: false,
            datos: datosEjemplo,
            error: '',
            esEjemplo: true,
            desdeCache: true,
          });
          return;
        }
        setEstado({
          cargando: false,
          datos: undefined,
          error: 'No pudimos cargar los datos del colegio en este momento, así que revise su conexión e intente de nuevo.',
          esEjemplo: false,
          desdeCache: false,
        });
      });
    return () => {
      vivo = false;
    };
  }, [estudianteId, cartillaId, sinTarjeta, version, datosEjemplo, conexion.sinInternet]);

  const cartillaParaTemas = estado.datos?.cartilla_id || cartillaId;
  useEffect(() => {
    if (!estado.datos?.temas?.length) return;
    let vivo = true;
    void nombresTemas(cartillaParaTemas).then((mapa) => vivo && setTitulos(mapa));
    return () => {
      vivo = false;
    };
  }, [cartillaParaTemas, estado.datos?.temas?.length]);

  const alActualizarDatos = (cambio: (prev: DatosMiDiaFamilia) => DatosMiDiaFamilia) => {
    setEstado((prev) => {
      if (!prev.datos) return prev;
      const nuevos = cambio(prev.datos);
      actualizarCacheMiDia(estudianteId, nuevos, prev.esEjemplo);
      return { ...prev, datos: nuevos };
    });
  };

  const mostrarBannerOffline = !ocultarAvisoOffline && (conexion.sinInternet || estado.desdeCache);

  if (vista === 'mi-dia') {
    return (
      <>
        {mostrarBannerOffline && (
          <div className="aviso-sin-internet" role="status" aria-live="polite" style={{ marginBottom: 14 }}>
            <WifiSlash size={22} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
            <div className="aviso-sin-internet__txt">
              <strong>Sin internet: viendo lo último guardado</strong>
              <span>Apenas vuelva la señal se actualizarán los avisos y el horario del grupo.</span>
            </div>
          </div>
        )}
        <MiDiaFamilia
        estudianteId={estudianteId}
        apodo={apodo}
        idiomaVoz={idiomaVoz}
        sinTarjeta={sinTarjeta}
        esEjemplo={estado.esEjemplo}
        cargando={estado.cargando}
        datos={estado.datos}
        error={estado.error}
        titulos={titulos}
        modoNino={modoNino}
        entre={entre}
        alReintentar={() => setVersion((v) => v + 1)}
        alMarcarLeida={(id) =>
          alActualizarDatos((d) => ({
            ...d,
            novedades: d.novedades.map((n) =>
              n.id === id ? { ...n, leida: true, leida_en: new Date().toISOString() } : n,
            ),
          }))
        }
      />
      </>
    );
  }

  return (
    <>
      {mostrarBannerOffline && (
        <div className="aviso-sin-internet" role="status" aria-live="polite" style={{ marginBottom: 14 }}>
          <WifiSlash size={22} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
          <div className="aviso-sin-internet__txt">
            <strong>Sin internet: viendo lo último guardado</strong>
            <span>Cuando vuelva la señal podrá enviar nuevos mensajes al docente.</span>
          </div>
        </div>
      )}
      <BuzonFamilia
        estudianteId={estudianteId}
        idiomaVoz={idiomaVoz}
        sinTarjeta={sinTarjeta}
        esEjemplo={estado.esEjemplo}
        cargando={estado.cargando}
        datos={estado.datos}
        error={estado.error}
        alNuevoMensaje={(msg) =>
          alActualizarDatos((d) => ({
            ...d,
            mensajes: [msg, ...d.mensajes],
          }))
        }
      />
    </>
  );
}

// ---------------------------------------------------------------- Mi día

function nombreTema(t: TemaPlaneado, titulos: Record<string, string>): string {
  // Los dos temas del ejemplo no están en ninguna cartilla; y si faltara el título de uno real, al menos empieza en mayúscula.
  const ejemplo: Record<string, string> = { 'sumas-y-restas-en-la-recta': 'Sumas y restas en la recta', 'silabas-y-palabras-del-salon': 'Sílabas y palabras del salón' };
  const limpio = t.tema_id.replace(/-/g, ' ');
  return titulos[t.tema_id] ?? ejemplo[t.tema_id] ?? limpio.charAt(0).toUpperCase() + limpio.slice(1);
}

function MiDiaFamilia({
  estudianteId,
  apodo,
  idiomaVoz,
  sinTarjeta,
  esEjemplo,
  cargando,
  datos,
  error,
  titulos,
  modoNino = false,
  entre,
  alReintentar,
  alMarcarLeida,
}: {
  estudianteId: string;
  apodo: string;
  idiomaVoz: string;
  sinTarjeta: boolean;
  esEjemplo: boolean;
  cargando: boolean;
  datos: DatosMiDiaFamilia | null | undefined;
  error: string;
  titulos: Record<string, string>;
  modoNino?: boolean;
  entre?: ReactNode;
  alReintentar: () => void;
  alMarcarLeida: (id: string) => void;
}) {
  const ahora = useMemo(() => ahoraColombia(), []);
  const fechaHoy = datos?.fecha ?? ahora.fechaIso;
  const diaHoy = datos?.dia_semana ?? ahora.diaSemana;
  const [diaElegido, setDiaElegido] = useState<number>(diaHoy);
  const [leyendo, setLeyendo] = useState(false);
  const [marcandoId, setMarcandoId] = useState<string | null>(null);
  const [errorLectura, setErrorLectura] = useState('');

  useEffect(() => {
    setDiaElegido(diaHoy);
  }, [diaHoy]);

  const calendario = datos?.calendario ?? [];
  const filaElegida = calendario.find((c) => c.dia_semana === diaElegido) ?? null;
  const siguienteDia = !filaElegida && diaElegido === diaHoy ? proximoDiaEscolar(calendario, diaHoy) : null;
  const filaVisible = filaElegida ?? siguienteDia;
  const esHoy = diaElegido === diaHoy;
  const esDescansoHoy = esHoy && !filaElegida && calendario.length > 0;
  const uniforme = filaVisible ? infoUniforme(filaVisible.uniforme) : null;

  const leerEnVozAlta = () => {
    activarAudio();
    sonar('toque');
    if (leyendo) {
      callar();
      setLeyendo(false);
      return;
    }
    const partes: string[] = [`Hola, soy Goma. Hoy es ${fechaEnFrase(fechaHoy)}.`];
    if (filaVisible && uniforme) {
      if (esDescansoHoy) {
        const nomSig = (NOMBRE_DIA[filaVisible.dia_semana] ?? 'el próximo día').toLowerCase();
        partes.push(
          `Hoy no hay jornada escolar, y para el ${nomSig} toca ${uniforme.nombre.toLowerCase()}, con entrada a las ${formatearHoraCo(filaVisible.hora_entrada)} y salida a las ${formatearHoraCo(filaVisible.hora_salida)}`,
        );
      } else {
        const prefijo = esHoy ? 'Hoy' : `El ${(NOMBRE_DIA[filaVisible.dia_semana] ?? '').toLowerCase()}`;
        partes.push(
          `${prefijo} toca ${uniforme.nombre.toLowerCase()}, porque la entrada es a las ${formatearHoraCo(filaVisible.hora_entrada)} y la salida a las ${formatearHoraCo(filaVisible.hora_salida)}`,
        );
      }
    }
    if (datos?.temas.length) {
      const listaTemas = datos.temas.map((t) => nombreTema(t, titulos)).join(', ');
      partes.push(`En clase están viendo ${listaTemas}.`);
    }
    if (datos?.novedades.length) {
      for (const n of datos.novedades) {
        partes.push(n.es_cambio ? `Atención, hay un cambio importante: ${n.texto}.` : `Novedad del docente: ${n.texto}.`);
      }
    } else if (datos) {
      partes.push('Por ahora no hay novedades nuevas del docente.');
    }
    setLeyendo(true);
    decir(partes.join(' '), idiomaVoz || 'es-CO', () => setLeyendo(false));
  };

  const confirmarLectura = async (novedadId: string) => {
    activarAudio();
    setErrorLectura('');
    if (esEjemplo) {
      sonar('acierto');
      alMarcarLeida(novedadId);
      return;
    }
    setMarcandoId(novedadId);
    try {
      const nube = await import('../nube');
      await nube.marcarNovedadLeida(novedadId, estudianteId);
      sonar('acierto');
      alMarcarLeida(novedadId);
    } catch {
      sonar('intenta');
      setErrorLectura('No se pudo guardar la confirmación de lectura, así que revise su conexión e intente de nuevo.');
    } finally {
      setMarcandoId(null);
    }
  };

  return (
    <section className={`fmidia${modoNino ? ' fmidia--nino' : ''}`} aria-label="Mi día">
      <div className="fmidia__tarjeta">
        <p className="fmidia__fecha">{fechaLargaCo(fechaHoy)}</p>
        {datos?.grupo && (
          <p className="fmidia__sub">
            Grupo {datos.grupo} · {apodo}
          </p>
        )}

        {datos && (
          <button
            type="button"
            className="fmidia__goma-voz"
            aria-pressed={leyendo}
            onClick={leerEnVozAlta}
          >
            <img
              src={dibujo('goma-saludar')}
              alt=""
              width="36"
              height="46"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span>{leyendo ? 'Detener a Goma' : 'Goma lee mi día en voz alta'}</span>
          </button>
        )}
      </div>

      {sinTarjeta && !esEjemplo ? (
        <div className="fmidia__tarjeta">
          <p>
            {modoNino
              ? 'Cuando entres con tu tarjeta del colegio, verás aquí tu uniforme, tus horas y los avisos de tu profe.'
              : 'Para ver el uniforme del día, las horas de entrada y salida, los temas de clase y las novedades del docente, primero ingrese con la tarjeta escolar del niño desde la pantalla de inicio.'}
          </p>
        </div>
      ) : !hayNube && !esEjemplo ? (
        <div className="fmidia__tarjeta">
          <p>
            {modoNino
              ? 'Cuando tu colegio se conecte, aquí verás tu uniforme y los avisos del día.'
              : 'Esta copia de la plataforma no está conectada al colegio, así que por ahora Mi día no tiene horario ni novedades activas.'}
          </p>
        </div>
      ) : cargando ? (
        <div className="fmidia__tarjeta">
          <p>Cargando el horario, el uniforme y las novedades de hoy…</p>
        </div>
      ) : error ? (
        <div className="fmidia__tarjeta">
          <p className="fbuzon__error" role="alert">
            {error}
          </p>
          <button
            type="button"
            className="fbuzon__accion"
            onClick={() => {
              activarAudio();
              sonar('toque');
              alReintentar();
            }}
          >
            Volver a intentar
          </button>
        </div>
      ) : datos === null ? (
        <div className="fmidia__tarjeta">
          <p>
            {modoNino
              ? 'Muy pronto tu profe activará tu horario y los avisos del salón aquí.'
              : 'Mi día se mostrará aquí apenas el colegio active el horario del grupo.'}
          </p>
        </div>
      ) : datos ? (
        <>
          <div className="fmidia__tarjeta">
            {calendario.length === 0 ? (
              <p>
                {modoNino
                  ? 'Apenas tu profe guarde el horario del salón, aquí verás tu uniforme de cada día.'
                  : 'El docente todavía no ha configurado el horario ni los uniformes de este grupo, así que apenas los guarde los verá aquí cada mañana.'}
              </p>
            ) : (
              <>
                <div className="fmidia__dias" role="group" aria-label="Elegir día de la semana">
                  {DIAS_ESCOLARES.map((d) => (
                    <button
                      key={d.dia}
                      type="button"
                      className="fmidia__dia-btn"
                      aria-pressed={diaElegido === d.dia}
                      onClick={() => {
                        activarAudio();
                        sonar('toque');
                        setDiaElegido(d.dia);
                        setLeyendo(false);
                        const filaDia = calendario.find((c) => c.dia_semana === d.dia);
                        if (filaDia) {
                          const uniDia = infoUniforme(filaDia.uniforme);
                          decir(
                            `${d.nombre}. ${uniDia.nombre}. Entrada ${formatearHoraCo(filaDia.hora_entrada)}, salida ${formatearHoraCo(filaDia.hora_salida)}.`,
                            idiomaVoz || 'es-CO',
                          );
                        } else {
                          decir(d.nombre, idiomaVoz || 'es-CO');
                        }
                      }}
                    >
                      <span>{d.corto}</span>
                    </button>
                  ))}
                </div>

                {esDescansoHoy && filaVisible && (
                  <p className="fmidia__sub">
                    {modoNino
                      ? `Hoy es descanso. Mira lo que toca el ${(NOMBRE_DIA[filaVisible.dia_semana] ?? '').toLowerCase()}:`
                      : `Hoy no hay jornada escolar, pero aquí puede ver lo que toca el ${(NOMBRE_DIA[filaVisible.dia_semana] ?? '').toLowerCase()}:`}
                  </p>
                )}

                {filaVisible && uniforme && (
                  <div className="fmidia__rutina">
                    <div className="fmidia__uniforme-caja">
                      <UniformeSvg tipo={filaVisible.uniforme} tamano={72} />
                    </div>
                    <div className="fmidia__rutina-texto">
                      <h2>{uniforme.nombre}</h2>
                      <p className="fmidia__sub">{uniforme.descripcion}</p>
                      <span className="fmidia__horas">
                        Entrada: {formatearHoraCo(filaVisible.hora_entrada)} · Salida: {formatearHoraCo(filaVisible.hora_salida)}
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {entre}

          {datos.temas.length > 0 && (
            <div className="fmidia__tarjeta">
              <h2>{modoNino ? 'Lo que vemos en clase' : 'Temas de clase'}</h2>
              {!modoNino && (
                <p className="fmidia__sub">
                  Estos son los temas que el docente tiene en la planeación del grupo para estos días.
                </p>
              )}
              <ul className="fmidia__temas">
                {datos.temas.map((t) => {
                  const nombre = nombreTema(t, titulos);
                  const momento =
                    t.clase1 === fechaHoy || t.clase2 === fechaHoy ? 'Para hoy' : 'En clase esta semana';
                  return (
                    <li key={`${t.cartilla_id}-${t.tema_id}`}>
                      <div className="fmidia__tema-fila">
                        <div className="fmidia__tema-txt">
                          <strong>{nombre}</strong>
                          <span className="fmidia__sub">
                            {modoNino
                              ? momento
                              : t.clase1 === fechaHoy
                                ? 'Planeado para hoy (clase 1)'
                                : t.clase2 === fechaHoy
                                  ? 'Planeado para hoy (clase 2)'
                                  : 'Tema en curso'}
                          </span>
                        </div>
                        {modoNino && (
                          <button
                            type="button"
                            className="fmidia__voz-item"
                            aria-label={`Escuchar tema ${nombre}`}
                            onClick={() => {
                              activarAudio();
                              sonar('toque');
                              decir(`${nombre}. ${momento}.`, idiomaVoz || 'es-CO');
                            }}
                          >
                            <SpeakerHigh size={22} weight="duotone" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="fmidia__tarjeta">
            <h2>{modoNino ? 'Avisos de tu profe' : 'Novedades del muro'}</h2>
            {datos.novedades.length === 0 ? (
              <p>
                {modoNino
                  ? 'Hoy no hay avisos nuevos de tu profe.'
                  : 'Por ahora no hay novedades publicadas para el grupo, así que cuando el docente comparta un aviso o un cambio de rutina lo verá aquí.'}
              </p>
            ) : (
              <ul className="fmidia__novedades">
                {datos.novedades.map((n) => (
                  <li
                    key={n.id}
                    className={n.es_cambio ? 'fmidia__novedad fmidia__novedad--cambio' : 'fmidia__novedad'}
                    data-cambio={n.es_cambio ? 'si' : 'no'}
                  >
                    <div className="fmidia__novedad-cabeza">
                      <div style={{ flex: 1, minWidth: 0 }}>
                        {n.es_cambio && <span className="fmidia__badge-cambio">Cambio importante</span>}
                        <p className="fmidia__novedad-texto">{n.texto}</p>
                        <p className="fmidia__sub">{fechaLargaCo(n.fecha)}</p>
                      </div>
                      <button
                        type="button"
                        className="fmidia__voz-item"
                        aria-label="Escuchar aviso"
                        onClick={() => {
                          activarAudio();
                          sonar('toque');
                          decir(
                            `${n.es_cambio ? 'Cambio importante. ' : ''}${n.texto}`,
                            idiomaVoz || 'es-CO',
                          );
                        }}
                      >
                        <SpeakerHigh size={22} weight="duotone" aria-hidden="true" />
                      </button>
                    </div>
                    {!modoNino &&
                      (n.leida ? (
                        <p className="fmidia__leida">
                          Lectura confirmada{n.leida_en ? ` · ${fechaHoraCo(n.leida_en)}` : ''}
                        </p>
                      ) : (
                        <button
                          type="button"
                          className="fmidia__confirmar-btn"
                          disabled={marcandoId === n.id}
                          onClick={() => void confirmarLectura(n.id)}
                        >
                          {marcandoId === n.id ? 'Confirmando…' : 'Confirmar lectura'}
                        </button>
                      ))}
                  </li>
                ))}
              </ul>
            )}
            {errorLectura && (
              <p className="fbuzon__error" role="alert">
                {errorLectura}
              </p>
            )}
          </div>
        </>
      ) : null}
      {!datos && entre}
    </section>
  );
}

// ---------------------------------------------------------------- Buzón de familias

function BuzonFamilia({
  estudianteId,
  idiomaVoz,
  sinTarjeta,
  esEjemplo,
  cargando,
  datos,
  error,
  alNuevoMensaje,
}: {
  estudianteId: string;
  idiomaVoz: string;
  sinTarjeta: boolean;
  esEjemplo: boolean;
  cargando: boolean;
  datos: DatosMiDiaFamilia | null | undefined;
  error: string;
  alNuevoMensaje: (m: MensajeBuzon) => void;
}) {
  const [faq, setFaq] = useState<ContenidoBuzon | null>(null);
  const [consulta, setConsulta] = useState('');
  const [abiertaFaq, setAbiertaFaq] = useState('');
  const [mostrarForm, setMostrarForm] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState('');
  const [avisoEnvio, setAvisoEnvio] = useState<{ texto: string; auto?: boolean } | null>(null);

  useEffect(() => {
    let vivo = true;
    void cargarFaq().then((d) => vivo && setFaq(d), () => undefined);
    return () => {
      vivo = false;
    };
  }, []);

  const resultados = useMemo(
    () => (faq && consulta.trim() ? buscarPreguntas(faq.preguntas, consulta) : []),
    [faq, consulta],
  );
  const sinRespuestaGoma = Boolean(faq && consulta.trim().length >= 3 && resultados.length === 0);

  const horarioEstado = useMemo(
    () => estadoHorarioEscolar(datos?.calendario ?? []),
    [datos?.calendario],
  );

  const abrirFormConConsulta = () => {
    activarAudio();
    sonar('toque');
    if (!mensaje.trim() && consulta.trim()) setMensaje(consulta.trim());
    setMostrarForm(true);
  };

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    activarAudio();
    const limpio = mensaje.trim();
    if (!limpio) {
      sonar('intenta');
      setErrorEnvio('Escriba primero su mensaje para el docente.');
      return;
    }
    setErrorEnvio('');
    setAvisoEnvio(null);
    if (esEjemplo) {
      sonar('acierto');
      const respuestaAuto = horarioEstado.fueraHorario ? horarioEstado.mensajeAuto : null;
      const mensajeLocal: MensajeBuzon = {
        id: `demo-buzon-${Date.now()}`,
        mensaje: limpio,
        estado: 'pendiente',
        fuera_horario: horarioEstado.fueraHorario,
        respuesta_automatica: respuestaAuto,
        respuesta: null,
        creado: new Date().toISOString(),
        respondido_en: null,
      };
      alNuevoMensaje(mensajeLocal);
      setMensaje('');
      setConsulta('');
      setAvisoEnvio(
        mensajeLocal.fuera_horario && respuestaAuto
          ? { texto: respuestaAuto, auto: true }
          : { texto: 'Su mensaje de ejemplo quedó guardado en esta vista previa del canal privado con el docente.' },
      );
      return;
    }
    setEnviando(true);
    try {
      const nube = await import('../nube');
      const creado = await nube.enviarMensajeBuzon(estudianteId, limpio);
      const respuestaAuto =
        creado.respuesta_automatica ?? (horarioEstado.fueraHorario ? horarioEstado.mensajeAuto : null);
      const mensajeFinal: MensajeBuzon = {
        ...creado,
        fuera_horario: creado.fuera_horario || horarioEstado.fueraHorario,
        respuesta_automatica: respuestaAuto,
      };
      sonar('acierto');
      alNuevoMensaje(mensajeFinal);
      setMensaje('');
      setConsulta('');
      setAvisoEnvio(
        mensajeFinal.fuera_horario && respuestaAuto
          ? { texto: respuestaAuto, auto: true }
          : { texto: 'Su mensaje ya llegó a la bandeja privada del docente, quien le responderá dentro de la jornada escolar.' },
      );
    } catch {
      sonar('intenta');
      setErrorEnvio('No pudimos enviar su mensaje en este momento, así que revise la conexión e intente de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  const puedeEscribir = (esEjemplo || (!sinTarjeta && hayNube)) && Boolean(datos);

  return (
    <section className="fmidia" aria-label="Buzón de familias">
      <div className="fmidia__tarjeta">
        <div className="fbuzon__goma-cabeza">
          <img
            src={dibujo('goma-saludar')}
            alt=""
            width="48"
            height="61"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div>
            <h2>Pregúntele primero a Goma</h2>
            <p className="fmidia__sub">
              {faq?.saludo ?? 'Cargando las dudas frecuentes de Goma…'}
            </p>
          </div>
        </div>

        <div className="fbuzon__campo">
          <label htmlFor="buzon-buscar">¿Qué necesita saber?</label>
          <input
            id="buzon-buscar"
            type="search"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Ejemplo: uniforme, horario, tareas, PIN…"
          />
        </div>

        {faq && consulta.trim() ? (
          resultados.length > 0 ? (
            <ul className="fbuzon__lista-faq">
              {resultados.map((p) => (
                <li key={p.id}>
                  <div className="fbuzon__respuesta-goma">
                    <strong>{p.pregunta}</strong>
                    <p>{p.respuesta}</p>
                    <button
                      type="button"
                      className="fbuzon__accion fbuzon__accion--claro"
                      onClick={() => {
                        activarAudio();
                        sonar('toque');
                        decir(`${p.pregunta} ${p.respuesta}`, idiomaVoz || 'es-CO');
                      }}
                    >
                      Escuchar respuesta de Goma
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : sinRespuestaGoma ? (
            <div className="fbuzon__respuesta-goma" role="status">
              <p>{faq.sinCoincidencia}</p>
            </div>
          ) : null
        ) : faq ? (
          <ul className="fbuzon__lista-faq">
            {faq.preguntas.map((p) => {
              const abierta = abiertaFaq === p.id;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    className="fbuzon__faq-btn"
                    aria-expanded={abierta}
                    onClick={() => {
                      activarAudio();
                      sonar('toque');
                      setAbiertaFaq(abierta ? '' : p.id);
                    }}
                  >
                    {p.pregunta}
                  </button>
                  {abierta && (
                    <div className="fbuzon__respuesta-goma">
                      <p>{p.respuesta}</p>
                      <button
                        type="button"
                        className="fbuzon__accion fbuzon__accion--claro"
                        onClick={() => {
                          activarAudio();
                          sonar('toque');
                          decir(`${p.pregunta} ${p.respuesta}`, idiomaVoz || 'es-CO');
                        }}
                      >
                        Escuchar respuesta de Goma
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        ) : null}

        {!mostrarForm && !sinRespuestaGoma && (
          <button
            type="button"
            className="fbuzon__accion fbuzon__accion--claro"
            onClick={abrirFormConConsulta}
          >
            Mi duda no está aquí, escribirle al docente
          </button>
        )}
      </div>

      {(mostrarForm || sinRespuestaGoma || avisoEnvio) && (
        <div className="fmidia__tarjeta">
          <h2>Mensaje privado al docente</h2>
          {sinTarjeta && !esEjemplo ? (
            <p>
              Para enviar un mensaje privado al docente, ingrese primero con la tarjeta escolar del niño desde la pantalla de inicio.
            </p>
          ) : !hayNube && !esEjemplo ? (
            <p>
              Esta copia de la plataforma no está conectada al colegio, así que el buzón privado no está activo aquí.
            </p>
          ) : cargando ? (
            <p>Preparando el buzón del grupo…</p>
          ) : error ? (
            <p className="fbuzon__error" role="alert">
              {error}
            </p>
          ) : datos === null ? (
            <p>
              El buzón privado con el docente se activará cuando el colegio habilite esta opción; mientras tanto puede consultar las preguntas rápidas de Goma arriba.
            </p>
          ) : puedeEscribir ? (
            <>
              {horarioEstado.fueraHorario && !avisoEnvio && (
                <div className="fbuzon__auto" role="status">
                  <img
                    src={dibujo('goma-senalar')}
                    alt=""
                    width="40"
                    height="46"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <p>
                    En este momento estamos fuera del horario escolar, pero puede dejar su mensaje y el docente le contestará {horarioEstado.cuandoResponden}{horarioEstado.cuandoResponden?.endsWith('.') ? '' : '.'}
                  </p>
                </div>
              )}

              <form className="fmidia" onSubmit={enviar} noValidate>
                <div className="fbuzon__campo">
                  <label htmlFor="buzon-mensaje">Su mensaje para el docente</label>
                  <textarea
                    id="buzon-mensaje"
                    rows={4}
                    maxLength={800}
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    placeholder="Escriba su pregunta o comentario breve (sin correos, datos sensibles ni archivos)…"
                  />
                </div>
                <p className="fmidia__sub">
                  Este mensaje es privado entre su familia y el docente del grupo, por eso nadie más puede verlo y no se reciben archivos ni videos.
                </p>
                <button type="submit" className="fbuzon__accion" disabled={enviando}>
                  {enviando ? 'Enviando mensaje…' : 'Enviar mensaje al docente'}
                </button>
                {errorEnvio && (
                  <p className="fbuzon__error" role="alert">
                    {errorEnvio}
                  </p>
                )}
              </form>

              {avisoEnvio && (
                <div
                  className={avisoEnvio.auto ? 'fbuzon__auto' : 'fbuzon__respuesta-goma'}
                  role="status"
                  data-respuesta-automatica={avisoEnvio.auto ? 'si' : 'no'}
                >
                  {avisoEnvio.auto && (
                    <img
                      src={dibujo('goma-saludar')}
                      alt=""
                      width="40"
                      height="51"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <p>{avisoEnvio.texto}</p>
                </div>
              )}
            </>
          ) : null}
        </div>
      )}

      {puedeEscribir && datos && datos.mensajes.length > 0 && (
        <div className="fmidia__tarjeta">
          <h2>Sus mensajes anteriores</h2>
          <ul className="fbuzon__mensajes">
            {datos.mensajes.map((m) => (
              <li key={m.id} className="fbuzon__msg">
                <span className={m.estado === 'respondido' ? 'fbuzon__estado fbuzon__estado--ok' : 'fbuzon__estado'}>
                  {m.estado === 'respondido' ? 'Respondido por el docente' : 'Esperando respuesta del docente'} · {fechaHoraCo(m.creado)}
                </span>
                <p>{m.mensaje}</p>
                {m.fuera_horario && m.respuesta_automatica && !m.respuesta && (
                  <p className="fmidia__sub" data-respuesta-automatica="si">
                    <strong>Respuesta automática de Goma:</strong> {m.respuesta_automatica}
                  </p>
                )}
                {m.respuesta && (
                  <div className="fbuzon__msg-resp">
                    <p>
                      <strong>Respuesta del docente:</strong> {m.respuesta}
                    </p>
                    {m.respondido_en && <p className="fmidia__sub">{fechaHoraCo(m.respondido_en)}</p>}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
