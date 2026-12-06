// Datos del docente: sus grupos, los niños de cada grupo, el paquete de personajes y las acciones
// sobre los niños. Todo pasa por cuenta.ts (rpc, leer, escribir); la seguridad por filas de
// Supabase decide qué ve y qué cambia. Nunca se guarda un PIN legible: se genera aquí, se manda
// a la base (que guarda solo su huella) y se conserva en memoria hasta imprimir la tarjeta.
import { CARTILLA_PREDETERMINADA, esIdCartilla, rutaCartilla } from '../cartillas';
import { alCerrarSesion, ErrorCuenta, escribir, leer, miId, rpc } from './cuenta';
/** Dirección pública a la que lleva el QR de la tarjeta (se puede cambiar con VITE_URL_PUBLICA). */
export const URL_PUBLICA = (import.meta.env.VITE_URL_PUBLICA || 'https://cuadernodegoma.pages.dev').replace(/\/+$/, '');
export const GRADOS = ['Preescolar', '1°', '2°', '3°', '4°', '5°'].map((g) => ({ valor: g, etiqueta: g === 'Preescolar' ? g : `Grado ${g}` }));
/** La cartilla de un grupo; la predeterminada si el grupo no la trae. */
export const cartillaDeGrupo = (g) => (esIdCartilla(g.cartilla_id) ? g.cartilla_id : CARTILLA_PREDETERMINADA);
const paquetes = new Map();
/** Personajes de una cartilla (los de la tarjeta y las estrellas de un grupo). */
export function cargarPaquete(cartilla = CARTILLA_PREDETERMINADA) {
    let p = paquetes.get(cartilla);
    if (!p) {
        const base = rutaCartilla(cartilla);
        p = fetch(`${base}cartilla.json`)
            .then((r) => {
            if (!r.ok)
                throw new ErrorCuenta('red');
            return r.json();
        })
            .then((c) => ({ cartilla: c.id, base, heroes: c.heroes }))
            .catch(() => {
            paquetes.delete(cartilla);
            throw new ErrorCuenta('red');
        });
        paquetes.set(cartilla, p);
    }
    return p;
}
/** Nombre de cada cartilla para el docente ("Inglés · 3° · El Cuaderno de Goma"). */
export async function titulosCartillas(ids) {
    const filas = await leer('cartillas', `select=id,titulo,materia,grado&id=in.(${ids.join(',')})`);
    return Object.fromEntries(filas.map((c) => [c.id, [c.materia, c.grado && `${c.grado}°`, c.titulo].filter(Boolean).join(' · ')]));
}
/** Hoy en Colombia, AAAA-MM-DD (misma cuenta de fechas que `hoy_co()` en la base). */
export const hoyCo = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
// ---------------------------------------------------------------- Lecturas
// Lo último que se leyó queda en el aparato para abrir los grupos y dar estrellas sin red
// (esqueleto §2.6). Son apodos y personajes, nunca PIN. Se borra al salir.
const LLAVE_LECTURA = 'pc_docente_lectura_v1';
const leerLectura = () => {
    try {
        const l = JSON.parse(localStorage.getItem(LLAVE_LECTURA) ?? '{}');
        return l.uid && l.uid === miId() ? l : {};
    }
    catch {
        return {};
    }
};
function guardarLectura(cambio) {
    const uid = miId();
    if (!uid)
        return; // Sin sesión (salió o venció mientras la lectura estaba en vuelo): no se guarda nada.
    try {
        const l = leerLectura();
        l.uid = uid;
        cambio(l);
        localStorage.setItem(LLAVE_LECTURA, JSON.stringify(l));
    }
    catch {
        // Sin almacenamiento solo se pierde la lectura sin red.
    }
}
export function olvidarLecturas() {
    try {
        localStorage.removeItem(LLAVE_LECTURA);
    }
    catch {
        // Nada que borrar.
    }
}
alCerrarSesion(() => {
    olvidarLecturas();
    pines.clear();
    // Observaciones del informe de periodo (texto sobre niños): no quedan en un computador compartido.
    try {
        localStorage.removeItem('cuaderno.observaciones');
    }
    catch {
        // Nada que borrar.
    }
});
/** Si la lectura falló por falta de red y hay una copia, la devuelve; si no, vuelve a lanzar el error. */
function conCopia(e, copia) {
    if (e instanceof ErrorCuenta && e.falla === 'red' && copia)
        return copia;
    throw e;
}
/** Los grupos del docente con su código y el número de niños. Sin grupos devuelve una lista vacía. */
export async function cargarGrupos() {
    try {
        const grupos = await leerGrupos();
        guardarLectura((l) => (l.grupos = grupos));
        return grupos;
    }
    catch (e) {
        return conCopia(e, leerLectura().grupos);
    }
}
async function leerGrupos() {
    const codigos = await rpc('mis_codigos', {});
    if (codigos.length === 0)
        return [];
    const ids = codigos.map((c) => c.grupo_id).join(',');
    const [grupos, filas] = await Promise.all([
        leer('grupos', `select=id,nombre,grado,colegio_id,cartilla_id&id=in.(${ids})&order=nombre.asc`),
        leerSinArchivo('estudiantes', `select=grupo_id,archivado_en&grupo_id=in.(${ids})`, `select=grupo_id&grupo_id=in.(${ids})`),
    ]);
    return grupos.map((g) => ({ ...g, codigo: codigos.find((c) => c.grupo_id === g.id)?.codigo ?? '', ninos: filas.filter((f) => f.grupo_id === g.id && !f.archivado_en).length }));
}
/**
 * Lee con la columna archivado_en (migración 019). Si la base todavía no la tiene, lee sin ella:
 * así nada se rompe entre que se publica la app y se corre la migración.
 */
