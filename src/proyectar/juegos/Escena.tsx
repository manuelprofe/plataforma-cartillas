// Piezas comunes de los juegos para proyectar: portada, cierre y firma de marca. La firma va pequeña en una esquina
// de la portada y del cierre, nunca durante la partida y sin tapar botones ni contenido.
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { Enlace } from '../../adultos/base';
import { Icono } from '../../adultos/Icono';
import { rutaCartilla } from '../../cartillas';
import { base } from '../../materiales/datos';
import { rutaDibujo } from '../../dibujoColor';
import TEXTOS from './textos.json';
import type { Alcance, Contexto, TipoJuego } from './datos';

export const tj = (clave: string, datos: Record<string, string | number> = {}) =>
  clave.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], TEXTOS as unknown as Record<string, unknown>)?.toString().replace(/\{(\w+)\}/g, (_, k: string) => String(datos[k] ?? '')) ?? clave;

export const Firma = () => <img className="jp__firma" src="/marca/firma/firma-color.png" alt="" width="120" height="23" draggable={false} />;

export const portadaDe = (tipo: TipoJuego) => `/marca/juegos/portadas/${tipo}.webp`;

export const textoAlcance = (a: Alcance, ctx: Contexto) =>
  a === 'tema'
    ? ctx.temas.length > 1
      ? tj('alcance.temas', { n: ctx.temas.length })
      : tj('alcance.tema')
    : tj('alcance.periodo', { n: ctx.periodo ?? '' });

export function Portada({ tipo, alcance, ctx, alEmpezar, extra }: { tipo: TipoJuego; alcance: Alcance; ctx: Contexto; alEmpezar: () => void; extra?: ReactNode }) {
  return (
    <main className="jp jp--portada">
      <img className="jp__portada" src={portadaDe(tipo)} alt="" width="240" height="240" />
      <h2 className="jp__titulo">{tj(`juegos.${tipo}.nombre`)}</h2>
      <p className="jp__para">{tj(`juegos.${tipo}.para`)}</p>
      <p className="jp__alcance">{textoAlcance(alcance, ctx)}</p>
      {extra}
      <button type="button" className="jp__grande" onClick={alEmpezar} autoFocus>
        {tj('empezar')}
      </button>
      <Firma />
    </main>
  );
}

/** Si el foco está en un botón, enlace o campo, dejamos que Espacio actúe sobre él sin quitar el foco. */
export const focoEnControl = () =>
  document.activeElement instanceof HTMLButtonElement ||
  document.activeElement instanceof HTMLAnchorElement ||
  document.activeElement instanceof HTMLInputElement ||
  document.activeElement instanceof HTMLSelectElement ||
  document.activeElement instanceof HTMLTextAreaElement;

/** Atajos de teclado durante la partida: ignora Ctrl/Alt/Meta, repeticiones y el diálogo de terminar del telón. */
export function useAtajos(activo: boolean, alTecla: (e: KeyboardEvent) => void) {
  const ref = useRef(alTecla);
  ref.current = alTecla;
  useEffect(() => {
    if (!activo) return;
    const f = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (document.querySelector('[role="dialog"]')) return;
      ref.current(e);
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [activo]);
}

/** Botones de la partida (Intruso, Semáforo, Secuencia): seguir y repetir el juego. Al acertar, el foco va a seguir. */
export function Mando({ listo, ultimo, alSeguir, alRepetir }: { listo: boolean; ultimo: boolean; alSeguir: () => void; alRepetir: () => void }) {
  const seguir = useRef<HTMLButtonElement>(null);
  const [confirmar, setConfirmar] = useState(false);
  useEffect(() => {
    setConfirmar(false);
    if (listo) seguir.current?.focus();
  }, [listo, ultimo]);
  return (
    <div className="jp__fila jp__mando">
      <button ref={seguir} type="button" className="jp__grande" onClick={alSeguir} disabled={!listo}>
        {ultimo ? tj('aula.terminar') : tj('aula.seguir')}
      </button>
      {confirmar ? (
        <span className="jp__confirmar-repetir" role="group" aria-label={tj('aula.confirmarRepetir')}>
          <span className="jp__confirmar-texto">{tj('aula.confirmarRepetir')}</span>
          <button
            type="button"
            className="jp__medio"
            onClick={() => {
              setConfirmar(false);
              alRepetir();
            }}
          >
            {tj('aula.siRepetir')}
          </button>
          <button type="button" className="jp__medio" onClick={() => setConfirmar(false)}>
            {tj('aula.cancelar')}
          </button>
        </span>
      ) : (
        <button type="button" className="jp__medio" onClick={() => setConfirmar(true)}>
          {tj('aula.repetir')}
        </button>
      )}
    </div>
  );
}

/** Línea de ayudas y aciertos; siempre ocupa su lugar para que nada salte al aparecer. */
export const Aviso = ({ texto, bien = false }: { texto: string; bien?: boolean }) => (
  <p className={`jp__aviso${bien ? ' jp__aviso--bien' : ''}`} role="status" aria-live="polite">
    {texto}
  </p>
);

/** Dibujos de un ejercicio del repaso; los últimos `tachados` van cruzados y tras `corte` queda un espacio. */
export function Dibujos({ lista, tachados = 0, corte, cartilla }: { lista: string[]; tachados?: number; corte?: number | undefined; cartilla?: string }) {
  if (!lista.length) return null;
  const raiz = cartilla ? rutaCartilla(cartilla) : base();
  return (
    <span className="jp__dibujos" aria-hidden="true">
      {lista.map((d, i) => (
        <Fragment key={i}>
          {corte !== undefined && corte > 0 && i === corte && <span className="jp__corte" />}
          <span className={`jp__dib${i >= lista.length - tachados ? ' jp__dib--tachado' : ''}`}>
            <img src={rutaDibujo(raiz, d)} alt="" draggable={false} />
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export function Cierre({ alRepetir, menu, etiquetaVolver }: { alRepetir: () => void; menu: string; etiquetaVolver?: string }) {
  return (
    <main className="jp jp--portada" role="status">
      <h2 className="jp__titulo">{tj('cierreTitulo')}</h2>
      <p className="jp__para">{tj('cierreTexto')}</p>
      <div className="jp__fila">
        <button type="button" className="jp__grande" onClick={alRepetir}>
          <Icono nombre="reproducir" />
          {tj('otraVez')}
        </button>
        <Enlace ruta={menu} className="jp__grande jp__grande--claro">
          {etiquetaVolver ?? tj('volver')}
        </Enlace>
      </div>
      <Firma />
    </main>
  );
}
