// Pensum de cada cartilla (public/cartillas/<id>/pensum.json) y el catálogo de todas
// (public/cartillas/catalogo.json). Los genera herramientas/pensum_a_json.py desde las mallas de
// docs/pedagogia/pensum/*.md; aquí solo se leen. Los usan el armador y la Biblioteca del docente.
import { useSyncExternalStore } from 'react';
import { esIdCartilla, rutaCartilla } from '../cartillas';
const cache = new Map();
function pedir(url) {
    let p = cache.get(url);
    if (!p) {
        p = fetch(url).then((r) => {
            if (!r.ok)
                throw new Error(`HTTP ${r.status}`);
            return r.json();
        });
        p.catch(() => cache.delete(url));
        cache.set(url, p);
    }
    return p;
}
export const cargarCatalogo = () => pedir(`${import.meta.env.BASE_URL}cartillas/catalogo.json`).then((c) => c.cartillas);
export const cargarPensum = (id) => pedir(`${rutaCartilla(id)}pensum.json`);
export const MATERIAS = ['Matemáticas', 'Español', 'Inglés'];
/** "Matemáticas · Transición", "Español · 3.°". */
export const nombreCartilla = (p) => `${p.materia} · ${p.gradoNombre}`;
/** "U3 · Los números del 1 al 10"; en inglés, "Periodo 1 · Cuido mi cuerpo". */
export const nombreUnidad = (u) => (u.eje ? `Periodo ${u.numero} · ${u.titulo}` : `U${u.numero} · ${u.titulo}`);
/** Las unidades agrupadas por periodo (con 4 periodos). */
export function porPeriodo(p) {
    const grupos = new Map();
    for (const u of p.unidades)
        grupos.set(u.periodo['4'], [...(grupos.get(u.periodo['4']) ?? []), u]);
    return [...grupos.entries()].sort(([a], [b]) => a - b).map(([numero, unidades]) => ({ numero, titulo: p.periodos?.[numero] ?? unidades[0]?.eje, unidades }));
}
/** Las filas de referentes del planeador para una unidad: DBA con su texto, estándares y desempeños. */
export function referentesDe(p, u) {
    const dba = u.dba.map((id) => {
        const d = p.dba.find((x) => x.id === id);
        return d ? `DBA ${d.id}. ${d.texto}` : `DBA ${id}`;
    });
    const ebc = u.factores?.length
        ? u.factores.map((f) => `${f.nombre}: ${f.texto}`)
        : u.pensamientos?.length
            ? [`Pensamiento ${u.pensamientos.map((x) => x.toLowerCase()).join(', ')}. ${p.ebc}`]
            : p.ebc
                ? [p.ebc]
                : undefined;
    return {
        area: p.materia,
        grado: p.gradoNombre,
        dba,
        ebc,
        desempenos: u.desempenos,
        fuente: `${p.fuente}. DBA del MEN (2016).`,
    };
}
// ---------------------------------------------------------------- Materia y grado elegidos
// El docente puede consultar y planear cualquier materia y grado, no solo la de sus grupos. Se
// recuerda en el aparato para que el armador y la Biblioteca abran en la misma.
const LLAVE = 'pc_docente_pensum_v1';
let elegida = (() => {
    try {
        const v = localStorage.getItem(LLAVE);
        return esIdCartilla(v) ? v : null;
    }
    catch {
        return null;
    }
})();
const oyentes = new Set();
export function elegirPensum(id) {
    if (!esIdCartilla(id) || id === elegida)
        return;
    elegida = id;
    try {
        localStorage.setItem(LLAVE, id);
    }
    catch {
        // Sin almacenamiento: dura lo que dure la pestaña.
    }
    oyentes.forEach((f) => f());
}
/** La cartilla elegida para el pensum; si nunca eligió, la que trae (la de sus grupos). */
export function usePensumElegido(porDefecto) {
    const v = useSyncExternalStore((f) => {
        oyentes.add(f);
        return () => oyentes.delete(f);
    }, () => elegida);
    return v ?? porDefecto;
}
