// Sala de juegos del docente (/docente/juegos): abre en "De mi clase actual" (con respaldo al
// periodo del grupo o al catálogo plegado si no hay grupos), agrupa los juegos por tema en bloques
// plegables y abre una hoja modal al tocar un juego para proyectarlo, dejarlo de tarea o probarlo.
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Boton, Encabezado, Panel, Vacio } from '../adultos/base';
import { Cargado, Confirmar, textoAccion, useCarga, useTitulo } from '../adultos/comun';
import { Icono } from '../adultos/Icono';
import { ilustracionTarjeta } from '../adultos/tarjetas';
import { rutaCartilla } from '../cartillas';
import { navegar } from '../navegacion';
import { MATERIAS } from '../pensum/datos';
import { alCambiarJuegosPropios, borrarJuegoPropio, leerJuegosPropios, ponerJuegosPropios, type JuegoPropio } from './propios';
import { esMia, quitarCreacion, type FuenteCreaciones } from '../adultos/nubeCreaciones';
import { cartillaDeGrupo, cargarGrupos, hoyCo, type GrupoDoc } from '../adultos/docente';
import { abierta, cargarTareas } from '../adultos/tareas';
import { cargarPlan, proximaClase } from '../adultos/planGrupo';
import { indiceDe } from '../materiales/datos';
import { marcarProyectando } from '../proyectando';
import './sala.css';
import '../armador/armador.css';

export const RUTA_SALA = '/docente/juegos';
export const RUTA_ARMAR_JUEGO = '/docente/juegos/armar';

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
type Filtro = { materia: string; grado: string; tipo: string };

function tieneQueryFiltro(): boolean {
  const q = new URLSearchParams(location.search);
  return Boolean(q.get('materia') || q.get('grado'));
}

function filtroInicial(): Filtro {
  const q = new URLSearchParams(location.search);
  if (q.get('materia') || q.get('grado')) {
    return { materia: q.get('materia') ?? '', grado: q.get('grado') ?? '', tipo: '' };
  }
  return { materia: '', grado: '', tipo: '' };
}

function Chips({
  etiqueta,
  opciones,
  valor,
  elegir,
}: {
  etiqueta: string;
  opciones: { valor: string; etiqueta: string }[];
  valor: string;
  elegir: (v: string) => void;
}) {
  return (
    <div className="sala-chips" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.valor || 'todo'} type="button" className="sala-chip" aria-pressed={valor === o.valor} onClick={() => elegir(o.valor)}>
          {o.etiqueta}
        </button>
      ))}
    </div>
  );
}

