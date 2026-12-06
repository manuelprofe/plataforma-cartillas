// Niños que ya entraron con su tarjeta en este aparato (celular de la familia) y los códigos de
// grupo que el aparato recuerda. Junto con progreso.ts es la capa de datos del modo estudiante:
// ningún componente toca el almacenamiento. Lo que necesita Supabase (consultar un código,
// comprobar un PIN, subir la cola) lo hace src/nube.ts, que se importa bajo demanda: nunca
// entra en la primera carga de `/`.
import { useSyncExternalStore } from 'react';
import { CARTILLA_PREDETERMINADA, esIdCartilla } from './cartillas';
import { descartarDeCola, INVITADO, leerCola, olvidarProgreso, perfilActivo, progresoDe, sumarInvitadoA, usarPerfil } from './progreso';
// Vista previa de una cartilla que aún no está publicada: `/?cartilla=matematicas-0` la abre como
// invitado en esta pestaña (sin cuenta, sin datos). Sirve para que el dueño la pruebe antes de
// publicarla; los niños con perfil siempre juegan la de su grupo.
const CARTILLA_PRUEBA = (() => {
    try {
        const pedida = new URLSearchParams(location.search).get('cartilla');
        if (esIdCartilla(pedida))
            sessionStorage.setItem('pc_cartilla_prueba', pedida);
        const v = sessionStorage.getItem('pc_cartilla_prueba');
        return esIdCartilla(v) ? v : null;
    }
    catch {
        return null;
    }
})();
/** Hay vista previa de una cartilla en esta pestaña: el invitado entra directo, sin elegir grado y materia. */
export const hayVistaPrevia = CARTILLA_PRUEBA !== null;
// Cartilla que eligió el niño sin tarjeta (grado y materia), recordada en el aparato.
const LLAVE_ELEGIDA = 'pc_invitado_cartilla_v1';
let elegidaInvitado = (() => {
    try {
        const v = localStorage.getItem(LLAVE_ELEGIDA);
        return esIdCartilla(v) ? v : null;
    }
    catch {
        return null;
    }
})();
/** El niño sin tarjeta eligió grado y materia: esa cartilla es la que juega desde ahora. */
export function elegirCartillaInvitado(id) {
    if (!esIdCartilla(id))
        return;
    elegidaInvitado = id;
    try {
        localStorage.setItem(LLAVE_ELEGIDA, id);
    }
    catch {
        // Sin almacenamiento: dura lo que dure la pestaña.
    }
}
/** Hay dirección y clave pública de Supabase en esta copia (sin ellas, solo se juega sin tarjeta). */
export const hayNube = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_CLAVE_PUBLICA);
const LLAVE = 'pc_perfiles_v1';
const LLAVE_CODIGOS = 'pc_codigos_v1';
const FALLOS_SIN_RED = 5;
const DESCANSO_SIN_RED_MS = 5 * 60000;
function leer(llave, vacio) {
    try {
        const v = JSON.parse(localStorage.getItem(llave) ?? 'null');
        return Array.isArray(v) ? v : vacio;
    }
    catch {
        return vacio;
    }
}
function escribir(llave, valor) {
    try {
        localStorage.setItem(llave, JSON.stringify(valor));
    }
    catch {
        // Sin almacenamiento: los perfiles duran lo que dure la pestaña.
    }
}
let perfiles = leer(LLAVE, []);
const oyentes = new Set();
function guardar(nuevos) {
    perfiles = nuevos;
    escribir(LLAVE, nuevos);
    oyentes.forEach((f) => f());
}
// Un perfil que ya no está en el aparato no puede seguir activo.
if (perfilActivo() !== INVITADO && !perfiles.some((p) => p.id === perfilActivo()))
    usarPerfil(INVITADO);
export function usePerfiles() {
    return useSyncExternalStore((f) => {
        oyentes.add(f);
        return () => oyentes.delete(f);
    }, () => perfiles);
}
export const perfilDe = (id) => perfiles.find((p) => p.id === id);
/** La cartilla que juega un perfil: la de su grupo; el invitado, la que eligió (o la predeterminada). */
export function cartillaDe(id) {
    const p = perfilDe(id);
    if (p?.materia && esIdCartilla(p.materia) && p.materias?.includes(p.materia))
        return p.materia;
    const c = p?.cartilla;
    return esIdCartilla(c) ? c : id === INVITADO ? (CARTILLA_PRUEBA ?? elegidaInvitado ?? CARTILLA_PREDETERMINADA) : CARTILLA_PREDETERMINADA;
}
function actualizar(id, cambio) {
    guardar(perfiles.map((p) => (p.id === id ? { ...p, ...cambio } : p)));
}
/** Materias entre las que elige este niño en la puerta. Con una sola, no hay puerta. */
export const materiasDe = (id) => (perfilDe(id)?.materias ?? []).filter(esIdCartilla);
export function elegirMateria(id, cartilla) {
    if (materiasDe(id).includes(cartilla))
        actualizar(id, { materia: cartilla });
}
/**
 * La materia elegida no abrió (sin red y sin guardar): vuelve a la del grupo. Devuelve si cambió algo,
 * para que la app no se quede en "no se pudo abrir" con una materia que nunca va a abrir sin internet.
 */
