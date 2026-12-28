// Repaso tipo cuaderno de ejercicios: una pregunta corta por pantalla. Lo usan el telón de Proyectar
// (todo el grupo) y el niño que repasa solo. Sin reloj, sin puestos y sin "perdiste": lo que costó
// vuelve a salir una vez al final.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Drop, Flower, Leaf, Sun, X, type Icon } from '@phosphor-icons/react';
import { rutaCartilla } from '../cartillas';
import { Icono } from '../adultos/Icono';
import { activarAudio, sonar as efecto } from '../audio';
import { BotonDespacio } from '../materiales/BotonDespacio';
import { PalabraQueSuena } from '../materiales/PalabraQueSuena';
import { adelantar, decirDespacio, detener, sonar as decir, sonarSeguido } from '../materiales/sonido';
import { mezclar } from '../juegos/mezclar';
import { dibujosDe, porIdiomas, resumir, traerDibujos, type Ejercicio, type Frase, type Repaso as Datos, type ResultadoEjercicio, type ResultadoRepaso } from './datos';
import { useCabe } from './useCabe';
import './repaso.css';
import { rutaDibujo } from '../dibujoColor';

const ES = 'es-CO';
/** Dice una frase tras otra. Los juegos ponen la suya, que usa las voces grabadas de la cartilla. */
export interface Hablar {
  decir: (frases: Frase[]) => void;
  callar: () => void;
}
const VOZ_APARATO: Hablar = {
  decir: (f) => (f.length === 1 ? decir(`tts:${f[0][1]}:${f[0][0]}`) : sonarSeguido(f.map(([t, i]) => `tts:${i}:${t}`))),
  callar: detener,
};

const GOMA_FIN = `${import.meta.env.BASE_URL}marca/goma-celebrar.webp`;

/** Cada tarjeta tiene color y dibujo fijos: el grupo puede responder "la del sol" sin leer. */
const MARCAS: { nombre: string; Marca: Icon }[] = [
  { nombre: 'sol', Marca: Sun },
  { nombre: 'hoja', Marca: Leaf },
  { nombre: 'gota', Marca: Drop },
  { nombre: 'flor', Marca: Flower },
];

/** Lo que se oye al llegar a un ejercicio. */
const pregunta = (ej: Ejercicio, idioma: string): Frase[] => {
  const frase = ej.oye ?? ('frase' in ej && ej.frase && !ej.mudaFrase ? ej.frase.replace('___', ', mmm, ') : '');
  return [...porIdiomas(ej.pregunta, idioma), ...(frase ? [[frase, idioma] as Frase] : [])];
};

/** Al tocar el altavoz otra vez suena solo lo que hay que oír; la instrucción ya se dijo. La tortuga la dice completa. */
const soloLoQueSeOye = (ej: Ejercicio, idioma: string): Frase[] => {
  const todo = pregunta(ej, idioma);
  const sinFrase = porIdiomas(ej.pregunta, idioma).length;
  return todo.length > sinFrase ? todo.slice(sinFrase) : todo;
};

const completa = (ej: Ejercicio): string => {
  if (ej.mudo) return '';
  if (ej.tipo === 'completar') return ej.frase.replace('___', ej.opciones[ej.correcta].texto ?? '');
  if (ej.tipo === 'ordenar') return ej.piezas.join(ej.junto ? '' : ' ');
  if (ej.tipo === 'escoger') return ej.opciones[ej.correcta].texto ?? ej.opciones[ej.correcta].voz ?? '';
  return '';
};

/** Lo que se lee en el pie y cómo se dice. */
interface Ayuda {
  ver: string;
  decir: Frase[];
}

export interface MarcoProps {
  alTecla: (e: KeyboardEvent) => void;
  children: ReactNode;
}

