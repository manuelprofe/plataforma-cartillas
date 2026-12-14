// Goma acompaña al docente: la frase o el tip del día en Inicio y "Pregúntale a Goma", una guía de
// preguntas en árbol (cada respuesta ofrece las siguientes) con buscador y sugerencias según la
// pantalla. El contenido vive en public/goma/guia.json, aparte del código: se amplía sin programar
// y más adelante puede alimentar un asistente con IA.
import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import './goma.css';
import { dibujo } from '../../marca';
import { navegar, useRuta } from '../../navegacion';
import { hoyCo } from '../docente';

export interface NodoGuia {
  pregunta: string;
  respuesta: string[];
  siguientes: string[];
  palabras: string[];
  pantallas?: string[];
  ir?: { ruta: string; etiqueta: string };
}
export interface Guia {
  frases: { tipo: 'frase' | 'tip'; texto: string }[];
  temas: { id: string; nombre: string; inicio: string[] }[];
  nodos: Record<string, NodoGuia>;
}

let guia: Promise<Guia> | null = null;
export const cargarGuia = () =>
  (guia ??= fetch(`${import.meta.env.BASE_URL}goma/guia.json`)
    .then((r) => (r.ok ? (r.json() as Promise<Guia>) : Promise.reject(new Error(`HTTP ${r.status}`))))
    .catch((e) => {
      guia = null;
      throw e;
    }));

function useGuia(): Guia | null {
  const [g, setG] = useState<Guia | null>(null);
  useEffect(() => {
    let vivo = true;
    cargarGuia().then((x) => vivo && setG(x), () => undefined);
    return () => {
      vivo = false;
    };
  }, []);
  return g;
}

const sinTildes = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Preguntas que coinciden con lo escrito, de la más a la menos parecida. */
export function buscar(g: Guia, texto: string): string[] {
  // Raíz sencilla: "tímidos" encuentra "tímido" y "planeaciones" encuentra "planeación".
  const palabras = sinTildes(texto)
    .split(/[^a-z0-9ñ]+/)
    .filter((p) => p.length > 2)
    .map((p) => (p.length > 5 ? p.replace(/(es|s)$/, '') : p));
  if (!palabras.length) return [];
  return Object.entries(g.nodos)
    .map(([id, n]) => {
      const claves = sinTildes(n.palabras.join(' '));
      const pregunta = sinTildes(n.pregunta);
      const respuesta = sinTildes(n.respuesta.join(' '));
      const puntos = palabras.reduce((a, p) => a + (claves.includes(p) ? 3 : 0) + (pregunta.includes(p) ? 2 : 0) + (respuesta.includes(p) ? 1 : 0), 0);
      return { id, puntos };
    })
    .filter((x) => x.puntos > 0)
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, 6)
    .map((x) => x.id);
}

// ---------------------------------------------------------------- Frase del día

export function FraseDelDia() {
  const g = useGuia();
  if (!g?.frases.length) return null;
  const dia = Math.floor(Date.parse(`${hoyCo()}T00:00:00Z`) / 86_400_000);
  const f = g.frases[dia % g.frases.length];
  return (
    <aside className="frase-goma" aria-label={f.tipo === 'tip' ? 'Tip de hoy' : 'Frase de hoy'}>
      <img src={dibujo('goma-saludar')} alt="" width="40" height="51" />
      <p>
        <span className="frase-goma__tipo">{f.tipo === 'tip' ? 'Tip de hoy' : 'Frase de hoy'}</span>
        {f.texto}
      </p>
    </aside>
  );
}

// ---------------------------------------------------------------- Pregúntale a Goma

const POS_GOMA = 'cuaderno.goma-pos.v1';
const TAM_BOTON = 56;
const UMBRAL_ARRASTRE = 6;

