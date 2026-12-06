// Tipos y carga de los materiales del docente (esqueleto §4). Los materiales son datos del
// paquete de la cartilla (public/cartillas/<id>/materiales/*.json, generados por
// herramientas/materiales_a_json.py desde docs/pedagogia/materiales/*.md). No tocan el
// almacenamiento ni Supabase: solo leen el paquete. Los usan el docente y el telón de proyectar.
import { useSyncExternalStore } from 'react';
import { CARTILLA_PREDETERMINADA, esIdCartilla, rutaCartilla } from '../cartillas';
import ranurasJson from './ranuras.json';
// ---------------------------------------------------------------- Cartilla que se está viendo
// El docente ve los materiales de una cartilla a la vez: la de su grupo, o la que elija si tiene
// grupos de cartillas distintas. Se recuerda en el aparato para que Proyectar (otra pestaña) abra
// la misma.
const LLAVE_CARTILLA = 'pc_docente_cartilla_v1';
let actual = (() => {
    try {
        const v = localStorage.getItem(LLAVE_CARTILLA);
        return esIdCartilla(v) ? v : CARTILLA_PREDETERMINADA;
    }
    catch {
        return CARTILLA_PREDETERMINADA;
    }
})();
const oyentes = new Set();
export const cartillaMateriales = () => actual;
/** Ruta (con barra final) del paquete de la cartilla que se está viendo. */
export const base = () => rutaCartilla(actual);
export function elegirCartillaMateriales(id) {
    if (!esIdCartilla(id) || id === actual)
        return;
    actual = id;
    try {
        localStorage.setItem(LLAVE_CARTILLA, id);
    }
    catch {
        // Sin almacenamiento: dura lo que dure la pestaña.
    }
    oyentes.forEach((f) => f());
}
export function useCartillaMateriales() {
    return useSyncExternalStore((f) => {
        oyentes.add(f);
        return () => oyentes.delete(f);
    }, () => actual);
}
/** Lo que cada tema trae, en orden fijo (catálogo §3.2). `tipo` apunta a `Indice.tipos`. Los textos viven en ranuras.json (regla 1). */
export const RANURAS = ranurasJson;
// Las cachés van por cartilla: cambiar de cartilla no mezcla temas.
const cacheTemas = new Map();
const cacheIndice = new Map();
async function pedir(ruta) {
    const r = await fetch(base() + ruta);
    if (!r.ok)
        throw new Error(`HTTP ${r.status}`);
    return (await r.json());
}
export function cargarIndice() {
    const clave = actual;
    let p = cacheIndice.get(clave);
    if (!p) {
        p = pedir('materiales/indice.json').catch((e) => {
            cacheIndice.delete(clave);
            throw e;
        });
        cacheIndice.set(clave, p);
    }
    return p;
}
/** Índice de materiales de otra cartilla (sin cambiar la que se está viendo); null si no trae. */
export function indiceDe(cartilla) {
    if (cartilla === actual)
        return cargarIndice().catch(() => null);
    return fetch(`${rutaCartilla(cartilla)}materiales/indice.json`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);
}
export function cargarTema(entrada) {
    if (!entrada.archivo)
        return Promise.reject(new Error('Tema sin materiales'));
    const clave = `${actual}/${entrada.id}`;
    let p = cacheTemas.get(clave);
    if (!p) {
        p = pedir(entrada.archivo).catch((e) => {
            cacheTemas.delete(clave);
            throw e;
        });
        cacheTemas.set(clave, p);
    }
    return p;
}
/** Un material por su identificador (`escuela-ficha-1`) o, si no existe, la ranura que aún no tiene contenido. */
export async function cargarMaterial(temaId, materialId) {
    const indice = await cargarIndice();
    const entrada = indice.temas.find((t) => t.id === temaId);
    if (!entrada)
        return { indice, entrada: undefined, tema: undefined, material: undefined, ranura: undefined };
    const tema = entrada.estado === 'listo' ? await cargarTema(entrada) : undefined;
    const propio = entrada.materiales.find((m) => m.id === materialId)?.archivo;
    const material = propio ? await pedir(propio) : tema?.materiales.find((m) => m.id === materialId);
    const ranura = RANURAS.find((r) => `${temaId}-${r.ranura}` === materialId);
    return { indice, entrada, tema, material, ranura };
}
export const TIPO_NOMBRE = {
    guia: 'Guía del tema',
    planeador: 'Planeador de clase',
    laminas: 'Láminas',
    ficha: 'Ficha de trabajo',
    decir: 'Decir en parejas',
    prueba: 'Prueba del tema',
    caritas: 'Hoja de caritas',
    casa: 'Nota para la casa',
    cancion: 'Canción',
};
