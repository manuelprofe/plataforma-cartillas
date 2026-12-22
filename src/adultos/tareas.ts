// Tareas del grupo (migración 016, ficha docs/fichas/tareas-y-materias.md): el docente deja un
// juego de la cartilla como tarea para casa y ve quién ya lo jugó. Quién la jugó sale de
// progreso_misiones; no se guarda nada nuevo del niño. Sin la migración, todo esto se calla.
import { temaDeTarea } from '../repaso/datos';
import { ErrorCuenta, leer, rpc } from './cuenta';

export interface Tarea {
  id: string;
  /** Cartilla del juego; vacía en las tareas con juego 3D (migración 028). */
  cartilla_id: string;
  /** Misión de la cartilla; en las tareas con juego 3D lleva el título de la tarea para que se lea bien. */
  mision_id: string;
  desde: string;
  hasta: string | null;
  /** Solo en las tareas con juego 3D: lo que el docente dejó. */
  juego3d?: ContenidoJuego3D;
  /** Solo en las tareas de repaso: el título que vio el docente y el tema que abre el niño. */
  repaso?: { titulo: string; cartilla: string; tema: string };
}

/** Contenido de una tarea 3D, tal como lo guarda asignar_tarea_juego3d (migración 028). */
export interface ContenidoJuego3D {
  juegoId: string;
  parametros?: Record<string, number | string | boolean>;
  mensaje?: string;
  titulo: string;
}

/** Resultado mínimo de un niño en una tarea 3D (tareas_resultados). */
export interface ResultadoNino {
  aciertos: number;
  total: number;
  veces: number;
}

export interface TareaConAvance extends Tarea {
  /** Ids de los niños del grupo que ya jugaron esa misión desde que se dejó la tarea. */
  hicieron: string[];
  /** Solo en las tareas 3D: cómo le fue a cada niño que ya la hizo (id del niño → resultado). */
  resultados?: Record<string, ResultadoNino>;
}

interface FilaTarea {
  id: string;
  cartilla_id: string | null;
  mision_id: string | null;
  titulo: string | null;
  contenido: { motor?: string; juegoId?: string; parametros?: Record<string, number | string | boolean>; mensaje?: string; items?: unknown } | null;
  desde: string;
  hasta: string | null;
}

/** La base todavía no tiene la migración 016 (falta la tabla o la función). */
export const faltaMigracion = (e: unknown) => e instanceof ErrorCuenta && (e.status === 404 || e.codigo === 'PGRST205' || e.codigo === 'PGRST202' || e.codigo === '42P01' || e.codigo === '42883');

