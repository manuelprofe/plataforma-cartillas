// Semáforo express: cinco preguntas del repaso, cada una con UNA respuesta propuesta (correcta o equivocada al azar).
// El salón dice si es verdadero o falso y el docente toca el botón; cada botón lleva ícono y palabra, no solo color.
import { useEffect, useMemo, useState } from 'react';
import { base } from '../../materiales/datos';
import { detener } from '../../materiales/sonido';
import { traerDibujos } from '../../repaso/datos';
import { barajar, preguntasSemaforo, verdades, SEMAFORO_RONDAS, type Alcance, type Contexto, type PreguntaSemaforo, type Propuesta } from './datos';
import { Aviso, Cierre, Dibujos, focoEnControl, Mando, Portada, tj, useAtajos } from './Escena';
import { Telon, type TelonProps } from '../Telon';
import { useCabe } from '../../repaso/useCabe';
import { rutaDibujo } from '../../dibujoColor';

interface Ronda {
  p: PreguntaSemaforo;
  propuesta: Propuesta;
  verdad: boolean;
}

function armarRondas(ctx: Contexto, alcance: Alcance): Ronda[] {
  const lista = barajar(preguntasSemaforo(ctx, alcance)).slice(0, SEMAFORO_RONDAS);
  const v = verdades(lista.length);
  return lista.map((p, i) => ({ p, verdad: v[i], propuesta: v[i] ? p.correcta : barajar(p.equivocadas)[0] }));
}

const IconoVerdadero = () => (
  <svg className="jp__vf-icono" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconoFalso = () => (
  <svg className="jp__vf-icono" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

function VerPropuesta({ propuesta }: { propuesta: Propuesta }) {
  return (
    <span className="jp__propuesta-valor">
      {propuesta.dibujos?.map((d, i) => <img key={i} src={rutaDibujo(base(), d)} alt="" draggable={false} />)}
      {propuesta.texto && <strong>{propuesta.texto}</strong>}
    </span>
  );
}

export function Semaforo({ ctx, alcance, marco, menu }: { ctx: Contexto; alcance: Alcance; marco: Omit<TelonProps, 'children'>; menu: string }) {
  const [fase, setFase] = useState<'portada' | 'juego' | 'cierre'>('portada');
  const [partida, setPartida] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const rondas = useMemo(() => armarRondas(ctx, alcance), [ctx, alcance, partida]);
  const [n, setN] = useState(0);
  const [fallos, setFallos] = useState(0);
  const [acierto, setAcierto] = useState(false);
  const [aviso, setAviso] = useState('');
  const panel = useCabe<HTMLElement>(`${fase}/${partida}/${n}/${aviso}/${acierto}`);
  useEffect(() => detener, []);
  // Los dibujos se traen desde la portada: si el internet se cae a mitad del juego, no quedan huecos.
  useEffect(() => {
    traerDibujos(preguntasSemaforo(ctx, alcance).flatMap((p) => [...p.dibujos, ...(p.correcta.dibujos ?? []), ...p.equivocadas.flatMap((o) => o.dibujos ?? [])]).map((d) => rutaDibujo(base(), d)));
  }, [ctx, alcance]);

  const ronda = rondas[n];
  const ultimo = n + 1 >= rondas.length;
  const limpiar = () => {
    setFallos(0);
    setAcierto(false);
    setAviso('');
  };
  const seguir = () => {
    if (ultimo) return setFase('cierre');
    setN(n + 1);
    limpiar();
  };
  const repetir = () => {
    setPartida((p) => p + 1);
    setN(0);
    limpiar();
    setFase('juego');
  };

  const responder = (dice: boolean) => {
    if (!ronda || acierto) return;
    if (dice === ronda.verdad) {
      setAcierto(true);
      setAviso(ronda.verdad ? tj('semaforo.bienVerdad') : tj('semaforo.bienFalso'));
      return;
    }
    const f = fallos + 1;
    setFallos(f);
    if (f === 1) setAviso(ronda.p.pista);
    else if (f === 2) setAviso(tj('semaforo.pista2'));
    else setAviso(tj('aula.otraVez'));
  };

  useAtajos(fase === 'juego' && Boolean(ronda), (e) => {
    const k = e.key.toLowerCase();
    if (k === 'v') responder(true);
    else if (k === 'f') responder(false);
    else if (e.key === ' ' && acierto && !focoEnControl()) {
      e.preventDefault();
      seguir();
    }
  });

  if (fase === 'portada') return <Telon {...marco}><Portada tipo="semaforo" alcance={alcance} ctx={ctx} alEmpezar={() => setFase('juego')} /></Telon>;
  if (fase === 'cierre' || !ronda) return <Telon {...marco}><Cierre menu={menu} alRepetir={repetir} /></Telon>;
  const { p, propuesta } = ronda;
  const [antes, ...resto] = (p.frase ?? '').split('___');
  return (
    <Telon {...marco}>
      <main className="jp jp--aula jp--semaforo">
        <section ref={panel} className="jp__panel">
          <p className="jp__contador">{tj('semaforo.ronda', { n: n + 1, total: rondas.length })}</p>
          <div className="jp__pregunta" key={`${partida}-${n}`}>
            <p className="jp__enunciado">{p.pregunta}</p>
            <Dibujos lista={p.dibujos} tachados={p.tachados} corte={p.corte} />
            {p.completar ? (
              <p className="jp__frase">
                {antes}
                <mark className="jp__propuesta">{propuesta.texto}</mark>
                {resto.join('___')}
              </p>
            ) : (
              <>
                {p.frase && <p className="jp__frase">{p.frase}</p>}
                <p className="jp__propuesta-caja">
                  <span className="jp__etiqueta">{tj('semaforo.propuesta')}</span>
                  <VerPropuesta propuesta={propuesta} />
                </p>
              </>
            )}
          </div>
          <p className="jp__pide">{tj('semaforo.pide')}</p>
          <div className="jp__fila jp__vf">
            <button type="button" className="jp__vf-boton jp__vf-boton--si" onClick={() => responder(true)} aria-disabled={acierto}>
              <IconoVerdadero />
              {tj('semaforo.verdadero')}
            </button>
            <button type="button" className="jp__vf-boton jp__vf-boton--no" onClick={() => responder(false)} aria-disabled={acierto}>
              <IconoFalso />
              {tj('semaforo.falso')}
            </button>
          </div>
          <Aviso texto={aviso} bien={acierto} />
          {acierto && p.explica && <p className="jp__explica">{p.explica}</p>}
          <Mando listo={acierto} ultimo={ultimo} alSeguir={seguir} alRepetir={repetir} />
        </section>
      </main>
    </Telon>
  );
}
