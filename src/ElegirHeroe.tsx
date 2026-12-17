// Antes de empezar, el niño elige el diseño de su pelota para recorrer los mapas y los juegos.
// Todo se elige tocando dibujos: la pelota elegida rebota con "bum" y un botón grande confirma.
import { lazy, Suspense, useState } from 'react';
import type { Heroe } from './tipos';
import { activarAudio, decir, fijarSilencio, sonar, useSilencio } from './audio';
import { elegirPelota } from './progreso';
import { sincronizar } from './perfiles';
import { DISENOS_PELOTA, iconoPelota, type DisenoPelota } from './pelotas';

const Pelota = lazy(() => import('./Pelota').then((m) => ({ default: m.Pelota })));

interface Props {
  heroes: Heroe[];
  base: string;
  vozEspanol: string;
  elegido?: string;
  pelotaElegida?: DisenoPelota;
  onElegir: (id: string) => void;
}

export function ElegirHeroe({ heroes, vozEspanol, elegido, pelotaElegida, onElegir }: Props) {
  const [marcada, setMarcada] = useState<DisenoPelota | undefined>(pelotaElegida);
  const silenciado = useSilencio();

  return (
    <div className="elegir">
      <div className="elegir__cabeza">
        <h1>¿Con qué pelota quieres jugar?</h1>
        <button
          type="button"
          className={`boton-sonido${silenciado ? ' es-silencio' : ''}`}
          aria-pressed={silenciado}
          aria-label={silenciado ? 'Activar el sonido para escuchar la pelota' : 'Apagar el sonido de la plataforma'}
          onClick={() => {
            fijarSilencio(!silenciado);
            if (silenciado) sonar('toque');
          }}
        >
          {silenciado ? '🔇' : '🔊'}
        </button>
      </div>

      <div className="elegir__pelotas" role="group" aria-label="Diseños de pelota">
        {DISENOS_PELOTA.map((p) => {
          const activa = marcada === p.id;
          return (
            <button
              key={p.id}
              type="button"
              className={`elegir__pelota${activa ? ' es-elegido' : ''}`}
              aria-pressed={activa}
              aria-label={`Pelota de ${p.nombre}`}
              onClick={() => {
                activarAudio();
                setMarcada(p.id);
                decir(p.saludo, vozEspanol);
              }}
            >
              {activa ? (
                <div className="elegir__muestra">
                  <Suspense fallback={<img className="elegir__pelota-icono" src={iconoPelota(p.id)} alt="" width="112" height="112" draggable={false} />}>
                    <Pelota diseno={p.id} estela="numeros" tam={92} rebotando sonido />
                  </Suspense>
                </div>
              ) : (
                <div className="elegir__muestra">
                  <img className="elegir__pelota-icono" src={iconoPelota(p.id)} alt="" width="112" height="112" draggable={false} />
                </div>
              )}
              <span>{p.nombre}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="boton-jugar"
        aria-label="Empezar con esta pelota"
        disabled={!marcada}
        onClick={() => {
          if (!marcada) return;
          activarAudio();
          elegirPelota(marcada);
          void sincronizar();
          sonar('fiesta');
          onElegir(elegido ?? heroes[0]?.id ?? 'tavi');
        }}
      >
        ✓
      </button>
    </div>
  );
}
