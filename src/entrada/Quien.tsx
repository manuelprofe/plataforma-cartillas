// La única pantalla de inicio de la plataforma (`/`): cuatro puertas (estudiante, familia, docente y
// coordinación), siempre las mismas y siempre a la vista. Si el celular ya recuerda niños, sus pelotas
// salen encima para entrar sin PIN. La puerta de la familia se sostiene 2 segundos cuando hay niños
// guardados (la instrucción solo la entiende quien lee); si no hay, pide la tarjeta del niño.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Buildings, Chalkboard, LockSimple, SpeakerHigh, UsersThree, X } from '@phosphor-icons/react';
import { activarAudio, decir, sonar } from '../audio';
import { BotonSostenido } from '../BotonSostenido';
import { dibujo } from '../marca';
import type { PerfilNino } from '../perfiles';
import { progresoDe } from '../progreso';
import { colorPelotaDe, iconoPelota, pelotaDe, type ColorPelota, type DisenoPelota } from '../pelotas';
import { Disco, type Paquete } from './comun';
import './entrada.css';

const BIENVENIDA = '¡Hola! Bienvenido a El Cuaderno de Goma';
const MS_ELEGIR = 320;
const MS_ACUDIENTE = 2000;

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

/** Docentes y coordinación tienen la misma entrada con cuenta; `para` solo cambia el título. */
const irAAdultos = (para: 'docente' | 'coordinacion') => {
  activarAudio();
  sonar('toque');
  location.assign(`/adultos?para=${para}`);
};

function Contenido({ icono, titulo, sub }: { icono: ReactNode; titulo: string; sub: string }) {
  return (
    <>
      <span className="acceso__ico" aria-hidden="true">
        {icono}
      </span>
      <span className="acceso__titulo">{titulo}</span>
      <span className="acceso__sub">{sub}</span>
    </>
  );
}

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
  /** Abre la zona "Para la familia" de un niño guardado. */
  onAcudiente: (perfil: PerfilNino) => void;
  /** Familia en un aparato sin niños: pide la tarjeta y al entrar abre "Para la familia". */
  onFamilia: () => void;
}

export function Quien({
  paquete,
  perfiles,
  onPerfil,
  onInvitado,
  onTarjeta,
  onAcudiente,
  onFamilia,
}: Props) {
  const [elegido, setElegido] = useState<string | null>(null);
  const [modoAcudiente, setModoAcudiente] = useState(false);
  const [pistaAcudiente, setPistaAcudiente] = useState(false);
  const [gomaSrc, setGomaSrc] = useState(paquete.base + paquete.presentador);
  const [gomaFiestaSrc, setGomaFiestaSrc] = useState(paquete.base + paquete.presentadorFiesta);
  const [sinGomaImg, setSinGomaImg] = useState(false);
  const espera = useRef<number | undefined>(undefined);

  useEffect(() => {
    decir(BIENVENIDA, 'es-CO');
    return () => clearTimeout(espera.current);
  }, []);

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
    if (perfiles.length === 1) {
      sonar('acierto');
      onAcudiente(perfiles[0]);
      return;
    }
    sonar('toque');
    setModoAcudiente(true);
    decir('Elija el niño para abrir la zona Para la familia.', 'es-CO');
  };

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
            <>
              <nav className="accesos" aria-label="¿Quién entra?">
                <button
                  type="button"
                  className="acceso acceso--estudiante"
                  onClick={() => {
                    activarAudio();
                    sonar('acierto');
                    onTarjeta();
                  }}
                >
                  <Contenido icono={<img src={iconoPelota('futbol')} alt="" width="48" height="48" draggable={false} />} titulo="Estudiante" sub={hayPerfiles ? 'Otra tarjeta' : 'Con tu tarjeta'} />
                </button>
                {hayPerfiles ? (
                  <BotonSostenido
                    ms={MS_ACUDIENTE}
                    className="acceso acceso--familia"
                    onListo={abrirComoAcudiente}
                    onCorto={() => {
                      activarAudio();
                      sonar('toque');
                      setPistaAcudiente(true);
                    }}
                  >
                    <Contenido icono={<UsersThree size={34} weight="duotone" />} titulo="Familia" sub="Mantenga presionado" />
                  </BotonSostenido>
                ) : (
                  <button
                    type="button"
                    className="acceso acceso--familia"
                    onClick={() => {
                      activarAudio();
                      sonar('toque');
                      onFamilia();
                    }}
                  >
                    <Contenido icono={<UsersThree size={34} weight="duotone" />} titulo="Familia" sub="Con la tarjeta del niño" />
                  </button>
                )}
                <button type="button" className="acceso acceso--docente" onClick={() => irAAdultos('docente')}>
                  <Contenido icono={<Chalkboard size={34} weight="duotone" />} titulo="Docente" sub="Con su correo" />
                </button>
                <button type="button" className="acceso acceso--coordinacion" onClick={() => irAAdultos('coordinacion')}>
                  <Contenido icono={<Buildings size={34} weight="duotone" />} titulo="Coordinación" sub="Con su correo" />
                </button>
              </nav>
              {pistaAcudiente && hayPerfiles && (
                <p className="quien__pista-acudiente" role="status">
                  Mantenga presionado 2 segundos para abrir la zona Para la familia.
                </p>
              )}
            </>
          )}

          <footer className="quien__pie-enlaces">
            {!modoAcudiente && (
              <button
                type="button"
                className="pie-enlace jugar-invitado"
                onClick={() => {
                  activarAudio();
                  sonar('toque');
                  onInvitado();
                }}
              >
                Probar sin tarjeta
              </button>
            )}
            <a className="pie-enlace" href="/privacidad/">
              Política de privacidad
            </a>
          </footer>
        </section>
      </div>
    </main>
  );
}
