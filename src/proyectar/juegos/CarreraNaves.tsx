// Carrera de naves: juego proyectable por equipos hasta Marte.
// Todos los equipos responden a la vez, con hasta dos ayudas antes de mostrar la respuesta.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { Drop, Leaf, Sun, type Icon } from '@phosphor-icons/react';
import { Icono } from '../../adultos/Icono';
import { activarAudio, estaSilenciado, obtenerContextoAudio } from '../../audio';
import { esIdCartilla, rutaCartilla } from '../../cartillas';
import { rutaDibujo } from '../../dibujoColor';
import { cargarEfecto, tocarEfecto, type NombreEfecto, type OpcionesEfecto } from '../../efectosReales';
import { detener, sonar, sonarSeguido } from '../../materiales/sonido';
import { MATERIAS, nombreCartilla, type EntradaCatalogo } from '../../pensum/datos';
import { porIdiomas, temasRepaso } from '../../repaso/datos';
import { useCabe } from '../../repaso/useCabe';
import { Cargando, SinRed, Telon } from '../Telon';
import { partirTemas } from './datos';
import { Dibujos } from './Escena';
import { armarMazo, cartillasConRepaso, type Mazo, type PreguntaNave } from './preguntasNaves';
import TEXTOS from './textosNaves.json';
import './naves.css';

const SONIDOS: Record<'despegue' | 'planeta' | 'ayuda' | 'marte', { nombre: NombreEfecto; opciones: OpcionesEfecto }> = {
  despegue: { nombre: 'impulso', opciones: { volumen: 0.5 } },
  planeta: { nombre: 'pasa', opciones: { volumen: 0.35 } },
  ayuda: { nombre: 'gota', opciones: { volumen: 0.35 } },
  marte: { nombre: 'ninos-celebran', opciones: { volumen: 0.5 } },
};

const TOTAL_PLANETAS = 16;
const META = TOTAL_PLANETAS - 1;
const MS_POR_PLANETA = 800;

const BASE_NAVES = `${import.meta.env.BASE_URL}marca/juegos/naves/`;

const EQUIPOS = [
  { color: '#c62f2f', imagen: `${BASE_NAVES}tripulada-goma.webp` },
  { color: '#1f6fc0', imagen: `${BASE_NAVES}tripulada-cuadrito.webp` },
  { color: '#2b7d2f', imagen: `${BASE_NAVES}tripulada-renglon.webp` },
  { color: '#7a35b0', imagen: `${BASE_NAVES}tripulada-postal.webp` },
] as const;

const MARCAS: readonly { clave: 'sol' | 'hoja' | 'gota'; IconoMarca: Icon }[] = [
  { clave: 'sol', IconoMarca: Sun },
  { clave: 'hoja', IconoMarca: Leaf },
  { clave: 'gota', IconoMarca: Drop },
];

function etiquetaCartillaId(id: string): string {
  const [mat, gradoStr] = id.split('-');
  const materia =
    mat === 'matematicas'
      ? 'Matemáticas'
      : mat === 'espanol'
        ? 'Español'
        : mat === 'ingles'
          ? 'Inglés'
          : mat === 'artistica'
            ? 'Artística'
            : mat;
  const grado = gradoStr === '0' ? 'Transición' : gradoStr ? `${gradoStr}.°` : '';
  return grado ? `${materia} · ${grado}` : materia;
}

type Momento = 'preparar' | 'jugar' | 'llegada';
type FasePregunta = 'elegir' | 'ayuda1' | 'ayuda2' | 'respuesta' | 'volando';

interface Vuelo {
  desde: number[];
  hasta: number[];
  avances: number[];
}

function sinMovimiento(): boolean {
  return typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
}

function esVertical(): boolean {
  return typeof window !== 'undefined' && (window.innerHeight > window.innerWidth || window.innerWidth <= 540);
}

function useVertical(): boolean {
  const [vertical, setVertical] = useState(esVertical);
  useEffect(() => {
    const actualizar = () => setVertical(esVertical());
    window.addEventListener('resize', actualizar);
    return () => window.removeEventListener('resize', actualizar);
  }, []);
  return vertical;
}

function efectoNave(clave: keyof typeof SONIDOS): void {
  if (estaSilenciado()) return;
  const ctx = obtenerContextoAudio();
  if (!ctx) return;
  const { nombre, opciones } = SONIDOS[clave];
  tocarEfecto(ctx, nombre, opciones);
}

function precargarSonidos(): void {
  if (estaSilenciado()) return;
  const ctx = obtenerContextoAudio();
  if (!ctx) return;
  for (const s of Object.values(SONIDOS)) void cargarEfecto(ctx, s.nombre);
}

/** Posición porcentual (0..100) de cada uno de los 16 planetas: fila ondulada en ancho, S de 2×8 en vertical. */
function posicionPlaneta(indice: number, vertical: boolean): { x: number; y: number } {
  if (!vertical) {
    const t = indice / META;
    return {
      x: 6 + t * 88,
      y: 52 + Math.sin(t * Math.PI * 3) * 14,
    };
  }
  const fila = indice < 8 ? 0 : 1;
  const col = fila === 0 ? indice : 15 - indice;
  const t = col / 7;
  return {
    x: 10 + t * 80,
    y: (fila === 0 ? 26 : 74) + Math.sin(t * Math.PI * 2) * 5,
  };
}