interface PosGuardada {
  lado: 'izq' | 'der';
  yPct: number;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function limitesPantalla() {
  const ancho = window.innerWidth;
  const alto = window.innerHeight;
  const margen = ancho >= 1024 ? 20 : 12;
  const barra = document.querySelector<HTMLElement>('.barra');
  const altoBarra = barra ? barra.getBoundingClientRect().height : 64;
  const minY = Math.max(72, Math.round(altoBarra) + 8);
  let zonaAbajo = 20;
  if (ancho < 1024) {
    const pestanas = document.querySelector<HTMLElement>('.pestanas');
    const altoPestanas = pestanas ? pestanas.getBoundingClientRect().height : 68;
    zonaAbajo = Math.max(68, Math.ceil(altoPestanas)) + 12;
  }
  const minX = margen;
  const maxX = Math.max(minX, ancho - TAM_BOTON - margen);
  const maxY = Math.max(minY, alto - TAM_BOTON - zonaAbajo);
  return { minX, maxX, minY, maxY };
}

function leerPosGuardada(): PosGuardada {
  try {
    const crudo = localStorage.getItem(POS_GOMA);
    if (crudo) {
      const p = JSON.parse(crudo) as Partial<PosGuardada>;
      if ((p.lado === 'izq' || p.lado === 'der') && typeof p.yPct === 'number' && Number.isFinite(p.yPct)) {
        return { lado: p.lado, yPct: clamp(p.yPct, 0, 1) };
      }
    }
  } catch {
    // Sin almacenamiento: cae en la esquina inferior derecha.
  }
  return { lado: 'der', yPct: 1 };
}

function guardarPos(p: PosGuardada) {
  try {
    localStorage.setItem(POS_GOMA, JSON.stringify(p));
  } catch {
    // Sin almacenamiento: la posición vale mientras no se recargue.
  }
}

function coordsDe(p: PosGuardada) {
  const l = limitesPantalla();
  return {
    x: p.lado === 'izq' ? l.minX : l.maxX,
    y: Math.round(l.minY + (l.maxY - l.minY) * clamp(p.yPct, 0, 1)),
  };
}

/** Botón compacto de Goma en la barra superior en celular (< 1024 px), para no tapar contenido. */
export function BotonGomaBarra({ abierta, alAlternar }: { abierta: boolean; alAlternar: () => void }) {
  return (
    <button
      type="button"
      className="goma-barra-btn no-imprimir"
      aria-label="Pregúntale a Goma"
      title="Pregúntale a Goma"
      aria-expanded={abierta}
      aria-controls="goma-guia"
      onClick={alAlternar}
    >
      <span className="goma-barra-btn__cara" aria-hidden="true">
        <img src={dibujo('goma-pensar')} alt="" width="40" height="40" draggable={false} />
      </span>
    </button>
  );
}

export function GomaGuia({
  abierta: abiertaProp,
  alCambiarAbierta,
}: {
  abierta?: boolean;
  alCambiarAbierta?: (v: boolean) => void;
} = {}) {
  const [abiertaInterna, setAbiertaInterna] = useState(false);
  const controlada = abiertaProp !== undefined && alCambiarAbierta !== undefined;
  const abierta = controlada ? abiertaProp : abiertaInterna;
  const setAbierta = (valor: boolean | ((prev: boolean) => boolean)) => {
    const siguiente = typeof valor === 'function' ? valor(abierta) : valor;
    if (controlada) alCambiarAbierta(siguiente);
    else setAbiertaInterna(siguiente);
  };

  const [guardada, setGuardada] = useState<PosGuardada>(leerPosGuardada);
  const [coords, setCoords] = useState<{ x: number; y: number }>(() => coordsDe(leerPosGuardada()));
  const [arrastrando, setArrastrando] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const arrastre = useRef<{ id: number; x0: number; y0: number; bx0: number; by0: number; movido: boolean; x: number; y: number } | null>(null);
  const ignorarClick = useRef(false);

  useEffect(() => {
    const ajustar = () => setCoords(coordsDe(guardada));
    ajustar();
    window.addEventListener('resize', ajustar);
    return () => window.removeEventListener('resize', ajustar);
  }, [guardada]);

  const alBajar = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    arrastre.current = {
      id: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
      bx0: coords.x,
      by0: coords.y,
      movido: false,
      x: coords.x,
      y: coords.y,
    };
  };

