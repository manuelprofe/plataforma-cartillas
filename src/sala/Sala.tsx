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
  TableroWidgets,
  Vacio,
  Widget,
  type ClaveMateria,
} from '../adultos/base';
import { Cargado, Confirmar, textoAccion, useCarga, useTitulo } from '../adultos/comun';
import { Icono } from '../adultos/Icono';
import { rutaCartilla } from '../cartillas';
import { navegar } from '../navegacion';
import { AvisoUtil } from '../adultos/AvisoUtil';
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
  'escucha-atrapa': { nombre: 'Atrapa lo que oyes', hace: 'Las imágenes cruzan la pantalla; atrapa la que se nombra.' },
  memoria: { nombre: 'Memoria', hace: 'Encuentra las parejas de imagen y palabra.' },
  'di-brilla': { nombre: 'Di y brilla', hace: 'Dice la palabra en voz alta; se premia el intento.' },
  'contar-toca': { nombre: 'Contar y tocar', hace: 'Toca la cantidad que se pide, contando en voz alta.' },
  ordenar: { nombre: 'Ordenar', hace: 'Pone en orden números, secuencias o lo que pasó en un cuento.' },
  operacion: { nombre: 'Sumas y restas', hace: 'Ve la cuenta con objetos y elige el resultado.' },
  silabas: { nombre: 'Arma la palabra', hace: 'Toca las sílabas en orden para armar la palabra.' },
  plataformas: { nombre: 'Plataformas', hace: 'Salta, mueve cajas y abre puertas razonando.' },
  saltar: { nombre: 'Saltar a la respuesta', hace: 'Resuelve sumas y restas y lleva la pelota saltando hasta la piedra con la respuesta.' },
  cuento: { nombre: 'Cuento vivo', hace: 'Escucha o lee un cuento y muestra que lo entendió.' },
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

const FILTRO = 'cuaderno.sala-filtro';
type Filtro = { materia: string; grado: string; tema: string };

function tieneQueryFiltro(): boolean {
  const q = new URLSearchParams(location.search);
  return Boolean(q.get('materia') || q.get('grado'));
}

function filtroInicial(): Filtro {
  const q = new URLSearchParams(location.search);
  if (q.get('materia') || q.get('grado')) {
    return { materia: q.get('materia') ?? '', grado: q.get('grado') ?? '', tema: '' };
  }
  return { materia: '', grado: '', tema: '' };
}

