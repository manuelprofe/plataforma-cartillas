// Memoria gigante numerada: 12 o 16 cartas boca abajo con número grande. El salón dice dos números y el docente
// las voltea con un toque. Parejas de palabra y dibujo del tema.
import { useEffect, useMemo, useRef, useState } from 'react';
import { rutaCartilla } from '../../cartillas';
import { sonar, detener } from '../../materiales/sonido';
import { barajar, memoriaItems, MEMORIA_MAX, type Alcance, type Contexto, type Item } from './datos';
import { Cierre, Portada, tj } from './Escena';
import { Telon, type TelonProps } from '../Telon';
import { rutaDibujo } from '../../dibujoColor';

interface Carta {
  par: string;
  cara: 'imagen' | 'palabra';
  item: Item;
}

export function MemoriaGigante({ ctx, alcance, marco, menu, etiquetaVolver }: { ctx: Contexto; alcance: Alcance; marco: Omit<TelonProps, 'children'>; menu: string; etiquetaVolver?: string }) {
  const raiz = rutaCartilla(ctx.cartilla);
  const [fase, setFase] = useState<'portada' | 'juego' | 'cierre'>('portada');
  const [ronda, setRonda] = useState(0);
  const cartas = useMemo<Carta[]>(() => {
    const todas = memoriaItems(ctx, alcance);
    const pares = barajar(todas).slice(0, todas.length >= MEMORIA_MAX ? MEMORIA_MAX : 6);
    return barajar(pares.flatMap((item) => [{ par: item.clave, cara: 'imagen' as const, item }, { par: item.clave, cara: 'palabra' as const, item }]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx, alcance, ronda]);
  const [abiertas, setAbiertas] = useState<number[]>([]);
  const [halladas, setHalladas] = useState<number[]>([]);
  const [aviso, setAviso] = useState('');
  const reloj = useRef(0);
  useEffect(() => () => { window.clearTimeout(reloj.current); detener(); }, []);

  const total = cartas.length / 2;
  const volver = () => { window.clearTimeout(reloj.current); setAbiertas([]); };

  const voltear = (i: number) => {
    if (abiertas.length >= 2 || abiertas.includes(i) || halladas.includes(i)) return;
    const nuevas = [...abiertas, i];
    setAbiertas(nuevas);
    setAviso('');
    if (cartas[i].cara === 'palabra') sonar(cartas[i].item.audio);
    if (nuevas.length < 2) return;
    const [a, b] = nuevas;
    if (cartas[a].par === cartas[b].par) {
      reloj.current = window.setTimeout(() => {
        sonar(cartas[a].item.audio);
        setAviso(tj('memoria.pareja'));
        const nuevasHalladas = [...halladas, a, b];
        setHalladas(nuevasHalladas);
        setAbiertas([]);
        if (nuevasHalladas.length === cartas.length) reloj.current = window.setTimeout(() => setFase('cierre'), 1600);
      }, 1100);
    } else {
      reloj.current = window.setTimeout(() => setAbiertas([]), 2600);
    }
  };

  if (fase === 'portada') return <Telon {...marco}><Portada tipo="memoria" alcance={alcance} ctx={ctx} alEmpezar={() => setFase('juego')} /></Telon>;
  if (fase === 'cierre') return <Telon {...marco}><Cierre menu={menu} etiquetaVolver={etiquetaVolver} alRepetir={() => { setHalladas([]); setAbiertas([]); setAviso(''); setRonda((r) => r + 1); setFase('juego'); }} /></Telon>;
  return (
    <Telon {...marco}>
      <main className="jp jp--memoria">
        <p className="jp__contador" aria-live="polite">
          {tj('memoria.parejas', { n: halladas.length / 2, total })}
          {aviso && <b className="jp__ok"> · {aviso}</b>}
        </p>
        <ol className="jp__cartas" style={{ ['--cols' as string]: 4 }}>
          {cartas.map((c, i) => {
            const arriba = abiertas.includes(i) || halladas.includes(i);
            return (
              <li key={i}>
                <button type="button" className={`jp__carta${arriba ? ' jp__carta--arriba' : ''}${halladas.includes(i) ? ' jp__carta--hallada' : ''}`} onClick={() => voltear(i)} aria-label={arriba ? `Carta ${i + 1}: ${c.item.texto}` : `Carta ${i + 1}`}>
                  {arriba ? (
                    c.cara === 'imagen' ? <img src={rutaDibujo(raiz, c.item.imagen)} alt="" draggable={false} /> : <strong style={{ ['--l' as string]: Math.max(4, ...c.item.texto.split(' ').map((w) => w.length)) }}>{c.item.texto}</strong>
                  ) : (
                    <span className="jp__numero">{i + 1}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
        <div className="jp__fila">
          <button type="button" className="jp__medio" onClick={volver} disabled={abiertas.length < 2}>{tj('memoria.tapar')}</button>
        </div>
      </main>
    </Telon>
  );
}
