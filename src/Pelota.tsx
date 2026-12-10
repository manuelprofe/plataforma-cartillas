// Pelota animada del niño: recorre los 12 cuadros WebP del rebote con su sombra,
// suena "bum" en cada impacto con el piso (si el sonido está encendido) y deja
// detrás la estela elegida (números, signos, útiles del salón o chispas de colores).
import { useEffect, useRef } from 'react';
import {
  ALTURAS_PELOTA,
  CUADROS_PELOTA,
  PROPORCION_PELOTA,
  infoPelota,
  resolverEstelaPelota,
  spritePelota,
  type DisenoPelota,
} from './pelotas';
import { sonarBum } from './audio';
import './pelota.css';

const PIEZAS_ESTELA = 8;
const sinMovimiento = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export interface PropsPelota {
  diseno: DisenoPelota;
  /** Identificador de la estela elegida ('numeros', 'signos', 'utiles', 'colores' o heredada). */
  estela?: string;
  /** Misiones completadas del perfil, para saber qué estelas están abiertas. */
  misionesHechas?: number;
  /** Colores de respaldo cuando se usa una estela de colores de la cartilla. */
  coloresEstela?: readonly string[];
  /** Ancho en píxeles del cuadro (el alto es 5/3 del ancho y el piso está al 83% desde arriba). */
  tam?: number;
  /** Si está rebotando activamente (al moverse o al mostrarse en el selector). */
  rebotando?: boolean;
  /** Si reproduce el golpe "bum" al tocar el piso; siempre respeta el silencio global. */
  sonido?: boolean;
  /** Dirección horizontal (1 derecha, -1 izquierda) hacia donde avanza, para orientar la estela. */
  direccion?: 1 | -1;
  /** Velocidad de animación en cuadros por segundo (18 fps ≈ un rebote cada 0,67 s). */
  fps?: number;
  /** Dibuja las piezas de la estela alrededor de la pelota mientras rebota. */
  mostrarEstela?: boolean;
  /** Etiqueta accesible opcional; si no se indica, se trata como elemento decorativo. */
  etiqueta?: string;
  className?: string;
}

export function Pelota({
  diseno,
  estela,
  misionesHechas = 0,
  coloresEstela,
  tam = 84,
  rebotando = false,
  sonido = true,
  direccion = 1,
  fps = 18,
  mostrarEstela = true,
  etiqueta,
  className = '',
}: PropsPelota) {
  const tiraRef = useRef<HTMLImageElement>(null);
  const estelaRef = useRef<HTMLDivElement>(null);
  const alto = Math.round(tam * PROPORCION_PELOTA);
  const datosEstela = resolverEstelaPelota(estela, misionesHechas, coloresEstela);

  // Referencia viva para leer props dentro de requestAnimationFrame sin reiniciar el bucle.
  const cfg = useRef({ sonido, direccion, fps, mostrarEstela, datosEstela, tam, alto });
  cfg.current = { sonido, direccion, fps, mostrarEstela, datosEstela, tam, alto };

  useEffect(() => {
    const tira = tiraRef.current;
    if (!tira) return;
    const ponerCuadro = (c: number) => {
      tira.style.transform = `translate3d(${-((c * 100) / CUADROS_PELOTA).toFixed(4)}%, 0, 0)`;
    };

    if (!rebotando || sinMovimiento()) {
      ponerCuadro(0);
      return;
    }

    let raf = 0;
    let inicio = performance.now();
    let cuadroAnterior = -1;
    let turnoPieza = 0;
    let pasoEstela = 0;

    const soltarPieza = (cuadro: number) => {
      const caja = estelaRef.current;
      const { mostrarEstela: ver, datosEstela: est, direccion: dir, tam: w, alto: h } = cfg.current;
      if (!ver || !caja || !caja.children.length) return;
      const el = caja.children[turnoPieza++ % caja.children.length] as HTMLElement;
      const altura = ALTURAS_PELOTA[cuadro] ?? 0;
      const ox = w * (0.5 - dir * 0.24) + (Math.random() - 0.5) * w * 0.16;
      const oy = h * (0.72 - altura * 0.45) + (Math.random() - 0.5) * h * 0.08;
      const dx = -dir * (w * 0.52 + Math.random() * w * 0.16);
      const dy = -(h * 0.12 + Math.random() * h * 0.08);
      const tamLetra = Math.max(14, Math.round(w * 0.28));

      if (est.tipo === 'chispas') {
        el.className = 'pelota__pieza pelota__pieza--chispa';
        el.textContent = '';
        el.style.color = '';
        el.style.fontSize = '';
        el.style.background = est.colores[Math.floor(Math.random() * est.colores.length)] ?? '#ffcf3a';
      } else {
        el.className = `pelota__pieza${est.tipo === 'emoji' ? ' pelota__pieza--emoji' : ''}`;
        el.style.background = '';
        el.style.fontSize = `${tamLetra}px`;
        el.textContent = est.piezas[Math.floor(Math.random() * est.piezas.length)] ?? '★';
        el.style.color = est.tipo === 'texto' ? (est.colores[Math.floor(Math.random() * est.colores.length)] ?? '#4f8fd8') : '';
      }

      const giro = est.tipo === 'chispas' ? Math.random() * 140 : (Math.random() - 0.5) * 24;
      el.animate(
        [
          { transform: `translate3d(${ox}px, ${oy}px, 0) scale(1) rotate(${giro}deg)`, opacity: 0.95 },
          { transform: `translate3d(${ox + dx}px, ${oy + dy}px, 0) scale(0.55) rotate(${giro + (est.tipo === 'chispas' ? 140 : -dir * 18)}deg)`, opacity: 0 },
        ],
        { duration: 720, easing: 'ease-out' },
      );
    };

    const tick = (ahora: number) => {
      const { fps: vel, sonido: conSonido } = cfg.current;
      const transcurrido = (ahora - inicio) / 1000;
      const pasoTotal = Math.floor(transcurrido * vel);
      const cuadro = pasoTotal % CUADROS_PELOTA;
      if (cuadro !== cuadroAnterior) {
        ponerCuadro(cuadro);
        if (cuadro === 0 && conSonido) sonarBum();
        if (pasoEstela++ % 3 === 0) soltarPieza(cuadro);
        cuadroAnterior = cuadro;
      }
      raf = requestAnimationFrame(tick);
    };

    inicio = performance.now();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ponerCuadro(0);
    };
  }, [rebotando]);

  const info = infoPelota(diseno);

  return (
    <div
      className={`pelota${rebotando ? ' pelota--rebota' : ' pelota--reposo'}${className ? ` ${className}` : ''}`}
      style={{ width: tam, height: alto }}
      role={etiqueta ? 'img' : undefined}
      aria-label={etiqueta}
      aria-hidden={etiqueta ? undefined : true}
    >
      {mostrarEstela && (
        <div ref={estelaRef} className="pelota__estela" aria-hidden="true">
          {Array.from({ length: PIEZAS_ESTELA }, (_, i) => (
            <span key={i} className="pelota__pieza" />
          ))}
        </div>
      )}
      <div className="pelota__visor">
        <img
          ref={tiraRef}
          className="pelota__tira"
          src={spritePelota(diseno)}
          alt={etiqueta ? `Pelota de ${info.nombre}` : ''}
          decoding="async"
          draggable={false}
        />
      </div>
    </div>
  );
}