async function leerSinArchivo(tabla, consulta, sinColumna) {
    try {
        return await leer(tabla, consulta);
    }
    catch (e) {
        if (e instanceof ErrorCuenta && (e.falla === 'red' || e.falla === 'credenciales'))
            throw e;
        return leer(tabla, sinColumna);
    }
}
/** Grupos del docente que están en el archivo (sin código: ya no dejan entrar). */
export async function gruposArchivados() {
    try {
        return await leer('grupos', 'select=id,nombre,grado,archivado_en&archivado_en=not.is.null&order=nombre.asc');
    }
    catch {
        return [];
    }
}
/** Archiva un grupo (o lo saca del archivo): nada se borra y su avance sigue en los tableros. */
export async function archivarGrupo(id, archivar = true) {
    await rpc('archivar_grupo', { p_grupo: id, p_archivar: archivar });
}
const alfabetico = (a, b) => a.apodo.localeCompare(b.apodo, 'es', { sensitivity: 'base' });
export async function cargarNinos(grupo) {
    try {
        const g = encodeURIComponent(grupo);
        const filas = await leerSinArchivo('estudiantes', `select=id,apodo,avatar,autorizacion,archivado_en&grupo_id=eq.${g}`, `select=id,apodo,avatar,autorizacion&grupo_id=eq.${g}`);
        const ninos = filas.sort(alfabetico);
        guardarLectura((l) => ((l.ninos ?? (l.ninos = {}))[grupo] = ninos));
        return ninos;
    }
    catch (e) {
        return conCopia(e, leerLectura().ninos?.[grupo]);
    }
}
/** Niños del grupo que ya recibieron participar o colaborar hoy del docente (para el punto suave). */
export async function reconocidosHoy(ids) {
    if (ids.length === 0)
        return new Set();
    const filas = await leer('estrellas', `select=estudiante_id&creado=eq.${hoyCo()}&motivo=in.(participar,colaborar)&estudiante_id=in.(${ids.join(',')})`);
    return new Set(filas.map((f) => f.estudiante_id));
}
export async function nombreColegio(id) {
    return (await identidadColegio(id))?.nombre ?? null;
}
const identidades = new Map();
export function identidadColegio(id, fresca = false) {
    if (!id)
        return Promise.resolve(null);
    let p = fresca ? undefined : identidades.get(id);
    if (!p) {
        p = leer('colegios', `select=nombre,escudo,color_1,color_2&id=eq.${encodeURIComponent(id)}`).then((f) => f[0] ?? null);
        p.catch(() => identidades.delete(id));
        identidades.set(id, p);
    }
    return p;
}
/** Guarda escudo y colores (dueño, o coordinador de ese colegio: lo decide `identidad_colegio`). */
export async function guardarIdentidad(id, d) {
    await rpc('identidad_colegio', { p_colegio: id, p_escudo: d.escudo, p_color_1: d.color_1.toLowerCase(), p_color_2: d.color_2.toLowerCase() });
    identidades.delete(id);
}
// ---------------------------------------------------------------- Cambios
/** Crea el grupo del docente. La base lo permite solo a un docente, para sí mismo (`crear_grupo`). */
export const crearMiGrupo = (nombre, grado) => rpc('crear_grupo', { p_nombre: nombre.trim(), p_grado: grado });
/** PIN de tres imágenes (cifras 0 a 9) con el generador seguro del navegador. */
export function pinNuevo() {
    const b = crypto.getRandomValues(new Uint8Array(3));
    return [...b].map((x) => String(x % 10)).join('');
}
/** PIN de cada niño desde que se generó, solo en memoria: se pierde al recargar y nunca se pinta en pantalla. */
const pines = new Map();
export const pinDe = (id) => pines.get(id);
/** Apodos de una lista pegada: uno por línea, o separados por coma o punto y coma; sin numeración ni repetidos. */
export function apodosDe(texto) {
    const vistos = new Set();
    return texto
        .split(/[\n;,]+/)
        .map((t) => t.replace(/^\s*(?:\d+\s*[.)\-:]|[-*•])\s*/, '').replace(/\s+/g, ' ').trim())
        .filter((t) => {
        const k = t.toLocaleLowerCase('es');
        if (!t || vistos.has(k))
            return false;
        vistos.add(k);
        return true;
    });
}
/**
 * Agrega niños de uno en uno. Con `avatar` vacío el personaje alterna entre los del paquete,
 * siguiendo desde cuántos niños ya tiene el grupo (esqueleto §9, pregunta 1).
 */