  const alMover = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const a = arrastre.current;
    if (!a || a.id !== e.pointerId) return;
    const dx = e.clientX - a.x0;
    const dy = e.clientY - a.y0;
    if (!a.movido && Math.hypot(dx, dy) > UMBRAL_ARRASTRE) {
      a.movido = true;
      setArrastrando(true);
    }
    if (!a.movido) return;
    const l = limitesPantalla();
    const nx = clamp(a.bx0 + dx, l.minX, l.maxX);
    const ny = clamp(a.by0 + dy, l.minY, l.maxY);
    a.x = nx;
    a.y = ny;
    setCoords({ x: nx, y: ny });
  };

  const terminarArrastre = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const a = arrastre.current;
    if (!a || a.id !== e.pointerId) return;
    arrastre.current = null;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!a.movido) return;
    setArrastrando(false);
    ignorarClick.current = true;
    window.setTimeout(() => {
      ignorarClick.current = false;
    }, 250);
    const l = limitesPantalla();
    const lado: 'izq' | 'der' = a.x + TAM_BOTON / 2 < window.innerWidth / 2 ? 'izq' : 'der';
    const ySnap = clamp(a.y, l.minY, l.maxY);
    const yPct = l.maxY > l.minY ? (ySnap - l.minY) / (l.maxY - l.minY) : 1;
    const nueva: PosGuardada = { lado, yPct };
    guardarPos(nueva);
    setGuardada(nueva);
    setCoords({ x: lado === 'izq' ? l.minX : l.maxX, y: Math.round(ySnap) });
  };

  const alTocar = () => {
    if (ignorarClick.current) {
      ignorarClick.current = false;
      return;
    }
    setAbierta((v) => !v);
  };

  return (
    <>
      <button
        ref={boton}
        type="button"
        className={`goma-boton no-imprimir${arrastrando ? ' goma-boton--arrastrando' : ''}`}
        style={{ left: `${coords.x}px`, top: `${coords.y}px` }}
        aria-label="Pregúntale a Goma"
        title="Pregúntale a Goma"
        aria-expanded={abierta}
        aria-controls="goma-guia"
        data-goma-lado={guardada.lado}
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={terminarArrastre}
        onPointerCancel={terminarArrastre}
        onClick={alTocar}
      >
        <span className="goma-boton__cara" aria-hidden="true">
          <img src={dibujo('goma-pensar')} alt="" width="56" height="56" draggable={false} />
        </span>
      </button>
      {abierta && (
        <Ventana
          lado={guardada.lado}
          cerrar={() => {
            setAbierta(false);
            boton.current?.focus();
          }}
        />
      )}
    </>
  );
}