/** Dirección horizontal de la nave en un planeta: hacia la izquierda en la segunda fila en vertical. */
function direccionEn(indice: number, vertical: boolean): 1 | -1 {
  return vertical && indice >= 8 ? -1 : 1;
}

/** Reparto alrededor de un planeta para que hasta 4 naves se vean completas sin taparse. */
function desplazamientoSlot(slot: number, total: number): [number, number] {
  if (total <= 1) return [0, -0.35];
  if (total === 2) return slot === 0 ? [-0.36, -0.58] : [0.36, 0.58];
  if (total === 3) {
    if (slot === 0) return [-0.52, -0.56];
    if (slot === 1) return [0.52, -0.56];
    return [0, 0.55];
  }
  const lugares: readonly [number, number][] = [
    [-0.52, -0.56],
    [0.52, -0.56],
    [-0.52, 0.56],
    [0.52, 0.56],
  ];
  return lugares[slot % 4];
}

function slotsDePosiciones(posiciones: number[]): [number, number][] {
  const grupos = new Map<number, number[]>();
  posiciones.forEach((planeta, equipo) => {
    const lista = grupos.get(planeta) ?? [];
    lista.push(equipo);
    grupos.set(planeta, lista);
  });
  return posiciones.map((planeta, equipo) => {
    const lista = grupos.get(planeta) ?? [equipo];
    return desplazamientoSlot(lista.indexOf(equipo), lista.length);
  });
}

function rutaPlanetasSvg(puntos: { x: number; y: number }[], vertical: boolean): string {
  if (puntos.length === 0) return '';
  const partes: string[] = [`M ${puntos[0].x.toFixed(2)} ${puntos[0].y.toFixed(2)}`];
  for (let i = 1; i < puntos.length; i++) {
    const ant = puntos[i - 1];
    const act = puntos[i];
    if (vertical && i === 8) {
      partes.push(`C 98 ${ant.y.toFixed(2)} 98 ${act.y.toFixed(2)} ${act.x.toFixed(2)} ${act.y.toFixed(2)}`);
    } else {
      const mx = ((ant.x + act.x) / 2).toFixed(2);
      const my = ((ant.y + act.y) / 2).toFixed(2);
      partes.push(`Q ${ant.x.toFixed(2)} ${ant.y.toFixed(2)} ${mx} ${my}`);
      if (i === puntos.length - 1 || (vertical && i === 7)) {
        partes.push(`L ${act.x.toFixed(2)} ${act.y.toFixed(2)}`);
      }
    }
  }
  return partes.join(' ');
}

function decirPregunta(p: PreguntaNave): void {
  const idioma = p.idioma ?? 'es-CO';
  const rutas = porIdiomas(p.pregunta, idioma).map(([txt, idm]) => `tts:${idm}:${txt}`);
  if (p.oye) rutas.push(`tts:${idioma}:${p.oye}`);
  if (p.frase && !p.mudaFrase) rutas.push(`tts:${idioma}:${p.frase.replace('___', ', mmm, ')}`);
  if (rutas.length === 1) sonar(rutas[0]);
  else if (rutas.length > 1) sonarSeguido(rutas);
}

