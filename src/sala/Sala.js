import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Sala de juegos del docente (/docente/juegos): todos los juegos de todas las cartillas en un
// solo lugar, por materia, grado y tipo de juego, más los que arma el propio docente. Cada juego
// se abre en /jugar/… (paquete del niño, sin tocar el progreso de nadie) para probarlo o proyectarlo.
import { useMemo, useState, useSyncExternalStore } from 'react';
import { Boton, Encabezado, Panel, Vacio } from '../adultos/base';
import { Cargado, Confirmar, useCarga, useTitulo } from '../adultos/comun';
import { Icono } from '../adultos/Icono';
import { rutaCartilla } from '../cartillas';
import { navegar } from '../navegacion';
import { MATERIAS } from '../pensum/datos';
import { alCambiarJuegosPropios, borrarJuegoPropio, leerJuegosPropios, ponerJuegosPropios } from './propios';
import { esMia, quitarCreacion } from '../adultos/nubeCreaciones';
import { cargarGrupos } from '../adultos/docente';
import { textoAccion } from '../adultos/comun';
import './sala.css';
import '../armador/armador.css';
export const RUTA_SALA = '/docente/juegos';
export const RUTA_ARMAR_JUEGO = '/docente/juegos/armar';
/** Cómo se llama cada plantilla para el docente y qué hace el niño. */
export const TIPOS = {
    'escucha-toca': { nombre: 'Escucha y toca', hace: 'Oye una palabra y toca su imagen.' },
    'escucha-atrapa': { nombre: 'Atrapa lo que oyes', hace: 'Las imágenes cruzan la pantalla; atrapa la que se nombra.' },
    memoria: { nombre: 'Memoria', hace: 'Encuentra las parejas de imagen y palabra.' },
    'di-brilla': { nombre: 'Di y brilla', hace: 'Dice la palabra en voz alta; se premia el intento.' },
    'contar-toca': { nombre: 'Contar y tocar', hace: 'Toca la cantidad que se pide, contando en voz alta.' },
    ordenar: { nombre: 'Ordenar', hace: 'Pone en orden números, secuencias o lo que pasó en un cuento.' },
    operacion: { nombre: 'Sumas y restas', hace: 'Ve la cuenta con objetos y elige el resultado.' },
    silabas: { nombre: 'Arma la palabra', hace: 'Toca las sílabas en orden para armar la palabra.' },
    plataformas: { nombre: 'Plataformas', hace: 'Salta, mueve cajas y abre puertas razonando.' },
    cuento: { nombre: 'Cuento vivo', hace: 'Escucha o lee un cuento y muestra que lo entendió.' },
};
export const nombreTipo = (p) => TIPOS[p]?.nombre ?? p;
let indice = null;
export function cargarSala() {
    indice ?? (indice = fetch(`${import.meta.env.BASE_URL}cartillas/juegos.json`)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
        .then((d) => d.cartillas)
        .catch((e) => {
        indice = null;
        throw e;
    }));
    return indice;
}
export const rutaJugar = (cartilla, juego) => `/jugar/${encodeURIComponent(cartilla)}/${encodeURIComponent(juego)}`;
/** Los juegos armados como creaciones del docente: se guardan aquí y suben a su cuenta. */
export const fuenteJuegos = { tipo: 'juego', leer: leerJuegosPropios, poner: ponerJuegosPropios };
export function useJuegosPropios() {
    const crudo = useSyncExternalStore(alCambiarJuegosPropios, () => JSON.stringify(leerJuegosPropios()));
    // En un aparato compartido, cada docente ve solo los suyos.
    return useMemo(() => JSON.parse(crudo).filter((j) => esMia(j)), [crudo]);
}
const FILTRO = 'cuaderno.sala-filtro';
function filtroInicial() {
    const q = new URLSearchParams(location.search);
    if (q.get('materia') || q.get('grado'))
        return { materia: q.get('materia') ?? '', grado: q.get('grado') ?? '', tipo: '' };
    try {
        const f = JSON.parse(localStorage.getItem(FILTRO) ?? 'null');
        if (f && typeof f.materia === 'string')
            return { materia: f.materia, grado: String(f.grado ?? ''), tipo: String(f.tipo ?? '') };
    }
    catch {
        // Sin almacenamiento: se empieza con todo.
    }
    return { materia: '', grado: '', tipo: '' };
}
function Chips({ etiqueta, opciones, valor, elegir }) {
    return (_jsx("div", { className: "sala-chips", role: "group", "aria-label": etiqueta, children: opciones.map((o) => (_jsx("button", { type: "button", className: "sala-chip", "aria-pressed": valor === o.valor, onClick: () => elegir(o.valor), children: o.etiqueta }, o.valor || 'todo'))) }));
}
export function Sala() {
    useTitulo('Sala de juegos');
    const carga = useCarga(cargarSala, 'sala');
    const propios = useJuegosPropios();
    const [filtro, setFiltro] = useState(filtroInicial);
    const cambiar = (f) => {
        const nuevo = { ...filtro, ...f };
        if (f.materia !== undefined && f.materia !== filtro.materia)
            nuevo.grado = '';
        setFiltro(nuevo);
        try {
            localStorage.setItem(FILTRO, JSON.stringify(nuevo));
        }
        catch {
            // Sin almacenamiento: el filtro dura lo que dure la pantalla.
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Sala de juegos", meta: "Todos los juegos de las cartillas, para probarlos o proyectarlos en clase" }), _jsx(JuegoListo, { propios: propios }), _jsx(Panel, { titulo: "Mis juegos", fin: _jsx(Boton, { variante: "texto", icono: "crear", ruta: RUTA_ARMAR_JUEGO, children: "Armar un juego" }), children: propios.length ? (_jsx(MisJuegos, { propios: propios, carga: carga.datos })) : (_jsx(Vacio, { titulo: "Arme su propio juego", texto: "Elija un tipo de juego y las palabras e im\u00E1genes del tema; queda listo para proyectar en clase.", personaje: "goma-senalar", children: _jsx(Boton, { variante: "primario", icono: "crear", ruta: RUTA_ARMAR_JUEGO, children: "Armar un juego" }) })) }), _jsx(Cargado, { carga: carga, children: (cartillas) => {
                    const materias = MATERIAS.filter((m) => cartillas.some((c) => c.materia === m));
                    const deMateria = cartillas.filter((c) => !filtro.materia || c.materia === filtro.materia);
                    const grados = [...new Map(deMateria.map((c) => [String(c.grado), c.gradoNombre])).entries()].sort((a, b) => Number(a[0]) - Number(b[0]));
                    const visibles = deMateria.filter((c) => !filtro.grado || String(c.grado) === filtro.grado);
                    const tipos = [...new Set(visibles.flatMap((c) => c.juegos.map((j) => j.plantilla)))];
                    const total = visibles.reduce((n, c) => n + c.juegos.filter((j) => !filtro.tipo || j.plantilla === filtro.tipo).length, 0);
                    return (_jsxs(_Fragment, { children: [_jsxs("section", { className: "sala-filtros", "aria-label": "Filtrar juegos", children: [_jsx(Chips, { etiqueta: "Materia", valor: filtro.materia, elegir: (materia) => cambiar({ materia }), opciones: [{ valor: '', etiqueta: 'Todas' }, ...materias.map((m) => ({ valor: m, etiqueta: m }))] }), _jsx(Chips, { etiqueta: "Grado", valor: filtro.grado, elegir: (grado) => cambiar({ grado }), opciones: [{ valor: '', etiqueta: 'Todos los grados' }, ...grados.map(([v, e]) => ({ valor: v, etiqueta: e }))] }), _jsx(Chips, { etiqueta: "Tipo de juego", valor: tipos.includes(filtro.tipo) ? filtro.tipo : '', elegir: (tipo) => cambiar({ tipo }), opciones: [{ valor: '', etiqueta: 'Todos los tipos' }, ...tipos.map((t) => ({ valor: t, etiqueta: nombreTipo(t) }))] }), _jsxs("p", { className: "meta", role: "status", children: [total, " ", total === 1 ? 'juego' : 'juegos'] })] }), visibles.map((c) => {
                                const juegos = c.juegos.filter((j) => !filtro.tipo || !tipos.includes(filtro.tipo) || j.plantilla === filtro.tipo);
                                if (!juegos.length)
                                    return null;
                                return (_jsxs("section", { className: "sala-cartilla", children: [_jsxs("h2", { className: "sala-cartilla__titulo", children: [c.materia, " \u00B7 ", c.gradoNombre, _jsxs("span", { className: "meta", children: [" \u00B7 con ", c.guia] })] }), _jsx("ul", { className: "sala-rejilla", children: juegos.map((j) => (_jsxs("li", { className: "sala-mio", children: [_jsx(TarjetaJuego, { cartilla: c.id, id: j.id, titulo: j.titulo, icono: j.icono, tipo: j.plantilla, detalle: j.tema ?? j.lugar, repaso: j.repaso }), _jsx(DejarDeTarea, { cartilla: c, juego: j.id })] }, j.id))) })] }, c.id));
                            }), cartillas.length > 0 && (_jsx("p", { className: "meta sala-pie", children: "Las dem\u00E1s materias y grados suman sus juegos a medida que se terminan sus cartillas; aparecen aqu\u00ED solos." }))] }));
                } })] }));
}
function TarjetaJuego({ cartilla, id, titulo, icono, tipo, detalle, repaso }) {
    const ruta = rutaJugar(cartilla, id);
    return (_jsxs("a", { className: "sala-juego", href: ruta, onClick: (e) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey)
                return;
            e.preventDefault();
            navegar(ruta);
        }, children: [_jsx("span", { className: "sala-juego__dibujo", "aria-hidden": "true", children: icono && _jsx("img", { src: rutaCartilla(cartilla) + icono, alt: "", width: "56", height: "56", loading: "lazy", decoding: "async" }) }), _jsxs("span", { className: "sala-juego__texto", children: [_jsx("span", { className: "sala-juego__titulo", children: titulo }), _jsxs("span", { className: "sala-juego__tipo", children: [nombreTipo(tipo), repaso ? ' · repaso' : ''] }), detalle && _jsx("span", { className: "meta sala-juego__detalle", children: detalle })] }), _jsxs("span", { className: "sala-juego__jugar", children: [_jsx(Icono, { nombre: "proyectar" }), "Jugar"] })] }));
}
function MisJuegos({ propios, carga }) {
    return (_jsx("ul", { className: "sala-mios", children: propios.map((j) => {
            const c = carga?.find((x) => x.id === j.cartilla);
            return (_jsxs("li", { className: "sala-mio", children: [_jsx(TarjetaJuego, { cartilla: j.cartilla, id: j.id, titulo: j.titulo, icono: j.icono, tipo: j.plantilla, detalle: `${c ? `${c.materia} · ${c.gradoNombre} · ` : ''}${j.palabras.length} palabras` }), _jsxs("div", { className: "sala-mio__acciones", children: [_jsx(Boton, { variante: "texto", icono: "planear", ruta: `${RUTA_ARMAR_JUEGO}/${j.id}`, children: "Cambiar" }), _jsx(Confirmar, { etiqueta: "Borrar", pregunta: `¿Borrar «${j.titulo}»? Se quita de su cuenta y de este aparato.`, si: "S\u00ED, borrar", alConfirmar: () => {
                                    borrarJuegoPropio(j.id);
                                    void quitarCreacion('juego', j);
                                } })] })] }, j.id));
        }) }));
}
/** Al volver del armador: el juego recién guardado, con el botón para jugarlo ya. */
function JuegoListo({ propios }) {
    const id = new URLSearchParams(location.search).get('listo');
    const j = id ? propios.find((x) => x.id === id) : undefined;
    if (!j)
        return null;
    return (_jsxs("div", { className: "sala-listo", role: "status", children: [_jsxs("p", { children: [_jsxs("strong", { children: ["\u00AB", j.titulo, "\u00BB qued\u00F3 en Mis juegos."] }), " \u00C1bralo para probarlo o proyectarlo."] }), _jsx(Boton, { variante: "primario", icono: "proyectar", ruta: rutaJugar(j.cartilla, j.id), children: "Jugar ahora" })] }));
}
/** Grado de un grupo como número de cartilla (Preescolar = 0). */
const gradoNumero = (g) => (g.grado === 'Preescolar' ? 0 : parseInt(g.grado, 10));
/**
 * "Dejar de tarea": lleva al grupo con el juego ya elegido. Con un solo grupo del grado va
 * directo; con varios, pregunta cuál.
 */
