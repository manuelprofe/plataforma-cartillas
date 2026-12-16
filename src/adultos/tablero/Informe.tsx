// Informe de periodo (/docente/grupos/:g/informe), ficha docs/fichas/informe-periodo.md. Dos
// partes para imprimir: el informe del grupo (sin nombres, para la comisión de evaluación) y una
// hoja por niño (media carta, solo lo suyo, para la familia). Sin migración: lee lo que ya existe.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Boton, claveMateria, Encabezado, MATERIAS_INFO, Panel, Vacio, Widget, type ClaveMateria } from '../base';
import { Icono } from '../Icono';
import { Cargado, useCarga, useTitulo } from '../comun';
import {
  DIMENSIONES_TRANSICION,
  MAX_LIBRE_DIMENSION,
  armarParrafoDimension,
  capitalizar,
  cargarDimensionesGrupo,
  contarDimensionesConContenido,
  esGradoTransicion,
  guardarDimensionNino,
  leerRegistroDimensiones,
  textoDescriptivoParaFamilia,
  useColaDimensiones,
  type EntradaDimension,
  type IdDimension,
  type RegistroDimensiones,
} from './dimensiones';
import { leer } from '../cuenta';
import { cargarSala, type CartillaJuegos } from '../../sala/Sala';
import { Calcomania, CALCOMANIAS } from '../../Calcomania';
import { cartillaDeGrupo, hoyCo, identidadColegio, type GrupoDoc, type IdentidadColegio, type Nino } from '../docente';
import { cargarPlan, type PlanTema } from '../planGrupo';
import { cargarPensum, type Pensum } from '../../pensum/datos';
import { cargarIndice, type Indice } from '../../materiales/datos';
import { temaDe } from '../calendario/datos';
import { useMisPlanes } from '../../armador/armar';
import { tituloPlan } from '../entregas';
import { Barras, Cifra, Cifras, type Dato } from './graficos';
import { porciento } from './vivo';
import { cargarBitacoraEstudiantes, type NotaBitacora } from '../registro';
import '../calendario/calendario.css';
import '../registro.css';
import './informe.css';

interface Progreso { estudiante_id: string; mision_id: string; mejor_errores: number; autoeval: number | null; actualizado: string }
interface Estrella { estudiante_id: string; motivo: string; cantidad: number; mision_id?: string | null }
interface Dia { estudiante_id: string; fecha: string }
interface Lectura { progreso: Progreso[]; estrellas: Estrella[]; dias: Dia[]; sala: CartillaJuegos | null; plan: PlanTema[]; pensum: Pensum | null; indice: Indice | null; identidad: IdentidadColegio | null }

type Periodo = { desde: string; hasta: string };
const LLAVE_PERIODOS = 'cuaderno.periodos';
/** Se borra al cerrar sesión (src/adultos/docente.ts). */
const LLAVE_OBS = 'cuaderno.observaciones';
/** Calendario A habitual en Colombia; el docente corrige las fechas y quedan guardadas. */
function periodosPorDefecto(a: number): Record<string, Periodo> {
  return {
    '1': { desde: `${a}-02-01`, hasta: `${a}-04-15` },
    '2': { desde: `${a}-04-16`, hasta: `${a}-06-20` },
    '3': { desde: `${a}-07-06`, hasta: `${a}-09-15` },
    '4': { desde: `${a}-09-16`, hasta: `${a}-11-30` },
  };
}
const leerJson = <T,>(llave: string, otro: T): T => {
  try {
    return { ...otro, ...JSON.parse(localStorage.getItem(llave) ?? '{}') };
  } catch {
    return otro;
  }
};
const guardarJson = (llave: string, v: unknown) => {
  try {
    localStorage.setItem(llave, JSON.stringify(v));
  } catch {
    /* sin almacenamiento: vale para esta visita */
  }
};
const fechaCorta = (iso: string) => new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
const COSTO = 3;

async function leerInforme(grupo: GrupoDoc, ninos: Nino[], p: Periodo): Promise<Lectura> {
  const cartilla = cartillaDeGrupo(grupo);
  const c = encodeURIComponent(cartilla);
  const ids = ninos.map((n) => n.id).join(',');
  const rango = (campo: string) => `${campo}=gte.${p.desde}&${campo}=lte.${p.hasta}`;
  // estrellas.creado lleva hora: "hasta el 15" debe incluir todo el 15 (hora de Colombia).
  const rangoHora = (campo: string) => `${campo}=gte.${p.desde}T00:00:00-05:00&${campo}=lt.${encodeURIComponent(new Date(Date.parse(`${p.hasta}T00:00:00-05:00`) + 864e5).toISOString())}`;
  const [progreso, estrellas, dias, sala, plan, pensum, indice, identidad] = await Promise.all([
    // Sin filtro de fecha: `actualizado` salta a la última repetición (hallazgo 5b). El periodo de
    // cada misión lo dice su estrella de "completar", que se da una sola vez, la primera.
    ids ? leer<Progreso>('progreso_misiones', `select=estudiante_id,mision_id,mejor_errores,autoeval,actualizado&cartilla_id=eq.${c}&estudiante_id=in.(${ids})`) : [],
    ids ? leer<Estrella>('estrellas', `select=estudiante_id,motivo,cantidad,mision_id&cartilla_id=eq.${c}&estudiante_id=in.(${ids})&${rangoHora('creado')}`) : [],
    ids ? leer<Dia>('dias_practica', `select=estudiante_id,fecha&estudiante_id=in.(${ids})&${rango('fecha')}`) : [],
    cargarSala().then((cs) => cs.find((x) => x.id === cartilla) ?? null).catch(() => null),
    cargarPlan(grupo.id, cartilla).catch(() => [] as PlanTema[]),
    cargarPensum(cartilla).catch(() => null),
    cargarIndice().catch(() => null),
    identidadColegio(grupo.colegio_id).catch(() => null),
  ]);
  const primeraVez = new Set(estrellas.filter((e) => e.motivo === 'completar' && e.mision_id).map((e) => `${e.estudiante_id}|${e.mision_id}`));
  const delPeriodo = progreso.filter((x) => primeraVez.has(`${x.estudiante_id}|${x.mision_id}`));
  return { progreso: delPeriodo, estrellas, dias, sala, plan, pensum, indice, identidad };
}

function EsqueletoInforme() {
  return (
    <div className="esqueleto-pila" aria-busy="true" aria-label="Cargando informe">
      <div className="esqueleto esqueleto--tarjeta" />
      <div className="esqueleto-rejilla">
        <div className="esqueleto esqueleto--kpi" />
        <div className="esqueleto esqueleto--kpi" />
      </div>
      <div className="esqueleto esqueleto--tarjeta" />
    </div>
  );
}