export function Repaso({ datos, cartilla, marco: Marco, alTerminar, resumenGrupo = false, salida, cerrar, hablar = VOZ_APARATO }: {
  datos: Datos;
  cartilla: string;
  marco: (p: MarcoProps) => ReactNode;
  /** Recibe el resultado una sola vez, al completar los ejercicios (gancho para las tareas). */
  alTerminar?: (r: ResultadoRepaso) => void;
  /** Al proyectar, el cierre dice qué conviene volver a ver con el grupo. */
  resumenGrupo?: boolean;
  salida: ReactNode;
  /** Adónde va la X de arriba, para salir sin terminar (el telón ya tiene su barra). */
  cerrar?: string;
  hablar?: Hablar;
}) {
  const [vuelta, setVuelta] = useState(0);
  return (
    <Partida
      key={vuelta}
      datos={datos}
      base={rutaCartilla(cartilla)}
      Marco={Marco}
      alTerminar={alTerminar}
      resumenGrupo={resumenGrupo}
      salida={salida}
      cerrar={cerrar}
      hablar={hablar}
      otraVez={() => setVuelta((v) => v + 1)}
    />
  );
}

function Partida({ datos, base, Marco, alTerminar, resumenGrupo, salida, cerrar, hablar, otraVez }: {
  datos: Datos;
  base: string;
  Marco: (p: MarcoProps) => ReactNode;
  alTerminar?: (r: ResultadoRepaso) => void;
  resumenGrupo: boolean;
  salida: ReactNode;
  cerrar?: string;
  hablar: Hablar;
  otraVez: () => void;
}) {
  const voz = useCallback((texto: string, en = ES) => hablar.decir([[texto, en]]), [hablar]);
  const total = datos.ejercicios.length;
  const idioma = datos.idioma ?? ES;
  const [cola, setCola] = useState<Ejercicio[]>(datos.ejercicios);
  const [i, setI] = useState(0);
  const [resultados, setResultados] = useState<ResultadoEjercicio[]>([]);
  const [acertado, setAcertado] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [pidio, setPidio] = useState(false);
  /** La ayuda que se ve y cuántas van: primero la pista, después una más concreta. */
  const [ayuda, setAyuda] = useState('');
  const [ayudas, setAyudas] = useState(0);
  const concreta = useRef<(() => Ayuda) | null>(null);
  const elegir = useRef<((n: number) => void) | null>(null);
  const avisado = useRef(false);
  const ej = cola[i] as Ejercicio | undefined;
  const fin = !ej;
  // Una página de cuento no se resuelve: se puede seguir de una vez.
  const pagina = ej?.tipo === 'pagina';
  const resuelto = acertado || pagina;
  const caja = useCabe<HTMLElement>(`${i} ${resuelto}`);

  // Los dibujos de todos los ejercicios y Goma celebrando se traen al empezar.
  useEffect(() => {
    traerDibujos([GOMA_FIN, ...datos.ejercicios.flatMap(dibujosDe).map((d) => d && rutaDibujo(base, d))]);
  }, [datos, base]);

  const escuchar = useCallback((como: 'todo' | 'despacio' | 'otra-vez' = 'todo') => {
    if (!ej) return;
    activarAudio();
    const dicho = como === 'otra-vez' ? soloLoQueSeOye(ej, idioma) : pregunta(ej, idioma);
    hablar.callar();
    if (como === 'despacio') decirDespacio(dicho);
    else hablar.decir(dicho);
  }, [ej, idioma, hablar]);

  // Las voces de esta pregunta y de la que sigue se van trayendo.
  useEffect(() => {
    adelantar(cola.slice(i, i + 2).flatMap((e) => pregunta(e, idioma)).map(([t, l]) => `tts:${l}:${t}`));
  }, [cola, i, idioma]);

  useEffect(() => {
    escuchar();
    return () => {
      hablar.callar();
      detener();
    };
  }, [escuchar, hablar]);

  useEffect(() => {
    if (!fin || avisado.current) return;
    avisado.current = true;
    efecto('fiesta');
    alTerminar?.(resumir(resultados));
  }, [fin, alTerminar, resultados]);

  const ayudar = () => {
    if (!ej) return;
    const a: Ayuda = ayudas && concreta.current ? concreta.current() : { ver: ej.pista, decir: porIdiomas(ej.pista, idioma) };
    setAyudas((n) => n + 1);
    setAyuda(a.ver);
    hablar.decir(a.decir);
  };

  const fallar = () => {
    efecto('intenta');
    setFallos((f) => f + 1);
    ayudar();
  };

  const acertar = useCallback(() => {
    if (!ej) return;
    efecto('acierto');
    setAcertado(true);
    const dicho = completa(ej);
    if (dicho) voz(dicho, idioma);
  }, [ej, idioma, voz]);

  const siguiente = () => {
    if (!ej || !resuelto) return;
    const primeraVuelta = i < total;
    if (primeraVuelta && !pagina) {
      setResultados((r) => [...r, { id: ej.id, habilidad: ej.habilidad, aLaPrimera: fallos === 0 && !pidio, fallos, pidioPista: pidio }]);
      if (fallos > 0) setCola((c) => [...c, ej]);
    }
    setAcertado(false);
    setFallos(0);
    setPidio(false);
    setAyuda('');
    setAyudas(0);
    setI((n) => n + 1);
  };

  const pedirPista = () => {
    if (!ej || resuelto) return;
    activarAudio();
    setPidio(true);
    ayudar();
  };

  const alTecla = (e: KeyboardEvent) => {
    if (fin) return;
    if (e.key === ' ') escuchar('otra-vez');
    else if (e.key === 'd' || e.key === 'D') escuchar('despacio');
    else if (e.key === 'ArrowRight' || e.key === 'PageDown') siguiente();
    else if (e.key === 'p' || e.key === 'P') pedirPista();
    else if (/^[1-9]$/.test(e.key) && !resuelto) elegir.current?.(Number(e.key) - 1);
  };

  if (!ej) {
    const costaron = [...new Set(resultados.filter((r) => !r.aLaPrimera).map((r) => r.habilidad))];
    return (
      <Marco alTecla={alTecla}>
        <main className="rep rep--fin">
          <img className="rep__guia" src={GOMA_FIN} width="260" height="300" alt="" />
          <h2>¡Repaso terminado!</h2>
          {resumenGrupo && costaron.length > 0 && <p className="rep__costaron">Para volver a ver: {costaron.join(' · ')}</p>}
          <div className="rep__acciones">
            <button type="button" className="rep__btn" onClick={otraVez}>
              <Icono nombre="azar" />
              Otra vez
            </button>
            {salida}
          </div>
        </main>
      </Marco>
    );
  }

  return (
    <Marco alTecla={alTecla}>
      <main className="rep" ref={caja}>
        <div className="rep__arriba">
          {cerrar && (
            <a className="rep__cerrar" href={cerrar} aria-label="Salir del repaso">
              <X size={28} weight="bold" aria-hidden="true" />
            </a>
          )}
          <div className="rep__avance" role="progressbar" aria-label="Avance del repaso" aria-valuemin={0} aria-valuemax={cola.length} aria-valuenow={i + (resuelto ? 1 : 0)}>
          <span style={{ transform: `scaleX(${(i + (resuelto ? 1 : 0)) / cola.length})` }} />
          </div>
        </div>
        <div className="rep__pregunta">
          <button type="button" className="rep__oir" onClick={() => escuchar('otra-vez')} aria-label="Escuchar otra vez">
            <Icono nombre="sonido" />
          </button>
          <BotonDespacio clase="rep__oir rep__oir--tortuga" alTocar={() => escuchar('despacio')} />
          <h2>
            <PalabraQueSuena texto={ej.pregunta} />
          </h2>
        </div>
        {ej.dibujos && (
          <div className={`rep__dibujos${pagina ? ' rep__dibujos--pagina' : ''}${ej.dibujos.length > 5 ? ' rep__dibujos--muchos' : ''}`}>
            {ej.dibujos.map((d, k) => {
              const img = <img src={rutaDibujo(base, d)} width="160" height="160" alt="" />;
              const tachado = k >= ej.dibujos!.length - (ej.tachados ?? 0);
              return (
                <span key={`${k}${d}`} className={`rep__cosa${tachado ? ' rep__cosa--tachada' : ''}${ej.corte === k ? ' rep__cosa--otro' : ''}`}>
                  {img}
                </span>
              );
            })}
          </div>
        )}
        <Cuerpo key={`${ej.id}-${i}`} ej={ej} base={base} idioma={idioma} resuelto={resuelto} fallar={fallar} acertar={acertar} elegir={elegir} concreta={concreta} voz={voz} />
      </main>
      <footer className={`rep__pie${acertado ? ' rep__pie--bien' : ''}`}>
        <p className="rep__mensaje" role="status">
          {acertado ? (
            <>
              <Icono nombre="guardado" />
              {ej.explica ?? '¡Muy bien!'}
            </>
          ) : (
            ayuda
          )}
        </p>
        {resuelto ? (
          <button type="button" className="rep__btn rep__btn--si" onClick={siguiente}>
            Siguiente
            <Icono nombre="siguiente" />
          </button>
        ) : (
          <button type="button" className="rep__btn" onClick={pedirPista}>
            <Icono nombre="ayuda" />
            Pista
          </button>
        )}
      </footer>
    </Marco>
  );
}

