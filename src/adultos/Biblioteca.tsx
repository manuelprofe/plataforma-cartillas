// Biblioteca del docente: estante en cinco partes (Qué enseñar, Con qué, Cómo, Por qué y Guardados).
// Las estrategias transversales viven en public/biblioteca/estrategias.json y el resto en el paquete
// de la cartilla elegida. Se mantienen las rutas anteriores (/historia, /actividades, /doc/*) para
// no romper enlaces ni marcadores.
import { jsonConComillas } from '../comillas';
import { useEffect, useState, type ReactNode } from 'react';
import {
  Boton,
  claveMateria,
  Encabezado,
  EtiquetaMateria,
  Panel,
  TableroWidgets,
  Vacio,
  Widget,
} from './base';
import { Cargado, useCarga, useTitulo } from './comun';
import { cargarCatalogo, elegirPensum } from '../pensum/datos';
import { Icono } from './Icono';
import { base, cargarIndice, cartillaMateriales, elegirCartillaMateriales, useCartillaMateriales } from '../materiales/datos';
import { navegar } from '../navegacion';
import { PaginaPensum } from '../pensum/PaginaPensum';
import { ElegirPensum } from '../pensum/ElegirPensum';
import { PaginaLaminas } from './BibliotecaLaminas';
import { abrirFichasConTemaId, RUTA_FICHAS } from '../armador/fichas/ruta';
import { FirmaHoja } from '../marca/FirmaHoja';
import './biblioteca.css';

const URL_ESTRATEGIAS = `${import.meta.env.BASE_URL}biblioteca/estrategias.json`;
const CLAVE_GUARDADOS = 'cuaderno.docente.biblioteca_guardados.v1';

function normalizarTexto(texto: string): string {
  return texto
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

interface GuardadoBib {
  id: string;
  tipo: 'recurso' | 'actividad' | 'documento';
  titulo: string;
  detalle: string;
  ruta: string;
}

const TIPO_GUARDADO_ETIQUETA: Record<GuardadoBib['tipo'], string> = {
  recurso: 'Recurso',
  actividad: 'Estrategia',
  documento: 'Documento',
};

const oyentesGuardados = new Set<() => void>();

function leerGuardados(): GuardadoBib[] {
  try {
    const crudo = localStorage.getItem(CLAVE_GUARDADOS);
    if (!crudo) return [];
    const parsed = JSON.parse(crudo);
    return Array.isArray(parsed) ? (parsed as GuardadoBib[]) : [];
  } catch {
    return [];
  }
}

function escribirGuardados(lista: GuardadoBib[]): void {
  try {
    localStorage.setItem(CLAVE_GUARDADOS, JSON.stringify(lista));
  } catch {
    // Sin espacio o modo privado.
  }
  for (const fn of oyentesGuardados) fn();
}

function useGuardados() {
  const [lista, setLista] = useState<GuardadoBib[]>(leerGuardados);
  useEffect(() => {
    const actualizar = () => setLista(leerGuardados());
    oyentesGuardados.add(actualizar);
    window.addEventListener('storage', actualizar);
    return () => {
      oyentesGuardados.delete(actualizar);
      window.removeEventListener('storage', actualizar);
    };
  }, []);

  const tiene = (id: string) => lista.some((g) => g.id === id);
  const alternar = (item: GuardadoBib) => {
    const actual = leerGuardados();
    const existe = actual.some((g) => g.id === item.id);
    const siguiente = existe ? actual.filter((g) => g.id !== item.id) : [item, ...actual];
    escribirGuardados(siguiente);
  };
  const quitar = (id: string) => {
    escribirGuardados(leerGuardados().filter((g) => g.id !== id));
  };

  return { guardados: lista, tiene, alternar, quitar };
}

type FiltroAula = 'corto' | 'sin_proyector' | 'imprimir' | 'guardados';

const FILTROS_AULA: { id: FiltroAula; etiqueta: string }[] = [
  { id: 'corto', etiqueta: '5 a 10 min' },
  { id: 'sin_proyector', etiqueta: 'Sin proyector' },
  { id: 'imprimir', etiqueta: 'Para imprimir' },
  { id: 'guardados', etiqueta: 'Guardados' },
];

function alternarFiltro(actual: FiltroAula[], id: FiltroAula): FiltroAula[] {
  return actual.includes(id) ? actual.filter((x) => x !== id) : [...actual, id];
}

function cumpleFiltroRecurso(r: Recurso, filtro: FiltroAula, guardado: boolean): boolean {
  if (filtro === 'guardados') return guardado;
  if (filtro === 'corto') {
    return r.videos.length > 0 || r.descargables.some((f) => /flashcard|song|chant/i.test(f));
  }
  if (filtro === 'sin_proyector') return r.descargables.length > 0;
  return r.descargables.length > 0;
}

function FiltrosAulaBarra({
  activos,
  alAlternar,
  totalGuardados,
}: {
  activos: FiltroAula[];
  alAlternar: (id: FiltroAula) => void;
  totalGuardados: number;
}) {
  return (
    <div className="bib-aula-filtros no-imprimir" role="group" aria-label="Filtros rápidos para el salón">
      {FILTROS_AULA.map((f) => {
        const activo = activos.includes(f.id);
        const etiqueta = f.id === 'guardados' && totalGuardados > 0 ? `${f.etiqueta} (${totalGuardados})` : f.etiqueta;
        return (
          <button
            key={f.id}
            type="button"
            className={`bib-chip-aula${activo ? ' bib-chip-aula--activo' : ''}`}
            aria-pressed={activo}
            onClick={() => alAlternar(f.id)}
          >
            {f.id === 'guardados' && <Icono nombre="marcador" tam={16} />}
            <span>{etiqueta}</span>
          </button>
        );
      })}
    </div>
  );
}

type Idioma = 'es' | 'en';
interface Escena {
  n: number;
  imagen?: string | null;
  es: { titulo: string; parrafos: string[] };
  en?: { titulo: string; parrafos: string[] };
  palabras: string[];
}
interface Historia {
  titulo: string;
  en_titulo: string;
  intro: string;
  escenas: Escena[];
  personajes: { nombre: string; funcion: string; imagen?: string }[];
}
interface BloqueDoc {
  t: 'titulo' | 'parrafo' | 'item';
  n?: number;
  texto: string;
}
interface Documentos {
  documentos: { id: string; titulo: string; bloques: BloqueDoc[] }[];
}
interface Recurso {
  id: string;
  tema: string;
  nivel: string | null;
  nota?: string;
  imagen?: string | null;
  descargables: string[];
  videos: string[];
  guiaVideo?: string;
  tituloVideo?: string;
  canalVideo?: string;
  juego_en_linea?: string | null;
  /** Materiales propios de la plataforma para este tema (plan, láminas, fichas…). */
  internos?: { texto: string; ruta: string; alAbrir?: () => void }[];
}
interface Recursos {
  niveles: Record<string, { titulo: string; territorio: string; importancia?: string; pensum?: string; evidencia?: string }>;
  recursos: Recurso[];
}
interface EstrategiaAula {
  id: string;
  nombre: string;
  materias?: string[];
  grados?: string;
  duracion?: string;
  sin_proyector?: boolean;
  para_imprimir?: boolean;
  proposito?: string;
  recurso?: string;
  adaptacion?: string;
  fases?: { enactiva?: string; iconica?: string; simbolica?: string };
}
interface PaqueteEstrategias {
  actualizado?: string;
  estrategias: EstrategiaAula[];
}

const cache = new Map<string, Promise<unknown>>();
function pedir<T>(archivo: string): Promise<T> {
  const url = `${base()}biblioteca/${archivo}`;
  let p = cache.get(url);
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return jsonConComillas<T>(r);
    });
    p.catch(() => cache.delete(url));
    cache.set(url, p);
  }
  return p as Promise<T>;
}

