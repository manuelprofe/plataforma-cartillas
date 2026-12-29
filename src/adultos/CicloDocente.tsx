// Los pasos del docente (pedido de Manuel, 27 dic): Planear, Preparar, Dar clase y Revisar, y lo que quedó
// pendiente vuelve a Planear. Planear vive en Materiales.tsx y Dar clase es PanelHoy con vista «clase».
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import './ciclo.css';
import './hoy.css';
import { CARTILLA_PREDETERMINADA } from '../cartillas';
import { cargarIndice, elegirCartillaMateriales, type EntradaTema } from '../materiales/datos';
import { navegar } from '../navegacion';
import { useRefuerzosAbiertosGrupo } from './apoyoEscolar';
import { Boton, Enlace, Panel, Vacio } from './base';
import { Cargado, useCarga, useTitulo } from './comun';
import { Cuadro, Cuadros, ElegirGrupo, Titulo } from './Cuadros';
import { alCerrarSesion } from './cuenta';
import { cargarGrupos, cargarNinos, cartillaDeGrupo, hoyCo, type GrupoDoc } from './docente';
import { gradoANumero, soloTransicion, useMapaMultigrado } from './gradosGrupo';
import { useGrupoElegido, usarCartilla } from './grupoElegido';
import { cargarResumenHoy } from './hoy';
import { Icono } from './Icono';
import { fijarEleccionAula } from './JuegosAula';
import { cargarPlan, type PlanTema } from './planGrupo';
import { proximaDelGrupo } from './proximaClaseGrupo';
import { fijarCartillaSala } from '../sala/Sala';

const rutaGrupo = (id: string, sub: string) => `/docente/grupos/${encodeURIComponent(id)}${sub}`;
const rutaMaterial = (tema: string, id: string) => `/docente/temas/${encodeURIComponent(tema)}/${encodeURIComponent(id)}`;

function SinGrupos() {
  return (
    <Panel>
      <Vacio titulo="Cree un grupo para empezar" texto="Con el grupo creado, aquí aparece lo de su grado.">
        <Boton variante="primario" icono="crear" ruta="/docente/grupos">
          Crear grupo
        </Boton>
      </Vacio>
    </Panel>
  );
}

// ---------------------------------------------------------------- Preparar

const LLAVE_PREPARAR_SIN_GRUPO = 'pc_docente_preparar_sin_grupo_v1';

const GRADOS_PREPARAR = [
  { valor: '0', etiqueta: 'Transición' },
  { valor: '1', etiqueta: '1.°' },
  { valor: '2', etiqueta: '2.°' },
  { valor: '3', etiqueta: '3.°' },
  { valor: '4', etiqueta: '4.°' },
  { valor: '5', etiqueta: '5.°' },
] as const;

const MATERIAS_PREPARAR = [
  { clave: 'matematicas', nombre: 'Matemáticas' },
  { clave: 'espanol', nombre: 'Español' },
  { clave: 'ingles', nombre: 'Inglés' },
  { clave: 'artistica', nombre: 'Artística' },
] as const;

type GradoPreparar = (typeof GRADOS_PREPARAR)[number]['valor'];
type MateriaPreparar = (typeof MATERIAS_PREPARAR)[number]['clave'];
interface EleccionPreparar {
  grado: GradoPreparar;
  materia: MateriaPreparar;
}

const ELECCION_INICIAL: EleccionPreparar = (() => {
  const [m, g] = CARTILLA_PREDETERMINADA.split('-');
  return {
    materia: MATERIAS_PREPARAR.some((x) => x.clave === m) ? (m as MateriaPreparar) : 'ingles',
    grado: GRADOS_PREPARAR.some((x) => x.valor === g) ? (g as GradoPreparar) : '3',
  };
})();

function parsearCartillaPreparar(id?: string | null): EleccionPreparar | null {
  if (!id) return null;
  const [m, g] = id.split('-');
  if (!MATERIAS_PREPARAR.some((x) => x.clave === m) || !GRADOS_PREPARAR.some((x) => x.valor === g)) return null;
  return { materia: m as MateriaPreparar, grado: g as GradoPreparar };
}

function leerEleccionPreparar(): EleccionPreparar {
  try {
    return parsearCartillaPreparar(sessionStorage.getItem(LLAVE_PREPARAR_SIN_GRUPO)) ?? ELECCION_INICIAL;
  } catch {
    return ELECCION_INICIAL;
  }
}