// ---------------------------------------------------------------- Los cuatro tipos de ejercicio

interface CuerpoProps<T extends Ejercicio['tipo']> {
  ej: Extract<Ejercicio, { tipo: T }>;
  base: string;
  idioma: string;
  resuelto: boolean;
  fallar: () => void;
  acertar: () => void;
  voz: (texto: string, idioma?: string) => void;
  /** Lo que hace la tecla 1, 2, 3… en este ejercicio. */
  elegir: { current: ((n: number) => void) | null };
  /** Arma la segunda ayuda con lo que el niño lleva hecho. */
  concreta: { current: (() => Ayuda) | null };
}

function Cuerpo(p: CuerpoProps<Ejercicio['tipo']>) {
  switch (p.ej.tipo) {
    case 'pagina':
      return p.ej.frase ? <p className="rep__frase"><PalabraQueSuena texto={p.ej.frase} /></p> : null;
    case 'ordenar':
      return <Ordenar {...(p as CuerpoProps<'ordenar'>)} />;
    case 'unir':
      return <Unir {...(p as CuerpoProps<'unir'>)} />;
    default:
      return <Escoger {...(p as CuerpoProps<'escoger' | 'completar'>)} />;
  }
}

function Escoger({ ej, base, idioma, resuelto, fallar, acertar, elegir, concreta }: CuerpoProps<'escoger' | 'completar'>) {
  const orden = useMemo(() => mezclar(ej.opciones.map((_, k) => k)), [ej]);
  const [fuera, setFuera] = useState<number[]>([]);
  const tocar = (k: number) => {
    if (resuelto || k === undefined || fuera.includes(k)) return;
    activarAudio();
    if (k === ej.correcta) acertar();
    else {
      setFuera((f) => [...f, k]);
      fallar();
    }
  };
  elegir.current = (n) => tocar(orden[n]);
  const segunda = ej.pista2 ?? ej.pista;
  concreta.current = () => ({ ver: segunda, decir: porIdiomas(segunda, idioma) });
  const partes = ej.tipo === 'completar' ? ej.frase.split('___') : null;
  // Texto largo: en renglones si va solo; con dibujo, en columnas y con la letra un poco menor.
  const larga = ej.opciones.some((o) => (o.texto?.length ?? 0) > 14);
  const forma = !larga ? '' : ej.opciones.every((o) => o.dibujos) ? ' rep__tarjetas--medias' : ' rep__tarjetas--largas';
  return (
    <>
      {partes ? (
        <p className="rep__frase">
          {partes[0]}
          <span className={`rep__hueco${resuelto ? ' rep__hueco--lleno' : ''}`}>{resuelto ? ej.opciones[ej.correcta].texto : <><span className="sr">espacio vacío</span>{'\u00a0'}</>}</span>
          {partes[1]}
        </p>
      ) : (
        ej.frase && <p className="rep__frase"><PalabraQueSuena texto={ej.frase} /></p>
      )}
      <div className={`rep__tarjetas${forma}`} style={{ ['--n' as string]: ej.opciones.length }}>
        {orden.map((k, puesto) => {
          const o = ej.opciones[k];
          const { nombre, Marca } = MARCAS[puesto];
          const estado = resuelto && k === ej.correcta ? ' rep__tarjeta--si' : fuera.includes(k) ? ' rep__tarjeta--fuera' : resuelto ? ' rep__tarjeta--resto' : '';
          return (
            <button key={k} type="button" data-op={k} className={`rep__tarjeta rep__tarjeta--${nombre}${o.texto ? '' : ' rep__tarjeta--dibujo'}${estado}`} disabled={resuelto || fuera.includes(k)} onClick={() => tocar(k)} aria-label={o.texto ?? o.voz}>
              <Marca className="rep__marca" weight="fill" aria-hidden="true" />
              {o.dibujos && (
                <span className={`rep__fila${o.dibujos.length > 3 ? ' rep__fila--muchos' : ''}${o.tam ? ` rep__fila--${o.tam}` : ''}`}>
                  {o.dibujos.map((d, x) => (
                    <img key={`${x}${d}`} src={rutaDibujo(base, d)} width="120" height="120" alt="" />
                  ))}
                </span>
              )}
              {o.texto && <span className="rep__texto">{o.texto}</span>}
            </button>
          );
        })}
      </div>
    </>
  );
}

