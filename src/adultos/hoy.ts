// Datos del Panel "Hoy" del docente (migración 022, ficha docs/fichas/panel-hoy.md).
// Maneja las caritas de ánimo diarias (privadas del docente), la degradación amable cuando
// la migración 022 aún no está aplicada y el resumen prioritario de la jornada.
import { alCerrarSesion, ErrorCuenta, leer, miId, rpc } from './cuenta';
import { contarEstelasHoy, hoyCo, type EstelasNinoHoy, type GrupoDoc, type Nino } from './docente';
import { cargarPanelMiDia } from './miDia';
import { cargarTareas, abierta, type TareaConAvance } from './tareas';
import { esFaltaMigracion, type MensajeBuzon } from '../horarioEscolar';

export type TipoAnimo = 'contento' | 'tranquilo' | 'apoyo';

export const NOMBRE_ANIMO: Record<TipoAnimo, string> = {
  contento: 'Contento',
  tranquilo: 'Tranquilo',
  apoyo: 'Necesita apoyo',
};

export interface EstadoAnimoGrupo {
  /** false si la tabla animo_diario (migración 022) aún no existe en Supabase. */
  activoEnNube: boolean;
  /** Mapa estudiante_id -> ánimo marcado hoy. */
  porNino: Record<string, TipoAnimo>;
}

export interface ResumenHoyGrupo {
  ninos: Nino[];
  animo: EstadoAnimoGrupo;
  estelasHoy: Record<string, EstelasNinoHoy>;
  /** Tareas abiertas con lista de niños que todavía no la hacen; null si falta la 016. */
  tareasAbiertas: { tarea: TareaConAvance; faltan: Nino[] }[] | null;
  /** Mensajes pendientes del buzón de familias; null si falta la 021. */
  buzonPendiente: MensajeBuzon[] | null;
}

// Respaldo local de ánimo por docente y fecha (solo en este aparato, borrado al cerrar sesión).
const LLAVE_ANIMO = 'pc_animo_hoy_v1';
const LLAVE_AVISO_GOMA = 'pc_aviso_goma_visto_v1';

interface CacheAnimo {
  uid?: string;
  fecha?: string;
  grupos?: Record<string, Record<string, TipoAnimo>>;
}

function leerCacheAnimo(grupoId: string, fecha: string): Record<string, TipoAnimo> {
  try {
    const c = JSON.parse(localStorage.getItem(LLAVE_ANIMO) ?? '{}') as CacheAnimo;
    if (c.uid && c.uid === miId() && c.fecha === fecha) {
      return c.grupos?.[grupoId] ?? {};
    }
  } catch {
    // Sin almacenamiento: el ánimo se mantiene en memoria durante la visita.
  }
  return {};
}

function guardarCacheAnimo(grupoId: string, fecha: string, mapa: Record<string, TipoAnimo>) {
  const uid = miId();
  if (!uid) return;
  try {
    const raw = JSON.parse(localStorage.getItem(LLAVE_ANIMO) ?? '{}') as CacheAnimo;
    const base = raw.uid === uid && raw.fecha === fecha ? (raw.grupos ?? {}) : {};
    localStorage.setItem(LLAVE_ANIMO, JSON.stringify({ uid, fecha, grupos: { ...base, [grupoId]: mapa } }));
  } catch {
    // Sin almacenamiento no bloquea la jornada.
  }
}

alCerrarSesion(() => {
  try {
    localStorage.removeItem(LLAVE_ANIMO);
  } catch {
    // Nada que borrar.
  }
});

/** ¿El docente ya marcó "Entendido por hoy" en el aviso de Goma de esta fecha? */
export function avisoGomaOcultoHoy(fecha = hoyCo()): boolean {
  try {
    return localStorage.getItem(LLAVE_AVISO_GOMA) === `${miId() ?? ''}|${fecha}`;
  } catch {
    return false;
  }
}

export function fijarAvisoGomaOcultoHoy(oculto: boolean, fecha = hoyCo()) {
  try {
    if (oculto) localStorage.setItem(LLAVE_AVISO_GOMA, `${miId() ?? ''}|${fecha}`);
    else localStorage.removeItem(LLAVE_AVISO_GOMA);
  } catch {
    // Sin almacenamiento solo vale durante la visita.
  }
}

/** Lee las caritas de ánimo de hoy para un grupo. Si falta la 022, devuelve respaldo local sin errores. */
export async function cargarAnimoHoy(grupoId: string, fecha = hoyCo()): Promise<EstadoAnimoGrupo> {
  const local = leerCacheAnimo(grupoId, fecha);
  try {
    const filas = await leer<{ estudiante_id: string; animo: TipoAnimo }>(
      'animo_diario',
      `select=estudiante_id,animo&grupo_id=eq.${encodeURIComponent(grupoId)}&fecha=eq.${fecha}`,
    );
    const porNino: Record<string, TipoAnimo> = { ...local };
    for (const f of filas) {
      if (f.animo === 'contento' || f.animo === 'tranquilo' || f.animo === 'apoyo') {
        porNino[f.estudiante_id] = f.animo;
      }
    }
    guardarCacheAnimo(grupoId, fecha, porNino);
    return { activoEnNube: true, porNino };
  } catch (e) {
    if (esFaltaMigracion(e)) {
      return { activoEnNube: false, porNino: local };
    }
    if (e instanceof ErrorCuenta && e.falla === 'red') {
      return { activoEnNube: true, porNino: local };
    }
    return { activoEnNube: false, porNino: local };
  }
}

/** Registra o actualiza el ánimo diario de un niño. Sin la 022 o sin red, lo conserva en este aparato. */
export async function registrarAnimoHoy(
  grupoId: string,
  estudianteId: string,
  animo: TipoAnimo,
  fecha = hoyCo(),
): Promise<{ enNube: boolean; falta022: boolean }> {
  const actual = leerCacheAnimo(grupoId, fecha);
  guardarCacheAnimo(grupoId, fecha, { ...actual, [estudianteId]: animo });
  try {
    await rpc<void>('registrar_animo', {
      p_estudiante: estudianteId,
      p_animo: animo,
      p_fecha: fecha,
    });
    return { enNube: true, falta022: false };
  } catch (e) {
    if (esFaltaMigracion(e)) return { enNube: false, falta022: true };
    if (e instanceof ErrorCuenta && e.falla === 'red') return { enNube: false, falta022: false };
    throw e;
  }
}

/** Carga en paralelo todo lo del día para un grupo (ánimo, estelas de hoy, tareas y buzón). */
export async function cargarResumenHoy(grupo: GrupoDoc, ninos: Nino[]): Promise<ResumenHoyGrupo> {
  const activos = ninos.filter((n) => !n.archivado_en);
  const ids = activos.map((n) => n.id);
  const hoy = hoyCo();

  const [animo, estelasHoy, tareas, miDia] = await Promise.all([
    cargarAnimoHoy(grupo.id, hoy),
    contarEstelasHoy(ids),
    cargarTareas(grupo.id, ids).catch(() => null),
    cargarPanelMiDia(grupo.id).catch(() => null),
  ]);

  const tareasAbiertas =
    tareas === null
      ? null
      : tareas
          .filter((t) => abierta(t, hoy))
          .map((t) => {
            const hicieron = new Set(t.hicieron);
            const faltan = activos.filter((n) => !hicieron.has(n.id));
            return { tarea: t, faltan };
          });

  const buzonPendiente =
    miDia === null ? null : miDia.mensajes.filter((m) => m.estado === 'pendiente');

  return {
    ninos: activos,
    animo,
    estelasHoy,
    tareasAbiertas,
    buzonPendiente,
  };
}
