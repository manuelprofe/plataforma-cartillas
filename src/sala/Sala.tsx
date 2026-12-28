// Sala de juegos del docente (/docente/juegos): juegos de práctica 2D de las cartillas
// (public/cartillas/juegos.json) para proyectar en clase, dejar de tarea o probar, más los juegos
// armados por el docente, y los juegos 3D del Mundo de Goma para dejar de tarea (/mundo/).
import { rutaDibujo } from '../dibujoColor';
import { lazy, Suspense, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  Boton,
  claveMateria as claveMateriaToken,
  Encabezado,
  EtiquetaMateria,
  HojaLateral,
  MATERIAS_INFO,
  Panel,
  Vacio,
  type ClaveMateria,
} from '../adultos/base';
import { Cargado, Confirmar, textoAccion, useCarga, useTitulo } from '../adultos/comun';
import { alCerrarSesion } from '../adultos/cuenta';
import { Icono } from '../adultos/Icono';
import { PestanasJuegos } from '../adultos/JuegosAula';
import { esIdCartilla, rutaCartilla } from '../cartillas';
import { navegar } from '../navegacion';
import { alCambiarJuegosPropios, borrarJuegoPropio, leerJuegosPropios, ponerJuegosPropios, type JuegoPropio } from './propios';
import { esMia, quitarCreacion, type FuenteCreaciones } from '../adultos/nubeCreaciones';
import { cartillaDeGrupo, cargarGrupos, hoyCo, type GrupoDoc } from '../adultos/docente';
import { abierta, cargarTareas } from '../adultos/tareas';
import { cargarPlan, proximaClase } from '../adultos/planGrupo';
import { indiceDe } from '../materiales/datos';
import { marcarProyectando } from '../proyectando';
import { URL_MUNDO_3D } from './catalogo3d';
import './sala.css';
import '../armador/armador.css';

export const RUTA_SALA = '/docente/juegos';
export const RUTA_ARMAR_JUEGO = '/docente/juegos/armar';

// El Mundo 3D de Goma vive dentro del mismo sitio, en /mundo/ (ver catalogo3d.ts y herramientas/incluir_mundo.mjs).
export { URL_MUNDO_3D };

// El catálogo y las tarjetas de los juegos 3D se cargan aparte, solo cuando el docente abre la Sala.
const TareasCasa3D = lazy(() => import('./TareasCasa3D').then((m) => ({ default: m.TareasCasa3D })));

export interface JuegoIndice {
  id: string;
  titulo: string;
  plantilla: string;
  icono: string;
  tema?: string;
  lugar: string;
  periodo: number;
  repaso?: boolean;
}

export interface CartillaJuegos {
  id: string;
  materia: string;
  grado: number;
  gradoNombre: string;
  guia: string;
  titulo: string;
  portada?: string;
  juegos: JuegoIndice[];
}

/** Cómo se llama cada plantilla para el docente y qué hace el niño. */
export const TIPOS: Record<string, { nombre: string; hace: string }> = {
  'escucha-toca': { nombre: 'Escucha y toca', hace: 'Oye una palabra y toca su imagen.' },
  'escucha-atrapa': { nombre: 'Escucha y escoge', hace: 'Oye una palabra y escoge su dibujo.' },
  memoria: { nombre: 'Unir parejas', hace: 'Une cada palabra con su dibujo.' },
  'di-brilla': { nombre: 'Dilo en voz alta', hace: 'Mira el dibujo, dice la palabra en voz alta y después la reconoce.' },
  'contar-toca': { nombre: 'Contar y tocar', hace: 'Cuenta los dibujos y toca el grupo que se pide.' },
  ordenar: { nombre: 'Ordenar', hace: 'Pone en orden números, secuencias o lo que pasó en un cuento.' },
  operacion: { nombre: 'Sumas y restas', hace: 'Ve la cuenta con objetos y elige el resultado.' },
  silabas: { nombre: 'Arma la palabra', hace: 'Toca las sílabas en orden para armar la palabra.' },
  plataformas: { nombre: 'Mira y escoge', hace: 'Escucha la pregunta, mira los dibujos y escoge la respuesta.' },
  saltar: { nombre: 'Sumar y restar', hace: 'Escucha una historia corta, cuenta los dibujos y escoge el resultado.' },
  cuento: { nombre: 'Cuento y preguntas', hace: 'Escucha o lee un cuento y muestra que lo entendió.' },
};
export const nombreTipo = (p: string) => TIPOS[p]?.nombre ?? p;

