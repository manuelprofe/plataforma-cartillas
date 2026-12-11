// Panel "Hoy" del docente (/docente): inicio diseñado primero para el celular que el profe
// conecta al proyector (ficha docs/fichas/panel-hoy.md, migración 022).
// Reúne en un solo lugar: buscador único sin internet, un aviso diario de Goma, la clase del día
// con faroles y proyectar, las alertas prioritarias, tres herramientas de aula sin internet, la
// cuadrícula del grupo con pelotas (ánimo privado + 4 estelas con deshacer de 5 s) y, en PC, la
// Brújula del profe a la derecha.
import { useEffect, useMemo, useRef, useState } from 'react';
import './hoy.css';
import { dibujo, personajeDeMateria, type Personaje } from '../marca';
import { navegar } from '../navegacion';
import { iconoPelota, pelotaDe } from '../pelotas';
import { marcarProyectando, minutosDesdeProyeccion, terminarClase } from '../proyectando';
import { normalizarTexto } from '../horarioEscolar';
import { cargarIndice, cargarTema, type EntradaTema } from '../materiales/datos';
import { Boton, Cortina, Encabezado, Farol, Fila, Panel, Vacio } from './base';
import { Cargado, textoAccion, useCarga, useTitulo } from './comun';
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
import { cargarPlan, diaDeClase, estadoPorFechas, farolClase, guardarPlan, proximaClase, type PlanTema } from './planGrupo';
import { cargarSala } from '../sala/Sala';
import { HoyEnMiMes } from './calendario/MiMes';
import { buscar as buscarGuia, cargarGuia, type Guia, type NodoGuia } from './goma/Goma';
import { responderMensaje } from './miDia';
import {
  avisoGomaOcultoHoy,
  cargarResumenHoy,
  fijarAvisoGomaOcultoHoy,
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
import { ilustracionTarjeta } from './tarjetas';
import { BitacoraNino } from './BitacoraNino';
import {
  cargarAsistenciaDia,
  guardarAsistenciaDia,
  type EstadoAsistencia,
  type MarcaAsistencia,
} from './registro';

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

const hoyEscrito = () => {
  const t = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  return t.charAt(0).toUpperCase() + t.slice(1);
};

interface InfoClaseHoy {
  id: string;
  nombre: string;
  titulo: string;
  materia: string;
  proxima: ReturnType<typeof proximaClase>;
  fila: PlanTema | undefined;
  clases: string[];
  personaje: Personaje;
}

async function proximaDelGrupo(g: GrupoDoc): Promise<InfoClaseHoy | null> {
  const [indice, plan] = await Promise.all([
    cargarIndice(),
    cargarPlan(g.id, cartillaDeGrupo(g)).catch(() => [] as PlanTema[]),
  ]);
  const proxima = proximaClase(plan);
  const e = (proxima && indice.temas.find((t) => t.id === proxima.tema)) || indice.temas.find((t) => t.estado === 'listo');
  if (!e) return null;
  const doc = e.estado === 'listo' ? await cargarTema(e).catch(() => undefined) : undefined;
  const clases = doc?.materiales.filter((m) => m.tipo === 'planeador').map((m) => m.titulo) ?? [];
  const materia = indice.cartilla.startsWith('matematicas')
    ? 'Matemáticas'
    : indice.cartilla.startsWith('espanol')
      ? 'Español'
      : 'Inglés';
  return {
    id: e.id,
    nombre: e.nombre,
    titulo: e.titulo,
    materia,
    proxima: proxima && proxima.tema === e.id ? proxima : null,
    fila: plan.find((p) => p.tema_id === e.id),
    clases,
    personaje: personajeDeMateria(materia),
  };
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
  | { tipo: 'brujula' }
  | { tipo: 'goma'; nodo: NodoGuia };

export function PanelHoy({ colegioId, sinRed }: { colegioId: string | null; sinRed: boolean }) {
  useTitulo('Hoy');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const colegio = useCarga(() => nombreColegio(colegioId).catch(() => null), `colegio-${colegioId ?? ''}`);
  const [grupoSelId, setGrupoSelId] = useState<string | null>(null);
  const [minutosCortina, setMinutosCortina] = useState(minutosDesdeProyeccion);
  const [mostrarTrasCortina, setMostrarTrasCortina] = useState(false);

  const listaGrupos = grupos.datos ?? [];
  const grupoActivo = useMemo(
    () => listaGrupos.find((g) => g.id === grupoSelId) ?? listaGrupos[0] ?? null,
    [listaGrupos, grupoSelId],
  );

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
      alElegirGrupo={setGrupoSelId}
      sinRed={sinRed}
    />
  );
}

function HoyContenido({
  colegio,
  grupos,
  grupoActivo,
  ninos,
  alElegirGrupo,
  sinRed,
}: {
  colegio: string | null;
  grupos: ReturnType<typeof useCarga<GrupoDoc[]>>;
  grupoActivo: GrupoDoc | null;
  ninos: Nino[];
  alElegirGrupo: (id: string) => void;
  sinRed: boolean;
}) {
  const cola = useCola();
  const timer = useTemporizador(180);
  const cuadriculaRef = useRef<HTMLDivElement>(null);

  const [hoja, setHoja] = useState<HojaActiva>(null);
  const [proyectorTab, setProyectorTab] = useState<TabProyectorHoy | null>(null);
  const [filtro, setFiltro] = useState<'todos' | 'sin-animo' | 'apoyo'>('todos');
  const [animarNino, setAnimarNino] = useState<string | null>(null);
  const [avisoAnimo, setAvisoAnimo] = useState<string>();
  const [gomaOculta, setGomaOculta] = useState<boolean>(() => avisoGomaOcultoHoy());
  const [busqueda, setBusqueda] = useState('');
  const [animoLocal, setAnimoLocal] = useState<Record<string, TipoAnimo>>({});
  const [modoCuadricula, setModoCuadricula] = useState<'normal' | 'varios' | 'ausentes'>('normal');
  const [elegidos, setElegidos] = useState<string[]>([]);
  const [ausentes, setAusentes] = useState<string[]>(() => (grupoActivo ? leerListaDia(LLAVE_AUSENTES, grupoActivo.id) : []));
  const [asistenciaHoy, setAsistenciaHoy] = useState<Record<string, EstadoAsistencia>>({});
  const [avisoAsistencia, setAvisoAsistencia] = useState<string | null>(null);
  const [falta024Asist, setFalta024Asist] = useState(false);
  const [pasaronTurno, setPasaronTurno] = useState<string[]>(() => (grupoActivo ? leerListaDia(LLAVE_TURNO, grupoActivo.id) : []));
  const [equiposRecientes, setEquiposRecientes] = useState<Nino[][]>([]);
  const [marcandoClase, setMarcandoClase] = useState(false);
  const [avisoClase, setAvisoClase] = useState<{ texto: string; anterior?: PlanTema; error?: boolean } | null>(null);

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

  const claseCarga = useCarga(
    () => (grupoActivo ? proximaDelGrupo(grupoActivo).catch(() => null) : Promise.resolve(null)),
    `hoy-clase-${grupoActivo?.id ?? 'ninguno'}`,
  );

  const resumenCarga = useCarga(
    () => (grupoActivo ? cargarResumenHoy(grupoActivo, ninos) : Promise.resolve(null)),
    `hoy-resumen-${grupoActivo?.id ?? 'ninguno'}-${ninos.length}`,
  );

  // Reinicia estados locales por grupo y carga asistencia/turnos del día (nube + respaldo local).
  useEffect(() => {
    setAnimoLocal({});
    setAvisoAnimo(undefined);
    setAvisoAsistencia(null);
    setFalta024Asist(false);
    setFiltro('todos');
    setModoCuadricula('normal');
    setElegidos([]);
    setEquiposRecientes([]);
    setAvisoClase(null);
    const localAus = grupoActivo ? leerListaDia(LLAVE_AUSENTES, grupoActivo.id) : [];
    setAusentes(localAus);
    setAsistenciaHoy(Object.fromEntries(localAus.map((id) => [id, 'ausente' as const])));
    setPasaronTurno(grupoActivo ? leerListaDia(LLAVE_TURNO, grupoActivo.id) : []);

    if (!grupoActivo) return;
    let vivo = true;
    cargarAsistenciaDia(grupoActivo.id)
      .then((res) => {
        if (!vivo) return;
        setFalta024Asist(!res.activoEnNube);
        if (Object.keys(res.porNino).length > 0) {
          setAsistenciaHoy(res.porNino);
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
        setAvisoAnimo('El registro de ánimo en la nube se activa con la migración 022, así que por ahora se guarda en este aparato durante la jornada.');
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

  const alternarAusente = (id: string) => {
    if (!grupoActivo) return;
    const actual: EstadoAsistencia = asistenciaHoy[id] ?? (ausentesSet.has(id) ? 'ausente' : 'presente');
    const siguiente: EstadoAsistencia =
      actual === 'presente' ? 'ausente' : actual === 'ausente' ? 'excusa' : 'presente';
    const nuevoMapa: Record<string, EstadoAsistencia> = { ...asistenciaHoy, [id]: siguiente };
    setAsistenciaHoy(nuevoMapa);

    const faltaron = ninos
      .filter((n) => {
        const e = nuevoMapa[n.id] ?? 'presente';
        return e === 'ausente' || e === 'excusa';
      })
      .map((n) => n.id);
    setAusentes(faltaron);
    guardarListaDia(LLAVE_AUSENTES, grupoActivo.id, faltaron);
    setElegidos((prev) => prev.filter((x) => x !== id));

    const marcas: MarcaAsistencia[] = ninos.map((n) => ({
      estudiante: n.id,
      estado: nuevoMapa[n.id] ?? 'presente',
    }));
    void guardarAsistenciaDia(grupoActivo.id, hoyCo(), marcas)
      .then((r) => {
        if (r.falta024) {
          setFalta024Asist(true);
          setAvisoAsistencia(null);
        } else if (!r.enNube) {
          setAvisoAsistencia('Sin señal: la asistencia quedó guardada en este aparato y sube sola cuando vuelva internet.');
        } else {
          setAvisoAsistencia('Asistencia de hoy guardada en la nube.');
        }
      })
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
      if (modoCuadricula === 'ausentes') return true;
      if (filtro === 'sin-animo') return !ausentesSet.has(n.id) && !animoPorNino[n.id];
      if (filtro === 'apoyo') return !ausentesSet.has(n.id) && animoPorNino[n.id] === 'apoyo';
      return true;
    });
    // Presentes primero y ausentes al final, manteniendo orden original dentro de cada grupo.
    return [...base.filter((n) => !ausentesSet.has(n.id)), ...base.filter((n) => ausentesSet.has(n.id))];
  }, [ninos, filtro, animoPorNino, ausentesSet, modoCuadricula]);

  const clase = claseCarga.datos ?? null;
  const esClaseHoy = clase?.proxima?.fecha === hoyCo();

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

  const datosProyector: DatosClaseProyector | null = clase
    ? {
        id: clase.id,
        nombre: clase.nombre,
        titulo: clase.titulo,
        subtitulo: clase.proxima ? `${diaDeClase(clase.proxima.fecha)} · Clase ${clase.proxima.clase}` : clase.materia,
        personaje: clase.personaje,
      }
    : null;

  const listaGrupos = grupos.datos ?? [];
  const sinGrupos = grupos.datos !== undefined && listaGrupos.length === 0;
  const sin022Animo = resumen !== null && !resumen.animo.activoEnNube;

  return (
    <>
      <div className="hoy-cabeza">
        <Encabezado titulo="Hoy" meta={colegio ? `${hoyEscrito()} · ${colegio}` : hoyEscrito()} />
        <div className="hoy-cabeza__fin">
          {grupoActivo && <span className="hoy-etiqueta">{grupoActivo.nombre}</span>}
          <Boton variante="primario" icono="proyectar" onClick={() => abrirProyector('clase')}>
            Proyectar
          </Boton>
        </div>
      </div>

      {listaGrupos.length > 1 && (
        <div className="hoy-grupos-bar" role="group" aria-label="Elegir grupo activo">
          {listaGrupos.map((g) => (
            <button
              key={g.id}
              type="button"
              className="hoy-chip"
              aria-pressed={grupoActivo?.id === g.id}
              onClick={() => alElegirGrupo(g.id)}
            >
              {g.nombre}
            </button>
          ))}
        </div>
      )}

      {/* Buscador único sin internet + atajo rápido a la lista de estudiantes */}
      <div className="hoy-buscador-fila">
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
        {!sinGrupos && ninos.length > 0 && (
          <button
            type="button"
            className="hoy-ir-estudiantes"
            onClick={() => cuadriculaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            <Icono nombre="abajo" tam={18} />
            <span>Ir a mis estudiantes</span>
          </button>
        )}
      </div>

      {/* Un solo aviso de Goma por día */}
      {fraseDelDia &&
        (!gomaOculta ? (
          <aside className="frase-goma hoy-aviso-goma" aria-label={fraseDelDia.tipo === 'tip' ? 'Aviso de Goma: Tip de hoy' : 'Aviso de Goma: Frase de hoy'}>
            <img src={dibujo('goma-saludar')} alt="" width="44" height="56" />
            <div className="hoy-aviso-goma__cuerpo">
              <p>
                <span className="frase-goma__tipo">
                  {fraseDelDia.tipo === 'tip' ? 'Tip de hoy' : 'Frase de hoy'} · Aviso de Goma
                </span>
                {fraseDelDia.texto}
                {totalBuzonPendiente > 0
                  ? ` Además, tiene ${totalBuzonPendiente} ${totalBuzonPendiente === 1 ? 'mensaje pendiente' : 'mensajes pendientes'} en el buzón para revisar cuando pueda.`
                  : ''}
              </p>
              <button
                type="button"
                className="hoy-aviso-goma__cerrar"
                onClick={() => {
                  fijarAvisoGomaOcultoHoy(true);
                  setGomaOculta(true);
                }}
              >
                Entendido por hoy
              </button>
            </div>
          </aside>
        ) : (
          <button
            type="button"
            className="hoy-aviso-reabrir"
            onClick={() => {
              fijarAvisoGomaOcultoHoy(false);
              setGomaOculta(false);
            }}
          >
            Volver a ver el aviso de Goma de hoy
          </button>
        ))}

      {/* Tarjeta de Brújula del profe en celular: abre en 1 toque la misma guía que en computador */}
      {!sinGrupos && (
        <button
          type="button"
          className="hoy-brujula-movil"
          data-abrir-brujula="si"
          aria-haspopup="dialog"
          onClick={() => setHoja({ tipo: 'brujula' })}
        >
          <span className="hoy-brujula-movil__ico" aria-hidden="true">
            <Icono nombre="brujula" />
          </span>
          <span className="hoy-brujula-movil__texto">
            <strong>Brújula del profe</strong>
            <span>
              {clase
                ? `Ritmo de «${clase.nombre}», atajos y agenda de hoy`
                : 'Ritmo de clase, atajos del grupo y agenda de hoy'}
            </span>
          </span>
          <span className="hoy-brujula-movil__fin" aria-hidden="true">
            <Icono nombre="siguiente" />
          </span>
        </button>
      )}

      <div className={sinGrupos ? 'hoy-layout hoy-layout--unico' : 'hoy-layout'}>
        <div className="hoy-principal">
          <Cargado carga={grupos} esqueleto={<EsqueletoHoy />}>
            {(lista) =>
              lista.length === 0 ? (
                <div className="hoy-bienvenida">
                  <section className="panel hoy-primer-grupo" aria-labelledby="hoy-primer-grupo-titulo">
                    <div className="hoy-primer-grupo__cuerpo">
                      <span className="hoy-primer-grupo__arte" aria-hidden="true">
                        {ilustracionTarjeta('grupo') ? (
                          <img src={ilustracionTarjeta('grupo')!} alt="" width={72} height={72} decoding="async" />
                        ) : (
                          <Icono nombre="grupos" />
                        )}
                      </span>
                      <div className="hoy-primer-grupo__texto">
                        <h2 id="hoy-primer-grupo-titulo" className="h2">
                          Crear mi primer grupo
                        </h2>
                        <p className="sec">
                          Cree su primer salón para recibir el código del grupo, agregar a los niños con sus nombres o apodos e imprimir sus tarjetas de acceso.
                        </p>
                      </div>
                      <Boton variante="primario" icono="crear" ruta="/docente/grupos" ancho>
                        Crear mi primer grupo
                      </Boton>
                    </div>
                  </section>

                  <a
                    className="hoy-ayuda-pasos"
                    href="/docente/ayuda"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      navegar('/docente/ayuda');
                    }}
                  >
                    <span className="hoy-ayuda-pasos__ico" aria-hidden="true">
                      <Icono nombre="ayuda" />
                    </span>
                    <span className="hoy-ayuda-pasos__texto">
                      <strong>Cómo empezar en 4 pasos</strong>
                      <span>Abra la guía rápida y la guía para imprimir en la página de Ayuda.</span>
                    </span>
                    <span className="hoy-ayuda-pasos__fin" aria-hidden="true">
                      <Icono nombre="siguiente" />
                    </span>
                  </a>
                </div>
              ) : (
                grupoActivo && (
                  <>
                    {/* Clase del día */}
                    <section className="panel hoy-clase-panel">
                      <div className="panel__cabeza">
                        <h2 className="h3">
                          {esClaseHoy ? `Clase de hoy · ${grupoActivo.nombre}` : `Próxima clase · ${grupoActivo.nombre}`}
                        </h2>
                        <div className="fila__fin">
                          <span className="faroles" aria-label="Estado de clase">
                            <Farol estado={farolClase(clase?.fila, 1)} de="Estado de clase 1" />
                            <Farol estado={farolClase(clase?.fila, 2)} de="Estado de clase 2" />
                          </span>
                        </div>
                      </div>
                      <div className="panel__cuerpo">
                        {clase ? (
                          <>
                            {clase.proxima ? (
                              <p className="proxima-clase">
                                <strong>
                                  {diaDeClase(clase.proxima.fecha)} · Clase {clase.proxima.clase}
                                </strong>
                                {clase.proxima.atrasada && <span className="meta"> · aún sin marcar como dada</span>}
                              </p>
                            ) : (
                              <p className="sec">
                                Su grupo {grupoActivo.nombre} no tiene tema planeado, así que puede empezar por el primero:
                              </p>
                            )}
                            <div className="hoy-clase__fila">
                              <img className="hoy-clase__dibujo" src={dibujo(clase.personaje)} alt="" width="54" height="54" />
                              <div>
                                <p className="hoy-clase__tema">{clase.nombre}</p>
                                <p className="meta">
                                  {clase.materia} · {clase.titulo}
                                </p>
                              </div>
                            </div>
                            {clase.clases.length > 0 && (
                              <p className="sec">
                                {clase.proxima
                                  ? (clase.clases[clase.proxima.clase - 1] ?? clase.clases.join('. '))
                                  : clase.clases.join('. ')}
                              </p>
                            )}
                            <div className="hoy-botones-par">
                              <Boton variante="primario" icono="proyectar" onClick={() => abrirProyector('clase')}>
                                Proyectar clase
                              </Boton>
                              <Boton icono="proyectar" ruta={`/proyectar/${clase.id}`}>
                                Proyectar {clase.nombre.toLowerCase()}
                              </Boton>
                              <Boton icono="planear" ruta={`/docente/planear/${clase.id}`}>
                                {clase.proxima ? 'Ver el planeador' : 'Planear el primer tema'}
                              </Boton>
                              {clase.fila?.estado !== 'hecho' && (
                                <Boton
                                  icono="marca"
                                  disabled={marcandoClase}
                                  onClick={() => void marcarClaseDada()}
                                >
                                  {marcandoClase ? 'Guardando…' : 'Marcar clase dada'}
                                </Boton>
                              )}
                            </div>
                            {sinRed && !avisoClase && clase.fila?.estado !== 'hecho' && (
                              <p className="meta">Sin conexión: podrá marcar esta clase como dada cuando vuelva la señal.</p>
                            )}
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
                          </>
                        ) : (
                          <Vacio
                            titulo="Todavía no hay una clase programada"
                            texto="Elija un tema en Cartillas o póngale fecha en Mi mes para verlo aquí listo para proyectar."
                            personaje={null}
                          >
                            <Boton variante="primario" icono="planear" ruta="/docente/planear">
                              Ir a Cartillas
                            </Boton>
                          </Vacio>
                        )}
                      </div>
                    </section>

                    {/* Alertas del día: tarjetas con dibujo, palabra y número */}
                    <section aria-label="Alertas y resumen del día">
                      <div className="hoy-kpis">
                        <button type="button" className="hoy-kpi" onClick={() => setHoja({ tipo: 'tareas' })}>
                          <span className="hoy-kpi__ico hoy-kpi__ico--tareas" aria-hidden="true">
                            {ilustracionTarjeta('tareas') ? <img src={ilustracionTarjeta('tareas')!} alt="" width={48} height={48} loading="lazy" decoding="async" /> : <Icono nombre="mochila" />}
                          </span>
                          <span className="hoy-kpi__datos">
                            <span className="hoy-kpi__num">{resumen?.tareasAbiertas === null ? '—' : totalTareasSinHacer}</span>
                            <span className="hoy-kpi__palabra">Tareas sin hacer</span>
                          </span>
                        </button>

                        <button type="button" className="hoy-kpi" onClick={() => setHoja({ tipo: 'buzon' })}>
                          <span className="hoy-kpi__ico hoy-kpi__ico--buzon" aria-hidden="true">
                            {ilustracionTarjeta('buzon') ? <img src={ilustracionTarjeta('buzon')!} alt="" width={48} height={48} loading="lazy" decoding="async" /> : <Icono nombre="buzon" />}
                          </span>
                          <span className="hoy-kpi__datos">
                            <span className="hoy-kpi__num">{resumen?.buzonPendiente === null ? '—' : totalBuzonPendiente}</span>
                            <span className="hoy-kpi__palabra">Buzón pendiente</span>
                          </span>
                        </button>

                        <button
                          type="button"
                          className="hoy-kpi"
                          onClick={() => {
                            setFiltro('sin-animo');
                            cuadriculaRef.current?.scrollIntoView({ behavior: 'smooth' });
                          }}
                        >
                          <span className="hoy-kpi__ico hoy-kpi__ico--animo" aria-hidden="true">
                            <Icono nombre="animo" />
                          </span>
                          <span className="hoy-kpi__datos">
                            <span className="hoy-kpi__num">
                              {marcadosAnimo}/{ninosPresentes.length}
                            </span>
                            <span className="hoy-kpi__palabra">Ánimo marcado</span>
                          </span>
                        </button>

                        <button
                          type="button"
                          className="hoy-kpi"
                          onClick={() => {
                            setFiltro('todos');
                            cuadriculaRef.current?.scrollIntoView({ behavior: 'smooth' });
                          }}
                        >
                          <span className="hoy-kpi__ico hoy-kpi__ico--estelas" aria-hidden="true">
                            <Icono nombre="estrella" />
                          </span>
                          <span className="hoy-kpi__datos">
                            <span className="hoy-kpi__num">{totalEstelasHoy}</span>
                            <span className="hoy-kpi__palabra">
                              {cola.porSubir > 0 ? `Estelas (${cola.porSubir} por subir)` : 'Estelas hoy'}
                            </span>
                          </span>
                        </button>
                      </div>
                    </section>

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

                    {/* Herramientas de aula sin internet */}
                    <Panel titulo="Herramientas de aula" fin={<span className="hoy-etiqueta">Sin internet</span>}>
                      <div className="hoy-herramientas">
                        <button type="button" className="hoy-herramienta" onClick={() => setHoja({ tipo: 'timer' })}>
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            {ilustracionTarjeta('temporizador') ? <img src={ilustracionTarjeta('temporizador')!} alt="" width={48} height={48} loading="lazy" decoding="async" /> : <Icono nombre="reloj" />}
                          </span>
                          <span>Temporizador</span>
                        </button>
                        <button type="button" className="hoy-herramienta" onClick={() => setHoja({ tipo: 'equipos' })}>
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            {ilustracionTarjeta('equipos') ? <img src={ilustracionTarjeta('equipos')!} alt="" width={48} height={48} loading="lazy" decoding="async" /> : <Icono nombre="grupos" />}
                          </span>
                          <span>Equipos</span>
                        </button>
                        <button type="button" className="hoy-herramienta" onClick={() => setHoja({ tipo: 'ruido' })}>
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            {ilustracionTarjeta('ruido') ? <img src={ilustracionTarjeta('ruido')!} alt="" width={48} height={48} loading="lazy" decoding="async" /> : <Icono nombre="microfono" />}
                          </span>
                          <span>Ruido</span>
                        </button>
                        <button type="button" className="hoy-herramienta" onClick={() => setHoja({ tipo: 'turno' })}>
                          <span className="hoy-herramienta__ico" aria-hidden="true">
                            <Icono nombre="azar" tam={26} />
                          </span>
                          <span>Tu turno</span>
                        </button>
                      </div>
                    </Panel>

                    {/* Cuadrícula de pelotas del grupo */}
                    <div ref={cuadriculaRef}>
                      <Panel
                        titulo={`${grupoActivo.nombre} · ${ninosPresentes.length} ${ninosPresentes.length === 1 ? 'presente' : 'presentes'}${ausentes.length ? ` (${ausentes.length} ${ausentes.length === 1 ? 'ausente' : 'ausentes'})` : ''}`}
                        fin={<span className="meta">{modoCuadricula === 'varios' ? 'Elija niños' : modoCuadricula === 'ausentes' ? 'Marque faltas' : 'Toque una pelota'}</span>}
                      >
                        {sin022Animo && (
                          <p className="nota" role="status">
                            El guardado en la nube del ánimo diario y las estelas nuevas se activa con la migración 022, pero mientras tanto puede registrar el ánimo de hoy en este aparato sin perder el resto del panel.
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
                            texto="Agregue los nombres o apodos en Grupo para ver aquí sus pelotas, marcar su ánimo y entregar estelas en un toque."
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
                              <button
                                type="button"
                                className="hoy-chip"
                                aria-pressed={modoCuadricula === 'ausentes'}
                                onClick={() => {
                                  setModoCuadricula((m) => (m === 'ausentes' ? 'normal' : 'ausentes'));
                                  setElegidos([]);
                                }}
                              >
                                <Icono nombre="asistencia" tam={18} />
                                {modoCuadricula === 'ausentes'
                                  ? 'Listo con asistencia'
                                  : ausentes.length
                                    ? `¿Quién faltó hoy? (${ausentes.length})`
                                    : '¿Quién faltó hoy?'}
                              </button>
                            </div>

                            {modoCuadricula === 'ausentes' && (
                              <div className="hoy-modo-aviso" role="status">
                                <p>
                                  Todos empiezan presentes: toque una vez para marcar <strong>Ausente</strong>, otra vez para <strong>Excusa</strong> y otra para volver a <strong>Presente</strong>. Se guarda en la nube (o sube sola al volver la señal) y quienes faltan no entran en equipos ni en Tu turno.
                                </p>
                                {falta024Asist && (
                                  <p className="meta">
                                    La asistencia en la nube se activa con la migración 024; mientras tanto se guarda en este aparato.
                                  </p>
                                )}
                                {avisoAsistencia && !falta024Asist && <p className="meta">{avisoAsistencia}</p>}
                                <div style={{ marginTop: 8 }}>
                                  <Boton variante="secundario" icono="asistencia" ruta={rutaGrupo(grupoActivo.id, '/asistencia')}>
                                    Ver historial y resumen del periodo
                                  </Boton>
                                </div>
                              </div>
                            )}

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
                                    if (modoCuadricula === 'ausentes') {
                                      alternarAusente(n.id);
                                    } else if (modoCuadricula === 'varios') {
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
                                      aria-pressed={modoCuadricula === 'varios' ? marcado : modoCuadricula === 'ausentes' ? ausente : undefined}
                                      className={`nino-pelota-card${animarNino === n.id ? ' nino-pelota-card--animar' : ''}${ausente ? ' nino-pelota-card--ausente' : ''}${marcado ? ' nino-pelota-card--marcado' : ''}`}
                                      aria-label={
                                        modoCuadricula === 'ausentes'
                                          ? `${n.apodo}, ${ausente ? 'marcado como ausente hoy' : 'presente hoy'}`
                                          : modoCuadricula === 'varios'
                                            ? `${n.apodo}, ${marcado ? 'seleccionado' : 'sin seleccionar'}`
                                            : `${n.apodo}, tocar para marcar ánimo o dar una estela`
                                      }
                                      onClick={alTocar}
                                    >
                                      {marcado && (
                                        <span className="nino-pelota-card__marca" aria-hidden="true">
                                          <Icono nombre="marca" tam={14} />
                                        </span>
                                      )}
                                      {!marcado && est > 0 && (
                                        <span className="nino-pelota-card__estela" title={`${est} ${est === 1 ? 'estela hoy' : 'estelas hoy'}`}>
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
                )
              )
            }
          </Cargado>
        </div>

        {/* Columna derecha en PC: Brújula del profe + Hoy en Mi mes */}
        {!sinGrupos && (
          <aside className="hoy-brujula" aria-label="Brújula del profe">
            <Panel titulo="Brújula del profe" fin={<span className="meta">Guía rápida</span>}>
              <ContenidoBrujula
                clase={clase}
                grupoActivo={grupoActivo}
                alProyectar={() => abrirProyector('clase')}
              />
            </Panel>

            <HoyEnMiMes />
          </aside>
        )}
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

      {/* Hojas modales */}
      {hoja && (
        <HojaModalHoy
          hoja={hoja}
          clase={clase}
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
          timer={timer}
          alRegistrarPasoTurno={registrarPasoTurno}
          alReiniciarTurno={reiniciarRondaTurno}
          alSalir={cerrarProyector}
        />
      )}
    </>
  );
}

// ---------------------------------------------------------------- Contenido compartido de la Brújula

function ContenidoBrujula({
  clase,
  grupoActivo,
  alProyectar,
  alNavegar,
}: {
  clase: InfoClaseHoy | null;
  grupoActivo: GrupoDoc | null;
  alProyectar: () => void;
  alNavegar?: () => void;
}) {
  return (
    <>
      <p className="sec">
        {clase
          ? `Para trabajar «${clase.nombre}» conviene abrir con una exploración corta, proyectar el material del tema y cerrar con equipos y estelas usando el temporizador de Goma.`
          : 'Use esta brújula para tener a la mano el ritmo de la clase, los atajos del grupo y su agenda del día.'}
      </p>
      <ul className="hoy-brujula__lista">
        <li>
          <strong>1. Inicio (10 min)</strong>
          <span className="meta">Saludo con Goma y exploración con ejemplos cercanos de la región.</span>
        </li>
        <li>
          <strong>2. Desarrollo (25 min)</strong>
          <span className="meta">Actividad en el proyector y trabajo en equipos con el temporizador sin internet.</span>
        </li>
        <li>
          <strong>3. Cierre (10 min)</strong>
          <span className="meta">Reconozca conductas con estelas de Buen compañero, Superación, Participar o Colaborar.</span>
        </li>
      </ul>
      {grupoActivo && (
        <div className="hoy-brujula__atajos">
          <Boton variante="primario" icono="proyectar" onClick={alProyectar}>
            Proyectar el salón
          </Boton>
          <Boton icono="estrella" ruta={rutaGrupo(grupoActivo.id, '/estrellas')} onClick={alNavegar}>
            Dar calcomanías
          </Boton>
          <Boton icono="asistencia" ruta={rutaGrupo(grupoActivo.id, '/asistencia')} onClick={alNavegar}>
            Asistencia del grupo
          </Boton>
          <Boton icono="registro" ruta={rutaGrupo(grupoActivo.id, '/notas')} onClick={alNavegar}>
            Notas del periodo
          </Boton>
          <Boton icono="lista" ruta={rutaGrupo(grupoActivo.id)} onClick={alNavegar}>
            Lista de {grupoActivo.nombre}
          </Boton>
          <Boton icono="imprimir" ruta={rutaGrupo(grupoActivo.id, '/lista')} onClick={alNavegar}>
            Imprimir lista
          </Boton>
          <Boton icono="uso" ruta={rutaGrupo(grupoActivo.id, '/avance')} onClick={alNavegar}>
            Avance de {grupoActivo.nombre} en los juegos
          </Boton>
          <Boton icono="buzon" ruta={rutaGrupo(grupoActivo.id, '/mi-dia')} onClick={alNavegar}>
            Mi día y buzón
          </Boton>
        </div>
      )}
    </>
  );
}

// ---------------------------------------------------------------- Hoja modal unificada

function HojaModalHoy({
  hoja,
  clase,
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
  hoja: Exclude<HojaActiva, null>;
  clase: InfoClaseHoy | null;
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
                  : hoja.tipo === 'brujula'
                    ? 'Brújula del profe'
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
                <strong>2. Entregar una estela</strong> (un toque, con 5 segundos para deshacer)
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
              Hoy lleva {estelasPorNino[ninoHoja.id] ?? 0} {(estelasPorNino[ninoHoja.id] ?? 0) === 1 ? 'estela' : 'estelas'}, y recuerde que las estelas confirmadas nunca se quitan y se guardan incluso sin internet.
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
                Las tareas para casa todavía no están activas en esta base de datos, pero el resto del panel funciona con normalidad.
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
              <Boton variante="primario" ancho ruta={rutaGrupo(grupo.id)} onClick={alCerrar}>
                Gestionar tareas en Grupo
              </Boton>
            )}
          </>
        )}

        {hoja.tipo === 'buzon' && (
          <>
            {resumen?.buzonPendiente === null ? (
              <p className="sec">
                El buzón de familias se activa con la migración 021, pero mientras tanto puede seguir usando el resto del panel.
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

        {hoja.tipo === 'brujula' && (
          <div className="hoy-brujula-hoja" data-hoja-brujula="si">
            <ContenidoBrujula
              clase={clase}
              grupoActivo={grupo}
              alProyectar={() => alProyectar('clase')}
              alNavegar={alCerrar}
            />
            <HoyEnMiMes />
          </div>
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