function Ventana({ lado, cerrar }: { lado: 'izq' | 'der'; cerrar: () => void }) {
  const g = useGuia();
  const ruta = useRuta();
  const [pila, setPila] = useState<string[]>([]);
  const [tema, setTema] = useState<string>();
  const [texto, setTexto] = useState('');
  const caja = useRef<HTMLDivElement>(null);
  useEffect(() => {
    caja.current?.focus();
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrar();
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [cerrar]);
  useEffect(() => {
    const cuerpo = caja.current?.querySelector('.goma-guia__cuerpo');
    if (cuerpo) cuerpo.scrollTop = 0;
  }, [pila, tema]);

  const actual = pila[pila.length - 1] as string | undefined;
  const resultados = useMemo(() => (g && texto ? buscar(g, texto) : []), [g, texto]);
  const deAqui = useMemo(() => {
    if (!g) return [];
    // La pantalla más específica primero ("/docente/grupos" antes que "/docente").
    const largo = (n: NodoGuia) => Math.max(0, ...(n.pantallas ?? []).filter((p) => ruta === p || ruta.startsWith(`${p}/`)).map((p) => p.length));
    return Object.entries(g.nodos)
      .map(([id, n]) => ({ id, l: largo(n) }))
      .filter((x) => x.l > 0)
      .sort((a, b) => b.l - a.l)
      .slice(0, 3)
      .map((x) => x.id);
  }, [g, ruta]);
  const abrir = (id: string) => {
    setPila((p) => [...p, id]);
    setTexto('');
  };
  const Lista = ({ ids }: { ids: string[] }) => (
    <ul className="goma-preguntas">
      {ids.map((id) => (
        <li key={id}>
          <button type="button" onClick={() => abrir(id)}>{g!.nodos[id].pregunta}</button>
        </li>
      ))}
    </ul>
  );

  const nodo = actual && g ? g.nodos[actual] : undefined;
  const temaActual = g?.temas.find((t) => t.id === tema);
  return (
    <div className={`goma-guia${lado === 'izq' ? ' goma-guia--izq' : ''}`} id="goma-guia" role="dialog" aria-modal="false" aria-label="Pregúntale a Goma" tabIndex={-1} ref={caja}>
      <div className="goma-guia__cabeza">
        <img src={dibujo('goma-pensar')} alt="" width="40" height="50" />
        <div>
          <p className="goma-guia__titulo">Pregúntale a Goma</p>
          <p className="meta">Dudas de la plataforma y consejos para la clase</p>
        </div>
        <button type="button" className="boton boton--texto goma-guia__cerrar" onClick={cerrar} aria-label="Cerrar">
          ✕
        </button>
      </div>
      <div className="goma-guia__buscar">
        <input type="search" value={texto} placeholder="Escriba su duda: imprimir, tímidos, nota…" aria-label="Buscar una pregunta" onChange={(e) => setTexto(e.target.value)} />
      </div>
      <div className="goma-guia__cuerpo">
        {!g ? (
          <p className="meta">Cargando…</p>
        ) : texto ? (
          resultados.length ? (
            <Lista ids={resultados} />
          ) : (
            <div className="goma-sin-resultados">
              <p className="meta">No encontré esa pregunta, así que pruebe con otra palabra o consulte toda la ayuda.</p>
              <a
                href="/docente/ayuda"
                className="boton boton--secundario"
                onClick={(e) => {
                  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  navegar('/docente/ayuda');
                  cerrar();
                }}
              >
                Ver toda la ayuda
              </a>
            </div>
          )
        ) : nodo ? (
          <article className="goma-respuesta">
            <button type="button" className="boton boton--texto goma-volver" onClick={() => setPila((p) => p.slice(0, -1))}>
              ← Volver
            </button>
            <h3>{nodo.pregunta}</h3>
            {nodo.respuesta.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {nodo.ir && (
              <button type="button" className="boton boton--primario" onClick={() => { navegar(nodo.ir!.ruta); cerrar(); }}>
                {nodo.ir.etiqueta}
              </button>
            )}
            {nodo.siguientes.length > 0 && (
              <>
                <p className="goma-guia__sub">También le puede servir</p>
                <Lista ids={nodo.siguientes} />
              </>
            )}
          </article>
        ) : temaActual ? (
          <>
            <button type="button" className="boton boton--texto goma-volver" onClick={() => setTema(undefined)}>
              ← Temas
            </button>
            <p className="goma-guia__sub">{temaActual.nombre}</p>
            <Lista ids={temaActual.inicio} />
          </>
        ) : (
          <>
            {deAqui.length > 0 && (
              <>
                <p className="goma-guia__sub">Para esta pantalla</p>
                <Lista ids={deAqui} />
              </>
            )}
            <p className="goma-guia__sub">Temas</p>
            <div className="goma-temas">
              {g.temas.map((t) => (
                <button key={t.id} type="button" onClick={() => setTema(t.id)}>
                  {t.nombre}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
