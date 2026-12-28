// Adaptador único de datos para el panel del estudiante y la familia (/familia).
// Llama por RPC a las funciones de la migración 024 con la misma sesión anónima del aparato
// que usa src/nube.ts. Si no hay nube, si el niño es invitado o si la función aún no existe
// en Supabase, devuelve los datos de respaldo de datosEjemplo.ts sin romper ninguna vista.
import { temaDeTarea } from '../repaso/datos';
import { useEffect, useState } from 'react';
import { ahoraColombia, DIAS_ESCOLARES, esFaltaMigracion, type DatosMiDiaFamilia, type NovedadFamilia } from '../horarioEscolar';
import { hayNube, sincronizar, type TareaNino } from '../perfiles';
import { INVITADO, leerCola, type Conducta } from '../progreso';
import { campo, ErrorCuenta, errorDe, pedir, renovarTokens, tokensDe, type Tokens } from '../supabase';
import {
  aceptarNormasChatEjemplo,
  agregarMensajeChatEjemplo,
  CALCOMANIAS_EJEMPLO,
  CAPITULOS_VIDEO_EJEMPLO,
  crearMiDiaEjemplo,
  etiquetaMotor,
  marcarTareaHechaEjemplo,
  MOTIVOS_INASISTENCIA,
  obtenerAsistenciaEjemplo,
  obtenerChatGrupoEjemplo,
  obtenerNotasEjemplo,
  obtenerTareasEjemplo,
  registrarAvisoInasistenciaEjemplo,
  type CapituloVideoEjemplo,
  type ContenidoTareaJuego,
  type EstadoChatGrupo,
  type MensajeChatGrupo,
  type NotaPublicada,
  type RegistroAsistencia,
  type ResumenAsistencia,
  type TareaJuego,
} from './datosEjemplo';

export {
  CALCOMANIAS_EJEMPLO,
  CAPITULOS_VIDEO_EJEMPLO,
  crearMiDiaEjemplo,
  etiquetaMotor,
  MOTIVOS_INASISTENCIA,
  type CapituloVideoEjemplo,
  type ContenidoTareaJuego,
  type EstadoChatGrupo,
  type MensajeChatGrupo,
  type NotaPublicada,
  type RegistroAsistencia,
  type ResumenAsistencia,
  type TareaJuego,
};

function tituloLegibleMision(slug: string): string {
  const limpio = slug.replace(/[-_]+/g, ' ').trim();
  if (!limpio) return 'Tarea de clase';
  return limpio.charAt(0).toUpperCase() + limpio.slice(1);
}

export function combinarTareasEstudiante(
  tareasReales: readonly TareaNino[],
  tareasAdaptador: readonly TareaJuego[],
  misionesTerritorio?: readonly { id: string; titulo: string }[],
): TareaJuego[] {
  if (!tareasReales.length) return [...tareasAdaptador];
  const idsReales = new Set(tareasReales.map((t) => t.id));
  const mapaTitulos = new Map((misionesTerritorio ?? []).map((m) => [m.id, m.titulo]));
  const convertidas: TareaJuego[] = tareasReales.map((t) => {
    const tituloReal = mapaTitulos.get(t.mision) ?? tituloLegibleMision(t.mision);
    return {
      id: t.id,
      titulo: tituloReal,
      materia: t.cartilla.startsWith('matematicas')
        ? 'Matemáticas'
        : t.cartilla.startsWith('espanol')
          ? 'Español'
          : t.cartilla.startsWith('artistica')
            ? 'Artística'
            : 'Inglés',
      tema: tituloReal,
      cartilla_id: t.cartilla,
      mision_id: t.mision,
      contenido: { motor: 'escucha', items: [t.mision] },
      hasta: t.hasta,
      hecha: t.hecha,
      hecha_en: null,
      descripcionNino: 'Toca el botón verde para jugar esta tarea.',
    };
  });
  const adicionales = tareasAdaptador.filter((t) => !idsReales.has(t.id));
  return [...convertidas, ...adicionales];
}

// ---------------------------------------------------------------- Preferencias locales de familia

export const CLAVE_DOBLE_TOQUE = 'cuaderno.familia.dobleToque';
const PREFIJO_ENTENDIDO = 'cuaderno.familia.entendido.';

export type ConductaCalcomania = Exclude<Conducta, 'anterior'>;
export type ConteoCalcomanias = Partial<Record<ConductaCalcomania, number>>;

export interface CalcomaniaNueva {
  conducta: ConductaCalcomania;
  cantidadNueva: number;
  total: number;
}

export const claveCalcomaniasVistas = (estudianteId: string) =>
  `cuaderno.nino.${estudianteId || INVITADO}.calcomaniasVistas`;

export function leerCalcomaniasVistas(estudianteId: string): ConteoCalcomanias | null {
  try {
    const crudo = localStorage.getItem(claveCalcomaniasVistas(estudianteId));
    if (!crudo) return null;
    const dato = JSON.parse(crudo) as unknown;
    return dato && typeof dato === 'object' && !Array.isArray(dato) ? (dato as ConteoCalcomanias) : null;
  } catch {
    return null;
  }
}

export function guardarCalcomaniasVistas(estudianteId: string, conteos: ConteoCalcomanias): void {
  try {
    localStorage.setItem(claveCalcomaniasVistas(estudianteId), JSON.stringify(conteos));
  } catch {
    /* sin almacenamiento local */
  }
}

export function detectarCalcomaniasNuevas(
  actuales: ConteoCalcomanias,
  vistas: ConteoCalcomanias | null,
  esEjemplo = false,
): CalcomaniaNueva[] {
  const entradas = Object.entries(actuales) as [ConductaCalcomania, number | undefined][];
  if (vistas === null) {
    const ganadas = entradas
      .filter(([, total]) => (total ?? 0) > 0)
      .map(([conducta, total]) => ({
        conducta,
        cantidadNueva: esEjemplo ? 1 : (total ?? 0),
        total: total ?? 0,
      }));
    if (!ganadas.length) return [];
    // En la vista de ejemplo destacamos una calcomanía en la primera visita; con avance real, todas las ganadas.
    if (esEjemplo) {
      const destacada = ganadas.find((g) => g.conducta === 'completar') ?? ganadas[0];
      return [destacada];
    }
    return ganadas;
  }
  const nuevas: CalcomaniaNueva[] = [];
  for (const [conducta, totalRaw] of entradas) {
    const total = totalRaw ?? 0;
    const vista = vistas[conducta] ?? 0;
    if (total > vista) {
      nuevas.push({ conducta, cantidadNueva: total - vista, total });
    }
  }
  return nuevas;
}

