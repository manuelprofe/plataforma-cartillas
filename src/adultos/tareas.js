// Tareas del grupo (migración 016, ficha docs/fichas/tareas-y-materias.md): el docente deja un
// juego de la cartilla como tarea para casa y ve quién ya lo jugó. Quién la jugó sale de
// progreso_misiones; no se guarda nada nuevo del niño. Sin la migración, todo esto se calla.
import { ErrorCuenta, leer, rpc } from './cuenta';
/** La base todavía no tiene la migración 016 (falta la tabla o la función). */
export const faltaMigracion = (e) => e instanceof ErrorCuenta && (e.status === 404 || e.codigo === 'PGRST205' || e.codigo === 'PGRST202' || e.codigo === '42P01' || e.codigo === '42883');
/** Tareas del grupo con quién ya las jugó. `null` si la base aún no tiene tareas. */
export async function cargarTareas(grupo, ninos) {
    let tareas;
    try {
        tareas = await leer('tareas_grupo', `select=id,cartilla_id,mision_id,desde,hasta&grupo_id=eq.${encodeURIComponent(grupo)}&order=desde.desc,creada.desc&limit=30`);
    }
    catch (e) {
        if (faltaMigracion(e))
            return null;
        throw e;
    }
    if (!tareas.length || !ninos.length)
        return tareas.map((t) => ({ ...t, hicieron: [] }));
    const desde = tareas.reduce((m, t) => (t.desde < m ? t.desde : m), tareas[0].desde);
    const cartillas = [...new Set(tareas.map((t) => t.cartilla_id))];
    const filas = await leer('progreso_misiones', `select=estudiante_id,cartilla_id,mision_id,actualizado&estudiante_id=in.(${ninos.join(',')})&cartilla_id=in.(${cartillas.join(',')})&mision_id=in.(${[...new Set(tareas.map((t) => t.mision_id))].join(',')})&actualizado=gte.${desde}`);
    return tareas.map((t) => ({
        ...t,
        hicieron: [...new Set(filas.filter((f) => f.cartilla_id === t.cartilla_id && f.mision_id === t.mision_id && f.actualizado.slice(0, 10) >= t.desde).map((f) => f.estudiante_id))],
    }));
}
export const asignarTarea = (grupo, cartilla, mision, hasta) => rpc('asignar_tarea', { p_grupo: grupo, p_cartilla: cartilla, p_mision: mision, p_hasta: hasta });
export const quitarTarea = (id) => rpc('quitar_tarea', { p_tarea: id });
/** Una tarea sigue abierta hasta el día de entrega (sin fecha, siempre). */
export const abierta = (t, hoy) => !t.hasta || t.hasta >= hoy;
