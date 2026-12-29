// Panel "Hoy" del docente (/docente): inicio diseñado primero para el celular que el profe
// conecta al proyector (ficha docs/fichas/panel-hoy.md, migración 022).
// Reúne en un solo lugar: buscador único sin internet, un aviso diario de Goma, la clase del día
// con faroles y proyectar, las alertas prioritarias, tres herramientas de aula sin internet, la
// cuadrícula del grupo con pelotas (ánimo privado + 4 estelas con deshacer de 5 s) y, en PC, la
// Brújula del profe a la derecha.
import { useEffect, useMemo, useRef, useState } from 'react';
import './hoy.css';
import { navegar } from '../navegacion';
import { iconoPelota, pelotaDe } from '../pelotas';
import { marcarProyectando, minutosDesdeProyeccion, terminarClase } from '../proyectando';
import { ahoraColombia, normalizarTexto } from '../horarioEscolar';
import { cargarIndice, elegirCartillaMateriales, type EntradaTema } from '../materiales/datos';
import {
  Boton,
  claveMateria,
  Cortina,
  Enlace,
  EtiquetaMateria,
  Fila,
  MATERIAS_INFO,
  Panel,
  TableroWidgets,
  Vacio,
  Widget,
  type ClaveMateria,
} from './base';
import {
  bloqueSiguiente,
  cargarHorarioClases,
  clasesDelDia,
  estadoBloque,
  type BloqueClase,
} from './horarioClases';
import { existePlaneacionDia, type PlaneacionDia } from './planeacionHoy';
import {
  DetalleClaseSheet,
  EditorHorarioSheet,
  rangoHoraCorto,
  VistaPlaneacionSheet,
  type DatosDetalleClase,
} from './HojasHoy';
import { Cargado, textoAccion, useCarga, useTitulo } from './comun';
import { misAjustes } from './entregas';
import {
  cargarGrupos,
  cargarNinos,
  cartillaDeGrupo,
  hoyCo,
  nombreColegio,
  type GrupoDoc,
  type Nino,
} from './docente';
import { useAhora } from './docenteComun';
import {
  darEstrellas,
  deshacer,
  NOMBRE_ESTELA,
  olvidarRechazo,
  useCola,
  type Motivo,
} from './estrellas';
import { diaDeClase, estadoPorFechas, guardarPlan, type PlanTema } from './planGrupo';
import { cargarSala } from '../sala/Sala';
import { buscar as buscarGuia, cargarGuia, type Guia, type NodoGuia } from './goma/Goma';
import { responderMensaje } from './miDia';
import {
  cargarResumenHoy,
  NOMBRE_ANIMO,
  registrarAnimoHoy,
  type ResumenHoyGrupo,
  type TipoAnimo,
} from './hoy';
import {
  EquiposAlAzar,
  MedidorRuido,
  ProyectorHoy,
  TemporizadorGoma,
  TuTurno,
  useTemporizador,
  type DatosClaseProyector,
  type TabProyectorHoy,
} from './HerramientasHoy';
import { Icono } from './Icono';
import { BitacoraNino } from './BitacoraNino';
import {
  cargarAsistenciaDia,
  cargarAvisosAusencia,
  guardarAsistenciaDia,
  type EstadoAsistencia,
  type MarcaAsistencia,
} from './registro';
import { etiquetaGradoCorta, gradoANumero, useGradosGrupo } from './gradosGrupo';
import { ClaseMultigradoHoy } from './Multigrado';
import { BotonAsistencia, HojaAsistenciaHoy, PendientesHoy, type PendienteHoy } from './DiaRapido';
import { Cuadro, Cuadros, ElegirGrupo, Titulo } from './Cuadros';
import { colorDeGrupo, elegirGrupo, useGrupoElegido } from './grupoElegido';
import { proximaDelGrupo } from './proximaClaseGrupo';
import { CierreTema } from './CierreTema';
import { abierta, cargarTareas } from './tareas';

const LLAVE_AUSENTES = 'cuaderno.ausentes.v1';
const LLAVE_TURNO = 'cuaderno.tu_turno.v1';