export function leerDobleToque(): boolean {
  try {
    return localStorage.getItem(CLAVE_DOBLE_TOQUE) === '1';
  } catch {
    return false;
  }
}

export function guardarDobleToque(activo: boolean): void {
  try {
    if (activo) localStorage.setItem(CLAVE_DOBLE_TOQUE, '1');
    else localStorage.removeItem(CLAVE_DOBLE_TOQUE);
  } catch {
    /* sin almacenamiento local */
  }
}

export function leerAnuncioEntendido(id: string): boolean {
  try {
    return localStorage.getItem(PREFIJO_ENTENDIDO + id) === '1';
  } catch {
    return false;
  }
}

export function marcarAnuncioEntendido(id: string): void {
  try {
    localStorage.setItem(PREFIJO_ENTENDIDO + id, '1');
  } catch {
    /* sin almacenamiento local */
  }
}

// ---------------------------------------------------------------- Sesión RPC del aparato (mismo mecanismo de src/nube.ts)

const LLAVE_APARATO = 'pc_aparato_v1';

function leerSesion(): Tokens | null {
  try {
    const s = JSON.parse(localStorage.getItem(LLAVE_APARATO) ?? 'null') as Tokens | null;
    return s && typeof s.access === 'string' && typeof s.refresh === 'string' ? s : null;
  } catch {
    return null;
  }
}

function guardarSesion(s: Tokens) {
  try {
    localStorage.setItem(LLAVE_APARATO, JSON.stringify({ access: s.access, refresh: s.refresh, vence: s.vence }));
  } catch {
    /* sin almacenamiento */
  }
}

let sesion = leerSesion();

async function tokenAparato(): Promise<string> {
  if (sesion && sesion.vence - Date.now() > 60_000) return sesion.access;
  if (sesion) {
    const r = await renovarTokens(sesion.refresh);
    if (r) {
      sesion = r.tokens;
      guardarSesion(sesion);
      return sesion.access;
    }
  }
  const r = await pedir('/auth/v1/signup', { cuerpo: { data: {} } });
  if (!r.ok) throw new ErrorCuenta('otro', campo(r.datos, 'msg') || `HTTP ${r.status}`);
  sesion = tokensDe(r.datos);
  guardarSesion(sesion);
  return sesion.access;
}

async function rpc<T>(funcion: string, args: Record<string, unknown>): Promise<T> {
  const r = await pedir(`/rest/v1/rpc/${funcion}`, { cuerpo: args, token: await tokenAparato() });
  if (!r.ok) throw errorDe(r);
  return r.datos as T;
}

function usarRespaldoPorError(e: unknown): boolean {
  if (esFaltaMigracion(e)) return true;
  if (e instanceof ErrorCuenta && e.falla === 'sin-config') return true;
  return false;
}

function esInvitadoOSinNube(estudianteId: string): boolean {
  return !hayNube || !estudianteId || estudianteId === INVITADO;
}

// ---------------------------------------------------------------- Rangos de periodo (Calendario A)

export function rangoFechasPeriodo(periodo: number, anio = Number(ahoraColombia().fechaIso.slice(0, 4)) || 2026): {
  desde: string;
  hasta: string;
} {
  switch (periodo) {
    case 1:
      return { desde: `${anio}-01-15`, hasta: `${anio}-04-10` };
    case 2:
      return { desde: `${anio}-04-11`, hasta: `${anio}-06-30` };
    case 3:
      return { desde: `${anio}-07-01`, hasta: `${anio}-09-30` };
    case 4:
    default:
      return { desde: `${anio}-10-01`, hasta: `${anio}-12-31` };
  }
}

// ---------------------------------------------------------------- Normalizadores de respuesta 024

function normalizarMateria(valor: unknown): TareaJuego['materia'] {
  const s = String(valor ?? '').toLowerCase();
  if (s.includes('mat')) return 'Matemáticas';
  if (s.includes('esp') || s.includes('leng')) return 'Español';
  if (s.includes('ing')) return 'Inglés';
  if (s.includes('art')) return 'Artística';
  return 'Matemáticas';
}

/** Materia de un juego 3D según su id (mision:...-mat-..., -esp-, -ing-, -art-); si no lo dice, 'Mundo 3D'. */
function materiaDeJuego3d(juegoId: unknown): TareaJuego['materia'] {
  const t = String(juegoId ?? '').toLowerCase().replace(/^(mision|minijuego):/, '').split(/[-_]/);
  if (t.includes('mat') || t.includes('mate')) return 'Matemáticas';
  if (t.includes('esp') || t.includes('espanol')) return 'Español';
  if (t.includes('ing') || t.includes('ingles')) return 'Inglés';
  if (t.includes('art') || t.includes('artistica')) return 'Artística';
  return 'Mundo 3D';
}

function normalizarEstadoAsistencia(valor: unknown): RegistroAsistencia['estado'] {
  const s = String(valor ?? '').toLowerCase();
  if (s === 'excusa' || s === 'aviso' || s === 'justificada') return 'excusa';
  if (s === 'falto' || s === 'ausente') return 'falto';
  return 'asistio';
}

function normalizarAsistencia(crudo: unknown, periodo: number, hoyIso: string): ResumenAsistencia {
  if (crudo && typeof crudo === 'object' && !Array.isArray(crudo)) {
    const obj = crudo as Record<string, unknown>;
    const registros = Array.isArray(obj.registros)
      ? (obj.registros as Record<string, unknown>[]).map((r) => ({
          fecha: String(r.fecha ?? ''),
          estado: normalizarEstadoAsistencia(r.estado),
          nota: r.nota ? String(r.nota) : null,
        }))
      : [];
    const asistidos =
      typeof obj.dias_asistidos === 'number'
        ? obj.dias_asistidos
        : registros.filter((r) => r.estado === 'asistio').length;
    const faltados =
      typeof obj.dias_faltados === 'number'
        ? obj.dias_faltados
        : registros.filter((r) => r.estado !== 'asistio').length;
    return {
      periodo: typeof obj.periodo === 'number' ? obj.periodo : periodo,
      dias_asistidos: asistidos,
      dias_faltados: faltados,
      aviso_hoy_enviado:
        typeof obj.aviso_hoy_enviado === 'boolean'
          ? obj.aviso_hoy_enviado
          : registros.some((r) => r.fecha === hoyIso && r.estado === 'excusa'),
      registros,
    };
  }
  const filas = Array.isArray(crudo) ? (crudo as Record<string, unknown>[]) : [];
  const registros: RegistroAsistencia[] = filas.map((r) => ({
    fecha: String(r.fecha ?? ''),
    estado: normalizarEstadoAsistencia(r.estado),
    nota: r.nota ? String(r.nota) : r.motivo ? String(r.motivo) : null,
  }));
  return {
    periodo,
    dias_asistidos: registros.filter((r) => r.estado === 'asistio').length,
    dias_faltados: registros.filter((r) => r.estado !== 'asistio').length,
    aviso_hoy_enviado: registros.some((r) => r.fecha === hoyIso && r.estado === 'excusa'),
    registros,
  };
}