let cacheEstrategias: Promise<PaqueteEstrategias> | null = null;
function pedirEstrategias(): Promise<PaqueteEstrategias> {
  cacheEstrategias ??= fetch(URL_ESTRATEGIAS)
    .then((r) => (r.ok ? (r.json() as Promise<PaqueteEstrategias>) : { estrategias: [] }))
    .catch(() => {
      cacheEstrategias = null;
      return { estrategias: [] };
    });
  return cacheEstrategias;
}

const VOLVER = { ruta: '/docente/biblioteca', etiqueta: 'Biblioteca' };

/** Rutas /docente/biblioteca[/…]. */
export function Biblioteca({ resto }: { resto: string[] }) {
  const [parte, id] = resto;
  if (parte === 'pensum') return <PaginaPensum />;
  if (parte === 'historia') return <PaginaHistoria />;
  if (parte === 'recursos') return <PaginaRecursos destacar={id} />;
  if (parte === 'laminas') return <PaginaLaminas />;
  if (parte === 'estrategias' || parte === 'actividades') return <PaginaEstrategias destacar={id} />;
  if (parte === 'doc' && id) return <PaginaDocumento id={id} />;
  return <Inicio />;
}

function SeccionGuardados() {
  const { guardados, quitar } = useGuardados();
  return (
    <Panel
      titulo="5. Guardados"
      fin={guardados.length > 0 ? <span className="meta">{guardados.length}</span> : undefined}
    >
      {guardados.length === 0 ? (
        <p className="sec">
          Toque «Guardar» en cualquier recurso, estrategia o documento para tenerlo aquí a la mano, incluso sin internet.
        </p>
      ) : (
        <ul className="bib-guardados">
          {guardados.map((item) => (
            <li key={item.id} className="bib-guardados__item">
              <button
                type="button"
                className="bib-guardados__ir"
                onClick={() => navegar(item.ruta)}
              >
                <span className="bib-guardados__tipo">{TIPO_GUARDADO_ETIQUETA[item.tipo]}</span>
                <span className="bib-guardados__titulo">{item.titulo}</span>
                {item.detalle && <span className="meta">{item.detalle}</span>}
              </button>
              <button
                type="button"
                className="bib-guardados__quitar"
                onClick={() => quitar(item.id)}
                aria-label={`Quitar «${item.titulo}» de guardados`}
              >
                <Icono nombre="cerrar" tam={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

function periodoActualTexto(): string {
  const mes = new Date().getMonth() + 1;
  if (mes <= 3) return 'Periodo 1';
  if (mes <= 6) return 'Periodo 2';
  if (mes <= 9) return 'Periodo 3';
  return 'Periodo 4';
}

function nombreCartilla(id: string): string {
  const m = /^([a-z]+)-(\d+)$/.exec(id);
  if (!m) return id;
  const mat = { matematicas: 'Matemáticas', espanol: 'Español', ingles: 'Inglés', artistica: 'Artística' }[m[1]] ?? m[1];
  return `${mat} ${m[2] === '0' ? 'Transición' : `${m[2]}.°`}`;
}

function etiquetaGradoCartilla(cartillaId: string): string {
  const m = /-(\d+)$/.exec(cartillaId);
  if (!m) return 'Transición a 5.°';
  const n = Number(m[1]);
  return n === 0 ? 'Preescolar' : `Grado ${n}.°`;
}

/** El estante: todas las cartillas (materia y grado). Al abrir una, la Biblioteca muestra sus recursos. */
function EstanteBiblioteca() {
  const actual = useCartillaMateriales();
  const carga = useCarga(() => cargarCatalogo(), 'bib-catalogo-estante');
  const abrir = (id: string) => {
    elegirCartillaMateriales(id);
    elegirPensum(id);
  };
  const c = carga.datos?.find((x) => x.id === actual);
  return (
    <Panel titulo="Estante de cartillas" fin={c ? <span className="meta">Abierta: {c.materia} · {c.gradoNombre}</span> : undefined}>
      <p className="sec">Elija la materia y el grado: al abrir una cartilla verá abajo sus recursos, videos, láminas y fichas.</p>
      <Cargado carga={carga}>{(catalogo) => <ElegirPensum catalogo={catalogo} valor={actual} elegir={abrir} />}</Cargado>
    </Panel>
  );
}

function Inicio() {
  useTitulo('Biblioteca');
  const cartillaActual = useCartillaMateriales();
  const indiceCarga = useCarga(() => cargarIndice().catch(() => null), `bib-indice-resumen-${cartillaActual}`);
  const recursosCarga = useCarga(() => pedir<Recursos>('recursos.json').catch(() => recursosDesdeIndice()).catch(() => null), `bib-recursos-resumen-${cartillaActual}`);
  const estrategiasCarga = useCarga(pedirEstrategias, 'bib-estrategias-resumen');
  const { guardados } = useGuardados();

  const temasListos = (indiceCarga.datos?.temas ?? []).filter((t) => t.estado === 'listo');
  const primerTema = temasListos[0] ?? indiceCarga.datos?.temas[0];
  const totalRecursos = recursosCarga.datos?.recursos.length ?? 0;
  const totalEstrategias = estrategiasCarga.datos?.estrategias.length ?? 0;
  const materiaClave = claveMateria(cartillaActual);
  const gradoTxt = etiquetaGradoCartilla(cartillaActual);
  const periodoTxt = periodoActualTexto();

  const ultimoGuardado = guardados[0];
  const rutaContinuar = ultimoGuardado
    ? ultimoGuardado.ruta
    : primerTema
      ? `/docente/planear/${encodeURIComponent(primerTema.id)}`
      : '/docente/biblioteca/pensum';
  const lineaContinuar = ultimoGuardado
    ? ultimoGuardado.titulo
    : primerTema
      ? primerTema.nombre
      : 'Abra el pensum para elegir un tema';

  return (
    <div className="bib-pagina">
      <Encabezado
        titulo="Biblioteca"
        meta="Pensum, recursos, estrategias, fichas y sus materiales guardados"
        ilustracion="biblioteca"
      />
      <EstanteBiblioteca />

      {/* Tablero de widgets de distinto tamaño (6 columnas en PC, 4 en tablet, 1 en celular) */}
      <TableroWidgets label="Tablero de Biblioteca" className="bib-tablero">
        {/* Pensum del año grande (2x2) */}
        <Widget
          cols={4}
          filas={2}
          materia={materiaClave}
          suave
          ilustracion="pensum"
          icono="cartillas"
          arteGrande
          etiqueta={<EtiquetaMateria materia={materiaClave} texto={`${gradoTxt} · ${periodoTxt}`} />}
          titulo="Pensum del año"
          dato={`${temasListos.length} ${temasListos.length === 1 ? 'tema' : 'temas'} con material`}
          linea="Temas por periodo, DBA, desempeños y materiales listos para proyectar o imprimir."
          pie={
            <Boton variante="primario" icono="cartillas" ruta="/docente/biblioteca/pensum">
              Abrir pensum
            </Boton>
          }
        />

        {/* Recursos (pequeño con número) */}
        <Widget
          cols={2}
          ilustracion="recursos"
          icono="descargar"
          titulo="Recursos"
          dato={totalRecursos > 0 ? totalRecursos : '—'}
          linea="Fichas, canciones y videos por tema"
          ruta="/docente/biblioteca/recursos"
        />

        {/* Láminas y fichas listas (Canva) */}
        <Widget
          cols={2}
          ilustracion="recursos"
          icono="imprimir"
          titulo="Láminas y fichas"
          linea="Listas para imprimir, por materia"
          ruta="/docente/biblioteca/laminas"
        />

        {/* Estrategias (pequeño con número) */}
        <Widget
          cols={2}
          ilustracion="actividades"
          icono="lista"
          titulo="Estrategias"
          dato={totalEstrategias > 0 ? totalEstrategias : '—'}
          linea="Ideas para cualquier materia"
          ruta="/docente/biblioteca/estrategias"
        />

        {/* Continúa donde ibas */}
        <Widget
          cols={2}
          icono="reproducir"
          titulo="Continúa donde ibas"
          linea={lineaContinuar}
          ruta={rutaContinuar}
        />

        {/* Armar ficha */}
        <Widget
          cols={2}
          icono="imprimir"
          titulo="Armar ficha"
          linea="Cree una ficha lista para imprimir"
          ruta={RUTA_FICHAS}
        />

        {/* Guardados */}
        <Widget
          cols={2}
          icono="marcador"
          titulo="Guardados"
          dato={guardados.length}
          linea={guardados.length === 0 ? 'Guarde recursos para verlos sin red' : 'Materiales guardados en este aparato'}
          alTocar={() => document.getElementById('bib-seccion-guardados')?.scrollIntoView({ behavior: 'smooth' })}
        />

        {/* Fundamentación y referencias (conserva el acceso sin dejar vacío) */}
        <Widget
          cols={6}
          ilustracion="fundamentos"
          icono="documento"
          titulo="Fundamentación y referencias"
          linea="Enfoque pedagógico, propósitos de la cartilla y fuentes de consulta."
          ruta="/docente/biblioteca/doc/fundamentacion"
        />
      </TableroWidgets>

      <div id="bib-seccion-guardados">
        <SeccionGuardados />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- La historia (ruta directa conservada)

function PaginaHistoria() {
  useTitulo('La historia');
  const carga = useCarga(() => pedir<Historia>('historia.json'), 'bib-historia');
  const [idioma, setIdioma] = useState<Idioma>('es');
  const [telon, setTelon] = useState<number | null>(null);
  return (
    <Cargado carga={carga}>
      {(h) =>
        telon !== null ? (
          <Telon h={h} idioma={idioma} n={telon} ir={setTelon} />
        ) : (
          <div className="bib-historia">
            <Encabezado titulo={idioma === 'es' ? h.titulo : h.en_titulo} volver={VOLVER} />
            <p className="sec no-imprimir bib-intro">{h.intro}</p>
            <div className="atajos no-imprimir">
              <div className="bib-idioma" role="group" aria-label="Idioma de la historia">
                <button type="button" className="boton boton--secundario" aria-pressed={idioma === 'es'} onClick={() => setIdioma('es')}>Español</button>
                <button type="button" className="boton boton--secundario" aria-pressed={idioma === 'en'} onClick={() => setIdioma('en')}>English</button>
              </div>
              <Boton icono="proyectar" onClick={() => setTelon(0)}>Proyectar</Boton>
              <Boton icono="imprimir" onClick={() => window.print()}>Imprimir</Boton>
            </div>
            {h.escenas.map((e) => (
              <article key={e.n} className="bib-escena">
                <Arte e={e} />
                <div>
                  <p className="meta">Escena {e.n}</p>
                  <h2>{(e[idioma] ?? e.es).titulo}</h2>
                  {(e[idioma] ?? e.es).parrafos.map((p, i) => (
                    <p key={i}>{conPalabras(p, e.palabras)}</p>
                  ))}
                </div>
              </article>
            ))}
            {h.personajes.length > 0 && (
              <Panel titulo="Personajes como mediadores pedagógicos">
                <ul className="bib-personajes">
                  {h.personajes.map((p) => (
                    <li key={p.nombre}>
                      <img src={base() + (p.imagen ?? `personajes/${p.nombre.toLowerCase()}-saludar.webp`)} alt="" onError={(ev) => (ev.currentTarget.style.visibility = 'hidden')} />
                      <span><strong>{p.nombre}.</strong> {p.funcion}</span>
                    </li>
                  ))}
                </ul>
              </Panel>
            )}
            <FirmaHoja />
          </div>
        )
      }
    </Cargado>
  );
}

function Arte({ e }: { e: Escena }) {
  const src = e.imagen ? base() + e.imagen : null;
  return src ? <img className={e.imagen ? 'bib-escena__img' : 'bib-escena__img bib-escena__img--personaje'} src={src} alt="" loading="lazy" /> : <span />;
}

/** Resalta las palabras en inglés de la escena dentro del párrafo. */
function conPalabras(texto: string, palabras: string[]): ReactNode {
  const lista = palabras.filter((p) => p.length > 1).sort((a, b) => b.length - a.length);
  if (!lista.length) return texto;
  const re = new RegExp(`(${lista.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return texto.split(re).map((trozo, i) => (lista.includes(trozo) ? <mark key={i} className="bib-magica">{trozo}</mark> : trozo));
}

/** La historia en grande para el telón: una escena por pantalla, sin datos de nadie. */
function Telon({ h, idioma, n, ir }: { h: Historia; idioma: Idioma; n: number; ir: (n: number | null) => void }) {
  const e = h.escenas[n];
  useEffect(() => {
    const tecla = (ev: KeyboardEvent) => {
      if (ev.key === 'ArrowRight' && n < h.escenas.length - 1) ir(n + 1);
      else if (ev.key === 'ArrowLeft' && n > 0) ir(n - 1);
      else if (ev.key === 'Escape') ir(null);
    };
    window.addEventListener('keydown', tecla);
    document.documentElement.requestFullscreen?.().catch(() => {});
    return () => window.removeEventListener('keydown', tecla);
  }, [n, h.escenas.length, ir]);
  const salir = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    ir(null);
  };
  return (
    <div className="bib-telon">
      <div className="bib-telon__escena">
        <Arte e={e} />
        <div>
          <h2>{(e[idioma] ?? e.es).titulo}</h2>
          {(e[idioma] ?? e.es).parrafos.map((p, i) => (
            <p key={i}>{conPalabras(p, e.palabras)}</p>
          ))}
        </div>
      </div>
      <div className="bib-telon__ctl">
        <Boton icono="anterior" onClick={() => ir(n - 1)} disabled={n === 0}>Anterior</Boton>
        <span className="meta">{n + 1} de {h.escenas.length}</span>
        <Boton variante="primario" icono="siguiente" onClick={() => ir(n + 1)} disabled={n === h.escenas.length - 1}>Siguiente</Boton>
        <Boton icono="cerrar" onClick={salir}>Terminar</Boton>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- 2. Con qué: Recursos por tema

const idVideo = (url: string) => /[?&]v=([\w-]{6,})/.exec(url)?.[1] ?? /(?:youtu\.be\/|\/shorts\/|\/embed\/)([\w-]{6,})/.exec(url)?.[1];

function VideoYoutube({ url, id, alSinRed }: { url: string; id: string; alSinRed: () => void }) {
  const [abierto, setAbierto] = useState(false);
  if (abierto) {
    return (
      <div className="bib-video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title="Video de YouTube"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }
  if (!navigator.onLine) {
    return (
      <div className="bib-video">
        <p className="nota">Sin internet no hay video.</p>
        <Boton variante="primario" icono="proyectar" onClick={alSinRed}>Usar láminas</Boton>
      </div>
    );
  }
  return (
    <div className="bib-video">
      <button type="button" className="bib-video__portada" onClick={() => setAbierto(true)} aria-label="Ver el video aquí">
        <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
        <span className="bib-video__play" aria-hidden="true">▶</span>
      </button>
      <a className="bib-video__fuera" href={url} target="_blank" rel="noopener">Abrir en YouTube</a>
    </div>
  );
}

const nombreArchivo = (url: string) => decodeURIComponent(url.split('/').pop() ?? url).replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ');

/** Cartillas sin catálogo de enlaces externos: el catálogo se arma con los materiales propios de cada tema. */
async function recursosDesdeIndice(): Promise<Recursos> {
  const indice = await cargarIndice();
  const cartilla = cartillaMateriales();
  // Videos por tema (public/biblioteca/videos.json): clave "cartilla/tema" y lista de enlaces de YouTube.
  const videos: Record<string, Array<string | { url: string; guia?: string; titulo?: string; canal?: string }>> = await fetch(`${import.meta.env.BASE_URL}biblioteca/videos.json`)
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}));
  const niveles: Recursos['niveles'] = {};
  const recursos: Recurso[] = [];
  for (const t of indice.temas) {
    const clave = t.unidad ?? 'temas';
    if (!niveles[clave]) {
      const num = /^u(\d+)$/i.exec(clave)?.[1];
      niveles[clave] = { titulo: num ? `Unidad ${num}` : 'Temas', territorio: t.territorio };
    }
    const internos = [
      { texto: 'Plan de la clase', ruta: `/docente/planear/${encodeURIComponent(t.id)}` },
      ...t.materiales.map((m) => ({ texto: m.titulo.split(' · ')[0], ruta: `/docente/temas/${encodeURIComponent(t.id)}/${encodeURIComponent(m.id)}` })),
      { texto: 'Proyectar el tema', ruta: `/proyectar/${encodeURIComponent(t.id)}` },
      { texto: 'Armar fichas de este tema', ruta: RUTA_FICHAS, alAbrir: () => abrirFichasConTemaId(cartilla, t.id) },
    ];
    recursos.push({
      id: t.id,
      tema: t.nombre,
      nivel: clave,
      nota: t.titulo,
      imagen: null,
      descargables: [],
      videos: (videos[`${cartilla}/${t.id}`] ?? []).map((v) => (typeof v === 'string' ? v : v.url)),
      tituloVideo: (() => { const v = videos[`${cartilla}/${t.id}`]?.[0]; return typeof v === 'object' ? v.titulo : undefined; })(),
      canalVideo: (() => { const v = videos[`${cartilla}/${t.id}`]?.[0]; return typeof v === 'object' ? v.canal : undefined; })(),
      guiaVideo: (() => { const v = videos[`${cartilla}/${t.id}`]?.[0]; return typeof v === 'object' ? v.guia : undefined; })(),
      juego_en_linea: null,
      internos,
    });
  }
  return { niveles, recursos };
}

function PaginaRecursos({ destacar }: { destacar?: string }) {
  useTitulo('Recursos por tema');
  const cartillaActualRec = useCartillaMateriales();
  const carga = useCarga(() => pedir<Recursos>('recursos.json').catch(() => recursosDesdeIndice()), `bib-recursos-${cartillaActualRec}`);
  const [consulta, setConsulta] = useState('');
  const [filtros, setFiltros] = useState<FiltroAula[]>([]);
  const { guardados, tiene, alternar } = useGuardados();

  useEffect(() => {
    if (destacar) setTimeout(() => document.getElementById(`tema-${destacar}`)?.scrollIntoView({ block: 'start' }), 200);
  }, [destacar]);

  const q = normalizarTexto(consulta);
  const guardadosRecursos = guardados.filter((g) => g.tipo === 'recurso').length;

  return (
    <>
      <Encabezado titulo="Recursos por tema" meta="Fichas, videos y canciones de Goma, minijuegos para proyectar y cuentos" volver={VOLVER} />
      <p className="sec">
        Cartilla abierta: <strong>{nombreCartilla(cartillaActualRec)}</strong> ·{' '}
        <a href="/docente/biblioteca" onClick={(e) => { e.preventDefault(); navegar('/docente/biblioteca'); }}>Cambiar de cartilla</a>
      </p>
      <div className="bib-buscar no-imprimir">
        <Icono nombre="buscar" tam={18} />
        <input
          type="search"
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
          placeholder="Buscar tema, ficha, canción o video…"
          aria-label="Buscar recursos por tema"
        />
        {consulta && (
          <button type="button" className="bib-buscar__limpiar" onClick={() => setConsulta('')} aria-label="Borrar búsqueda">
            <Icono nombre="cerrar" tam={16} />
          </button>
        )}
      </div>
      <FiltrosAulaBarra
        activos={filtros}
        alAlternar={(id) => setFiltros((prev) => alternarFiltro(prev, id))}
        totalGuardados={guardadosRecursos}
      />
      <Cargado carga={carga}>
        {(d) => {
          const secciones = Object.entries(d.niveles)
            .map(([clave, nivel]) => {
              const temas = d.recursos.filter((r) => {
                if (r.nivel !== clave) return false;
                const gid = `recurso:${r.id}`;
                if (filtros.some((f) => !cumpleFiltroRecurso(r, f, tiene(gid)))) return false;
                if (!q) return true;
                const bloque = normalizarTexto(
                  [r.tema, r.nota ?? '', nivel.titulo, nivel.territorio, nivel.pensum ?? '', ...r.descargables.map(nombreArchivo)].join(' '),
                );
                return bloque.includes(q);
              });
              return { clave, nivel, temas };
            })
            .filter((s) => s.temas.length > 0);

          if (!secciones.length) {
            return (
              <Panel>
                <Vacio
                  titulo="No hay recursos con ese filtro"
                  texto="Pruebe con otra palabra o limpie los filtros para ver todos los recursos por tema."
                >
                  <Boton variante="primario" onClick={() => (setConsulta(''), setFiltros([]))}>
                    Ver todos los recursos
                  </Boton>
                </Vacio>
              </Panel>
            );
          }

          // Si cada unidad trae uno o dos temas, se juntan en una sola cuadrícula (con la unidad como etiqueta) para no dejar huecos.
          const aplanar = secciones.length > 2 && secciones.every((x) => x.temas.length <= 2);
          const grupos = aplanar
            ? [{ clave: 'todos', nivel: { titulo: 'Temas de la cartilla', territorio: '' } as Recursos['niveles'][string], temas: secciones.flatMap((x) => x.temas) }]
            : secciones;
          return grupos.map(({ clave, nivel, temas }) => (
            <section key={clave} className="bib-nivel">
              <h2>{nivel.titulo}</h2>
              {nivel.territorio && <p className="meta">{nivel.territorio}</p>}
              {(nivel.importancia || nivel.pensum || nivel.evidencia) && (
                <dl className="bib-pensum">
                  {nivel.importancia && (<><dt>Meta</dt><dd>{nivel.importancia}</dd></>)}
                  {nivel.pensum && (<><dt>Qué se ve</dt><dd>{nivel.pensum}</dd></>)}
                  {nivel.evidencia && (<><dt>Evidencia</dt><dd>{nivel.evidencia}</dd></>)}
                </dl>
              )}
              <div className="bib-temas">
                {temas.map((r) => {
                  const gid = `recurso:${r.id}`;
                  const guardado = tiene(gid);
                  return (
                    <article key={r.id} id={`tema-${r.id}`} className={`bib-tema${destacar === r.id ? ' bib-tema--destacado' : ''}`}>
                      {aplanar && r.nivel && d.niveles[r.nivel] && (
                        <p className="meta bib-tema__unidad">{d.niveles[r.nivel!].titulo}{d.niveles[r.nivel!].territorio ? ` · ${d.niveles[r.nivel!].territorio}` : ''}</p>
                      )}
                      <div className="bib-tema__cabeza">
                        {r.imagen && <img src={base() + r.imagen} alt="" loading="lazy" />}
                        <div>
                          <h3>{r.tema}</h3>
                          {r.nota && <p className="sec">{r.nota}</p>}
                        </div>
                      </div>
                      {r.videos.length > 0 && (
                        <ul className="bib-videos">
                          {r.videos.map((v) => {
                            const vid = idVideo(v);
                            return (
                              <li key={v}>
                                {vid ? (
                                  <VideoYoutube url={v} id={vid} alSinRed={() => navegar(`/proyectar/${encodeURIComponent(r.id)}`)} />
                                ) : (
                                  <a href={v} target="_blank" rel="noopener">Ver el video</a>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                      {r.videos.length > 0 && (r.tituloVideo || r.guiaVideo) && (
                        <div className="bib-videonota">
                          {r.tituloVideo && <strong>{r.tituloVideo.slice(0, 80)}{r.canalVideo ? ` · ${r.canalVideo}` : ''}</strong>}
                          {r.guiaVideo && <span>{r.guiaVideo}</span>}
                        </div>
                      )}
                      <ul className="bib-enlaces">
                        {(r.internos ?? []).map((i) => (
                          <li key={i.ruta + i.texto}>
                            <a
                              href={i.ruta}
                              onClick={(e) => {
                                e.preventDefault();
                                if (i.alAbrir) i.alAbrir();
                                else navegar(i.ruta);
                              }}
                            >
                              {i.texto}
                            </a>
                          </li>
                        ))}
                        {r.descargables.map((f) => (
                          <li key={f}><a href={f} target="_blank" rel="noopener">Ficha: {nombreArchivo(f)}</a></li>
                        ))}
                        {r.juego_en_linea && <li><a href={r.juego_en_linea} target="_blank" rel="noopener">Juego en línea</a></li>}
                      </ul>
                      <div className="bib-guardar-fila no-imprimir">
                        <button
                          type="button"
                          className={`bib-guardar-btn${guardado ? ' bib-guardar-btn--activo' : ''}`}
                          aria-pressed={guardado}
                          onClick={() =>
                            alternar({
                              id: gid,
                              tipo: 'recurso',
                              titulo: r.tema,
                              detalle: nivel.titulo,
                              ruta: `/docente/biblioteca/recursos/${encodeURIComponent(r.id)}`,
                            })
                          }
                        >
                          <Icono nombre="marcador" tam={18} />
                          <span>{guardado ? 'Guardado' : 'Guardar'}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ));
        }}
      </Cargado>
    </>
  );
}

// ---------------------------------------------------------------- 3. Cómo: Estrategias para el aula

function cumpleFiltroEstrategia(e: EstrategiaAula, filtro: FiltroAula, guardado: boolean): boolean {
  if (filtro === 'guardados') return guardado;
  if (filtro === 'sin_proyector') return Boolean(e.sin_proyector);
  if (filtro === 'imprimir') return Boolean(e.para_imprimir);
  if (filtro === 'corto') return /\b([5-9]|10)\b/.test(e.duracion ?? '');
  return true;
}

function PaginaEstrategias({ destacar }: { destacar?: string }) {
  useTitulo('Estrategias para el aula');
  const carga = useCarga(pedirEstrategias, 'bib-estrategias');
  const [consulta, setConsulta] = useState('');
  const [filtros, setFiltros] = useState<FiltroAula[]>([]);
  const { guardados, tiene, alternar } = useGuardados();

  useEffect(() => {
    if (destacar) setTimeout(() => document.getElementById(`est-${destacar}`)?.scrollIntoView({ block: 'start' }), 200);
  }, [destacar]);

  const q = normalizarTexto(consulta);
  const guardadosEst = guardados.filter((g) => g.tipo === 'actividad').length;

  return (
    <>
      <Encabezado
        titulo="Estrategias para el aula"
        meta="Ruta enactiva, icónica y simbólica adaptable a cualquier materia"
        volver={VOLVER}
      />
      <Cargado carga={carga}>
        {(paquete) => {
          const lista = paquete.estrategias ?? [];
          if (lista.length === 0) {
            return (
              <Panel titulo="Contenido en carga">
                <Vacio
                  titulo="Pronto encontrará aquí las estrategias para el aula"
                  texto="Estamos cargando las estrategias transversales con las tres fases (enactiva, icónica y simbólica) para usar en cualquier materia. Mientras tanto, puede consultar los recursos por tema o armar su clase desde el pensum."
                >
                  <div className="acciones">
                    <Boton variante="primario" icono="descargar" ruta="/docente/biblioteca/recursos">
                      Ver recursos por tema
                    </Boton>
                    <Boton variante="secundario" icono="planear" ruta="/docente/planear">
                      Ir a Planear
                    </Boton>
                  </div>
                </Vacio>
              </Panel>
            );
          }

          const visibles = lista.filter((e) => {
            const gid = `estrategia:${e.id}`;
            if (filtros.some((f) => !cumpleFiltroEstrategia(e, f, tiene(gid)))) return false;
            if (!q) return true;
            const texto = normalizarTexto(
              [
                e.nombre,
                ...(e.materias ?? []),
                e.grados ?? '',
                e.proposito ?? '',
                e.recurso ?? '',
                e.adaptacion ?? '',
                e.fases?.enactiva ?? '',
                e.fases?.iconica ?? '',
                e.fases?.simbolica ?? '',
              ].join(' '),
            );
            return texto.includes(q);
          });

          return (
            <>
              <div className="bib-buscar no-imprimir">
                <Icono nombre="buscar" tam={18} />
                <input
                  type="search"
                  value={consulta}
                  onChange={(e) => setConsulta(e.target.value)}
                  placeholder="Buscar estrategia, materia o fase…"
                  aria-label="Buscar estrategias para el aula"
                />
                {consulta && (
                  <button type="button" className="bib-buscar__limpiar" onClick={() => setConsulta('')} aria-label="Borrar búsqueda">
                    <Icono nombre="cerrar" tam={16} />
                  </button>
                )}
              </div>
              <FiltrosAulaBarra
                activos={filtros}
                alAlternar={(id) => setFiltros((prev) => alternarFiltro(prev, id))}
                totalGuardados={guardadosEst}
              />
              {visibles.length === 0 ? (
                <Panel>
                  <Vacio
                    titulo="No hay estrategias con ese filtro"
                    texto="Pruebe con otra palabra o limpie los filtros para ver todas las estrategias disponibles."
                  >
                    <Boton variante="primario" onClick={() => (setConsulta(''), setFiltros([]))}>
                      Ver todas las estrategias
                    </Boton>
                  </Vacio>
                </Panel>
              ) : (
                visibles.map((e) => {
                  const gid = `estrategia:${e.id}`;
                  const guardado = tiene(gid);
                  const meta = [e.materias?.join(', '), e.grados, e.duracion].filter(Boolean).join(' · ');
                  return (
                    <article
                      key={e.id}
                      id={`est-${e.id}`}
                      className={`bib-actividad${destacar === e.id ? ' bib-tema--destacado' : ''}`}
                    >
                      <div className="bib-actividad__cabeza">
                        <div>
                          {meta && <p className="meta">{meta}</p>}
                          <h2>{e.nombre}</h2>
                        </div>
                        <button
                          type="button"
                          className={`bib-guardar-btn no-imprimir${guardado ? ' bib-guardar-btn--activo' : ''}`}
                          aria-pressed={guardado}
                          onClick={() =>
                            alternar({
                              id: gid,
                              tipo: 'actividad',
                              titulo: e.nombre,
                              detalle: meta || 'Estrategias para el aula',
                              ruta: `/docente/biblioteca/estrategias/${encodeURIComponent(e.id)}`,
                            })
                          }
                        >
                          <Icono nombre="marcador" tam={18} />
                          <span>{guardado ? 'Guardado' : 'Guardar'}</span>
                        </button>
                      </div>
                      {(e.proposito || e.recurso || e.adaptacion) && (
                        <dl className="bib-ficha">
                          {e.proposito && (<><dt>Propósito</dt><dd>{e.proposito}</dd></>)}
                          {e.recurso && (<><dt>Recurso</dt><dd>{e.recurso}</dd></>)}
                          {e.adaptacion && (<><dt>Adaptación</dt><dd>{e.adaptacion}</dd></>)}
                        </dl>
                      )}
                      {e.fases && (
                        <div className="bib-fases">
                          {(['enactiva', 'iconica', 'simbolica'] as const).map((f) =>
                            e.fases?.[f] ? (
                              <section key={f}>
                                <h3>Fase {f === 'iconica' ? 'icónica' : f === 'simbolica' ? 'simbólica' : 'enactiva'}</h3>
                                <p>{e.fases[f]}</p>
                              </section>
                            ) : null,
                          )}
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </>
          );
        }}
      </Cargado>
    </>
  );
}

// ---------------------------------------------------------------- 4. Por qué: Documentos

function PaginaDocumento({ id }: { id: string }) {
  const carga = useCarga(() => pedir<Documentos>('documentos.json'), 'bib-documentos');
  return (
    <Cargado carga={carga}>
      {(d) => {
        const doc = d.documentos.find((x) => x.id === id);
        if (!doc)
          return (
            <Panel>
              <Vacio
                titulo="No se encontró este documento"
                texto="Puede que el enlace haya cambiado, así que vuelva a la biblioteca para elegir otro documento."
              >
                <Boton variante="primario" ruta="/docente/biblioteca">
                  Volver a la biblioteca
                </Boton>
              </Vacio>
            </Panel>
          );
        // Fundamentación incluye las Referencias al final en una sola lectura.
        const referencias = id === 'fundamentacion' ? d.documentos.find((x) => x.id === 'referencias') : undefined;
        const titulo = referencias ? 'Fundamentación y referencias' : doc.titulo;
        const bloques: BloqueDoc[] = referencias
          ? [...doc.bloques, { t: 'titulo', n: 2, texto: referencias.titulo }, ...referencias.bloques]
          : doc.bloques;
        return <Documento id={doc.id} titulo={titulo} bloques={bloques} />;
      }}
    </Cargado>
  );
}

function Documento({ id, titulo, bloques }: { id: string; titulo: string; bloques: BloqueDoc[] }) {
  useTitulo(titulo);
  const { tiene, alternar } = useGuardados();
  const gid = `doc:${id}`;
  const guardado = tiene(gid);
  // Los ítems seguidos van en una sola lista.
  const grupos: (BloqueDoc | BloqueDoc[])[] = [];
  for (const b of bloques) {
    const ultimo = grupos[grupos.length - 1];
    if (b.t === 'item') Array.isArray(ultimo) ? ultimo.push(b) : grupos.push([b]);
    else grupos.push(b);
  }
  return (
    <div className="bib-doc">
      <Encabezado titulo={titulo} volver={VOLVER} />
      <div className="atajos no-imprimir">
        <button
          type="button"
          className={`bib-guardar-btn${guardado ? ' bib-guardar-btn--activo' : ''}`}
          aria-pressed={guardado}
          onClick={() =>
            alternar({
              id: gid,
              tipo: 'documento',
              titulo,
              detalle: 'Por qué',
              ruta: `/docente/biblioteca/doc/${encodeURIComponent(id)}`,
            })
          }
        >
          <Icono nombre="marcador" tam={18} />
          <span>{guardado ? 'Guardado' : 'Guardar'}</span>
        </button>
        <Boton icono="imprimir" onClick={() => window.print()}>Imprimir</Boton>
      </div>
      {grupos.map((g, i) =>
        Array.isArray(g) ? (
          <ul key={i}>{g.map((b, j) => <li key={j}>{b.texto}</li>)}</ul>
        ) : g.t === 'titulo' ? (
          (g.n ?? 2) <= 2 ? <h2 key={i}>{g.texto}</h2> : <h3 key={i}>{g.texto}</h3>
        ) : (
          <p key={i}>{g.texto}</p>
        ),
      )}
      <FirmaHoja />
    </div>
  );
}
