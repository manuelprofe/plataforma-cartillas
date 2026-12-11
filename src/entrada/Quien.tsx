// Bienvenida del estudiante y la familia (`/`): Goma saluda en el estilo de la casa del niño.
// Si el celular ya recuerda niños, sus pelotas aparecen primero para entrar sin PIN. Para quien
// entra por primera vez, "Entrar con mi tarjeta" es la opción principal y "Probar sin tarjeta"
// queda como alternativa secundaria y discreta. Abajo viven "Soy el acudiente", "Cambiar quién
// entra" (sin niños guardados) y "Soy profe o coordinador".
// La primera vez en un aparato sin niños ni avance se muestra la portada con dos puertas grandes:
// "Estudiante y familia" y "Soy profe" (más la entrada discreta del colegio abajo).
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { IdentificationCard, LockSimple, PlayCircle, SpeakerHigh, X } from '@phosphor-icons/react';
import { activarAudio, decir, sonar } from '../audio';
import { BotonSostenido } from '../BotonSostenido';
import { dibujo } from '../marca';
import type { PerfilNino } from '../perfiles';
import { progresoDe } from '../progreso';
import { colorPelotaDe, pelotaDe, type ColorPelota, type DisenoPelota } from '../pelotas';
import { Disco, type Paquete } from './comun';
import './entrada.css';

// La portada se ve una sola vez por aparato: se carga aparte para no pesar en cada visita.
const Portada = lazy(() => import('./Portada').then((m) => ({ default: m.Portada })));

const BIENVENIDA = '¡Hola! Bienvenido a El Cuaderno de Goma';
const MS_ELEGIR = 320;
const MS_ACUDIENTE = 2000;
const LLAVE_SOY = 'pc_soy_v1';
const LLAVE_PROGRESO = 'pc_progreso_v4';

/** ¿Hay que preguntar quién entra? Solo si nadie eligió ni jugó en este aparato. */
function preguntarQuien(): boolean {
  try {
    return !localStorage.getItem(LLAVE_SOY) && !localStorage.getItem(LLAVE_PROGRESO);
  } catch {
    return false;
  }
}

function recordarSoy(valor: 'estudiante' | 'adulto' | null) {
  try {
    if (valor) localStorage.setItem(LLAVE_SOY, valor);
    else localStorage.removeItem(LLAVE_SOY);
  } catch {
    /* sin almacenamiento: se vuelve a preguntar la próxima vez */
  }
}

// Juegos cerrados al público mientras se terminan los mapas y juegos nuevos (decisión de Manuel, 8 dic). Para
// probarlos se abre una vez el sitio con `?vista-previa=1` (o una vista previa `?cartilla=`), que queda en el
// aparato; `?vista-previa=0` la quita. Cuando estén listos, basta con poner JUEGOS_PUBLICOS en true.
export const JUEGOS_PUBLICOS = false;
const LLAVE_VISTA = 'pc_vista_previa_v1';
export function juegosAbiertos(): boolean {
  if (JUEGOS_PUBLICOS) return true;
  try {
    const q = new URLSearchParams(location.search);
    if (q.get('vista-previa') === '0') localStorage.removeItem(LLAVE_VISTA);
    else if (q.get('vista-previa') === '1' || q.get('cartilla')) localStorage.setItem(LLAVE_VISTA, '1');
    return localStorage.getItem(LLAVE_VISTA) === '1';
  } catch {
    return false;
  }
}

const irAAdultos = () => {
  activarAudio();
  sonar('toque');
  recordarSoy('adulto');
  location.assign('/adultos');
};

interface Props {
  paquete: Paquete;
  perfiles: PerfilNino[];
  /** Personaje del invitado, si ya eligió. */
  heroeInvitado?: string;
  /** Pelota del invitado, si ya la eligió. */
  pelotaInvitado?: DisenoPelota;
  /** Color de la pelota del invitado, si ya lo eligió. */
  colorPelotaInvitado?: ColorPelota;
  onPerfil: (perfil: PerfilNino) => void;
  onInvitado: () => void;
  onTarjeta: () => void;
  /** Abre la zona "Para la familia" para un niño concreto (o para "Sin tarjeta" si se omite). */
  onAcudiente: (perfil?: PerfilNino) => void;
}