function normalizarNotas(crudo: unknown, periodo?: number): NotaPublicada[] {
  const filas = Array.isArray(crudo) ? (crudo as Record<string, unknown>[]) : [];
  const lista: NotaPublicada[] = filas.map((f, idx) => {
    const publicada = Boolean(f.publicada ?? f.valoracion !== null);
    return {
      id: String(f.id ?? `nota-${idx}`),
      materia: String(f.materia ?? 'Materia'),
      periodo: typeof f.periodo === 'number' ? f.periodo : 1,
      publicada,
      desempeno: publicada && f.desempeno ? (String(f.desempeno) as NotaPublicada['desempeno']) : null,
      valoracion: publicada && typeof f.valoracion === 'number' ? f.valoracion : null,
      comentario: publicada && f.comentario ? String(f.comentario) : null,
      publicada_en: publicada && f.publicada_en ? String(f.publicada_en) : null,
    };
  });
  return periodo ? lista.filter((n) => n.periodo === periodo) : lista;
}

function normalizarTareas(crudo: unknown): TareaJuego[] {
  const filas = Array.isArray(crudo) ? (crudo as Record<string, unknown>[]) : [];
  return filas.map((f, idx) => {
    const cont = (f.contenido && typeof f.contenido === 'object' ? f.contenido : {}) as Record<string, unknown>;
    const motor = String(cont.motor ?? f.motor ?? 'recta');
    const items = Array.isArray(cont.items)
      ? cont.items.map(String)
      : Array.isArray(f.items)
        ? f.items.map(String)
        : [];
    const es3d = motor === 'juego3d';
    const repaso = motor === 'repaso' ? temaDeTarea(items) : null;
    return {
      id: String(f.id ?? `tarea-${idx}`),
      titulo: String(f.titulo ?? f.tema ?? `Tarea ${idx + 1}`),
      materia: es3d ? materiaDeJuego3d(cont.juegoId) : normalizarMateria(repaso?.cartilla ?? f.materia ?? f.cartilla_id),
      tema: String(f.tema ?? ''),
      cartilla_id: String(repaso?.cartilla ?? f.cartilla_id ?? f.cartilla ?? ''),
      mision_id: f.mision_id ? String(f.mision_id) : null,
      contenido: { motor, items },
      hasta: f.hasta ? String(f.hasta) : null,
      hecha: Boolean(f.hecha),
      hecha_en: f.hecha_en ? String(f.hecha_en) : null,
      descripcionNino: String(
        f.descripcion ??
          (es3d && typeof cont.mensaje === 'string' && cont.mensaje.trim()
            ? cont.mensaje.trim()
            : repaso
              ? 'Responde unas preguntas cortas para repasar este tema.'
            : 'Toca el botón verde para abrir esta tarea de tu profe y practicar jugando.'),
      ),
    };
  });
}

function normalizarMensajeChat(f: Record<string, unknown>, idx: number): MensajeChatGrupo {
  const rol: 'docente' | 'familia' = f.rol === 'docente' ? 'docente' : 'familia';
  const autor =
    rol === 'docente'
      ? 'El docente'
      : f.autor_visible === 'Ustedes' || f.es_propio === true
        ? 'Ustedes'
        : 'Una familia';
  return {
    id: String(f.id ?? `chat-${idx}`),
    rol,
    autor_visible: autor,
    texto: String(f.texto ?? f.mensaje ?? ''),
    creado: String(f.creado ?? new Date().toISOString()),
  };
}

function normalizarChat(crudo: unknown): EstadoChatGrupo {
  if (crudo && typeof crudo === 'object' && !Array.isArray(crudo)) {
    const obj = crudo as Record<string, unknown>;
    const msgs = Array.isArray(obj.mensajes)
      ? (obj.mensajes as Record<string, unknown>[]).map(normalizarMensajeChat)
      : [];
    return {
      modo_anuncios: Boolean(obj.modo_anuncios),
      normas_aceptadas: typeof obj.normas_aceptadas === 'boolean' ? obj.normas_aceptadas : undefined,
      mensajes: msgs,
    };
  }
  const filas = Array.isArray(crudo) ? (crudo as Record<string, unknown>[]) : [];
  return {
    modo_anuncios: false,
    mensajes: filas.map(normalizarMensajeChat),
  };
}

// ---------------------------------------------------------------- Caché local y cola sin internet (cuaderno.familia.cache.*)

export const PREFIJO_CACHE_FAMILIA = 'cuaderno.familia.cache.';
export const CLAVE_COLA_RESULTADOS = `${PREFIJO_CACHE_FAMILIA}colaResultados`;

export interface EntradaCacheFamilia<T> {
  datos: T;
  esEjemplo: boolean;
  guardadoEn: string;
}

export interface EnvioResultadoTarea {
  id: string;
  estudianteId: string;
  tareaId: string;
  aciertos: number;
  total: number;
  creadoEn: string;
}

export const estaSinInternet = (): boolean =>
  typeof navigator !== 'undefined' && navigator.onLine === false;

function esErrorRed(e: unknown): boolean {
  if (estaSinInternet()) return true;
  if (e instanceof ErrorCuenta && e.falla === 'red') return true;
  if (e instanceof TypeError) return true;
  return false;
}

const claveCache = (tipo: string, estudianteId: string, extra = '') =>
  `${PREFIJO_CACHE_FAMILIA}${tipo}.${estudianteId || INVITADO}${extra ? `.${extra}` : ''}`;

export function leerCacheFamilia<T>(clave: string): EntradaCacheFamilia<T> | null {
  try {
    const crudo = localStorage.getItem(clave);
    if (!crudo) return null;
    const dato = JSON.parse(crudo) as Partial<EntradaCacheFamilia<T>> | null;
    if (!dato || !('datos' in dato)) return null;
    return {
      datos: dato.datos as T,
      esEjemplo: Boolean(dato.esEjemplo),
      guardadoEn: typeof dato.guardadoEn === 'string' ? dato.guardadoEn : '',
    };
  } catch {
    return null;
  }
}