function leerListaDia(llave: string, grupoId: string): string[] {
  try {
    const crudo = JSON.parse(localStorage.getItem(llave) ?? '{}') as Record<string, string[]>;
    const lista = crudo[`${grupoId}|${hoyCo()}`];
    return Array.isArray(lista) ? lista.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function guardarListaDia(llave: string, grupoId: string, ids: string[]) {
  try {
    const crudo = JSON.parse(localStorage.getItem(llave) ?? '{}') as Record<string, string[]>;
    const hoy = hoyCo();
    const limpio: Record<string, string[]> = {};
    for (const [k, v] of Object.entries(crudo)) {
      if (k.endsWith(`|${hoy}`)) limpio[k] = v;
    }
    if (ids.length) limpio[`${grupoId}|${hoy}`] = ids;
    else delete limpio[`${grupoId}|${hoy}`];
    localStorage.setItem(llave, JSON.stringify(limpio));
  } catch {
    // Sin almacenamiento solo vale durante esta visita.
  }
}

function EsqueletoHoy() {
  return (
    <div className="esqueleto-pila" aria-hidden="true">
      <span className="esqueleto esqueleto--bloque" />
      <div className="esqueleto-rejilla">
        <span className="esqueleto esqueleto--tarjeta" />
        <span className="esqueleto esqueleto--tarjeta" />
        <span className="esqueleto esqueleto--tarjeta" />
        <span className="esqueleto esqueleto--tarjeta" />
      </div>
      <span className="esqueleto esqueleto--bloque" />
    </div>
  );
}

const rutaGrupo = (id: string, sub = '') => `/docente/grupos/${encodeURIComponent(id)}${sub}`;

async function tareasPendientesGrupo(g: GrupoDoc): Promise<{ grupo: GrupoDoc; sinEntregar: number } | null> {
  try {
    const ninosGrupo = (await cargarNinos(g.id)).filter((n) => !n.archivado_en);
    if (ninosGrupo.length === 0) return null;
    const tareas = await cargarTareas(g.id, ninosGrupo.map((n) => n.id));
    if (!tareas) return null;
    const hoy = hoyCo();
    const sinEntregar = tareas
      .filter((t) => abierta(t, hoy))
      .reduce((acc, t) => {
        const hicieron = new Set(t.hicieron);
        return acc + ninosGrupo.filter((n) => !hicieron.has(n.id)).length;
      }, 0);
    return sinEntregar > 0 ? { grupo: g, sinEntregar } : null;
  } catch {
    return null;
  }
}

const hoyEscrito = () => {
  const t = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  return t.charAt(0).toUpperCase() + t.slice(1);
};

const MATERIAS_PROYECTAR = [
  { prefijo: 'matematicas', nombre: 'Matemáticas' },
  { prefijo: 'espanol', nombre: 'Español' },
  { prefijo: 'ingles', nombre: 'Inglés' },
] as const;

function otrasMateriasDelGrado(grupo: GrupoDoc): { id: string; nombre: string }[] {
  const num = gradoANumero(grupo.grado);
  if (num === null) return [];
  const propia = cartillaDeGrupo(grupo);
  return MATERIAS_PROYECTAR.map((m) => ({ id: `${m.prefijo}-${num}`, nombre: m.nombre })).filter(
    (m) => m.id !== propia,
  );
}

/** Ilustración SVG propia de cada carita de ánimo (sin emojis ni archivos externos). */
function CaritaAnimo({ tipo, tam = 22 }: { tipo: TipoAnimo; tam?: number }) {
  if (tipo === 'contento') {
    return (
      <svg width={tam} height={tam} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#e7f5ee" stroke="#1f6b4a" strokeWidth="2" />
        <circle cx="8.8" cy="9.5" r="1.4" fill="#1f6b4a" />
        <circle cx="15.2" cy="9.5" r="1.4" fill="#1f6b4a" />
        <path d="M8 14 Q12 18 16 14" fill="none" stroke="#1f6b4a" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (tipo === 'tranquilo') {
    return (
      <svg width={tam} height={tam} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#fff5e0" stroke="#8f5600" strokeWidth="2" />
        <circle cx="8.8" cy="9.5" r="1.4" fill="#8f5600" />
        <circle cx="15.2" cy="9.5" r="1.4" fill="#8f5600" />
        <line x1="8.5" y1="15" x2="15.5" y2="15" stroke="#8f5600" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width={tam} height={tam} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#fdebf0" stroke="#b23c5e" strokeWidth="2" />
      <circle cx="8.8" cy="9.5" r="1.4" fill="#b23c5e" />
      <circle cx="15.2" cy="9.5" r="1.4" fill="#b23c5e" />
      <path d="M8.5 16.5 Q12 13.2 15.5 16.5" fill="none" stroke="#b23c5e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

type HojaActiva =
  | null
  | { tipo: 'nino'; id: string }
  | { tipo: 'timer' }
  | { tipo: 'equipos' }
  | { tipo: 'ruido' }
  | { tipo: 'turno' }
  | { tipo: 'tareas' }
  | { tipo: 'buzon' }
  | { tipo: 'goma'; nodo: NodoGuia }
  | { tipo: 'horario' }
  | { tipo: 'asistencia' }
  | { tipo: 'clase'; datos: DatosDetalleClase }
  | { tipo: 'planeacion'; plan: PlaneacionDia };

/** «hoy» es el inicio con los cuatro pasos; «clase» es el paso Dar clase, con las herramientas y los niños. */
export type VistaHoy = 'hoy' | 'clase';

/** En el celular Hoy no trae barra abajo: estos cuadros son el único camino, así que salen siempre, también sin grupo o sin internet. */
function PasosDocente() {
  return (
    <Cuadros nombre="Los pasos del docente">
      <Cuadro icono="planear" titulo="Planear" ruta="/docente/planear" />
      <Cuadro icono="materiales" titulo="Preparar" ruta="/docente/preparar" />
      <Cuadro icono="proyectar" titulo="Clase" ruta="/docente/clase" />
      <Cuadro icono="registro" titulo="Revisar" ruta="/docente/revisar" />
    </Cuadros>
  );
}

export function PanelHoy({ colegioId, sinRed, vista = 'hoy' }: { colegioId: string | null; sinRed: boolean; vista?: VistaHoy }) {
  useTitulo(vista === 'clase' ? 'Clase' : 'Hoy');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const colegio = useCarga(() => nombreColegio(colegioId).catch(() => null), `colegio-${colegioId ?? ''}`);
  const [minutosCortina, setMinutosCortina] = useState(minutosDesdeProyeccion);
  const [mostrarTrasCortina, setMostrarTrasCortina] = useState(false);

  const listaGrupos = grupos.datos ?? [];
  const grupoActivo = useGrupoElegido(listaGrupos);

  const ninosCarga = useCarga(
    () => (grupoActivo ? cargarNinos(grupoActivo.id) : Promise.resolve([] as Nino[])),
    `hoy-ninos-${grupoActivo?.id ?? 'ninguno'}`,
  );

  const ninosActivos = useMemo(
    () => (ninosCarga.datos ?? []).filter((n) => !n.archivado_en),
    [ninosCarga.datos],
  );

  // Si hay niños en el grupo y se proyectó hace poco desde este aparato, la cortina protege sus datos.
  if (minutosCortina !== null && !mostrarTrasCortina && ninosActivos.length > 0) {
    return (
      <Cortina
        motivo={
          minutosCortina === 0
            ? 'Hace menos de un minuto estaba proyectando desde este aparato.'
            : `Hace ${minutosCortina} ${minutosCortina === 1 ? 'minuto' : 'minutos'} estaba proyectando desde este aparato.`
        }
        onMostrar={() => setMostrarTrasCortina(true)}
        onInicio={() => navegar('/proyectar')}
        onTermine={() => {
          terminarClase();
          setMinutosCortina(null);
        }}
      />
    );
  }

  return (
    <HoyContenido
      colegio={colegio.datos ?? null}
      grupos={grupos}
      grupoActivo={grupoActivo}
      ninos={ninosActivos}
      vista={vista}
      sinRed={sinRed}
    />
  );
}

function HoyContenido({
  colegio,
  grupos,
  grupoActivo,
  ninos,
  vista,
  sinRed,
}: {
  colegio: string | null;
  grupos: ReturnType<typeof useCarga<GrupoDoc[]>>;
  grupoActivo: GrupoDoc | null;
  ninos: Nino[];
  vista: VistaHoy;
  sinRed: boolean;
}) {
  const cola = useCola();
  const timer = useTemporizador(180);
  const cuadriculaRef = useRef<HTMLDivElement>(null);
  const { grados: gradosGrupo, esMulti } = useGradosGrupo(grupoActivo);

  const [hoja, setHoja] = useState<HojaActiva>(null);
  const [proyectorTab, setProyectorTab] = useState<TabProyectorHoy | null>(null);
  const [filtro, setFiltro] = useState<'todos' | 'sin-animo' | 'apoyo'>(() => (vista === 'clase' && location.search.includes('animo') ? 'sin-animo' : 'todos'));
  const [animarNino, setAnimarNino] = useState<string | null>(null);
  const [avisoAnimo, setAvisoAnimo] = useState<string>();
  const [busqueda, setBusqueda] = useState('');
  const [animoLocal, setAnimoLocal] = useState<Record<string, TipoAnimo>>({});
  const [modoCuadricula, setModoCuadricula] = useState<'normal' | 'varios'>('normal');
  const [elegidos, setElegidos] = useState<string[]>([]);
  const [ausentes, setAusentes] = useState<string[]>(() => (grupoActivo ? leerListaDia(LLAVE_AUSENTES, grupoActivo.id) : []));
  const [asistenciaHoy, setAsistenciaHoy] = useState<Record<string, EstadoAsistencia>>({});
  const [asistenciaTomada, setAsistenciaTomada] = useState(false);
  const [avisosAusencia, setAvisosAusencia] = useState<Record<string, string>>({});
  const [pasaronTurno, setPasaronTurno] = useState<string[]>(() => (grupoActivo ? leerListaDia(LLAVE_TURNO, grupoActivo.id) : []));
  const [equiposRecientes, setEquiposRecientes] = useState<Nino[][]>([]);
  const [marcandoClase, setMarcandoClase] = useState(false);
  const [avisoClase, setAvisoClase] = useState<{ texto: string; anterior?: PlanTema; error?: boolean } | null>(null);
  const [horarioBloques, setHorarioBloques] = useState<BloqueClase[]>(() => cargarHorarioClases());
  const [versionPlan, setVersionPlan] = useState(0);

  // Guía de Goma, índice de temas y catálogo de juegos (sin internet si está en caché)
  const [guia, setGuia] = useState<Guia | null>(null);
  const [temasIndice, setTemasIndice] = useState<EntradaTema[]>([]);
  const [mapaJuegos, setMapaJuegos] = useState<Map<string, string>>(() => new Map());
  useEffect(() => {
    let vivo = true;
    cargarGuia().then((g) => vivo && setGuia(g), () => undefined);
    cargarIndice().then((idx) => vivo && setTemasIndice(idx.temas), () => undefined);
    cargarSala()
      .then((cs) => {
        if (!vivo) return;
        const m = new Map<string, string>();
        for (const c of cs) for (const j of c.juegos) m.set(j.id, j.titulo);
        setMapaJuegos(m);
      })
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, []);

  const ajustesCarga = useCarga(() => misAjustes().catch(() => []), 'mis-ajustes');
  const claseCarga = useCarga(
    () => (grupoActivo ? proximaDelGrupo(grupoActivo).catch(() => null) : Promise.resolve(null)),
    `hoy-clase-${grupoActivo?.id ?? 'ninguno'}`,
  );

  const resumenCarga = useCarga(
    () => (grupoActivo ? cargarResumenHoy(grupoActivo, ninos) : Promise.resolve(null)),
    `hoy-resumen-${grupoActivo?.id ?? 'ninguno'}-${ninos.length}`,
  );

  const [avisoAsistencia, setAvisoAsistencia] = useState<string | null>(null);
  useEffect(() => setAvisoAsistencia(null), [grupoActivo?.id]);
  const listaGrupos = grupos.datos ?? [];
  const otrosGrupos = useMemo(
    () => (vista === 'hoy' && grupoActivo && listaGrupos.length >= 2 ? listaGrupos.filter((g) => g.id !== grupoActivo.id) : []),
    [vista, grupoActivo, listaGrupos],
  );
  const otrosGruposKey = otrosGrupos.map((g) => g.id).join(',');
  const otrosTareasClave = `hoy-otros-tareas-${vista}-${grupoActivo?.id ?? 'ninguno'}-${otrosGruposKey}`;
  const otrosTareasCarga = useCarga(
    async () => {
      if (otrosGrupos.length === 0) return { para: otrosTareasClave, items: [] as { grupo: GrupoDoc; sinEntregar: number }[] };
      const resultados = await Promise.all(otrosGrupos.map(tareasPendientesGrupo));
      return {
        para: otrosTareasClave,
        items: resultados.filter((x): x is { grupo: GrupoDoc; sinEntregar: number } => x !== null),
      };
    },
    otrosTareasClave,
  );
  const otrosTareas = otrosTareasCarga.datos?.para === otrosTareasClave ? otrosTareasCarga.datos.items : [];

  // Reinicia estados locales por grupo y carga asistencia/turnos del día (nube + respaldo local).
  useEffect(() => {
    setAnimoLocal({});
    setAvisoAnimo(undefined);
    setFiltro(vista === 'clase' && location.search.includes('animo') ? 'sin-animo' : 'todos');
    setModoCuadricula('normal');
    setElegidos([]);
    setEquiposRecientes([]);
    setAvisoClase(null);
    const localAus = grupoActivo ? leerListaDia(LLAVE_AUSENTES, grupoActivo.id) : [];
    setAusentes(localAus);
    setAsistenciaHoy(Object.fromEntries(localAus.map((id) => [id, 'ausente' as const])));
    setAsistenciaTomada(localAus.length > 0);
    setPasaronTurno(grupoActivo ? leerListaDia(LLAVE_TURNO, grupoActivo.id) : []);
    setAvisosAusencia({});

    if (!grupoActivo) return;
    let vivo = true;
    void cargarAvisosAusencia(grupoActivo.id).then((a) => vivo && setAvisosAusencia(a));
    cargarAsistenciaDia(grupoActivo.id)
      .then((res) => {
        if (!vivo) return;
        if (Object.keys(res.porNino).length > 0) {
          setAsistenciaHoy(res.porNino);
          setAsistenciaTomada(true);
          const faltaron = Object.entries(res.porNino)
            .filter(([, est]) => est === 'ausente' || est === 'excusa')
            .map(([id]) => id);
          setAusentes(faltaron);
          guardarListaDia(LLAVE_AUSENTES, grupoActivo.id, faltaron);
        }
      })
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, [grupoActivo?.id]);

  // Desde lo pendiente de Hoy se llega a los niños sin registro de ánimo.
  useEffect(() => {
    if (vista === 'clase' && ninos.length > 0 && location.search.includes('animo')) cuadriculaRef.current?.scrollIntoView();
  }, [vista, ninos.length]);

  // Cierra hoja modal con Escape.
  useEffect(() => {
    if (!hoja) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHoja(null);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [hoja]);

  const resumen: ResumenHoyGrupo | null = resumenCarga.datos ?? null;

  // Ánimo efectivo por niño (nube + cambios recientes en esta visita)
  const animoPorNino = useMemo(
    () => ({ ...(resumen?.animo.porNino ?? {}), ...animoLocal }),
    [resumen?.animo.porNino, animoLocal],
  );

  // Estelas del día por niño (base + cola local no deshecha de hoy)
  const hoyInicio = useMemo(() => Date.now() - 24 * 3600e3, []);
  const estelasPorNino = useMemo(() => {
    const mapa: Record<string, number> = {};
    for (const [id, info] of Object.entries(resumen?.estelasHoy ?? {})) {
      mapa[id] = info.total;
    }
    for (const a of cola.acciones) {
      if (a.creado >= hoyInicio) {
        for (const id of a.ninos) {
          mapa[id] = (mapa[id] ?? 0) + 1;
        }
      }
    }
    return mapa;
  }, [resumen?.estelasHoy, cola.acciones, hoyInicio]);

  const totalEstelasHoy = useMemo(
    () => Object.values(estelasPorNino).reduce((acc, v) => acc + v, 0),
    [estelasPorNino],
  );

  const ausentesSet = useMemo(() => new Set(ausentes), [ausentes]);
  const ninosPresentes = useMemo(() => ninos.filter((n) => !ausentesSet.has(n.id)), [ninos, ausentesSet]);

  const marcadosAnimo = useMemo(
    () => ninosPresentes.filter((n) => Boolean(animoPorNino[n.id])).length,
    [ninosPresentes, animoPorNino],
  );
  const sinAnimoCount = Math.max(0, ninosPresentes.length - marcadosAnimo);
  const apoyoCount = useMemo(
    () => ninosPresentes.filter((n) => animoPorNino[n.id] === 'apoyo').length,
    [ninosPresentes, animoPorNino],
  );

  const totalTareasSinHacer = useMemo(() => {
    if (!resumen?.tareasAbiertas) return 0;
    return resumen.tareasAbiertas.reduce((acc, t) => acc + t.faltan.length, 0);
  }, [resumen?.tareasAbiertas]);

  const totalBuzonPendiente = resumen?.buzonPendiente?.length ?? 0;

  // Reloj para los avisos de deshacer (5 segundos)
  const hayPorDeshacer = cola.acciones.some((a) => a.listoEn > Date.now());
  const ahora = useAhora(hayPorDeshacer);
  const mapaNombres = useMemo(() => new Map(ninos.map((n) => [n.id, n.apodo])), [ninos]);
  const avisosDeshacer = cola.acciones
    .filter((a) => a.listoEn > ahora && a.ninos.some((id) => mapaNombres.has(id)))
    .slice(-3)
    .reverse();

  // Marcar carita de ánimo (privada del profe)
  const marcarAnimo = async (nino: Nino, valor: TipoAnimo) => {
    if (!grupoActivo) return;
    setAnimoLocal((prev) => ({ ...prev, [nino.id]: valor }));
    try {
      const r = await registrarAnimoHoy(grupoActivo.id, nino.id, valor);
      if (r.falta022) {
        setAvisoAnimo('El registro de ánimo en la nube se activa con la próxima actualización, así que por ahora se guarda en este aparato durante la jornada.');
      } else {
        setAvisoAnimo(undefined);
      }
    } catch (e) {
      setAvisoAnimo(textoAccion(e));
    }
  };

  // Entregar cualquiera de las 4 estelas/calcomanías a uno o varios niños (con deshacer de 5 s)
  const entregarVarios = (ids: string[], motivo: Motivo) => {
    if (!grupoActivo || !ids.length) return;
    darEstrellas(ids, motivo, cartillaDeGrupo(grupoActivo));
    if (ids.length === 1) {
      setAnimarNino(ids[0]);
      window.setTimeout(() => setAnimarNino((id) => (id === ids[0] ? null : id)), 500);
    }
  };

  const entregarEstela = (nino: Nino, motivo: Motivo) => {
    entregarVarios([nino.id], motivo);
    setHoja(null);
  };

  const guardarAsistenciaHoy = (nuevoMapa: Record<string, EstadoAsistencia>) => {
    if (!grupoActivo) return;
    setAsistenciaHoy(nuevoMapa);
    setAsistenciaTomada(true);

    const faltaron = ninos
      .filter((n) => {
        const e = nuevoMapa[n.id] ?? 'presente';
        return e === 'ausente' || e === 'excusa';
      })
      .map((n) => n.id);
    setAusentes(faltaron);
    guardarListaDia(LLAVE_AUSENTES, grupoActivo.id, faltaron);

    const marcas: MarcaAsistencia[] = ninos.map((n) => ({
      estudiante: n.id,
      estado: nuevoMapa[n.id] ?? 'presente',
    }));
    // Si no llegó a la nube, el docente lo sabe; si llegó, el botón ya muestra que está tomada.
    void guardarAsistenciaDia(grupoActivo.id, hoyCo(), marcas)
      .then((r) =>
        setAvisoAsistencia(
          r.falta024
            ? 'La asistencia en la nube se activa con la próxima actualización; mientras tanto se guarda en este aparato.'
            : !r.enNube
              ? 'Sin señal: la asistencia quedó guardada en este aparato y sube sola cuando vuelva internet.'
              : null,
        ),
      )
      .catch((e) => setAvisoAsistencia(textoAccion(e)));
  };

  const registrarPasoTurno = (id: string) => {
    if (!grupoActivo) return;
    setPasaronTurno((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      guardarListaDia(LLAVE_TURNO, grupoActivo.id, next);
      return next;
    });
  };

  const reiniciarRondaTurno = () => {
    if (!grupoActivo) return;
    setPasaronTurno([]);
    guardarListaDia(LLAVE_TURNO, grupoActivo.id, []);
  };

  const alternarElegido = (id: string) => {
    setElegidos((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const abrirProyector = (tab: TabProyectorHoy) => {
    marcarProyectando();
    setHoja(null);
    setProyectorTab(tab);
  };

  const cerrarProyector = () => {
    terminarClase();
    setProyectorTab(null);
  };

  // Resultados del buscador único (sin internet)
  const resultadosBusqueda = useMemo(() => {
    const q = normalizarTexto(busqueda.trim());
    if (!q) return [];
    const items: (
      | { tipo: 'nino'; id: string; titulo: string; tag: string; pelota: string }
      | { tipo: 'herr'; id: 'timer' | 'equipos' | 'ruido' | 'turno'; titulo: string; tag: string }
      | { tipo: 'tema'; id: string; titulo: string; tag: string }
      | { tipo: 'goma'; id: string; titulo: string; tag: string; nodo: NodoGuia }
    )[] = [];

    for (const n of ninos) {
      if (normalizarTexto(n.apodo).includes(q)) {
        items.push({ tipo: 'nino', id: n.id, titulo: n.apodo, tag: 'Niño', pelota: iconoPelota(pelotaDe(n.pelota)) });
      }
    }
    const herramientas: { id: 'timer' | 'equipos' | 'ruido' | 'turno'; titulo: string; claves: string }[] = [
      { id: 'timer', titulo: 'Temporizador con Goma', claves: 'temporizador reloj tiempo minutos alarma' },
      { id: 'equipos', titulo: 'Armar equipos al azar', claves: 'equipos grupos azar mezclar parejas' },
      { id: 'ruido', titulo: 'Medidor de ruido', claves: 'ruido silencio microfono volumen voz' },
      { id: 'turno', titulo: 'Tu turno', claves: 'turno participar elegir azar compa' },
    ];
    for (const h of herramientas) {
      if (normalizarTexto(`${h.titulo} ${h.claves}`).includes(q)) {
        items.push({ tipo: 'herr', id: h.id, titulo: h.titulo, tag: 'Herramienta' });
      }
    }
    for (const t of temasIndice) {
      if (normalizarTexto(`${t.nombre} ${t.titulo}`).includes(q)) {
        items.push({ tipo: 'tema', id: t.id, titulo: t.nombre, tag: 'Tema' });
      }
    }
    if (guia) {
      for (const id of buscarGuia(guia, busqueda).slice(0, 3)) {
        const nodo = guia.nodos[id];
        if (nodo) items.push({ tipo: 'goma', id, titulo: nodo.pregunta, tag: 'Guía de Goma', nodo });
      }
    }
    return items.slice(0, 8);
  }, [busqueda, ninos, temasIndice, guia]);

  // Aviso único de Goma del día
  const fraseDelDia = useMemo(() => {
    if (!guia?.frases.length) return null;
    const dia = Math.floor(Date.parse(`${hoyCo()}T00:00:00Z`) / 86_400_000);
    return guia.frases[dia % guia.frases.length];
  }, [guia]);

  const ninosFiltrados = useMemo(() => {
    const base = ninos.filter((n) => {
      if (filtro === 'sin-animo') return !ausentesSet.has(n.id) && !animoPorNino[n.id];
      if (filtro === 'apoyo') return !ausentesSet.has(n.id) && animoPorNino[n.id] === 'apoyo';
      return true;
    });
    // Presentes primero y ausentes al final, manteniendo orden original dentro de cada grupo.
    return [...base.filter((n) => !ausentesSet.has(n.id)), ...base.filter((n) => ausentesSet.has(n.id))];
  }, [ninos, filtro, animoPorNino, ausentesSet]);

  const clase = claseCarga.datos ?? null;

  const ahoraCo = ahoraColombia();
  const hoyIso = hoyCo();
  const bloquesHoy = useMemo(
    () => clasesDelDia(horarioBloques, ahoraCo.diaSemana),
    [horarioBloques, ahoraCo.diaSemana],
  );
  const bloqueActual = useMemo(
    () => bloqueSiguiente(bloquesHoy, ahoraCo),
    [bloquesHoy, ahoraCo.diaSemana, ahoraCo.minutos],
  );

  const abrirDetalleDeBloque = (bloque: BloqueClase) => {
    const grp = listaGrupos.find((g) => g.id === bloque.grupoId) ?? grupoActivo;
    if (!grp) return;
    const mismaMateria = clase && grp.id === grupoActivo?.id && clase.materiaClave === bloque.materia;
    const datos: DatosDetalleClase = {
      grupo: grp,
      materia: bloque.materia,
      fecha: hoyIso,
      horaTexto: rangoHoraCorto(bloque.inicio, bloque.fin),
      temaId: mismaMateria ? clase.id : null,
      temaNombre: mismaMateria ? clase.nombre : `${MATERIAS_INFO[bloque.materia].nombre} · Clase de hoy`,
      temaTitulo: mismaMateria ? clase.titulo : grp.nombre,
      cartillaId: mismaMateria ? clase.cartilla : cartillaDeGrupo(grp),
      unidad: mismaMateria ? clase.unidad : undefined,
      actividades: mismaMateria ? clase.clases : [],
      juego: mismaMateria ? clase.juego : null,
      ficha: mismaMateria ? clase.ficha : null,
      puedeMarcarDada: Boolean(mismaMateria && clase.fila?.estado !== 'hecho'),
    };
    setHoja({ tipo: 'clase', datos });
  };

  const abrirDetalleSiguiente = () => {
    if (bloqueActual) {
      abrirDetalleDeBloque(bloqueActual);
      return;
    }
    if (!grupoActivo) return;
    const materiaClave: ClaveMateria = clase?.materiaClave ?? claveMateria(cartillaDeGrupo(grupoActivo)) ?? 'matematicas';
    const horaTexto = clase?.proxima
      ? `${diaDeClase(clase.proxima.fecha)} · Clase ${clase.proxima.clase}`
      : 'Jornada de hoy';
    setHoja({
      tipo: 'clase',
      datos: {
        grupo: grupoActivo,
        materia: materiaClave,
        fecha: hoyIso,
        horaTexto,
        temaId: clase?.id ?? null,
        temaNombre: clase?.nombre ?? `${MATERIAS_INFO[materiaClave].nombre} · Clase de hoy`,
        temaTitulo: clase?.titulo ?? grupoActivo.nombre,
        cartillaId: clase?.cartilla ?? cartillaDeGrupo(grupoActivo),
        unidad: clase?.unidad,
        actividades: clase?.clases ?? [],
        juego: clase?.juego ?? null,
        ficha: clase?.ficha ?? null,
        puedeMarcarDada: Boolean(clase && clase.fila?.estado !== 'hecho'),
      },
    });
  };

  // Lo que falta por hacer, del más urgente al que puede esperar (la asistencia ya tiene su botón arriba).
  const pendientesHoy: PendienteHoy[] = [];
  const ajustes = ajustesCarga.datos ?? [];
  const marcaGrupoActivo =
    listaGrupos.length >= 2 && grupoActivo
      ? { nombre: grupoActivo.nombre, color: colorDeGrupo(grupoActivo.id, listaGrupos) }
      : undefined;
  if (ajustes.length > 0)
    pendientesHoy.push({
      id: 'ajustes',
      icono: 'planear',
      texto: ajustes.length === 1 ? '1 planeación con ajustes' : `${ajustes.length} planeaciones con ajustes`,
      alTocar: () => navegar(ajustes.length === 1 ? `/docente/planear/armar/${ajustes[0].planeacion_id}` : '/docente/planear/armar'),
    });
  if (totalBuzonPendiente > 0)
    pendientesHoy.push({
      id: 'buzon',
      icono: 'buzon',
      texto: totalBuzonPendiente === 1 ? '1 mensaje por responder' : `${totalBuzonPendiente} mensajes por responder`,
      alTocar: () => setHoja({ tipo: 'buzon' }),
    });
  if (totalTareasSinHacer > 0)
    pendientesHoy.push({
      id: 'tareas',
      icono: 'mochila',
      texto: totalTareasSinHacer === 1 ? '1 tarea sin entregar' : `${totalTareasSinHacer} tareas sin entregar`,
      grupo: marcaGrupoActivo,
      alTocar: () => setHoja({ tipo: 'tareas' }),
    });
  if (sinAnimoCount > 0)
    pendientesHoy.push({
      id: 'animo',
      icono: 'animo',
      texto: sinAnimoCount === 1 ? '1 niño sin registro de ánimo' : `${sinAnimoCount} niños sin registro de ánimo`,
      grupo: marcaGrupoActivo,
      alTocar: () => navegar('/docente/clase?animo=1'),
    });
  for (const otro of otrosTareas) {
    if (otro.grupo.id === grupoActivo?.id) continue;
    pendientesHoy.push({
      id: `tareas-${otro.grupo.id}`,
      icono: 'mochila',
      texto: otro.sinEntregar === 1 ? '1 tarea sin entregar' : `${otro.sinEntregar} tareas sin entregar`,
      grupo: { nombre: otro.grupo.nombre, color: colorDeGrupo(otro.grupo.id, listaGrupos) },
      alTocar: () => {
        elegirGrupo(otro.grupo);
        navegar(rutaGrupo(otro.grupo.id, '/tareas'));
      },
    });
  }
  const materiaHero: ClaveMateria =
    bloqueActual?.materia ?? clase?.materiaClave ?? (grupoActivo ? claveMateria(cartillaDeGrupo(grupoActivo)) : undefined) ?? 'matematicas';
  const grupoHeroNombre = bloqueActual?.grupoNombre ?? grupoActivo?.nombre ?? 'Mi grupo';
  const horaHeroTexto = bloqueActual
    ? rangoHoraCorto(bloqueActual.inicio, bloqueActual.fin)
    : clase?.proxima
      ? `${diaDeClase(clase.proxima.fecha)} · Clase ${clase.proxima.clase}`
      : 'Hoy';
  const temaHoyClase =
    bloqueActual && !(clase && bloqueActual.grupoId === grupoActivo?.id && clase.materiaClave === bloqueActual.materia)
      ? `${MATERIAS_INFO[bloqueActual.materia].nombre} · ${bloqueActual.grupoNombre}`
      : (clase?.nombre ?? `${MATERIAS_INFO[materiaHero].nombre} · ${grupoHeroNombre}`);
  // Referencia silenciosa a versionPlan para refrescar badges de "planeación lista" al guardar.
  void versionPlan;

  const marcarClaseDada = async () => {
    if (!grupoActivo || !clase) return;
    if (sinRed) {
      setAvisoClase({ texto: 'No hay conexión, así que marque la clase como dada cuando vuelva la señal.', error: true });
      return;
    }
    const cartilla = cartillaDeGrupo(grupoActivo);
    const anterior: PlanTema = clase.fila ?? {
      grupo_id: grupoActivo.id,
      cartilla_id: cartilla,
      tema_id: clase.id,
      clase1: hoyCo(),
      clase2: null,
      estado: estadoPorFechas(hoyCo()),
    };
    setMarcandoClase(true);
    setAvisoClase(null);
    try {
      await guardarPlan({
        ...anterior,
        clase1: anterior.clase1 ?? hoyCo(),
        estado: 'hecho',
      });
      setAvisoClase({ texto: `«${clase.nombre}» quedó marcada como dada.`, anterior });
      claseCarga.recargar();
    } catch (e) {
      setAvisoClase({ texto: textoAccion(e), error: true });
    } finally {
      setMarcandoClase(false);
    }
  };

  const deshacerClaseDada = async (anterior: PlanTema) => {
    if (sinRed) {
      setAvisoClase({ texto: 'No hay conexión para deshacer el cambio en este momento.', error: true });
      return;
    }
    setMarcandoClase(true);
    try {
      await guardarPlan(anterior);
      setAvisoClase({ texto: 'La clase volvió a quedar pendiente.' });
      claseCarga.recargar();
    } catch (e) {
      setAvisoClase({ texto: textoAccion(e), error: true });
    } finally {
      setMarcandoClase(false);
    }
  };

  const otrasMaterias = useMemo(
    () => (grupoActivo ? otrasMateriasDelGrado(grupoActivo) : []),
    [grupoActivo],
  );

  const proyectarOtraMateria = (cartillaId: string) => {
    elegirCartillaMateriales(cartillaId);
    marcarProyectando();
    navegar(`/proyectar?cartilla=${encodeURIComponent(cartillaId)}`);
  };

  const datosProyector: DatosClaseProyector | null = clase
    ? {
        id: clase.id,
        cartilla: clase.cartilla,
        nombre: clase.nombre,
        titulo: clase.titulo,
        subtitulo: clase.proxima ? `${diaDeClase(clase.proxima.fecha)} · Clase ${clase.proxima.clase}` : clase.materia,
        personaje: clase.personaje,
      }
    : null;

  const sinGrupos = grupos.datos !== undefined && listaGrupos.length === 0;
  const sin022Animo = resumen !== null && !resumen.animo.activoEnNube;

  return (
    <>
      <Titulo
        titulo={vista === 'clase' ? 'Clase' : 'Hoy'}
        sobre={vista === 'clase' ? undefined : colegio ? `${hoyEscrito()} · ${colegio}` : hoyEscrito()}
        fin={
          grupoActivo && listaGrupos.length === 1 ? (
            <Enlace ruta={rutaGrupo(grupoActivo.id)} className="titulo__fin">
              <Icono nombre="grupos" tam={22} />
              {grupoActivo.nombre}
            </Enlace>
          ) : undefined
        }
      />

      <ElegirGrupo grupos={listaGrupos} actual={grupoActivo} />

      {/* La clase que sigue y la asistencia: lo primero en Hoy y en Dar clase */}
      {grupoActivo && (
        <div className="hoy-ahora">
          <section
                      className="hoy-sigue"
                      data-materia={materiaHero}
                      aria-label={vista === 'clase' ? 'Proyectar la clase' : 'Sigue ahora'}
                    >
                      <button
                        type="button"
                        className="hoy-sigue__tarjeta"
                        onClick={abrirDetalleSiguiente}
                      >
                        {vista === 'clase' ? (
                          <>
                            <div className="hoy-sigue__izq">
                              <span className="hoy-sigue__etiqueta">{grupoHeroNombre}</span>
                              <div className="hoy-sigue__meta">
                                <strong className="hoy-sigue__grupo">Proyectar la clase</strong>
                                <EtiquetaMateria materia={materiaHero} />
                              </div>
                              <p className="hoy-sigue__hora">{temaHoyClase}</p>
                            </div>
                            <span className="hoy-sigue__cta">
                              <span className="boton boton--primario hoy-sigue__btn">
                                <Icono nombre="proyectar" />
                                Abrir
                              </span>
                            </span>
                          </>
                        ) : (
                          <>
                            <div className="hoy-sigue__izq">
                              <span className="hoy-sigue__etiqueta">Sigue ahora</span>
                              <div className="hoy-sigue__meta">
                                <strong className="hoy-sigue__grupo">{grupoHeroNombre}</strong>
                                <EtiquetaMateria materia={materiaHero} />
                              </div>
                              <p className="hoy-sigue__hora">{horaHeroTexto}</p>
                            </div>
                            <span className="hoy-sigue__cta">
                              <span className="boton boton--primario hoy-sigue__btn">
                                <Icono nombre="proyectar" />
                                Abrir clase
                              </span>
                            </span>
                          </>
                        )}
                      </button>
                      {avisoClase && (
                        <p
                          className={`mensaje ${avisoClase.error ? 'mensaje--error' : 'mensaje--ok'}`}
                          role={avisoClase.error ? 'alert' : 'status'}
                        >
                          {avisoClase.texto}{' '}
                          {avisoClase.anterior && !sinRed && (
                            <Boton variante="texto" onClick={() => void deshacerClaseDada(avisoClase.anterior!)}>
                              Deshacer
                            </Boton>
                          )}
                        </p>
                      )}
                    </section>
          {vista === 'hoy' ? (
            <BotonAsistencia ninos={ninos.length} faltaron={ausentes.length} tomada={asistenciaTomada} avisos={ninos.filter((n) => avisosAusencia[n.id]).length} alTocar={() => setHoja({ tipo: 'asistencia' })} />
          ) : (
            <div className="clase-accesos">
              <BotonAsistencia ninos={ninos.length} faltaron={ausentes.length} tomada={asistenciaTomada} avisos={ninos.filter((n) => avisosAusencia[n.id]).length} alTocar={() => setHoja({ tipo: 'asistencia' })} />
              <Enlace ruta="/proyectar" className="hoy-asistir">
                <span className="hoy-rapido__ico" aria-hidden="true">
                  <Icono nombre="proyectar" tam={30} />
                </span>
                <span>
                  <strong>Otro tema</strong>
                  <span className="hoy-rapido__detalle">Elegir y proyectar</span>
                </span>
              </Enlace>
              <Enlace ruta="/docente/juegos/aula" className="hoy-asistir">
                <span className="hoy-rapido__ico" aria-hidden="true">
                  <Icono nombre="juegos" tam={30} />
                </span>
                <span>
                  <strong>Juegos en el aula</strong>
                  <span className="hoy-rapido__detalle">Todo el salón</span>
                </span>
              </Enlace>
            </div>
          )}
          {avisoAsistencia && (
            <p className="meta" role="status">
              {avisoAsistencia}
            </p>
          )}
        </div>
      )}

      {vista === 'hoy' && !sinGrupos && (
        <>
          {grupoActivo && (
            <PendientesHoy
              key={grupoActivo.id}
              pendientes={resumen ? pendientesHoy : null}
            />
          )}
          <PasosDocente />
        </>
      )}

      {/* Buscador único compacto sin internet */}
      {vista === 'hoy' && listaGrupos.length > 0 && (
        <div className="hoy-buscador">
          <div className="hoy-buscador__caja">
            <Icono nombre="buscar" />
            <input
              type="search"
              className="hoy-buscador__input"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar niño, tema, herramienta o duda…"
              aria-label="Buscador único de niños, temas, herramientas o guía de Goma"
            />
            {busqueda && (
              <button
                type="button"
                className="hoy-buscador__limpiar"
                aria-label="Borrar búsqueda"
                onClick={() => setBusqueda('')}
              >
                <Icono nombre="cerrar" tam={18} />
              </button>
            )}
          </div>
          {busqueda.trim() && (
            <div className="hoy-buscador__resultados" role="listbox" aria-label="Resultados de búsqueda">
              {resultadosBusqueda.length === 0 ? (
                <p className="hoy-buscador__vacio">
                  No encontramos resultados para «{busqueda.trim()}», así que pruebe con el primer nombre de un niño, un tema o la palabra «equipos».
                </p>
              ) : (
                resultadosBusqueda.map((it) => (
                  <button
                    key={`${it.tipo}-${it.id}`}
                    type="button"
                    className="hoy-buscador__item"
                    onClick={() => {
                      setBusqueda('');
                      if (it.tipo === 'nino') setHoja({ tipo: 'nino', id: it.id });
                      else if (it.tipo === 'herr') setHoja({ tipo: it.id });
                      else if (it.tipo === 'tema') navegar(`/docente/planear/${encodeURIComponent(it.id)}`);
                      else setHoja({ tipo: 'goma', nodo: it.nodo });
                    }}
                  >
                    {it.tipo === 'nino' && <img src={it.pelota} alt="" width="30" height="30" />}
                    <span>{it.titulo}</span>
                    <span className="hoy-buscador__tag">{it.tag}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {sinGrupos && vista === 'clase' && (
        <Cuadros nombre="Sin grupo todavía">
          <Cuadro icono="proyectar" titulo="Proyectar" ruta="/proyectar" />
          <Cuadro icono="juegos" titulo="Juegos en el aula" ruta="/docente/juegos/aula" />
          <Cuadro icono="grupos" titulo="Crear grupo" ruta="/docente/grupos" />
        </Cuadros>
      )}

      <div className={sinGrupos || vista === 'clase' ? 'hoy-tablero hoy-tablero--sin-grupos' : 'hoy-tablero'}>
        {!sinGrupos && vista === 'hoy' && (
          <aside className={bloquesHoy.length ? 'hoy-dia' : 'hoy-dia hoy-dia--sin-horario'} aria-label="Su día">
            <div className="hoy-dia__cabeza">
              <div>
                <h2 className="h3">Su día</h2>
                <p className="meta">{bloquesHoy.length > 0 ? `${bloquesHoy.length} ${bloquesHoy.length === 1 ? 'clase hoy' : 'clases hoy'}` : 'Sin horario aún'}</p>
              </div>
              {bloquesHoy.length > 0 && (
                <button type="button" className="hoy-dia__editar" onClick={() => setHoja({ tipo: 'horario' })}>
                  Editar horario
                </button>
              )}
            </div>

            {bloquesHoy.length === 0 ? (
              <div className="hoy-dia__vacio">
                <p className="meta">
                  {horarioBloques.length === 0
                    ? 'Escriba su horario semanal una vez para ver aquí sus clases del día en orden.'
                    : 'No tiene clases programadas para hoy en su horario.'}
                </p>
                <Boton variante="secundario" icono="calendario" ancho onClick={() => setHoja({ tipo: 'horario' })}>
                  {horarioBloques.length === 0 ? 'Crear horario' : 'Editar horario'}
                </Boton>
              </div>
            ) : (
              <ol className="hoy-dia__linea">
                {bloquesHoy.map((b) => {
                  const est = estadoBloque(b, ahoraCo);
                  const grpId = b.grupoId || grupoActivo?.id || '';
                  const lista = grpId ? existePlaneacionDia(grpId, hoyIso, b.materia) : false;
                  return (
                    <li key={b.id}>
                      <button
                        type="button"
                        className={`hoy-dia__item hoy-dia__item--${est}`}
                        data-materia={b.materia}
                        onClick={() => abrirDetalleDeBloque(b)}
                      >
                        <span className="hoy-dia__punto" aria-hidden="true" />
                        <span className="hoy-dia__info">
                          <span className="hoy-dia__hora">{rangoHoraCorto(b.inicio, b.fin)}</span>
                          <strong className="hoy-dia__grupo">{b.grupoNombre}</strong>
                          <span className="hoy-dia__materia">{MATERIAS_INFO[b.materia].nombre}</span>
                          <span className={lista ? 'hoy-dia__plan hoy-dia__plan--lista' : 'hoy-dia__plan'}>
                            {lista ? 'Planeación lista' : 'Falta planear'}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </aside>
        )}

        <div className="hoy-principal">
          <Cargado carga={grupos} esqueleto={<EsqueletoHoy />}>
            {(lista) =>
              lista.length === 0 ? (
                <>
                <TableroWidgets label="Primeros pasos">
                  <Widget
                    cols={3}
                    ilustracion="grupo"
                    icono="grupos"
                    arteGrande
                    titulo="Cree su primer grupo"
                    linea="Reciba el código del salón, agregue a los niños con su primer nombre o apodo e imprima sus tarjetas."
                    pie={
                      <Boton variante="primario" icono="crear" ruta="/docente/grupos" ancho>
                        Cree su primer grupo
                      </Boton>
                    }
                  />
                  <Widget cols={3} icono="ayuda" titulo="Cómo empezar en 4 pasos" linea="Todo queda listo en menos de cinco minutos.">
                    <ol className="hoy-pasos-lista">
                      <li><strong>1.</strong> Cree su grupo</li>
                      <li><strong>2.</strong> Agregue a sus niños y marque las autorizaciones</li>
                      <li><strong>3.</strong> Imprima las tarjetas</li>
                      <li><strong>4.</strong> Prepare su primera clase</li>
                    </ol>
                    <div className="widget__pie">
                      <Boton variante="secundario" icono="ayuda" ruta="/docente/ayuda">
                        Abrir guía completa
                      </Boton>
                    </div>
                  </Widget>
                </TableroWidgets>
                {vista === 'hoy' && <PasosDocente />}
                </>
              ) : (
                grupoActivo && (
                  <>
                    {vista === 'hoy' && <CierreTema key={grupoActivo.id} grupo={grupoActivo} horario={horarioBloques} version={clase} alCambiar={claseCarga.recargar} />}

                    {vista === 'clase' && esMulti && (
                      <Panel titulo={`Multigrado · ${gradosGrupo.length} grados`}>
                        <ClaseMultigradoHoy
                          grupo={grupoActivo}
                          grados={gradosGrupo}
                          onProyectarBase={() => abrirProyector('clase')}
                          onMarcarClaseDada={clase ? () => void marcarClaseDada() : undefined}
                          marcandoClase={marcandoClase}
                          sinRed={sinRed}
                          avisoClase={avisoClase}
                          onDeshacerClase={(anterior) => void deshacerClaseDada(anterior)}
                        />
                      </Panel>
                    )}

                    {vista === 'hoy' && (
                      <div className="ciclo-fila">
                        <Boton icono="grupos" ruta={rutaGrupo(grupoActivo.id)}>
                          Mi grupo
                        </Boton>
                        <Boton icono="buzon" ruta="/docente/mi-dia">
                          Mensajes
                        </Boton>
                      </div>
                    )}

                    {cola.porSubir > 0 && (
                      <Panel filas>
                        <Fila
                          icono="subir"
                          titulo={`${cola.porSubir} ${cola.porSubir === 1 ? 'calcomanía' : 'calcomanías'} por subir`}
                          detalle="Se guardaron en este aparato y suben solas cuando vuelva la señal."
                        />
                      </Panel>
                    )}

                    {cola.rechazo && (
                      <p className="nota" role="alert">
                        {cola.rechazo}{' '}
                        <Boton variante="texto" onClick={olvidarRechazo}>
                          Entendido
                        </Boton>
                      </p>
                    )}

                    {vista === 'clase' && (
                    <>
                    {/* 3. Herramientas de aula como fila de íconos grandes */}
                    <section className="hoy-seccion" aria-label="Herramientas de aula">
                      <div className="hoy-seccion__cabeza">
                        <h2 className="h3">Herramientas de aula</h2>
                        <span className="hoy-etiqueta">Sin internet</span>
                      </div>
                      <div className="hoy-herramientas-fila">
                        <button type="button" className="hoy-herramienta" onClick={() => setHoja({ tipo: 'timer' })}>
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            <Icono nombre="reloj" tam={28} />
                          </span>
                          <span>Temporizador</span>
                        </button>
                        <button type="button" className="hoy-herramienta" onClick={() => setHoja({ tipo: 'equipos' })}>
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            <Icono nombre="grupos" tam={28} />
                          </span>
                          <span>Equipos</span>
                        </button>
                        <button type="button" className="hoy-herramienta" onClick={() => setHoja({ tipo: 'turno' })}>
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            <Icono nombre="azar" tam={28} />
                          </span>
                          <span>Sorteo</span>
                        </button>
                        <button type="button" className="hoy-herramienta" onClick={() => setHoja({ tipo: 'ruido' })}>
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            <Icono nombre="microfono" tam={28} />
                          </span>
                          <span>Medidor de ruido</span>
                        </button>
                        <button
                          type="button"
                          className="hoy-herramienta"
                          onClick={() => {
                            setModoCuadricula('varios');
                            cuadriculaRef.current?.scrollIntoView({ behavior: 'smooth' });
                          }}
                        >
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            <Icono nombre="estrella" tam={28} />
                          </span>
                          <span>Calcomanías</span>
                        </button>
                        <button
                          type="button"
                          className="hoy-herramienta"
                          onClick={() => {
                            setModoCuadricula('normal');
                            setFiltro('sin-animo');
                            cuadriculaRef.current?.scrollIntoView({ behavior: 'smooth' });
                          }}
                        >
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            <Icono nombre="animo" tam={28} />
                          </span>
                          <span>Ánimo</span>
                        </button>
                      </div>
                    </section>

                    {/* 4. Tres tiempos de la clase (inicio, desarrollo y cierre) */}
                    <section className="hoy-seccion" aria-label="Tres tiempos de la clase">
                      <div className="hoy-seccion__cabeza">
                        <h2 className="h3">Tres tiempos de la clase</h2>
                        {fraseDelDia && <span className="meta">{fraseDelDia.texto}</span>}
                      </div>
                      <TableroWidgets>
                        <Widget
                          cols={2}
                          materia={materiaHero}
                          icono="reproducir"
                          titulo="1. Inicio"
                          dato="10 min"
                          linea="Saludo con Goma y exploración con ejemplos cercanos."
                          alTocar={abrirDetalleSiguiente}
                        />
                        <Widget
                          cols={2}
                          materia={materiaHero}
                          icono="proyectar"
                          titulo="2. Desarrollo"
                          dato="25 min"
                          linea="Actividad en el proyector y práctica en equipos."
                          alTocar={abrirDetalleSiguiente}
                        />
                        <Widget
                          cols={2}
                          materia={materiaHero}
                          icono="estrella"
                          titulo="3. Cierre"
                          dato="10 min"
                          linea="Puesta en común y calcomanías del grupo."
                          alTocar={abrirDetalleSiguiente}
                        />
                      </TableroWidgets>
                    </section>

                    {/* 5. Calcomanías de hoy y cuadrícula del grupo */}
                    <div ref={cuadriculaRef}>
                      <Panel
                        titulo={`Calcomanías de hoy · ${totalEstelasHoy}`}
                        fin={
                          <span className="meta">
                            {ninosPresentes.length} {ninosPresentes.length === 1 ? 'presente' : 'presentes'}
                            {ausentes.length ? ` · ${ausentes.length} ${ausentes.length === 1 ? 'ausente' : 'ausentes'}` : ''}
                          </span>
                        }
                      >
                        {sin022Animo && (
                          <p className="nota" role="status">
                            El guardado en la nube del ánimo diario y las calcomanías nuevas se activa con la próxima actualización, pero mientras tanto puede registrar el ánimo de hoy en este aparato sin perder el resto del panel.
                          </p>
                        )}
                        {avisoAnimo && !sin022Animo && (
                          <p className="nota" role="status">
                            {avisoAnimo}
                          </p>
                        )}
                        {ninos.length === 0 ? (
                          <Vacio
                            titulo={`Todavía no hay niños en ${grupoActivo.nombre}`}
                            texto="Agregue los nombres o apodos en Grupo para ver aquí sus pelotas, marcar su ánimo y entregar calcomanías en un toque."
                          >
                            <Boton variante="primario" icono="crear" ruta={rutaGrupo(grupoActivo.id)}>
                              Agregar niños
                            </Boton>
                          </Vacio>
                        ) : (
                          <>
                            <div className="hoy-modos-grupo" role="group" aria-label="Acciones rápidas del salón">
                              <button
                                type="button"
                                className="hoy-chip"
                                aria-pressed={modoCuadricula === 'varios'}
                                onClick={() => {
                                  setModoCuadricula((m) => (m === 'varios' ? 'normal' : 'varios'));
                                  setElegidos([]);
                                }}
                              >
                                <Icono nombre="estrella" tam={18} />
                                {modoCuadricula === 'varios' ? 'Cancelar selección' : 'Calcomanía a varios'}
                              </button>
                            </div>

                            {modoCuadricula === 'varios' && (
                              <div className="hoy-seleccion-rapida" role="group" aria-label="Seleccionar grupo o equipo">
                                <button
                                  type="button"
                                  className="hoy-chip"
                                  aria-pressed={elegidos.length === ninosPresentes.length && ninosPresentes.length > 0}
                                  onClick={() =>
                                    setElegidos((prev) =>
                                      prev.length === ninosPresentes.length ? [] : ninosPresentes.map((n) => n.id),
                                    )
                                  }
                                >
                                  Todo el salón ({ninosPresentes.length})
                                </button>
                                {equiposRecientes.map((eq, i) => {
                                  const idsEq = eq.filter((x) => !ausentesSet.has(x.id)).map((x) => x.id);
                                  if (!idsEq.length) return null;
                                  const activo = idsEq.every((id) => elegidos.includes(id)) && elegidos.length === idsEq.length;
                                  return (
                                    <button
                                      key={i}
                                      type="button"
                                      className="hoy-chip"
                                      aria-pressed={activo}
                                      onClick={() => setElegidos(activo ? [] : idsEq)}
                                    >
                                      Equipo {i + 1} ({idsEq.length})
                                    </button>
                                  );
                                })}
                              </div>
                            )}

                            {modoCuadricula === 'normal' && (
                              <div className="hoy-filtros" role="group" aria-label="Filtrar lista del grupo">
                                <button
                                  type="button"
                                  className="hoy-chip"
                                  aria-pressed={filtro === 'todos'}
                                  onClick={() => setFiltro('todos')}
                                >
                                  Todos ({ninos.length})
                                </button>
                                <button
                                  type="button"
                                  className="hoy-chip"
                                  aria-pressed={filtro === 'sin-animo'}
                                  onClick={() => setFiltro('sin-animo')}
                                >
                                  Sin ánimo ({sinAnimoCount})
                                </button>
                                <button
                                  type="button"
                                  className="hoy-chip"
                                  aria-pressed={filtro === 'apoyo'}
                                  onClick={() => setFiltro('apoyo')}
                                >
                                  Necesita apoyo ({apoyoCount})
                                </button>
                              </div>
                            )}

                            {ninosFiltrados.length === 0 ? (
                              <div className="hoy-filtro-vacio">
                                <p className="meta">No hay niños en este filtro en este momento.</p>
                                <Boton variante="texto" onClick={() => setFiltro('todos')}>
                                  Ver todos los niños
                                </Boton>
                              </div>
                            ) : (
                              <div className="hoy-cuadricula" data-cuadricula-hoy="si">
                                {ninosFiltrados.map((n) => {
                                  const animo = animoPorNino[n.id];
                                  const est = estelasPorNino[n.id] ?? 0;
                                  const ausente = ausentesSet.has(n.id);
                                  const marcado = elegidos.includes(n.id);
                                  const alTocar = () => {
                                    if (modoCuadricula === 'varios') {
                                      if (!ausente) alternarElegido(n.id);
                                    } else {
                                      setHoja({ tipo: 'nino', id: n.id });
                                    }
                                  };
                                  return (
                                    <button
                                      key={n.id}
                                      type="button"
                                      disabled={modoCuadricula === 'varios' && ausente}
                                      aria-pressed={modoCuadricula === 'varios' ? marcado : undefined}
                                      className={`nino-pelota-card${animarNino === n.id ? ' nino-pelota-card--animar' : ''}${ausente ? ' nino-pelota-card--ausente' : ''}${marcado ? ' nino-pelota-card--marcado' : ''}`}
                                      aria-label={
                                        modoCuadricula === 'varios'
                                          ? `${n.apodo}, ${marcado ? 'seleccionado' : 'sin seleccionar'}`
                                          : `${n.apodo}, tocar para marcar ánimo o dar una calcomanía`
                                      }
                                      onClick={alTocar}
                                    >
                                      {marcado && (
                                        <span className="nino-pelota-card__marca" aria-hidden="true">
                                          <Icono nombre="marca" tam={14} />
                                        </span>
                                      )}
                                      {!marcado && est > 0 && (
                                        <span className="nino-pelota-card__estela" title={`${est} ${est === 1 ? 'calcomanía hoy' : 'calcomanías hoy'}`}>
                                          +{est}
                                        </span>
                                      )}
                                      {ausente ? (
                                        <span className="nino-pelota-card__ausente-tag">
                                          {asistenciaHoy[n.id] === 'excusa' ? 'Excusa' : 'Ausente'}
                                        </span>
                                      ) : animo ? (
                                        <span className="nino-pelota-card__animo" title={`Ánimo: ${NOMBRE_ANIMO[animo]}`}>
                                          <CaritaAnimo tipo={animo} tam={18} />
                                        </span>
                                      ) : (
                                        <span className="nino-pelota-card__animo nino-pelota-card__animo--pendiente" title="Sin ánimo marcado hoy" />
                                      )}
                                      <img
                                        className="nino-pelota-card__img"
                                        src={iconoPelota(pelotaDe(n.pelota))}
                                        alt=""
                                        width="48"
                                        height="48"
                                      />
                                      <span className="nino-pelota-card__nombre">{n.apodo}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                            {modoCuadricula === 'varios' && (
                              <div className="hoy-barra-varios" role="region" aria-label="Entregar calcomanía al grupo elegido">
                                <p className="hoy-barra-varios__cuenta">
                                  {elegidos.length === 0
                                    ? 'Elija a los niños, a un equipo o a todo el salón'
                                    : `${elegidos.length} ${elegidos.length === 1 ? 'niño elegido' : 'niños elegidos'}: toque la calcomanía`}
                                </p>
                                <div className="hoy-barra-varios__motivos">
                                  {(['participar', 'colaborar', 'buen_companero', 'superacion'] as const).map((m) => (
                                    <button
                                      key={m}
                                      type="button"
                                      className="hoy-barra-varios__btn"
                                      disabled={elegidos.length === 0}
                                      onClick={() => {
                                        entregarVarios(elegidos, m);
                                        setElegidos([]);
                                        setModoCuadricula('normal');
                                      }}
                                    >
                                      {NOMBRE_ESTELA[m]}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                            <p className="meta">
                              Las caritas de ánimo solo las ve usted en su celular y nunca aparecen cuando conecta el proyector.
                            </p>
                          </>
                        )}
                      </Panel>
                    </div>
                    </>
                    )}
                  </>
                )
              )
            }
          </Cargado>
        </div>
      </div>

      {/* Avisos flotantes de Deshacer (5 segundos) */}
      {avisosDeshacer.length > 0 && (
        <div className="avisos" role="status" aria-live="polite">
          {avisosDeshacer.map((a) => {
            const primero = mapaNombres.get(a.ninos[0]) ?? 'Un niño';
            const quien = a.ninos.length === 1 ? primero : `${primero} y ${a.ninos.length - 1} más`;
            return (
              <p key={a.accion} className="aviso-estrella">
                <span>
                  {quien}: {NOMBRE_ESTELA[a.motivo]}
                </span>
                <button type="button" className="boton boton--texto" onClick={() => deshacer(a.accion)}>
                  Deshacer
                </button>
              </p>
            );
          })}
        </div>
      )}

      {/* Hojas laterales nuevas: Horario, Falta por hacer, Detalle de clase y Planeación */}
      {hoja?.tipo === 'horario' && (
        <EditorHorarioSheet
          bloquesIniciales={horarioBloques}
          grupos={listaGrupos}
          alGuardar={(nuevos) => setHorarioBloques(nuevos)}
          alCerrar={() => setHoja(null)}
        />
      )}

      {hoja?.tipo === 'asistencia' && grupoActivo && (
        <HojaAsistenciaHoy
          grupo={grupoActivo.nombre}
          ninos={ninos}
          inicial={asistenciaHoy}
          tomada={asistenciaTomada}
          avisos={avisosAusencia}
          rutaHistorial={rutaGrupo(grupoActivo.id, '/asistencia')}
          alGuardar={guardarAsistenciaHoy}
          alCerrar={() => setHoja(null)}
        />
      )}

      {hoja?.tipo === 'clase' && (
        <DetalleClaseSheet
          datos={hoja.datos}
          marcandoClase={marcandoClase}
          alMarcarClaseDada={
            hoja.datos.puedeMarcarDada
              ? () => {
                  void marcarClaseDada();
                  setHoja(null);
                }
              : undefined
          }
          alAbrirPlaneacion={(plan) => {
            setVersionPlan((v) => v + 1);
            setHoja({ tipo: 'planeacion', plan });
          }}
          alProyectar={() => abrirProyector('clase')}
          alCerrar={() => setHoja(null)}
        />
      )}

      {hoja?.tipo === 'planeacion' && (
        <VistaPlaneacionSheet
          inicial={hoja.plan}
          alGuardar={() => setVersionPlan((v) => v + 1)}
          alProyectar={() => abrirProyector('clase')}
          alCerrar={() => setHoja(null)}
        />
      )}

      {/* Hojas modales existentes (niño, herramientas, tareas, buzón, goma) */}
      {hoja &&
        hoja.tipo !== 'horario' &&
        hoja.tipo !== 'asistencia' &&
        hoja.tipo !== 'clase' &&
        hoja.tipo !== 'planeacion' && (
          <HojaModalHoy
            hoja={hoja}
            grupo={grupoActivo}
            ninos={ninos}
            ninosPresentes={ninosPresentes}
            pasaronTurno={pasaronTurno}
            animoPorNino={animoPorNino}
            estelasPorNino={estelasPorNino}
            mapaJuegos={mapaJuegos}
            resumen={resumen}
            timer={timer}
            sinRed={sinRed}
            alMarcarAnimo={marcarAnimo}
            alDarEstela={entregarEstela}
            alDarVarios={entregarVarios}
            alCambiarEquipos={setEquiposRecientes}
            alRegistrarPasoTurno={registrarPasoTurno}
            alReiniciarTurno={reiniciarRondaTurno}
            alProyectar={abrirProyector}
            alRecargar={resumenCarga.recargar}
            alCerrar={() => setHoja(null)}
          />
        )}

      {/* Vista al proyectar (modo telón seguro) */}
      {proyectorTab && (
        <ProyectorHoy
          tabInicial={proyectorTab}
          grupo={grupoActivo}
          ninos={ninosPresentes}
          pasaronTurno={pasaronTurno}
          estelasPorNino={estelasPorNino}
          clase={datosProyector}
          otrasMaterias={otrasMaterias}
          gradoEtiqueta={grupoActivo ? etiquetaGradoCorta(grupoActivo.grado) : undefined}
          alProyectarMateria={proyectarOtraMateria}
          timer={timer}
          alRegistrarPasoTurno={registrarPasoTurno}
          alReiniciarTurno={reiniciarRondaTurno}
          alSalir={cerrarProyector}
        />
      )}
    </>
  );
}

type HojaModalSimple = Exclude<
  Exclude<HojaActiva, null>,
  { tipo: 'horario' } | { tipo: 'asistencia' } | { tipo: 'clase' } | { tipo: 'planeacion' }
>;

// ---------------------------------------------------------------- Hoja modal unificada

function HojaModalHoy({
  hoja,
  grupo,
  ninos,
  ninosPresentes,
  pasaronTurno,
  animoPorNino,
  estelasPorNino,
  mapaJuegos,
  resumen,
  timer,
  sinRed,
  alMarcarAnimo,
  alDarEstela,
  alDarVarios,
  alCambiarEquipos,
  alRegistrarPasoTurno,
  alReiniciarTurno,
  alProyectar,
  alRecargar,
  alCerrar,
}: {
  hoja: HojaModalSimple;
  grupo: GrupoDoc | null;
  ninos: Nino[];
  ninosPresentes: Nino[];
  pasaronTurno: string[];
  animoPorNino: Record<string, TipoAnimo>;
  estelasPorNino: Record<string, number>;
  mapaJuegos: Map<string, string>;
  resumen: ResumenHoyGrupo | null;
  timer: ReturnType<typeof useTemporizador>;
  sinRed: boolean;
  alMarcarAnimo: (nino: Nino, animo: TipoAnimo) => Promise<void>;
  alDarEstela: (nino: Nino, motivo: Motivo) => void;
  alDarVarios: (ids: string[], motivo: Motivo) => void;
  alCambiarEquipos: (grupos: Nino[][]) => void;
  alRegistrarPasoTurno: (id: string) => void;
  alReiniciarTurno: () => void;
  alProyectar: (tab: TabProyectorHoy) => void;
  alRecargar: () => void;
  alCerrar: () => void;
}) {
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [enviandoId, setEnviandoId] = useState<string | null>(null);
  const [errorBuzon, setErrorBuzon] = useState<string>();

  const ninoHoja = hoja.tipo === 'nino' ? ninos.find((x) => x.id === hoja.id) : undefined;
  const mapaNombres = useMemo(() => new Map(ninos.map((n) => [n.id, n.apodo])), [ninos]);

  const titulo =
    hoja.tipo === 'nino'
      ? (ninoHoja?.apodo ?? 'Estudiante')
      : hoja.tipo === 'timer'
        ? 'Temporizador con Goma'
        : hoja.tipo === 'equipos'
          ? 'Equipos al azar'
          : hoja.tipo === 'ruido'
            ? 'Medidor de ruido'
            : hoja.tipo === 'turno'
              ? 'Tu turno'
              : hoja.tipo === 'tareas'
                ? 'Tareas sin hacer'
                : hoja.tipo === 'buzon'
                  ? 'Buzón de familias'
                  : 'Guía de Goma';

  const enviarRespuesta = async (msgId: string) => {
    const texto = (respuestas[msgId] ?? '').trim();
    if (!texto) return;
    setEnviandoId(msgId);
    setErrorBuzon(undefined);
    try {
      await responderMensaje(msgId, texto);
      setRespuestas((prev) => ({ ...prev, [msgId]: '' }));
      alRecargar();
    } catch (e) {
      setErrorBuzon(textoAccion(e));
    } finally {
      setEnviandoId(null);
    }
  };

  return (
    <div className="hoja-fondo" onClick={(e) => e.target === e.currentTarget && alCerrar()}>
      <div className="hoja hoy-hoja" role="dialog" aria-modal="true" aria-labelledby="hoy-hoja-titulo">
        <div className="hoy-hoja__cabeza">
          {hoja.tipo === 'nino' && ninoHoja && (
            <img src={iconoPelota(pelotaDe(ninoHoja.pelota))} alt="" width="44" height="44" />
          )}
          <h2 id="hoy-hoja-titulo" className="h3">
            {titulo}
          </h2>
          <button type="button" className="hoy-hoja__cerrar" aria-label="Cerrar" onClick={alCerrar}>
            <Icono nombre="cerrar" tam={20} />
          </button>
        </div>

        {hoja.tipo === 'nino' && ninoHoja && (
          <>
            <div>
              <p className="meta hoy-hoja__subtitulo">
                <strong>1. Carita de ánimo de hoy</strong> (solo la ve usted durante el periodo)
              </p>
              <div className="hoy-animo-grid" role="group" aria-label={`Carita de ánimo de ${ninoHoja.apodo}`}>
                {(['contento', 'tranquilo', 'apoyo'] as const).map((tipo) => (
                  <button
                    key={tipo}
                    type="button"
                    className="hoy-animo-btn"
                    data-animo={tipo}
                    aria-pressed={animoPorNino[ninoHoja.id] === tipo}
                    onClick={() => void alMarcarAnimo(ninoHoja, tipo)}
                  >
                    <CaritaAnimo tipo={tipo} tam={34} />
                    <span>{NOMBRE_ANIMO[tipo]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="meta hoy-hoja__subtitulo">
                <strong>2. Entregar una calcomanía</strong> (un toque, con 5 segundos para deshacer)
              </p>
              <div className="hoy-estelas-lista">
                <button type="button" className="hoy-estela-btn" onClick={() => alDarEstela(ninoHoja, 'buen_companero')}>
                  <span className="hoy-estela-btn__ico hoy-estela-btn__ico--compa" aria-hidden="true">
                    <Icono nombre="companero" />
                  </span>
                  <span className="hoy-estela-btn__texto">
                    <strong>Buen compañero</strong>
                    <span>Ayudó, compartió o escuchó al grupo</span>
                  </span>
                  <span className="hoy-estela-btn__mas">+1</span>
                </button>

                <button type="button" className="hoy-estela-btn" onClick={() => alDarEstela(ninoHoja, 'superacion')}>
                  <span className="hoy-estela-btn__ico hoy-estela-btn__ico--supera" aria-hidden="true">
                    <Icono nombre="estrella" />
                  </span>
                  <span className="hoy-estela-btn__texto">
                    <strong>Superación</strong>
                    <span>Se esforzó y volvió a intentarlo</span>
                  </span>
                  <span className="hoy-estela-btn__mas">+1</span>
                </button>

                <button type="button" className="hoy-estela-btn" onClick={() => alDarEstela(ninoHoja, 'participar')}>
                  <span className="hoy-estela-btn__ico hoy-estela-btn__ico--participa" aria-hidden="true">
                    <Icono nombre="animo" />
                  </span>
                  <span className="hoy-estela-btn__texto">
                    <strong>Participar</strong>
                    <span>Levantó la mano o aportó en clase</span>
                  </span>
                  <span className="hoy-estela-btn__mas">+1</span>
                </button>

                <button type="button" className="hoy-estela-btn" onClick={() => alDarEstela(ninoHoja, 'colaborar')}>
                  <span className="hoy-estela-btn__ico hoy-estela-btn__ico--colabora" aria-hidden="true">
                    <Icono nombre="grupos" />
                  </span>
                  <span className="hoy-estela-btn__texto">
                    <strong>Colaborar</strong>
                    <span>Trabajó en equipo con sus compañeros</span>
                  </span>
                  <span className="hoy-estela-btn__mas">+1</span>
                </button>
              </div>
            </div>

            <p className="meta">
              Hoy lleva {estelasPorNino[ninoHoja.id] ?? 0} {(estelasPorNino[ninoHoja.id] ?? 0) === 1 ? 'calcomanía' : 'calcomanías'}, y recuerde que las calcomanías confirmadas nunca se quitan y se guardan incluso sin internet.
            </p>

            <div>
              <p className="meta hoy-hoja__subtitulo">
                <strong>3. Bitácora privada</strong> (nunca la ve la familia, el coordinador ni el proyector)
              </p>
              <BitacoraNino estudianteId={ninoHoja.id} apodo={ninoHoja.apodo} compacta />
            </div>
          </>
        )}

        {hoja.tipo === 'timer' && <TemporizadorGoma timer={timer} alProyectar={() => alProyectar('timer')} />}

        {hoja.tipo === 'equipos' && (
          <EquiposAlAzar
            ninos={ninosPresentes}
            alCambiarEquipos={alCambiarEquipos}
            alProyectar={() => alProyectar('equipos')}
          />
        )}

        {hoja.tipo === 'ruido' && <MedidorRuido alProyectar={() => alProyectar('ruido')} />}

        {hoja.tipo === 'turno' && (
          <TuTurno
            ninos={ninosPresentes}
            pasaron={pasaronTurno}
            alRegistrarPaso={alRegistrarPasoTurno}
            alReiniciarRonda={alReiniciarTurno}
            alDarCalcomania={alDarVarios}
            alProyectar={() => alProyectar('turno')}
          />
        )}

        {hoja.tipo === 'tareas' && (
          <>
            {resumen?.tareasAbiertas === null ? (
              <p className="sec">
                Las tareas para casa todavía no están activas aquí, pero el resto del panel funciona con normalidad.
              </p>
            ) : !resumen?.tareasAbiertas?.length ? (
              <p className="sec">No hay tareas pendientes en este momento, así que puede dejar una nueva desde Grupo.</p>
            ) : (
              <ul className="hoy-lista-simple">
                {resumen.tareasAbiertas.map(({ tarea, faltan }) => (
                  <li key={tarea.id}>
                    <strong>{mapaJuegos.get(tarea.mision_id) ?? tarea.mision_id.replace(/[-_]+/g, ' ')}</strong>
                    <span className="meta">
                      {faltan.length === 0
                        ? 'Todos los niños del grupo ya jugaron esta tarea.'
                        : `Faltan ${faltan.length}: ${faltan.map((n) => n.apodo).join(', ')}`}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="meta">Esta información es privada para usted y nunca aparece cuando proyecta en el salón.</p>
            {grupo && (
              <Boton variante="primario" ancho ruta={rutaGrupo(grupo.id, '/tareas')} onClick={alCerrar}>
                Gestionar tareas en Grupo
              </Boton>
            )}
          </>
        )}

        {hoja.tipo === 'buzon' && (
          <>
            {resumen?.buzonPendiente === null ? (
              <p className="sec">
                El buzón de familias se activa con la próxima actualización, pero mientras tanto puede seguir usando el resto del panel.
              </p>
            ) : !resumen?.buzonPendiente?.length ? (
              <p className="sec">No tiene mensajes pendientes en el buzón de familias hoy.</p>
            ) : (
              <ul className="hoy-lista-simple">
                {resumen.buzonPendiente.map((m) => (
                  <li key={m.id}>
                    <strong>Familia de {mapaNombres.get(m.estudiante_id ?? '') ?? 'un estudiante'}</strong>
                    <p>{m.mensaje}</p>
                    <div className="campo">
                      <label htmlFor={`resp-hoy-${m.id}`}>Respuesta rápida</label>
                      <input
                        id={`resp-hoy-${m.id}`}
                        type="text"
                        value={respuestas[m.id] ?? ''}
                        disabled={sinRed || enviandoId === m.id}
                        placeholder="Escriba una respuesta breve…"
                        onChange={(e) => setRespuestas((prev) => ({ ...prev, [m.id]: e.target.value }))}
                      />
                    </div>
                    <Boton
                      variante="primario"
                      disabled={sinRed || enviandoId === m.id || !(respuestas[m.id] ?? '').trim()}
                      onClick={() => void enviarRespuesta(m.id)}
                    >
                      {enviandoId === m.id ? 'Enviando…' : 'Enviar respuesta'}
                    </Boton>
                  </li>
                ))}
              </ul>
            )}
            {errorBuzon && (
              <p className="mensaje mensaje--error" role="alert">
                {errorBuzon}
              </p>
            )}
            {grupo && (
              <Boton ancho ruta={rutaGrupo(grupo.id, '/mi-dia')} onClick={alCerrar}>
                Abrir Mi día y buzón completo
              </Boton>
            )}
          </>
        )}

        {hoja.tipo === 'goma' && (
          <>
            <h3 className="h3">{hoja.nodo.pregunta}</h3>
            {hoja.nodo.respuesta.map((p, i) => (
              <p key={i} className="sec">
                {p}
              </p>
            ))}
            {hoja.nodo.ir && (
              <Boton
                variante="primario"
                ancho
                onClick={() => {
                  navegar(hoja.nodo.ir!.ruta);
                  alCerrar();
                }}
              >
                {hoja.nodo.ir.etiqueta}
              </Boton>
            )}
          </>
        )}
      </div>
    </div>
  );
}
