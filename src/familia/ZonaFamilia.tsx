// Zona sobria de adultos ("Para la familia"): tipografía Outfit, paleta Zona Familia y verde del colegio.
// Contiene 5 pestañas: Mi semana (lunes a viernes con asistencia, tareas hechas y novedades en una sola pantalla),
// Progreso (resumen conservado + modo doble toque para preescolares), Asistencia (periodos 1 a 4 + aviso "hoy no va"),
// Notas (periodos 1 a 4, solo publicadas) y Buzón (canal privado + chat del grupo con normas previas y "Entendido").
// Protegida: se cierra sola al salir de ella o después de 5 minutos sin tocarla, y permite olvidar al niño del aparato.
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowLeft,
  CalendarDots,
  ChartBar,
  ChatsCircle,
  CheckCircle,
  ClipboardText,
  CloudCheck,
  EnvelopeSimple,
  HandTap,
  LockSimple,
  Megaphone,
  PaperPlaneTilt,
  Printer,
  SealCheck,
  ShieldCheck,
  SignOut,
  SpeakerHigh,
  Stop,
  Users,
  WifiSlash,
} from '@phosphor-icons/react';
import { activarAudio, callar, decir, sonar } from '../audio';
import { PuertaAdulto } from '../PuertaAdulto';
import { AyudaFamilia, PausaAcordada } from './Cuidado';
import { ahoraColombia, fechaHoraCo, fechaEnFrase, fechaLargaCo } from '../horarioEscolar';
import { quitarPerfil, tareasDe } from '../perfiles';
import { INVITADO } from '../progreso';
import {
  aceptarNormasChat,
  asistencia as cargarAsistencia,
  avisarAusencia,
  chat as cargarChat,
  combinarTareasEstudiante,
  crearMiDiaEjemplo,
  enviarChat,
  etiquetaMotor,
  guardarDobleToque,
  leerAnuncioEntendido,
  leerDobleToque,
  marcarAnuncioEntendido,
  miSemana as cargarMiSemana,
  MOTIVOS_INASISTENCIA,
  notas as cargarNotas,
  olvidarCacheEstudiante,
  tareasJuego as cargarTareasJuego,
  useEstadoConexion,
  type EstadoChatGrupo,
  type NotaPublicada,
  type ResumenAsistencia,
  type ResumenSemanaFamilia,
  type TareaJuego,
} from './datosFamilia';
import { HojaTareaImprimir } from './HojaTareaImprimir';
import { limpiarMisionEnCurso } from './puenteJuegos';

const VistaMiDiaBuzon = lazy(() =>
  import('./VistaMiDiaBuzon').then((m) => ({ default: m.VistaMiDiaBuzon })),
);

export type PestanaAdulto = 'semana' | 'progreso' | 'asistencia' | 'notas' | 'buzon';

const PERIODOS = [1, 2, 3, 4] as const;
/** La zona de adultos se cierra sola tras 5 minutos sin tocarla para proteger notas, asistencia y buzón. */
const MS_INACTIVIDAD_FAMILIA = 5 * 60_000;

interface Props {
  estudianteId: string;
  apodo: string;
  cartillaId: string;
  idiomaVoz: string;
  ninos: { id: string; apodo: string }[];
  onCambiarNino: (id: string) => void;
  onVolverACasa: () => void;
  /** Se llama después de olvidar al estudiante de este celular para volver a la entrada. */
  onNinoQuitado: () => void;
  /** Renderiza el resumen de progreso conservado de src/Familia.tsx. */
  renderProgreso: () => ReactNode;
}