function guardarEleccionPreparar(e: EleccionPreparar) {
  try {
    sessionStorage.setItem(LLAVE_PREPARAR_SIN_GRUPO, `${e.materia}-${e.grado}`);
  } catch {
    // Sin almacenamiento vale mientras dure la pestaña.
  }
}

alCerrarSesion(() => {
  try {
    sessionStorage.removeItem(LLAVE_PREPARAR_SIN_GRUPO);
  } catch {
    // Nada que borrar.
  }
});

interface TemaPreparar {
  id: string;
  nombre: string;
  unidad?: string;
  cartilla: string;
  proxima: unknown;
}

/** Tarjeta del tema activo y los seis cuadros de Preparar; se comparte con y sin grupo. */
function ContenidoPreparar({
  c,
  tema,
  esElegido,
  rutaTarea,
}: {
  c: TemaPreparar;
  tema?: EntradaTema;
  esElegido: boolean;
  rutaTarea: string;
}) {
  const abriendoRef = useRef(false);
  const abrir = async (tipo: string) => {
    if (abriendoRef.current) return;
    let entrada = tema;
    if (!entrada) {
      abriendoRef.current = true;
      try {
        const idx = await cargarIndice(c.cartilla).catch(() => null);
        entrada = idx?.temas.find((t) => t.id === c.id);
      } finally {
        abriendoRef.current = false;
      }
    }
    const m = entrada?.materiales.find((x) => x.tipo === tipo);
    usarCartilla(c.cartilla);
    navegar(m ? rutaMaterial(c.id, m.id) : `/docente/temas/${encodeURIComponent(c.id)}`);
  };
  const alCambiarTema = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    usarCartilla(c.cartilla);
    navegar('/docente/planear');
  };
  return (
    <>
      <a href="/docente/planear" className="ciclo-tema" onClick={alCambiarTema}>
        <span className="ciclo-tema__texto">
          <span className="meta">{esElegido ? 'Tema elegido' : c.proxima ? 'Su próxima clase' : 'Tema sugerido'}</span>
          <strong>{c.nombre}</strong>
        </span>
        <span className="ciclo-tema__cambiar">
          Cambiar
          <Icono nombre="siguiente" tam={20} />
        </span>
      </a>
      <Cuadros nombre="Preparar la clase" seis>
        <Cuadro
          icono="planear"
          titulo="Guía"
          alTocar={() => {
            usarCartilla(c.cartilla);
            navegar(`/docente/planear/${encodeURIComponent(c.id)}`);
          }}
        />
        <Cuadro icono="cartillas" titulo="Láminas" alTocar={() => void abrir('laminas')} />
        <Cuadro icono="imprimir" titulo="Fichas" alTocar={() => void abrir('ficha')} />
        <Cuadro
          icono="juegos"
          titulo="Juegos"
          alTocar={() => {
            usarCartilla(c.cartilla);
            fijarCartillaSala(c.cartilla);
            fijarEleccionAula(c.cartilla, c.id);
            navegar('/docente/juegos');
          }}
        />
        <Cuadro icono="meta" titulo="Evaluación" alTocar={() => void abrir('prueba')} />
        <Cuadro icono="mochila" titulo="Tarea" ruta={rutaTarea} />
      </Cuadros>
    </>
  );
}

