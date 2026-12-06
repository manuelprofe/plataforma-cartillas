import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Docente: Planear y Materiales del tema (esqueleto §2.2). Todo sale del paquete de la cartilla
// (src/materiales); no hay datos de niños, así que estas pantallas no llevan cortina.
// El plan por grupo (fechas de la clase 1 y 2 y su estado) vive en FechasPlan.tsx.
import { Boton, Encabezado, Fila, Hueco, Panel, Vacio } from './base';
import { Cargado, useCarga, useTitulo } from './comun';
import { ElegirCartilla } from './ElegirCartilla';
import { cargarIndice, cargarMaterial, cargarTema, cartillaMateriales, elegirCartillaMateriales, indiceDe, RANURAS } from '../materiales/datos';
import { useDuracion } from '../materiales/duracion';
import { navegar } from '../navegacion';
import { armarConTema, MisPlaneaciones, RUTA_ARMAR } from '../armador/Armador';
import { cargarCatalogo, cargarPensum, elegirPensum, nombreCartilla, nombreUnidad, porPeriodo, usePensumElegido } from '../pensum/datos';
import { ElegirPensum } from '../pensum/ElegirPensum';
import { UnidadVista } from '../pensum/PaginaPensum';
import { FechasDelTema, PlanDeGrupos } from './FechasPlan';
import { CuerpoMaterial, MaterialHueco, MaterialPantalla } from '../materiales/Material';
const rutaTema = (t, id = '') => `/docente/temas/${encodeURIComponent(t)}${id ? `/${encodeURIComponent(id)}` : ''}`;
const rutaPlan = (t) => `/docente/planear/${encodeURIComponent(t)}`;
/** "Clase 1: mirar y jugar" desde el título del planeador (el texto viene del .md). */
const nombreClase = (m) => m.titulo;
// ---------------------------------------------------------------- Planear (lista de temas)
export function Planear() {
    useTitulo('Planear');
    const duracion = useDuracion();
    // Solo algunas cartillas traen láminas y planeadores listos: sin ellos, Planear sigue con el pensum.
    const carga = useCarga(() => cargarIndice().catch(() => null), 'indice-planear');
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Planear", meta: "Todos los temas del a\u00F1o, de transici\u00F3n a 5.\u00B0" }), _jsx(ElegirCartilla, {}), _jsxs(Panel, { titulo: "Mi planeaci\u00F3n", children: [_jsx("p", { className: "sec", children: "Elija la duraci\u00F3n, cu\u00E1ntas actividades, el tema y las actividades; sale en el formato del colegio, para imprimir o bajar en Word." }), _jsxs("div", { className: "acciones", children: [_jsx(Boton, { variante: "primario", icono: "planear", ruta: RUTA_ARMAR, children: "Armar mi planeaci\u00F3n" }), _jsx(Boton, { icono: "calendario", ruta: "/docente/calendario", children: "Mi mes" })] })] }), _jsx(MisPlaneaciones, {}), _jsx(Cargado, { carga: carga, children: (indice) => indice && (_jsxs(_Fragment, { children: [_jsx(PlanDeGrupos, { indice: indice }), _jsx(Panel, { titulo: "Temas con l\u00E1minas de la cartilla", filas: true, children: indice.temas.map((t) => (_jsx(Fila, { ruta: t.estado === 'listo' ? rutaPlan(t.id) : rutaTema(t.id), icono: "planear", tenue: t.estado === 'pendiente', titulo: t.nombre, detalle: t.estado === 'listo' ? `${t.titulo} · 2 clases de ${duracion} minutos · ${t.materiales.length} materiales` : 'Láminas en camino' }, t.id))) })] })) }), _jsx(TemasDelAno, {})] }));
}
/** Todos los temas del pensum, por materia, grado y periodo. Cada uno abre su ficha. */
function TemasDelAno() {
    const cartilla = usePensumElegido(cartillaMateriales());
    const carga = useCarga(() => Promise.all([cargarCatalogo(), cargarPensum(cartilla)]), `temas-${cartilla}`);
    return (_jsx(Cargado, { carga: carga, children: ([catalogo, p]) => (_jsxs(_Fragment, { children: [_jsxs(Panel, { titulo: "Temas del a\u00F1o", children: [_jsx("p", { className: "sec", children: "Matem\u00E1ticas, espa\u00F1ol e ingl\u00E9s de transici\u00F3n a 5.\u00B0, con sus DBA y desempe\u00F1os, as\u00ED que toque un tema para verlo y armar su clase." }), _jsx(ElegirPensum, { catalogo: catalogo, valor: cartilla, elegir: elegirPensum })] }), porPeriodo(p).map((per) => (_jsx(Panel, { titulo: `${nombreCartilla(p)} · Periodo ${per.numero}${per.titulo ? ` · ${per.titulo}` : ''}`, filas: true, children: per.unidades.map((u) => (_jsx(Fila, { ruta: rutaTemaPensum(p.cartilla, u.id), icono: "documento", titulo: u.eje ? u.titulo : nombreUnidad(u), detalle: resumen(u.temas) }, u.id))) }, per.numero)))] })) }));
}
const rutaTemaPensum = (cartilla, unidad) => `/docente/planear/tema/${encodeURIComponent(cartilla)}/${encodeURIComponent(unidad)}`;
const resumen = (temas) => {
    const t = temas.join('; ');
    return t.length > 110 ? `${t.slice(0, 107).trimEnd()}…` : t;
};
/** Ficha de un tema del pensum: qué se ve, DBA y desempeños, y el atajo para armar su clase. */
export function TemaPensum({ cartilla, unidad }) {
    const carga = useCarga(() => Promise.all([cargarPensum(cartilla), indiceDe(cartilla)]).then(([p, i]) => Object.assign(p, { indice: i })), `pensum-mat-${cartilla}`);
    const u = carga.datos?.unidades.find((x) => x.id === unidad);
    useTitulo(u ? u.titulo : 'Tema');
    return (_jsx(Cargado, { carga: carga, children: (p) => {
            const un = p.unidades.find((x) => x.id === unidad);
            if (!un)
                return _jsx(NoHay, { volver: "/docente/planear", etiqueta: "Planear" });
            const dba = (id) => p.dba.find((d) => d.id === id)?.texto;
            const temas = (p.indice?.temas ?? []).filter((t) => t.unidad === un.id && t.estado === 'listo');
            return (_jsxs("div", { className: "pensum", children: [_jsx(Encabezado, { titulo: un.titulo, meta: `${nombreCartilla(p)} · Periodo ${un.periodo['4']}`, volver: { ruta: '/docente/planear', etiqueta: 'Planear' } }), _jsxs("div", { className: "mat-acciones", children: [_jsx(Boton, { variante: "primario", icono: "planear", onClick: () => armarConTema(p.cartilla, un.id), children: "Armar la clase de este tema" }), _jsxs(Boton, { icono: "juegos", ruta: `/docente/juegos?materia=${encodeURIComponent(p.materia)}&grado=${p.grado}`, children: ["Juegos de ", p.materia.toLowerCase(), " ", p.gradoNombre] })] }), temas.length > 0 && (_jsx(Panel, { titulo: "Materiales de clase", filas: true, children: temas.map((t) => (_jsx(Fila, { icono: "planear", titulo: t.nombre, detalle: `${t.titulo} · ${t.materiales.length} materiales: guía, 2 clases, láminas, fichas, reto y nota para la casa`, alTocar: () => {
                                elegirCartillaMateriales(p.cartilla);
                                navegar(rutaPlan(t.id));
                            } }, t.id))) })), _jsx("article", { className: "pensum__doc", children: _jsx(UnidadVista, { u: un, dba: dba }) })] }));
        } }));
}
// ---------------------------------------------------------------- Plan de un tema
export function PlanTema({ tema }) {
    const carga = useCarga(async () => {
        const indice = await cargarIndice();
        const entrada = indice.temas.find((t) => t.id === tema);
        return { indice, entrada, doc: entrada?.estado === 'listo' ? await cargarTema(entrada) : undefined };
    }, tema);
    useTitulo(`Plan de ${carga.datos?.entrada?.nombre ?? 'un tema'}`);
    return (_jsx(Cargado, { carga: carga, children: ({ indice, entrada, doc }) => {
            if (!entrada)
                return _jsx(NoHay, { volver: "/docente/planear", etiqueta: "Planear" });
            const planeadores = doc?.materiales.filter((m) => m.tipo === 'planeador') ?? [];
            return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: `Plan de ${entrada.nombre}`, meta: planeadores.length ? planeadores.map(nombreClase).join('. ') : entrada.titulo, volver: { ruta: '/docente/planear', etiqueta: 'Planear' } }), doc ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "mat-acciones", children: [_jsxs(Boton, { variante: "primario", icono: "proyectar", ruta: `/proyectar/${entrada.id}`, children: ["Proyectar ", entrada.nombre.toLowerCase()] }), _jsx(Boton, { icono: "documento", ruta: rutaTema(entrada.id), children: "Materiales del tema" })] }), _jsx(FechasDelTema, { tema: entrada.id, nombre: entrada.nombre }), planeadores.map((m) => (_jsxs("section", { className: "plan-clase", children: [_jsx("h2", { className: "h3", children: m.titulo }), _jsx(CuerpoMaterial, { material: m, nombreTema: entrada.nombre, otros: entrada.materiales, temaId: entrada.id, rutaMaterial: (id) => rutaTema(entrada.id, id) }), _jsx("div", { className: "mat-acciones", children: _jsx(Boton, { icono: "imprimir", ruta: rutaTema(entrada.id, m.id), children: "Abrir para imprimir" }) })] }, m.id)))] })) : (_jsx(Hueco, { titulo: `Aquí irá el plan de ${entrada.nombre.toLowerCase()}`, texto: "Llega con la pr\u00F3xima versi\u00F3n de la cartilla y traer\u00E1:", trae: indice.tipos.planeador?.trae }))] }));
        } }));
}
// ---------------------------------------------------------------- Materiales de un tema
export function TemaMateriales({ tema }) {
    const carga = useCarga(cargarIndice, 'indice');
    const entrada = carga.datos?.temas.find((t) => t.id === tema);
    useTitulo(entrada ? `Materiales de ${entrada.nombre}` : 'Materiales del tema');
    return (_jsx(Cargado, { carga: carga, children: (indice) => {
            const e = indice.temas.find((t) => t.id === tema);
            if (!e)
                return _jsx(NoHay, { volver: "/docente/planear", etiqueta: "Planear" });
            return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: e.nombre, meta: `${e.titulo} · ${e.territorio}`, volver: { ruta: '/docente/planear', etiqueta: 'Planear' } }), e.estado === 'listo' ? (_jsxs("div", { className: "mat-acciones", children: [_jsxs(Boton, { variante: "primario", icono: "proyectar", ruta: `/proyectar/${e.id}`, children: ["Proyectar ", e.nombre.toLowerCase()] }), _jsx(Boton, { icono: "planear", ruta: rutaPlan(e.id), children: "Ver el plan" })] })) : (_jsx(Vacio, { texto: `Los materiales de ${e.nombre.toLowerCase()} llegan con la próxima versión de la cartilla.` })), _jsx(Panel, { filas: true, children: RANURAS.filter((r) => !e.ranuras || e.ranuras.includes(r.ranura)).map((r) => fila(e, r, indice)) })] }));
        } }));
}
function fila(e, r, _indice) {
    const id = `${e.id}-${r.ranura}`;
    const listo = e.materiales.find((m) => m.id === id);
    return listo ? (_jsx(Fila, { ruta: rutaTema(e.id, id), icono: "documento", titulo: listo.titulo, detalle: listo.subtitulo }, id)) : (_jsx(Fila, { ruta: rutaTema(e.id, id), icono: "documento", tenue: true, titulo: r.nombre, detalle: "Aqu\u00ED ir\u00E1" }, id));
}
// ---------------------------------------------------------------- Un material
export function MaterialPagina({ tema, id }) {
    const carga = useCarga(() => cargarMaterial(tema, id), `${tema}/${id}`);
    useTitulo(carga.datos?.material?.titulo ?? carga.datos?.ranura?.nombre ?? 'Material');
    return (_jsx(Cargado, { carga: carga, children: ({ indice, entrada, tema: doc, material, ranura }) => {
            if (!entrada)
                return _jsx(NoHay, { volver: "/docente/planear", etiqueta: "Planear" });
            const volver = { ruta: rutaTema(entrada.id), etiqueta: entrada.nombre };
            if (material)
                return _jsx(MaterialPantalla, { material: material, nombreTema: entrada.nombre, volver: volver, rutaProyectar: `/proyectar/${entrada.id}/${material.id}`, rutaMaterial: (m) => rutaTema(entrada.id, m) });
            if (!ranura)
                return _jsx(NoHay, { volver: volver.ruta, etiqueta: volver.etiqueta });
            const mientras = (doc?.materiales ?? []).map((m) => ({ ruta: rutaTema(entrada.id, m.id), titulo: m.titulo }));
            return _jsx(MaterialHueco, { nombre: ranura.nombre, aqui: ranura.aqui, tipo: indice.tipos[ranura.tipo], tema: `${entrada.nombre} · ${entrada.titulo}`, volver: volver, mientras: mientras });
        } }));
}
function NoHay({ volver, etiqueta }) {
    return (_jsx(Panel, { children: _jsx(Vacio, { titulo: "No encontramos ese material", texto: "Puede que el enlace sea viejo.", children: _jsxs(Boton, { ruta: volver, children: ["Volver a ", etiqueta] }) }) }));
}
