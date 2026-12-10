// Personalizador de la pelota del niño: permite cambiar el diseño de la pelota y su estela
// desbloqueable en cualquier momento desde el mapa, guardando la elección en el perfil local
// sin tocar la base de datos y sin accesorios (decisión de Manuel en docs/fichas/pelota-del-nino.md).
import { useState } from 'react';
import { Calcomania } from './Calcomania';
import type { Accesorio, Estela, Heroe, Ranura } from './tipos';
import { activarAudio, fijarSilencio, sonar, sonarBum, useSilencio } from './audio';
import { elegirEstela, elegirPelota, useProgreso } from './progreso';
import { sincronizar } from './perfiles';
import { DISENOS_PELOTA, ESTELAS_PELOTA, iconoPelota, pelotaDe, resolverEstelaPelota, type DisenoPelota } from './pelotas';
import { Pelota } from './Pelota';

export interface PropsVestidor {
  heroe: Heroe;
  accesorios: Accesorio[];
  estelas: Estela[];
  estela: string;
  estrellas: number;
  puestos: Partial<Record<Ranura, string>>;
  vistos: string[];
  base: string;
  /** Tocó una estela que aún no se abre: el guía lo anima. */
  alTocarCerrada: () => void;
  onCerrar: () => void;
}

export function Vestidor({ estelas, estrellas, alTocarCerrada, onCerrar }: PropsVestidor) {
  const progreso = useProgreso();
  const silenciado = useSilencio();
  const [tiembla, setTiembla] = useState<string | null>(null);
  const [reboteExtra, setReboteExtra] = useState(0);

  const diseno: DisenoPelota = pelotaDe(progreso.pelota);
  const misionesHechas = Object.keys(progreso.misiones).length;
  const estelaCartilla = estelas.find((e) => e.id === progreso.estela && estrellas >= e.estrellas) ?? estelas[0];
  const estelaActiva = resolverEstelaPelota(progreso.estela, misionesHechas, estelaCartilla?.colores);

  const tocarCerrada = (id: string) => {
    sonar('intenta');
    setTiembla(id);
    alTocarCerrada();
  };

  const seleccionarPelota = (id: DisenoPelota) => {
    activarAudio();
    elegirPelota(id);
    void sincronizar();
    sonarBum();
    setReboteExtra((n) => n + 1);
  };

  return (
    <div className="panel" role="dialog" aria-label="Elegir tu pelota y tu estela">
      <div className="panel__caja vestidor">
        <div className="panel__cabeza">
          <strong className="vestidor__cuenta" aria-label={`${estrellas} calcomanías y ${misionesHechas} misiones completadas`}>
            <Calcomania alto={30} /> {estrellas}
          </strong>
          <div className="vestidor__acciones">
            <button
              type="button"
              className={`boton-sonido${silenciado ? ' es-silencio' : ''}`}
              aria-pressed={silenciado}
              aria-label={silenciado ? 'Activar el sonido para oír los rebotes' : 'Apagar el sonido de la plataforma'}
              onClick={() => {
                fijarSilencio(!silenciado);
                if (silenciado) sonar('toque');
              }}
            >
              {silenciado ? '🔇' : '🔊'}
            </button>
            <button type="button" className="panel__cerrar" onClick={onCerrar} aria-label="Cerrar">
              ✕
            </button>
          </div>
        </div>

        <div className="vestidor__cuerpo">
          <button
            type="button"
            className="vestidor__pelota-escena"
            aria-label="Hacer rebotar tu pelota para escuchar su sonido"
            onClick={() => {
              activarAudio();
              sonarBum();
              setReboteExtra((n) => n + 1);
            }}
          >
            <Pelota
              key={reboteExtra}
              diseno={diseno}
              estela={estelaActiva.id}
              misionesHechas={misionesHechas}
              coloresEstela={estelaActiva.colores}
              tam={98}
              rebotando
              sonido={false}
              mostrarEstela
            />
          </button>

          <section className="vestidor__seccion" aria-label="Diseño de la pelota">
            <h2 className="vestidor__titulo">Elige tu pelota</h2>
            <div className="vestidor__pelotas" role="group" aria-label="Diseños de pelota">
              {DISENOS_PELOTA.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`vestidor__pelota${diseno === p.id ? ' es-elegido' : ''}`}
                  aria-pressed={diseno === p.id}
                  aria-label={`Pelota de ${p.nombre}`}
                  onClick={() => seleccionarPelota(p.id)}
                >
                  <img src={iconoPelota(p.id)} alt="" width="50" height="50" draggable={false} />
                  <span>{p.nombre}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="vestidor__seccion" aria-label="Estela de la pelota">
            <h2 className="vestidor__titulo">Elige tu estela</h2>
            <div className="estelas__pelota" role="group" aria-label="Estelas disponibles">
              {ESTELAS_PELOTA.map((e) => {
                const abierta = misionesHechas >= e.misiones;
                const elegida = estelaActiva.id === e.id;
                return (
                  <button
                    key={e.id}
                    type="button"
                    className={`estelas__una${elegida ? ' es-elegido' : ''}${abierta ? '' : ' es-cerrada'}${tiembla === e.id ? ' es-tiembla' : ''}`}
                    aria-pressed={elegida}
                    aria-label={abierta ? `Estela de ${e.nombre}` : `Estela de ${e.nombre}, que se abre al completar ${e.misiones} misiones`}
                    onAnimationEnd={() => setTiembla(null)}
                    onClick={() => {
                      if (!abierta) return tocarCerrada(e.id);
                      activarAudio();
                      sonar('acierto');
                      elegirEstela(e.id);
                    }}
                  >
                    {e.tipo === 'chispas' ? (
                      <span
                        className="estelas__muestra-chispas"
                        style={{ background: `conic-gradient(${[...e.colores, e.colores[0]].join(', ')})` }}
                        aria-hidden="true"
                      />
                    ) : (
                      <span className={e.tipo === 'texto' ? 'estelas__muestra-texto' : undefined} aria-hidden="true">
                        {e.muestra}
                      </span>
                    )}
                    {!abierta && (
                      <span className="estelas__candado" aria-hidden="true">
                        🔒 {e.misiones}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