/** Todo lo de un tema en seis cuadros: ya viene hecho y se abre con un toque. Desde Planear llega con su tema puesto. */
export function Preparar({ cartilla, temaId }: { cartilla?: string; temaId?: string }) {
  useTitulo('Preparar');
  // Si falla la red al pedir los grupos, se comporta como sin grupo para no bloquear la preparación.
  const grupos = useCarga(() => cargarGrupos().catch(() => [] as GrupoDoc[]), 'grupos-preparar');
  const grupo = useGrupoElegido(grupos.datos ?? []);
  const [eleccion, setEleccion] = useState<EleccionPreparar>(() => parsearCartillaPreparar(cartilla) ?? leerEleccionPreparar());
  const [cartillaUrl, setCartillaUrl] = useState<string | undefined>(cartilla);
  const [temaUrl, setTemaUrl] = useState<string | undefined>(temaId);
  const grupoAnteriorRef = useRef<string | null>(null);

  useEffect(() => {
    const desdeUrl = parsearCartillaPreparar(cartilla);
    if (desdeUrl) {
      setEleccion(desdeUrl);
      guardarEleccionPreparar(desdeUrl);
    }
    setCartillaUrl(cartilla);
    setTemaUrl(temaId);
  }, [cartilla, temaId]);

  useEffect(() => {
    const actualId = grupo?.id ?? null;
    if (grupoAnteriorRef.current && actualId && grupoAnteriorRef.current !== actualId) {
      setCartillaUrl(undefined);
      setTemaUrl(undefined);
      if (location.pathname !== '/docente/preparar') {
        navegar('/docente/preparar', true);
      }
    }
    if (actualId) grupoAnteriorRef.current = actualId;
  }, [grupo?.id]);

  const elegirSinGrupo = (grado: GradoPreparar, materia: MateriaPreparar) => {
    const siguiente: EleccionPreparar = { grado, materia };
    setEleccion(siguiente);
    setCartillaUrl(undefined);
    setTemaUrl(undefined);
    guardarEleccionPreparar(siguiente);
  };

  const clase = useCarga(() => (grupo ? proximaDelGrupo(grupo) : Promise.resolve(null)), `preparar-${grupo?.id ?? 'ninguno'}`);
  const cartillaSinGrupo = `${eleccion.materia}-${eleccion.grado}`;
  const cartillaTema = grupo ? (cartillaUrl ?? cartillaDeGrupo(grupo)) : cartillaSinGrupo;
  const indice = useCarga(
    () => (cartillaTema ? cargarIndice(cartillaTema).catch(() => null) : Promise.resolve(null)),
    `preparar-indice-${cartillaTema ?? 'ninguno'}`,
  );
  const elegido = temaUrl ? indice.datos?.temas.find((t) => t.id === temaUrl) : undefined;
  return (
    <>
      <Titulo titulo="Preparar" />
      <Cargado carga={grupos}>
        {(lista) =>
          !grupo ? (
            <>
              <section className="preparar-selector" aria-label="Elegir grado y materia">
                <div className="preparar-selector__fila">
                  <span className="preparar-selector__etiqueta">Grado</span>
                  <div className="ciclo-grupos preparar-selector__grados" role="group" aria-label="Grado">
                    {GRADOS_PREPARAR.map((g) => (
                      <button
                        key={g.valor}
                        type="button"
                        className="hoy-chip"
                        aria-pressed={eleccion.grado === g.valor}
                        onClick={() => elegirSinGrupo(g.valor, eleccion.materia)}
                      >
                        {g.etiqueta}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="preparar-selector__fila">
                  <span className="preparar-selector__etiqueta">Materia</span>
                  <div className="ciclo-grupos preparar-selector__materias" role="group" aria-label="Materia">
                    {MATERIAS_PREPARAR.map((m) => (
                      <button
                        key={m.clave}
                        type="button"
                        className="hoy-chip"
                        aria-pressed={eleccion.materia === m.clave}
                        onClick={() => elegirSinGrupo(eleccion.grado, m.clave)}
                      >
                        {m.nombre}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
              <Cargado carga={indice}>
                {(datosIndice) => {
                  const primero = elegido ?? datosIndice?.temas[0];
                  if (!primero) {
                    return (
                      <Vacio
                        titulo="Este grado aún no tiene temas"
                        texto="Elija otro grado o materia para ver sus materiales."
                      />
                    );
                  }
                  const c: TemaPreparar = {
                    id: primero.id,
                    nombre: primero.nombre,
                    unidad: primero.unidad,
                    cartilla: datosIndice?.cartilla || cartillaSinGrupo,
                    proxima: null,
                  };
                  return (
                    <ContenidoPreparar
                      c={c}
                      tema={primero}
                      esElegido={Boolean(elegido)}
                      rutaTarea="/docente/grupos"
                    />
                  );
                }}
              </Cargado>
            </>
          ) : (
            <>
              <ElegirGrupo grupos={lista} actual={grupo} />
              <Cargado carga={clase}>
                {(sigue) => {
                  const c = elegido && cartillaTema ? { id: elegido.id, nombre: elegido.nombre, unidad: elegido.unidad, cartilla: cartillaTema, proxima: null } : sigue;
                  const tema =
                    elegido ??
                    (c && indice.datos?.cartilla === c.cartilla ? indice.datos.temas.find((t) => t.id === c.id) : undefined) ??
                    (sigue && c && sigue.id === c.id && sigue.cartilla === c.cartilla ? sigue.tema : undefined);
                  if (!c) return <Vacio titulo="Este grado aún no tiene temas" texto="Elija otro grupo para ver sus materiales." />;
                  return (
                    <ContenidoPreparar
                      c={c}
                      tema={tema}
                      esElegido={Boolean(elegido)}
                      rutaTarea={rutaGrupo(grupo.id, '/tareas')}
                    />
                  );
                }}
              </Cargado>
            </>
          )
        }
      </Cargado>
    </>
  );
}

// ---------------------------------------------------------------- Revisar

export function Revisar() {
  useTitulo('Revisar');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const grupo = useGrupoElegido(grupos.datos ?? []);
  const mapa = useMapaMultigrado();
  const resumen = useCarga(
    async () => (grupo ? cargarResumenHoy(grupo, (await cargarNinos(grupo.id)).filter((n) => !n.archivado_en)).catch(() => null) : null),
    `revisar-${grupo?.id ?? 'ninguno'}`,
  );
  const faltan = resumen.datos?.tareasAbiertas?.reduce((s, t) => s + t.faltan.length, 0) ?? 0;
  const esTransicion = grupo ? soloTransicion(grupo, mapa) : false;
  return (
    <>
      <Titulo titulo="Revisar" />
      <Cargado carga={grupos}>
        {(lista) =>
          !grupo ? (
            <SinGrupos />
          ) : (
            <>
              <ElegirGrupo grupos={lista} actual={grupo} />
              <Cuadros nombre="Revisar el grupo" seis={!esTransicion}>
                <Cuadro icono="mochila" titulo="Tareas" detalle={faltan ? `${faltan} sin entregar` : undefined} ruta={rutaGrupo(grupo.id, '/tareas')} />
                {!esTransicion && (
                  <Cuadro icono="registro" titulo="Notas" ruta={`/docente/notas/${encodeURIComponent(grupo.id)}`} />
                )}
                <Cuadro icono="asistencia" titulo="Asistencia" ruta={rutaGrupo(grupo.id, '/asistencia')} />
                <Cuadro icono="uso" titulo="Avance" ruta={rutaGrupo(grupo.id, '/avance')} />
                <Cuadro icono="documento" titulo="Informe" ruta={rutaGrupo(grupo.id, '/informe')} />
                <Cuadro icono="grupos" titulo="Mi grupo" ruta={rutaGrupo(grupo.id, '')} solo="celular" />
              </Cuadros>
            </>
          )
        }
      </Cargado>
    </>
  );
}

// ---------------------------------------------------------------- Lo que quedó pendiente (el lazo hacia Planear)

const COMO = { 'a-medias': 'Quedó a medias', 'no-se-dio': 'No se dio' } as const;

/** Temas que el docente cerró «a medias» o «no se dio» y que siguen abiertos. */
export function temasPendientes(plan: PlanTema[]): { tema: string; motivo: string }[] {
  return plan.flatMap((p) => {
    const como = p.ajustes?.cierre?.como;
    return p.estado !== 'hecho' && (como === 'a-medias' || como === 'no-se-dio') ? [{ tema: p.tema_id, motivo: COMO[como] }] : [];
  });
}

/** A comienzo de año, o cuando el grupo no ha visto nada, se propone mirar cómo llegan los niños. */
export const convieneLlegada = (plan: PlanTema[], hoy: string) => !plan.some((p) => p.estado === 'hecho' || p.clase1) || (Number(hoy.slice(5, 7)) <= 2 && !plan.some((p) => p.estado === 'hecho' && (p.clase1 ?? '') >= `${hoy.slice(0, 4)}-01-01`));

export function LoPendiente({ grupo, conLlegada = false }: { grupo: GrupoDoc; conLlegada?: boolean }) {
  const cartilla = cartillaDeGrupo(grupo);
  const refuerzos = useRefuerzosAbiertosGrupo(grupo.id);
  const carga = useCarga(async () => {
    const [plan, indice, ninos] = await Promise.all([cargarPlan(grupo.id, cartilla), cargarIndice(cartilla), cargarNinos(grupo.id)]);
    return { plan, temas: new Map(indice.temas.map((t) => [t.id, t.nombre])), ninos: new Map(ninos.map((n) => [n.id, n.apodo])) };
  }, `pendiente-${grupo.id}-${cartilla}`);
  if (!carga.datos) return null;
  const { plan, temas, ninos } = carga.datos;
  const abiertos = temasPendientes(plan);
  const llegada = conLlegada && convieneLlegada(plan, hoyCo());
  const deNinos = refuerzos.filter((r) => ninos.has(r.estudiante_id));
  if (!abiertos.length && !deNinos.length && !llegada) return null;
  return (
    <section className="ciclo-pendiente" aria-label="Lo que quedó pendiente">
      <h2>{abiertos.length || deNinos.length ? 'Por retomar' : 'Para empezar'}</h2>
      {llegada && (
        <Enlace ruta="/docente/llegada" className="ciclo-pendiente__item">
          <Icono nombre="brujula" />
          <span>
            <strong>¿Cómo llegan los niños?</strong>
            <span className="meta">Actividades sin nota</span>
          </span>
          <Icono nombre="siguiente" />
        </Enlace>
      )}
      {abiertos.slice(0, 3).map((x) => (
        <button
          key={x.tema}
          type="button"
          className="ciclo-pendiente__item"
          onClick={() => {
            usarCartilla(cartilla);
            navegar(`/docente/planear/${encodeURIComponent(x.tema)}`);
          }}
        >
          <Icono nombre="planear" />
          <span>
            <strong>{temas.get(x.tema) ?? 'Tema por terminar'}</strong>
            <span className="meta">{x.motivo}</span>
          </span>
          <Icono nombre="siguiente" />
        </button>
      ))}
      {deNinos.slice(0, 3).map((r) => (
        <Enlace key={r.id} ruta={rutaGrupo(grupo.id, '')} className="ciclo-pendiente__item">
          <Icono nombre="companero" />
          <span>
            <strong>{r.que_reforzar}</strong>
            <span className="meta">Reforzar con {ninos.get(r.estudiante_id)}</span>
          </span>
          <Icono nombre="siguiente" />
        </Enlace>
      ))}
    </section>
  );
}

// ---------------------------------------------------------------- Cómo llegan los niños

const MATERIAS_LLEGADA = [
  { clave: 'matematicas', nombre: 'Matemáticas' },
  { clave: 'espanol', nombre: 'Español' },
  { clave: 'ingles', nombre: 'Inglés' },
] as const;

/** Tres temas repartidos en el año: uno del comienzo, uno de la mitad y uno del final. */
export function repartidos<T>(lista: T[]): T[] {
  if (lista.length <= 3) return lista;
  return [lista[0], lista[Math.floor((lista.length - 1) / 2)], lista[lista.length - 1]];
}

/** Retos del grado anterior para mirar con qué llegan; en transición, los de su propio grado. */
export function Llegada() {
  useTitulo('¿Cómo llegan?');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const grupo = useGrupoElegido(grupos.datos ?? []);
  const grado = grupo ? gradoANumero(grupo.grado) : null;
  const anterior = grado ? grado - 1 : 0;
  const carga = useCarga(async () => {
    if (grado === null) return [];
    return Promise.all(
      MATERIAS_LLEGADA.map(async (m) => {
        const cartilla = `${m.clave}-${anterior}`;
        const indice = await cargarIndice(cartilla).catch(() => null);
        const con = (indice?.temas ?? []).flatMap((t: EntradaTema) => {
          const prueba = t.materiales.find((x) => x.tipo === 'prueba');
          return prueba ? [{ tema: t.id, nombre: t.nombre, prueba: prueba.id }] : [];
        });
        return { ...m, cartilla, retos: repartidos(con) };
      }),
    );
  }, `llegada-${grupo?.id ?? 'ninguno'}`);
  return (
    <>
      <Titulo titulo="¿Cómo llegan?" sobre="Sin nota: solo para saber por dónde empezar" volver={{ ruta: '/docente/planear', etiqueta: 'Planear' }} />
      <ElegirGrupo grupos={grupos.datos ?? []} actual={grupo} />
      <Cargado carga={carga}>
        {(materias) => (
          <div className="ciclo-llegada">
            {materias.map((m) => (
              <Panel key={m.clave} titulo={m.nombre}>
                <div className="ciclo-pendiente__lista">
                  {m.retos.map((r) => (
                    <button
                      key={r.tema}
                      type="button"
                      className="ciclo-pendiente__item"
                      onClick={() => {
                        elegirCartillaMateriales(m.cartilla);
                        navegar(rutaMaterial(r.tema, r.prueba));
                      }}
                    >
                      <span>
                        <strong>{r.nombre}</strong>
                      </span>
                      <Icono nombre="siguiente" />
                    </button>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        )}
      </Cargado>
    </>
  );
}