let indice: Promise<CartillaJuegos[]> | null = null;
export function cargarSala(): Promise<CartillaJuegos[]> {
  indice ??= fetch(`${import.meta.env.BASE_URL}cartillas/juegos.json`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((d: { cartillas: CartillaJuegos[] }) => d.cartillas)
    .catch((e) => {
      indice = null;
      throw e;
    });
  return indice;
}

export const rutaJugar = (cartilla: string, juego: string) => `/jugar/${encodeURIComponent(cartilla)}/${encodeURIComponent(juego)}`;

/** Los juegos armados como creaciones del docente: se guardan aquí y suben a su cuenta. */
export const fuenteJuegos: FuenteCreaciones<JuegoPropio> = { tipo: 'juego', leer: leerJuegosPropios, poner: ponerJuegosPropios };

export function useJuegosPropios(): JuegoPropio[] {
  const crudo = useSyncExternalStore(alCambiarJuegosPropios, () => JSON.stringify(leerJuegosPropios()));
  // En un aparato compartido, cada docente ve solo los suyos.
  return useMemo(() => (JSON.parse(crudo) as JuegoPropio[]).filter((j) => esMia(j)), [crudo]);
}

const CUATRO_MATERIAS: { clave: ClaveMateria; nombre: string }[] = [
  { clave: 'matematicas', nombre: 'Matemáticas' },
  { clave: 'espanol', nombre: 'Español' },
  { clave: 'ingles', nombre: 'Inglés' },
  { clave: 'artistica', nombre: 'Artística' },
];

function periodoActualCo(): number {
  const [, mesStr, diaStr] = hoyCo().split('-');
  const mmdd = Number(mesStr) * 100 + Number(diaStr);
  if (mmdd <= 415) return 1;
  if (mmdd <= 620) return 2;
  if (mmdd <= 915) return 3;
  return 4;
}

/** Grado de un grupo como número de cartilla (Preescolar = 0). */
const gradoNumero = (g: GrupoDoc) => (g.grado === 'Preescolar' ? 0 : parseInt(g.grado, 10));

interface ContextoDocenteSala {
  cargado: boolean;
  grupos: GrupoDoc[];
  enTareas: Set<string>;
  misionesActuales: Set<string>;
  cartillasGrupo: Set<string>;
  gradosGrupo: Set<number>;
  temasActuales: string[];
  tieneGrupos: boolean;
}

const CONTEXTO_VACIO: ContextoDocenteSala = {
  cargado: false,
  grupos: [],
  enTareas: new Set(),
  misionesActuales: new Set(),
  cartillasGrupo: new Set(),
  gradosGrupo: new Set(),
  temasActuales: [],
  tieneGrupos: false,
};

function useContextoDocenteSala(): ContextoDocenteSala {
  const [ctx, setCtx] = useState<ContextoDocenteSala>(CONTEXTO_VACIO);

  useEffect(() => {
    let vivo = true;
    const hoy = hoyCo();
    cargarGrupos()
      .then(async (grupos) => {
        if (!vivo) return;
        const enTareas = new Set<string>();
        const misionesActuales = new Set<string>();
        const cartillasGrupo = new Set<string>();
        const gradosGrupo = new Set<number>();
        const temasActuales: string[] = [];

        await Promise.all(
          grupos.map(async (g) => {
            const cId = cartillaDeGrupo(g);
            cartillasGrupo.add(cId);
            const gradoN = gradoNumero(g);
            if (!Number.isNaN(gradoN)) gradosGrupo.add(gradoN);

            const [tareasRes, planRes, indiceRes] = await Promise.all([
              cargarTareas(g.id, []).catch(() => null),
              cargarPlan(g.id, cId).catch(() => null),
              indiceDe(cId).catch(() => null),
            ]);

            if (tareasRes) {
              for (const t of tareasRes) {
                if (abierta(t, hoy)) enTareas.add(t.juego3d ? `3d/${t.juego3d.juegoId}` : t.repaso ? `repaso:${t.repaso.cartilla}/${t.repaso.tema}` : `${t.cartilla_id}/${t.mision_id}`);
              }
            }

            if (planRes && indiceRes) {
              const prox = proximaClase(planRes);
              if (prox) {
                const entrada = indiceRes.temas.find((x) => x.id === prox.tema);
                if (entrada) {
                  if (!temasActuales.includes(entrada.nombre)) temasActuales.push(entrada.nombre);
                  for (const m of entrada.misiones ?? []) {
                    misionesActuales.add(`${cId}/${m.id}`);
                  }
                }
              }
            }
          }),
        );

        if (vivo) {
          setCtx({
            cargado: true,
            grupos,
            enTareas,
            misionesActuales,
            cartillasGrupo,
            gradosGrupo,
            temasActuales,
            tieneGrupos: grupos.length > 0,
          });
        }
      })
      .catch(() => {
        if (vivo) setCtx({ ...CONTEXTO_VACIO, cargado: true });
      });

    return () => {
      vivo = false;
    };
  }, []);

  return ctx;
}

function proyectarJuego(cartilla: string, id: string) {
  marcarProyectando();
  navegar(rutaJugar(cartilla, id));
}

/** Un tema de la ruta (public/cartillas/ruta.json): su repaso y los juegos cortos que lo practican. */
interface TemaRuta {
  id: string;
  nombre: string;
  periodo: number;
  icono?: string;
  juegos?: string[];
}

let rutas: Promise<Record<string, TemaRuta[]>> | null = null;
function cargarRuta(): Promise<Record<string, TemaRuta[]>> {
  rutas ??= fetch(`${import.meta.env.BASE_URL}cartillas/ruta.json`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .catch((e) => {
      rutas = null;
      throw e;
    });
  return rutas;
}

/** Lo que el docente toca en la ruta: el repaso de un tema o un juego corto. */
interface Actividad {
  cartilla: string;
  id: string;
  titulo: string;
  icono?: string;
  hace: string;
  repaso?: boolean;
}

const deRepaso = (cartilla: string, t: TemaRuta): Actividad => ({ cartilla, id: t.id, titulo: t.nombre, icono: t.icono, hace: 'Preguntas para repasar el tema: escoger, completar, ordenar y unir.', repaso: true });
const deJuego = (cartilla: string, j: JuegoIndice): Actividad => ({ cartilla, id: j.id, titulo: j.titulo, icono: j.icono, hace: TIPOS[j.plantilla]?.hace ?? '' });

/** Como la nombra una tarea: «cartilla/juego» o «repaso:cartilla/tema». */
const claveTarea = (a: Actividad) => `${a.repaso ? 'repaso:' : ''}${a.cartilla}/${a.id}`;

interface PedidoTarea {
  actividad: Actividad;
  grupos?: GrupoDoc[];
  aviso?: string;
}

const LLAVE_RUTA = 'cuaderno.sala-ruta';
const nombreGrado = (g: string) => (g === '0' ? 'Transición' : `${g}.°`);
const materiaDeCartilla = (id: string) => CUATRO_MATERIAS.find((m) => id.startsWith(`${m.clave}-`))?.nombre;

/** Guarda la cartilla activa para que la Sala abra en el mismo grado y materia elegidos en Preparar. */
export function fijarCartillaSala(id: string) {
  if (!esIdCartilla(id)) return;
  try {
    localStorage.setItem(LLAVE_RUTA, id);
  } catch {
    // Sin almacenamiento.
  }
}

alCerrarSesion(() => {
  try {
    localStorage.removeItem(LLAVE_RUTA);
  } catch {
    // Nada que borrar.
  }
});

/** La cartilla que pide el enlace (?materia=Inglés&grado=3); si no, la última que se vio en este aparato. */
function cartillaInicial(): string | null {
  const q = new URLSearchParams(location.search);
  const materia = CUATRO_MATERIAS.find((m) => claveMateriaToken(m.nombre) === claveMateriaToken(q.get('materia') ?? ''))?.clave;
  if (materia || q.get('grado')) return `${materia ?? 'matematicas'}-${q.get('grado') ?? '0'}`;
  try {
    const v = localStorage.getItem(LLAVE_RUTA);
    if (esIdCartilla(v)) return v;
  } catch {
    // Sin almacenamiento.
  }
  return null;
}

export function Sala() {
  useTitulo('Sala de juegos');
  const carga = useCarga(async () => {
    const [juegos, ruta] = await Promise.all([cargarSala(), cargarRuta()]);
    return { juegos, ruta };
  }, 'sala');
  const propios = useJuegosPropios();
  const ctx = useContextoDocenteSala();
  const [elegida, setElegida] = useState<string | null>(cartillaInicial);
  const [pedido, setPedido] = useState<PedidoTarea | null>(null);
  const [abiertaAct, setAbiertaAct] = useState<Actividad | null>(null);

  const cartilla = elegida ?? [...ctx.cartillasGrupo][0] ?? 'matematicas-0';
  const [materia, grado] = cartilla.split('-');

  // El pensum manda aquí con el juego ya escogido: ?abrir=repaso:tema, juego:id o 3d:id.
  const [abrir] = useState(() => new URLSearchParams(location.search).get('abrir') ?? '');
  const yaAbrio = useRef(false);
  useEffect(() => {
    const [, clase, id] = /^(repaso|juego):(.+)$/.exec(abrir) ?? [];
    if (!clase || !carga.datos || !elegida || yaAbrio.current) return;
    yaAbrio.current = true;
    const t = clase === 'repaso' ? carga.datos.ruta[elegida]?.find((x) => x.id === id) : undefined;
    const j = clase === 'juego' ? carga.datos.juegos.find((c) => c.id === elegida)?.juegos.find((x) => x.id === id) : undefined;
    if (t) setAbiertaAct(deRepaso(elegida, t));
    else if (j) setAbiertaAct(deJuego(elegida, j));
  }, [abrir, carga.datos, elegida]);

  const ver = (id: string) => {
    setElegida(id);
    try {
      localStorage.setItem(LLAVE_RUTA, id);
    } catch {
      // Dura lo que dure la pantalla.
    }
  };

  const irATarea = (g: GrupoDoc, a: Actividad) => {
    setPedido(null);
    setAbiertaAct(null);
    navegar(`/docente/grupos/${encodeURIComponent(g.id)}/tareas?tarea=${encodeURIComponent(claveTarea(a))}`);
  };

  const dejarDeTarea = async (a: Actividad) => {
    try {
      const todos = ctx.grupos.length > 0 ? ctx.grupos : await cargarGrupos();
      const delGrado = todos.filter((g) => String(gradoNumero(g)) === a.cartilla.split('-')[1]);
      if (delGrado.length === 1) return irATarea(delGrado[0], a);
      if (delGrado.length) return setPedido({ actividad: a, grupos: delGrado });
      setPedido({
        actividad: a,
        aviso: todos.length ? `Ninguno de sus grupos es de ${nombreGrado(a.cartilla.split('-')[1])}` : 'Primero cree un grupo en Grupo para poder dejar tareas.',
      });
    } catch (e) {
      setPedido({ actividad: a, aviso: textoAccion(e) });
    }
  };

  const proyectar = (a: Actividad) => {
    marcarProyectando();
    navegar(a.repaso ? `/proyectar/${encodeURIComponent(a.id)}/repaso?cartilla=${a.cartilla}` : rutaJugar(a.cartilla, a.id));
  };

  const urlMundo3d = URL_MUNDO_3D.trim();

  return (
    <div className="sala-pagina">
      <div className="sala-cabeza">
        <Encabezado titulo="Sala de juegos" meta="Toque un tema para practicar de forma individual o dejarlo de tarea." ilustracion="juegos" />
        <div className="sala-cabeza__acciones">
          <Boton variante="primario" icono="crear" ruta={RUTA_ARMAR_JUEGO}>
            Armar un juego
          </Boton>
        </div>
      </div>

      <PestanasJuegos activa="nino" />

      <JuegoListo propios={propios} />

      <section className="ruta-filtros" aria-label="Elegir materia y grado">
        <div className="ruta-filtros__fila" role="group" aria-label="Materia">
          {CUATRO_MATERIAS.map((m) => (
            <button key={m.clave} type="button" className="sala-chip-sm" data-materia={claveMateriaToken(m.nombre)} aria-pressed={materia === m.clave} onClick={() => ver(`${m.clave}-${grado}`)}>
              {m.nombre}
            </button>
          ))}
        </div>
        <div className="ruta-filtros__fila" role="group" aria-label="Grado">
          {['0', '1', '2', '3', '4', '5'].map((g) => (
            <button key={g} type="button" className="sala-chip-sm" aria-pressed={grado === g} onClick={() => ver(`${materia}-${g}`)}>
              {nombreGrado(g)}
            </button>
          ))}
        </div>
      </section>

      <Cargado carga={carga}>
        {({ juegos, ruta }) => (
          <Ruta cartilla={cartilla} temas={ruta[cartilla] ?? []} juegos={juegos.find((c) => c.id === cartilla)?.juegos ?? []} ctx={ctx} alTocar={setAbiertaAct} />
        )}
      </Cargado>

      {propios.length > 0 && (
        <Panel
          titulo="Mis juegos armados"
          fin={
            <Boton variante="texto" icono="crear" ruta={RUTA_ARMAR_JUEGO}>
              Armar otro
            </Boton>
          }
        >
          <MisJuegos propios={propios} carga={carga.datos?.juegos} />
        </Panel>
      )}

      {/* Juegos 3D para dejar de tarea: catálogo publicado por el propio Mundo 3D (/mundo/juegos3d.json) */}
      <section className="sala-bloque" id="tareas-casa" aria-label="Juegos 3D para dejar de tarea">
        <div className="sala-bloque__cabeza">
          <h2 className="h3">Juegos 3D para casa</h2>
          {urlMundo3d && (
            /* El docente elige grado, aunque en este aparato haya entrado un niño. */
            <a href={`${urlMundo3d}?libre=1`} target="_blank" rel="noopener noreferrer" className="boton boton--secundario">
              Abrir el mapa
            </a>
          )}
        </div>
        <Suspense fallback={<p className="meta" role="status">Cargando los juegos 3D…</p>}>
          <TareasCasa3D grupos={ctx.grupos} gruposListos={ctx.cargado} periodoHoy={periodoActualCo()} abrir={abrir.startsWith('3d:') ? abrir.slice(3) : ''} />
        </Suspense>
      </section>

      {abiertaAct && (
        <HojaLateral titulo={abiertaAct.titulo} subtitulo={`${materiaDeCartilla(abiertaAct.cartilla)} · ${nombreGrado(abiertaAct.cartilla.split('-')[1])}`} alCerrar={() => setAbiertaAct(null)}>
          <div className="sala-detalle">
            <ImagenJuego cartillaId={abiertaAct.cartilla} materia={materiaDeCartilla(abiertaAct.cartilla)} icono={abiertaAct.icono} grande />
            <p className="sala-detalle__hace">{abiertaAct.hace}</p>
            <div className="sala-detalle__acciones">
              <Boton variante="primario" icono="proyectar" ancho onClick={() => proyectar(abiertaAct)}>
                Jugar con el salón
              </Boton>
              <Boton variante="secundario" icono="mochila" ancho onClick={() => void dejarDeTarea(abiertaAct)}>
                Dejar de tarea
              </Boton>
            </div>
          </div>
        </HojaLateral>
      )}

      {pedido && <DialogoTareaJuego pedido={pedido} onElegirGrupo={(g) => irATarea(g, pedido.actividad)} onCerrar={() => setPedido(null)} />}
    </div>
  );
}

/** El camino del año: cada tema es un botón grande con su dibujo, y debajo van los juegos que lo practican. */
function Ruta({ cartilla, temas, juegos, ctx, alTocar }: { cartilla: string; temas: TemaRuta[]; juegos: JuegoIndice[]; ctx: ContextoDocenteSala; alTocar: (a: Actividad) => void }) {
  const materia = materiaDeCartilla(cartilla);
  const deTema = new Set(temas.flatMap((t) => t.juegos ?? []));
  const enTarea = (a: Actividad) => ctx.enTareas.has(claveTarea(a));
  const periodos = [1, 2, 3, 4]
    .map((p) => ({ p, temas: temas.filter((t) => t.periodo === p), sueltos: juegos.filter((j) => j.periodo === p && !deTema.has(j.id)) }))
    .filter((x) => x.temas.length || x.sueltos.length);
  if (!periodos.length) return <Vacio titulo="Aún no hay juegos de este grado" texto="Pruebe con otra materia u otro grado." />;

  const boton = (a: Actividad, grande: boolean, ahora = false) => (
    <button key={a.id} type="button" className={grande ? 'ruta__tema' : 'ruta__juego'} data-actividad={claveTarea(a)} onClick={() => alTocar(a)}>
      <span className="ruta__dibujo">{a.icono && <img src={rutaDibujo(rutaCartilla(cartilla), a.icono)} alt="" width="96" height="96" loading="lazy" decoding="async" />}</span>
      <span className="ruta__nombre">
        {a.titulo}
        {ahora && <span className="ruta__marca">Esta semana</span>}
        {enTarea(a) && <span className="ruta__marca ruta__marca--tarea">En tareas</span>}
      </span>
    </button>
  );

  return (
    <div className="ruta" data-materia={claveMateriaToken(materia)}>
      {periodos.map(({ p, temas: suyos, sueltos }) => (
        <section key={p} className="ruta__periodo" aria-label={`Periodo ${p}`}>
          <h2 className="ruta__cinta">Periodo {p}</h2>
          <ul className="ruta__lista">
            {suyos.map((t) => (
              <li key={t.id} className="ruta__parada">
                {boton(deRepaso(cartilla, t), true, ctx.cartillasGrupo.has(cartilla) && ctx.temasActuales.includes(t.nombre))}
                {t.juegos && <div className="ruta__juegos">{juegos.filter((j) => t.juegos!.includes(j.id)).map((j) => boton(deJuego(cartilla, j), false))}</div>}
              </li>
            ))}
            {sueltos.length > 0 && (
              <li className="ruta__parada ruta__parada--sueltos">
                <h3 className="ruta__mas">Más juegos del periodo</h3>
                <div className="ruta__juegos">{sueltos.map((j) => boton(deJuego(cartilla, j), false))}</div>
              </li>
            )}
          </ul>
        </section>
      ))}
    </div>
  );
}

function ImagenJuego({
  cartillaId,
  materia,
  icono,
  grande,
}: {
  cartillaId: string;
  materia?: string;
  icono?: string;
  grande?: boolean;
}) {
  const imgPropia = icono ? rutaDibujo(rutaCartilla(cartillaId), icono) : null;
  const [falloPropia, setFalloPropia] = useState(false);
  const mat = claveMateriaToken(materia);
  const iconoMat = mat ? MATERIAS_INFO[mat].icono : 'juegos';

  return (
    <span
      className={grande ? 'sala-tarjeta__portada sala-tarjeta__portada--grande' : 'sala-tarjeta__portada'}
      data-materia={mat}
      aria-hidden="true"
    >
      {imgPropia && !falloPropia ? (
        <img
          src={imgPropia}
          alt=""
          width={grande ? 120 : 96}
          height={grande ? 120 : 96}
          loading="lazy"
          decoding="async"
          onError={() => setFalloPropia(true)}
        />
      ) : (
        <Icono nombre={iconoMat} tam={grande ? 56 : 48} />
      )}
    </span>
  );
}

function DialogoTareaJuego({
  pedido,
  onElegirGrupo,
  onCerrar,
}: {
  pedido: PedidoTarea;
  onElegirGrupo: (g: GrupoDoc) => void;
  onCerrar: () => void;
}) {
  const primero = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    primero.current?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [onCerrar]);

  return (
    <div className="hoja-fondo" onClick={(e) => e.target === e.currentTarget && onCerrar()}>
      <div className="hoja sala-hoja" role="dialog" aria-modal="true" aria-labelledby="sala-tarea-titulo">
        <div className="sala-hoja__cabeza">
          <ImagenJuego cartillaId={pedido.actividad.cartilla} materia={materiaDeCartilla(pedido.actividad.cartilla)} icono={pedido.actividad.icono} />
          <div className="sala-hoja__meta">
            <h2 id="sala-tarea-titulo" className="h3">
              Dejar de tarea: {pedido.actividad.titulo}
            </h2>
            <p className="meta">
              {materiaDeCartilla(pedido.actividad.cartilla)} · {nombreGrado(pedido.actividad.cartilla.split('-')[1])}
            </p>
          </div>
        </div>

        {pedido.grupos && pedido.grupos.length > 0 ? (
          <div className="sala-hoja__grupos">
            <p className="sec">Elija el grupo:</p>
            <div className="acciones">
              {pedido.grupos.map((g, idx) => (
                <button
                  key={g.id}
                  ref={idx === 0 ? primero : undefined}
                  type="button"
                  className="boton boton--primario"
                  onClick={() => onElegirGrupo(g)}
                >
                  Grupo {g.nombre}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <p className="mensaje mensaje--error" role="alert">
            {pedido.aviso}
          </p>
        )}

        <button ref={pedido.grupos?.length ? undefined : primero} type="button" className="boton boton--texto boton--ancho" onClick={onCerrar}>
          Cerrar
        </button>
      </div>
    </div>
  );
}

function MisJuegos({ propios, carga }: { propios: JuegoPropio[]; carga?: CartillaJuegos[] }) {
  return (
    <ul className="sala-rejilla-3">
      {propios.map((j) => {
        const c = carga?.find((x) => x.id === j.cartilla);
        const mat = claveMateriaToken(c?.materia);
        return (
          <li key={j.id}>
            <article className="sala-tarjeta" data-materia={mat}>
              <div className="sala-tarjeta__zona-toque sala-tarjeta__zona-toque--estatica">
                <ImagenJuego cartillaId={j.cartilla} materia={c?.materia} icono={j.icono} />
                <div className="sala-tarjeta__info">
                  <div className="sala-tarjeta__etiquetas">
                    {c && <EtiquetaMateria materia={mat} texto={c.materia} />}
                    {c && <span className="sala-badge sala-badge--grado">{c.gradoNombre}</span>}
                    <span className="sala-badge sala-badge--propio">{j.palabras.length} palabras</span>
                  </div>
                  <h4 className="sala-tarjeta__titulo">{j.titulo}</h4>
                  <p className="sala-tarjeta__tipo">{nombreTipo(j.plantilla)}</p>
                </div>
              </div>

              <div className="sala-tarjeta__acciones">
                <button
                  type="button"
                  className="boton boton--primario sala-tarjeta__btn-principal"
                  onClick={() => proyectarJuego(j.cartilla, j.id)}
                >
                  <Icono nombre="proyectar" tam={20} />
                  Proyectar
                </button>
                <div className="sala-tarjeta__acciones-sec">
                  <Boton variante="secundario" icono="reproducir" ruta={rutaJugar(j.cartilla, j.id)}>
                    Probar
                  </Boton>
                  <Boton variante="secundario" icono="planear" ruta={`${RUTA_ARMAR_JUEGO}/${j.id}`}>
                    Cambiar
                  </Boton>
                </div>
                <div className="sala-tarjeta__borrar">
                  <Confirmar
                    etiqueta="Borrar"
                    pregunta={`¿Borrar «${j.titulo}»? Se quita de su cuenta y de este aparato.`}
                    si="Sí, borrar"
                    alConfirmar={() => {
                      borrarJuegoPropio(j.id);
                      void quitarCreacion('juego', j);
                    }}
                  />
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

/** Al volver del armador: el juego recién guardado, con el botón para jugarlo ya. */
function JuegoListo({ propios }: { propios: JuegoPropio[] }) {
  const id = new URLSearchParams(location.search).get('listo');
  const j = id ? propios.find((x) => x.id === id) : undefined;
  if (!j) return null;
  return (
    <div className="sala-listo" role="status">
      <p>
        <strong>«{j.titulo}» quedó en Mis juegos.</strong> Ábralo para probarlo o proyectarlo.
      </p>
      <Boton variante="primario" icono="proyectar" ruta={rutaJugar(j.cartilla, j.id)}>
        Jugar ahora
      </Boton>
    </div>
  );
}