/** Tareas del grupo con quién ya las jugó. `null` si la base aún no tiene tareas. */
export async function cargarTareas(grupo: string, ninos: string[]): Promise<TareaConAvance[] | null> {
  let filas: FilaTarea[];
  try {
    // Con la migración 024 también vienen las tareas con contenido (juego 3D); sin ella se pide lo básico.
    filas = await leer<FilaTarea>('tareas_grupo', `select=id,cartilla_id,mision_id,titulo,contenido,desde,hasta&grupo_id=eq.${encodeURIComponent(grupo)}&order=desde.desc,creada.desc&limit=30`);
  } catch (e) {
    if (faltaMigracion(e) || (e instanceof ErrorCuenta && e.codigo === '42703')) {
      try {
        filas = await leer<FilaTarea>('tareas_grupo', `select=id,cartilla_id,mision_id,desde,hasta&grupo_id=eq.${encodeURIComponent(grupo)}&order=desde.desc,creada.desc&limit=30`);
      } catch (e2) {
        if (faltaMigracion(e2)) return null;
        throw e2;
      }
    } else throw e;
  }
  // Las de misión (juego de la cartilla) y las de juego 3D; otras tareas con contenido no se listan aquí.
  const deMision = filas.filter((f) => f.cartilla_id && f.mision_id);
  const de3d = filas.filter((f) => !f.mision_id && f.contenido?.motor === 'juego3d' && f.contenido.juegoId);
  const deRepaso = filas.filter((f) => !f.mision_id && f.contenido?.motor === 'repaso' && temaDeTarea(f.contenido.items));
  const comoTarea = (f: FilaTarea): Tarea => {
    if (f.mision_id) return { id: f.id, cartilla_id: f.cartilla_id ?? '', mision_id: f.mision_id, desde: f.desde, hasta: f.hasta };
    const c = f.contenido!;
    if (c.motor === 'repaso') {
      const de = temaDeTarea(c.items)!;
      const titulo = f.titulo ?? 'Repaso';
      return { id: f.id, cartilla_id: de.cartilla, mision_id: titulo, desde: f.desde, hasta: f.hasta, repaso: { titulo, ...de } };
    }
    return {
      id: f.id,
      cartilla_id: '',
      mision_id: f.titulo ?? c.juegoId!,
      desde: f.desde,
      hasta: f.hasta,
      juego3d: { juegoId: c.juegoId!, parametros: c.parametros, mensaje: c.mensaje, titulo: f.titulo ?? c.juegoId! },
    };
  };
  const tareas = filas.filter((f) => deMision.includes(f) || de3d.includes(f) || deRepaso.includes(f)).map(comoTarea);
  if (!tareas.length || !ninos.length) return tareas.map((t) => ({ ...t, hicieron: [] }));

  // Misiones de la cartilla: quién la jugó sale de progreso_misiones.
  const mis = tareas.filter((t) => !t.juego3d && !t.repaso);
  let filasProgreso: { estudiante_id: string; cartilla_id: string; mision_id: string; actualizado: string }[] = [];
  if (mis.length) {
    const desde = mis.reduce((m, t) => (t.desde < m ? t.desde : m), mis[0].desde);
    const cartillas = [...new Set(mis.map((t) => t.cartilla_id))];
    filasProgreso = await leer(
      'progreso_misiones',
      `select=estudiante_id,cartilla_id,mision_id,actualizado&estudiante_id=in.(${ninos.join(',')})&cartilla_id=in.(${cartillas.join(',')})&mision_id=in.(${[...new Set(mis.map((t) => t.mision_id))].join(',')})&actualizado=gte.${desde}`,
    );
  }
  // Juegos 3D y repasos: el resultado de cada niño sale de tareas_resultados (solo aciertos, total y veces).
  const resultados = new Map<string, Record<string, ResultadoNino>>();
  const conResultado = tareas.filter((t) => t.juego3d || t.repaso).map((t) => t.id);
  if (conResultado.length) {
    try {
      const filasRes = await leer<{ tarea_id: string; estudiante_id: string; aciertos: number; total: number; veces: number }>(
        'tareas_resultados',
        `select=tarea_id,estudiante_id,aciertos,total,veces&tarea_id=in.(${conResultado.join(',')})&estudiante_id=in.(${ninos.join(',')})`,
      );
      for (const r of filasRes) {
        const de = resultados.get(r.tarea_id) ?? {};
        de[r.estudiante_id] = { aciertos: r.aciertos, total: r.total, veces: r.veces };
        resultados.set(r.tarea_id, de);
      }
    } catch (e) {
      if (!faltaMigracion(e)) throw e;
    }
  }
  return tareas.map((t) => {
    if (t.juego3d || t.repaso) {
      const res = resultados.get(t.id) ?? {};
      return { ...t, hicieron: Object.keys(res), resultados: res };
    }
    return {
      ...t,
      hicieron: [...new Set(filasProgreso.filter((f) => f.cartilla_id === t.cartilla_id && f.mision_id === t.mision_id && f.actualizado.slice(0, 10) >= t.desde).map((f) => f.estudiante_id))],
    };
  });
}

export const asignarTarea = (grupo: string, cartilla: string, mision: string, hasta: string | null) =>
  rpc<string>('asignar_tarea', { p_grupo: grupo, p_cartilla: cartilla, p_mision: mision, p_hasta: hasta });

/** Deja un juego 3D de tarea (migración 028): el contenido va como {motor, juegoId, parametros?, mensaje?}. */
export const asignarTarea3d = (grupo: string, titulo: string, contenido: { juegoId: string; parametros?: Record<string, number | string>; mensaje?: string }, hasta: string | null) =>
  rpc<string>('asignar_tarea_juego3d', { p_grupo: grupo, p_titulo: titulo, p_contenido: { motor: 'juego3d', ...contenido }, p_hasta: hasta });

/** Deja el repaso de un tema como tarea. Usa asignar_tarea_juego (migración 024, ya en la base): no pide nada nuevo. */
export const asignarRepaso = (grupo: string, titulo: string, cartilla: string, tema: string, hasta: string | null) =>
  rpc<string>('asignar_tarea_juego', { p_grupo: grupo, p_titulo: titulo, p_contenido: { motor: 'repaso', items: [`${cartilla}/${tema}`] }, p_hasta: hasta });

export const quitarTarea = (id: string) => rpc<void>('quitar_tarea', { p_tarea: id });

/** Una tarea sigue abierta hasta el día de entrega (sin fecha, siempre). */
export const abierta = (t: Tarea, hoy: string) => !t.hasta || t.hasta >= hoy;
