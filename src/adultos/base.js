import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import '@fontsource-variable/atkinson-hyperlegible-next';
import './base.css';
import { navegar } from '../navegacion';
import { Icono } from './Icono';
import { dibujo, NOMBRE } from '../marca';
/** Enlace real (se puede abrir en otra pestaña) que navega sin recargar dentro del mismo modo. */
export function Enlace({ ruta, className, children, actual }) {
    const alTocar = (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
            return;
        e.preventDefault();
        navegar(ruta);
    };
    return (_jsx("a", { href: ruta, className: className, onClick: alTocar, "aria-current": actual ? 'page' : undefined, children: children }));
}
/** Barra superior de 56 px: nombre de la plataforma y, a la derecha, el estado de guardado y acciones. */
export function Barra({ inicio, estado, fin }) {
    return (_jsxs("header", { className: "barra", children: [_jsxs(Enlace, { ruta: inicio, className: "barra__marca", children: [_jsx("img", { src: dibujo('goma-saludar'), alt: "", width: "26", height: "33" }), NOMBRE] }), estado && (_jsx("p", { className: "barra__estado", role: "status", children: estado })), fin && _jsx("div", { className: "barra__fin", children: fin })] }));
}
/** Secciones del modo: pestañas abajo en celular, barra lateral de 256 px en computador. */
export function Pestanas({ secciones, activa, nombre }) {
    return (_jsx("nav", { className: "pestanas", "aria-label": nombre, children: secciones.map((s) => (_jsxs(Enlace, { ruta: s.ruta, className: `pestanas__item${s.solo ? ` pestanas__item--${s.solo}` : ''}`, actual: s.ruta === activa || Boolean(s.activaEn?.includes(activa)), children: [_jsx(Icono, { nombre: s.icono }), s.etiqueta] }, s.ruta))) }));
}
/** Cascarón de una pantalla de adultos: barra, pestañas, un aviso opcional y el contenido. */
export function Cascaron(props) {
    return (_jsxs("div", { className: "cascaron", children: [_jsx(Barra, { inicio: props.inicio, estado: props.estado, fin: props.fin }), _jsx(Pestanas, { secciones: props.secciones, activa: props.activa, nombre: props.nombre }), _jsxs("main", { className: "contenido", children: [props.aviso, props.children] })] }));
}
/** Título de la página, con una línea de apoyo y, si hace falta, el enlace para volver. */
export function Encabezado({ titulo, meta, volver }) {
    return (_jsxs("div", { className: "encabezado", children: [volver && (_jsxs(Enlace, { ruta: volver.ruta, className: "boton boton--texto encabezado__volver", children: [_jsx(Icono, { nombre: "volver" }), volver.etiqueta] })), _jsxs("div", { className: "encabezado__margen", children: [_jsx("h1", { children: titulo }), meta && _jsx("p", { className: "meta", children: meta })] })] }));
}
export function Panel({ titulo, fin, filas, children }) {
    return (_jsxs("section", { className: "panel", children: [titulo && (_jsxs("div", { className: "panel__cabeza", children: [_jsx("h2", { className: "h3", children: titulo }), fin && _jsx("div", { className: "fila__fin", children: fin })] })), _jsx("div", { className: filas ? 'panel__cuerpo panel__cuerpo--filas' : 'panel__cuerpo', children: children })] }));
}
/** Fila de 56 px. Con `ruta` es un enlace con flecha; con `alTocar`, un botón; sin ninguno, solo muestra. */
/** `personaje` pone un dibujo pequeño en lugar del ícono (la materia de una cartilla). */
export function Fila({ ruta, alTocar, icono, personaje, titulo, detalle, fin, tenue }) {
    const dentro = (_jsxs(_Fragment, { children: [personaje ? _jsx("img", { className: "fila__personaje", src: dibujo(personaje), alt: "", width: "32", height: "32" }) : icono && _jsx(Icono, { nombre: icono }), _jsxs("span", { className: "fila__texto", children: [_jsx("span", { children: titulo }), detalle && _jsx("span", { className: "meta", children: detalle })] }), (fin || ruta) && (_jsxs("span", { className: "fila__fin", children: [fin, ruta && _jsx(Icono, { nombre: "siguiente" })] }))] }));
    if (alTocar)
        return (_jsx("button", { type: "button", className: tenue ? 'fila fila--tenue' : 'fila', onClick: alTocar, children: dentro }));
    return ruta ? (_jsx(Enlace, { ruta: ruta, className: tenue ? 'fila fila--tenue' : 'fila', children: dentro })) : (_jsx("div", { className: tenue ? 'fila fila--tenue' : 'fila', children: dentro }));
}
/** Botón de 48 px o más. Con `ruta` es un enlace con forma de botón. */
export function Boton(props) {
    const clase = ['boton', `boton--${props.variante ?? 'secundario'}`, props.ancho ? 'boton--ancho' : ''].filter(Boolean).join(' ');
    const dentro = (_jsxs(_Fragment, { children: [props.icono && _jsx(Icono, { nombre: props.icono }), props.children] }));
    if (props.ruta)
        return (_jsx(Enlace, { ruta: props.ruta, className: clase, children: dentro }));
    return (_jsx("button", { type: props.tipo ?? 'button', className: clase, onClick: props.onClick, disabled: props.disabled, children: dentro }));
}
/**
 * Hueco: el lugar fijo donde luego cae una guía, un planeador o una ficha. Recuadro punteado
 * con "Aquí irá …", qué traerá y, si se da, una acción. No se imprime.
 */
