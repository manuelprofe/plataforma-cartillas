// Informe de periodo (/docente/grupos/:g/informe), ficha docs/fichas/informe-periodo.md. Dos
// partes para imprimir: el informe del grupo (sin nombres, para la comisión de evaluación) y una
// hoja por niño (media carta, solo lo suyo, para la familia). Sin migración: lee lo que ya existe.
import { useEffect, useMemo, useState } from 'react';
import { Boton, Encabezado, Panel, Vacio } from '../base';
import { Cargado, useCarga, useTitulo } from '../comun';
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
      <div className="no-imprimir informe__controles">
        <Encabezado titulo="Informe de periodo" meta={`Grupo ${grupo.nombre} · para la comisión de evaluación y la reunión de padres`} volver={volver} ilustracion="informe" />
        <Panel titulo="Periodo">
          <div className="informe__periodo">
            <div className="informe__numeros" role="group" aria-label="Periodo">
              {['1', '2', '3', '4'].map((n) => (
                <button key={n} type="button" className="mes-chip" aria-pressed={numero === n} onClick={() => setNumero(n)}>
                  Periodo {n}
                </button>
              ))}
            </div>
            <div className="campo">
              <label htmlFor="inf-desde">Desde</label>
              <input id="inf-desde" type="date" value={p.desde} onChange={(e) => cambiar('desde', e.target.value)} />
            </div>
            <div className="campo">
              <label htmlFor="inf-hasta">Hasta</label>
              <input id="inf-hasta" type="date" value={p.hasta} min={p.desde} onChange={(e) => cambiar('hasta', e.target.value)} />
            </div>
          </div>
          <div className="acciones">
            <Boton variante="primario" icono="imprimir" onClick={() => imprimir('grupo')}>Imprimir el grupo</Boton>
            <Boton icono="imprimir" disabled={!conCuenta.length} onClick={() => imprimir('ninos')}>Imprimir hojas de los niños</Boton>
          </div>
          <p className="meta">Sale en hoja carta; para PDF elija "Guardar como PDF" al imprimir, y tenga en cuenta que las observaciones se guardan solo en este aparato y se borran al cerrar sesión.</p>
        </Panel>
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
  const llaveObs = `${grupo.id}|${p.desde}`;
  const [obs, setObs] = useState<Record<string, string>>(() => leerJson<Record<string, Record<string, string>>>(LLAVE_OBS, {})[llaveObs] ?? {});
  const [vista, setVista] = useState<'grupo' | 'ninos'>('grupo');
  const [soloPendientes, setSoloPendientes] = useState(false);
  const [copiadoId, setCopiadoId] = useState<string | null>(null);
  const [respaldoCopiar, setRespaldoCopiar] = useState<{ id: string; texto: string } | null>(null);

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
  const conObs = ninos.filter((n) => Boolean(obs[n.id]?.trim())).length;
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

  return (
    <div className={`informe-vista informe-vista--${vista}`}>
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

      <section className="hojas-ninos" aria-label="Hojas de los niños">
        <div className="hojas-ninos__barra no-imprimir">
          <div>
            <h2>Hojas para las familias</h2>
            <p className="meta">
              Observaciones listas: {conObs} de {ninos.length}
            </p>
          </div>
          <button
            type="button"
            className={`informe__filtro-chip${soloPendientes ? ' informe__filtro-chip--activo' : ''}`}
            aria-pressed={soloPendientes}
            onClick={() => setSoloPendientes((v) => !v)}
          >
            Solo pendientes ({sinObs})
          </button>
        </div>

        {soloPendientes && sinObs === 0 && (
          <div className="hojas-ninos__completo no-imprimir">
            <p>Todas las observaciones de los niños están listas.</p>
            <Boton variante="secundario" onClick={() => setSoloPendientes(false)}>
              Ver todas las hojas
            </Boton>
          </div>
        )}

        {ninos.map((n) => {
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
