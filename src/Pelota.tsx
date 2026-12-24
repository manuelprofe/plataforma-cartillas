// Pelota animada del niño: recorre los 12 cuadros WebP del rebote con su sombra,
// suena "bum" en cada impacto con el piso (si el sonido está encendido) y deja
// detrás la estela elegida (números, signos, útiles del salón o chispas de colores).
import { useEffect, useRef, useState } from 'react';
import {
  ALTURAS_PELOTA,
  CUADROS_PELOTA,
  PROPORCION_PELOTA,
  colorPelotaDe,
  infoColorPelota,
  infoPelota,
  resolverEstelaPelota,
  spritePelota,
  type ColorPelota,
  type DisenoPelota,
} from './pelotas';
import { sonarBum } from './audio';
import './pelota.css';

const PIEZAS_ESTELA = 8;
const sinMovimiento = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('gama-baja'));

export interface PropsPelota {
  diseno: DisenoPelota;
  /** Color elegido por el niño para su pelota (sin accesorios). */
  color?: ColorPelota;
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
  /** Aviso opcional si la tira WebP no pudo cargarse (por ejemplo en una copia sin public/pelotas). */
  onErrorImagen?: () => void;
  className?: string;
}

const COLOR_BASE_DISENO: Record<DisenoPelota, { relleno: string; linea: string; acento: string }> = {
  futbol: { relleno: '#ffffff', linea: '#1f2d45', acento: '#2b3e5c' },
  basquet: { relleno: '#f27f24', linea: '#6b2c0a', acento: '#ffab5e' },
  voleibol: { relleno: '#fff7e6', linea: '#2b6cb0', acento: '#f6c445' },
  tenis: { relleno: '#c8e83c', linea: '#ffffff', acento: '#8db316' },
  beisbol: { relleno: '#fffaf5', linea: '#d63b4a', acento: '#e6d8cc' },
  colores: { relleno: '#ffcf3a', linea: '#1f3866', acento: '#19c6b1' },
};

export function PelotaSvg({
  diseno,
  color,
  rebotando,
}: {
  diseno: DisenoPelota;
  color: ColorPelota;
  rebotando: boolean;
}) {
  const base = COLOR_BASE_DISENO[diseno];
  const infoColor = infoColorPelota(color);
  const usarColorPropio = color !== 'original';
  const relleno = usarColorPropio ? infoColor.hex : base.relleno;
  const linea = usarColorPropio ? infoColor.borde : base.linea;
  const acento = usarColorPropio ? infoColor.suave : base.acento;

  return (
    <svg
      className={`pelota__svg${rebotando ? ' pelota__svg--rebota' : ''}`}
      viewBox="0 0 120 200"
      aria-hidden="true"
    >
      <ellipse className="pelota__svg-sombra" cx="60" cy="170" rx="34" ry="9" fill="rgb(31 56 102 / 0.18)" />
      <g className="pelota__svg-cuerpo">
        <circle cx="60" cy="120" r="44" fill={relleno} stroke={linea} strokeWidth="4.5" />
        {diseno === 'futbol' && (
          <>
            <polygon points="60,103 73,112 68,128 52,128 47,112" fill={linea} />
            <line x1="60" y1="103" x2="60" y2="77" stroke={linea} strokeWidth="3.5" />
            <line x1="73" y1="112" x2="98" y2="105" stroke={linea} strokeWidth="3.5" />
            <line x1="47" y1="112" x2="22" y2="105" stroke={linea} strokeWidth="3.5" />
            <line x1="68" y1="128" x2="84" y2="152" stroke={linea} strokeWidth="3.5" />
            <line x1="52" y1="128" x2="36" y2="152" stroke={linea} strokeWidth="3.5" />
          </>
        )}
        {diseno === 'basquet' && (
          <>
            <line x1="16" y1="120" x2="104" y2="120" stroke={linea} strokeWidth="3.5" />
            <line x1="60" y1="76" x2="60" y2="164" stroke={linea} strokeWidth="3.5" />
            <path d="M32 85 Q52 120 32 155" fill="none" stroke={linea} strokeWidth="3.5" />
            <path d="M88 85 Q68 120 88 155" fill="none" stroke={linea} strokeWidth="3.5" />
          </>
        )}
        {diseno === 'voleibol' && (
          <>
            <path d="M22 103 Q60 88 98 103" fill="none" stroke={linea} strokeWidth="3.5" />
            <path d="M22 137 Q60 152 98 137" fill="none" stroke={linea} strokeWidth="3.5" />
            <path d="M52 77 Q44 120 52 163" fill="none" stroke={linea} strokeWidth="3.5" />
            <path d="M76 79 Q82 120 74 161" fill="none" stroke={linea} strokeWidth="3.5" />
          </>
        )}
        {diseno === 'tenis' && (
          <>
            <path d="M26 92 Q50 120 26 148" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
            <path d="M94 92 Q70 120 94 148" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
          </>
        )}
        {diseno === 'beisbol' && (
          <>
            <path
              d="M34 86 Q50 120 34 154"
              fill="none"
              stroke={usarColorPropio ? '#ffffff' : linea}
              strokeWidth="3.5"
              strokeDasharray="6 5"
              strokeLinecap="round"
            />
            <path
              d="M86 86 Q70 120 86 154"
              fill="none"
              stroke={usarColorPropio ? '#ffffff' : linea}
              strokeWidth="3.5"
              strokeDasharray="6 5"
              strokeLinecap="round"
            />
          </>
        )}
        {diseno === 'colores' && (
          <>
            <path d="M60 76 A44 44 0 0 1 104 120 L60 120 Z" fill={acento} opacity="0.85" />
            <path d="M60 164 A44 44 0 0 1 16 120 L60 120 Z" fill="#e85d75" opacity="0.72" />
            <circle cx="60" cy="120" r="44" fill="none" stroke={linea} strokeWidth="4.5" />
          </>
        )}
        <ellipse cx="45" cy="99" rx="11" ry="6" transform="rotate(-24 45 99)" fill="rgb(255 255 255 / 0.45)" />
      </g>
    </svg>
  );
}

export function Pelota({
  diseno,
  color,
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
  onErrorImagen,
  className = '',
}: PropsPelota) {
  const tiraRef = useRef<HTMLImageElement>(null);
  const estelaRef = useRef<HTMLDivElement>(null);
  const [sinImagen, setSinImagen] = useState(false);
  const alto = Math.round(tam * PROPORCION_PELOTA);
  const datosEstela = resolverEstelaPelota(estela, misionesHechas, coloresEstela);

  useEffect(() => {
    setSinImagen(false);
  }, [diseno]);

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
      // Con «menos movimiento» la que iba a rebotar se queda redonda en el aire (el cuadro 0 es el del aplastón).
      ponerCuadro(rebotando ? 2 : 0);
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
        el.textContent = est.piezas[Math.floor(Math.random() * est.piezas.length)] ?? '●';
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
  const colorResuelto = colorPelotaDe(color);
  const infoColor = infoColorPelota(colorResuelto);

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
        {sinImagen ? (
          <PelotaSvg diseno={diseno} color={colorResuelto} rebotando={rebotando} />
        ) : (
          <img
            ref={tiraRef}
            className="pelota__tira"
            style={infoColor.filtroWebp ? { filter: infoColor.filtroWebp } : undefined}
            src={spritePelota(diseno)}
            alt={etiqueta ? `Pelota de ${info.nombre}` : ''}
            decoding="async"
            draggable={false}
            onError={() => {
              setSinImagen(true);
              onErrorImagen?.();
            }}
          />
        )}
      </div>
    </div>
  );
}
