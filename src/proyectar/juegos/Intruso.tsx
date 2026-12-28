// El intruso: cuatro cuadros numerados con dibujo y palabra. Tres son del tema que se ve arriba y uno viene de otro
// tema de la cartilla. El salón muestra con los dedos el número y el docente toca ese cuadro.
import { useEffect, useMemo, useState } from 'react';
import { rutaCartilla } from '../../cartillas';
import { sonar, detener } from '../../materiales/sonido';
import { traerDibujos } from '../../repaso/datos';
import { aDescartar, barajar, gruposIntruso, nombreTema, INTRUSO_RONDAS, type Alcance, type Contexto, type Item } from './datos';
import { Aviso, Cierre, focoEnControl, Mando, Portada, tj, useAtajos } from './Escena';
import { Telon, type TelonProps } from '../Telon';
import { useCabe } from '../../repaso/useCabe';
import { rutaDibujo } from '../../dibujoColor';

interface Ronda {
  nombre: string;
  cuadros: Item[];
  intruso: number;
}

const claveTexto = (i: Item) => i.texto.trim().toLowerCase();

function combinaciones3(n: number): number {
  return n < 3 ? 0 : (n * (n - 1) * (n - 2)) / 6;
}

/** Arma las rondas de una partida sin repetir palabras ni combinaciones mientras alcancen. */
function armarRondas(ctx: Contexto, alcance: Alcance): Ronda[] {
  const grupos = barajar(gruposIntruso(ctx, alcance));
  if (!grupos.length) return [];
  const maxPosibles = grupos.reduce((acc, g) => acc + combinaciones3(g.propios.length) * g.ajenos.length, 0);
  const total = Math.min(INTRUSO_RONDAS, Math.max(1, maxPosibles));
  const usadas = new Set<string>();
  const rondasVistas = new Set<string>();
  const elegir = (lista: Item[], n: number) =>
    [...barajar(lista.filter((i) => !usadas.has(claveTexto(i)))), ...barajar(lista.filter((i) => usadas.has(claveTexto(i))))].slice(0, n);
  const rondas: Ronda[] = [];
  for (let r = 0; r < total; r++) {
    const g = grupos[r % grupos.length];
    let propios = elegir(g.propios, 3);
    let [intruso] = elegir(g.ajenos, 1);
    let firma = `${g.tema}|${propios.map(claveTexto).sort().join(',')}|${claveTexto(intruso)}`;
    for (let intento = 0; rondasVistas.has(firma) && intento < 12; intento++) {
      propios = barajar(g.propios).slice(0, 3);
      [intruso] = barajar(g.ajenos).slice(0, 1);
      firma = `${g.tema}|${propios.map(claveTexto).sort().join(',')}|${claveTexto(intruso)}`;
    }
    rondasVistas.add(firma);
    [...propios, intruso].forEach((i) => usadas.add(claveTexto(i)));
    const cuadros = barajar([...propios, intruso]);
    rondas.push({ nombre: g.nombre, cuadros, intruso: cuadros.indexOf(intruso) });
  }
  return rondas;
}

