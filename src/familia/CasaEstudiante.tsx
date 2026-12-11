// Entrada unificada del estudiante y la familia: la casa del niño.
// Aspecto infantil (Andika en títulos y textos, colores alegres sobre crema, tarjetas grandes
// tipo miniatura de video que dicen su nombre en voz alta al tocarlas y pelota rebotando sin
// accesorios). Abajo vive la puerta sostenida "Para la familia" hacia la zona sobria de adultos.
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CalendarBlank,
  CalendarDots,
  ClipboardText,
  CloudCheck,
  FilmStrip,
  GameController,
  LockSimple,
  Medal,
  Play,
  PlayCircle,
  SealCheck,
  SpeakerHigh,
  SpeakerSlash,
  WifiSlash,
  X,
} from '@phosphor-icons/react';
import { activarAudio, callar, decir, fijarSilencio, sonar, sonarBum, useSilencio } from '../audio';
import { BotonSostenido } from '../BotonSostenido';
import { olvidarMundo } from '../estadoMundo';
import { fechaLargaCo } from '../horarioEscolar';
import { dibujo } from '../marca';
import { Pelota } from '../Pelota';
import { colorPelotaDe, infoColorPelota, infoPelota, pelotaDe } from '../pelotas';
import { invitadoUsado, tareasDe, usePerfiles } from '../perfiles';
import { hayRespaldoInvitado, INVITADO, perfilActivo, useActivo, useProgreso, usarPerfil } from '../progreso';
import type { Cartilla, Territorio } from '../tipos';
import {
  CALCOMANIAS_EJEMPLO,
  CAPITULOS_VIDEO_EJEMPLO,
  combinarTareasEstudiante,
  crearMiDiaEjemplo,
  detectarCalcomaniasNuevas,
  guardarResultadoTarea,
  leerCalcomaniasVistas,
  leerDobleToque,
  leerTareasEnCache,
  tareasJuego,
  useEstadoConexion,
  type ConductaCalcomania,
  type ConteoCalcomanias,
  type TareaJuego,
} from './datosFamilia';
import {
  abrirJuegoOContinuar,
  abrirTareaJuego,
  gradoDeCartilla,
  leerYLimpiarTareaHecha,
  misionParaContinuar,
  TEXTO_JUEGOS_CERRADOS,
  TITULO_JUEGOS_CERRADOS,
} from './puenteJuegos';

const VistaTareas = lazy(() => import('./VistaTareas').then((m) => ({ default: m.VistaTareas })));
const VistaLogros = lazy(() => import('./VistaLogros').then((m) => ({ default: m.VistaLogros })));
const VistaLoQueAprendo = lazy(() =>
  import('./VistaLoQueAprendo').then((m) => ({ default: m.VistaLoQueAprendo })),
);
const VistaMiDiaBuzon = lazy(() =>
  import('./VistaMiDiaBuzon').then((m) => ({ default: m.VistaMiDiaBuzon })),
);

type SeccionNino = 'inicio' | 'tareas' | 'logros' | 'mi-dia' | 'aprendo' | 'videos';
type TarjetaClave = 'tarea-dia' | 'jugar' | 'tareas' | 'logros' | 'mi-dia' | 'aprendo' | 'videos';

const MS_PUERTA_FAMILIA = 2200;

const CONDUCTAS_CASA: readonly ConductaCalcomania[] = [
  'participar',
  'completar',
  'pronunciar',
  'colaborar',
  'mejorar',
  'autoevaluar',
];

function temaCortoParaSaludo(tarea: TareaJuego): string {
  const base = (tarea.tema || tarea.titulo || tarea.materia).trim();
  if (!base) return tarea.materia.toLowerCase();
  return base.charAt(0).toLowerCase() + base.slice(1);
}

function construirSaludoRegreso(
  apodo: string,
  primeraPendiente: TareaJuego | null,
  misionPendiente: { id: string; titulo: string } | null,
): { frase: string; tarjetaSugerida: TarjetaClave; etiquetaSugerida: string } {
  const inicio = apodo ? `Hola, ${apodo},` : 'Hola,';
  if (primeraPendiente) {
    return {
      frase: `${inicio} te espera una tarea de ${temaCortoParaSaludo(primeraPendiente)}.`,
      tarjetaSugerida: 'tareas',
      etiquetaSugerida: 'Para hoy',
    };
  }
  if (misionPendiente) {
    return {
      frase: `${inicio} puedes seguir jugando ${misionPendiente.titulo} donde quedaste.`,
      tarjetaSugerida: 'jugar',
      etiquetaSugerida: 'Para hoy',
    };
  }
  return {
    frase: `${inicio} hoy puedes entrar a jugar en tu cuaderno.`,
    tarjetaSugerida: 'jugar',
    etiquetaSugerida: 'Para hoy',
  };
}