export function guardarCacheFamilia<T>(clave: string, datos: T, esEjemplo: boolean): void {
  try {
    const entrada: EntradaCacheFamilia<T> = {
      datos,
      esEjemplo,
      guardadoEn: new Date().toISOString(),
    };
    localStorage.setItem(clave, JSON.stringify(entrada));
  } catch {
    /* sin almacenamiento local */
  }
}

export function leerTareasEnCache(estudianteId: string): TareaJuego[] | null {
  const entrada = leerCacheFamilia<TareaJuego[]>(claveCache('tareas', estudianteId));
  return entrada ? aplicarColaATareas(estudianteId, entrada.datos) : null;
}

export function leerMiDiaEnCache(estudianteId: string): EntradaCacheFamilia<DatosMiDiaFamilia> | null {
  const enCache = leerCacheFamilia<DatosMiDiaFamilia>(claveCache('miDia', estudianteId));
  // Un ejemplo guardado antes no vale para un niño con tarjeta.
  return enCache?.esEjemplo && !esInvitadoOSinNube(estudianteId) ? null : enCache;
}

export function actualizarCacheMiDia(
  estudianteId: string,
  datos: DatosMiDiaFamilia,
  esEjemplo: boolean,
): void {
  guardarCacheFamilia(claveCache('miDia', estudianteId), datos, esEjemplo);
}

const oyentesCola = new Set<() => void>();
function avisarCambioCola() {
  oyentesCola.forEach((fn) => fn());
}

export function leerColaResultados(): EnvioResultadoTarea[] {
  try {
    const crudo = localStorage.getItem(CLAVE_COLA_RESULTADOS);
    if (!crudo) return [];
    const dato = JSON.parse(crudo) as unknown;
    return Array.isArray(dato) ? (dato as EnvioResultadoTarea[]) : [];
  } catch {
    return [];
  }
}

function guardarColaResultados(cola: EnvioResultadoTarea[]): void {
  try {
    localStorage.setItem(CLAVE_COLA_RESULTADOS, JSON.stringify(cola));
  } catch {
    /* sin almacenamiento local */
  }
  avisarCambioCola();
}

function encolarResultadoTarea(
  item: Omit<EnvioResultadoTarea, 'id' | 'creadoEn'>,
): EnvioResultadoTarea {
  const actual = leerColaResultados().filter(
    (e) => !(e.estudianteId === item.estudianteId && e.tareaId === item.tareaId),
  );
  const nuevo: EnvioResultadoTarea = {
    ...item,
    id: `${item.estudianteId}:${item.tareaId}:${Date.now()}`,
    creadoEn: new Date().toISOString(),
  };
  guardarColaResultados([...actual, nuevo]);
  return nuevo;
}

function aplicarColaATareas(estudianteId: string, lista: readonly TareaJuego[]): TareaJuego[] {
  const enCola = leerColaResultados().filter((e) => e.estudianteId === estudianteId);
  if (!enCola.length) return [...lista];
  const mapa = new Map(enCola.map((e) => [e.tareaId, e.creadoEn]));
  return lista.map((t) =>
    mapa.has(t.id) ? { ...t, hecha: true, hecha_en: t.hecha_en ?? mapa.get(t.id) ?? null } : t,
  );
}

function marcarTareaHechaEnCache(estudianteId: string, tareaId: string): void {
  const k = claveCache('tareas', estudianteId);
  const previa = leerCacheFamilia<TareaJuego[]>(k);
  if (!previa) return;
  const ahora = new Date().toISOString();
  const actualizadas = previa.datos.map((t) =>
    t.id === tareaId ? { ...t, hecha: true, hecha_en: t.hecha_en ?? ahora } : t,
  );
  guardarCacheFamilia(k, actualizadas, previa.esEjemplo);
}

export function pendientesPorSubir(estudianteId?: string): number {
  const colaMisiones = leerCola();
  const misiones = estudianteId
    ? colaMisiones.filter((m) => m.estudiante === estudianteId).length
    : colaMisiones.length;
  const colaTareas = leerColaResultados();
  const tareas = estudianteId
    ? colaTareas.filter((t) => t.estudianteId === estudianteId).length
    : colaTareas.length;
  return misiones + tareas;
}

let sincronizandoFamilia: Promise<{ enviados: number; restantes: number }> | null = null;

/**
 * Envía al colegio lo que el niño jugó sin internet:
 * - la cola local de misiones (src/perfiles.ts -> sincronizar)
 * - la cola local de resultados de tareas juego (cuaderno.familia.cache.colaResultados)
 */
export function sincronizarPendientesFamilia(): Promise<{ enviados: number; restantes: number }> {
  if (estaSinInternet()) {
    return Promise.resolve({ enviados: 0, restantes: pendientesPorSubir() });
  }
  if (sincronizandoFamilia) return sincronizandoFamilia;
  sincronizandoFamilia = (async () => {
    let enviados = 0;
    const misionesAntes = leerCola().length;
    try {
      await sincronizar();
    } catch {
      /* se reintenta al volver la red */
    }
    const misionesDespues = leerCola().length;
    if (misionesAntes > misionesDespues) {
      enviados += misionesAntes - misionesDespues;
    }

    const cola = leerColaResultados();
    if (cola.length) {
      const restantes: EnvioResultadoTarea[] = [];
      for (let i = 0; i < cola.length; i++) {
        const item = cola[i];
        if (esInvitadoOSinNube(item.estudianteId)) {
          marcarTareaHechaEjemplo(item.tareaId);
          enviados += 1;
          continue;
        }
        try {
          await rpc<unknown>('guardar_resultado_tarea', {
            p_estudiante: item.estudianteId,
            p_tarea: item.tareaId,
            p_aciertos: item.aciertos,
            p_total: item.total,
          });
          enviados += 1;
        } catch (e) {
          if (usarRespaldoPorError(e)) {
            marcarTareaHechaEjemplo(item.tareaId);
            enviados += 1;
          } else if (esErrorRed(e)) {
            restantes.push(...cola.slice(i));
            break;
          } else {
            restantes.push(item);
          }
        }
      }
      guardarColaResultados(restantes);
    }
    avisarCambioCola();
    return { enviados, restantes: pendientesPorSubir() };
  })().finally(() => {
    sincronizandoFamilia = null;
  });
  return sincronizandoFamilia;
}

