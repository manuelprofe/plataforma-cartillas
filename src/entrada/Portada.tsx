// Portada de un aparato nuevo: los mapas de los cuatro periodos pasan despacio al fondo, Goma
// saluda y hay tres puertas visibles: "Soy estudiante", "Soy profe" y "Soy familia" (con reto de
// adulto antes de abrir datos). Sin movimiento si el aparato pide menos movimiento (portada.css).
import '@fontsource/outfit/latin-400.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import '@fontsource/outfit/latin-800.css';
import { Buildings, CaretRight, Chalkboard, House, LockSimple } from '@phosphor-icons/react';
import { activarAudio } from '../audio';
import { iconoPelota } from '../pelotas';
import type { Paquete } from './comun';
import './portada.css';

export function Portada({
  paquete,
  onEstudiante,
  onAdulto,
  onFamilia,
}: {
  paquete: Paquete;
  onEstudiante: () => void;
  onAdulto: () => void;
  onFamilia: () => void;
}) {
  return (
    <main className="portada">
      {/* Al fondo pasan despacio los mapas de los cuatro periodos: barrio, valle, bosque y páramo. */}
      <div className="portada__fondo" aria-hidden="true">
        <div className="portada__cinta">
          {[1, 2, 3, 4, 1, 2, 3, 4].map((n, i) => (
            <img key={i} src={`/portada/mapa-${n}.webp`} alt="" width="540" height="675" decoding="async" draggable={false} onLoad={(e) => e.currentTarget.classList.add('es-lista')} />
          ))}
        </div>
        <div className="portada__velo" />
      </div>

      <div className="portada__contenido">
        <img className="portada__goma" src={paquete.base + paquete.presentador} alt="" width="280" height="263" draggable={false} />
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
            <span className="rol-card__ico">
              <img src={iconoPelota('futbol')} alt="" width="44" height="44" draggable={false} />
            </span>
            <span className="rol-card__txt">
              <span className="rol-card__titulo">Soy estudiante</span>
              <span className="rol-card__sub">Juega con tu pelota en el mapa y gana calcomanías</span>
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

          <button
            type="button"
            className="rol-card rol-card--familia soy-familia"
            onClick={() => {
              activarAudio();
              onFamilia();
            }}
          >
            <span className="rol-card__ico" aria-hidden="true">
              <House size={28} weight="duotone" />
            </span>
            <span className="rol-card__txt">
              <span className="rol-card__titulo">Soy familia</span>
              <span className="rol-card__sub">Horario, uniforme del día, novedades y buzón privado</span>
              <span className="rol-card__sello">
                <LockSimple size={15} weight="duotone" aria-hidden="true" />
                <span>Pide reto sencillo antes de abrir datos</span>
              </span>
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
          <a className="portada__priv" href="/privacidad/">
            Política de privacidad (Ley 1581)
          </a>
        </div>
      </div>
    </main>
  );
}