function normalizarTexto(texto: string): string {
  return texto
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function capitalizar(texto: string): string {
  const limpio = texto.trim();
  if (!limpio) return limpio;
  return limpio.charAt(0).toLocaleUpperCase('es') + limpio.slice(1);
}

const CUATRO_MATERIAS: { clave: ClaveMateria; nombre: string }[] = [
  { clave: 'matematicas', nombre: 'Matemáticas' },
  { clave: 'espanol', nombre: 'Español' },
  { clave: 'ingles', nombre: 'Inglés' },
  { clave: 'artistica', nombre: 'Artística' },
];

function duracionEstimada(plantilla: string): string {
  if (plantilla === 'cuento' || plantilla === 'plataformas') return '8 – 12 min';
  if (plantilla === 'memoria' || plantilla === 'ordenar') return '6 – 10 min';
  return '5 – 8 min';
}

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
                if (abierta(t, hoy)) enTareas.add(t.juego3d ? `3d/${t.juego3d.juegoId}` : `${t.cartilla_id}/${t.mision_id}`);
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

function temaDeJuego(j: JuegoIndice): string {
  return capitalizar(j.tema || j.lugar || 'Otros juegos');
}

interface PedidoTarea {
  cartilla: CartillaJuegos;
  juego: JuegoIndice;
  grupos?: GrupoDoc[];
  aviso?: string;
}

interface ItemJuego {
  cartilla: CartillaJuegos;
  juego: JuegoIndice;
}

export function Sala() {
  useTitulo('Sala de juegos');
  const carga = useCarga(cargarSala, 'sala');
  const propios = useJuegosPropios();
  const ctx = useContextoDocenteSala();
  const [filtro, setFiltro] = useState<Filtro>(filtroInicial);
  const [consulta, setConsulta] = useState('');
  const [soloClaseActual, setSoloClaseActual] = useState<boolean>(() => !tieneQueryFiltro());
  const [pedidoTarea, setPedidoTarea] = useState<PedidoTarea | null>(null);
  const [detalleJuego, setDetalleJuego] = useState<ItemJuego | null>(null);
  const ajustoInicial = useRef(false);

  // Si el docente no tiene grupos todavía, se abre acotado a la primera materia y primer grado
  // en lugar de volcar todo el catálogo de una vez.
  useEffect(() => {
    if (!ctx.cargado || !carga.datos?.length || ajustoInicial.current) return;
    ajustoInicial.current = true;
    if (tieneQueryFiltro()) return;
    if (!ctx.tieneGrupos) {
      const primeraMateria = carga.datos[0].materia;
      const dePrimera = carga.datos.filter((c) => c.materia === primeraMateria);
      const primerGrado = dePrimera.reduce((min, c) => (c.grado < min ? c.grado : min), dePrimera[0].grado);
      setSoloClaseActual(false);
      setFiltro({ materia: primeraMateria, grado: String(primerGrado), tema: '' });
    }
  }, [ctx.cargado, ctx.tieneGrupos, carga.datos]);

  // Cierra hoja lateral con Escape.
  useEffect(() => {
    if (!detalleJuego) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetalleJuego(null);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [detalleJuego]);

  const cambiar = (f: Partial<Filtro>) => {
    const nuevo = { ...filtro, ...f };
    if (f.materia !== undefined && f.materia !== filtro.materia) {
      nuevo.tema = '';
    }
    setFiltro(nuevo);
    if (f.materia !== undefined || f.grado !== undefined || f.tema !== undefined) {
      setSoloClaseActual(false);
    }
    try {
      localStorage.setItem(FILTRO, JSON.stringify(nuevo));
    } catch {
      // Sin almacenamiento: el filtro dura lo que dure la pantalla.
    }
  };

  const activarDeMiClase = () => {
    setConsulta('');
    setFiltro({ materia: '', grado: '', tema: '' });
    setSoloClaseActual(true);
  };

  const irATarea = (g: GrupoDoc, cartilla: CartillaJuegos, juego: JuegoIndice) => {
    setPedidoTarea(null);
    setDetalleJuego(null);
    navegar(`/docente/grupos/${encodeURIComponent(g.id)}/tareas?tarea=${encodeURIComponent(`${cartilla.id}/${juego.id}`)}`);
  };

  const dejarDeTarea = async (cartilla: CartillaJuegos, juego: JuegoIndice) => {
    try {
      const todos = ctx.grupos.length > 0 ? ctx.grupos : await cargarGrupos();
      const delGrado = todos.filter((g) => gradoNumero(g) === cartilla.grado);
      if (delGrado.length === 1) {
        irATarea(delGrado[0], cartilla, juego);
        return;
      }
      if (!delGrado.length) {
        setPedidoTarea({
          cartilla,
          juego,
          aviso: todos.length
            ? `Ninguno de sus grupos es de ${cartilla.gradoNombre}.`
            : 'Primero cree un grupo en Grupo para poder dejar tareas.',
        });
        return;
      }
      setPedidoTarea({ cartilla, juego, grupos: delGrado });
    } catch (e) {
      setPedidoTarea({ cartilla, juego, aviso: textoAccion(e) });
    }
  };

  const q = normalizarTexto(consulta);
  const periodoHoy = periodoActualCo();
  const urlMundo3d = URL_MUNDO_3D.trim();
  const totalCatalogo2D = useMemo(
    () => (carga.datos ?? []).reduce((acc, c) => acc + c.juegos.length, 0),
    [carga.datos],
  );

  return (
    <div className="sala-pagina">
      <div className="sala-cabeza">
        <Encabezado
          titulo="Sala de juegos"
          meta="Juegos para proyectar en clase y misiones para practicar en casa."
          ilustracion="juegos"
        />
        <div className="sala-cabeza__acciones">
          <Boton variante="primario" icono="crear" ruta={RUTA_ARMAR_JUEGO}>
            Armar un juego
          </Boton>
        </div>
      </div>

      {/* Dos widgets grandes arriba que explican el para qué */}
      <TableroWidgets label="Cómo usar la Sala de juegos">
        <Widget
          cols={3}
          icono="proyectar"
          arteGrande
          titulo="Para proyectar en clase"
          dato={totalCatalogo2D > 0 ? totalCatalogo2D : '—'}
          linea="Juegos 2D de las cartillas para abrir en el salón sin internet."
        />
        <Widget
          cols={3}
          icono="mochila"
          arteGrande
          titulo="Tareas para casa"
          dato={ctx.enTareas.size}
          linea="Misiones 3D y práctica guiada que los niños juegan desde casa."
        />
      </TableroWidgets>

      {carga.datos && (() => {
        const sinJuegos = [...ctx.cartillasGrupo].find((id) => !carga.datos!.some((c) => c.id === id && c.juegos.length > 0));
        return (
          <AvisoUtil
            avisos={[
              sinJuegos !== undefined && {
                regla: 'sin-juegos',
                texto: 'Su cartilla tiene juegos para proyectar al salón.',
                boton: 'Ver juegos',
                aplicar: () => navegar(`/proyectar?cartilla=${encodeURIComponent(sinJuegos)}`),
              },
            ]}
          />
        );
      })()}

      <JuegoListo propios={propios} />

      <Cargado carga={carga}>
        {(cartillas) => {
          const grados = [...new Map(cartillas.map((c) => [String(c.grado), c.gradoNombre])).entries()].sort(
            (a, b) => Number(a[0]) - Number(b[0]),
          );

          // Juegos "Esta semana en su clase" (del tema actual, o del periodo actual del grupo, o de su cartilla)
          const juegosSemana: ItemJuego[] = [];
          if (ctx.tieneGrupos) {
            const directos: ItemJuego[] = [];
            const dePeriodo: ItemJuego[] = [];
            const deGrupo: ItemJuego[] = [];
            for (const c of cartillas) {
              const delGrupo = ctx.cartillasGrupo.has(c.id) || ctx.gradosGrupo.has(c.grado);
              for (const j of c.juegos) {
                if (ctx.misionesActuales.has(`${c.id}/${j.id}`)) directos.push({ cartilla: c, juego: j });
                if (delGrupo && j.periodo === periodoHoy) dePeriodo.push({ cartilla: c, juego: j });
                if (delGrupo) deGrupo.push({ cartilla: c, juego: j });
              }
            }
            const elegidos = directos.length > 0 ? directos : dePeriodo.length > 0 ? dePeriodo : deGrupo;
            juegosSemana.push(...elegidos.slice(0, 12));
          }

          const hayFiltroExplorar = !soloClaseActual || Boolean(filtro.materia || filtro.grado || q);

          const juegosFiltrados: ItemJuego[] = [];
          if (hayFiltroExplorar) {
            const matFiltroClave = claveMateriaToken(filtro.materia);
            for (const c of cartillas) {
              if (filtro.materia) {
                const matC = claveMateriaToken(c.materia);
                if (matFiltroClave ? matC !== matFiltroClave : normalizarTexto(c.materia) !== normalizarTexto(filtro.materia)) {
                  continue;
                }
              }
              if (filtro.grado && String(c.grado) !== filtro.grado) continue;
              for (const j of c.juegos) {
                if (q) {
                  const texto = normalizarTexto(
                    [j.titulo, j.tema ?? '', j.lugar, nombreTipo(j.plantilla), c.materia, c.gradoNombre].join(' '),
                  );
                  if (!texto.includes(q)) continue;
                }
                juegosFiltrados.push({ cartilla: c, juego: j });
              }
            }
          }

          return (
            <>
              {/* Filtros pequeños en una sola fila: De mi clase, 4 materias y grado */}
              <section className="sala-filtros-fila" aria-label="Filtrar juegos">
                <div className="sala-filtros-fila__chips" role="group" aria-label="Filtros rápidos">
                  <button
                    type="button"
                    className="sala-chip-sm"
                    aria-pressed={soloClaseActual && !q && !filtro.materia && !filtro.grado}
                    onClick={activarDeMiClase}
                  >
                    De mi clase
                  </button>
                  {CUATRO_MATERIAS.map((m) => {
                    const activo = !soloClaseActual && claveMateriaToken(filtro.materia) === m.clave;
                    return (
                      <button
                        key={m.clave}
                        type="button"
                        className="sala-chip-sm"
                        data-materia={m.clave}
                        aria-pressed={activo}
                        onClick={() => cambiar({ materia: activo ? '' : m.nombre })}
                      >
                        {m.nombre}
                      </button>
                    );
                  })}
                  <select
                    className="sala-select-sm"
                    aria-label="Filtrar por grado"
                    value={soloClaseActual ? '' : filtro.grado}
                    onChange={(e) => cambiar({ grado: e.target.value })}
                  >
                    <option value="">Todos los grados</option>
                    {grados.map(([v, e]) => (
                      <option key={v} value={v}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sala-buscar-sm">
                  <Icono nombre="buscar" tam={18} />
                  <input
                    type="search"
                    value={consulta}
                    onChange={(e) => {
                      setConsulta(e.target.value);
                      if (e.target.value.trim()) setSoloClaseActual(false);
                    }}
                    placeholder="Buscar juego…"
                    aria-label="Buscar juego"
                  />
                  {consulta && (
                    <button
                      type="button"
                      className="sala-buscar__limpiar"
                      onClick={() => setConsulta('')}
                      aria-label="Borrar búsqueda"
                    >
                      <Icono nombre="cerrar" tam={16} />
                    </button>
                  )}
                </div>
              </section>

              {/* Vista por defecto: "Esta semana en su clase" (fila deslizable) + "Mundo 3D" */}
              {!hayFiltroExplorar ? (
                <>
                  <section className="sala-bloque" aria-label="Esta semana en su clase">
                    <div className="sala-bloque__cabeza">
                      <div>
                        <h2 className="h2">Esta semana en su clase</h2>
                        <p className="meta">
                          {ctx.temasActuales.length > 0
                            ? ctx.temasActuales.join(' · ')
                            : ctx.tieneGrupos
                              ? `Juegos sugeridos para el Periodo ${periodoHoy} de su grupo`
                              : 'Elija una materia o un grado arriba para explorar los juegos.'}
                        </p>
                      </div>
                    </div>

                    {juegosSemana.length > 0 ? (
                      <ul className="sala-fila-deslizable">
                        {juegosSemana.map(({ cartilla, juego }) => (
                          <li key={`${cartilla.id}/${juego.id}`}>
                            <TarjetaJuego
                              cartilla={cartilla}
                              juego={juego}
                              enTarea={ctx.enTareas.has(`${cartilla.id}/${juego.id}`)}
                              alAbrirDetalle={() => setDetalleJuego({ cartilla, juego })}
                            />
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <Panel>
                        <Vacio
                          titulo="Aún no hay juegos asignados a su clase"
                          texto="Usa los filtros de materia o grado arriba para elegir un juego para proyectar."
                        >
                          <Boton
                            variante="primario"
                            onClick={() => {
                              setSoloClaseActual(false);
                              setFiltro({ materia: 'Matemáticas', grado: '', tema: '' });
                            }}
                          >
                            Ver juegos de Matemáticas
                          </Boton>
                        </Vacio>
                      </Panel>
                    )}
                  </section>

                  {/* Fila del Mundo 3D (el botón "Abrir el mapa" se oculta mientras URL_MUNDO_3D esté vacía) */}
                  <section className="sala-mundo3d-fila" aria-label="Mundo 3D">
                    <div className="sala-mundo3d-fila__ico" aria-hidden="true">
                      <Icono nombre="juegos" tam={34} />
                    </div>
                    <div className="sala-mundo3d-fila__texto">
                      <h2 className="h3">Mundo 3D</h2>
                      <p className="meta">
                        {urlMundo3d
                          ? 'Misiones en el mapa 3D de Goma para practicar desde casa.'
                          : 'Las misiones del Mundo 3D se activarán aquí cuando el mapa esté publicado.'}
                      </p>
                    </div>
                    {urlMundo3d && (
                      <a
                        href={`${urlMundo3d}?libre=1`} /* El docente elige grado, aunque en este aparato haya entrado un niño. */
                        target="_blank"
                        rel="noopener noreferrer"
                        className="boton boton--primario"
                      >
                        Abrir el mapa
                      </a>
                    )}
                  </section>
                </>
              ) : (
                /* Resultados filtrados: 3 tarjetas por fila en computador */
                <section className="sala-bloque" aria-label="Juegos filtrados">
                  <div className="sala-bloque__cabeza">
                    <p className="meta" role="status">
                      {juegosFiltrados.length} {juegosFiltrados.length === 1 ? 'juego' : 'juegos'}
                      {filtro.materia ? ` · ${filtro.materia}` : ''}
                      {filtro.grado ? ` · ${grados.find(([v]) => v === filtro.grado)?.[1] ?? ''}` : ''}
                    </p>
                    {ctx.tieneGrupos && (
                      <Boton variante="texto" onClick={activarDeMiClase}>
                        Volver a «De mi clase»
                      </Boton>
                    )}
                  </div>

                  {juegosFiltrados.length === 0 ? (
                    <Panel>
                      <Vacio
                        titulo="No hay juegos con ese filtro"
                        texto="Prueba con otra materia, otro grado o borra la búsqueda."
                      >
                        <Boton
                          variante="primario"
                          onClick={() => {
                            setConsulta('');
                            setFiltro({ materia: '', grado: '', tema: '' });
                            if (ctx.tieneGrupos) setSoloClaseActual(true);
                          }}
                        >
                          Limpiar filtros
                        </Boton>
                      </Vacio>
                    </Panel>
                  ) : (
                    <ul className="sala-rejilla-3">
                      {juegosFiltrados.map(({ cartilla, juego }) => (
                        <li key={`${cartilla.id}/${juego.id}`}>
                          <TarjetaJuego
                            cartilla={cartilla}
                            juego={juego}
                            enTarea={ctx.enTareas.has(`${cartilla.id}/${juego.id}`)}
                            alAbrirDetalle={() => setDetalleJuego({ cartilla, juego })}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {propios.length > 0 && (
                <Panel
                  titulo="Mis juegos armados"
                  fin={
                    <Boton variante="texto" icono="crear" ruta={RUTA_ARMAR_JUEGO}>
                      Armar otro
                    </Boton>
                  }
                >
                  <MisJuegos propios={propios} carga={carga.datos} />
                </Panel>
              )}
            </>
          );
        }}
      </Cargado>

      {/* Juegos 3D para dejar de tarea: catálogo publicado por el propio Mundo 3D (/mundo/juegos3d.json) */}
      <section className="sala-bloque" id="tareas-casa" aria-label="Juegos 3D para dejar de tarea">
        <div className="sala-bloque__cabeza">
          <h2 className="h3">Juegos 3D para casa</h2>
        </div>
        <Suspense fallback={<p className="meta" role="status">Cargando los juegos 3D…</p>}>
          <TareasCasa3D grupos={ctx.grupos} gruposListos={ctx.cargado} periodoHoy={periodoHoy} />
        </Suspense>
      </section>

      {/* Hoja lateral con detalle del juego: Dejar de tarea, Probar, duración y tipo */}
      {detalleJuego && (
        <HojaLateral
          titulo={detalleJuego.juego.titulo}
          subtitulo={`${detalleJuego.cartilla.materia} · ${detalleJuego.cartilla.gradoNombre}`}
          alCerrar={() => setDetalleJuego(null)}
        >
          <div className="sala-detalle">
            <div
              className="sala-detalle__portada"
              data-materia={claveMateriaToken(detalleJuego.cartilla.materia)}
            >
              <ImagenJuego
                cartillaId={detalleJuego.cartilla.id}
                materia={detalleJuego.cartilla.materia}
                icono={detalleJuego.juego.icono}
                grande
              />
            </div>

            <div className="sala-tarjeta__etiquetas">
              <EtiquetaMateria texto={detalleJuego.cartilla.materia} />
              <span className="sala-badge sala-badge--grado">{detalleJuego.cartilla.gradoNombre}</span>
              <span className="sala-badge sala-badge--grado">{duracionEstimada(detalleJuego.juego.plantilla)}</span>
              {ctx.enTareas.has(`${detalleJuego.cartilla.id}/${detalleJuego.juego.id}`) && (
                <span className="sala-badge sala-badge--tarea">En tareas</span>
              )}
            </div>

            <div className="sala-detalle__datos">
              <p>
                <strong>Tipo:</strong> {nombreTipo(detalleJuego.juego.plantilla)}
              </p>
              <p className="meta">
                {TIPOS[detalleJuego.juego.plantilla]?.hace ?? 'Actividad interactiva de práctica para el grupo.'}
              </p>
              <p>
                <strong>Tema:</strong> {temaDeJuego(detalleJuego.juego)}
              </p>
              <p>
                <strong>Duración estimada:</strong> {duracionEstimada(detalleJuego.juego.plantilla)}
              </p>
            </div>

            <div className="sala-detalle__acciones">
              <Boton
                variante="primario"
                icono="proyectar"
                ancho
                onClick={() => proyectarJuego(detalleJuego.cartilla.id, detalleJuego.juego.id)}
              >
                Proyectar en clase
              </Boton>
              <Boton
                variante="secundario"
                icono="mochila"
                ancho
                onClick={() => void dejarDeTarea(detalleJuego.cartilla, detalleJuego.juego)}
              >
                Dejar de tarea
              </Boton>
              <Boton
                variante="secundario"
                icono="reproducir"
                ancho
                onClick={() => navegar(rutaJugar(detalleJuego.cartilla.id, detalleJuego.juego.id))}
              >
                Probar ahora
              </Boton>
            </div>
          </div>
        </HojaLateral>
      )}

      {pedidoTarea && (
        <DialogoTareaJuego
          pedido={pedidoTarea}
          onElegirGrupo={(g) => irATarea(g, pedidoTarea.cartilla, pedidoTarea.juego)}
          onCerrar={() => setPedidoTarea(null)}
        />
      )}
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

function TarjetaJuego({
  cartilla,
  juego,
  enTarea,
  alAbrirDetalle,
}: {
  cartilla: CartillaJuegos;
  juego: JuegoIndice;
  enTarea: boolean;
  alAbrirDetalle: () => void;
}) {
  const mat = claveMateriaToken(cartilla.materia);
  return (
    <article className="sala-tarjeta" data-materia={mat}>
      <button type="button" className="sala-tarjeta__zona-toque" onClick={alAbrirDetalle}>
        <ImagenJuego cartillaId={cartilla.id} materia={cartilla.materia} icono={juego.icono} />
        <div className="sala-tarjeta__info">
          <div className="sala-tarjeta__etiquetas">
            <EtiquetaMateria materia={mat} texto={cartilla.materia} />
            <span className="sala-badge sala-badge--grado">{cartilla.gradoNombre}</span>
            {enTarea && <span className="sala-badge sala-badge--tarea">En tareas</span>}
          </div>
          <h4 className="sala-tarjeta__titulo">{juego.titulo}</h4>
        </div>
      </button>

      <div className="sala-tarjeta__acciones">
        <button
          type="button"
          className="boton boton--primario sala-tarjeta__btn-principal"
          onClick={() => proyectarJuego(cartilla.id, juego.id)}
        >
          <Icono nombre="proyectar" tam={20} />
          Proyectar
        </button>
      </div>
    </article>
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
          <ImagenJuego cartillaId={pedido.cartilla.id} materia={pedido.cartilla.materia} icono={pedido.juego.icono} />
          <div className="sala-hoja__meta">
            <h2 id="sala-tarea-titulo" className="h3">
              Dejar de tarea: {pedido.juego.titulo}
            </h2>
            <p className="meta">
              {pedido.cartilla.materia} · {pedido.cartilla.gradoNombre}
            </p>
          </div>
        </div>

        {pedido.grupos && pedido.grupos.length > 0 ? (
          <div className="sala-hoja__grupos">
            <p className="sec">Elija para qué grupo quiere dejar este juego de tarea:</p>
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
