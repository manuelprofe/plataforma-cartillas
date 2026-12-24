// Planeación de hoy (sin IA y sin migración): arma una hoja de una página con datos reales
// del paquete del tema (materiales/<tema>.json), planGrupo.ts y la Brújula, y la guarda por
// grupo, fecha y materia en el aparato del docente.
import { cargarIndice, cargarTema, type Bloque, type EntradaTema, type TemaDoc } from '../materiales/datos';
import { gradoANumero } from './gradosGrupo';
import { cargarPlan, proximaClase, type PlanTema } from './planGrupo';
import { cartillaDeGrupo, type GrupoDoc } from './docente';
import { MATERIAS_INFO, type ClaveMateria } from './base';

export const LLAVE_PLANEACION_HOY = 'pc_planeacion_hoy_v1';

export interface PlaneacionDia {
  llave: string;
  grupoId: string;
  grupoNombre: string;
  fecha: string;
  materia: ClaveMateria;
  cartillaId: string;
  temaId: string | null;
  unidad?: string;
  temaNombre: string;
  temaTitulo: string;
  periodo: string;
  proposito: string;
  inicio: string;
  desarrollo: string;
  cierre: string;
  materiales: string[];
  juegoRecomendado: { id: string; titulo: string } | null;
  fichaRecomendada: { id: string; titulo: string } | null;
  actualizadaEn: string;
}

export function llavePlaneacion(grupoId: string, fecha: string, materia: ClaveMateria): string {
  return `${grupoId}|${fecha}|${materia}`;
}

function leerMapaPlaneaciones(): Record<string, PlaneacionDia> {
  try {
    const crudo = localStorage.getItem(LLAVE_PLANEACION_HOY);
    if (!crudo) return {};
    const parsed = JSON.parse(crudo) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const mapa = (parsed as { items?: unknown }).items ?? parsed;
    if (!mapa || typeof mapa !== 'object') return {};
    const limpio: Record<string, PlaneacionDia> = {};
    for (const [k, v] of Object.entries(mapa as Record<string, unknown>)) {
      if (v && typeof v === 'object' && typeof (v as PlaneacionDia).temaNombre === 'string') {
        limpio[k] = v as PlaneacionDia;
      }
    }
    return limpio;
  } catch {
    return {};
  }
}

function escribirMapaPlaneaciones(mapa: Record<string, PlaneacionDia>) {
  try {
    localStorage.setItem(LLAVE_PLANEACION_HOY, JSON.stringify({ version: 1, items: mapa }));
  } catch {
    // Sin almacenamiento solo vale durante esta visita.
  }
}

export function obtenerPlaneacionDia(grupoId: string, fecha: string, materia: ClaveMateria): PlaneacionDia | null {
  const mapa = leerMapaPlaneaciones();
  return mapa[llavePlaneacion(grupoId, fecha, materia)] ?? null;
}

export function existePlaneacionDia(grupoId: string, fecha: string, materia: ClaveMateria): boolean {
  return obtenerPlaneacionDia(grupoId, fecha, materia) !== null;
}

export function guardarPlaneacionDia(plan: PlaneacionDia): PlaneacionDia {
  const mapa = leerMapaPlaneaciones();
  const copia: PlaneacionDia = { ...plan, actualizadaEn: new Date().toISOString() };
  mapa[copia.llave] = copia;
  escribirMapaPlaneaciones(mapa);
  return copia;
}

function cartillaParaMateria(grupo: GrupoDoc, materia: ClaveMateria): string {
  const propia = cartillaDeGrupo(grupo);
  if (materia === 'artistica') return propia;
  const num = gradoANumero(grupo.grado);
  if (num !== null) {
    const prefijo = materia === 'matematicas' ? 'matematicas' : materia === 'espanol' ? 'espanol' : 'ingles';
    return `${prefijo}-${num}`;
  }
  return propia;
}

function periodoActualTexto(fechaIso: string): string {
  const mes = Number(fechaIso.slice(5, 7)) || 1;
  if (mes <= 3) return 'Periodo 1';
  if (mes <= 6) return 'Periodo 2';
  if (mes <= 9) return 'Periodo 3';
  return 'Periodo 4';
}

function resumirMomentos(bloques: Bloque[], fase: 'inicio' | 'desarrollo' | 'cierre'): string {
  const momentos = bloques.filter(
    (b): b is Extract<Bloque, { tipo: 'momento' }> => b.tipo === 'momento',
  );
  if (!momentos.length) return '';

  const porFase = momentos.filter((m) => m.fase === fase);
  let elegidos = porFase;
  if (!elegidos.length) {
    if (fase === 'inicio') elegidos = momentos.slice(0, 1);
    else if (fase === 'cierre') elegidos = momentos.length > 1 ? momentos.slice(-1) : [];
    else elegidos = momentos.length > 2 ? momentos.slice(1, -1) : momentos.slice(1);
  }
  return elegidos
    .map((m) => {
      const partes = [`${m.momento} (${m.minutos} min)`];
      if (m.ritmo) partes.push(m.ritmo);
      if (m.material) partes.push(`Material: ${m.material}`);
      return partes.join(' · ');
    })
    .join('\n');
}

