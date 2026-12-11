// Portada de un aparato nuevo: los mapas de los cuatro periodos pasan despacio al fondo, Goma
// saluda y hay dos puertas grandes ("Estudiante y familia" con la pelota y "Soy profe"), además
// de la entrada discreta del colegio abajo. Sin movimiento si el aparato pide menos movimiento.
import { useState } from 'react';
import '@fontsource/outfit/latin-400.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import { Basketball, Buildings, CaretRight, Chalkboard } from '@phosphor-icons/react';
import { activarAudio, sonar } from '../audio';
import { dibujo } from '../marca';
import { iconoPelota } from '../pelotas';
import type { Paquete } from './comun';
import './portada.css';

export function Portada({
  paquete,
  onEstudiante,
  onAdulto,
}: {
  paquete: Paquete;
  onEstudiante: () => void;
  onAdulto: () => void;
}) {
  const [sinPelotaImg, setSinPelotaImg] = useState(false);
  const [gomaSrc, setGomaSrc] = useState(paquete.base + paquete.presentador);
  const [sinGomaImg, setSinGomaImg] = useState(false);

  return (
    <main className="portada">
      {/* Al fondo pasan despacio los mapas de los cuatro periodos: barrio, valle, bosque y páramo. */}
      <div className="portada__fondo" aria-hidden="true">
        <div className="portada__cinta">
          {[1, 2, 3, 4, 1, 2, 3, 4].map((n, i) => (
            <img
              key={i}
              src={`/portada/mapa-${n}.webp`}
              alt=""
              width="540"
              height="675"
              decoding="async"
              draggable={false}
              onLoad={(e) => e.currentTarget.classList.add('es-lista')}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ))}
        </div>
        <div className="portada__velo" />
      </div>

      <div className="portada__contenido">
        {!sinGomaImg && (
          <img
            className="portada__goma"
            src={gomaSrc}
            alt=""
            width="280"
            height="263"
            draggable={false}
            onError={() => {
              const respaldo = dibujo('goma-saludar');
              if (gomaSrc !== respaldo) setGomaSrc(respaldo);
              else setSinGomaImg(true);
            }}
          />
        )}
        <h1 className="portada__titulo">{paquete.titulo}</h1>
        <p className="portada__lema">Cartillas vivas de matemáticas, español e inglés, de transición a quinto.</p>

        <div className="portada__puertas">
          <button
            type="button"
            className="rol-card rol-card--nino soy-estudiante"
            onClick={() => {
              activarAudio();
              onEstudiante();
            }}
          >
            <span className="rol-card__ico" aria-hidden="true">
              {sinPelotaImg ? (
                <Basketball size={30} weight="duotone" />
              ) : (
                <img
                  src={iconoPelota('futbol')}
                  alt=""
                  width="44"
                  height="44"
                  draggable={false}
                  onError={() => setSinPelotaImg(true)}
                />
              )}
            </span>
            <span className="rol-card__txt">
              <span className="rol-card__titulo">Estudiante y familia</span>
              <span className="rol-card__sub">La casa del niño: juegos, tareas, logros y la zona para la familia</span>
            </span>
            <span className="rol-card__flecha" aria-hidden="true">
              <CaretRight size={20} weight="bold" />
            </span>
          </button>

          <button
            type="button"
            className="rol-card rol-card--profe soy-adulto"
            onClick={() => {
              activarAudio();
              onAdulto();
            }}
          >
            <span className="rol-card__ico" aria-hidden="true">
              <Chalkboard size={28} weight="duotone" />
            </span>
            <span className="rol-card__txt">
              <span className="rol-card__titulo">Soy profe</span>
              <span className="rol-card__sub">Clase de hoy, grupo, cartillas y vista para proyectar</span>
            </span>
            <span className="rol-card__flecha" aria-hidden="true">
              <CaretRight size={20} weight="bold" />
            </span>
          </button>
        </div>

        <div className="portada__pie">
          <button
            type="button"
            className="portada__colegio"
            onClick={() => {
              activarAudio();
              onAdulto();
            }}
          >
            <Buildings size={22} weight="duotone" aria-hidden="true" />
            <span>Zona Colegio · Coordinación y rectoría</span>
          </button>
          <a
            className="portada__priv"
            href="/privacidad/"
            onClick={() => {
              activarAudio();
              sonar('toque');
            }}
          >
            Política de privacidad (Ley 1581)
          </a>
        </div>
      </div>
    </main>
  );
}