export interface EstadoConexionFamilia {
  sinInternet: boolean;
  pendientes: number;
  sincronizando: boolean;
  recienEnviados: number;
}

/**
 * Escucha cambios de red (`online` / `offline`) y, apenas vuelve la conexión,
 * vacía automáticamente la cola de lo que el niño jugó sin señal.
 */
export function useEstadoConexion(estudianteId?: string): EstadoConexionFamilia {
  const [sinInternet, setSinInternet] = useState(() => estaSinInternet());
  const [pendientes, setPendientes] = useState(() => pendientesPorSubir(estudianteId));
  const [sincronizando, setSincronizando] = useState(false);
  const [recienEnviados, setRecienEnviados] = useState(0);

  useEffect(() => {
    let vivo = true;
    let timerAviso = 0;

    const refrescarCola = () => {
      if (vivo) setPendientes(pendientesPorSubir(estudianteId));
    };

    const intentarSubir = () => {
      if (estaSinInternet() || pendientesPorSubir() === 0) {
        refrescarCola();
        return;
      }
      setSincronizando(true);
      void sincronizarPendientesFamilia().then((res) => {
        if (!vivo) return;
        setSincronizando(false);
        setPendientes(pendientesPorSubir(estudianteId));
        if (res.enviados > 0) {
          setRecienEnviados(res.enviados);
          window.clearTimeout(timerAviso);
          timerAviso = window.setTimeout(() => {
            if (vivo) setRecienEnviados(0);
          }, 6000);
        }
      });
    };

    const alVolverRed = () => {
      if (!vivo) return;
      setSinInternet(false);
      intentarSubir();
    };

    const alPerderRed = () => {
      if (!vivo) return;
      setSinInternet(true);
      refrescarCola();
    };

    oyentesCola.add(refrescarCola);
    window.addEventListener('online', alVolverRed);
    window.addEventListener('offline', alPerderRed);
    window.addEventListener('focus', refrescarCola);

    if (!estaSinInternet() && pendientesPorSubir() > 0) {
      intentarSubir();
    } else {
      refrescarCola();
    }

    return () => {
      vivo = false;
      window.clearTimeout(timerAviso);
      oyentesCola.delete(refrescarCola);
      window.removeEventListener('online', alVolverRed);
      window.removeEventListener('offline', alPerderRed);
      window.removeEventListener('focus', refrescarCola);
    };
  }, [estudianteId]);

  return { sinInternet, pendientes, sincronizando, recienEnviados };
}

// ---------------------------------------------------------------- API pública del adaptador (migración 024)

export async function asistencia(
  estudianteId: string,
  desde?: string,
  hasta?: string,
  periodo = 1,
): Promise<ResumenAsistencia & { esEjemplo: boolean; desdeCache?: boolean }> {
  const hoyIso = ahoraColombia().fechaIso;
  const k = claveCache('asistencia', estudianteId, `p${periodo}`);

  if (estaSinInternet()) {
    const enCache = leerCacheFamilia<ResumenAsistencia>(k);
    if (enCache) return { ...enCache.datos, esEjemplo: enCache.esEjemplo, desdeCache: true };
    const respaldo = obtenerAsistenciaEjemplo(hoyIso, periodo);
    guardarCacheFamilia(k, respaldo, true);
    return { ...respaldo, esEjemplo: true, desdeCache: true };
  }

  if (esInvitadoOSinNube(estudianteId)) {
    const ejemplo = obtenerAsistenciaEjemplo(hoyIso, periodo);
    guardarCacheFamilia(k, ejemplo, true);
    return { ...ejemplo, esEjemplo: true, desdeCache: false };
  }
  const rango = rangoFechasPeriodo(periodo);
  try {
    const datos = await rpc<unknown>('asistencia_familia', {
      p_estudiante: estudianteId,
      p_desde: desde ?? rango.desde,
      p_hasta: hasta ?? rango.hasta,
    });
    const normalizado = normalizarAsistencia(datos, periodo, hoyIso);
    guardarCacheFamilia(k, normalizado, false);
    return { ...normalizado, esEjemplo: false, desdeCache: false };
  } catch (e) {
    if (esErrorRed(e)) {
      const enCache = leerCacheFamilia<ResumenAsistencia>(k);
      if (enCache) return { ...enCache.datos, esEjemplo: enCache.esEjemplo, desdeCache: true };
      return { ...obtenerAsistenciaEjemplo(hoyIso, periodo), esEjemplo: true, desdeCache: true };
    }
    if (usarRespaldoPorError(e)) {
      const ejemplo = obtenerAsistenciaEjemplo(hoyIso, periodo);
      guardarCacheFamilia(k, ejemplo, true);
      return { ...ejemplo, esEjemplo: true, desdeCache: false };
    }
    throw e;
  }
}

export async function avisarAusencia(
  estudianteId: string,
  fecha: string,
  motivo: string,
  nota = '',
  periodo = 1,
): Promise<ResumenAsistencia & { esEjemplo: boolean }> {
  const motivoFinal = nota.trim() ? `${motivo}: ${nota.trim()}` : motivo;
  const k = claveCache('asistencia', estudianteId, `p${periodo}`);
  if (esInvitadoOSinNube(estudianteId)) {
    const res = registrarAvisoInasistenciaEjemplo(fecha, motivo, nota, periodo);
    guardarCacheFamilia(k, res, true);
    return { ...res, esEjemplo: true };
  }
  try {
    await rpc<unknown>('avisar_ausencia', {
      p_estudiante: estudianteId,
      p_fecha: fecha,
      p_motivo: motivoFinal,
    });
    return await asistencia(estudianteId, undefined, undefined, periodo);
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      const res = registrarAvisoInasistenciaEjemplo(fecha, motivo, nota, periodo);
      guardarCacheFamilia(k, res, true);
      return { ...res, esEjemplo: true };
    }
    throw e;
  }
}