export async function agregarNinos(grupo, apodos, avatar, heroes, yaHay) {
    const r = { creados: [], fallas: [] };
    for (const [i, apodo] of apodos.entries()) {
        const personaje = avatar || heroes[(yaHay + i) % heroes.length]?.id;
        const pin = pinNuevo();
        try {
            const id = await rpc('crear_estudiante', { p_grupo: grupo, p_apodo: apodo, p_pin: pin, p_avatar: personaje });
            pines.set(id, pin);
            r.creados.push(apodo);
        }
        catch (e) {
            if (e instanceof ErrorCuenta && (e.falla === 'red' || e.falla === 'credenciales'))
                throw e;
            const duplicado = e instanceof ErrorCuenta && (e.codigo === '23505' || /duplicate|unique/i.test(e.message));
            r.fallas.push({ apodo, motivo: duplicado ? 'ya está en el grupo' : e instanceof ErrorCuenta && e.message !== 'otro' ? e.message : 'no se pudo agregar' });
        }
    }
    return r;
}
export async function ponerAutorizacion(id, fecha) {
    await escribir('estudiantes', 'PATCH', `id=eq.${encodeURIComponent(id)}&select=id`, { autorizacion: fecha });
}
export async function ponerPersonaje(id, avatar) {
    await escribir('estudiantes', 'PATCH', `id=eq.${encodeURIComponent(id)}&select=id`, { avatar });
}
/** Genera un PIN nuevo, lo manda a la base y lo deja en memoria para la tarjeta impresa. */
export async function cambiarPin(id) {
    const pin = pinNuevo();
    await rpc('cambiar_pin', { p_estudiante: id, p_pin: pin });
    pines.set(id, pin);
}
/** Archiva al niño (o lo devuelve al grupo): sale del grupo y su avance queda para los informes. */
export async function archivarNino(id, archivar = true) {
    await rpc('archivar_estudiante', { p_estudiante: id, p_archivar: archivar });
    if (archivar)
        pines.delete(id);
}
