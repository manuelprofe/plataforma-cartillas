// Plan por grupo (esqueleto §2.2, tanda 5 del calendario): el docente pone la fecha de la clase 1 y
// de la clase 2 de cada tema de su grupo. Vive en la tabla planes_tema (migración 002): la lee el
// docente, su coordinador y el dueño; solo el docente del grupo la escribe. Cambiar fechas nunca
// toca el progreso de los niños. La última lectura queda en el aparato para verla sin red.
import { ErrorCuenta, escribir, leer, miId } from './cuenta';
import { hoyCo } from './docente';
const LLAVE = 'pc_docente_planes_v1';
const llave = (grupo, cartilla) => `${grupo}|${cartilla}`;
function copia() {
    try {
        const c = JSON.parse(localStorage.getItem(LLAVE) ?? '{}');
        return c.uid && c.uid === miId() ? (c.planes ?? {}) : {};
    }
    catch {
        return {};
    }
}
function guardarCopia(grupo, cartilla, filas) {
    const uid = miId();
    if (!uid)
        return;
    try {
        const planes = { ...copia(), [llave(grupo, cartilla)]: filas };
        localStorage.setItem(LLAVE, JSON.stringify({ uid, planes }));
    }
    catch {
        // Sin almacenamiento solo se pierde la copia sin red.
    }
}
/** El plan del grupo para una cartilla (una fila por tema planeado). */
export async function cargarPlan(grupo, cartilla) {
    try {
        const filas = await leer('planes_tema', `select=grupo_id,cartilla_id,tema_id,clase1,clase2,estado&grupo_id=eq.${encodeURIComponent(grupo)}&cartilla_id=eq.${encodeURIComponent(cartilla)}`);
        guardarCopia(grupo, cartilla, filas);
        return filas;
    }
    catch (e) {
        const c = copia()[llave(grupo, cartilla)];
        if (e instanceof ErrorCuenta && e.falla === 'red' && c)
            return c;
        throw e;
    }
}
/** Estado que sale de las fechas, salvo que el docente ya lo marcó como hecho. */
export function estadoPorFechas(clase1, hoy = hoyCo()) {
    return clase1 && clase1 <= hoy ? 'en-curso' : 'por-hacer';
}
/** Guarda las fechas (o el estado) de un tema del grupo. Crea la fila si no existe. */
export async function guardarPlan(fila) {
    if (fila.clase1 && fila.clase2 && fila.clase2 < fila.clase1)
        throw new ErrorCuenta('otro', 'La clase 2 va después de la clase 1');
    const [guardada] = await escribir('planes_tema', 'POST', 'on_conflict=grupo_id,cartilla_id,tema_id&select=grupo_id,cartilla_id,tema_id,clase1,clase2,estado', { ...fila, actualizado: new Date().toISOString() }, true);
    return guardada ?? fila;
}
/**
 * La próxima clase del grupo según su plan: la fecha más cercana desde hoy entre las clases de
 * los temas sin terminar. Si todas quedaron atrás, la más reciente que no se marcó como hecha.
 * Sin fechas, null.
 */
export function proximaClase(plan, hoy = hoyCo()) {
    const clases = plan
        .filter((p) => p.estado !== 'hecho')
        .flatMap((p) => [
        p.clase1 ? { tema: p.tema_id, clase: 1, fecha: p.clase1 } : null,
        p.clase2 ? { tema: p.tema_id, clase: 2, fecha: p.clase2 } : null,
    ])
        .filter((c) => c !== null);
    const futuras = clases.filter((c) => c.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha) || a.clase - b.clase);
    if (futuras.length)
        return { ...futuras[0], atrasada: false };
    const pasadas = clases.sort((a, b) => b.fecha.localeCompare(a.fecha) || b.clase - a.clase);
    return pasadas.length ? { ...pasadas[0], atrasada: true } : null;
}
/** Farol de cada clase: encendido si ya se dio (fecha pasada o tema hecho), medio si es hoy. */
export function farolClase(p, clase, hoy = hoyCo()) {
    if (!p)
        return 'apagado';
    if (p.estado === 'hecho')
        return 'encendido';
    const f = clase === 1 ? p.clase1 : p.clase2;
    if (!f)
        return 'apagado';
    return f < hoy ? 'encendido' : f === hoy ? 'medio' : 'apagado';
}
/** "Hoy", "Mañana" o "Jueves 4 de febrero". */
export function diaDeClase(iso, hoy = hoyCo()) {
    if (iso === hoy)
        return 'Hoy';
    const [a, m, d] = iso.split('-').map(Number);
    const fecha = new Date(a, m - 1, d);
    const [ha, hm, hd] = hoy.split('-').map(Number);
    const dias = Math.round((fecha.getTime() - new Date(ha, hm - 1, hd).getTime()) / 86400000);
    if (dias === 1)
        return 'Mañana';
    const t = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(fecha);
    return t.charAt(0).toUpperCase() + t.slice(1);
}