function DejarDeTarea({ cartilla, juego }) {
    const [grupos, setGrupos] = useState(null);
    const [error, setError] = useState('');
    const ir = (g) => navegar(`/docente/grupos/${encodeURIComponent(g.id)}?tarea=${encodeURIComponent(`${cartilla.id}/${juego}`)}`);
    const abrir = () => {
        setError('');
        cargarGrupos().then((todos) => {
            const delGrado = todos.filter((g) => gradoNumero(g) === cartilla.grado);
            if (delGrado.length === 1)
                return ir(delGrado[0]);
            if (!delGrado.length)
                return setError(todos.length ? `Ninguno de sus grupos es de ${cartilla.gradoNombre}.` : 'Primero cree un grupo en Mis grupos.');
            setGrupos(delGrado);
        }, (e) => setError(textoAccion(e)));
    };
    return (_jsxs("div", { className: "sala-mio__acciones", children: [grupos ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "meta sala-tarea__pregunta", children: "\u00BFPara qu\u00E9 grupo?" }), grupos.map((g) => (_jsx(Boton, { variante: "secundario", onClick: () => ir(g), children: g.nombre }, g.id)))] })) : (_jsx(Boton, { variante: "texto", icono: "lista", onClick: abrir, children: "Dejar de tarea" })), error && _jsx("p", { className: "meta", role: "status", children: error })] }));
}
