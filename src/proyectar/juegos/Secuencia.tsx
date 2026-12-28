// ¿Qué falta en la secuencia?: ejercicios «ordenar» del repaso. Se ven las primeras piezas en orden y un hueco;
// el salón escoge entre tres opciones cuál sigue. Al acertar, la pieza entra y aparece el próximo hueco mientras
// queden 3 piezas; las últimas se completan solas.
import { useEffect, useMemo, useState } from 'react';
import { rutaCartilla } from '../../cartillas';
import { detener } from '../../materiales/sonido';
import { traerDibujos } from '../../repaso/datos';
import { aDescartar, barajar, proximoHueco, secuencias, SECUENCIA_RONDAS, type Alcance, type Contexto, type PiezaSecuencia } from './datos';
import { Aviso, Cierre, Dibujos, focoEnControl, Mando, Portada, tj, useAtajos } from './Escena';
import { Telon, type TelonProps } from '../Telon';
import { useCabe } from '../../repaso/useCabe';
import { rutaDibujo } from '../../dibujoColor';

function VerPieza({ pieza, raiz }: { pieza: PiezaSecuencia; raiz: string }) {
  return (
    <>
      {pieza.dibujo && <img src={rutaDibujo(raiz, pieza.dibujo)} alt="" draggable={false} />}
      {pieza.texto && <span>{pieza.texto}</span>}
    </>
  );
}