export async function notas(
  estudianteId: string,
  periodo = 1,
): Promise<{ notas: NotaPublicada[]; esEjemplo: boolean; desdeCache?: boolean }> {
  const k = claveCache('notas', estudianteId, `p${periodo}`);

  if (estaSinInternet()) {
    const enCache = leerCacheFamilia<NotaPublicada[]>(k);
    if (enCache) return { notas: enCache.datos, esEjemplo: enCache.esEjemplo, desdeCache: true };
    const respaldo = obtenerNotasEjemplo(periodo);
    guardarCacheFamilia(k, respaldo, true);
    return { notas: respaldo, esEjemplo: true, desdeCache: true };
  }

  if (esInvitadoOSinNube(estudianteId)) {
    const ejemplo = obtenerNotasEjemplo(periodo);
    guardarCacheFamilia(k, ejemplo, true);
    return { notas: ejemplo, esEjemplo: true, desdeCache: false };
  }
  try {
    const datos = await rpc<unknown>('notas_familia', {
      p_estudiante: estudianteId,
    });
    const lista = normalizarNotas(datos, periodo);
    guardarCacheFamilia(k, lista, false);
    return { notas: lista, esEjemplo: false, desdeCache: false };
  } catch (e) {
    if (esErrorRed(e)) {
      const enCache = leerCacheFamilia<NotaPublicada[]>(k);
      if (enCache) return { notas: enCache.datos, esEjemplo: enCache.esEjemplo, desdeCache: true };
      return { notas: obtenerNotasEjemplo(periodo), esEjemplo: true, desdeCache: true };
    }
    if (usarRespaldoPorError(e)) {
      const ejemplo = obtenerNotasEjemplo(periodo);
      guardarCacheFamilia(k, ejemplo, true);
      return { notas: ejemplo, esEjemplo: true, desdeCache: false };
    }
    throw e;
  }
}

export async function tareasJuego(
  estudianteId: string,
): Promise<{ tareas: TareaJuego[]; esEjemplo: boolean; desdeCache?: boolean }> {
  const k = claveCache('tareas', estudianteId);

  if (estaSinInternet()) {
    const enCache = leerCacheFamilia<TareaJuego[]>(k);
    if (enCache) {
      return {
        tareas: aplicarColaATareas(estudianteId, enCache.datos),
        esEjemplo: enCache.esEjemplo,
        desdeCache: true,
      };
    }
    const respaldo = obtenerTareasEjemplo();
    guardarCacheFamilia(k, respaldo, true);
    return { tareas: aplicarColaATareas(estudianteId, respaldo), esEjemplo: true, desdeCache: true };
  }

  if (esInvitadoOSinNube(estudianteId)) {
    const ejemplo = obtenerTareasEjemplo();
    guardarCacheFamilia(k, ejemplo, true);
    return { tareas: aplicarColaATareas(estudianteId, ejemplo), esEjemplo: true, desdeCache: false };
  }
  try {
    const datos = await rpc<unknown>('mis_tareas_juego', {
      p_estudiante: estudianteId,
    });
    const lista = aplicarColaATareas(estudianteId, normalizarTareas(datos));
    guardarCacheFamilia(k, lista, false);
    return { tareas: lista, esEjemplo: false, desdeCache: false };
  } catch (e) {
    if (esErrorRed(e)) {
      const enCache = leerCacheFamilia<TareaJuego[]>(k);
      if (enCache) {
        return {
          tareas: aplicarColaATareas(estudianteId, enCache.datos),
          esEjemplo: enCache.esEjemplo,
          desdeCache: true,
        };
      }
      const respaldo = obtenerTareasEjemplo();
      return { tareas: aplicarColaATareas(estudianteId, respaldo), esEjemplo: true, desdeCache: true };
    }
    if (usarRespaldoPorError(e)) {
      const ejemplo = obtenerTareasEjemplo();
      guardarCacheFamilia(k, ejemplo, true);
      return { tareas: aplicarColaATareas(estudianteId, ejemplo), esEjemplo: true, desdeCache: false };
    }
    throw e;
  }
}

/** Repaso de tarea terminado: primero queda en la cola del aparato y luego sube, así no se pierde si el niño sale enseguida. */
export function guardarRepasoDeTarea(estudianteId: string, tareaId: string, aciertos: number, total: number): void {
  marcarTareaHechaEnCache(estudianteId, tareaId);
  encolarResultadoTarea({ estudianteId, tareaId, aciertos, total });
  void sincronizarPendientesFamilia().catch(() => undefined);
}

export async function guardarResultadoTarea(
  estudianteId: string,
  tareaId: string,
  aciertos: number,
  total: number,
): Promise<{ ok: boolean; esEjemplo: boolean; enCola?: boolean }> {
  marcarTareaHechaEnCache(estudianteId, tareaId);
  if (esInvitadoOSinNube(estudianteId)) {
    marcarTareaHechaEjemplo(tareaId);
    return { ok: true, esEjemplo: true, enCola: false };
  }
  if (estaSinInternet()) {
    encolarResultadoTarea({ estudianteId, tareaId, aciertos, total });
    return { ok: true, esEjemplo: false, enCola: true };
  }
  try {
    await rpc<unknown>('guardar_resultado_tarea', {
      p_estudiante: estudianteId,
      p_tarea: tareaId,
      p_aciertos: aciertos,
      p_total: total,
    });
    return { ok: true, esEjemplo: false, enCola: false };
  } catch (e) {
    if (esErrorRed(e)) {
      encolarResultadoTarea({ estudianteId, tareaId, aciertos, total });
      return { ok: true, esEjemplo: false, enCola: true };
    }
    if (usarRespaldoPorError(e)) {
      marcarTareaHechaEjemplo(tareaId);
      return { ok: true, esEjemplo: true, enCola: false };
    }
    throw e;
  }
}

export async function chat(
  estudianteId: string,
  antes: string | null = null,
): Promise<EstadoChatGrupo & { esEjemplo: boolean; desdeCache?: boolean }> {
  const k = claveCache('chat', estudianteId);

  if (estaSinInternet()) {
    const enCache = leerCacheFamilia<EstadoChatGrupo>(k);
    if (enCache) return { ...enCache.datos, esEjemplo: enCache.esEjemplo, desdeCache: true };
    const respaldo = obtenerChatGrupoEjemplo();
    guardarCacheFamilia(k, respaldo, true);
    return { ...respaldo, esEjemplo: true, desdeCache: true };
  }

  if (esInvitadoOSinNube(estudianteId)) {
    const ejemplo = obtenerChatGrupoEjemplo();
    guardarCacheFamilia(k, ejemplo, true);
    return { ...ejemplo, esEjemplo: true, desdeCache: false };
  }
  try {
    const datos = await rpc<unknown>('chat_familia', {
      p_estudiante: estudianteId,
      p_antes: antes,
    });
    const estado = normalizarChat(datos);
    guardarCacheFamilia(k, estado, false);
    return { ...estado, esEjemplo: false, desdeCache: false };
  } catch (e) {
    if (esErrorRed(e)) {
      const enCache = leerCacheFamilia<EstadoChatGrupo>(k);
      if (enCache) return { ...enCache.datos, esEjemplo: enCache.esEjemplo, desdeCache: true };
      return { ...obtenerChatGrupoEjemplo(), esEjemplo: true, desdeCache: true };
    }
    if (usarRespaldoPorError(e)) {
      const ejemplo = obtenerChatGrupoEjemplo();
      guardarCacheFamilia(k, ejemplo, true);
      return { ...ejemplo, esEjemplo: true, desdeCache: false };
    }
    throw e;
  }
}