function extraerProposito(doc: TemaDoc | undefined, entrada: EntradaTema | undefined): string {
  const planeador = doc?.materiales.find((m) => m.tipo === 'planeador');
  const des = planeador?.referentes?.desempenos;
  // En inglés cada desempeño empieza por su saber («Saber hacer: dice…»); aquí se lee solo lo que hace el niño.
  if (des && des.length > 0) return des[0].replace(/^Saber(?: hacer| ser)?: (.)/, (_, l: string) => l.toUpperCase());
  const dba = planeador?.referentes?.dba;
  if (dba && dba.length > 0) return dba[0];
  const guia = doc?.materiales.find((m) => m.tipo === 'guia');
  const parrafo = guia?.bloques.find((b): b is Extract<Bloque, { tipo: 'parrafo' }> => b.tipo === 'parrafo');
  if (parrafo?.texto) return parrafo.texto;
  if (entrada) return `Trabajar «${entrada.nombre}» (${entrada.titulo}) con actividades guiadas del paquete del tema.`;
  return 'Desarrollar la sesión del día con exploración inicial, práctica guiada y cierre con el grupo.';
}

/**
 * Genera una planeación de una página sin IA, tomando los datos reales del paquete del tema
 * (`materiales/<tema>.json`), `planGrupo.ts` y la estructura de la Brújula.
 */
export async function generarPlaneacionDia(
  grupo: GrupoDoc,
  fecha: string,
  materia: ClaveMateria,
): Promise<PlaneacionDia> {
  const cartillaObjetivo = cartillaParaMateria(grupo, materia);
  let cartillaUsada = cartillaObjetivo;
  let indice = await cargarIndice(cartillaUsada).catch(() => null);
  if (!indice) {
    cartillaUsada = cartillaDeGrupo(grupo);
    indice = await cargarIndice(cartillaUsada).catch(() => null);
  }

  let entrada: EntradaTema | undefined;
  let doc: TemaDoc | undefined;
  if (indice) {
    const plan = await cargarPlan(grupo.id, cartillaUsada).catch(() => [] as PlanTema[]);
    const prox = proximaClase(plan);
    entrada =
      (prox && indice.temas.find((t) => t.id === prox.tema)) ||
      indice.temas.find((t) => t.estado === 'listo') ||
      indice.temas[0];
    if (entrada && entrada.estado === 'listo') {
      doc = await cargarTema(entrada, cartillaUsada).catch(() => undefined);
    }
  }

  const planeador = doc?.materiales.find((m) => m.tipo === 'planeador');
  const bloquesPlaneador = planeador?.bloques ?? [];

  const inicio =
    resumirMomentos(bloquesPlaneador, 'inicio') ||
    'Saludo con Goma y exploración inicial con ejemplos cercanos (10 min).';
  const desarrollo =
    resumirMomentos(bloquesPlaneador, 'desarrollo') ||
    'Actividad principal en el proyector y práctica en equipos con el temporizador (25 min).';
  const cierre =
    resumirMomentos(bloquesPlaneador, 'cierre') ||
    'Puesta en común, verificación rápida y reconocimiento con calcomanías del grupo (10 min).';

  const materialesReales = doc
    ? doc.materiales
        .filter((m) => m.tipo !== 'planeador')
        .map((m) => m.titulo)
        .slice(0, 6)
    : [];

  const juego =
    entrada?.misiones?.[0]
      ? { id: entrada.misiones[0].id, titulo: entrada.misiones[0].titulo }
      : doc?.juegos?.[0]
        ? { id: doc.juegos[0], titulo: doc.juegos[0].replace(/[-_]+/g, ' ') }
        : null;

  const fichaMat = doc?.materiales.find((m) => m.tipo === 'ficha');
  const fichaRecomendada = fichaMat
    ? { id: fichaMat.id, titulo: fichaMat.titulo }
    : entrada?.unidad
      ? { id: `armador:${entrada.unidad}`, titulo: `Armar ficha de «${entrada.nombre}»` }
      : null;

  const nueva: PlaneacionDia = {
    llave: llavePlaneacion(grupo.id, fecha, materia),
    grupoId: grupo.id,
    grupoNombre: grupo.nombre,
    fecha,
    materia,
    cartillaId: cartillaUsada,
    temaId: entrada?.id ?? null,
    unidad: entrada?.unidad,
    temaNombre: entrada?.nombre ?? `${MATERIAS_INFO[materia].nombre} · Sesión del día`,
    temaTitulo: entrada?.titulo ?? MATERIAS_INFO[materia].nombre,
    periodo: periodoActualTexto(fecha),
    proposito: extraerProposito(doc, entrada),
    inicio,
    desarrollo,
    cierre,
    materiales: materialesReales.length ? materialesReales : ['Cuaderno del estudiante', 'Material proyectable del tema'],
    juegoRecomendado: juego,
    fichaRecomendada,
    actualizadaEn: new Date().toISOString(),
  };

  return guardarPlaneacionDia(nueva);
}
