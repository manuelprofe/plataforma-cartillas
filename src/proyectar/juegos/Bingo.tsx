// Bingo del salón: el telón es la balotera (bola con dibujo, palabra y voz) y los niños marcan en cartones impresos.
import { useEffect, useMemo, useState } from 'react';
import { Enlace } from '../../adultos/base';
import { Icono } from '../../adultos/Icono';
import { rutaCartilla } from '../../cartillas';
import { sonar, detener } from '../../materiales/sonido';
import { barajar, bingoItems, type Alcance, type Contexto } from './datos';
import { Cierre, Portada, tj } from './Escena';
import { Telon, type TelonProps } from '../Telon';
import { rutaDibujo } from '../../dibujoColor';

export const sufijoAlcance = (a: Alcance) => (a === 'periodo' ? '.periodo' : '');

export function Bingo({ ctx, alcance, marco, menu, etiquetaVolver, rutaCartones }: { ctx: Contexto; alcance: Alcance; marco: Omit<TelonProps, 'children'>; menu: string; etiquetaVolver?: string; rutaCartones?: string }) {
  const raiz = rutaCartilla(ctx.cartilla);
  const [fase, setFase] = useState<'portada' | 'juego' | 'cierre'>('portada');
  const [ronda, setRonda] = useState(0);
  const orden = useMemo(() => barajar(bingoItems(ctx, alcance)), [ctx, alcance, ronda]);
  const [n, setN] = useState(0);
  useEffect(() => detener, []);
  const actual = n > 0 ? orden[n - 1] : null;
  const sacar = () => {
    if (n >= orden.length) return setFase('cierre');
    const sig = orden[n];
    setN(n + 1);
    sonar(sig.audio);
  };
  const cartones = rutaCartones ?? `/proyectar/${encodeURIComponent(ctx.tema.id)}/juego-bingo-cartones${sufijoAlcance(alcance)}`;

  if (fase === 'portada')
    return (
      <Telon {...marco}>
        <Portada
          tipo="bingo"
          alcance={alcance}
          ctx={ctx}
          alEmpezar={() => setFase('juego')}
          extra={
            <Enlace ruta={cartones} className="jp__medio">
              <Icono nombre="imprimir" />
              {tj('bingo.cartones')}
            </Enlace>
          }
        />
      </Telon>
    );
  if (fase === 'cierre') return <Telon {...marco}><Cierre menu={menu} etiquetaVolver={etiquetaVolver} alRepetir={() => { setN(0); setRonda((r) => r + 1); setFase('juego'); }} /></Telon>;
  return (
    <Telon {...marco} alTecla={(e) => e.key === ' ' && sacar()}>
      <main className="jp jp--bingo">
        <section className="jp__bola" aria-live="polite">
          {actual ? (
            <button type="button" className="jp__palabra jp__palabra--grande" key={n} onClick={() => sonar(actual.audio)} aria-label={`${tj('bingo.oir')}: ${actual.texto}`}>
              <img src={rutaDibujo(raiz, actual.imagen)} alt="" width="320" height="320" />
              <strong>{actual.texto}</strong>
              {actual.es && <small>{actual.es}</small>}
            </button>
          ) : (
            <p className="jp__espera">{tj('bingo.sacar')}</p>
          )}
          <p className="jp__contador">{tj('bingo.bola', { n: Math.max(1, n), total: orden.length })}</p>
          <div className="jp__fila">
            <button type="button" className="jp__grande" onClick={sacar}>
              {n >= orden.length ? tj('bingo.terminar') : tj('bingo.sacar')}
            </button>
            {actual && (
              <button type="button" className="jp__medio" onClick={() => sonar(actual.audio)}>
                <Icono nombre="sonido" />
                {tj('bingo.oir')}
              </button>
            )}
          </div>
        </section>
        <aside className="jp__salieron" aria-label={tj('bingo.salieron')}>
          <h2>{tj('bingo.salieron')}</h2>
          <ul>
            {orden.slice(0, n).map((it) => (
              <li key={it.clave}>
                <img src={rutaDibujo(raiz, it.imagen)} alt="" width="48" height="48" />
                <span>{it.texto}</span>
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </Telon>
  );
}