function Ordenar({ ej, base, idioma, resuelto, fallar, acertar, elegir, concreta }: CuerpoProps<'ordenar'>) {
  const orden = useMemo(() => {
    const natural = [...ej.piezas, ...(ej.sobran ?? [])].map((_, k) => k);
    let m = mezclar(natural);
    // Nunca sale ya ordenada.
    while (m.length > 1 && m.every((k, n) => ej.piezas[k] === ej.piezas[n])) m = mezclar(natural);
    return m;
  }, [ej]);
  const nombre = (k: number) => ej.piezas[k] ?? ej.sobran?.[k - ej.piezas.length] ?? '';
  const cara = (k: number) => {
    const c = ej.caras?.[k];
    if (!c) return nombre(k);
    return (
      <>
        {c.dibujo && <img src={rutaDibujo(base, c.dibujo)} width="120" height="120" alt="" />}
        {c.texto && <span>{c.texto}</span>}
      </>
    );
  };
  const [puestas, setPuestas] = useState<number[]>([]);
  const [error, setError] = useState(false);
  /** La pieza que sigue, cuando ya hizo falta la segunda ayuda. */
  const [brilla, setBrilla] = useState<number | null>(null);

  const poner = (k: number) => {
    if (resuelto || k === undefined || puestas.includes(k)) return;
    activarAudio();
    setError(false);
    setBrilla(null);
    const nueva = [...puestas, k];
    if (nueva.length < ej.piezas.length) {
      efecto('toque');
      setPuestas(nueva);
      return;
    }
    const malo = nueva.findIndex((p, n) => nombre(p) !== ej.piezas[n]);
    if (malo < 0) {
      setPuestas(nueva);
      acertar();
    } else {
      // Lo que ya iba bien se queda puesto; solo vuelve lo demás.
      setPuestas(nueva.slice(0, malo));
      setError(true);
      fallar();
    }
  };
  elegir.current = (n) => poner(orden[n]);
  concreta.current = () => {
    const mala = puestas.findIndex((p, n) => nombre(p) !== ej.piezas[n]);
    const bien = mala < 0 ? puestas : puestas.slice(0, mala);
    const sigue = orden.find((k) => !bien.includes(k) && nombre(k) === ej.piezas[bien.length]) ?? 0;
    setPuestas(bien);
    setBrilla(sigue);
    const inicio = bien.length ? 'Ahora va' : 'Empieza con';
    const c = ej.caras?.[sigue];
    if (c?.dibujo && !c.texto) return { ver: `${inicio} el dibujo que brilla.`, decir: [[`${inicio} el dibujo que brilla.`, ES]] };
    const pieza = nombre(sigue).replace(/[.,;:]$/, '');
    return { ver: `${inicio} «${pieza}».`, decir: [[inicio, ES], [pieza, idioma]] };
  };

  return (
    <>
      <div className={`rep__renglon${ej.junto ? ' rep__renglon--junto' : ''}${ej.caras?.some((c) => c.dibujo) ? ' rep__renglon--dibujos' : ''}${resuelto ? ' rep__renglon--si' : ''}${error ? ' rep__renglon--no' : ''}`} aria-label="Lo que vas armando">
        {ej.piezas.map((_, n) =>
          puestas[n] === undefined ? (
            <span key={n} className="rep__puesto" aria-hidden="true" />
          ) : (
            <button key={n} type="button" className="rep__pieza rep__pieza--puesta" disabled={resuelto} onClick={() => setPuestas((p) => p.slice(0, n))} aria-label={`Quitar ${nombre(puestas[n])}`}>
              {cara(puestas[n])}
            </button>
          ),
        )}
      </div>
      <div className="rep__piezas">
        {orden.map((k) => (
          <button key={k} type="button" data-pieza={k} className={`rep__pieza${brilla === k ? ' rep__brilla' : ''}`} disabled={resuelto || puestas.includes(k)} onClick={() => poner(k)} aria-label={nombre(k)}>
            {cara(k)}
          </button>
        ))}
      </div>
    </>
  );
}