function sugerenciasObservacion({
  apodo,
  dias,
  misiones,
  bien,
  practicar,
  calcos,
}: {
  apodo: string;
  dias: number;
  misiones: number;
  bien: string[];
  practicar: string[];
  calcos: string[];
}): { etiqueta: string; texto: string }[] {
  const lista: { etiqueta: string; texto: string }[] = [];

  if (bien.length > 0) {
    const temasBien = bien.slice(0, 2).join(' y ');
    lista.push({
      etiqueta: 'Destacar logro',
      texto: `${apodo} mostró buen avance en ${temasBien} durante este periodo y participó con entusiasmo en las actividades.`,
    });
  } else if (misiones > 0) {
    lista.push({
      etiqueta: 'Destacar avance',
      texto: `${apodo} avanzó con constancia en las actividades del periodo y completó ${misiones} ${misiones === 1 ? 'misión' : 'misiones'}.`,
    });
  } else {
    lista.push({
      etiqueta: 'Motivar inicio',
      texto: `${apodo} participa en clase y le ayudará mucho empezar a practicar en casa con su tarjeta del Cuaderno de Goma.`,
    });
  }

  if (calcos.length > 0) {
    lista.push({
      etiqueta: 'Actitud en clase',
      texto: `En clase se destacó por ${calcos.slice(0, 2).join(' y ')}, aportando un ambiente amable al grupo.`,
    });
  } else {
    lista.push({
      etiqueta: 'Actitud en clase',
      texto: `${apodo} se esfuerza en las actividades del salón y responde bien cuando se le acompaña paso a paso.`,
    });
  }

  if (practicar.length > 0) {
    const temaPracticar = practicar[0].replace(/\s*\(juego.*$/, '');
    lista.push({
      etiqueta: 'Práctica en casa',
      texto: `En casa conviene repasar ${temaPracticar} en sesiones cortas de 10 minutos para ganar más seguridad.`,
    });
  } else if (dias >= 5) {
    lista.push({
      etiqueta: 'Agradecer apoyo',
      texto: 'Gracias a la familia por acompañar la práctica en casa; mantener esta rutina corta ayudará a afianzar los próximos temas.',
    });
  } else {
    lista.push({
      etiqueta: 'Sugerir rutina',
      texto: 'Sugerimos practicar en casa dos o tres veces por semana en sesiones cortas para afianzar lo visto en clase.',
    });
  }

  return lista;
}

function textoParaFamilia({
  apodo,
  grupo,
  numero,
  desde,
  hasta,
  dias,
  misiones,
  bien,
  practicar,
  observacion,
}: {
  apodo: string;
  grupo: string;
  numero: string;
  desde: string;
  hasta: string;
  dias: number;
  misiones: number;
  bien: string[];
  practicar: string[];
  observacion: string;
}): string {
  const lineas = [
    `Resumen del periodo ${numero} · Grupo ${grupo}`,
    `Estudiante: ${apodo}`,
    '',
    `Entre el ${fechaCorta(desde)} y el ${fechaCorta(hasta)} practicó ${dias} ${dias === 1 ? 'día' : 'días'} y completó ${misiones} ${misiones === 1 ? 'misión' : 'misiones'} en El Cuaderno de Goma.`,
    `Avanza bien en: ${bien.length ? bien.join(', ') : 'sigue explorando los temas del periodo'}.`,
    `Para seguir practicando en casa: ${practicar.length ? practicar.join(', ') : dias ? 'repetir sus juegos favoritos para afianzar' : 'entrar con su tarjeta y jugar una misión al día'}.`,
  ];
  const obsLimpia = observacion.trim();
  if (obsLimpia) {
    lineas.push(`Observación: ${obsLimpia}`);
  }
  return lineas.join('\n');
}

export function InformePeriodo({ grupo, ninos, docente, soloLectura = false }: { grupo: GrupoDoc; ninos: Nino[]; docente?: string; soloLectura?: boolean }) {
  useTitulo(`Informe de ${grupo.nombre}`);
  const hoy = hoyCo();
  const ano = Number(hoy.slice(0, 4));
  const [periodos, setPeriodos] = useState<Record<string, Periodo>>(() => leerJson(LLAVE_PERIODOS, periodosPorDefecto(ano)));
  const [numero, setNumero] = useState(() => Object.entries(periodos).find(([, p]) => p.desde <= hoy && hoy <= p.hasta)?.[0] ?? '4');
  const p = periodos[numero];
  const [modo, setModo] = useState<'grupo' | 'ninos'>('grupo');
  const conCuenta = ninos.filter((n) => n.autorizacion);
  const carga = useCarga(() => leerInforme(grupo, conCuenta, p), `informe-${grupo.id}-${p.desde}-${p.hasta}`);
  const cambiar = (campo: keyof Periodo, v: string) => {
    if (!v) return;
    const nuevos = { ...periodos, [numero]: { ...p, [campo]: v } };
    setPeriodos(nuevos);
    guardarJson(LLAVE_PERIODOS, nuevos);
  };
  const imprimir = (m: 'grupo' | 'ninos') => {
    setModo(m);
    window.setTimeout(() => window.print(), 50);
  };
  const volver = soloLectura
    ? { ruta: '/docente/grupos', etiqueta: 'Mis grupos' }
    : { ruta: `/docente/grupos/${encodeURIComponent(grupo.id)}`, etiqueta: `Grupo ${grupo.nombre}` };
  return (
    <div className={`informe informe--${modo}`}>
      <div className="no-imprimir informe__controles-barra">
        <Encabezado titulo="Informe" volver={volver} ilustracion="informe" />
        <div className="informe__barra-acciones">
          <div className="informe__numeros" role="group" aria-label="Periodo">
            {['1', '2', '3', '4'].map((n) => (
              <button key={n} type="button" className="mes-chip" aria-pressed={numero === n} onClick={() => setNumero(n)}>
                P{n}
              </button>
            ))}
          </div>
          <div className="informe__fechas-inline">
            <input id="inf-desde" type="date" aria-label="Desde" value={p.desde} onChange={(e) => cambiar('desde', e.target.value)} />
            <input id="inf-hasta" type="date" aria-label="Hasta" value={p.hasta} min={p.desde} onChange={(e) => cambiar('hasta', e.target.value)} />
          </div>
          <div className="acciones">
            <Boton variante="primario" icono="imprimir" onClick={() => imprimir('grupo')}>Imprimir informe</Boton>
            <Boton icono="imprimir" disabled={!conCuenta.length} onClick={() => imprimir('ninos')}>Hojas por niño</Boton>
          </div>
        </div>
      </div>
      <Cargado carga={carga} esqueleto={<EsqueletoInforme />}>
        {(l) =>
          !conCuenta.length ? (
            <Panel>
              <Vacio
                titulo="Ningún niño tiene la autorización marcada"
                texto={
                  soloLectura
                    ? 'Este grupo archivado no tiene niños con autorización marcada para generar el informe.'
                    : 'El informe reúne lo que los niños juegan con su tarjeta, así que marque las autorizaciones de las familias en el grupo.'
                }
              >
                {!soloLectura && (
                  <Boton variante="primario" icono="grupos" ruta={`/docente/grupos/${encodeURIComponent(grupo.id)}`}>
                    Ir al grupo
                  </Boton>
                )}
              </Vacio>
            </Panel>
          ) : (
            <Contenido key={`${grupo.id}|${p.desde}`} l={l} grupo={grupo} ninos={conCuenta} numero={numero} p={p} docente={docente} />
          )
        }
      </Cargado>
    </div>
  );
}

// ---------------------------------------------------------------- Cálculos

interface TemaJuegos { nombre: string; juegos: { id: string; titulo: string }[] }

function temasDeSala(sala: CartillaJuegos | null): TemaJuegos[] {
  const m = new Map<string, TemaJuegos>();
  for (const j of sala?.juegos ?? []) {
    if (j.repaso) continue;
    const t = j.tema || j.titulo;
    if (!m.has(t)) m.set(t, { nombre: t, juegos: [] });
    m.get(t)!.juegos.push({ id: j.id, titulo: j.titulo });
  }
  return [...m.values()];
}

function Contenido({ l, grupo, ninos, numero, p, docente }: { l: Lectura; grupo: GrupoDoc; ninos: Nino[]; numero: string; p: Periodo; docente?: string }) {
  const esTransicion = esGradoTransicion(grupo.grado);
  const anoEscolar = Number(p.desde.slice(0, 4)) || Number(hoyCo().slice(0, 4));
  const numPeriodo = Number(numero) || 1;
  const llaveObs = `${grupo.id}|${p.desde}`;
  const [obs, setObs] = useState<Record<string, string>>(() => leerJson<Record<string, Record<string, string>>>(LLAVE_OBS, {})[llaveObs] ?? {});
  const [dimensionesPorNino, setDimensionesPorNino] = useState<Record<string, RegistroDimensiones>>(() => {
    if (!esTransicion) return {};
    const inicial = leerJson<Record<string, Record<string, string>>>(LLAVE_OBS, {})[llaveObs] ?? {};
    const mapa: Record<string, RegistroDimensiones> = {};
    for (const [k, v] of Object.entries(inicial)) {
      if (!k.startsWith('dim:')) continue;
      const reg = leerRegistroDimensiones(v);
      if (Object.keys(reg).length > 0) mapa[k.slice(4)] = reg;
    }
    return mapa;
  });
  const [dimEnNube, setDimEnNube] = useState(true);
  const [dimSinRed, setDimSinRed] = useState(false);
  const [estadoGuardadoDim, setEstadoGuardadoDim] = useState<
    Record<string, 'guardando' | 'nube' | 'pendiente' | 'local'>
  >({});
  const timersDimRef = useRef<Map<string, number>>(new Map());
  const colaDim = useColaDimensiones();
  const [vista, setVista] = useState<'grupo' | 'ninos'>('grupo');
  const [formatoNino, setFormatoNino] = useState<'dimensiones' | 'practica'>(() => (esTransicion ? 'dimensiones' : 'practica'));
  const [dimensionActiva, setDimensionActiva] = useState<Record<string, IdDimension>>({});
  const [soloPendientes, setSoloPendientes] = useState(false);
  const [copiadoId, setCopiadoId] = useState<string | null>(null);
  const [respaldoCopiar, setRespaldoCopiar] = useState<{ id: string; texto: string } | null>(null);
  const usarDimensiones = esTransicion && formatoNino === 'dimensiones';

  const idsNinos = useMemo(() => ninos.map((n) => n.id), [ninos]);
  const bitacoraCarga = useCarga(
    () => cargarBitacoraEstudiantes(idsNinos),
    `informe-bitacora-${grupo.id}-${idsNinos.length}`,
  );
  const bitacoraPorNino = useMemo(() => {
    const mapa = new Map<string, NotaBitacora[]>();
    for (const nota of bitacoraCarga.datos?.notas ?? []) {
      const lista = mapa.get(nota.estudiante_id) ?? [];
      lista.push(nota);
      mapa.set(nota.estudiante_id, lista);
    }
    return mapa;
  }, [bitacoraCarga.datos]);
  const falta024Bitacora = bitacoraCarga.datos?.activoEnNube === false;

  useEffect(() => {
    if (!esTransicion) return;
    let cancelado = false;
    const iniciales = leerJson<Record<string, Record<string, string>>>(LLAVE_OBS, {})[llaveObs] ?? {};
    const locales: Record<string, RegistroDimensiones> = {};
    for (const [k, v] of Object.entries(iniciales)) {
      if (!k.startsWith('dim:')) continue;
      const reg = leerRegistroDimensiones(v);
      if (Object.keys(reg).length > 0) locales[k.slice(4)] = reg;
    }

    void cargarDimensionesGrupo(grupo.id, anoEscolar, numPeriodo, locales, (confirmados) => {
      if (cancelado || confirmados.length === 0) return;
      setObs((prev) => {
        const next = { ...prev };
        let cambio = false;
        for (const id of confirmados) {
          const clave = `dim:${id}`;
          if (clave in next) {
            delete next[clave];
            cambio = true;
          }
        }
        return cambio ? next : prev;
      });
    }).then((res) => {
      if (cancelado) return;
      setDimensionesPorNino(res.porNino);
      setDimEnNube(res.activoEnNube);
      setDimSinRed(res.sinRed);
    });

    return () => {
      cancelado = true;
    };
  }, [esTransicion, grupo.id, anoEscolar, numPeriodo, llaveObs]);

  useEffect(() => {
    const mapaTimers = timersDimRef.current;
    return () => {
      mapaTimers.forEach((t) => window.clearTimeout(t));
      mapaTimers.clear();
    };
  }, []);

  useEffect(() => {
    const todas = leerJson<Record<string, Record<string, string>>>(LLAVE_OBS, {});
    guardarJson(LLAVE_OBS, { ...todas, [llaveObs]: obs });
  }, [obs, llaveObs]);

  useEffect(() => {
    if (!copiadoId) return;
    const t = window.setTimeout(() => setCopiadoId(null), 2500);
    return () => window.clearTimeout(t);
  }, [copiadoId]);

  const copiarParaFamilia = async (id: string, texto: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('sin-portapapeles');
      await navigator.clipboard.writeText(texto);
      setRespaldoCopiar((prev) => (prev?.id === id ? null : prev));
      setCopiadoId(id);
    } catch {
      setCopiadoId(null);
      setRespaldoCopiar({ id, texto });
    }
  };

  const escribir = (k: string, v: string) => setObs((o) => ({ ...o, [k]: v }));
  const llaveDim = (ninoId: string) => `dim:${ninoId}`;
  const registroDe = (ninoId: string): RegistroDimensiones => dimensionesPorNino[ninoId] ?? {};

  const persistirDimension = (
    ninoId: string,
    dimId: IdDimension,
    entrada: EntradaDimension,
    registroCompleto: RegistroDimensiones,
  ) => {
    setEstadoGuardadoDim((prev) => ({ ...prev, [ninoId]: 'guardando' }));
    void guardarDimensionNino({
      estudianteId: ninoId,
      grupoId: grupo.id,
      anoEscolar,
      periodo: numPeriodo,
      dimension: dimId,
      entrada,
    }).then((res) => {
      if (res.degradado) {
        setDimEnNube(false);
        setEstadoGuardadoDim((prev) => ({ ...prev, [ninoId]: 'local' }));
        // Conserva copia en almacenamiento local mientras la tabla en la nube no responde.
        setObs((prev) => ({ ...prev, [llaveDim(ninoId)]: JSON.stringify(registroCompleto) }));
      } else if (res.pendiente) {
        setDimSinRed(true);
        setEstadoGuardadoDim((prev) => ({ ...prev, [ninoId]: 'pendiente' }));
      } else {
        setDimEnNube(true);
        setDimSinRed(false);
        setEstadoGuardadoDim((prev) => ({ ...prev, [ninoId]: 'nube' }));
      }
    });
  };

  const actualizarDimension = (
    ninoId: string,
    dimId: IdDimension,
    cambio: (actual: EntradaDimension) => EntradaDimension,
    demorar = false,
  ) => {
    setDimensionesPorNino((prev) => {
      const reg = prev[ninoId] ?? {};
      const actual = reg[dimId] ?? { frases: [], libre: '' };
      const nueva = cambio(actual);
      const siguiente: RegistroDimensiones = { ...reg };
      if (nueva.frases.length > 0 || nueva.libre) {
        siguiente[dimId] = nueva;
      } else {
        delete siguiente[dimId];
      }
      const claveTimer = `${ninoId}|${dimId}`;
      const previo = timersDimRef.current.get(claveTimer);
      if (previo !== undefined) {
        window.clearTimeout(previo);
        timersDimRef.current.delete(claveTimer);
      }
      if (demorar) {
        const t = window.setTimeout(() => {
          timersDimRef.current.delete(claveTimer);
          persistirDimension(ninoId, dimId, nueva, siguiente);
        }, 450);
        timersDimRef.current.set(claveTimer, t);
      } else {
        persistirDimension(ninoId, dimId, nueva, siguiente);
      }
      return { ...prev, [ninoId]: siguiente };
    });
  };
  const alternarFrase = (ninoId: string, dimId: IdDimension, fraseId: string) => {
    actualizarDimension(
      ninoId,
      dimId,
      (actual) => {
        const yaEsta = actual.frases.includes(fraseId);
        const frases = yaEsta ? actual.frases.filter((x) => x !== fraseId) : [...actual.frases, fraseId];
        return { ...actual, frases };
      },
      false,
    );
  };
  const escribirLibreDimension = (ninoId: string, dimId: IdDimension, valor: string) => {
    actualizarDimension(
      ninoId,
      dimId,
      (actual) => ({
        ...actual,
        libre: valor.slice(0, MAX_LIBRE_DIMENSION),
      }),
      true,
    );
  };
  const confirmarLibreDimension = (ninoId: string, dimId: IdDimension) => {
    const claveTimer = `${ninoId}|${dimId}`;
    const previo = timersDimRef.current.get(claveTimer);
    if (previo === undefined) return;
    window.clearTimeout(previo);
    timersDimRef.current.delete(claveTimer);
    const reg = registroDe(ninoId);
    const entrada = reg[dimId] ?? { frases: [], libre: '' };
    persistirDimension(ninoId, dimId, entrada, reg);
  };
  const aplicarSugerencia = (id: string, frase: string) => {
    setObs((prev) => {
      const actual = (prev[id] ?? '').trim();
      if (!actual) return { ...prev, [id]: frase };
      if (actual.includes(frase)) return prev;
      return { ...prev, [id]: `${actual} ${frase}` };
    });
  };

  const temas = useMemo(() => temasDeSala(l.sala), [l.sala]);
  const N = ninos.length;
  const activos = new Set(l.dias.map((d) => d.estudiante_id));
  const plantilla = useMemo(() => ({ g: grupo, cartilla: cartillaDeGrupo(grupo), color: '', plan: l.plan, pensum: l.pensum }), [grupo, l]);
  const dados = l.plan
    .filter((f) => [f.clase1, f.clase2].some((d) => d && d >= p.desde && d <= p.hasta))
    .map((f) => ({ ...temaDe(plantilla, l.indice, f.tema_id), estado: f.estado }));
  const misPlanes = useMisPlanes().filter((x) => x.fecha && x.fecha >= p.desde && x.fecha <= p.hasta && x.cartilla === cartillaDeGrupo(grupo));

  const porTema: Dato[] = temas.flatMap((t) => {
    const ids = t.juegos.map((j) => j.id);
    let fluido = 0;
    let costo = 0;
    for (const n of ninos) {
      const hechas = l.progreso.filter((x) => x.estudiante_id === n.id && ids.includes(x.mision_id));
      if (!hechas.length) continue;
      if (Math.min(...hechas.map((x) => x.mejor_errores)) <= 1) fluido++;
      else costo++;
    }
    return fluido + costo ? [{ etiqueta: t.nombre, nombre: t.nombre, valor: fluido, resto: costo, texto: `${fluido + costo} de ${N}` }] : [];
  });
  const motivos = Object.keys(CALCOMANIAS) as (keyof typeof CALCOMANIAS)[];
  const conductas: Dato[] = motivos.map((m) => ({ etiqueta: CALCOMANIAS[m].nombre, nombre: CALCOMANIAS[m].nombre, valor: l.estrellas.filter((e) => e.motivo === m).reduce((a, e) => a + e.cantidad, 0) }));
  const caritas = ([3, 2, 1] as const).map((v) => l.progreso.filter((x) => x.autoeval === v).length);
  const refuerzo = ninos.filter((n) => !activos.has(n.id) || l.progreso.filter((x) => x.estudiante_id === n.id && x.mejor_errores >= COSTO).length >= 2).length;
  const materia = [l.pensum?.materia, l.pensum?.gradoNombre].filter(Boolean).join(' · ');
  const conObs = ninos.filter((n) =>
    usarDimensiones ? contarDimensionesConContenido(registroDe(n.id)) > 0 : Boolean(obs[n.id]?.trim()),
  ).length;
  const sinObs = ninos.length - conObs;

  const membrete = (titulo: string) => (
    <div className="informe__membrete" style={{ ['--c1' as string]: l.identidad?.color_1 ?? '#1f3866', ['--c2' as string]: l.identidad?.color_2 ?? '#c94a6d' }}>
      {l.identidad?.escudo ? <img src={l.identidad.escudo} alt="" /> : <span className="informe__escudo-hueco" aria-hidden="true" />}
      <div>
        <p className="informe__colegio">{l.identidad?.nombre ?? 'Institución educativa'}</p>
        <p className="informe__titulo">{titulo}</p>
      </div>
    </div>
  );

  const totalEstrellas = l.estrellas.reduce((a, e) => a + e.cantidad, 0);
  const promedioActivos = N > 0 ? Math.round((activos.size / N) * 100) : 0;
  const matGrupo = claveMateria(l.pensum?.materia ?? cartillaDeGrupo(grupo)) ?? 'matematicas';
  const barrasMaterias: { clave: ClaveMateria; nombre: string; pct: number }[] = (
    ['matematicas', 'espanol', 'ingles', 'artistica'] as const
  ).map((clave) => ({
    clave,
    nombre: MATERIAS_INFO[clave].nombre,
    pct: clave === matGrupo ? promedioActivos : 0,
  }));

  return (
    <div className={`informe-vista informe-vista--${vista}`}>
      <div className="informe-kpis no-imprimir" aria-label="Resumen del periodo">
        <Widget icono="grupos" titulo="Niños activos" dato={activos.size} linea={`de ${N} en el grupo`} />
        <Widget icono="juegos" titulo="Juegos jugados" dato={l.progreso.length} linea="Misiones completadas" />
        <Widget icono="estrella" titulo="Estrellas" dato={totalEstrellas} linea="En este periodo" />
        <Widget icono="uso" titulo="Promedio" dato={`${promedioActivos}%`} linea="Participación del grupo" />
      </div>

      <Widget icono="uso" titulo="Avance por materia" className="no-imprimir">
        <div className="informe-barras-mat">
          {barrasMaterias.map((b) => (
            <div key={b.clave} className="informe-barra-fila" data-materia={b.clave}>
              <span className="informe-barra-fila__nombre">{b.nombre}</span>
              <span className="informe-barra-fila__pista" aria-hidden="true">
                <span className="informe-barra-fila__relleno" style={{ width: `${Math.max(b.pct, b.pct > 0 ? 8 : 0)}%` }} />
              </span>
              <span className="informe-barra-fila__valor">{b.pct}%</span>
            </div>
          ))}
        </div>
      </Widget>

      <div className="informe__tabs no-imprimir" role="tablist" aria-label="Partes del informe">
        <button
          type="button"
          role="tab"
          aria-selected={vista === 'grupo'}
          className={`informe__tab${vista === 'grupo' ? ' informe__tab--activa' : ''}`}
          onClick={() => setVista('grupo')}
        >
          Resumen del grupo
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={vista === 'ninos'}
          className={`informe__tab${vista === 'ninos' ? ' informe__tab--activa' : ''}`}
          onClick={() => setVista('ninos')}
        >
          Hojas de los niños ({ninos.length})
        </button>
      </div>

      <section className="informe-grupo hoja-informe" aria-label="Informe del grupo">
        {membrete(`Informe del periodo ${numero}`)}
        <p className="informe__datos">
          <span><b>Grupo:</b> {grupo.nombre}</span>
          {materia && <span><b>Área:</b> {materia}</span>}
          {docente && <span><b>Docente:</b> {docente}</span>}
          <span><b>Periodo:</b> {numero} ({fechaCorta(p.desde)} a {fechaCorta(p.hasta)})</span>
        </p>
        <Cifras>
          <Cifra icono="grupos" valor={String(activos.size)} de={`de ${N}`} etiqueta="Practicaron en el periodo" nota={porciento(activos.size, N)} />
          <Cifra icono="calendario" valor={activos.size ? (l.dias.length / activos.size).toLocaleString('es-CO', { maximumFractionDigits: 1 }) : '0'} etiqueta="Días de práctica por niño activo" />
          <Cifra icono="estrella" valor={String(l.progreso.length)} etiqueta="Misiones completadas" />
          <Cifra icono="ayuda" valor={String(refuerzo)} etiqueta="Necesitan refuerzo" nota="Sin nombres en este informe" />
        </Cifras>
        <div className="informe__dos">
          <div className="informe__bloque">
            <h3>Temas dados en clase</h3>
            {dados.length + misPlanes.length ? (
              <ul className="informe__lista">
                {dados.map((t, i) => <li key={i}>{t.nombre}{t.estado === 'hecho' ? ' ✓' : ''}</li>)}
                {misPlanes.map((x) => <li key={x.id}>{tituloPlan(x)}</li>)}
              </ul>
            ) : (
              <p className="meta">Sin temas con fecha en este periodo (se ponen en Mi mes).</p>
            )}
          </div>
          <div className="informe__bloque">
            <h3>Cómo se sintieron</h3>
            <p className="informe__caritas">
              <span className="informe__carita"><strong>{caritas[0]}</strong> <span>Muy bien</span></span>
              <span className="informe__carita"><strong>{caritas[1]}</strong> <span>Bien</span></span>
              <span className="informe__carita"><strong>{caritas[2]}</strong> <span>Con reto</span></span>
            </p>
            <h3>Conductas reconocidas</h3>
            <Barras datos={conductas} />
          </div>
        </div>
        <h3>Avance por tema</h3>
        {porTema.length ? <Barras datos={porTema} maximo={N} leyenda={['Con 0 o 1 error', 'Les costó más']} /> : <p className="meta">Sin misiones completadas en este periodo.</p>}
        <div className="campo informe__obs">
          <label htmlFor="obs-grupo">Observación del docente</label>
          <textarea id="obs-grupo" rows={3} value={obs.grupo ?? ''} onChange={(e) => escribir('grupo', e.target.value)} />
          {obs.grupo?.trim() && <span className="informe__guardado no-imprimir">Guardada en este aparato</span>}
          <p className="informe__obs-impresa">{obs.grupo}</p>
        </div>
        <p className="informe__pie">Datos de El Cuaderno de Goma: cuenta lo que los niños juegan con su tarjeta y complementa la evaluación institucional, pero no es una nota.</p>
      </section>

      <section className={`hojas-ninos${usarDimensiones ? ' hojas-ninos--transicion' : ''}`} aria-label="Hojas de los niños">
        <div className="hojas-ninos__barra no-imprimir">
          <div>
            <h2>{usarDimensiones ? 'Informe descriptivo de transición' : 'Hojas para las familias'}</h2>
            <p className="meta">
              {usarDimensiones
                ? `Hojas con dimensiones diligenciadas: ${conObs} de ${ninos.length}`
                : `Observaciones listas: ${conObs} de ${ninos.length}`}
            </p>
          </div>
          <div className="hojas-ninos__controles">
            {esTransicion && (
              <div className="informe__formato" role="group" aria-label="Formato de la hoja del niño">
                <button
                  type="button"
                  className={`informe__filtro-chip${formatoNino === 'dimensiones' ? ' informe__filtro-chip--activo' : ''}`}
                  aria-pressed={formatoNino === 'dimensiones'}
                  onClick={() => setFormatoNino('dimensiones')}
                >
                  Por dimensiones
                </button>
                <button
                  type="button"
                  className={`informe__filtro-chip${formatoNino === 'practica' ? ' informe__filtro-chip--activo' : ''}`}
                  aria-pressed={formatoNino === 'practica'}
                  onClick={() => setFormatoNino('practica')}
                >
                  Resumen de práctica
                </button>
              </div>
            )}
            <button
              type="button"
              className={`informe__filtro-chip${soloPendientes ? ' informe__filtro-chip--activo' : ''}`}
              aria-pressed={soloPendientes}
              onClick={() => setSoloPendientes((v) => !v)}
            >
              Solo pendientes ({sinObs})
            </button>
          </div>
        </div>

        {soloPendientes && sinObs === 0 && (
          <div className="hojas-ninos__completo no-imprimir">
            <p>
              {usarDimensiones
                ? 'Todas las hojas descriptivas de los niños tienen al menos una dimensión lista.'
                : 'Todas las observaciones de los niños están listas.'}
            </p>
            <Boton variante="secundario" onClick={() => setSoloPendientes(false)}>
              Ver todas las hojas
            </Boton>
          </div>
        )}

        {ninos.map((n) => {
          if (usarDimensiones) {
            const registro = registroDe(n.id);
            const dimsListas = contarDimensionesConContenido(registro);
            const ocultoEnPantalla = soloPendientes && dimsListas > 0;
            const activaId = dimensionActiva[n.id] ?? 'cognitiva';
            const activaDim = DIMENSIONES_TRANSICION.find((d) => d.id === activaId) ?? DIMENSIONES_TRANSICION[0];
            const entradaActiva = registro[activaDim.id] ?? { frases: [], libre: '' };
            const parrafos = DIMENSIONES_TRANSICION.map((dim) => ({
              dim,
              texto: armarParrafoDimension(n.apodo, dim, registro[dim.id]),
            }));
            const conParrafo = parrafos.filter((x) => x.texto);
            const totalChars = conParrafo.reduce((acc, x) => acc + x.texto.length, 0);
            const claseDensidad =
              totalChars > 850
                ? ' hoja-nino--transicion-densa'
                : totalChars > 520
                  ? ' hoja-nino--transicion-compacta'
                  : '';
            const notasPrivadas = bitacoraPorNino.get(n.id) ?? [];
            const mostrarPanelLado = notasPrivadas.length > 0 || falta024Bitacora;

            return (
              <article
                key={n.id}
                className={`hoja-nino hoja-nino--transicion${claseDensidad}${ocultoEnPantalla ? ' hoja-nino--oculta-pantalla' : ''}`}
              >
                {membrete(`Informe descriptivo de transición · Periodo ${numero} · ${grupo.nombre}`)}
                <div className="hoja-transicion__encabezado">
                  <h3 className="hoja-nino__nombre">{n.apodo}</h3>
                  <span className="hoja-transicion__periodo">
                    {fechaCorta(p.desde)} a {fechaCorta(p.hasta)}
                  </span>
                  <span className="hoja-transicion__progreso no-imprimir">
                    {dimsListas} de {DIMENSIONES_TRANSICION.length} dimensiones listas
                  </span>
                </div>

                <div className="hoja-transicion__editor no-imprimir">
                  <p className="meta">
                    {!dimEnNube || colaDim.degradado
                      ? `Elija una dimensión, toque una o varias frases base que describan el avance de ${n.apodo} y agregue una nota corta si lo desea; mientras la nube no responde, lo escrito queda respaldado en este aparato.`
                      : dimSinRed || colaDim.sinRed || colaDim.porSubir > 0
                        ? `Elija una dimensión, toque una o varias frases base que describan el avance de ${n.apodo} y agregue una nota corta si lo desea; lo que escriba sin señal queda guardado aquí y subirá solo al volver internet.`
                        : `Elija una dimensión, toque una o varias frases base que describan el avance de ${n.apodo} y agregue una nota corta si lo desea; lo escrito se guarda en la nube bajo su cuenta y funciona también sin señal.`}
                  </p>
                  <div className="dim-selector" role="tablist" aria-label={`Dimensiones de ${n.apodo}`}>
                    {DIMENSIONES_TRANSICION.map((dim) => {
                      const e = registro[dim.id];
                      const lista = Boolean(e && (e.frases.length > 0 || e.libre.trim().length > 0));
                      const activa = dim.id === activaDim.id;
                      return (
                        <button
                          key={dim.id}
                          type="button"
                          role="tab"
                          aria-selected={activa}
                          className={`dim-selector__btn${activa ? ' dim-selector__btn--activa' : ''}${lista ? ' dim-selector__btn--lista' : ''}`}
                          onClick={() => setDimensionActiva((prev) => ({ ...prev, [n.id]: dim.id }))}
                        >
                          <Icono nombre={dim.icono} tam={20} />
                          <span className="dim-selector__nombre">{dim.nombre.replace('Dimensión ', '')}</span>
                          {lista && (
                            <span className="dim-selector__marca" aria-label="Con contenido">
                              <Icono nombre="marca" tam={16} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="dim-panel" role="tabpanel" aria-label={`${activaDim.nombre} de ${n.apodo}`}>
                    <div className="dim-panel__cabeza">
                      <Icono nombre={activaDim.icono} tam={22} />
                      <div>
                        <h4>{activaDim.nombre}</h4>
                        <p className="meta">{activaDim.descripcion}</p>
                      </div>
                    </div>
                    <div className="dim-frases" role="group" aria-label={`Frases base de ${activaDim.nombre}`}>
                      {activaDim.frases.map((f) => {
                        const elegida = entradaActiva.frases.includes(f.id);
                        return (
                          <button
                            key={f.id}
                            type="button"
                            className={`dim-frase${elegida ? ' dim-frase--elegida' : ''}`}
                            aria-pressed={elegida}
                            onClick={() => alternarFrase(n.id, activaDim.id, f.id)}
                          >
                            <span className="dim-frase__icono" aria-hidden="true">
                              <Icono nombre={elegida ? 'marca' : 'crear'} tam={18} />
                            </span>
                            <span className="dim-frase__texto">{capitalizar(f.texto)}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="campo dim-libre">
                      <div className="dim-libre__cabeza">
                        <label htmlFor={`dim-libre-${n.id}-${activaDim.id}`}>
                          Nota corta opcional para {activaDim.nombre.toLowerCase()}
                        </label>
                        <span className="meta" aria-live="polite">
                          {entradaActiva.libre.length}/{MAX_LIBRE_DIMENSION}
                        </span>
                      </div>
                      <input
                        id={`dim-libre-${n.id}-${activaDim.id}`}
                        type="text"
                        maxLength={MAX_LIBRE_DIMENSION}
                        placeholder="Ej.: disfruta compartir sus dibujos y explicar cómo los hizo"
                        value={entradaActiva.libre}
                        onChange={(e) => escribirLibreDimension(n.id, activaDim.id, e.target.value)}
                        onBlur={() => confirmarLibreDimension(n.id, activaDim.id)}
                      />
                    </div>
                    {dimsListas > 0 && (
                      <span className="informe__guardado">
                        {estadoGuardadoDim[n.id] === 'guardando'
                          ? 'Guardando…'
                          : estadoGuardadoDim[n.id] === 'local' || !dimEnNube || colaDim.degradado
                            ? 'Guardado en este aparato (sin respaldo en la nube por ahora)'
                            : estadoGuardadoDim[n.id] === 'pendiente' || dimSinRed || colaDim.sinRed
                              ? 'Guardado en este aparato, subirá solo al volver la señal'
                              : 'Guardado en la nube'}
                      </span>
                    )}
                  </div>
                </div>

                {mostrarPanelLado && (
                  <aside className="informe-bitacora-lado no-imprimir" aria-label={`Bitácora privada de ${n.apodo}`}>
                    <div className="informe-bitacora-lado__cabeza">
                      <span>Bitácora privada</span>
                      <span className="meta">No se imprime</span>
                    </div>
                    {falta024Bitacora && notasPrivadas.length === 0 ? (
                      <p className="meta">La bitácora en la nube se activa con la migración 024.</p>
                    ) : (
                      <ul className="bitacora__lista">
                        {notasPrivadas.slice(0, 5).map((nota, idx) => (
                          <li key={`${nota.creado_en}-${idx}`} className="bitacora__item">
                            <div className="bitacora__item-meta">
                              <span>{fechaCorta(nota.creado_en.slice(0, 10))}</span>
                              {nota.etiqueta && <span className="bitacora__tag">{nota.etiqueta}</span>}
                            </div>
                            <p>{nota.texto}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </aside>
                )}

                <div className="hoja-transicion__vista" aria-label={`Vista previa del informe descriptivo de ${n.apodo}`}>
                  <div className="hoja-transicion__vista-titulo no-imprimir">
                    <Icono nombre="documento" tam={18} />
                    <span>Vista previa para imprimir (media carta)</span>
                  </div>
                  {conParrafo.length === 0 ? (
                    <p className="meta no-imprimir">
                      A medida que elija frases base arriba, aquí se armará un párrafo fluido por cada dimensión.
                    </p>
                  ) : null}
                  <div className={`hoja-transicion__grid${conParrafo.length === 0 ? ' hoja-transicion__grid--vacia' : ''}`}>
                    {parrafos.map(({ dim, texto }) => (
                      <div
                        key={dim.id}
                        className={`hoja-transicion__item${!texto ? ' hoja-transicion__item--vacio' : ''}`}
                      >
                        <p className="hoja-transicion__dim-titulo">{dim.nombre}</p>
                        {texto ? (
                          <p className="hoja-transicion__parrafo">{texto}</p>
                        ) : (
                          <p className="hoja-transicion__pendiente no-imprimir">Sin frases elegidas todavía.</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="hoja-nino__copiar no-imprimir">
                  <Boton
                    variante="secundario"
                    icono={copiadoId === n.id ? 'marca' : 'copiar'}
                    onClick={() =>
                      void copiarParaFamilia(
                        n.id,
                        textoDescriptivoParaFamilia({
                          apodo: n.apodo,
                          grupo: grupo.nombre,
                          numero,
                          desde: fechaCorta(p.desde),
                          hasta: fechaCorta(p.hasta),
                          registro,
                        }),
                      )
                    }
                  >
                    {copiadoId === n.id ? 'Informe copiado' : 'Copiar para la familia'}
                  </Boton>
                  {copiadoId === n.id && (
                    <span className="meta" role="status">
                      Listo para pegar en WhatsApp o correo usando solo el apodo y el avance descriptivo.
                    </span>
                  )}
                  {respaldoCopiar?.id === n.id && (
                    <div className="hoja-nino__respaldo">
                      <p className="meta">Mantenga presionado para copiar.</p>
                      <textarea
                        readOnly
                        rows={6}
                        value={respaldoCopiar.texto}
                        aria-label={`Informe descriptivo para la familia de ${n.apodo}`}
                        onFocus={(e) => e.currentTarget.select()}
                      />
                      <Boton onClick={() => setRespaldoCopiar(null)}>Cerrar</Boton>
                    </div>
                  )}
                </div>

                <div className="hoja-transicion__pie">
                  <p className="hoja-transicion__nota">
                    Evaluación descriptiva del desarrollo en transición, sin calificación numérica.
                  </p>
                  <p className="hoja-nino__firma">Firma del acudiente: ______________________________</p>
                </div>
              </article>
            );
          }

          const prog = l.progreso.filter((x) => x.estudiante_id === n.id);
          const dias = l.dias.filter((d) => d.estudiante_id === n.id).length;
          const suyas = motivos.map((m) => ({ m, c: l.estrellas.filter((e) => e.estudiante_id === n.id && e.motivo === m).reduce((a, e) => a + e.cantidad, 0) })).filter((x) => x.c > 0);
          const bien: string[] = [];
          const practicar: string[] = [];
          for (const t of temas) {
            const hechas = prog.filter((x) => t.juegos.some((j) => j.id === x.mision_id));
            if (!hechas.length) continue;
            const peor = hechas.find((x) => x.mejor_errores >= COSTO);
            if (Math.min(...hechas.map((x) => x.mejor_errores)) <= 1 && !peor) bien.push(t.nombre);
            if (peor) practicar.push(`${t.nombre} (juego "${t.juegos.find((j) => j.id === peor.mision_id)?.titulo}")`);
          }
          const tieneObs = Boolean(obs[n.id]?.trim());
          const ocultoEnPantalla = soloPendientes && tieneObs;
          const sugerencias = sugerenciasObservacion({
            apodo: n.apodo,
            dias,
            misiones: prog.length,
            bien,
            practicar,
            calcos: suyas.map(({ m }) => CALCOMANIAS[m].nombre.toLowerCase()),
          });

          return (
            <article key={n.id} className={`hoja-nino${ocultoEnPantalla ? ' hoja-nino--oculta-pantalla' : ''}`}>
              {membrete(`Periodo ${numero} · ${grupo.nombre}`)}
              <h3 className="hoja-nino__nombre">{n.apodo}</h3>
              <div className="hoja-nino__resumen no-imprimir" aria-hidden="true">
                <span className="hoja-nino__dato">
                  <strong>{dias}</strong>
                  <span>{dias === 1 ? 'día' : 'días'}</span>
                </span>
                <span className="hoja-nino__dato">
                  <strong>{prog.length}</strong>
                  <span>{prog.length === 1 ? 'misión' : 'misiones'}</span>
                </span>
              </div>
              <p>
                Practicó <b>{dias}</b> {dias === 1 ? 'día' : 'días'} y completó <b>{prog.length}</b> {prog.length === 1 ? 'misión' : 'misiones'} entre el {fechaCorta(p.desde)} y el {fechaCorta(p.hasta)}.
              </p>
              {suyas.length > 0 && (
                <div className="hoja-nino__calcos">
                  {suyas.map(({ m, c }) => (
                    <span key={m} title={CALCOMANIAS[m].nombre}>
                      <Calcomania tipo={m} alto={28} className="hoja-nino__calco" /> {CALCOMANIAS[m].nombre} × {c}
                    </span>
                  ))}
                </div>
              )}
              <p><b>Avanza bien en:</b> {bien.length ? bien.join(', ') : 'sigue explorando los temas del periodo'}.</p>
              <p><b>Para seguir practicando en casa:</b> {practicar.length ? practicar.join(', ') : dias ? 'repetir sus juegos favoritos para afianzar' : 'entrar con su tarjeta y jugar una misión al día'}.</p>
              {(() => {
                const notasPrivadas = bitacoraPorNino.get(n.id) ?? [];
                const mostrarPanelLado = notasPrivadas.length > 0 || falta024Bitacora;
                return (
                  <div className={`informe-obs-con-bitacora${mostrarPanelLado ? ' informe-obs-con-bitacora--con-panel' : ''}`}>
                    <div className="campo informe__obs">
                      <label htmlFor={`obs-${n.id}`}>Observación para {n.apodo}</label>
                      <div className="informe__sugerencias no-imprimir" role="group" aria-label={`Sugerencias de observación para ${n.apodo}`}>
                        {sugerencias.map((s) => (
                          <button
                            key={s.etiqueta}
                            type="button"
                            className="informe__sug-chip"
                            onClick={() => aplicarSugerencia(n.id, s.texto)}
                          >
                            + {s.etiqueta}
                          </button>
                        ))}
                      </div>
                      <textarea id={`obs-${n.id}`} rows={2} value={obs[n.id] ?? ''} onChange={(e) => escribir(n.id, e.target.value)} />
                      {tieneObs && <span className="informe__guardado no-imprimir">Guardada en este aparato</span>}
                      <p className="informe__obs-impresa">{obs[n.id]}</p>
                    </div>
                    {mostrarPanelLado && (
                      <aside className="informe-bitacora-lado no-imprimir" aria-label={`Bitácora privada de ${n.apodo}`}>
                        <div className="informe-bitacora-lado__cabeza">
                          <span>Bitácora privada</span>
                          <span className="meta">No se imprime</span>
                        </div>
                        {falta024Bitacora && notasPrivadas.length === 0 ? (
                          <p className="meta">
                            La bitácora en la nube se activa con la migración 024.
                          </p>
                        ) : (
                          <ul className="bitacora__lista">
                            {notasPrivadas.slice(0, 5).map((nota, idx) => (
                              <li key={`${nota.creado_en}-${idx}`} className="bitacora__item">
                                <div className="bitacora__item-meta">
                                  <span>{fechaCorta(nota.creado_en.slice(0, 10))}</span>
                                  {nota.etiqueta && <span className="bitacora__tag">{nota.etiqueta}</span>}
                                </div>
                                <p>{nota.texto}</p>
                              </li>
                            ))}
                          </ul>
                        )}
                      </aside>
                    )}
                  </div>
                );
              })()}
              <div className="hoja-nino__copiar no-imprimir">
                <Boton
                  variante="secundario"
                  icono={copiadoId === n.id ? 'marca' : 'copiar'}
                  onClick={() =>
                    void copiarParaFamilia(
                      n.id,
                      textoParaFamilia({
                        apodo: n.apodo,
                        grupo: grupo.nombre,
                        numero,
                        desde: p.desde,
                        hasta: p.hasta,
                        dias,
                        misiones: prog.length,
                        bien,
                        practicar,
                        observacion: obs[n.id] ?? '',
                      }),
                    )
                  }
                >
                  {copiadoId === n.id ? 'Mensaje copiado' : 'Copiar para la familia'}
                </Boton>
                {copiadoId === n.id && (
                  <span className="meta" role="status">
                    Listo para pegar en WhatsApp o correo (solo el apodo, sin datos sensibles).
                  </span>
                )}
                {respaldoCopiar?.id === n.id && (
                  <div className="hoja-nino__respaldo">
                    <p className="meta">Mantenga presionado para copiar.</p>
                    <textarea
                      readOnly
                      rows={5}
                      value={respaldoCopiar.texto}
                      aria-label={`Resumen para la familia de ${n.apodo}`}
                      onFocus={(e) => e.currentTarget.select()}
                    />
                    <Boton onClick={() => setRespaldoCopiar(null)}>Cerrar</Boton>
                  </div>
                )}
              </div>
              <p className="hoja-nino__firma">Firma del acudiente: ______________________________</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