export async function aceptarNormasChat(
  estudianteId: string,
): Promise<{ ok: boolean; esEjemplo: boolean }> {
  if (esInvitadoOSinNube(estudianteId)) {
    aceptarNormasChatEjemplo();
    return { ok: true, esEjemplo: true };
  }
  try {
    await rpc<unknown>('chat_aceptar_normas', {
      p_estudiante: estudianteId,
    });
    aceptarNormasChatEjemplo();
    return { ok: true, esEjemplo: false };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      aceptarNormasChatEjemplo();
      return { ok: true, esEjemplo: true };
    }
    throw e;
  }
}

export async function enviarChat(
  estudianteId: string,
  mensaje: string,
): Promise<{ estado: EstadoChatGrupo; esEjemplo: boolean }> {
  const k = claveCache('chat', estudianteId);
  if (esInvitadoOSinNube(estudianteId)) {
    const estado = agregarMensajeChatEjemplo('', mensaje);
    guardarCacheFamilia(k, estado, true);
    return { estado, esEjemplo: true };
  }
  try {
    await rpc<unknown>('chat_enviar_familia', {
      p_estudiante: estudianteId,
      p_mensaje: mensaje,
    });
    const actualizado = await chat(estudianteId, null);
    return { estado: actualizado, esEjemplo: actualizado.esEjemplo };
  } catch (e) {
    if (usarRespaldoPorError(e)) {
      const estado = agregarMensajeChatEjemplo('', mensaje);
      guardarCacheFamilia(k, estado, true);
      return { estado, esEjemplo: true };
    }
    throw e;
  }
}

// ---------------------------------------------------------------- Mi día y Mi semana para la familia

/** Un niño con tarjeta nunca ve un horario de ejemplo: podría ir con el uniforme equivocado. Sin datos, se dice que faltan. */
function miDiaVacio(): DatosMiDiaFamilia {
  const { fechaIso, diaSemana } = ahoraColombia();
  return { fecha: fechaIso, dia_semana: diaSemana, grupo: '', cartilla_id: null, calendario: [], hoy: null, temas: [], novedades: [], mensajes: [] };
}

export async function miDia(
  estudianteId: string,
  cartillaId: string,
): Promise<{ datos: DatosMiDiaFamilia; esEjemplo: boolean; desdeCache?: boolean }> {
  const k = claveCache('miDia', estudianteId);

  if (estaSinInternet()) {
    const enCache = leerMiDiaEnCache(estudianteId);
    if (enCache) return { datos: enCache.datos, esEjemplo: enCache.esEjemplo, desdeCache: true };
    if (!esInvitadoOSinNube(estudianteId)) return { datos: miDiaVacio(), esEjemplo: false, desdeCache: true };
    const respaldo = crearMiDiaEjemplo(cartillaId);
    guardarCacheFamilia(k, respaldo, true);
    return { datos: respaldo, esEjemplo: true, desdeCache: true };
  }

  if (esInvitadoOSinNube(estudianteId)) {
    const ejemplo = crearMiDiaEjemplo(cartillaId);
    guardarCacheFamilia(k, ejemplo, true);
    return { datos: ejemplo, esEjemplo: true, desdeCache: false };
  }
  try {
    const nube = await import('../nube');
    const res = await nube.miDiaFamilia(estudianteId);
    const datos = { ...miDiaVacio(), ...Object.fromEntries(Object.entries(res ?? {}).filter(([, v]) => v != null)) };
    guardarCacheFamilia(k, datos, false);
    return { datos, esEjemplo: false, desdeCache: false };
  } catch (e) {
    if (esErrorRed(e)) {
      const enCache = leerMiDiaEnCache(estudianteId);
      if (enCache) return { datos: enCache.datos, esEjemplo: enCache.esEjemplo, desdeCache: true };
      return { datos: miDiaVacio(), esEjemplo: false, desdeCache: true };
    }
    if (usarRespaldoPorError(e)) {
      return { datos: miDiaVacio(), esEjemplo: false, desdeCache: false };
    }
    throw e;
  }
}

export interface DiaSemanaBase {
  diaSemana: number;
  nombre: string;
  corto: string;
  fechaIso: string;
  fechaCorta: string;
  esHoy: boolean;
  esFuturo: boolean;
}

export interface DiaSemanaFamilia extends DiaSemanaBase {
  asistencia: RegistroAsistencia | null;
  tareasHechas: TareaJuego[];
  tareasPendientes: TareaJuego[];
  novedades: NovedadFamilia[];
}

export interface ResumenSemanaFamilia {
  hoyIso: string;
  rangoTexto: string;
  dias: DiaSemanaFamilia[];
  totalAsistidos: number;
  totalFaltados: number;
  totalTareasHechas: number;
  totalNovedades: number;
  esEjemplo: boolean;
  desdeCache?: boolean;
}

function sumarDiasIso(iso: string, delta: number): string {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number);
  const f = new Date(Date.UTC(a || 2026, (m || 1) - 1, (d || 1) + delta, 12));
  const yy = f.getUTCFullYear();
  const mm = String(f.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(f.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function fechaCortaSemana(iso: string): string {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number);
  if (!a || !m || !d) return iso;
  const f = new Date(Date.UTC(a, m - 1, d, 12));
  return new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota',
    day: 'numeric',
    month: 'short',
  }).format(f);
}

/** Devuelve lunes a viernes de la semana actual en Colombia. */
export function diasSemanaActual(hoyIso = ahoraColombia().fechaIso): DiaSemanaBase[] {
  const [a, m, d] = hoyIso.slice(0, 10).split('-').map(Number);
  const f = new Date(Date.UTC(a || 2026, (m || 1) - 1, d || 1, 12));
  const dow = f.getUTCDay(); // 0 = dom, 1 = lun .. 6 = sáb
  const diaIso = dow === 0 ? 7 : dow;
  const lunesIso = sumarDiasIso(hoyIso, -(diaIso - 1));

  return DIAS_ESCOLARES.map((item, idx) => {
    const fechaIso = sumarDiasIso(lunesIso, idx);
    return {
      diaSemana: item.dia,
      nombre: item.nombre,
      corto: item.corto,
      fechaIso,
      fechaCorta: fechaCortaSemana(fechaIso),
      esHoy: fechaIso === hoyIso,
      esFuturo: fechaIso > hoyIso,
    };
  });
}

