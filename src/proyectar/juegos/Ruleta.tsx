// Ruleta de retos: gira y toca un reto del salón (de las estrategias de la biblioteca) con una palabra del tema.
import { useEffect, useMemo, useRef, useState } from 'react';
import { rutaCartilla } from '../../cartillas';
import { sonar, detener } from '../../materiales/sonido';
import { barajar, retosPara, type Alcance, type Contexto, type Item, type Reto } from './datos';
import { Cierre, Portada, tj } from './Escena';
import { Telon, type TelonProps } from '../Telon';
import { useCabe } from '../../repaso/useCabe';
import { rutaDibujo } from '../../dibujoColor';

const COLORES = ['#e4572e', '#f2a541', '#4aa96c', '#2f7fc1', '#8a5bb3', '#d94f8a', '#17a2a2', '#7d8a2e'];
const RETOS_POR_PARTIDA = 6;
const sinMovimiento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

export function Ruleta({ ctx, alcance, marco, menu, etiquetaVolver }: { ctx: Contexto; alcance: Alcance; marco: Omit<TelonProps, 'children'>; menu: string; etiquetaVolver?: string }) {
  const raiz = rutaCartilla(ctx.cartilla);
  const retos = useMemo(() => retosPara(ctx).slice(0, 8), [ctx]);
  const palabras = ctx.items[alcance];
  const [fase, setFase] = useState<'portada' | 'juego' | 'cierre'>('portada');
  const [giro, setGiro] = useState(0);
  const [girando, setGirando] = useState(false);
  const [res, setRes] = useState<{ reto: Reto & { nombre: string }; item: Item } | null>(null);
  const [n, setN] = useState(0);
  const [t, setT] = useState<{ total: number; resto: number } | null>(null);
  const usadas = useRef<Item[]>([]);
  const alarma = useRef(0);
  const panel = useCabe<HTMLElement>(`${fase}/${n}/${girando}/${t === null}`);

  useEffect(() => () => { window.clearTimeout(alarma.current); detener(); }, []);
  useEffect(() => {
    if (!t || t.resto <= 0) return;
    const id = window.setTimeout(() => setT({ ...t, resto: t.resto - 1 }), 1000);
    return () => window.clearTimeout(id);
  }, [t]);

  const girar = () => {
    if (girando) return;
    detener();
    setRes(null);
    setT(null);
    const k = Math.floor(Math.random() * retos.length);
    const centro = ((k + 0.5) * 360) / retos.length;
    const falta = (((360 - centro - (giro % 360)) % 360) + 360) % 360;
    setGiro(giro + 360 * 5 + falta);
    setGirando(true);
    // Palabras sin repetir hasta que se acaban.
    if (!usadas.current.length || usadas.current.length >= palabras.length) usadas.current = [];
    const libres = palabras.filter((p) => !usadas.current.includes(p));
    const item = barajar(libres)[0];
    usadas.current.push(item);
    alarma.current = window.setTimeout(() => {
      setGirando(false);
      setRes({ reto: retos[k], item });
      setN((x) => x + 1);
      sonar(item.audio);
    }, sinMovimiento() ? 150 : 3700);
  };

  if (fase === 'portada') return <Telon {...marco}><Portada tipo="ruleta" alcance={alcance} ctx={ctx} alEmpezar={() => setFase('juego')} /></Telon>;
  if (fase === 'cierre') return <Telon {...marco}><Cierre menu={menu} etiquetaVolver={etiquetaVolver} alRepetir={() => { usadas.current = []; setN(0); setRes(null); setT(null); setFase('juego'); }} /></Telon>;

  const sector = 360 / retos.length;
  const r = 200;
  const punto = (grados: number) => [r + r * 0.98 * Math.sin((grados * Math.PI) / 180), r - r * 0.98 * Math.cos((grados * Math.PI) / 180)];
  return (
    <Telon {...marco} alTecla={(e) => e.key === ' ' && !girando && girar()}>
      <main className="jp jp--ruleta">
        <div className="jp__rueda">
          <span className="jp__flecha" aria-hidden="true" />
          <svg viewBox="0 0 400 400" className="jp__ruleta" style={{ transform: `rotate(${giro}deg)`, transitionDuration: sinMovimiento() ? '0s' : '3.6s' }} role="img" aria-label="Ruleta">
            {retos.map((re, k) => {
              const [x1, y1] = punto(k * sector);
              const [x2, y2] = punto((k + 1) * sector);
              const [tx, ty] = [r + r * 0.66 * Math.sin(((k + 0.5) * sector * Math.PI) / 180), r - r * 0.66 * Math.cos(((k + 0.5) * sector * Math.PI) / 180)];
              return (
                <g key={re.id}>
                  <path d={`M${r} ${r} L${x1} ${y1} A${r * 0.98} ${r * 0.98} 0 0 1 ${x2} ${y2} Z`} fill={COLORES[k % COLORES.length]} stroke="#fff" strokeWidth="4" />
                  <text x={tx} y={ty} fill="#fff" fontSize="54" fontWeight="700" textAnchor="middle" dominantBaseline="central" transform={`rotate(${(k + 0.5) * sector} ${tx} ${ty})`}>
                    {k + 1}
                  </text>
                </g>
              );
            })}
            <circle cx={r} cy={r} r="26" fill="#fff" stroke="#24123f" strokeWidth="4" />
          </svg>
        </div>
        <section ref={panel} className="jp__panel" aria-live="polite">
          <p className="jp__contador">{tj('ruleta.retoDe', { n: Math.max(1, n), total: RETOS_POR_PARTIDA })}</p>
          {res ? (
            <div className="jp__reto" key={n}>
              <button type="button" className="jp__palabra" onClick={() => sonar(res.item.audio)} aria-label={`${tj('ruleta.palabra')}: ${res.item.texto}`}>
                <img src={rutaDibujo(raiz, res.item.imagen)} alt="" width="200" height="200" />
                <strong>{res.item.texto}</strong>
                {res.item.es && <small>{res.item.es}</small>}
              </button>
              <p className="jp__consigna">{res.reto.texto.replace('{palabra}', res.item.texto)}</p>
              <div className="jp__fila">
                {t === null ? (
                  <>
                    <button type="button" className="jp__medio" onClick={() => setT({ total: 30, resto: 30 })}>{tj('ruleta.treinta')}</button>
                    <button type="button" className="jp__medio" onClick={() => setT({ total: 45, resto: 45 })}>{tj('ruleta.cuarentaycinco')}</button>
                  </>
                ) : (
                  <p className="jp__tiempo" role="timer" data-restante={t.resto}>
                    <span className="jp__aro" style={{ ['--p' as string]: `${(t.resto / t.total) * 100}%` }}><b>{t.resto}</b></span>
                    {t.resto === 0 && <span className="jp__fin">{tj('ruleta.tiempo')}</span>}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <p className="jp__espera">{girando ? tj('ruleta.girando') : tj('ruleta.girar')}</p>
          )}
          <div className="jp__fila">
            {n >= RETOS_POR_PARTIDA && !girando ? (
              <button type="button" className="jp__grande" onClick={() => setFase('cierre')}>{tj('ruleta.terminar')}</button>
            ) : (
              <button type="button" className="jp__grande" onClick={girar} disabled={girando}>{girando ? tj('ruleta.girando') : tj('ruleta.girar')}</button>
            )}
          </div>
        </section>
      </main>
    </Telon>
  );
}