export function ZonaFamilia({
  estudianteId,
  apodo: apodoDeTarjeta,
  cartillaId,
  idiomaVoz,
  ninos,
  onCambiarNino,
  onVolverACasa,
  onNinoQuitado,
  renderProgreso,
}: Props) {
  // Sin tarjeta no hay nombre: las frases dicen «su niño» en vez de tratar «Sin tarjeta» como un apodo.
  const apodo = apodoDeTarjeta === 'Sin tarjeta' ? 'su niño' : apodoDeTarjeta;
  const [pestana, setPestana] = useState<PestanaAdulto>('semana');
  const [candado, setCandado] = useState<{ titulo: string; seguir: () => void } | null>(null);
  const adultoRef = useRef(false);
  const [dobleToque, setDobleToque] = useState(() => leerDobleToque());
  const [tareaAImprimir, setTareaAImprimir] = useState<TareaJuego | null>(null);
  const [pasoQuitar, setPasoQuitar] = useState<'cerrado' | 'confirmar' | 'pendiente'>('cerrado');
  const [quitando, setQuitando] = useState(false);
  const conexion = useEstadoConexion(estudianteId);
  const idioma = idiomaVoz || 'es-CO';

  const cerrarRef = useRef(onVolverACasa);
  cerrarRef.current = onVolverACasa;
  const ultimoToqueRef = useRef(Date.now());
  const imprimiendoRef = useRef(false);
  const finImpresionRef = useRef<number | undefined>(undefined);

  useEffect(() => callar, [pestana]);
  useEffect(() => {
    setPasoQuitar('cerrado');
    setQuitando(false);
  }, [estudianteId]);

  // Cierre automático de la zona de adultos al salir de ella o tras 5 minutos sin tocarla.
  useEffect(() => {
    let espera = 0;

    const cerrarZona = () => {
      window.clearTimeout(espera);
      callar();
      cerrarRef.current();
    };

    const reprogramar = () => {
      ultimoToqueRef.current = Date.now();
      window.clearTimeout(espera);
      espera = window.setTimeout(cerrarZona, MS_INACTIVIDAD_FAMILIA);
    };

    const alVisibilidad = () => {
      if (document.visibilityState === 'hidden') {
        if (!imprimiendoRef.current) cerrarZona();
        return;
      }
      if (Date.now() - ultimoToqueRef.current >= MS_INACTIVIDAD_FAMILIA) {
        cerrarZona();
      } else {
        reprogramar();
      }
    };

    const alSalirPagina = () => {
      if (!imprimiendoRef.current) cerrarZona();
    };

    const alAntesImprimir = () => {
      imprimiendoRef.current = true;
    };

    const alDespuesImprimir = () => {
      window.clearTimeout(finImpresionRef.current);
      finImpresionRef.current = window.setTimeout(() => {
        imprimiendoRef.current = false;
      }, 600);
      reprogramar();
    };

    reprogramar();

    const eventosActividad = ['pointerdown', 'keydown', 'touchstart', 'input', 'scroll', 'wheel'] as const;
    for (const ev of eventosActividad) {
      window.addEventListener(ev, reprogramar, { passive: true, capture: true });
    }
    document.addEventListener('visibilitychange', alVisibilidad);
    window.addEventListener('pagehide', alSalirPagina);
    window.addEventListener('beforeprint', alAntesImprimir);
    window.addEventListener('afterprint', alDespuesImprimir);

    return () => {
      window.clearTimeout(espera);
      window.clearTimeout(finImpresionRef.current);
      for (const ev of eventosActividad) {
        window.removeEventListener(ev, reprogramar, { capture: true });
      }
      document.removeEventListener('visibilitychange', alVisibilidad);
      window.removeEventListener('pagehide', alSalirPagina);
      window.removeEventListener('beforeprint', alAntesImprimir);
      window.removeEventListener('afterprint', alDespuesImprimir);
    };
  }, []);

  const lanzarImpresion = () => {
    window.clearTimeout(finImpresionRef.current);
    imprimiendoRef.current = true;
    window.print();
    finImpresionRef.current = window.setTimeout(() => {
      imprimiendoRef.current = false;
    }, 1500);
  };

  const ejecutarQuitar = async (descartar: boolean) => {
    if (quitando || estudianteId === INVITADO) return;
    activarAudio();
    sonar('toque');
    setQuitando(true);
    try {
      const resultado = await quitarPerfil(estudianteId, descartar);
      if (resultado === 'pendiente') {
        sonar('intenta');
        setPasoQuitar('pendiente');
        return;
      }
      olvidarCacheEstudiante(estudianteId);
      limpiarMisionEnCurso(estudianteId);
      sonar('acierto');
      setPasoQuitar('cerrado');
      onNinoQuitado();
    } finally {
      setQuitando(false);
    }
  };

  const abrirImpresionTarea = (tarea: TareaJuego) => {
    activarAudio();
    callar();
    sonar('toque');
    setTareaAImprimir(tarea);
  };

  const seleccionarPestana = (nueva: PestanaAdulto) => {
    activarAudio();
    callar();
    sonar('toque');
    setPestana(nueva);
  };

  const enComoVa = pestana === 'progreso' || pestana === 'asistencia' || pestana === 'notas';

  /** Notas, mensajes y avisos son de la familia: piden un adulto una sola vez mientras la zona siga abierta. */
  const conAdulto = (titulo: string, seguir: () => void) => {
    if (adultoRef.current) return seguir();
    activarAudio();
    callar();
    sonar('toque');
    setCandado({ titulo, seguir });
  };

  const alternarDobleToque = () => {
    const siguiente = !dobleToque;
    activarAudio();
    sonar(siguiente ? 'acierto' : 'toque');
    guardarDobleToque(siguiente);
    setDobleToque(siguiente);
  };

  return (
    <div className={`zfamilia${tareaAImprimir ? ' zfamilia--imprimiendo-tarea' : ''}`}>
      <header className="zfamilia__barra">
        <div className="zfamilia__barra-int">
          <button
            type="button"
            className="zfamilia__volver"
            onClick={() => {
              activarAudio();
              callar();
              sonar('toque');
              onVolverACasa();
            }}
          >
            <ArrowLeft size={20} weight="duotone" aria-hidden="true" />
            <span>Volver a la casa</span>
          </button>

          <div style={{ textAlign: 'right', minWidth: 0 }}>
            <h1 className="zfamilia__titulo-barra">Para la familia</h1>
            <p className="zfamilia__sub-barra">{apodoDeTarjeta}</p>
          </div>
        </div>
      </header>

      <main className="zfamilia__cuerpo">
        {conexion.sinInternet && (
          <div className="aviso-sin-internet aviso-sin-internet--familia" role="status" aria-live="polite">
            <WifiSlash size={22} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
            <div className="aviso-sin-internet__txt">
              <strong>Sin internet: viendo lo último guardado</strong>
              <span>
                {conexion.pendientes > 0
                  ? `Hay ${conexion.pendientes === 1 ? '1 actividad jugada' : `${conexion.pendientes} actividades jugadas`} en cola que se enviarán automáticamente al volver la conexión.`
                  : 'Lo que el niño juegue sin señal quedará en cola y se enviará solo cuando vuelva la conexión.'}
              </span>
            </div>
          </div>
        )}

        {!conexion.sinInternet && conexion.recienEnviados > 0 && (
          <div
            className="aviso-sin-internet aviso-sin-internet--familia aviso-sin-internet--ok"
            role="status"
            aria-live="polite"
          >
            <CloudCheck size={22} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
            <div className="aviso-sin-internet__txt">
              <strong>Conexión restablecida</strong>
              <span>
                Ya se enviaron {conexion.recienEnviados === 1 ? 'los resultados de 1 actividad' : `los resultados de ${conexion.recienEnviados} actividades`} que estaban en cola.
              </span>
            </div>
          </div>
        )}

        {ninos.length > 1 && (
          <div className="casa__perfiles" role="group" aria-label="Elegir estudiante">
            {ninos.map((n) => (
              <button
                key={n.id}
                type="button"
                className="casa__perfil-chip"
                style={{ fontFamily: 'var(--f-ui)' }}
                aria-pressed={n.id === estudianteId}
                onClick={() => {
                  activarAudio();
                  callar();
                  sonar('toque');
                  onCambiarNino(n.id);
                }}
              >
                {n.apodo}
              </button>
            ))}
          </div>
        )}

        <div className="zfamilia__pestanas" role="tablist" aria-label="Secciones para la familia">
          <button type="button" role="tab" className="zfamilia__pestana" aria-selected={pestana === 'semana'} onClick={() => seleccionarPestana('semana')}>
            <CalendarDots size={28} weight="duotone" aria-hidden="true" />
            <span>Semana</span>
          </button>
          <button type="button" role="tab" className="zfamilia__pestana" aria-selected={enComoVa} onClick={() => conAdulto('Cómo va', () => seleccionarPestana('progreso'))}>
            <ChartBar size={28} weight="duotone" aria-hidden="true" />
            <span>Cómo va</span>
          </button>
          <button type="button" role="tab" className="zfamilia__pestana" aria-selected={pestana === 'buzon'} onClick={() => conAdulto('Mensajes', () => seleccionarPestana('buzon'))}>
            <ChatsCircle size={28} weight="duotone" aria-hidden="true" />
            <span>Mensajes</span>
          </button>
        </div>

        {enComoVa && (
          <div className="casa__cambio zfamilia__cambio" role="tablist" aria-label="Cómo va">
            {(
              [
                ['progreso', 'Avance'],
                ['asistencia', 'Asistencia'],
                // En transición no se publican notas: su informe es descriptivo y lo entrega el docente.
                ...(cartillaId.endsWith('-0') ? [] : [['notas', 'Notas']]),
              ] as [PestanaAdulto, string][]
            ).map(([id, texto]) => (
              <button key={id} type="button" role="tab" aria-selected={pestana === id} onClick={() => seleccionarPestana(id)}>
                {texto}
              </button>
            ))}
          </div>
        )}

        {pestana === 'semana' && (
          <>
            <HoyNoVa key={estudianteId} estudianteId={estudianteId} apodo={apodo} conAdulto={conAdulto} />
            <Suspense fallback={<p>Cargando el uniforme y el horario…</p>}>
              <VistaMiDiaBuzon
                vista="mi-dia"
                estudianteId={estudianteId}
                apodo={apodo}
                cartillaId={cartillaId}
                idiomaVoz={idioma}
                ocultarAvisoOffline
                entre={<BloqueTareasImprimir estudianteId={estudianteId} onImprimirTarea={abrirImpresionTarea} />}
              />
            </Suspense>
            <details className="zfamilia__card zfamilia__plegable">
              <summary>Día por día</summary>
              <VistaMiSemana
                estudianteId={estudianteId}
                apodo={apodo}
                cartillaId={cartillaId}
                idioma={idioma}
                onImprimirTarea={abrirImpresionTarea}
                onImprimirPagina={lanzarImpresion}
              />
            </details>
          </>
        )}
        {pestana === 'progreso' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="zfamilia__resumen-envoltura">{renderProgreso()}</div>

            <details className="zfamilia__card zfamilia__plegable">
              <summary>Ajustes de este celular</summary>
            <section className="zfamilia__card zfamilia__preferencia" aria-label="Modo de entrada para niños pequeños">
              <div className="zfamilia__preferencia-info">
                <span className="zfamilia__preferencia-ico" aria-hidden="true">
                  <HandTap size={24} weight="duotone" />
                </span>
                <div style={{ minWidth: 0 }}>
                  <h2>Toco para oír, vuelvo a tocar para entrar</h2>
                  <p>
                    Pensado para niños más pequeños que todavía están aprendiendo a reconocer las tarjetas: con el primer toque escuchan el nombre y con el segundo entran.
                  </p>
                </div>
              </div>
              <button
                type="button"
                className={`zfamilia__toggle${dobleToque ? ' zfamilia__toggle--activo' : ''}`}
                aria-pressed={dobleToque}
                onClick={alternarDobleToque}
              >
                <CheckCircle size={20} weight="duotone" aria-hidden="true" />
                <span>{dobleToque ? 'Activado' : 'Desactivado'}</span>
              </button>
            </section>

            <PausaAcordada key={estudianteId} perfil={estudianteId} apodo={apodo} />

            {estudianteId !== INVITADO && (
              <section className="zfamilia__card zfamilia__dispositivo" aria-label="Sesión de este niño en este celular">
                <div className="zfamilia__dispositivo-txt">
                  <h2>Sesión en este celular</h2>
                  <p>
                    Este aparato recuerda a {apodo} para entrar directo sin volver a escribir el PIN; si es un celular prestado o del colegio, puede quitarlo aquí al terminar, ya que esto solo olvida el aparato y no borra nada de su avance.
                  </p>
                </div>
                <button
                  type="button"
                  className="zfamilia__boton-peligro"
                  onClick={() => {
                    activarAudio();
                    sonar('toque');
                    setPasoQuitar('confirmar');
                  }}
                >
                  <SignOut size={20} weight="duotone" aria-hidden="true" />
                  <span>Quitar a este niño de este celular</span>
                </button>
              </section>
            )}
            </details>
          </div>
        )}
        {pestana === 'asistencia' && (
          <VistaAsistencia estudianteId={estudianteId} apodo={apodo} idioma={idioma} />
        )}
        {pestana === 'notas' && (
          <VistaNotas
            estudianteId={estudianteId}
            apodo={apodo}
            idioma={idioma}
            onImprimirPagina={lanzarImpresion}
          />
        )}
        {pestana === 'buzon' && (
          <VistaBuzonYChat
            estudianteId={estudianteId}
            apodo={apodo}
            cartillaId={cartillaId}
            idioma={idioma}
          />
        )}
        <AyudaFamilia onBuzon={() => conAdulto('Mensajes', () => seleccionarPestana('buzon'))} />

        <button
          type="button"
          className="zfamilia__volver zfamilia__volver--pie"
          onClick={() => {
            activarAudio();
            callar();
            sonar('toque');
            onVolverACasa();
          }}
        >
          <ArrowLeft size={20} weight="duotone" aria-hidden="true" />
          <span>Volver a la casa</span>
        </button>

        <p className="zfamilia__proteccion">
          <LockSimple size={16} weight="duotone" aria-hidden="true" />
          <span>Por seguridad, esta zona se cierra sola al salir o después de cinco minutos sin tocarla.</span>
        </p>
      </main>

      {pasoQuitar !== 'cerrado' && estudianteId !== INVITADO && (
        <div
          className="zfamilia__modal"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="titulo-quitar-nino"
        >
          <div className="zfamilia__modal-caja">
            {pasoQuitar === 'confirmar' ? (
              <>
                <h2 id="titulo-quitar-nino">¿Quitar a {apodo} de este celular?</h2>
                <p>
                  Se olvidará su sesión únicamente en este aparato para que nadie más entre sin su tarjeta y su clave, mientras que sus juegos, tareas y calcomanías siguen guardados sin perderse en su cuenta del colegio.
                </p>
                <div className="zfamilia__modal-acciones">
                  <button
                    type="button"
                    className="zfamilia__boton-peligro"
                    disabled={quitando}
                    onClick={() => void ejecutarQuitar(false)}
                  >
                    <SignOut size={20} weight="duotone" aria-hidden="true" />
                    <span>{quitando ? 'Quitando…' : 'Sí, quitar de este celular'}</span>
                  </button>
                  <button
                    type="button"
                    className="zfamilia__volver"
                    disabled={quitando}
                    onClick={() => {
                      activarAudio();
                      sonar('toque');
                      setPasoQuitar('cerrado');
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 id="titulo-quitar-nino">Hay actividades sin subir todavía</h2>
                <p>
                  {apodo} tiene juego guardado en este celular que aún no se ha podido subir a su cuenta, por lo que le recomendamos conectarse a internet primero; si necesita entregar el aparato ahora, puede quitarlo igual y el avance previo de su cuenta seguirá intacto.
                </p>
                <div className="zfamilia__modal-acciones">
                  <button
                    type="button"
                    className="zfamilia__boton-peligro"
                    disabled={quitando}
                    onClick={() => void ejecutarQuitar(true)}
                  >
                    <SignOut size={20} weight="duotone" aria-hidden="true" />
                    <span>{quitando ? 'Quitando…' : 'Quitar y descartar lo pendiente'}</span>
                  </button>
                  <button
                    type="button"
                    className="zfamilia__volver"
                    disabled={quitando}
                    onClick={() => {
                      activarAudio();
                      sonar('toque');
                      setPasoQuitar('cerrado');
                    }}
                  >
                    Esperar y no quitar
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {candado && (
        <PuertaAdulto
          titulo={candado.titulo}
          onCerrar={() => setCandado(null)}
          onListo={() => {
            adultoRef.current = true;
            setCandado(null);
            candado.seguir();
          }}
        />
      )}

      {tareaAImprimir && (
        <HojaTareaImprimir
          tarea={tareaAImprimir}
          apodo={apodo}
          onCerrar={() => setTareaAImprimir(null)}
          onImprimir={lanzarImpresion}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Tareas juego para imprimir en hoja de cuaderno

function BloqueTareasImprimir({
  estudianteId,
  onImprimirTarea,
}: {
  estudianteId: string;
  onImprimirTarea: (tarea: TareaJuego) => void;
}) {
  const [tareas, setTareas] = useState<TareaJuego[]>([]);
  const [cargando, setCargando] = useState(true);
  const [esEjemplo, setEsEjemplo] = useState(false);

  useEffect(() => {
    let vivo = true;
    setCargando(true);
    const reales = estudianteId === INVITADO ? [] : tareasDe(estudianteId);
    void cargarTareasJuego(estudianteId)
      .then((res) => {
        if (!vivo) return;
        // El repaso se hace en pantalla: aquí solo van las que tienen hoja para lápiz.
        setTareas(combinarTareasEstudiante(reales, res.tareas.filter((t) => t.contenido.motor !== 'repaso')));
        setEsEjemplo(res.esEjemplo);
        setCargando(false);
      })
      .catch(() => {
        if (!vivo) return;
        setTareas(combinarTareasEstudiante(reales, []));
        setCargando(false);
      });
    return () => {
      vivo = false;
    };
  }, [estudianteId]);

  return (
    <section className="zfamilia__card zfamilia__card--colegio" aria-label="Tareas para imprimir en hoja de cuaderno">
      <div className="nota__cabeza" style={{ flexWrap: 'wrap' }}>
        <div>
          <h2>Tareas</h2>
          <p>
            Si no hay celular para jugar, imprima la hoja y la resuelve con lápiz.
          </p>
        </div>
      </div>

      {cargando ? (
        <p className="fmidia__sub">Cargando las tareas del grupo…</p>
      ) : tareas.length === 0 ? (
        <p className="nota__pendiente">
          Por ahora no hay tareas con juegos, pero cuando el docente deje una podrá imprimirla aquí como hoja de cuaderno.
        </p>
      ) : (
        <ul className="tareas-imp__lista">
          {tareas.map((t) => (
            <li key={t.id} className={`tareas-imp__fila${t.hecha ? ' tareas-imp__fila--hecha' : ''}`}>
              <div className="tareas-imp__info">
                <div className="tareas-imp__metas">
                  <span className="tareas-imp__chip">{t.materia}</span>
                  <span className="tareas-imp__chip tareas-imp__chip--suave">
                    {t.contenido.motor === 'juego3d' ? (
                      etiquetaMotor(t.contenido.motor)
                    ) : (
                      <>
                        {etiquetaMotor(t.contenido.motor)} · {t.contenido.items.length}{' '}
                        {t.contenido.items.length === 1 ? 'punto' : 'puntos'}
                      </>
                    )}
                  </span>
                  {t.hecha && (
                    <span className="tareas-imp__chip tareas-imp__chip--hecha">
                      <SealCheck size={14} weight="duotone" aria-hidden="true" />
                      <span>Hecha</span>
                    </span>
                  )}
                </div>
                <strong className="tareas-imp__titulo">{t.titulo}</strong>
                {t.tema && <span className="fmidia__sub">{t.tema}</span>}
                {t.hasta && <span className="fmidia__sub">Para el {fechaEnFrase(t.hasta)}</span>}
              </div>
              <button
                type="button"
                className="zfamilia__volver tareas-imp__btn"
                aria-label={`Imprimir tarea ${t.titulo} como hoja de cuaderno`}
                onClick={() => onImprimirTarea(t)}
              >
                <Printer size={20} weight="duotone" aria-hidden="true" />
                <span>Imprimir</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {esEjemplo && (
        <p className="zfamilia__aviso-demo">
          Tareas de ejemplo disponibles para probar la impresión en hoja de cuaderno mientras el colegio activa esta sección.
        </p>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- Mi semana (lunes a viernes)

function VistaMiSemana({
  estudianteId,
  apodo,
  cartillaId,
  idioma,
  onImprimirTarea,
  onImprimirPagina,
}: {
  estudianteId: string;
  apodo: string;
  cartillaId: string;
  idioma: string;
  onImprimirTarea: (tarea: TareaJuego) => void;
  onImprimirPagina: () => void;
}) {
  const [resumen, setResumen] = useState<ResumenSemanaFamilia | null>(null);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [leyendo, setLeyendo] = useState(false);

  useEffect(() => callar, []);

  useEffect(() => {
    let vivo = true;
    setCargando(true);
    setErrorCarga('');
    setLeyendo(false);
    const reales = estudianteId === INVITADO ? [] : tareasDe(estudianteId);
    void cargarMiSemana(estudianteId, cartillaId, reales)
      .then((res) => {
        if (!vivo) return;
        setResumen(res);
        setCargando(false);
      })
      .catch(() => {
        if (!vivo) return;
        setErrorCarga(
          'No pudimos cargar el resumen semanal en este momento, así que revise su conexión e intente de nuevo.',
        );
        setCargando(false);
      });
    return () => {
      vivo = false;
    };
  }, [estudianteId, cartillaId]);

  const leerSemana = () => {
    if (!resumen) return;
    activarAudio();
    sonar('toque');
    if (leyendo) {
      callar();
      setLeyendo(false);
      return;
    }
    const partes: string[] = [
      `Resumen de esta semana para ${apodo}, ${resumen.rangoTexto.toLowerCase()}.`,
      `Asistió ${resumen.totalAsistidos} ${resumen.totalAsistidos === 1 ? 'día' : 'días'}, completó ${resumen.totalTareasHechas} ${resumen.totalTareasHechas === 1 ? 'tarea' : 'tareas'} y recibió ${resumen.totalNovedades} ${resumen.totalNovedades === 1 ? 'novedad' : 'novedades'} del docente.`,
    ];
    for (const d of resumen.dias) {
      const estado = d.asistencia
        ? d.asistencia.estado === 'asistio'
          ? 'asistió'
          : d.asistencia.estado === 'excusa'
            ? 'tuvo aviso de inasistencia'
            : 'faltó'
        : d.esFuturo
          ? ''
          : 'sin registro de asistencia';
      const detalles: string[] = [];
      if (estado) detalles.push(estado);
      if (d.tareasHechas.length) {
        detalles.push(`completó ${d.tareasHechas.map((t) => t.titulo).join(' y ')}`);
      }
      if (d.novedades.length) {
        detalles.push(`novedad: ${d.novedades.map((n) => n.texto).join('. ')}`);
      }
      if (detalles.length) partes.push(`${d.nombre}: ${detalles.join('; ')}.`);
    }
    setLeyendo(true);
    decir(partes.join(' '), idioma, () => setLeyendo(false));
  };

  return (
    <section className="semana" aria-label="Mi semana de lunes a viernes">
      <div className="zfamilia__card zfamilia__card--colegio">
        <div className="nota__cabeza" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2>Mi semana · {apodo}</h2>
            <p className="fmidia__sub">{resumen ? resumen.rangoTexto : 'Lunes a viernes de esta semana'}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className="zfamilia__volver"
              aria-pressed={leyendo}
              onClick={leerSemana}
              disabled={!resumen}
            >
              {leyendo ? (
                <>
                  <Stop size={20} weight="duotone" aria-hidden="true" />
                  <span>Detener</span>
                </>
              ) : (
                <>
                  <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
                  <span>Escuchar</span>
                </>
              )}
            </button>
            <button
              type="button"
              className="zfamilia__volver"
              onClick={() => {
                activarAudio();
                sonar('toque');
                onImprimirPagina();
              }}
            >
              <Printer size={20} weight="duotone" aria-hidden="true" />
              <span>Imprimir</span>
            </button>
          </div>
        </div>

        {resumen && (
          <div className="semana__kpis" aria-label="Totales de la semana">
            <div className="semana__kpi semana__kpi--ok">
              <span className="semana__kpi-num">{resumen.totalAsistidos}/5</span>
              <span className="semana__kpi-txt">Días con asistencia</span>
            </div>
            <div className="semana__kpi semana__kpi--tareas">
              <span className="semana__kpi-num">{resumen.totalTareasHechas}</span>
              <span className="semana__kpi-txt">
                {resumen.totalTareasHechas === 1 ? 'Tarea hecha' : 'Tareas hechas'}
              </span>
            </div>
            <div className="semana__kpi semana__kpi--nov">
              <span className="semana__kpi-num">{resumen.totalNovedades}</span>
              <span className="semana__kpi-txt">
                {resumen.totalNovedades === 1 ? 'Novedad' : 'Novedades'}
              </span>
            </div>
          </div>
        )}
      </div>

      {cargando ? (
        <div className="zfamilia__card">
          <p>Cargando la semana de lunes a viernes…</p>
        </div>
      ) : errorCarga || !resumen ? (
        <div className="zfamilia__card">
          <p className="fbuzon__error" role="alert">
            {errorCarga || 'No pudimos cargar el resumen semanal.'}
          </p>
        </div>
      ) : (
        <>
          <div className="semana__rejilla" role="list" aria-label="Días de lunes a viernes">
            {resumen.dias.map((dia) => {
              const estadoChip = dia.asistencia
                ? dia.asistencia.estado === 'asistio'
                  ? { clase: 'asistencia__chip--asistio', texto: 'Asistió' }
                  : dia.asistencia.estado === 'excusa'
                    ? { clase: 'asistencia__chip--excusa', texto: 'Con aviso' }
                    : { clase: 'asistencia__chip--falto', texto: 'Faltó' }
                : dia.esFuturo
                  ? { clase: 'semana__chip-neutro', texto: 'Próximo' }
                  : { clase: 'semana__chip-neutro', texto: 'Sin registro' };

              const hayDetalle =
                Boolean(dia.asistencia?.nota) ||
                dia.tareasHechas.length > 0 ||
                dia.tareasPendientes.length > 0 ||
                dia.novedades.length > 0;

              return (
                <article
                  key={dia.fechaIso}
                  role="listitem"
                  className={`semana__dia${dia.esHoy ? ' semana__dia--hoy' : ''}`}
                >
                  <header className="semana__dia-cabeza">
                    <div className="semana__dia-titulo">
                      <h3>{dia.nombre}</h3>
                      <span className="semana__dia-fecha">
                        {dia.fechaCorta}
                        {dia.esHoy ? ' · Hoy' : ''}
                      </span>
                    </div>
                    <span className={`asistencia__chip ${estadoChip.clase}`}>{estadoChip.texto}</span>
                  </header>

                  <div className="semana__dia-cuerpo">
                    {dia.asistencia?.nota && (
                      <p className="semana__nota-asist">{dia.asistencia.nota}</p>
                    )}

                    {dia.tareasHechas.length > 0 && (
                      <div className="semana__bloque">
                        <span className="semana__bloque-etiqueta semana__bloque-etiqueta--ok">
                          <SealCheck size={16} weight="duotone" aria-hidden="true" />
                          <span>Tareas hechas</span>
                        </span>
                        <ul className="semana__lista">
                          {dia.tareasHechas.map((t) => (
                            <li key={t.id} className="semana__item semana__item--hecha">
                              <strong>{t.titulo}</strong>
                              <span>{t.materia}</span>
                              <button
                                type="button"
                                className="semana__imprimir-btn"
                                aria-label={`Imprimir tarea ${t.titulo}`}
                                onClick={() => onImprimirTarea(t)}
                              >
                                <Printer size={16} weight="duotone" aria-hidden="true" />
                                <span>Imprimir</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {dia.tareasPendientes.length > 0 && (
                      <div className="semana__bloque">
                        <span className="semana__bloque-etiqueta semana__bloque-etiqueta--tarea">
                          <ClipboardText size={16} weight="duotone" aria-hidden="true" />
                          <span>Por entregar</span>
                        </span>
                        <ul className="semana__lista">
                          {dia.tareasPendientes.map((t) => (
                            <li key={t.id} className="semana__item">
                              <strong>{t.titulo}</strong>
                              <span>{t.materia}</span>
                              <button
                                type="button"
                                className="semana__imprimir-btn"
                                aria-label={`Imprimir tarea ${t.titulo}`}
                                onClick={() => onImprimirTarea(t)}
                              >
                                <Printer size={16} weight="duotone" aria-hidden="true" />
                                <span>Imprimir</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {dia.novedades.length > 0 && (
                      <div className="semana__bloque">
                        <span className="semana__bloque-etiqueta semana__bloque-etiqueta--nov">
                          <Megaphone size={16} weight="duotone" aria-hidden="true" />
                          <span>Novedades</span>
                        </span>
                        <ul className="semana__lista">
                          {dia.novedades.map((n) => (
                            <li
                              key={n.id}
                              className={`semana__item${n.es_cambio ? ' semana__item--cambio' : ''}`}
                            >
                              {n.es_cambio && <span className="semana__tag-cambio">Cambio</span>}
                              <span>{n.texto}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {!hayDetalle && (
                      <p className="semana__vacio">
                        {dia.esFuturo
                          ? 'Sin tareas ni novedades programadas para este día.'
                          : 'Sin tareas ni novedades registradas este día.'}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {resumen.esEjemplo && (
            <p className="zfamilia__aviso-demo">
              Vista semanal con datos de ejemplo mientras se conecta la información del colegio; este resumen es exclusivo para la familia.
            </p>
          )}
        </>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- Asistencia

/** Avisar que no va: lo primero de la semana. Al docente le llega marcado en su lista para que lo confirme. */
function HoyNoVa({ estudianteId, apodo, conAdulto }: { estudianteId: string; apodo: string; conAdulto: (titulo: string, seguir: () => void) => void }) {
  // En fin de semana el aviso es para el lunes.
  const { fecha, cuando } = useMemo(() => {
    const { fechaIso, diaSemana } = ahoraColombia();
    const faltan = diaSemana === 6 ? 2 : diaSemana === 0 || diaSemana === 7 ? 1 : 0;
    const d = new Date(`${fechaIso}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + faltan);
    return { fecha: d.toISOString().slice(0, 10), cuando: faltan ? 'El lunes' : 'Hoy' };
  }, []);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [motivo, setMotivo] = useState(MOTIVOS_INASISTENCIA[0]);
  const [nota, setNota] = useState('');
  const [enviando, setEnviando] = useState(false);
  const deEjemplo = estudianteId === INVITADO;
  const [avisado, setAvisado] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (cuando !== 'Hoy') return;
    let vivo = true;
    cargarAsistencia(estudianteId)
      .then((res) => vivo && !res.esEjemplo && setAvisado(Boolean(res.aviso_hoy_enviado)))
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, [estudianteId, cuando]);

  const enviarAviso = async (e: FormEvent) => {
    e.preventDefault();
    activarAudio();
    setEnviando(true);
    setError('');
    try {
      const res = await avisarAusencia(estudianteId, fecha, motivo, nota.trim());
      // Si no llegó al colegio no se dice que sí: el docente seguiría esperando al niño.
      if (res.esEjemplo && !deEjemplo) throw new Error('sin enviar');
      sonar('acierto');
      setMostrarForm(false);
      setNota('');
      setAvisado(true);
    } catch {
      sonar('intenta');
      setError('No se pudo enviar el aviso. Revise la conexión e intente de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  if (avisado)
    return (
      <div className="zfamilia__exito" role="status">
        <CheckCircle size={24} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
        <span>{deEjemplo ? 'Es una prueba: con la tarjeta del niño, el aviso le llega al docente.' : `El docente ya sabe que ${apodo} no va ${cuando.toLowerCase()}.`}</span>
      </div>
    );
  if (!mostrarForm)
    return (
      <button type="button" className="zfamilia__boton-colegio hoy-no-va" onClick={() => conAdulto(`${cuando} no va`, () => setMostrarForm(true))}>
        <PaperPlaneTilt size={24} weight="duotone" aria-hidden="true" />
        <span>{cuando} no va</span>
      </button>
    );
  return (
    <div className="zfamilia__card">
      <h2>{cuando} no va</h2>
      {error && (
        <p className="fbuzon__error" role="alert">
          {error}
        </p>
      )}
      <form onSubmit={(e) => void enviarAviso(e)} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="asistencia__motivos" role="group" aria-label="Motivo de la inasistencia">
          {MOTIVOS_INASISTENCIA.map((m) => (
            <button
              key={m}
              type="button"
              className="asistencia__motivo-btn"
              aria-pressed={motivo === m}
              onClick={() => {
                activarAudio();
                sonar('toque');
                setMotivo(m);
              }}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="fbuzon__campo">
          <label htmlFor="asistencia-nota">Nota breve para el docente (opcional)</label>
          <textarea
            id="asistencia-nota"
            rows={3}
            maxLength={240}
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            placeholder="Por ejemplo: tiene cita médica en la mañana y regresa mañana a clase."
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button type="submit" className="zfamilia__boton-colegio" style={{ flex: 1 }} disabled={enviando}>
            <PaperPlaneTilt size={20} weight="duotone" aria-hidden="true" />
            <span>{enviando ? 'Enviando aviso…' : 'Enviar aviso al docente'}</span>
          </button>
          <button
            type="button"
            className="zfamilia__volver"
            onClick={() => {
              activarAudio();
              sonar('toque');
              setMostrarForm(false);
            }}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

function VistaAsistencia({
  estudianteId,
  apodo,
  idioma,
}: {
  estudianteId: string;
  apodo: string;
  idioma: string;
}) {
  const [periodo, setPeriodo] = useState<number>(1);
  const [asistencia, setAsistencia] = useState<(ResumenAsistencia & { esEjemplo: boolean }) | null>(null);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [leyendo, setLeyendo] = useState(false);

  useEffect(() => callar, []);

  useEffect(() => {
    let vivo = true;
    setCargando(true);
    setErrorCarga('');
    setLeyendo(false);
    void cargarAsistencia(estudianteId, undefined, undefined, periodo)
      .then((res) => {
        if (!vivo) return;
        setAsistencia(res);
        setCargando(false);
      })
      .catch(() => {
        if (!vivo) return;
        setErrorCarga('No pudimos cargar la asistencia en este momento, así que revise su conexión e intente de nuevo.');
        setCargando(false);
      });
    return () => {
      vivo = false;
    };
  }, [estudianteId, periodo]);

  const leerResumen = () => {
    if (!asistencia) return;
    activarAudio();
    sonar('toque');
    if (leyendo) {
      callar();
      setLeyendo(false);
      return;
    }
    const frase = `Resumen de asistencia del periodo ${periodo} para ${apodo}. Asistió ${asistencia.dias_asistidos} días y faltó ${asistencia.dias_faltados} ${asistencia.dias_faltados === 1 ? 'día' : 'días'}.`;
    setLeyendo(true);
    decir(frase, idioma, () => setLeyendo(false));
  };

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }} aria-label="Asistencia del periodo">
      <div className="zfamilia__periodos" role="group" aria-label="Elegir periodo de asistencia">
        {PERIODOS.map((p) => (
          <button
            key={p}
            type="button"
            className="zfamilia__periodo-btn"
            aria-pressed={periodo === p}
            onClick={() => {
              activarAudio();
              callar();
              sonar('toque');
              setPeriodo(p);
            }}
          >
            Periodo {p}
          </button>
        ))}
      </div>

      {cargando || !asistencia ? (
        <div className="zfamilia__card">
          <p>{errorCarga || `Cargando la asistencia del periodo ${periodo}…`}</p>
        </div>
      ) : (
        <div className="zfamilia__grid">
          <div className="zfamilia__card zfamilia__card--colegio">
            <div className="nota__cabeza" style={{ flexWrap: 'wrap' }}>
              <h2>Asistencia · Periodo {periodo}</h2>
              <button
                type="button"
                className="zfamilia__volver"
                aria-pressed={leyendo}
                aria-label={leyendo ? 'Detener lectura de asistencia' : 'Escuchar resumen de asistencia'}
                onClick={leerResumen}
              >
                {leyendo ? (
                  <>
                    <Stop size={20} weight="duotone" aria-hidden="true" />
                    <span>Detener</span>
                  </>
                ) : (
                  <>
                    <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
                    <span>Escuchar</span>
                  </>
                )}
              </button>
            </div>

            <div className="asistencia__resumen">
              <div className="asistencia__kpi asistencia__kpi--ok">
                <span className="asistencia__num">{asistencia.dias_asistidos}</span>
                <span className="asistencia__etiqueta">Días que asistió</span>
              </div>
              <div className="asistencia__kpi asistencia__kpi--falto">
                <span className="asistencia__num">{asistencia.dias_faltados}</span>
                <span className="asistencia__etiqueta">Días que faltó</span>
              </div>
            </div>

            {errorCarga && (
              <p className="fbuzon__error" role="alert">
                {errorCarga}
              </p>
            )}

            {asistencia.esEjemplo && (
              <p className="zfamilia__aviso-demo">
                Vista de ejemplo mientras el colegio activa la asistencia en línea; este espacio nunca se muestra al estudiante.
              </p>
            )}
          </div>

          <div className="zfamilia__card">
            <h2>Registro del periodo {periodo}</h2>
            {asistencia.registros.length === 0 ? (
              <p className="nota__pendiente">
                Todavía no hay días registrados para el periodo {periodo}, así que apenas el docente tome asistencia aparecerán aquí.
              </p>
            ) : (
              <ul className="asistencia__lista">
                {asistencia.registros.map((r) => (
                  <li key={r.fecha} className="asistencia__fila">
                    <div>
                      <strong>{fechaLargaCo(r.fecha)}</strong>
                      {r.nota && <p style={{ fontSize: 14, marginTop: 2 }}>{r.nota}</p>}
                    </div>
                    <span className={`asistencia__chip asistencia__chip--${r.estado}`}>
                      {r.estado === 'asistio' ? 'Asistió' : r.estado === 'excusa' ? 'Con aviso' : 'Faltó'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------- Notas

function VistaNotas({
  estudianteId,
  apodo,
  idioma,
  onImprimirPagina,
}: {
  estudianteId: string;
  apodo: string;
  idioma: string;
  onImprimirPagina: () => void;
}) {
  const [periodo, setPeriodo] = useState<number>(1);
  const [listaNotas, setListaNotas] = useState<NotaPublicada[]>([]);
  const [esEjemplo, setEsEjemplo] = useState(true);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [leyendo, setLeyendo] = useState(false);

  useEffect(() => callar, []);

  useEffect(() => {
    let vivo = true;
    setCargando(true);
    setErrorCarga('');
    setLeyendo(false);
    void cargarNotas(estudianteId, periodo)
      .then((res) => {
        if (!vivo) return;
        setListaNotas(res.notas);
        setEsEjemplo(res.esEjemplo);
        setCargando(false);
      })
      .catch(() => {
        if (!vivo) return;
        setErrorCarga('No pudimos cargar las notas en este momento, así que revise su conexión e intente de nuevo.');
        setCargando(false);
      });
    return () => {
      vivo = false;
    };
  }, [estudianteId, periodo]);

  const publicadas = listaNotas.filter((n) => n.publicada);

  const leerNotas = () => {
    activarAudio();
    sonar('toque');
    if (leyendo) {
      callar();
      setLeyendo(false);
      return;
    }
    const partes = publicadas.map(
      (n) =>
        `En ${n.materia}, desempeño ${n.desempeno}${n.valoracion !== null ? `, valoración ${n.valoracion.toFixed(1)}` : ''}. ${n.comentario ?? ''}`,
    );
    const frase = partes.length
      ? `Notas publicadas del periodo ${periodo} para ${apodo}. ${partes.join(' ')}`
      : `Todavía no hay notas publicadas para ${apodo} en el periodo ${periodo}.`;
    setLeyendo(true);
    decir(frase, idioma, () => setLeyendo(false));
  };

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }} aria-label="Notas por materia">
      <div className="zfamilia__periodos" role="group" aria-label="Elegir periodo de notas">
        {PERIODOS.map((p) => (
          <button
            key={p}
            type="button"
            className="zfamilia__periodo-btn"
            aria-pressed={periodo === p}
            onClick={() => {
              activarAudio();
              callar();
              sonar('toque');
              setPeriodo(p);
            }}
          >
            Periodo {p}
          </button>
        ))}
      </div>

      <div className="zfamilia__card">
        <div className="nota__cabeza" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2>Notas del periodo {periodo}</h2>
            <p>
              Las valoraciones aparecen aquí únicamente cuando el docente las publica para las familias, y nunca se comparan con las de otros estudiantes.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" className="zfamilia__volver" aria-pressed={leyendo} onClick={leerNotas}>
              {leyendo ? (
                <>
                  <Stop size={20} weight="duotone" aria-hidden="true" />
                  <span>Detener</span>
                </>
              ) : (
                <>
                  <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
                  <span>Escuchar</span>
                </>
              )}
            </button>
            <button
              type="button"
              className="zfamilia__volver"
              onClick={() => {
                activarAudio();
                sonar('toque');
                onImprimirPagina();
              }}
            >
              <Printer size={20} weight="duotone" aria-hidden="true" />
              <span>Imprimir</span>
            </button>
          </div>
        </div>
      </div>

      {cargando ? (
        <div className="zfamilia__card">
          <p>Cargando las notas del periodo {periodo}…</p>
        </div>
      ) : errorCarga ? (
        <div className="zfamilia__card">
          <p className="fbuzon__error" role="alert">
            {errorCarga}
          </p>
        </div>
      ) : publicadas.length === 0 ? (
        <div className="zfamilia__card">
          <p className="nota__pendiente">
            Todavía no hay valoraciones publicadas para el periodo {periodo}. Apenas el docente las comparta podrá consultarlas aquí.
          </p>
        </div>
      ) : (
        <div className="zfamilia__grid">
          {listaNotas.map((n) => (
            <article key={n.id} className={`zfamilia__card${n.publicada ? ' zfamilia__card--colegio' : ''}`}>
              <div className="nota__cabeza">
                <h2>{n.materia}</h2>
                {n.publicada && n.desempeno && (
                  <span className="nota__valor">
                    {n.desempeno}
                    {n.valoracion !== null ? ` · ${n.valoracion.toFixed(1)}` : ''}
                  </span>
                )}
              </div>

              {n.publicada ? (
                <>
                  {n.comentario && <p>{n.comentario}</p>}
                  {n.publicada_en && (
                    <p className="fmidia__sub">Publicada por el docente el {fechaHoraCo(n.publicada_en)}</p>
                  )}
                </>
              ) : (
                <p className="nota__pendiente">
                  El docente todavía no ha publicado la valoración de {n.materia.toLowerCase()} para el periodo {periodo}.
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      <p className="zfamilia__aviso-demo">
        Las calcomanías del niño reconocen su esfuerzo diario y no reemplazan las valoraciones oficiales que publica el colegio.
        {esEjemplo ? ' Datos de ejemplo mientras el colegio activa las notas en línea.' : ''}
      </p>
    </section>
  );
}

// ---------------------------------------------------------------- Buzón privado + Chat del grupo

function VistaBuzonYChat({
  estudianteId,
  apodo,
  cartillaId,
  idioma,
}: {
  estudianteId: string;
  apodo: string;
  cartillaId: string;
  idioma: string;
}) {
  const [subvista, setSubvista] = useState<'privado' | 'grupo'>('privado');
  const [chat, setChat] = useState<(EstadoChatGrupo & { esEjemplo: boolean }) | null>(null);
  const [cargandoChat, setCargandoChat] = useState(true);
  const [normasAceptadas, setNormasAceptadas] = useState(false);
  const [aceptandoNormas, setAceptandoNormas] = useState(false);
  const [texto, setTexto] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const [entendidos, setEntendidos] = useState<Record<string, boolean>>({});
  const datosEjemplo = useMemo(
    () => (estudianteId === INVITADO ? crearMiDiaEjemplo(cartillaId) : undefined),
    [estudianteId, cartillaId],
  );

  useEffect(() => {
    let vivo = true;
    setCargandoChat(true);
    setError('');
    void cargarChat(estudianteId, null)
      .then((res) => {
        if (!vivo) return;
        setChat(res);
        setNormasAceptadas(Boolean(res.normas_aceptadas));
        const mapa: Record<string, boolean> = {};
        for (const m of res.mensajes) {
          if (m.rol === 'docente' && leerAnuncioEntendido(m.id)) mapa[m.id] = true;
        }
        setEntendidos(mapa);
        setCargandoChat(false);
      })
      .catch(() => {
        if (!vivo) return;
        setError('No pudimos cargar el chat del grupo en este momento, así que revise su conexión e intente de nuevo.');
        setCargandoChat(false);
      });
    return () => {
      vivo = false;
    };
  }, [estudianteId]);

  const confirmarNormas = async () => {
    activarAudio();
    setAceptandoNormas(true);
    setError('');
    try {
      await aceptarNormasChat(estudianteId);
      sonar('acierto');
      setNormasAceptadas(true);
    } catch {
      sonar('intenta');
      setError('No pudimos registrar la aceptación de las normas en este momento, así que intente de nuevo.');
    } finally {
      setAceptandoNormas(false);
    }
  };

  const marcarEntendido = (id: string) => {
    activarAudio();
    sonar('acierto');
    marcarAnuncioEntendido(id);
    setEntendidos((prev) => ({ ...prev, [id]: true }));
  };

  const enviarAlGrupo = async (e: FormEvent) => {
    e.preventDefault();
    activarAudio();
    const limpio = texto.trim();
    if (!limpio) {
      sonar('intenta');
      setError('Escriba primero un mensaje breve para el grupo.');
      return;
    }
    setError('');
    setEnviando(true);
    try {
      const res = await enviarChat(estudianteId, limpio);
      sonar('acierto');
      setChat({ ...res.estado, esEjemplo: res.esEjemplo });
      setTexto('');
    } catch {
      sonar('intenta');
      setError('No pudimos enviar su mensaje en este momento, así que revise su conexión e intente de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }} aria-label="Buzón y chat del grupo">
      <div className="buzon__subtabs" role="tablist" aria-label="Canales de comunicación">
        <button
          type="button"
          role="tab"
          className="buzon__subtab"
          aria-selected={subvista === 'privado'}
          onClick={() => {
            activarAudio();
            sonar('toque');
            setSubvista('privado');
          }}
        >
          <EnvelopeSimple size={20} weight="duotone" aria-hidden="true" />
          <span>Canal privado</span>
        </button>
        <button
          type="button"
          role="tab"
          className="buzon__subtab"
          aria-selected={subvista === 'grupo'}
          onClick={() => {
            activarAudio();
            sonar('toque');
            setSubvista('grupo');
          }}
        >
          <Users size={20} weight="duotone" aria-hidden="true" />
          <span>Chat del grupo</span>
        </button>
      </div>

      {subvista === 'privado' ? (
        <Suspense fallback={<p>Cargando buzón privado…</p>}>
          <VistaMiDiaBuzon
            vista="buzon"
            estudianteId={estudianteId}
            apodo={apodo}
            cartillaId={cartillaId}
            idiomaVoz={idioma}
            datosEjemplo={datosEjemplo}
            ocultarAvisoOffline
          />
        </Suspense>
      ) : (
        <div className="zfamilia__card zfamilia__card--colegio">
          <h2>Chat del grupo</h2>
          <p>
            Espacio exclusivo para los adultos del grupo; los mensajes se identifican como «El docente», «Ustedes» o «Una familia», sin nombres de otros niños, apellidos, fotos ni archivos adjuntos.
          </p>

          {cargandoChat || !chat ? (
            <p>{error || 'Cargando los mensajes del grupo…'}</p>
          ) : (
            <>
              {chat.modo_anuncios && (
                <div className="chat__banner-anuncios" role="status">
                  <Megaphone size={24} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
                  <span>
                    El docente activó el modo anuncios en este grupo, por lo que solo él puede publicar mensajes aquí; si necesita consultarle algo personal, puede escribirle en el canal privado.
                  </span>
                </div>
              )}

              <ul className="chat__mensajes">
                {chat.mensajes.map((m) => {
                  const yaEntendido = Boolean(entendidos[m.id]);
                  return (
                    <li
                      key={m.id}
                      className={`chat__burbuja${m.rol === 'docente' ? ' chat__burbuja--docente' : ''}`}
                    >
                      <div className="chat__autor">
                        <span>{m.autor_visible}</span>
                        <span className="chat__hora">{fechaHoraCo(m.creado)}</span>
                      </div>
                      <p>{m.texto}</p>
                      {m.rol === 'docente' && (
                        <div className="chat__entendido-fila">
                          {yaEntendido ? (
                            <span className="chat__entendido-ok" role="status">
                              <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                              <span>Entendido</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              className="chat__entendido-btn"
                              onClick={() => marcarEntendido(m.id)}
                            >
                              <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                              <span>Entendido</span>
                            </button>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              {!chat.modo_anuncios && !normasAceptadas && (
                <div className="chat__normas" role="region" aria-label="Normas del chat del grupo">
                  <div className="chat__normas-cabeza">
                    <ShieldCheck size={24} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
                    <strong>Normas para participar en el chat</strong>
                  </div>
                  <p>
                    Antes de escribir, confirme que acepta estas normas: hablar siempre con respeto, no compartir datos ni nombres de otros niños, y no enviar fotos ni archivos.
                  </p>
                  <button
                    type="button"
                    className="zfamilia__boton-colegio"
                    disabled={aceptandoNormas}
                    onClick={() => void confirmarNormas()}
                  >
                    <CheckCircle size={20} weight="duotone" aria-hidden="true" />
                    <span>{aceptandoNormas ? 'Confirmando…' : 'Acepto las normas del chat'}</span>
                  </button>
                </div>
              )}

              {!chat.modo_anuncios && normasAceptadas && (
                <form
                  onSubmit={(e) => void enviarAlGrupo(e)}
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                  noValidate
                >
                  <div className="fbuzon__campo">
                    <label htmlFor="chat-grupo-texto">Mensaje para el grupo</label>
                    <textarea
                      id="chat-grupo-texto"
                      rows={3}
                      maxLength={500}
                      value={texto}
                      onChange={(e) => setTexto(e.target.value)}
                      placeholder="Escriba un mensaje breve para las familias y el docente (solo texto)…"
                    />
                  </div>
                  {error && (
                    <p className="fbuzon__error" role="alert">
                      {error}
                    </p>
                  )}
                  <button type="submit" className="zfamilia__boton-colegio" disabled={enviando}>
                    <PaperPlaneTilt size={20} weight="duotone" aria-hidden="true" />
                    <span>{enviando ? 'Enviando…' : 'Enviar mensaje al grupo'}</span>
                  </button>
                </form>
              )}

              {error && !normasAceptadas && (
                <p className="fbuzon__error" role="alert">
                  {error}
                </p>
              )}

              {chat.esEjemplo && (
                <p className="zfamilia__aviso-demo">
                  Mensajes de ejemplo mientras el colegio activa el chat del grupo; cuando el docente active el modo anuncios, el campo de escritura se ocultará automáticamente.
                </p>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