export function CarreraNaves() {
  const vertical = useVertical();
  const verticalRef = useRef(vertical);
  verticalRef.current = vertical;
  const esPrueba =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('prueba') === '1';

  const inicioUrl = useMemo(() => {
    if (typeof window === 'undefined') return { cartilla: null as string | null, temas: [] as string[], desdeAula: false };
    const q = new URLSearchParams(window.location.search);
    const c = q.get('cartilla');
    const t = q.get('temas') ?? q.get('tema') ?? '';
    const temas = partirTemas(t);
    const desdeAula = q.get('desde') === 'aula' || document.referrer.includes('/docente/juegos/aula');
    return { cartilla: esIdCartilla(c) ? c : null, temas, desdeAula };
  }, []);

  // Estado de preparación
  const [cartillasDisp, setCartillasDisp] = useState<EntradaCatalogo[]>([]);
  const [cargandoCartillas, setCargandoCartillas] = useState(true);
  const [cartilla, setCartilla] = useState<string>(() => inicioUrl.cartilla ?? 'matematicas-3');
  const [directoEquipos, setDirectoEquipos] = useState<boolean>(() => Boolean(inicioUrl.cartilla && inicioUrl.temas.length > 0));
  const [temas, setTemas] = useState<{ id: string; nombre: string }[]>([]);
  const [cargandoTemas, setCargandoTemas] = useState(true);
  const [errorTemas, setErrorTemas] = useState(false);
  const [intentoTemas, setIntentoTemas] = useState(0);
  const [temaId, setTemaId] = useState<string | null>(() => (inicioUrl.cartilla && inicioUrl.temas.length > 0 ? inicioUrl.temas.join('+') : null));
  const [numEquipos, setNumEquipos] = useState<2 | 3 | 4>(4);

  // Estado del juego
  const [momento, setMomento] = useState<Momento>('preparar');
  const [cargandoMazo, setCargandoMazo] = useState(false);
  const [errorMazo, setErrorMazo] = useState(false);
  const [posiciones, setPosiciones] = useState<number[]>([0, 0, 0, 0]);
  const [pregunta, setPregunta] = useState<PreguntaNave | null>(null);
  const [turnoId, setTurnoId] = useState(0);
  const [fase, setFase] = useState<FasePregunta>('elegir');
  const [elecciones, setElecciones] = useState<(number | null)[]>([null, null, null, null]);
  const [avances, setAvances] = useState<number[]>([0, 0, 0, 0]);
  const [vuelo, setVuelo] = useState<Vuelo | null>(null);
  const [ganadores, setGanadores] = useState<number[]>([]);

  // Refs para proteger contra doble toque, StrictMode y limpieza al salir
  const mazoRef = useRef<Mazo | null>(null);
  const bienPrimeraRef = useRef<boolean[]>([]);
  const iniciandoRef = useRef(false);
  const transicionRef = useRef(false);
  const montadoRef = useRef(true);
  const mapaRef = useRef<HTMLDivElement>(null);
  const navesRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animacionesRef = useRef<Animation[]>([]);
  const timersRef = useRef<number[]>([]);

  const tarjetaRef = useCabe<HTMLElement>(`${turnoId}/${fase}/${vertical}`);

  const limpiarVuelo = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
    for (const anim of animacionesRef.current) anim.cancel();
    animacionesRef.current = [];
  }, []);

  useEffect(() => {
    montadoRef.current = true;
    return () => {
      montadoRef.current = false;
      limpiarVuelo();
      detener();
    };
  }, [limpiarVuelo]);

  // Al terminar de pintar la nueva fase, se libera el candado contra doble toque.
  useEffect(() => {
    transicionRef.current = false;
  }, [fase, turnoId, momento]);

  // Carga todas las cartillas que tienen repaso disponible.
  useEffect(() => {
    let vivo = true;
    setCargandoCartillas(true);
    cartillasConRepaso().then(
      (lista) => {
        if (!vivo) return;
        setCartillasDisp(lista);
        setCargandoCartillas(false);
        if (lista.length > 0 && !inicioUrl.cartilla) {
          setCartilla((actual) => {
            if (lista.some((c) => c.id === actual)) return actual;
            return lista.find((c) => c.id === 'matematicas-3')?.id ?? lista[0].id;
          });
        }
      },
      () => {
        if (!vivo) return;
        setCargandoCartillas(false);
      },
    );
    return () => {
      vivo = false;
    };
  }, [intentoTemas]);

  // Carga los temas con repaso de la cartilla elegida.
  useEffect(() => {
    let vivo = true;
    setCargandoTemas(true);
    setErrorTemas(false);
    setTemas([]);
    temasRepaso(cartilla).then(
      (lista) => {
        if (!vivo) return;
        setTemas(lista);
        setCargandoTemas(false);
      },
      () => {
        if (!vivo) return;
        setErrorTemas(true);
        setCargandoTemas(false);
      },
    );
    return () => {
      vivo = false;
    };
  }, [cartilla, intentoTemas]);

  // Al llegar una pregunta nueva, se dice sola (con pausa de 0 ms para que StrictMode no la diga dos veces).
  useEffect(() => {
    if (momento !== 'jugar' || !pregunta) return;
    const id = window.setTimeout(() => decirPregunta(pregunta), 0);
    return () => {
      window.clearTimeout(id);
      detener();
    };
  }, [momento, pregunta, turnoId]);

  // Al llegar a Marte, anuncia una sola vez quién ganó.
  useEffect(() => {
    if (momento !== 'llegada' || ganadores.length === 0) return;
    const id = window.setTimeout(() => {
      if (ganadores.length === 1) {
        const gano = TEXTOS.gano.replace('{nave}', TEXTOS.naves[ganadores[0]].toLowerCase());
        sonarSeguido([`tts:es-CO:${gano}`, `tts:es-CO:${TEXTOS.todas}`]);
      } else {
        const nombres = ganadores.map((g) => TEXTOS.naves[g]).join(', ');
        sonarSeguido([`tts:es-CO:${nombres}`, `tts:es-CO:${TEXTOS.ganaron}`, `tts:es-CO:${TEXTOS.todas}`]);
      }
    }, 0);
    return () => {
      window.clearTimeout(id);
      detener();
    };
  }, [momento, ganadores]);

  // Animación del vuelo planeta por planeta con Web Animations.
  useLayoutEffect(() => {
    if (momento !== 'jugar' || fase !== 'volando' || !vuelo) return;
    limpiarVuelo();

    const mapa = mapaRef.current;
    const esVert = verticalRef.current;
    const reducido = sinMovimiento();
    const maxPasos = Math.max(0, ...vuelo.hasta.map((h, i) => h - vuelo.desde[i]));

    if (maxPasos > 0) efectoNave('despegue');

    if (mapa) {
      const rectMapa = mapa.getBoundingClientRect();
      const mapW = rectMapa.width || 1;
      const mapH = rectMapa.height || 1;
      const slotsInicio = slotsDePosiciones(vuelo.desde);
      const slotsFin = slotsDePosiciones(vuelo.hasta);

      vuelo.hasta.forEach((destino, i) => {
        const inicio = vuelo.desde[i];
        const pasos = destino - inicio;
        const el = navesRefs.current[i];
        if (!el || pasos <= 0) return;

        if (reducido) {
          const anim = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
          animacionesRef.current.push(anim);
          return;
        }

        const shipW = el.offsetWidth || 44;
        const shipH = el.offsetHeight || 32;
        const destP = posicionPlaneta(destino, esVert);
        const destAnchorX = (destP.x / 100) * mapW;
        const destAnchorY = (destP.y / 100) * mapH;
        const arco = Math.min(64, mapH * 0.16);
        const muestrasPorPaso = 10;
        const cuadros: Keyframe[] = [];

        const puntoDe = (planeta: number, esInicio: boolean, esFin: boolean): { x: number; y: number } => {
          const p = posicionPlaneta(planeta, esVert);
          const [ox, oy] = esInicio ? slotsInicio[i] : esFin ? slotsFin[i] : [0, -0.35];
          return {
            x: (p.x / 100) * mapW + ox * shipW,
            y: (p.y / 100) * mapH + oy * shipH,
          };
        };

        for (let s = 0; s < pasos; s++) {
          const p0 = inicio + s;
          const p1 = p0 + 1;
          const a = puntoDe(p0, s === 0, false);
          const b = puntoDe(p1, false, s === pasos - 1);
          const inicioK = s === 0 ? 0 : 1;

          for (let k = inicioK; k <= muestrasPorPaso; k++) {
            const t = k / muestrasPorPaso;
            const u = 0.5 - 0.5 * Math.cos(Math.PI * t);
            const x = a.x + (b.x - a.x) * u;
            const y = a.y + (b.y - a.y) * u - Math.sin(Math.PI * t) * arco;
            const du = 0.5 * Math.PI * Math.sin(Math.PI * t);
            const vx = (b.x - a.x) * du;
            const vy = (b.y - a.y) * du - Math.PI * Math.cos(Math.PI * t) * arco;
            const esFinal = s === pasos - 1 && k === muestrasPorPaso;
            const rot = esFinal ? 0 : Math.max(-24, Math.min(24, (Math.atan2(vy, Math.max(40, Math.abs(vx))) * 180) / Math.PI));
            const dir = vx < -1 ? -1 : vx > 1 ? 1 : direccionEn(p1, esVert);
            const dx = x - destAnchorX;
            const dy = y - destAnchorY;
            cuadros.push({
              transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) translate(-50%, -50%) scaleX(${dir}) rotate(${rot.toFixed(1)}deg)`,
            });
          }
        }

        const anim = el.animate(cuadros, {
          duration: pasos * MS_POR_PLANETA,
          easing: 'linear',
          fill: 'none',
        });
        animacionesRef.current.push(anim);
      });
    }

    if (!reducido) {
      for (let paso = 1; paso <= maxPasos; paso++) {
        timersRef.current.push(window.setTimeout(() => efectoNave('planeta'), paso * MS_POR_PLANETA));
      }
    }

    const duracionTotal = reducido ? 350 : maxPasos > 0 ? maxPasos * MS_POR_PLANETA + 250 : 750;
    const finId = window.setTimeout(() => {
      if (!montadoRef.current) return;
      const nuevas = [...vuelo.hasta];
      const llegaron = nuevas.map((p, idx) => (p >= META ? idx : -1)).filter((idx) => idx >= 0);
      setPosiciones(nuevas);
      setVuelo(null);
      if (llegaron.length > 0) {
        efectoNave('marte');
        detener();
        setGanadores(llegaron);
        setMomento('llegada');
      } else {
        const sig = mazoRef.current?.siguiente();
        if (sig) {
          setPregunta(sig);
          setElecciones(Array(nuevas.length).fill(null));
          setAvances(Array(nuevas.length).fill(0));
          bienPrimeraRef.current = Array(nuevas.length).fill(false);
          setFase('elegir');
          setTurnoId((n) => n + 1);
        }
      }
    }, duracionTotal);
    timersRef.current.push(finId);

    return limpiarVuelo;
  }, [momento, fase, vuelo, limpiarVuelo]);

  const iniciarCarrera = useCallback(async () => {
    if (!temaId || iniciandoRef.current) return;
    iniciandoRef.current = true;
    activarAudio();
    precargarSonidos();
    detener();
    limpiarVuelo();
    setCargandoMazo(true);
    setErrorMazo(false);
    try {
      const mazo = await armarMazo(cartilla, temaId);
      if (!montadoRef.current) return;
      if (!mazo) {
        setErrorMazo(true);
        setCargandoMazo(false);
        return;
      }
      mazoRef.current = mazo;
      const primera = mazo.siguiente();
      setPosiciones(Array(numEquipos).fill(0));
      setElecciones(Array(numEquipos).fill(null));
      setAvances(Array(numEquipos).fill(0));
      bienPrimeraRef.current = Array(numEquipos).fill(false);
      setGanadores([]);
      setVuelo(null);
      setPregunta(primera);
      setFase('elegir');
      setTurnoId((n) => n + 1);
      setCargandoMazo(false);
      setMomento('jugar');
    } catch {
      if (!montadoRef.current) return;
      setErrorMazo(true);
      setCargandoMazo(false);
    } finally {
      iniciandoRef.current = false;
    }
  }, [cartilla, temaId, numEquipos, limpiarVuelo]);

  const elegirRespuesta = (equipo: number, opcionIdx: number) => {
    if (fase === 'respuesta' || fase === 'volando') return;
    activarAudio();
    setElecciones((prev) => prev.map((v, i) => (i === equipo ? opcionIdx : v)));
  };

  const todosListos = elecciones.length === numEquipos && elecciones.every((e) => e !== null);

  const mostrarRespuesta = useCallback((p: PreguntaNave, actuales: (number | null)[], bienPrimera: boolean[]) => {
    const pasos = actuales.map((e, i) => (e !== p.correcta ? 0 : bienPrimera[i] ? 2 : 1));
    setAvances(pasos);
    setFase('respuesta');
    if (p.explica) sonar(`tts:es-CO:${p.explica}`);
  }, []);

  const revisar = useCallback(() => {
    if (!pregunta || transicionRef.current) return;
    if (fase !== 'elegir' && fase !== 'ayuda1' && fase !== 'ayuda2') return;
    if (!todosListos) return;

    transicionRef.current = true;
    activarAudio();
    const todosBien = elecciones.every((e) => e === pregunta.correcta);

    if (fase === 'elegir') {
      const primera = elecciones.map((e) => e === pregunta.correcta);
      bienPrimeraRef.current = primera;
      if (todosBien) {
        mostrarRespuesta(pregunta, elecciones, primera);
      } else {
        if (!primera.some(Boolean)) mazoRef.current?.devolver(pregunta);
        setFase('ayuda1');
        efectoNave('ayuda');
        sonar(`tts:es-CO:${pregunta.ayudas[0]}`);
      }
      return;
    }

    // Si un equipo cambió una respuesta correcta por una equivocada, ya no cuenta como acierto a la primera.
    const actualizada = bienPrimeraRef.current.map((b, i) => b && elecciones[i] === pregunta.correcta);
    bienPrimeraRef.current = actualizada;

    if (fase === 'ayuda1') {
      if (todosBien) {
        mostrarRespuesta(pregunta, elecciones, actualizada);
      } else {
        setFase('ayuda2');
        efectoNave('ayuda');
        sonar(`tts:es-CO:${pregunta.ayudas[1]}`);
      }
      return;
    }

    // Tercera revisión: muestra la respuesta pase lo que pase.
    mostrarRespuesta(pregunta, elecciones, actualizada);
  }, [pregunta, fase, todosListos, elecciones, mostrarRespuesta]);

  const despegar = useCallback(() => {
    if (fase !== 'respuesta' || transicionRef.current) return;
    transicionRef.current = true;
    activarAudio();
    detener();
    const hasta = posiciones.map((p, i) => Math.min(META, p + (avances[i] ?? 0)));
    setVuelo({ desde: [...posiciones], hasta, avances: [...avances] });
    setFase('volando');
  }, [fase, posiciones, avances]);

  const alClicPrincipal = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail > 1) return;
    if (fase === 'respuesta') despegar();
    else revisar();
  };

  const alTecla = useCallback(
    (e: KeyboardEvent) => {
      if (momento !== 'jugar' || !pregunta) return;
      if (e.key === '1' || e.key === '2' || e.key === '3') return;
      if (e.key === ' ') {
        if (fase !== 'volando') decirPregunta(pregunta);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (e.repeat) return;
        if (fase === 'respuesta') despegar();
        else if (fase === 'elegir' || fase === 'ayuda1' || fase === 'ayuda2') revisar();
      }
    },
    [momento, pregunta, fase, despegar, revisar],
  );

  const cartillaCat = cartillasDisp.find((c) => c.id === cartilla);
  const etiquetaCartilla = cartillaCat ? nombreCartilla(cartillaCat) : etiquetaCartillaId(cartilla);
  const idsTemaElegidos = useMemo(() => (temaId ? partirTemas(temaId) : []), [temaId]);
  const temaNombre = useMemo(() => {
    if (idsTemaElegidos.length === 0) return undefined;
    const nombres = idsTemaElegidos
      .map((id) => temas.find((t) => t.id === id)?.nombre)
      .filter((x): x is string => Boolean(x));
    if (nombres.length === 0) {
      return idsTemaElegidos.length > 1 ? TEXTOS.nTemas.replace('{n}', String(idsTemaElegidos.length)) : undefined;
    }
    if (nombres.length === 1) return nombres[0];
    if (nombres.length === 2) return `${nombres[0]} + ${nombres[1]}`;
    return TEXTOS.nTemas.replace('{n}', String(nombres.length));
  }, [idsTemaElegidos, temas]);
  const subTelon =
    momento === 'preparar' && !directoEquipos
      ? undefined
      : [etiquetaCartilla, temaNombre].filter(Boolean).join(' · ');
  const marco = {
    titulo: TEXTOS.titulo,
    sub: subTelon,
    atras: inicioUrl.desdeAula
      ? { ruta: '/docente/juegos/aula', etiqueta: TEXTOS.volverAula }
      : { ruta: '/proyectar', etiqueta: TEXTOS.elegirTema },
  };

  const materiasDisponibles = useMemo(
    () => MATERIAS.filter((m) => cartillasDisp.some((c) => c.materia === m)),
    [cartillasDisp],
  );
  const materiaActual = cartillaCat?.materia ?? materiasDisponibles[0] ?? 'Matemáticas';
  const gradosDeMateria = useMemo(
    () => cartillasDisp.filter((c) => c.materia === materiaActual).sort((a, b) => a.grado - b.grado),
    [cartillasDisp, materiaActual],
  );

  const elegirMateria = (m: string) => {
    const gradoActual = cartillaCat?.grado;
    const exacta = gradoActual !== undefined ? cartillasDisp.find((c) => c.materia === m && c.grado === gradoActual) : undefined;
    const primera = cartillasDisp.find((c) => c.materia === m);
    const destino = exacta ?? primera;
    if (destino && destino.id !== cartilla) {
      setCartilla(destino.id);
      setTemaId(null);
    }
  };

  const puntosPlanetas = useMemo(
    () => Array.from({ length: TOTAL_PLANETAS }, (_, i) => posicionPlaneta(i, vertical)),
    [vertical],
  );
  const dRuta = useMemo(() => rutaPlanetasSvg(puntosPlanetas, vertical), [puntosPlanetas, vertical]);

  if (cargandoMazo) {
    return (
      <Telon {...marco}>
        <Cargando />
      </Telon>
    );
  }

  if (errorMazo) {
    return (
      <Telon {...marco}>
        <SinRed alReintentar={() => void iniciarCarrera()} />
      </Telon>
    );
  }

  // ==================== PREPARAR ====================
  if (momento === 'preparar') {
    if (errorTemas) {
      return (
        <Telon {...marco}>
          <SinRed alReintentar={() => setIntentoTemas((n) => n + 1)} />
        </Telon>
      );
    }

    return (
      <Telon {...marco}>
        <main className="nv nv--preparar">
          <div className="nv__prep-caja">
            <p className="nv__prep-lead">{TEXTOS.para}</p>

            {directoEquipos ? (
              <p className="nv__resumen-directo">{[etiquetaCartilla, temaNombre].filter(Boolean).join(' · ')}</p>
            ) : (
              <>
                <section className="nv__paso" aria-labelledby="nv-paso-materia">
                  <h2 id="nv-paso-materia" className="nv__paso-tit">
                    {TEXTOS.materia}
                  </h2>
                  {cargandoCartillas && cartillasDisp.length === 0 ? (
                    <p role="status" aria-busy="true">
                      Cargando…
                    </p>
                  ) : (
                    <>
                      <div className="nv__materias" role="group" aria-label={TEXTOS.materia}>
                        {materiasDisponibles.map((m) => (
                          <button
                            key={m}
                            type="button"
                            className="nv__materia-btn"
                            aria-pressed={materiaActual === m}
                            onClick={() => elegirMateria(m)}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                      {gradosDeMateria.length > 0 && (
                        <>
                          <h3 className="nv__paso-sub">{TEXTOS.grado}</h3>
                          <div className="nv__grados" role="group" aria-label={TEXTOS.grado}>
                            {gradosDeMateria.map((c) => (
                              <button
                                key={c.id}
                                type="button"
                                className="nv__grado-btn"
                                aria-pressed={cartilla === c.id}
                                onClick={() => {
                                  if (cartilla !== c.id) {
                                    setCartilla(c.id);
                                    setTemaId(null);
                                  }
                                }}
                              >
                                {c.gradoNombre}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </>
                  )}
                </section>

                <section className="nv__paso" aria-labelledby="nv-paso-tema">
                  <h2 id="nv-paso-tema" className="nv__paso-tit">
                    {TEXTOS.tema}
                  </h2>
                  {cargandoTemas ? (
                    <p role="status" aria-busy="true">
                      Cargando…
                    </p>
                  ) : (
                    <div className="nv__temas" role="group" aria-label={TEXTOS.tema}>
                      {temas.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className="nv__tema-btn"
                          aria-pressed={temaId === t.id}
                          onClick={() => setTemaId(t.id)}
                        >
                          {t.nombre}
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              </>
            )}

            <section className="nv__paso" aria-labelledby="nv-paso-equipos">
              <h2 id="nv-paso-equipos" className="nv__paso-tit">
                {TEXTOS.equipos}
              </h2>
              <div className="nv__equipos-grid" role="group" aria-label={TEXTOS.equipos}>
                {([2, 3, 4] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className="nv__equipo-opt"
                    aria-pressed={numEquipos === n}
                    onClick={() => setNumEquipos(n)}
                  >
                    <span>{n}</span>
                    <span className="nv__equipo-naves" aria-hidden="true">
                      {EQUIPOS.slice(0, n).map((eq, idx) => (
                        <img key={idx} src={eq.imagen} alt="" width="44" height="32" />
                      ))}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <div className="nv__prep-pie">
              <button
                type="button"
                className="nv__btn-volar"
                disabled={!temaId || (!directoEquipos && cargandoTemas)}
                onClick={() => void iniciarCarrera()}
              >
                {TEXTOS.volar}
              </button>
            </div>
          </div>
        </main>
      </Telon>
    );
  }

  // ==================== LLEGADA ====================
  if (momento === 'llegada') {
    const tituloLlegada =
      ganadores.length === 1
        ? TEXTOS.gano.replace('{nave}', TEXTOS.naves[ganadores[0]].toLowerCase())
        : TEXTOS.ganaron;

    return (
      <Telon {...marco}>
        <main className="nv nv--llegada" role="status">
          <div className="nv__marte-escena">
            <img className="nv__marte-grande" src={`${BASE_NAVES}planeta-16.webp`} alt="" width="240" height="240" />
            {EQUIPOS.slice(0, numEquipos).map((eq, i) => (
              <img
                key={i}
                className={`nv__marte-nave nv__marte-nave--${i}`}
                src={eq.imagen}
                alt={TEXTOS.naves[i]}
                width="120"
                height="88"
              />
            ))}
          </div>
          <h2 className="nv__llegada-tit">{tituloLlegada}</h2>
          {ganadores.length > 1 && (
            <p className="nv__llegada-ganadores">{ganadores.map((g) => TEXTOS.naves[g]).join(' · ')}</p>
          )}
          <p className="nv__llegada-todas">{TEXTOS.todas}</p>
          <div className="nv__llegada-acciones">
            <button
              type="button"
              className="nv__llegada-btn nv__llegada-btn--primario"
              onClick={() => void iniciarCarrera()}
            >
              {TEXTOS.otra}
            </button>
            <button
              type="button"
              className="nv__llegada-btn"
              onClick={() => {
                limpiarVuelo();
                detener();
                setTemaId(partirTemas(temaId ?? '')[0] ?? null);
                setDirectoEquipos(false);
                setMomento('preparar');
              }}
            >
              {TEXTOS.cambiar}
            </button>
          </div>
        </main>
      </Telon>
    );
  }

  // ==================== JUGAR ====================
  const posicionesVisibles = vuelo ? vuelo.hasta : posiciones;
  const slotsVisibles = slotsDePosiciones(posicionesVisibles);
  const baseCartilla = rutaCartilla(cartilla);
  const muestraRespuesta = fase === 'respuesta';
  const partesFrase = pregunta?.frase?.includes('___') ? pregunta.frase.split('___') : null;
  const textoAyuda = fase === 'ayuda1' ? pregunta?.ayudas[0] : fase === 'ayuda2' ? pregunta?.ayudas[1] : null;

  return (
    <Telon {...marco} alTecla={alTecla}>
      <main className={`nv nv--jugar${fase === 'volando' ? ' nv--volando' : ''}`}>
        <section ref={mapaRef} className="nv__espacio" aria-label="Recorrido hasta Marte">
          <svg className="nv__ruta" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path
              d={dRuta}
              fill="none"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="3"
              strokeDasharray="6 8"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {puntosPlanetas.map((pt, i) => (
            <img
              key={i}
              className={`nv__planeta${i === META ? ' nv__planeta--marte' : ''}`}
              src={`${BASE_NAVES}planeta-${String(i + 1).padStart(2, '0')}.webp`}
              alt=""
              width="64"
              height="64"
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
            />
          ))}
          {EQUIPOS.slice(0, numEquipos).map((eq, i) => {
            const posActual = posicionesVisibles[i] ?? 0;
            const pt = puntosPlanetas[posActual] ?? puntosPlanetas[0];
            const [ox, oy] = slotsVisibles[i] ?? [0, -0.35];
            const dir = direccionEn(posActual, vertical);
            const enVuelo = fase === 'volando' && (vuelo?.avances[i] ?? 0) > 0;
            const quietaContenta = fase === 'volando' && (vuelo?.avances[i] ?? 0) === 0;
            const transform = `translate(calc(-50% + ${(ox * 100).toFixed(1)}%), calc(-50% + ${(oy * 100).toFixed(1)}%)) scaleX(${dir})`;

            return (
              <div
                key={i}
                ref={(el) => {
                  navesRefs.current[i] = el;
                }}
                className={`nv__nave${quietaContenta ? ' nv__nave--contenta' : ''}`}
                data-equipo={i}
                data-planeta={posiciones[i] ?? 0}
                style={{ left: `${pt.x}%`, top: `${pt.y}%`, transform }}
              >
                {enVuelo && <span className="nv__estela" aria-hidden="true" />}
                <img src={eq.imagen} alt={TEXTOS.naves[i]} width="62" height="45" />
              </div>
            );
          })}
        </section>

        {fase !== 'volando' && pregunta && (
          <div className="nv__zona-abajo">
            <section
              ref={tarjetaRef}
              className={`nv__tarjeta-pregunta${pregunta.pregunta === TEXTOS.cualVa ? ' nv__tarjeta-pregunta--dato' : ''}`}
              data-correcta={esPrueba ? pregunta.correcta : undefined}
              data-pregunta={esPrueba ? pregunta.id : undefined}
              aria-live="polite"
            >
              <div className="nv__preg-cabeza">
                <button
                  type="button"
                  className="nv__oir"
                  aria-label={TEXTOS.oir}
                  onClick={() => {
                    activarAudio();
                    decirPregunta(pregunta);
                  }}
                >
                  <Icono nombre="sonido" />
                </button>
                <h2 className="nv__pregunta">{pregunta.pregunta}</h2>
              </div>

              {(pregunta.dibujos.length > 0 || pregunta.frase) && (
                <div className="nv__dato">
                  {pregunta.dibujos.length > 0 && (
                    <div className="nv__dibujos">
                      <Dibujos
                        lista={pregunta.dibujos}
                        tachados={pregunta.tachados}
                        corte={pregunta.corte}
                        cartilla={cartilla}
                      />
                    </div>
                  )}

                  {partesFrase ? (
                    <p className="nv__frase">
                      {partesFrase[0]}
                      <span className={`nv__hueco${muestraRespuesta ? ' nv__hueco--lleno' : ''}`}>
                        {muestraRespuesta ? (
                          pregunta.opciones[pregunta.correcta].texto ?? pregunta.opciones[pregunta.correcta].voz
                        ) : (
                          <>
                            <span className="sr">espacio vacío</span>
                            {'\u00a0'}
                          </>
                        )}
                      </span>
                      {partesFrase[1]}
                    </p>
                  ) : (
                    pregunta.frase && <p className="nv__frase">{pregunta.frase}</p>
                  )}
                </div>
              )}

              <div className="nv__opciones">
                {pregunta.opciones.map((op, idx) => {
                  const { clave, IconoMarca } = MARCAS[idx];
                  const esCorrecta = muestraRespuesta && idx === pregunta.correcta;
                  const apagada = muestraRespuesta && idx !== pregunta.correcta;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`nv__opcion${esCorrecta ? ' nv__opcion--correcta' : ''}${apagada ? ' nv__opcion--apagada' : ''}`}
                      aria-label={`${TEXTOS.marcas[idx]}: ${op.texto ?? op.voz}`}
                      onClick={() => {
                        activarAudio();
                        if (op.voz) sonar(`tts:${pregunta.idioma ?? 'es-CO'}:${op.voz}`);
                      }}
                    >
                      <span className={`nv__opcion-marca nv__opcion-marca--${clave}`} aria-hidden="true">
                        <IconoMarca weight="fill" />
                      </span>
                      {op.dibujos.length > 0 && (
                        <span className="nv__opcion-dibujos">
                          {op.dibujos.map((d, x) => (
                            <img key={`${x}-${d}`} src={rutaDibujo(baseCartilla, d)} alt="" width="84" height="84" />
                          ))}
                        </span>
                      )}
                      {op.texto && <span className="nv__opcion-texto">{op.texto}</span>}
                      {esCorrecta && (
                        <span className="nv__chulo" aria-hidden="true">
                          <Icono nombre="marca" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="nv__controles">
              <div className="nv__equipos" style={{ '--nv-n': numEquipos } as CSSProperties}>
                {EQUIPOS.slice(0, numEquipos).map((eq, i) => (
                  <div
                    key={i}
                    className="nv__panel"
                    style={{ '--equipo-color': eq.color } as CSSProperties}
                    aria-label={TEXTOS.naves[i]}
                  >
                    <div className="nv__panel-cabeza">
                      <img className="nv__panel-nave" src={eq.imagen} alt="" width="42" height="31" />
                      <span className="nv__panel-nombre">{TEXTOS.naves[i]}</span>
                    </div>
                    <div className="nv__panel-btns">
                      {MARCAS.map(({ IconoMarca }, marcaIdx) => (
                        <button
                          key={marcaIdx}
                          type="button"
                          className="nv__marca-btn"
                          aria-pressed={elecciones[i] === marcaIdx}
                          aria-label={`${TEXTOS.naves[i]}: ${TEXTOS.marcas[marcaIdx]}`}
                          disabled={muestraRespuesta}
                          onClick={() => elegirRespuesta(i, marcaIdx)}
                        >
                          <IconoMarca weight="fill" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="nv__barra">
                <p
                  className="nv__mensaje"
                  role="status"
                  data-ayuda={fase === 'ayuda1' ? '1' : fase === 'ayuda2' ? '2' : undefined}
                >
                  {textoAyuda ? (
                    <>
                      <span className="nv__mensaje-etiqueta">
                        {TEXTOS.ayuda}
                        <span className="nv__mensaje-pueden">{TEXTOS.pueden}</span>
                      </span>
                      <span className="nv__ayuda-texto">{textoAyuda}</span>
                    </>
                  ) : muestraRespuesta ? (
                    <span>{pregunta.explica ?? ''}</span>
                  ) : (
                    <span>{TEXTOS.escojan}</span>
                  )}
                </p>

                <button
                  type="button"
                  className={`nv__accion${muestraRespuesta ? ' nv__accion--despegar' : ''}`}
                  disabled={!muestraRespuesta && !todosListos}
                  onClick={alClicPrincipal}
                >
                  {muestraRespuesta ? TEXTOS.despegar : TEXTOS.revisar}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </Telon>
  );
}