export function Quien({
  paquete,
  perfiles,
  onPerfil,
  onInvitado,
  onTarjeta,
  onAcudiente,
}: Props) {
  const [elegido, setElegido] = useState<string | null>(null);
  const [modoAcudiente, setModoAcudiente] = useState(false);
  const [pistaAcudiente, setPistaAcudiente] = useState(false);
  const [preguntar, setPreguntar] = useState(() => !perfiles.length && preguntarQuien());
  const [gomaSrc, setGomaSrc] = useState(paquete.base + paquete.presentador);
  const [gomaFiestaSrc, setGomaFiestaSrc] = useState(paquete.base + paquete.presentadorFiesta);
  const [sinGomaImg, setSinGomaImg] = useState(false);
  const espera = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (preguntar) return;
    decir(BIENVENIDA, 'es-CO');
    return () => clearTimeout(espera.current);
  }, [preguntar]);

  useEffect(() => {
    if (perfiles.length <= 1 && modoAcudiente) setModoAcudiente(false);
  }, [perfiles.length, modoAcudiente]);

  const hablarBienvenida = () => {
    activarAudio();
    sonar('toque');
    decir(BIENVENIDA, 'es-CO');
  };

  const elegir = (id: string, nombre: string | undefined, luego: () => void) => {
    if (elegido) return;
    activarAudio();
    sonar('toque');
    if (nombre) decir(`¡Hola, ${nombre}!`, 'es-CO');
    setElegido(id);
    espera.current = window.setTimeout(luego, MS_ELEGIR);
  };

  const abrirComoAcudiente = () => {
    if (elegido) return;
    activarAudio();
    setPistaAcudiente(false);
    if (perfiles.length === 0) {
      sonar('acierto');
      onAcudiente(undefined);
      return;
    }
    if (perfiles.length === 1) {
      sonar('acierto');
      onAcudiente(perfiles[0]);
      return;
    }
    sonar('toque');
    setModoAcudiente(true);
    decir('Elija el niño para abrir la zona Para la familia.', 'es-CO');
  };

  const volverAPortada = () => {
    activarAudio();
    sonar('toque');
    recordarSoy(null);
    setPreguntar(true);
  };

  if (preguntar) {
    const elegirEstudiante = () => {
      activarAudio();
      sonar('fiesta');
      recordarSoy('estudiante');
      setPreguntar(false);
    };
    return (
      <Suspense fallback={<main className="nino" aria-busy="true" />}>
        <Portada paquete={paquete} onEstudiante={elegirEstudiante} onAdulto={irAAdultos} />
      </Suspense>
    );
  }

  const apodo = perfiles.find((p) => p.id === elegido)?.apodo;
  const hayPerfiles = perfiles.length > 0;

  return (
    <main className={`nino nino--quien bienvenida${hayPerfiles ? ' bienvenida--con-ninos' : ''}`}>
      <div className="bienvenida__marco">
        <section className="bienvenida__saludo" aria-label="Bienvenida de Goma">
          {!sinGomaImg && (
            <img
              className={`bienvenida__goma${elegido ? ' bienvenida__goma--fiesta' : ''}`}
              src={elegido ? gomaFiestaSrc : gomaSrc}
              alt=""
              width="280"
              height="263"
              draggable={false}
              onClick={hablarBienvenida}
              onError={() => {
                if (elegido) {
                  const respaldo = dibujo('goma-celebrar');
                  if (gomaFiestaSrc !== respaldo) setGomaFiestaSrc(respaldo);
                  else setSinGomaImg(true);
                } else {
                  const respaldo = dibujo('goma-saludar');
                  if (gomaSrc !== respaldo) setGomaSrc(respaldo);
                  else setSinGomaImg(true);
                }
              }}
            />
          )}

          <div className="bienvenida__globo" onClick={hablarBienvenida}>
            <h1 className="bienvenida__titulo" aria-live="polite">
              {elegido ? `¡Hola${apodo ? `, ${apodo}` : ''}!` : BIENVENIDA}
            </h1>
            <button
              type="button"
              className="bienvenida__voz"
              aria-label="Escuchar saludo de Goma"
              title="Escuchar a Goma"
              onClick={(e) => {
                e.stopPropagation();
                hablarBienvenida();
              }}
            >
              <SpeakerHigh size={26} weight="duotone" aria-hidden="true" />
            </button>
          </div>
        </section>

        <section className="bienvenida__panel" aria-label="Opciones de entrada">
          {modoAcudiente && (
            <div className="quien__acudiente-aviso" role="region" aria-label="Elegir estudiante para la zona Para la familia">
              <div className="quien__acudiente-texto">
                <span className="quien__acudiente-etiqueta">
                  <LockSimple size={18} weight="duotone" aria-hidden="true" />
                  <span>Para la familia</span>
                </span>
                <h2 className="quien__acudiente-titulo">¿De qué niño quiere abrir la zona para la familia?</h2>
                <p className="quien__acudiente-sub">
                  Toque su pelota para consultar su progreso, asistencia, notas y buzón.
                </p>
              </div>
              <button
                type="button"
                className="quien__acudiente-cancelar"
                onClick={() => {
                  activarAudio();
                  sonar('toque');
                  setModoAcudiente(false);
                }}
              >
                <X size={20} weight="bold" aria-hidden="true" />
                <span>Cancelar</span>
              </button>
            </div>
          )}

          {hayPerfiles && (
            <div className="bienvenida__ninos">
              {!modoAcudiente && (
                <h2 className="bienvenida__subtitulo">Toca tu pelota para entrar</h2>
              )}
              <div
                className={`rejilla bienvenida__pelotas${perfiles.length === 1 ? ' bienvenida__pelotas--uno' : ''}${elegido ? ' rejilla--eligiendo' : ''}`}
              >
                {perfiles.map((p) => {
                  const prog = progresoDe(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={`cara bienvenida__cara${elegido === p.id ? ' cara--elegida' : ''}${modoAcudiente ? ' cara--acudiente' : ''}`}
                      onClick={() => {
                        if (modoAcudiente) {
                          activarAudio();
                          sonar('acierto');
                          onAcudiente(p);
                        } else {
                          elegir(p.id, p.apodo, () => onPerfil(p));
                        }
                      }}
                    >
                      <Disco
                        paquete={paquete}
                        avatar={p.avatar}
                        pelota={pelotaDe(prog.pelota)}
                        colorPelota={colorPelotaDe(prog.colorPelota)}
                      />
                      <span className="cara__apodo">{p.apodo}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {!modoAcudiente && (
            <div className="bienvenida__acciones">
              <div className="bienvenida__accion-fila">
                <button
                  type="button"
                  className="bienvenida__btn-tarjeta"
                  onClick={() => {
                    activarAudio();
                    sonar('acierto');
                    onTarjeta();
                  }}
                >
                  <span className="bienvenida__btn-ico" aria-hidden="true">
                    <IdentificationCard size={30} weight="duotone" />
                  </span>
                  <span className="bienvenida__btn-txt">Entrar con mi tarjeta</span>
                </button>
                <button
                  type="button"
                  className="bienvenida__accion-voz"
                  aria-label="Escuchar: Entrar con mi tarjeta"
                  onClick={() => {
                    activarAudio();
                    sonar('toque');
                    decir('Entrar con mi tarjeta del colegio.', 'es-CO');
                  }}
                >
                  <SpeakerHigh size={24} weight="duotone" aria-hidden="true" />
                </button>
              </div>

              <div className="bienvenida__accion-fila">
                <button
                  type="button"
                  className="bienvenida__btn-invitado jugar-invitado"
                  onClick={() => {
                    activarAudio();
                    sonar('toque');
                    onInvitado();
                  }}
                >
                  <PlayCircle size={24} weight="duotone" aria-hidden="true" />
                  <span>Probar sin tarjeta</span>
                </button>
                <button
                  type="button"
                  className="bienvenida__accion-voz bienvenida__accion-voz--suave"
                  aria-label="Escuchar: Probar sin tarjeta"
                  onClick={() => {
                    activarAudio();
                    sonar('toque');
                    decir('Probar sin tarjeta.', 'es-CO');
                  }}
                >
                  <SpeakerHigh size={22} weight="duotone" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          <footer className="quien__pie">
            {!modoAcudiente && (
              <>
                <BotonSostenido
                  ms={MS_ACUDIENTE}
                  className="pie-acudiente pie-acudiente--sostenido"
                  onListo={abrirComoAcudiente}
                  onCorto={() => {
                    activarAudio();
                    sonar('toque');
                    setPistaAcudiente(true);
                  }}
                >
                  <span className="pie-acudiente__contenido">
                    <LockSimple size={20} weight="duotone" aria-hidden="true" />
                    <span>Soy el acudiente</span>
                  </span>
                </BotonSostenido>
                {pistaAcudiente && (
                  <p className="quien__pista-acudiente" role="status">
                    Mantenga presionado 2 segundos para abrir la zona Para la familia.
                  </p>
                )}
              </>
            )}
            <div className="quien__pie-enlaces">
              {!hayPerfiles && (
                <button type="button" className="pie-adulto" onClick={volverAPortada}>
                  Cambiar quién entra
                </button>
              )}
              <button type="button" className="pie-adulto" onClick={irAAdultos}>
                Soy profe o coordinador
              </button>
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}
