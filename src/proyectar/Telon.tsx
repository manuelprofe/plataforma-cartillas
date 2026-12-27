// Telón de proyectar: marco con título, tecla de terminar y confirmación. Lo usan las pantallas de
// los materiales y los juegos para el salón completo.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { navegar } from '../navegacion';
import { marcarProyectando } from '../proyectando';
import { Boton, Enlace, Hueco } from '../adultos/base';
import { Icono } from '../adultos/Icono';
import { detener } from '../materiales/sonido';

// ---------------------------------------------------------------- Telón

export interface TelonProps {
  titulo: string;
  sub?: string;
  atras?: { ruta: string; etiqueta: string };
  ayuda?: boolean;
  alTecla?: (e: KeyboardEvent) => void;
  children: ReactNode;
}

export function Telon({ titulo, sub, atras, ayuda, alTecla, children }: TelonProps) {
  const [confirmar, setConfirmar] = useState(false);
  const tecla = useRef(alTecla);
  tecla.current = alTecla;
  const abierto = useRef(false);
  abierto.current = confirmar;
  // Mientras haya telón, este aparato cuenta como "proyectando" para la cortina del docente.
  useEffect(() => {
    marcarProyectando();
    const cada = window.setInterval(marcarProyectando, 60000);
    return () => window.clearInterval(cada);
  }, []);
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return setConfirmar((c) => !c);
      if (abierto.current) return;
      if (e.key === ' ' && tecla.current) {
        // Espacio es del telón (otra vez, cantar o pausar). Si el foco está en un botón, el navegador
        // también lo "tocaría" al soltar la tecla y la acción se haría dos veces: se suelta el foco
        // antes. Dejar la tecla pulsada no repite la acción.
        e.preventDefault();
        if (e.repeat) return;
        const foco = document.activeElement;
        if (foco instanceof HTMLButtonElement || foco instanceof HTMLAnchorElement) foco.blur();
      }
      tecla.current?.(e);
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);
  useEffect(() => detener, []);

  return (
    <div className="telon">
      <header className="telon__cabeza">
        {atras && (
          <Enlace ruta={atras.ruta} className="telon__atras">
            <Icono nombre="anterior" />
            <span className="sr">{atras.etiqueta}</span>
          </Enlace>
        )}
        <div className="telon__titulo">
          <h1>{titulo}</h1>
          {sub && <p className="meta">{sub}</p>}
        </div>
        {ayuda && (
          <p className="telon__teclas" aria-hidden="true">
            <kbd>Espacio</kbd> otra vez <kbd>D</kbd> despacio <kbd>←</kbd>
            <kbd>→</kbd> pasar <kbd>Esc</kbd> terminar
          </p>
        )}
        <button type="button" className="telon__terminar" onClick={() => setConfirmar(true)}>
          <Icono nombre="cerrar" />
          <span>Terminar</span>
        </button>
      </header>
      {children}
      {confirmar && (
        <div className="telon__confirmar" role="dialog" aria-modal="true" aria-labelledby="confirmar-titulo">
          <div>
            <h2 id="confirmar-titulo">¿Terminar la proyección?</h2>
            <div className="acciones">
              <button type="button" autoFocus className="boton boton--secundario" onClick={() => setConfirmar(false)}>
                Seguir proyectando
              </button>
              <Boton variante="primario" onClick={() => navegar('/proyectar/fin', true)}>
                Terminar
              </Boton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Cargando() {
  return (
    <main className="telon__cuerpo" aria-busy="true">
      <p role="status">Cargando…</p>
    </main>
  );
}

export function SinRed({ alReintentar }: { alReintentar?: () => void }) {
  return (
    <main className="telon__cuerpo">
      <Hueco titulo="No se pudo abrir el tema" texto="Hace falta señal la primera vez, pero las láminas impresas sostienen la clase.">
        <div>
          <Boton onClick={alReintentar ?? (() => location.reload())}>Reintentar</Boton>
        </div>
      </Hueco>
    </main>
  );
}

/**
 * Texto que se achica solo hasta caber en una línea del ancho disponible: así las palabras largas y los títulos
 * no se cortan a 390 px ni en el proyector.
 */
export function TextoQueCabe({ texto, className, varias = false, children }: { texto: string; className: string; varias?: boolean; children?: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ajustar = () => {
      el.style.fontSize = '';
      // Ancho disponible: el de la lámina (o la pantalla) menos lo que ocupa su dibujo cuando van en fila.
      const caja = (el.closest('.deck__lamina') ?? el.closest('.deck') ?? el.parentElement) as HTMLElement | null;
      let maximo = (caja?.clientWidth || window.innerWidth) - 40;
      if (caja && getComputedStyle(caja).flexDirection === 'row') {
        const otros = [...caja.children].filter((h) => !h.contains(el)).reduce((w, h) => w + (h as HTMLElement).offsetWidth, 0);
        maximo -= otros + (parseFloat(getComputedStyle(caja).columnGap) || 0);
      }
      let tam = parseFloat(getComputedStyle(el).fontSize);
      let vueltas = 0;
      const alto = (el.closest('.deck')?.clientHeight ?? window.innerHeight) * 0.8;
      while ((el.scrollWidth > maximo || (varias && el.scrollHeight > alto)) && tam > 24 && vueltas++ < 40) {
        tam *= 0.93;
        el.style.fontSize = `${tam}px`;
      }
    };
    ajustar();
    window.addEventListener('resize', ajustar);
    return () => window.removeEventListener('resize', ajustar);
  }, [texto, varias]);
  return (
    <span ref={ref} className={className} style={{ display: 'block', maxWidth: '100%', whiteSpace: varias ? 'normal' : 'nowrap', textAlign: varias ? 'center' : undefined }}>
      {children ?? texto}
    </span>
  );
}