export function Intruso({ ctx, alcance, marco, menu, etiquetaVolver }: { ctx: Contexto; alcance: Alcance; marco: Omit<TelonProps, 'children'>; menu: string; etiquetaVolver?: string }) {
  const raiz = rutaCartilla(ctx.cartilla);
  const [fase, setFase] = useState<'portada' | 'juego' | 'cierre'>('portada');
  const [partida, setPartida] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const rondas = useMemo(() => armarRondas(ctx, alcance), [ctx, alcance, partida]);
  const [n, setN] = useState(0);
  const [tocadas, setTocadas] = useState<number[]>([]);
  const [descartado, setDescartado] = useState<number | null>(null);
  const [acierto, setAcierto] = useState(false);
  const [aviso, setAviso] = useState('');
  const panel = useCabe<HTMLElement>(`${fase}/${partida}/${n}/${aviso}`);
  useEffect(() => detener, []);
  // Se precargan también los dibujos de los otros temas desde la portada para que el intruso no falle sin conexión.
  useEffect(() => {
    traerDibujos(
      gruposIntruso(ctx, alcance)
        .flatMap((g) => [...g.propios, ...g.ajenos])
        .map((it) => rutaDibujo(raiz, it.imagen)),
    );
  }, [ctx, alcance, raiz]);

  const ronda = rondas[n];
  const ultimo = n + 1 >= rondas.length;
  const limpiar = () => {
    setTocadas([]);
    setDescartado(null);
    setAcierto(false);
    setAviso('');
  };
  const seguir = () => {
    detener();
    if (ultimo) return setFase('cierre');
    setN(n + 1);
    limpiar();
  };
  const repetir = () => {
    detener();
    setPartida((p) => p + 1);
    setN(0);
    limpiar();
    setFase('juego');
  };

  const tocar = (i: number) => {
    if (!ronda || acierto || i === descartado || tocadas.includes(i) || i < 0 || i >= ronda.cuadros.length) return;
    const it = ronda.cuadros[i];
    if (i === ronda.intruso) {
      setAcierto(true);
      sonar(it.audio);
      setAviso(tj('intruso.bien', { palabra: it.texto, otro: nombreTema(ctx, it.tema) }));
      return;
    }
    const fallos = tocadas.length + 1;
    setTocadas([...tocadas, i]);
    if (fallos === 1) setAviso(tj('intruso.pista', { tema: ronda.nombre }));
    else if (fallos === 2 && descartado === null) {
      const equivocados = ronda.cuadros.map((_, k) => k).filter((k) => k !== ronda.intruso);
      const d = aDescartar(equivocados, [...tocadas, i], i);
      setDescartado(d);
      setAviso(tj('intruso.pista2', { n: d + 1 }));
    } else setAviso(tj('aula.otraVez'));
  };

  useAtajos(fase === 'juego' && Boolean(ronda), (e) => {
    if (!ronda) return;
    if (/^[1-9]$/.test(e.key)) {
      const k = Number(e.key);
      if (k >= 1 && k <= ronda.cuadros.length) tocar(k - 1);
    } else if (e.key === ' ' && acierto && !focoEnControl()) {
      e.preventDefault();
      seguir();
    }
  });

  if (fase === 'portada') return <Telon {...marco}><Portada tipo="intruso" alcance={alcance} ctx={ctx} alEmpezar={() => setFase('juego')} /></Telon>;
  if (fase === 'cierre' || !ronda) return <Telon {...marco}><Cierre menu={menu} etiquetaVolver={etiquetaVolver} alRepetir={repetir} /></Telon>;
  return (
    <Telon {...marco}>
      <main className="jp jp--aula jp--intruso">
        <section ref={panel} className="jp__panel">
          <p className="jp__contador">{tj('intruso.ronda', { n: n + 1, total: rondas.length })}</p>
          <h2 className="jp__tema">{tj('intruso.tema', { tema: ronda.nombre })}</h2>
          <p className="jp__pide">{tj('intruso.pregunta')}</p>
          <ol className="jp__cuadros">
            {ronda.cuadros.map((it, i) => {
              const fuera = descartado === i;
              const probado = !acierto && !fuera && tocadas.includes(i);
              const bien = acierto && i === ronda.intruso;
              return (
                <li key={`${partida}-${n}-${it.clave}`}>
                  <button
                    type="button"
                    className={`jp__cuadro${fuera ? ' jp__cuadro--fuera' : ''}${probado ? ' jp__cuadro--probado' : ''}${bien ? ' jp__cuadro--bien' : ''}`}
                    onClick={() => tocar(i)}
                    disabled={fuera || probado}
                    aria-label={`${tj('intruso.cuadro', { n: i + 1 })}: ${it.texto}${fuera ? ` (${tj('intruso.delTema')})` : ''}`}
                  >
                    <span className="jp__num" aria-hidden="true">{i + 1}</span>
                    <img src={rutaDibujo(raiz, it.imagen)} alt="" draggable={false} />
                    <strong style={{ ['--l' as string]: Math.max(4, ...it.texto.trim().split(/\s+/).map((w) => w.length)) }}>{it.texto}</strong>
                    {fuera && <span className="jp__marca">{tj('intruso.delTema')}</span>}
                  </button>
                </li>
              );
            })}
          </ol>
          <Aviso texto={aviso} bien={acierto} />
          <Mando listo={acierto} ultimo={ultimo} alSeguir={seguir} alRepetir={repetir} />
        </section>
      </main>
    </Telon>
  );
}