export function volverAMateriaDelGrupo(id) {
    const p = perfilDe(id);
    if (!p?.materia || p.materia === p.cartilla)
        return false;
    actualizar(id, { materia: undefined });
    return true;
}
/** Tareas pendientes de un niño (las hechas se esconden). */
export const tareasDe = (id) => (perfilDe(id)?.tareas ?? []).filter((t) => !t.hecha);
/** El niño terminó una misión: si era tarea, queda hecha en el aparato (la base lo confirma al subir). */
export function marcarTarea(id, cartilla, mision) {
    const t = perfilDe(id)?.tareas;
    if (t?.some((x) => !x.hecha && x.cartilla === cartilla && x.mision === mision))
        actualizar(id, { tareas: t.map((x) => (x.cartilla === cartilla && x.mision === mision ? { ...x, hecha: true } : x)) });
}
/** Trae las tareas del grupo de los niños del aparato. Sin red o sin la migración 016, deja lo que había. */
let tareasLeidas = 0;
export async function traerTareas(forzar = false) {
    if (!hayNube || !navigator.onLine || !perfiles.length)
        return;
    // Se preguntan como mucho cada tres minutos (al volver al mapa), salvo al entrar.
    if (!forzar && Date.now() - tareasLeidas < 3 * 60000)
        return;
    tareasLeidas = Date.now();
    const nube = await import('./nube');
    for (const p of perfiles) {
        const tareas = await nube.misTareas(p.id).catch(() => null);
        if (!tareas)
            continue;
        // Lo que el niño ya hizo sin red sigue hecho aunque la base todavía no lo sepa.
        const hechas = new Set((p.tareas ?? []).filter((t) => t.hecha).map((t) => t.id));
        actualizar(p.id, { tareas: tareas.map((t) => ({ ...t, hecha: t.hecha || hechas.has(t.id) })) });
    }
}
/** Misiones que tiene el invitado. */
export const misionesInvitado = () => Object.keys(progresoDe(INVITADO).misiones).length;
/** El invitado ya jugó algo (o eligió personaje): su cara cuenta como un perfil más. */
export const invitadoUsado = () => {
    const p = progresoDe(INVITADO);
    return Boolean(p.heroe) || Object.keys(p.misiones).length > 0;
};
export const codigosRecordados = () => leer(LLAVE_CODIGOS, []);
function recordarCodigo(c) {
    escribir(LLAVE_CODIGOS, [c, ...codigosRecordados().filter((x) => x.codigo !== c.codigo)].slice(0, 6));
}
/** Letras y números del código del grupo (sin los que se confunden), como en `nuevo_codigo()`. */
export const LETRAS_CODIGO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
/** Caras del grupo de un código. El aparato lo recuerda si existe. */
export async function buscarGrupo(codigo) {
    if (!hayNube || !navigator.onLine)
        return { tipo: 'sin-red' };
    const nube = await import('./nube');
    const r = await nube.listaGrupo(codigo);
    if (r.tipo === 'ok' && r.caras.length)
        recordarCodigo({ codigo, grupo: r.caras[0].grupo });
    return r.tipo === 'ok' && !r.caras.length ? { tipo: 'no-existe' } : r;
}
/** Adelanta la descarga del cliente de Supabase cuando ya se sabe que hará falta. */
export function prepararNube() {
    if (hayNube)
        void import('./nube').catch(() => undefined);
}
// ---------------------------------------------------------------- PIN
async function huellaDe(sal, id, pin) {
    const datos = new TextEncoder().encode(`${sal}:${id}:${pin}`);
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', datos));
    return [...h].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function salNueva() {
    const b = crypto.getRandomValues(new Uint8Array(16));
    return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}
/**
 * Comprueba el PIN (tres imágenes, "0" a "9" cada una). Con red pregunta a Supabase, que lleva
 * la cuenta de errores y esperas; si responde 'ok', el niño queda guardado en el aparato con la
 * huella para entrar sin red. Sin red, compara con la huella guardada.
 */
export async function entrarConPin(nino, pin) {
    const guardado = perfilDe(nino.id);
    if (guardado?.esperaHasta && guardado.esperaHasta > Date.now())
        return 'descanso';
    if (hayNube && navigator.onLine) {
        const nube = await import('./nube');
        const r = await nube.entrar(nino.codigo, nino.id, pin);
        if (r !== 'red') {
            if (r === 'ok') {
                const sal = salNueva();
                const huella = { sal, valor: await huellaDe(sal, nino.id, pin) };
                const datos = { ...guardado, id: nino.id, apodo: nino.apodo, avatar: nino.avatar, grupo: nino.grupo, cartilla: nino.cartilla ?? guardado?.cartilla, materias: nino.materias ?? guardado?.materias, codigo: nino.codigo, huella, fallos: 0, esperaHasta: undefined };
                guardar(guardado ? perfiles.map((p) => (p.id === nino.id ? datos : p)) : [...perfiles, datos]);
                // La cartilla del niño, no la que estaba cargada en el aparato (puede ser otra materia).
                void nube.traer(nino.id, cartillaDe(nino.id)).catch(() => undefined);
                void traerTareas(true);
            }
            return r;
        }
    }
    if (!guardado?.huella)
        return 'sin-red';
    if ((await huellaDe(guardado.huella.sal, nino.id, pin)) === guardado.huella.valor) {
        actualizar(nino.id, { fallos: 0, esperaHasta: undefined });
        return 'ok';
    }
    const fallos = (guardado.fallos ?? 0) + 1;
    if (fallos < FALLOS_SIN_RED) {
        actualizar(nino.id, { fallos });
        return 'errado';
    }
    actualizar(nino.id, { fallos: 0, esperaHasta: Date.now() + DESCANSO_SIN_RED_MS });
    return 'descanso';
}
// ---------------------------------------------------------------- Invitado y cola
/** ¿Hay que preguntarle a este niño si el camino del invitado lo recorrió él? */
export function preguntarSiEsSuyo(id) {
    const n = misionesInvitado();
    return n > 0 && n > (perfilDe(id)?.noEsMio ?? 0);
}
export function noEsMio(id) {
    actualizar(id, { noEsMio: misionesInvitado() });
}
export function sumarInvitado(id, misionesDeLaCartilla) {
    sumarInvitadoA(id, misionesDeLaCartilla);
    guardar(perfiles.map((p) => ({ ...p, noEsMio: undefined })));
    sincronizar();
}
let subiendo = null;
/**
 * Sube la cola a Supabase si hay algo, hay red y no se está jugando una misión (la carita de
 * cierre todavía puede sumarse al envío). Nunca avisa al niño: si falla, sigue en la cola.
 */
export function sincronizar() {
    if (subiendo)
        return subiendo;
    if (!hayNube || !navigator.onLine || location.pathname.startsWith('/mision/') || !leerCola().length)
        return Promise.resolve();
    subiendo = import('./nube')
        .then((n) => n.subir())
        .then(() => traerTareas(true))
        .catch(() => undefined)
        .finally(() => {
        subiendo = null;
    });
    return subiendo;
}
/**
 * "Quitar de este celular" (zona de la familia): borra al niño y su avance del aparato, no de
 * su cuenta. Si tiene juego sin subir, o el servidor no pudo soltarlo, no se quita ('pendiente')
 * para no perder nada. Con `descartar` (el adulto ya confirmó) se tira lo pendiente y se quita.
 */
export async function quitarPerfil(id, descartar = false) {
    if (descartar)
        descartarDeCola(id);
    else {
        await sincronizar();
        if (leerCola().some((e) => e.estudiante === id))
            return 'pendiente';
    }
    if (hayNube && navigator.onLine) {
        try {
            await import('./nube').then((n) => n.soltar(id));
        }
        catch {
            if (!descartar)
                return 'pendiente';
        }
    }
    guardar(perfiles.filter((p) => p.id !== id));
    olvidarProgreso(id);
    return 'ok';
}
/** Al abrir otra materia de un niño con cuenta, trae su avance de esa cartilla (sin red no pasa nada). */
const traidas = new Set();
export function traerAvanceDe(id, cartilla) {
    if (id === INVITADO || !perfilDe(id) || traidas.has(`${id}/${cartilla}`))
        return;
    traidas.add(`${id}/${cartilla}`);
    void import('./nube').then((nube) => nube.traer(id, cartilla)).catch(() => traidas.delete(`${id}/${cartilla}`));
}