export interface PropsCasaEstudiante {
  cartilla: Cartilla;
  territorio: Territorio;
  onVolver: () => void;
  onJugar: () => void;
  onAbrirMision: (misionId: string, tareaId?: string) => void;
  onAbrirFamilia: () => void;
}

export function CasaEstudiante({
  cartilla,
  territorio,
  onVolver,
  onJugar,
  onAbrirMision,
  onAbrirFamilia,
}: PropsCasaEstudiante) {
  const progreso = useProgreso();
  const activo = useActivo();
  const perfiles = usePerfiles();
  const silenciado = useSilencio();
  const [seccion, setSeccion] = useState<SeccionNino>('inicio');
  const [pistaFamilia, setPistaFamilia] = useState(false);
  const [rebote, setRebote] = useState(0);
  const [dobleToque, setDobleToque] = useState(() => leerDobleToque());
  const [seleccionada, setSeleccionada] = useState<TarjetaClave | null>(null);
  const [avisoJuegosCerrados, setAvisoJuegosCerrados] = useState(false);
  const [tareaCelebrada, setTareaCelebrada] = useState<{ id: string; titulo: string } | null>(null);
  const [tareaMuyProntoInicial, setTareaMuyProntoInicial] = useState<TareaJuego | null>(null);
  const [tareasAdaptador, setTareasAdaptador] = useState<TareaJuego[]>(() => leerTareasEnCache(activo) ?? []);
  const [tareasDesdeCache, setTareasDesdeCache] = useState(false);
  const [tareasCargadas, setTareasCargadas] = useState(false);
  const [versionTareas, setVersionTareas] = useState(0);
  const conexion = useEstadoConexion(activo);
  const saludoReproducidoRef = useRef<string | null>(null);
  const celebracionAlEntrarRef = useRef(false);

  const idioma = cartilla.idiomaHistoria || 'es-CO';
  useEffect(() => callar, [seccion]);

  // Refresca el modo de doble toque al volver de "Para la familia" o enfocar la ventana.
  useEffect(() => {
    const actualizar = () => setDobleToque(leerDobleToque());
    actualizar();
    window.addEventListener('focus', actualizar);
    return () => window.removeEventListener('focus', actualizar);
  }, []);

  const disenoPelota = pelotaDe(progreso.pelota);
  const colorPelota = colorPelotaDe(progreso.colorPelota);
  const infoColor = infoColorPelota(colorPelota);

  // Carga tareas desde el adaptador (024, caché local sin internet o respaldo de ejemplo).
  useEffect(() => {
    let vivo = true;
    const previas = leerTareasEnCache(activo);
    if (previas) setTareasAdaptador(previas);
    setTareasCargadas(false);
    void tareasJuego(activo)
      .then((res) => {
        if (!vivo) return;
        setTareasAdaptador(res.tareas);
        setTareasDesdeCache(Boolean(res.desdeCache));
        setTareasCargadas(true);
      })
      .catch(() => {
        if (vivo) setTareasCargadas(true);
      });
    return () => {
      vivo = false;
    };
  }, [activo, versionTareas, conexion.sinInternet]);

  // Regreso del juego con ?tarea-hecha=<id>: suena fiesta, Goma celebra, muestra sello y limpia la URL.
  useEffect(() => {
    const idHecha = leerYLimpiarTareaHecha();
    if (!idHecha) return;
    celebracionAlEntrarRef.current = true;
    let vivo = true;
    void guardarResultadoTarea(activo, idHecha, 1, 1)
      .catch(() => undefined)
      .then(() => tareasJuego(activo))
      .then((res) => {
        if (!vivo) return;
        setTareasAdaptador(res.tareas);
        const encontrada = res.tareas.find((t) => t.id === idHecha);
        const titulo = encontrada?.titulo ?? 'tu tarea';
        setTareaCelebrada({ id: idHecha, titulo });
        activarAudio();
        sonar('fiesta');
        decir(
          encontrada
            ? `¡Muy bien! La tarea ${encontrada.titulo} quedó hecha y ya tiene su sello.`
            : '¡Muy bien! Tu tarea quedó hecha y ya tiene su sello.',
          idioma,
        );
      });
    return () => {
      vivo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activo]);

  const ninos = useMemo(
    () => [
      ...perfiles.map((p) => ({ id: p.id, apodo: p.apodo })),
      ...(invitadoUsado() || !perfiles.length || hayRespaldoInvitado()
        ? [{ id: INVITADO, apodo: 'Sin tarjeta' }]
        : []),
    ],
    [perfiles],
  );

  const ninoActual = ninos.find((n) => n.id === activo) ?? ninos[0];
  const apodo = ninoActual && ninoActual.id !== INVITADO ? ninoActual.apodo : '';

  const tareasReales = activo === INVITADO ? [] : tareasDe(activo);
  const tareasCombinadas = useMemo(
    () => combinarTareasEstudiante(tareasReales, tareasAdaptador, territorio.misiones),
    [tareasReales, tareasAdaptador, territorio.misiones],
  );
  const primeraPendiente = useMemo(
    () => tareasCombinadas.find((t) => !t.hecha) ?? null,
    [tareasCombinadas],
  );
  const pendientesCount = useMemo(
    () => tareasCombinadas.filter((t) => !t.hecha).length,
    [tareasCombinadas],
  );
  const misionAContinuar = useMemo(
    () => misionParaContinuar(activo, cartilla.id, territorio.misiones, progreso),
    [activo, cartilla.id, territorio.misiones, progreso],
  );
  const saludoRegreso = useMemo(
    () => construirSaludoRegreso(apodo, primeraPendiente, misionAContinuar),
    [apodo, primeraPendiente, misionAContinuar],
  );

  // Saludo de regreso: al abrir la casa, Goma dice en voz alta el apodo del niño y lo que le toca hoy.
  useEffect(() => {
    if (seccion !== 'inicio' || !tareasCargadas) return;
    if (tareaCelebrada || celebracionAlEntrarRef.current) return;
    const claveSaludo = `${activo}:${primeraPendiente?.id ?? 'libre'}`;
    if (saludoReproducidoRef.current === claveSaludo) return;
    saludoReproducidoRef.current = claveSaludo;
    decir(saludoRegreso.frase, idioma);
  }, [seccion, tareasCargadas, tareaCelebrada, activo, primeraPendiente?.id, saludoRegreso.frase, idioma]);

  const totalCalcomanias = useMemo(() => {
    if (progreso.registro.length > 0) return progreso.estrellas;
    return Object.values(CALCOMANIAS_EJEMPLO).reduce((acc, n) => acc + (n ?? 0), 0);
  }, [progreso.estrellas, progreso.registro.length]);

  const hayCalcomaniaNueva = useMemo(() => {
    const usarEjemplo = progreso.registro.length === 0;
    const actuales: ConteoCalcomanias = {};
    for (const c of CONDUCTAS_CASA) {
      actuales[c] = usarEjemplo
        ? (CALCOMANIAS_EJEMPLO[c] ?? 0)
        : progreso.registro.filter((e) => e.conducta === c).length;
    }
    const vistas = leerCalcomaniasVistas(activo);
    return detectarCalcomaniasNuevas(actuales, vistas, usarEjemplo).length > 0;
    // versionTareas también se incrementa al volver desde Mis logros para refrescar el estado visto.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activo, progreso.registro, versionTareas]);

  const datosMiDiaEjemplo = useMemo(() => crearMiDiaEjemplo(cartilla.id), [cartilla.id]);

  const cambiarNino = (id: string) => {
    activarAudio();
    sonar('toque');
    setSeleccionada(null);
    if (id === perfilActivo()) return;
    usarPerfil(id);
    olvidarMundo();
    const nombre = ninos.find((n) => n.id === id)?.apodo ?? '';
    decir(nombre && id !== INVITADO ? `Hola, ${nombre}.` : 'Modo sin tarjeta.', idioma);
  };

  /** Ejecuta una tarjeta respetando el modo opcional "toco para oír, vuelvo a tocar para entrar". */
  const manejarTarjeta = (
    clave: TarjetaClave,
    nombreVoz: string,
    accion: () => void,
    efecto: 'toque' | 'estrella' | 'fiesta' = 'toque',
  ) => {
    activarAudio();
    if (dobleToque && seleccionada !== clave) {
      sonar('toque');
      setSeleccionada(clave);
      decir(`${nombreVoz}. Toca otra vez para entrar.`, idioma);
      return;
    }
    setSeleccionada(null);
    sonar(efecto);
    decir(nombreVoz, idioma);
    accion();
  };

  const abrirJugar = () => {
    abrirJuegoOContinuar(
      {
        id: activo,
        cartillaId: cartilla.id,
        grado: gradoDeCartilla(cartilla.id, cartilla.grado),
      },
      misionAContinuar,
      {
        onContinuarMision: (misionId) => {
          onAbrirMision(misionId);
        },
        onJuegoLocal: onJugar,
        onCerrado: () => {
          setAvisoJuegosCerrados(true);
          sonar('toque');
          decir(`${TITULO_JUEGOS_CERRADOS}. ${TEXTO_JUEGOS_CERRADOS}`, idioma);
        },
      },
    );
  };

  const abrirTareaDelDia = (tarea: TareaJuego) => {
    abrirTareaJuego(
      {
        id: tarea.id,
        titulo: tarea.titulo,
        materia: tarea.materia,
        cartillaId: tarea.cartilla_id || cartilla.id,
        misionId: tarea.mision_id,
        motor: tarea.contenido.motor,
        items: tarea.contenido.items,
      },
      {
        id: activo,
        cartillaId: cartilla.id,
        grado: gradoDeCartilla(cartilla.id, cartilla.grado),
      },
      {
        onMisionLocal: (misionId, tareaId) => {
          onAbrirMision(misionId, tareaId);
        },
        onMuyPronto: () => {
          setTareaMuyProntoInicial(tarea);
          setSeccion('tareas');
          decir(
            `Muy pronto podrás jugar ${tarea.titulo}, de ${tarea.materia}. Goma y sus amigos están preparando este juego en 3D para que practiques con tu pelota.`,
            idioma,
          );
        },
        onCerrado: () => {
          setAvisoJuegosCerrados(true);
          sonar('toque');
          decir(`${TITULO_JUEGOS_CERRADOS}. ${TEXTO_JUEGOS_CERRADOS}`, idioma);
        },
      },
    );
  };

  const volverInicio = () => {
    activarAudio();
    callar();
    sonar('toque');
    setSeleccionada(null);
    setTareaMuyProntoInicial(null);
    if (seccion !== 'inicio') {
      setSeccion('inicio');
      setVersionTareas((v) => v + 1);
      decir('Mi casa', idioma);
    } else {
      onVolver();
    }
  };

  const alternarSonido = () => {
    const nuevo = !silenciado;
    fijarSilencio(nuevo);
    if (!nuevo) {
      activarAudio();
      sonar('acierto');
      decir('Sonido encendido.', idioma);
    }
  };

  const saludarConPelota = () => {
    activarAudio();
    sonarBum();
    setRebote((n) => n + 1);
    const detalleColor = colorPelota !== 'original' ? ` de color ${infoColor.nombre.toLowerCase()}` : '';
    const saludo = apodo
      ? `¡Hola, ${apodo}! Soy tu pelota de ${infoPelota(disenoPelota).nombre}${detalleColor}. Toca una tarjeta para empezar.`
      : `¡Hola! Soy tu pelota de ${infoPelota(disenoPelota).nombre}${detalleColor}. Toca una tarjeta para empezar.`;
    decir(saludo, idioma);
  };

  const tituloBarra =
    seccion === 'inicio'
      ? apodo
        ? `Casa de ${apodo}`
        : 'Mi casa'
      : seccion === 'tareas'
        ? 'Tareas'
        : seccion === 'logros'
          ? 'Mis logros'
          : seccion === 'mi-dia'
            ? 'Mi día'
            : seccion === 'aprendo'
              ? 'Lo que aprendo'
              : 'Videos';

  return (
    <div className="casa">
      <header className="casa__barra">
        <div className="casa__barra-int">
          <button
            type="button"
            className="casa__btn-icono"
            onClick={volverInicio}
            aria-label={seccion === 'inicio' ? 'Volver al inicio' : 'Volver a mi casa'}
          >
            <ArrowLeft size={24} weight="duotone" aria-hidden="true" />
            <span>{seccion === 'inicio' ? 'Inicio' : 'Casa'}</span>
          </button>

          <h1 className="casa__quien-titulo">{tituloBarra}</h1>

          <div className="casa__acciones-barra">
            <button
              type="button"
              className={`casa__btn-icono${silenciado ? ' casa__btn-icono--silencio' : ' casa__btn-icono--voz'}`}
              aria-pressed={silenciado}
              aria-label={silenciado ? 'Activar sonido' : 'Silenciar sonido'}
              onClick={alternarSonido}
            >
              {silenciado ? (
                <SpeakerSlash size={24} weight="duotone" aria-hidden="true" />
              ) : (
                <SpeakerHigh size={24} weight="duotone" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="casa__cuerpo">
        {(conexion.sinInternet || tareasDesdeCache) && (
          <div className="aviso-sin-internet" role="status" aria-live="polite">
            <WifiSlash size={22} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
            <div className="aviso-sin-internet__txt">
              <strong>Sin internet: viendo lo último guardado</strong>
              <span>
                {conexion.pendientes > 0
                  ? `Tienes ${conexion.pendientes === 1 ? '1 actividad jugada' : `${conexion.pendientes} actividades jugadas`} en cola para enviar apenas vuelva la señal.`
                  : 'Puedes abrir tu casa, Mi día y las tareas cargadas; lo que juegues quedará guardado y se enviará solo al volver la conexión.'}
              </span>
            </div>
          </div>
        )}

        {!conexion.sinInternet && conexion.recienEnviados > 0 && (
          <div className="aviso-sin-internet aviso-sin-internet--ok" role="status" aria-live="polite">
            <CloudCheck size={22} weight="duotone" aria-hidden="true" style={{ flex: 'none' }} />
            <div className="aviso-sin-internet__txt">
              <strong>Volvió la conexión</strong>
              <span>
                Ya enviamos {conexion.recienEnviados === 1 ? 'lo último que jugaste' : `las ${conexion.recienEnviados} actividades que jugaste`} sin internet.
              </span>
            </div>
          </div>
        )}

        {seccion === 'inicio' && (
          <>
            {/* Aviso de celebración cuando el niño regresa de una tarea hecha (?tarea-hecha=<id>) */}
            {tareaCelebrada && (
              <section className="casa__aviso-goma casa__aviso-goma--fiesta" role="status" aria-live="polite">
                <img
                  className="casa__aviso-goma-img"
                  src={dibujo('goma-celebrar')}
                  alt=""
                  width="64"
                  height="74"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="casa__aviso-goma-txt">
                  <span className="casa__sello-celebracion">
                    <SealCheck size={20} weight="duotone" aria-hidden="true" />
                    <span>¡Tarea hecha!</span>
                  </span>
                  <strong>¡Muy bien! La tarea quedó hecha y ya tiene su sello.</strong>
                  <p>
                    Completaste «{tareaCelebrada.titulo}». Puedes abrir Tareas para ver su sello verde o seguir explorando tu casa.
                  </p>
                  <div className="casa__aviso-acciones">
                    <button
                      type="button"
                      className="btn-nino-principal"
                      onClick={() => {
                        activarAudio();
                        sonar('fiesta');
                        decir(`¡Muy bien! La tarea ${tareaCelebrada.titulo} quedó hecha y ya tiene su sello.`, idioma);
                      }}
                    >
                      <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
                      <span>Escuchar a Goma</span>
                    </button>
                    <button
                      type="button"
                      className="btn-nino-suave"
                      onClick={() => {
                        activarAudio();
                        sonar('toque');
                        setSeccion('tareas');
                        decir('Tareas', idioma);
                      }}
                    >
                      <span>Ver mis tareas</span>
                    </button>
                    <button
                      type="button"
                      className="casa__btn-icono"
                      aria-label="Cerrar aviso de tarea hecha"
                      onClick={() => {
                        activarAudio();
                        sonar('toque');
                        setTareaCelebrada(null);
                      }}
                    >
                      <X size={20} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Aviso con Goma cuando los juegos están cerrados (JUEGOS_PUBLICOS = false y sin ?vista-previa=1) */}
            {avisoJuegosCerrados && (
              <section className="casa__aviso-goma" role="status" aria-live="polite">
                <img
                  className="casa__aviso-goma-img"
                  src={dibujo('goma-saludar')}
                  alt=""
                  width="64"
                  height="82"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="casa__aviso-goma-txt">
                  <strong>{TITULO_JUEGOS_CERRADOS}</strong>
                  <p>{TEXTO_JUEGOS_CERRADOS}</p>
                  <div className="casa__aviso-acciones">
                    <button
                      type="button"
                      className="btn-nino-suave"
                      onClick={() => {
                        activarAudio();
                        sonar('toque');
                        decir(`${TITULO_JUEGOS_CERRADOS}. ${TEXTO_JUEGOS_CERRADOS}`, idioma);
                      }}
                    >
                      <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
                      <span>Escuchar</span>
                    </button>
                    <button
                      type="button"
                      className="casa__btn-icono"
                      aria-label="Cerrar aviso"
                      onClick={() => {
                        activarAudio();
                        sonar('toque');
                        setAvisoJuegosCerrados(false);
                      }}
                    >
                      <X size={20} weight="bold" aria-hidden="true" />
                      <span>Entendido</span>
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Saludo con la pelota del niño (con su color y diseño, sin accesorios) rebotando arriba */}
            <section className="casa__saludo" aria-label="Saludo de bienvenida">
              <button
                type="button"
                className="casa__pelota-btn"
                style={{
                  background: `radial-gradient(circle at 50% 35%, #ffffff 0%, ${infoColor.suave} 100%)`,
                  borderColor: infoColor.borde,
                }}
                aria-label={`Tu pelota de ${infoPelota(disenoPelota).nombre}${colorPelota !== 'original' ? `, color ${infoColor.nombre}` : ''}. Tócala para escuchar su bum`}
                onClick={saludarConPelota}
              >
                <Pelota
                  key={`${disenoPelota}-${colorPelota}-${rebote}`}
                  diseno={disenoPelota}
                  color={colorPelota}
                  tam={74}
                  rebotando
                  sonido={false}
                  mostrarEstela={false}
                />
              </button>
              <div className="casa__saludo-txt">
                <div className="casa__saludo-cabeza">
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <h2 className="casa__saludo-titulo">{apodo ? `¡Hola, ${apodo}!` : '¡Hola!'}</h2>
                    <p className="casa__saludo-goma">
                      <img
                        className="casa__saludo-goma-ico"
                        src={dibujo('goma-saludar')}
                        alt=""
                        width="28"
                        height="35"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <span>{saludoRegreso.frase}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    className="casa__btn-icono casa__btn-icono--voz"
                    aria-label="Escuchar el saludo de Goma"
                    onClick={() => {
                      activarAudio();
                      sonar('toque');
                      decir(saludoRegreso.frase, idioma);
                    }}
                  >
                    <SpeakerHigh size={24} weight="duotone" aria-hidden="true" />
                  </button>
                </div>
                {dobleToque && (
                  <p className="casa__saludo-sub">
                    Toca una tarjeta para oír su nombre y vuelve a tocarla para entrar.
                  </p>
                )}
                {ninos.length > 1 && (
                  <div className="casa__perfiles" role="group" aria-label="Cambiar de niño">
                    {ninos.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        className="casa__perfil-chip"
                        aria-pressed={n.id === activo}
                        onClick={() => cambiarNino(n.id)}
                      >
                        {n.apodo}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Tarea del día compacta arriba de la cuadrícula cuando hay al menos una pendiente */}
            {primeraPendiente && (
              <section
                className={`casa__tarea-dia${seleccionada === 'tarea-dia' ? ' casa__tarea-dia--seleccionada' : ''}`}
                aria-label={`Tarea del día: ${primeraPendiente.titulo}`}
              >
                <button
                  type="button"
                  className="casa__tarea-dia-cuerpo"
                  onClick={() =>
                    manejarTarjeta(
                      'tarea-dia',
                      `Tarea del día: ${primeraPendiente.titulo}, de ${primeraPendiente.materia}`,
                      () => abrirTareaDelDia(primeraPendiente),
                      'fiesta',
                    )
                  }
                >
                  <div className="casa__tarea-dia-info">
                    <div className="casa__tarea-dia-metas">
                      <span className="casa__tarea-dia-insignia">
                        <ClipboardText size={16} weight="duotone" aria-hidden="true" />
                        <span>Tarea del día</span>
                      </span>
                      <span className="tarea-card__materia">{primeraPendiente.materia}</span>
                    </div>
                    <h3 className="casa__tarea-dia-titulo">{primeraPendiente.titulo}</h3>
                    {primeraPendiente.hasta && (
                      <span className="tarea-card__fecha">
                        <CalendarBlank size={16} weight="duotone" aria-hidden="true" />
                        <span>Para el {fechaLargaCo(primeraPendiente.hasta)}</span>
                      </span>
                    )}
                  </div>
                  <span className="casa__tarea-dia-cta" aria-hidden="true">
                    <Play size={22} weight="duotone" />
                    <span>{seleccionada === 'tarea-dia' ? 'Toca otra vez' : 'Hacer tarea'}</span>
                  </span>
                </button>
                <button
                  type="button"
                  className="casa__btn-icono casa__btn-icono--voz casa__tarea-dia-voz"
                  aria-label={`Escuchar la tarea del día: ${primeraPendiente.titulo}`}
                  onClick={() => {
                    activarAudio();
                    sonar('toque');
                    const fecha = primeraPendiente.hasta
                      ? ` Es para el ${fechaLargaCo(primeraPendiente.hasta)}.`
                      : '';
                    decir(
                      `Tarea del día: ${primeraPendiente.titulo}, de ${primeraPendiente.materia}.${fecha}`,
                      idioma,
                    );
                  }}
                >
                  <SpeakerHigh size={24} weight="duotone" aria-hidden="true" />
                </button>
              </section>
            )}

            {/* Cuadrícula de 6 tarjetas del niño */}
            <section className="casa__rejilla" aria-label="Tarjetas del estudiante">
              <button
                type="button"
                className={`casa__tarjeta casa__tarjeta--jugar${seleccionada === 'jugar' ? ' casa__tarjeta--seleccionada' : ''}${!primeraPendiente && saludoRegreso.tarjetaSugerida === 'jugar' ? ' casa__tarjeta--sugerida' : ''}`}
                onClick={() =>
                  manejarTarjeta(
                    'jugar',
                    misionAContinuar ? `Jugar. Seguir en ${misionAContinuar.titulo}` : 'Jugar',
                    abrirJugar,
                    'fiesta',
                  )
                }
              >
                {misionAContinuar ? (
                  <span className="casa__tarjeta-sello casa__tarjeta-sello--seguir">Seguir</span>
                ) : (
                  !primeraPendiente &&
                  saludoRegreso.tarjetaSugerida === 'jugar' && (
                    <span className="casa__tarjeta-hoy">{saludoRegreso.etiquetaSugerida}</span>
                  )
                )}
                {seleccionada === 'jugar' && <span className="casa__tarjeta-paso">Toca otra vez</span>}
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <GameController size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Jugar</span>
                {misionAContinuar && (
                  <span className="casa__tarjeta-sub">{misionAContinuar.titulo}</span>
                )}
              </button>

              <button
                type="button"
                className={`casa__tarjeta casa__tarjeta--tareas${seleccionada === 'tareas' ? ' casa__tarjeta--seleccionada' : ''}`}
                onClick={() => manejarTarjeta('tareas', 'Tareas', () => setSeccion('tareas'))}
              >
                {tareaCelebrada ? (
                  <span className="casa__tarjeta-sello casa__tarjeta-sello--hecha" aria-label="Tarea hecha">
                    <SealCheck size={16} weight="duotone" aria-hidden="true" />
                    <span>Hecha</span>
                  </span>
                ) : (
                  pendientesCount > 0 && (
                    <span className="casa__tarjeta-sello" aria-label={`${pendientesCount} pendientes`}>
                      {pendientesCount}
                    </span>
                  )
                )}
                {seleccionada === 'tareas' && <span className="casa__tarjeta-paso">Toca otra vez</span>}
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <ClipboardText size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Tareas</span>
              </button>

              <button
                type="button"
                className={`casa__tarjeta casa__tarjeta--logros${seleccionada === 'logros' ? ' casa__tarjeta--seleccionada' : ''}`}
                onClick={() => manejarTarjeta('logros', 'Mis logros', () => setSeccion('logros'), 'estrella')}
              >
                {hayCalcomaniaNueva && (
                  <span className="casa__tarjeta-hoy casa__tarjeta-hoy--nueva">¡Nueva!</span>
                )}
                <span className="casa__tarjeta-sello" aria-label={`${totalCalcomanias} calcomanías`}>
                  {totalCalcomanias}
                </span>
                {seleccionada === 'logros' && <span className="casa__tarjeta-paso">Toca otra vez</span>}
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <Medal size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Mis logros</span>
              </button>

              <button
                type="button"
                className={`casa__tarjeta casa__tarjeta--midia${seleccionada === 'mi-dia' ? ' casa__tarjeta--seleccionada' : ''}`}
                onClick={() => manejarTarjeta('mi-dia', 'Mi día', () => setSeccion('mi-dia'))}
              >
                {seleccionada === 'mi-dia' && <span className="casa__tarjeta-paso">Toca otra vez</span>}
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <CalendarDots size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Mi día</span>
              </button>

              <button
                type="button"
                className={`casa__tarjeta casa__tarjeta--aprendo${seleccionada === 'aprendo' ? ' casa__tarjeta--seleccionada' : ''}`}
                onClick={() => manejarTarjeta('aprendo', 'Lo que aprendo', () => setSeccion('aprendo'))}
              >
                {seleccionada === 'aprendo' && <span className="casa__tarjeta-paso">Toca otra vez</span>}
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <BookOpen size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Lo que aprendo</span>
              </button>

              <button
                type="button"
                className={`casa__tarjeta casa__tarjeta--videos${seleccionada === 'videos' ? ' casa__tarjeta--seleccionada' : ''}`}
                onClick={() =>
                  manejarTarjeta(
                    'videos',
                    'Videos. Muy pronto podrás ver aquí los capítulos de Goma y sus amigos.',
                    () => setSeccion('videos'),
                  )
                }
              >
                <span className="casa__tarjeta-sello">Muy pronto</span>
                {seleccionada === 'videos' && <span className="casa__tarjeta-paso">Toca otra vez</span>}
                <span className="casa__tarjeta-ico" aria-hidden="true">
                  <FilmStrip size={48} weight="duotone" />
                </span>
                <span className="casa__tarjeta-nombre">Videos</span>
              </button>
            </section>

            {/* Tarjeta sostenida "Para la familia" (zona de adultos) */}
            <section className="casa__familia-caja" aria-label="Acceso para adultos">
              <BotonSostenido
                ms={MS_PUERTA_FAMILIA}
                className="casa__puerta-familia"
                onListo={() => {
                  activarAudio();
                  sonar('acierto');
                  setPistaFamilia(false);
                  setSeleccionada(null);
                  onAbrirFamilia();
                }}
                onCorto={() => {
                  activarAudio();
                  sonar('toque');
                  setPistaFamilia(true);
                }}
              >
                <span className="casa__puerta-familia-izq">
                  <span className="casa__puerta-familia-ico" aria-hidden="true">
                    <LockSimple size={24} weight="duotone" />
                  </span>
                  <span className="casa__puerta-familia-textos">
                    <span className="casa__puerta-familia-titulo">Para la familia</span>
                    <span className="casa__puerta-familia-sub">
                      Mi semana, progreso, asistencia, notas y buzón
                    </span>
                  </span>
                </span>
              </BotonSostenido>
              {pistaFamilia && (
                <p className="casa__pista-familia" role="status">
                  Mantenga presionado 2 segundos para abrir la zona de adultos.
                </p>
              )}
            </section>
          </>
        )}

        {seccion === 'tareas' && (
          <Suspense fallback={<p>Cargando tareas…</p>}>
            <VistaTareas
              estudianteId={activo}
              cartillaId={cartilla.id}
              grado={gradoDeCartilla(cartilla.id, cartilla.grado)}
              tareasReales={tareasReales}
              misionesTerritorio={territorio.misiones}
              idiomaVoz={idioma}
              onAbrirMision={onAbrirMision}
              tareaInicialMuyPronto={tareaMuyProntoInicial}
              onLimpiarMuyPronto={() => setTareaMuyProntoInicial(null)}
            />
          </Suspense>
        )}

        {seccion === 'logros' && (
          <Suspense fallback={<p>Cargando tus logros…</p>}>
            <VistaLogros estudianteId={activo} idiomaVoz={idioma} />
          </Suspense>
        )}

        {seccion === 'mi-dia' && (
          <Suspense fallback={<p>Cargando tu día…</p>}>
            <VistaMiDiaBuzon
              vista="mi-dia"
              estudianteId={activo}
              apodo={ninoActual?.apodo ?? 'Sin tarjeta'}
              cartillaId={cartilla.id}
              idiomaVoz={idioma}
              datosEjemplo={datosMiDiaEjemplo}
              ocultarAvisoOffline
              modoNino
            />
          </Suspense>
        )}

        {seccion === 'aprendo' && (
          <Suspense fallback={<p>Cargando temas…</p>}>
            <VistaLoQueAprendo cartilla={cartilla} territorio={territorio} idiomaVoz={idioma} />
          </Suspense>
        )}

        {seccion === 'videos' && (
          <section aria-label="Videos muy pronto" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="subvista__encabezado">
              <div>
                <h2 className="subvista__titulo">Videos · Muy pronto</h2>
                <p className="subvista__intro">
                  Toca cualquier capítulo para escucharlo. Muy pronto podrás verlos aquí.
                </p>
              </div>
              <button
                type="button"
                className="casa__btn-icono casa__btn-icono--voz"
                aria-label="Escuchar aviso de videos"
                onClick={() => {
                  activarAudio();
                  sonar('toque');
                  decir(
                    'Muy pronto llegarán los capítulos de Goma, Cuadrito, Renglón y Postal para acompañarte en cada tema.',
                    idioma,
                  );
                }}
              >
                <SpeakerHigh size={26} weight="duotone" aria-hidden="true" />
              </button>
            </div>

            <div className="subvista__lista">
              {CAPITULOS_VIDEO_EJEMPLO.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  className="videos__tarjeta"
                  onClick={() => {
                    activarAudio();
                    sonar('toque');
                    decir(`Capítulo ${v.numero}: ${v.titulo}, de ${v.materia}. Muy pronto disponible.`, idioma);
                  }}
                >
                  <span className="videos__num" aria-hidden="true">
                    <PlayCircle size={28} weight="duotone" />
                  </span>
                  <span className="videos__cuerpo">
                    <span className="tarea-card__motor" style={{ alignSelf: 'flex-start' }}>
                      Cap. {v.numero} · {v.materia}
                    </span>
                    <strong className="videos__titulo">{v.titulo}</strong>
                  </span>
                  <span className="videos__voz" aria-hidden="true">
                    <SpeakerHigh size={22} weight="duotone" />
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