function Unir({ ej, base, idioma, resuelto, fallar, acertar, elegir, concreta, voz }: CuerpoProps<'unir'>) {
  const derecha = useMemo(() => {
    const natural = ej.parejas.map((_, k) => k);
    let m = mezclar(natural);
    while (m.length > 1 && m.every((k, n) => k === n)) m = mezclar(natural);
    return m;
  }, [ej]);
  const [a, setA] = useState<number | null>(null);
  const [b, setB] = useState<number | null>(null);
  const [hechas, setHechas] = useState<number[]>([]);
  /** La pareja que se enseña en la segunda ayuda: nunca la que acaba de fallar, que se descubre por descarte. */
  const [brilla, setBrilla] = useState<number | null>(null);
  const fallida = useRef<number | null>(null);

  const soloDibujo = ej.parejas.every((p) => p.dibujo && p.dibujoB);
  const probar = (izq: number | null, der: number | null) => {
    activarAudio();
    if (izq === null || der === null) {
      const dicho = izq !== null ? ej.parejas[izq].a : der !== null ? ej.parejas[der].b : '';
      // Con dibujo en los dos lados todavía no se lee: al tocar se oye qué es.
      if ((soloDibujo || (ej.oir && izq !== null)) && dicho) voz(dicho, idioma);
      else efecto('toque');
      setA(izq);
      setB(der);
      return;
    }
    setA(null);
    setB(null);
    if (izq !== der) {
      fallida.current = izq;
      return fallar();
    }
    if (brilla === izq) setBrilla(null);
    const listas = [...hechas, izq];
    setHechas(listas);
    if (listas.length === ej.parejas.length) acertar();
    else {
      efecto('pareja');
      voz(idioma === ES && !ej.oir ? `${ej.parejas[izq].a} ${ej.parejas[izq].b}` : ej.parejas[izq].a, idioma);
    }
  };
  const n = ej.parejas.length;
  concreta.current = () => {
    const libres = ej.parejas.map((_, k) => k).filter((k) => !hechas.includes(k));
    const k = libres.find((x) => x !== fallida.current) ?? libres[0];
    setBrilla(k);
    return { ver: `«${ej.parejas[k].a}» va con la tarjeta que brilla.`, decir: [[ej.parejas[k].a, idioma], ['va con la tarjeta que brilla.', ES]] };
  };
  // Teclas: 1 a n es la columna izquierda; de n+1 en adelante, la derecha.
  elegir.current = (t) => {
    if (t < n && !hechas.includes(t)) probar(t, b);
    else if (t >= n && t < 2 * n && !hechas.includes(derecha[t - n])) probar(a, derecha[t - n]);
  };
  const clase = (k: number, elegida: boolean) => `rep__lado${elegida ? ' rep__lado--elegido' : ''}${brilla === k ? ' rep__brilla' : ''}${hechas.includes(k) ? ` rep__lado--hecho rep__lado--${MARCAS[hechas.indexOf(k) % 4].nombre}` : ''}`;
  return (
    <div className="rep__unir">
      <div>
        {ej.parejas.map((p, k) => (
          <button key={k} type="button" data-a={k} className={clase(k, a === k)} aria-pressed={a === k} disabled={resuelto || hechas.includes(k)} onClick={() => probar(k, b)}>
            {p.dibujo && <img src={rutaDibujo(base, p.dibujo)} width="80" height="80" alt="" />}
            {ej.oir && <Icono nombre="sonido" />}
            <span>{p.a}</span>
          </button>
        ))}
      </div>
      <div>
        {derecha.map((k) => (
          <button key={k} type="button" data-b={k} className={clase(k, b === k)} aria-pressed={b === k} disabled={resuelto || hechas.includes(k)} onClick={() => probar(a, k)} aria-label={ej.parejas[k].b}>
            {ej.parejas[k].dibujoB && <img src={rutaDibujo(base, ej.parejas[k].dibujoB)} width="80" height="80" alt="" />}
            {!ej.oir && <span>{ej.parejas[k].b}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