export function Secuencia({ ctx, alcance, marco, menu, etiquetaVolver }: { ctx: Contexto; alcance: Alcance; marco: Omit<TelonProps, 'children'>; menu: string; etiquetaVolver?: string }) {
  const raiz = rutaCartilla(ctx.cartilla);
  const [fase, setFase] = useState<'portada' | 'juego' | 'cierre'>('portada');
  const [partida, setPartida] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const lista = useMemo(() => barajar(secuencias(ctx, alcance)).slice(0, SECUENCIA_RONDAS), [ctx, alcance, partida]);
  const [n, setN] = useState(0);
  /** Hueco actual; null es «el primero de esta secuencia» y -1, «ya está completa». */
  const [hueco, setHueco] = useState<number | null>(null);
  const [tocadas, setTocadas] = useState<string[]>([]);
  const [descartada, setDescartada] = useState<string | null>(null);
  const [aviso, setAviso] = useState('');
  const [bien, setBien] = useState(false);
  const sec = lista[n];
  const k = sec ? (hueco ?? proximoHueco(sec.piezas, 1)) : -1;
  const completa = k < 0;
  const panel = useCabe<HTMLElement>(`${fase}/${partida}/${n}/${k}/${aviso}`);
  useEffect(() => detener, []);
  useEffect(() => {
    traerDibujos(secuencias(ctx, alcance).flatMap((s) => [...s.dibujos, ...s.piezas.map((p) => p.dibujo)]).map((d) => (d ? rutaDibujo(raiz, d) : undefined)));
  }, [ctx, alcance, raiz]);

  // Tres opciones con texto distinto: la que sigue y dos de las piezas que aún faltan, barajadas.
  const opciones = useMemo<PiezaSecuencia[]>(() => {
    if (!sec || k < 0) return [];
    const correcta = sec.piezas[k];
    const vistas = new Set<string>([correcta.clave]);
    const otras = barajar(sec.piezas.slice(k + 1)).filter((p) => (vistas.has(p.clave) ? false : (vistas.add(p.clave), true)));
    return barajar([correcta, ...otras.slice(0, 2)]);
  }, [sec, k]);

  const ultimo = n + 1 >= lista.length;
  const limpiarHueco = () => {
    setTocadas([]);
    setDescartada(null);
  };
  const seguir = () => {
    if (ultimo) return setFase('cierre');
    setN(n + 1);
    setHueco(null);
    limpiarHueco();
    setAviso('');
    setBien(false);
  };
  const repetir = () => {
    setPartida((p) => p + 1);
    setN(0);
    setHueco(null);
    limpiarHueco();
    setAviso('');
    setBien(false);
    setFase('juego');
  };

  const elegir = (op: PiezaSecuencia) => {
    if (!sec || completa || op.clave === descartada || tocadas.includes(op.clave)) return;
    if (op.clave === sec.piezas[k].clave) {
      const sig = proximoHueco(sec.piezas, k + 1);
      setHueco(sig);
      limpiarHueco();
      setBien(true);
      setAviso(sig < 0 ? tj('secuencia.completa') : tj('secuencia.bien'));
      return;
    }
    const nuevas = [...tocadas, op.clave];
    setTocadas(nuevas);
    setBien(false);
    if (nuevas.length === 1) setAviso(sec.pista);
    else if (nuevas.length === 2 && sec.pista2) setAviso(sec.pista2);
    else if (nuevas.length === 2) {
      const equivocadas = opciones.map((o) => o.clave).filter((c) => c !== sec.piezas[k].clave);
      setDescartada(aDescartar(equivocadas, nuevas, op.clave));
      setAviso(tj('secuencia.fuera'));
    } else setAviso(tj('aula.otraVez'));
  };

  useAtajos(fase === 'juego' && Boolean(sec), (e) => {
    if (/^[1-9]$/.test(e.key)) {
      const op = opciones[Number(e.key) - 1];
      if (op) elegir(op);
    } else if (e.key === ' ' && completa && !focoEnControl()) {
      e.preventDefault();
      seguir();
    }
  });

  if (fase === 'portada') return <Telon {...marco}><Portada tipo="secuencia" alcance={alcance} ctx={ctx} alEmpezar={() => setFase('juego')} /></Telon>;
  if (fase === 'cierre' || !sec) return <Telon {...marco}><Cierre menu={menu} etiquetaVolver={etiquetaVolver} alRepetir={repetir} /></Telon>;
  const vistas = completa ? sec.piezas : sec.piezas.slice(0, k);
  return (
    <Telon {...marco}>
      <main className="jp jp--aula jp--secuencia">
        <section ref={panel} className="jp__panel">
          <p className="jp__contador">{tj('secuencia.ronda', { n: n + 1, total: lista.length })}</p>
          <p className="jp__enunciado">{sec.pregunta}</p>
          <Dibujos lista={sec.dibujos} cartilla={ctx.cartilla} />
          <p className={`jp__sec${sec.junto ? ' jp__sec--junto' : ''}`}>
            {vistas.map((p, i) => (
              <span key={`${partida}-${n}-${i}`} className={`jp__pieza${i === vistas.length - 1 && bien ? ' jp__pieza--nueva' : ''}`}>
                <VerPieza pieza={p} raiz={raiz} />
              </span>
            ))}
            {!completa && (
              <>
                <span className="jp__hueco" aria-label={tj('secuencia.hueco')}>
                  ?
                </span>
                {Array.from({ length: Math.max(0, sec.piezas.length - k - 1) }, (_, idx) => (
                  <span key={`${partida}-${n}-pend-${idx}`} className="jp__hueco-pendiente" aria-hidden="true" />
                ))}
              </>
            )}
          </p>
          {completa ? (
            sec.explica && <p className="jp__explica">{sec.explica}</p>
          ) : (
            <>
              <p className="jp__pide">{tj('secuencia.sigue')}</p>
              <ul className="jp__opciones">
                {opciones.map((op, j) => {
                  const fuera = op.clave === descartada;
                  const probado = !fuera && tocadas.includes(op.clave);
                  return (
                    <li key={`${n}-${k}-${op.clave}`}>
                      <button type="button" className={`jp__opcion${fuera ? ' jp__opcion--fuera' : ''}${probado ? ' jp__opcion--probado' : ''}`} onClick={() => elegir(op)} disabled={fuera || probado} aria-label={op.texto ? undefined : tj('secuencia.opcion', { n: j + 1 })}>
                        <VerPieza pieza={op} raiz={raiz} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          <Aviso texto={aviso} bien={bien} />
          <Mando listo={completa} ultimo={ultimo} alSeguir={seguir} alRepetir={repetir} />
        </section>
      </main>
    </Telon>
  );
}