function rangoSemanaTexto(dias: readonly DiaSemanaBase[]): string {
  if (!dias.length) return '';
  const primero = dias[0];
  const ultimo = dias[dias.length - 1];
  return `Del ${primero.nombre.toLowerCase()} ${primero.fechaCorta} al ${ultimo.nombre.toLowerCase()} ${ultimo.fechaCorta}`;
}

/** Reancla una fecha ISO de ejemplo (semana de 2026-12-07) a la semana visible si hoy es otra semana. */
function adaptarFechaEjemploASemana(fechaIso: string | null | undefined, lunesIso: string): string | null {
  if (!fechaIso) return null;
  const soloFecha = fechaIso.slice(0, 10);
  const baseLunes = Date.UTC(2026, 11, 7, 12); // 2026-12-07 (lunes)
  const [a, m, d] = soloFecha.split('-').map(Number);
  if (!a || !m || !d) return null;
  const actual = Date.UTC(a, m - 1, d, 12);
  const diffDias = Math.round((actual - baseLunes) / 86_400_000);
  if (diffDias < 0 || diffDias > 4) return soloFecha;
  return sumarDiasIso(lunesIso, diffDias);
}

export async function miSemana(
  estudianteId: string,
  cartillaId: string,
  tareasReales: readonly TareaNino[] = [],
): Promise<ResumenSemanaFamilia> {
  const hoyIso = ahoraColombia().fechaIso;
  const baseDias = diasSemanaActual(hoyIso);
  const lunesIso = baseDias[0]?.fechaIso ?? hoyIso;
  const viernesIso = baseDias[baseDias.length - 1]?.fechaIso ?? hoyIso;

  const [resAsist, resTareas, resMiDia] = await Promise.all([
    asistencia(estudianteId, lunesIso, viernesIso, 1),
    tareasJuego(estudianteId),
    miDia(estudianteId, cartillaId),
  ]);

  const tareas = combinarTareasEstudiante(tareasReales, resTareas.tareas);
  const fechasSemana = new Set(baseDias.map((d) => d.fechaIso));
  const esEjemplo = resAsist.esEjemplo || resTareas.esEjemplo || resMiDia.esEjemplo;

  const hayCoincidenciaAsist = resAsist.registros.some((r) => fechasSemana.has(r.fecha.slice(0, 10)));
  const registrosSemana =
    resAsist.esEjemplo && !hayCoincidenciaAsist
      ? resAsist.registros.map((r) => ({
          ...r,
          fecha: adaptarFechaEjemploASemana(r.fecha, lunesIso) ?? r.fecha,
        }))
      : resAsist.registros;

  const hayCoincidenciaNov = resMiDia.datos.novedades.some((n) => fechasSemana.has(n.fecha.slice(0, 10)));
  const novedadesSemana =
    resMiDia.esEjemplo && !hayCoincidenciaNov
      ? resMiDia.datos.novedades.map((n) => ({
          ...n,
          fecha: adaptarFechaEjemploASemana(n.fecha, lunesIso) ?? n.fecha,
        }))
      : resMiDia.datos.novedades;

  const hayCoincidenciaTareas = tareas.some(
    (t) =>
      (t.hecha_en && fechasSemana.has(t.hecha_en.slice(0, 10))) ||
      (t.hasta && fechasSemana.has(t.hasta.slice(0, 10))),
  );
  const tareasAjustadas =
    resTareas.esEjemplo && !hayCoincidenciaTareas
      ? tareas.map((t) => ({
          ...t,
          hasta: adaptarFechaEjemploASemana(t.hasta, lunesIso),
          hecha_en: t.hecha_en ? adaptarFechaEjemploASemana(t.hecha_en, lunesIso) : null,
        }))
      : tareas;

  const dias: DiaSemanaFamilia[] = baseDias.map((dia) => {
    const reg = registrosSemana.find((r) => r.fecha.slice(0, 10) === dia.fechaIso) ?? null;
    const tareasHechas = tareasAjustadas.filter(
      (t) =>
        t.hecha &&
        (t.hecha_en?.slice(0, 10) === dia.fechaIso || (!t.hecha_en && t.hasta?.slice(0, 10) === dia.fechaIso)),
    );
    const tareasPendientes = tareasAjustadas.filter(
      (t) => !t.hecha && t.hasta?.slice(0, 10) === dia.fechaIso,
    );
    const novedades = novedadesSemana.filter((n) => n.fecha.slice(0, 10) === dia.fechaIso);
    return {
      ...dia,
      asistencia: reg,
      tareasHechas,
      tareasPendientes,
      novedades,
    };
  });

  return {
    hoyIso,
    rangoTexto: rangoSemanaTexto(baseDias),
    dias,
    totalAsistidos: dias.filter((d) => d.asistencia?.estado === 'asistio').length,
    totalFaltados: dias.filter((d) => d.asistencia && d.asistencia.estado !== 'asistio').length,
    totalTareasHechas: dias.reduce((acc, d) => acc + d.tareasHechas.length, 0),
    totalNovedades: dias.reduce((acc, d) => acc + d.novedades.length, 0),
    esEjemplo,
    desdeCache: Boolean(resAsist.desdeCache || resTareas.desdeCache || resMiDia.desdeCache),
  };
}

/**
 * Limpia del almacenamiento local las cachés de familia asociadas a un estudiante
 * cuando el adulto elige "Quitar a este niño de este celular". Nunca borra datos de la nube.
 */
export function olvidarCacheEstudiante(estudianteId: string): void {
  if (!estudianteId || estudianteId === INVITADO) return;
  try {
    localStorage.removeItem(claveCalcomaniasVistas(estudianteId));
    const llavesABorrar: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.startsWith(PREFIJO_CACHE_FAMILIA) && k.includes(`.${estudianteId}`)) {
        llavesABorrar.push(k);
      }
    }
    for (const k of llavesABorrar) localStorage.removeItem(k);
    const cola = leerColaResultados().filter((item) => item.estudianteId !== estudianteId);
    guardarColaResultados(cola);
    avisarCambioCola();
  } catch {
    /* sin almacenamiento local */
  }
}
