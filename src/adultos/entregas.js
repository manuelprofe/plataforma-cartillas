// Entregas de planeación al coordinador (migración 015). El docente entrega una copia de su
// planeación; el coordinador de su colegio la revisa o pide ajustes con un comentario.
import { leer, miId, rpc } from './cuenta';
export const NOMBRE_ESTADO = {
    'por-revisar': 'Por revisar',
    revisada: 'Revisada',
    ajustar: 'Con ajustes pedidos',
};
/** La copia que viaja: sin las marcas internas del aparato. */
const copia = ({ nube: _n, uid: _u, ...resto }) => resto;
export const tituloPlan = (p) => `${p.nombreTema} · ${p.duracion} min`;
export async function entregarPlan(p) {
    await rpc('entregar_planeacion', { p_id: p.id, p_titulo: tituloPlan(p).slice(0, 160), p_datos: copia(p) });
}
export async function retirarEntrega(id) {
    await rpc('retirar_entrega', { p_id: id });
}
/** La entrega de una planeación propia, si existe. */
export async function miEntrega(id) {
    const yo = miId();
    if (!yo)
        return null;
    const filas = await leer('entregas_planeacion', `select=docente_id,planeacion_id,docente_nombre,titulo,entregada,estado,comentario,revisada&docente_id=eq.${encodeURIComponent(yo)}&planeacion_id=eq.${encodeURIComponent(id)}`);
    return filas[0] ?? null;
}
/** Todas las entregas del colegio (el coordinador); lo más reciente primero. */
export function entregasColegio() {
    return leer('entregas_planeacion', 'select=docente_id,planeacion_id,docente_nombre,titulo,datos,entregada,estado,comentario,revisada&order=entregada.desc');
}
export async function revisarEntrega(e, estado, comentario) {
    await rpc('revisar_planeacion', { p_docente: e.docente_id, p_id: e.planeacion_id, p_estado: estado, p_comentario: comentario });
}