function normalizarTexto(texto: string): string {
  return texto
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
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
                if (abierta(t, hoy)) enTareas.add(`${t.cartilla_id}/${t.mision_id}`);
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

function agruparPorTema(juegos: JuegoIndice[]): { nombre: string; juegos: JuegoIndice[] }[] {
  const mapa = new Map<string, JuegoIndice[]>();
  for (const j of juegos) {
    const clave = j.tema || j.lugar || 'Otros juegos';
    const lista = mapa.get(clave);
    if (lista) lista.push(j);
    else mapa.set(clave, [j]);
  }
  return [...mapa.entries()].map(([nombre, items]) => ({ nombre, juegos: items }));
}

export function Sala() {
  useTitulo('Sala de juegos');
  const carga = useCarga(cargarSala, 'sala');
  const propios = useJuegosPropios();
  const ctx = useContextoDocenteSala();
  const [filtro, setFiltro] = useState<Filtro>(filtroInicial);
  const [consulta, setConsulta] = useState('');
  const [soloClaseActual, setSoloClaseActual] = useState<boolean>(() => !tieneQueryFiltro());
  const [juegoHoja, setJuegoHoja] = useState<{ cartilla: CartillaJuegos; juego: JuegoIndice } | null>(null);
  const ajustoSinGrupos = useRef(false);

  // Si el docente no tiene grupos todavía, se abre el catálogo completo plegado.
  useEffect(() => {
    if (ctx.cargado && !ctx.tieneGrupos && !ajustoSinGrupos.current) {
      ajustoSinGrupos.current = true;
      setSoloClaseActual(false);
    }
  }, [ctx.cargado, ctx.tieneGrupos]);

  const cambiar = (f: Partial<Filtro>) => {
    const nuevo = { ...filtro, ...f };
    if (f.materia !== undefined && f.materia !== filtro.materia) nuevo.grado = '';
    setFiltro(nuevo);
    if (f.materia || f.grado || f.tipo) setSoloClaseActual(false);
    try {
      localStorage.setItem(FILTRO, JSON.stringify(nuevo));
    } catch {
      // Sin almacenamiento: el filtro dura lo que dure la pantalla.
    }
  };

  const limpiarFiltros = () => {
    setConsulta('');
    setSoloClaseActual(false);
    setFiltro({ materia: '', grado: '', tipo: '' });
  };

  const q = normalizarTexto(consulta);
  const hayFiltros = Boolean(filtro.materia || filtro.grado || filtro.tipo || q || soloClaseActual);
  const periodoHoy = periodoActualCo();

  return (
    <>
      <Encabezado titulo="Sala de juegos" meta="Juegos de las cartillas para proyectar, dejar de tarea o probar" ilustracion="juegos" />
      <JuegoListo propios={propios} />

      {propios.length > 0 ? (
        <Panel titulo="Mis juegos" fin={<Boton variante="texto" icono="crear" ruta={RUTA_ARMAR_JUEGO}>Armar un juego</Boton>}>
          <MisJuegos propios={propios} carga={carga.datos} />
        </Panel>
      ) : (
        <div className="sala-armar-barra">
          <div>
            <strong>¿Quiere crear un juego propio?</strong>
            <span className="meta">Elija palabras e imágenes y quedará listo para proyectar.</span>
          </div>
          <Boton variante="secundario" icono="crear" ruta={RUTA_ARMAR_JUEGO}>
            Armar un juego
          </Boton>
        </div>
      )}

      <Cargado carga={carga}>
        {(cartillas) => {
          const materias = MATERIAS.filter((m) => cartillas.some((c) => c.materia === m));
          const deMateria = cartillas.filter((c) => !filtro.materia || c.materia === filtro.materia);
          const grados = [...new Map(deMateria.map((c) => [String(c.grado), c.gradoNombre])).entries()].sort((a, b) => Number(a[0]) - Number(b[0]));
          const visibles = deMateria.filter((c) => !filtro.grado || String(c.grado) === filtro.grado);
          const tipos = [...new Set(visibles.flatMap((c) => c.juegos.map((j) => j.plantilla)))];

          // Respaldo automático en "De mi clase actual": primero la clase planeada; si no tiene juegos,
          // los del periodo actual del grupo; si el periodo no trae juegos, los de las cartillas del grupo.
          const tieneJuegosClaseDirectos =
            ctx.misionesActuales.size > 0 &&
            visibles.some((c) => c.juegos.some((j) => ctx.misionesActuales.has(`${c.id}/${j.id}`)));
          const tieneJuegosPeriodoGrupo =
            ctx.tieneGrupos &&
            visibles.some(
              (c) =>
                (ctx.cartillasGrupo.has(c.id) || ctx.gradosGrupo.has(c.grado)) &&
                c.juegos.some((j) => j.periodo === periodoHoy),
            );

          let modoClase: 'clase' | 'periodo' | 'grupo' | 'todo' = 'todo';
          if (soloClaseActual && ctx.tieneGrupos) {
            if (tieneJuegosClaseDirectos) modoClase = 'clase';
            else if (tieneJuegosPeriodoGrupo) modoClase = 'periodo';
            else modoClase = 'grupo';
          }

          const coincideClase = (c: CartillaJuegos, j: JuegoIndice) => {
            if (modoClase === 'todo') return true;
            if (modoClase === 'clase') return ctx.misionesActuales.has(`${c.id}/${j.id}`);
            const delGrupo = ctx.cartillasGrupo.has(c.id) || ctx.gradosGrupo.has(c.grado);
            if (!delGrupo) return false;
            return modoClase === 'periodo' ? j.periodo === periodoHoy : true;
          };

          const coincideJuego = (c: CartillaJuegos, j: JuegoIndice) => {
            if (!coincideClase(c, j)) return false;
            if (filtro.tipo && tipos.includes(filtro.tipo) && j.plantilla !== filtro.tipo) return false;
            if (!q) return true;
            const texto = normalizarTexto([j.titulo, j.tema ?? '', j.lugar, nombreTipo(j.plantilla), c.materia, c.gradoNombre].join(' '));
            return texto.includes(q);
          };

          const porCartilla = visibles
            .map((c) => {
              const juegos = c.juegos.filter((j) => coincideJuego(c, j));
              return { c, juegos, temas: agruparPorTema(juegos) };
            })
            .filter((x) => x.juegos.length > 0);

          const total = porCartilla.reduce((n, x) => n + x.juegos.length, 0);
          const totalTemas = porCartilla.reduce((n, x) => n + x.temas.length, 0);
          const abrirPorDefecto = Boolean(q) || (soloClaseActual && totalTemas <= 2);

          const notaModo =
            soloClaseActual && ctx.tieneGrupos
              ? modoClase === 'clase' && ctx.temasActuales.length > 0
                ? ` · ${ctx.temasActuales.join(', ')}`
                : modoClase === 'periodo'
                  ? ` · Periodo ${periodoHoy} de su grupo`
                  : ' · Cartilla de su grupo'
              : '';

          return (
            <>
              <section className="sala-filtros" aria-label="Filtrar juegos">
                <div className="sala-buscar">
                  <Icono nombre="buscar" tam={18} />
                  <input
                    type="search"
                    value={consulta}
                    onChange={(e) => setConsulta(e.target.value)}
                    placeholder="Buscar juego por nombre o tema…"
                    aria-label="Buscar juego por nombre o tema"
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
                <div className="sala-chips" role="group" aria-label="Vista rápida">
                  {ctx.tieneGrupos && (
                    <button
                      type="button"
                      className="sala-chip"
                      aria-pressed={soloClaseActual}
                      onClick={() => {
                        setSoloClaseActual(true);
                        setFiltro({ materia: '', grado: '', tipo: '' });
                      }}
                    >
                      De mi clase actual
                    </button>
                  )}
                  <button
                    type="button"
                    className="sala-chip"
                    aria-pressed={!soloClaseActual && !filtro.materia && !filtro.grado && !filtro.tipo}
                    onClick={limpiarFiltros}
                  >
                    Catálogo completo
                  </button>
                </div>
                {!soloClaseActual && (
                  <>
                    <Chips etiqueta="Materia" valor={filtro.materia} elegir={(materia) => cambiar({ materia })} opciones={[{ valor: '', etiqueta: 'Todas' }, ...materias.map((m) => ({ valor: m, etiqueta: m }))]} />
                    <Chips etiqueta="Grado" valor={filtro.grado} elegir={(grado) => cambiar({ grado })} opciones={[{ valor: '', etiqueta: 'Todos los grados' }, ...grados.map(([v, e]) => ({ valor: v, etiqueta: e }))]} />
                    <Chips etiqueta="Tipo de juego" valor={tipos.includes(filtro.tipo) ? filtro.tipo : ''} elegir={(tipo) => cambiar({ tipo })} opciones={[{ valor: '', etiqueta: 'Todos los tipos' }, ...tipos.map((t) => ({ valor: t, etiqueta: nombreTipo(t) }))]} />
                  </>
                )}
                <div className="sala-filtros__pie">
                  <p className="meta" role="status">
                    {total} {total === 1 ? 'juego' : 'juegos'}
                    {notaModo}
                  </p>
                  {hayFiltros && !soloClaseActual && (
                    <Boton variante="texto" onClick={limpiarFiltros}>
                      Limpiar filtros
                    </Boton>
                  )}
                </div>
              </section>

              {total === 0 && cartillas.length > 0 ? (
                <Panel>
                  <Vacio
                    titulo="No hay juegos con ese filtro"
                    texto="Pruebe con otra palabra o muestre el catálogo completo para explorar todos los juegos disponibles."
                  >
                    <Boton variante="primario" onClick={limpiarFiltros}>
                      Ver catálogo completo
                    </Boton>
                  </Vacio>
                </Panel>
              ) : (
                porCartilla.map(({ c, juegos, temas }) => (
                  <section key={c.id} className="sala-cartilla">
                    <h2 className="sala-cartilla__titulo">
                      <span>
                        {c.materia} · {c.gradoNombre}
                      </span>
                      <span className="tarjeta-nav__cifra">
                        {juegos.length} {juegos.length === 1 ? 'juego' : 'juegos'}
                      </span>
                      <span className="meta">con {c.guia}</span>
                    </h2>
                    <div className="sala-temas">
                      {temas.map((grupo) => (
                        <details
                          key={`${c.id}-${grupo.nombre}-${abrirPorDefecto ? 'abierto' : 'cerrado'}`}
                          className="sala-grupo"
                          open={abrirPorDefecto}
                        >
                          <summary className="sala-grupo__resumen">
                            <span className="sala-grupo__nombre">{grupo.nombre}</span>
                            <span className="sala-grupo__cuenta">
                              {grupo.juegos.length} {grupo.juegos.length === 1 ? 'juego' : 'juegos'}
                            </span>
                            <span className="sala-grupo__flecha" aria-hidden="true">
                              <Icono nombre="siguiente" tam={18} />
                            </span>
                          </summary>
                          <ul className="sala-rejilla sala-grupo__lista">
                            {grupo.juegos.map((j) => (
                              <li key={j.id} className="sala-mio">
                                <TarjetaJuego
                                  cartilla={c.id}
                                  titulo={j.titulo}
                                  icono={j.icono}
                                  tipo={j.plantilla}
                                  repaso={j.repaso}
                                  enTarea={ctx.enTareas.has(`${c.id}/${j.id}`)}
                                  alTocar={() => setJuegoHoja({ cartilla: c, juego: j })}
                                />
                              </li>
                            ))}
                          </ul>
                        </details>
                      ))}
                    </div>
                  </section>
                ))
              )}
              {cartillas.length > 0 && (
                <p className="meta sala-pie">Toque cualquier juego para proyectarlo en clase, dejarlo de tarea o probarlo aquí.</p>
              )}
            </>
          );
        }}
      </Cargado>

      {juegoHoja && (
        <HojaAccionesJuego
          cartilla={juegoHoja.cartilla}
          juego={juegoHoja.juego}
          gruposDocente={ctx.grupos}
          enTarea={ctx.enTareas.has(`${juegoHoja.cartilla.id}/${juegoHoja.juego.id}`)}
          alCerrar={() => setJuegoHoja(null)}
        />
      )}
    </>
  );
}

function TarjetaJuego({
  cartilla,
  id,
  titulo,
  icono,
  tipo,
  detalle,
  repaso,
  enTarea,
  alTocar,
}: {
  cartilla: string;
  id?: string;
  titulo: string;
  icono?: string;
  tipo: string;
  detalle?: string;
  repaso?: boolean;
  enTarea?: boolean;
  alTocar?: () => void;
}) {
  const imgSrc = icono ? rutaCartilla(cartilla) + icono : ilustracionTarjeta('juegos');
  const [errorSrc, setErrorSrc] = useState<string | null>(null);
  const mostrarImg = Boolean(imgSrc) && errorSrc !== imgSrc;

  const interior = (
    <>
      <span className="sala-juego__dibujo" aria-hidden="true">
        {mostrarImg && imgSrc ? (
          <img src={imgSrc} alt="" width="72" height="72" loading="lazy" decoding="async" onError={() => setErrorSrc(imgSrc)} />
        ) : (
          <Icono nombre="juegos" tam={34} />
        )}
      </span>
      <span className="sala-juego__texto">
        <span className="sala-juego__titulo">{titulo}</span>
        <span className="sala-juego__etiquetas">
          <span className="sala-juego__tipo">
            {nombreTipo(tipo)}
            {repaso ? ' · repaso' : ''}
          </span>
          {enTarea && <span className="sala-juego__tarea">En tareas</span>}
        </span>
        {detalle && <span className="meta sala-juego__detalle">{detalle}</span>}
      </span>
    </>
  );

  if (alTocar) {
    return (
      <button type="button" className="sala-juego sala-juego--boton" onClick={alTocar}>
        {interior}
      </button>
    );
  }

  const ruta = rutaJugar(cartilla, id ?? '');
  return (
    <a
      className="sala-juego"
      href={ruta}
      onClick={(e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        navegar(ruta);
      }}
    >
      {interior}
    </a>
  );
}

function HojaAccionesJuego({
  cartilla,
  juego,
  gruposDocente,
  enTarea,
  alCerrar,
}: {
  cartilla: CartillaJuegos;
  juego: JuegoIndice;
  gruposDocente: GrupoDoc[];
  enTarea: boolean;
  alCerrar: () => void;
}) {
  const [elegirGrupo, setElegirGrupo] = useState<GrupoDoc[] | null>(null);
  const [errorTarea, setErrorTarea] = useState('');
  const primero = useRef<HTMLButtonElement>(null);
  const imgSrc = juego.icono ? rutaCartilla(cartilla.id) + juego.icono : ilustracionTarjeta('juegos');

  useEffect(() => {
    primero.current?.focus();
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && alCerrar();
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [alCerrar]);

  const irATarea = (g: GrupoDoc) => {
    alCerrar();
    navegar(`/docente/grupos/${encodeURIComponent(g.id)}/tareas?tarea=${encodeURIComponent(`${cartilla.id}/${juego.id}`)}`);
  };

  const abrirDejarTarea = async () => {
    setErrorTarea('');
    try {
      const todos = gruposDocente.length > 0 ? gruposDocente : await cargarGrupos();
      const delGrado = todos.filter((g) => gradoNumero(g) === cartilla.grado);
      if (delGrado.length === 1) return irATarea(delGrado[0]);
      if (!delGrado.length) {
        setErrorTarea(
          todos.length
            ? `Ninguno de sus grupos es de ${cartilla.gradoNombre}.`
            : 'Primero cree un grupo en Grupo para poder dejar tareas.',
        );
        return;
      }
      setElegirGrupo(delGrado);
    } catch (e) {
      setErrorTarea(textoAccion(e));
    }
  };

  return (
    <div className="hoja-fondo" onClick={(e) => e.target === e.currentTarget && alCerrar()}>
      <div className="hoja sala-hoja" role="dialog" aria-modal="true" aria-labelledby="sala-hoja-titulo">
        <div className="sala-hoja__cabeza">
          <span className="sala-juego__dibujo sala-hoja__icono" aria-hidden="true">
            {imgSrc ? <img src={imgSrc} alt="" width="56" height="56" /> : <Icono nombre="juegos" tam={30} />}
          </span>
          <div className="sala-hoja__meta">
            <h2 id="sala-hoja-titulo" className="h3">
              {juego.titulo}
            </h2>
            <p className="meta">
              {cartilla.materia} · {cartilla.gradoNombre} · {nombreTipo(juego.plantilla)}
              {enTarea ? ' · Ya está en tareas' : ''}
            </p>
            {TIPOS[juego.plantilla]?.hace && <p className="sec">{TIPOS[juego.plantilla].hace}</p>}
          </div>
        </div>

        {elegirGrupo ? (
          <div className="sala-hoja__grupos">
            <p className="meta">¿Para qué grupo quiere dejar este juego de tarea?</p>
            <div className="acciones">
              {elegirGrupo.map((g) => (
                <Boton key={g.id} variante="primario" onClick={() => irATarea(g)}>
                  Grupo {g.nombre}
                </Boton>
              ))}
              <Boton variante="texto" onClick={() => setElegirGrupo(null)}>
                Volver
              </Boton>
            </div>
          </div>
        ) : (
          <div className="sala-hoja__acciones">
            <button
              ref={primero}
              type="button"
              className="boton boton--primario boton--ancho"
              onClick={() => {
                alCerrar();
                proyectarJuego(cartilla.id, juego.id);
              }}
            >
              <Icono nombre="proyectar" />
              Proyectar en clase
            </button>
            <Boton variante="secundario" ancho icono="mochila" onClick={() => void abrirDejarTarea()}>
              Dejar de tarea
            </Boton>
            <Boton
              variante="secundario"
              ancho
              icono="juegos"
              onClick={() => {
                alCerrar();
                navegar(rutaJugar(cartilla.id, juego.id));
              }}
            >
              Probar aquí
            </Boton>
          </div>
        )}

        {errorTarea && (
          <p className="mensaje mensaje--error" role="alert">
            {errorTarea}
          </p>
        )}

        <Boton variante="texto" ancho onClick={alCerrar}>
          Cerrar
        </Boton>
      </div>
    </div>
  );
}

function MisJuegos({ propios, carga }: { propios: JuegoPropio[]; carga?: CartillaJuegos[] }) {
  return (
    <ul className="sala-mios">
      {propios.map((j) => {
        const c = carga?.find((x) => x.id === j.cartilla);
        return (
          <li key={j.id} className="sala-mio">
            <TarjetaJuego
              cartilla={j.cartilla}
              id={j.id}
              titulo={j.titulo}
              icono={j.icono}
              tipo={j.plantilla}
              detalle={`${c ? `${c.materia} · ${c.gradoNombre} · ` : ''}${j.palabras.length} palabras`}
            />
            <div className="sala-mio__acciones">
              <Boton variante="secundario" icono="proyectar" onClick={() => proyectarJuego(j.cartilla, j.id)}>
                Proyectar
              </Boton>
              <Boton variante="texto" icono="planear" ruta={`${RUTA_ARMAR_JUEGO}/${j.id}`}>
                Cambiar
              </Boton>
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