export function Hueco({ titulo, texto, trae, children }) {
    return (_jsxs("div", { className: "hueco", "data-hueco": "", children: [_jsx("p", { className: "hueco__titulo", children: titulo }), texto && _jsx("p", { children: texto }), trae && trae.length > 0 && (_jsx("ul", { children: trae.map((t) => (_jsx("li", { children: t }, t))) })), children] }));
}
/** Texto de un estado vacío con su acción (esqueleto §2.2). */
/** Vacío con acción. Goma señala qué hacer; `personaje={null}` lo quita (pantallas muy chicas). */
export function Vacio({ titulo, texto, children, personaje = 'goma-senalar' }) {
    return (_jsxs("div", { className: personaje ? 'vacio vacio--con-dibujo' : 'vacio', children: [personaje && _jsx("img", { className: "vacio__dibujo", src: dibujo(personaje), alt: "", width: "72", height: "82", loading: "lazy" }), _jsxs("div", { className: "vacio__texto", children: [titulo && _jsx("h2", { className: "h3", children: titulo }), _jsx("p", { className: "sec", children: texto }), children] })] }));
}
const NOMBRE_FAROL = { apagado: 'por hacer', medio: 'en curso', encendido: 'hecho' };
/** La firma visual: el estado de un tema o una clase. Solo para eso. */
export function Farol({ estado, de }) {
    return _jsx("span", { className: `farol farol--${estado}`, role: "img", "aria-label": `${de}: ${NOMBRE_FAROL[estado]}` });
}
/**
 * Cortina de privacidad: tapa una pantalla con apodos si la del aparato puede estar en el telón.
 * El contenido de detrás no se pinta mientras la cortina está (lo decide quien la usa).
 */
export function Cortina({ motivo, onMostrar, onInicio, onTermine }) {
    return (_jsx("div", { className: "cortina-a", role: "dialog", "aria-modal": "true", "aria-labelledby": "cortina-titulo", children: _jsxs("div", { className: "cortina-a__caja", children: [_jsx(Icono, { nombre: "ojoTachado" }), _jsx("h2", { id: "cortina-titulo", children: "\u00BFSu pantalla se ve en el tel\u00F3n?" }), _jsxs("p", { className: "sec", children: ["Esta secci\u00F3n muestra los apodos de los ni\u00F1os. ", motivo] }), _jsx(Boton, { variante: "primario", ancho: true, onClick: onMostrar, children: "Mostrar la lista aqu\u00ED" }), _jsx(Boton, { ancho: true, onClick: onInicio, children: "Volver al inicio" }), _jsx(Boton, { variante: "texto", ancho: true, onClick: onTermine, children: "Ya termin\u00E9 la clase" })] }) }));
}
