import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './tablero.css';
/** Cifra grande con su explicación debajo: para lo que es una sola respuesta. */
export function Cifra({ valor, de, etiqueta, nota }) {
    return (_jsxs("div", { className: "t-cifra", children: [_jsxs("p", { className: "t-cifra__valor", children: [valor, de && _jsxs("span", { className: "t-cifra__de", children: [" ", de] })] }), _jsx("p", { className: "t-cifra__etiqueta", children: etiqueta }), nota && _jsx("p", { className: "meta", children: nota })] }));
}
export function Cifras({ children }) {
    return _jsx("div", { className: "t-cifras", children: children });
}
/** Barras horizontales sobre una escala común (`maximo`, por defecto el mayor valor). */
export function Barras({ datos, maximo, leyenda, unidad = '' }) {
    const tope = Math.max(maximo ?? 0, ...datos.map((d) => d.valor + (d.resto ?? 0)), 1);
    return (_jsxs("figure", { className: "t-barras", children: [leyenda && (_jsxs("figcaption", { className: "t-leyenda", children: [_jsxs("span", { children: [_jsx("i", { className: "t-muestra" }), " ", leyenda[0]] }), _jsxs("span", { children: [_jsx("i", { className: "t-muestra t-muestra--resto" }), " ", leyenda[1]] })] })), _jsx("ul", { children: datos.map((d, i) => (_jsxs("li", { className: "t-barra", title: `${d.nombre}: ${d.texto ?? d.valor}${unidad}`, children: [_jsx("span", { className: "t-barra__etiqueta", children: d.etiqueta }), _jsxs("span", { className: "t-barra__pista", "aria-hidden": "true", children: [_jsx("span", { className: "t-barra__valor", style: { width: `${(d.valor / tope) * 100}%` } }), d.resto ? _jsx("span", { className: "t-barra__resto", style: { width: `${(d.resto / tope) * 100}%` } }) : null] }), _jsxs("span", { className: "t-barra__texto", children: [d.texto ?? d.valor, unidad] })] }, i))) })] }));
}
/** Columnas en el tiempo (semanas). Se escribe el valor de la última y del pico. */
export function Columnas({ datos, nombre }) {
    const tope = Math.max(...datos.map((d) => d.valor), 1);
    const pico = datos.reduce((m, d, i) => (d.valor > datos[m].valor ? i : m), 0);
    return (_jsx("figure", { className: "t-columnas", "aria-label": nombre, children: _jsx("ol", { children: datos.map((d, i) => (_jsxs("li", { title: `${d.nombre}: ${d.texto ?? d.valor}`, children: [_jsx("span", { className: "t-columna__valor", children: i === datos.length - 1 || (i === pico && d.valor > 0) ? (d.texto ?? d.valor) : '' }), _jsx("span", { className: "t-columna__pista", children: _jsx("span", { className: `t-columna${i === datos.length - 1 ? ' t-columna--actual' : ''}`, style: { height: `${Math.max((d.valor / tope) * 100, d.valor > 0 ? 4 : 0)}%` } }) }), _jsx("span", { className: "t-columna__etiqueta", children: d.etiqueta })] }, i))) }) }));
}
/** Lista corta con un ícono de estado y su texto: alertas y "a quién apoyar". */
export function Alertas({ items, vacio }) {
    if (!items.length)
        return _jsxs("p", { className: "t-alerta t-alerta--ok", children: ["\u2713 ", vacio] });
    return (_jsx("ul", { className: "t-alertas", children: items.map((a, i) => (_jsxs("li", { className: `t-alerta t-alerta--${a.tono ?? 'aviso'}`, children: [_jsx("span", { className: "t-alerta__titulo", children: a.titulo }), a.detalle && _jsx("span", { className: "meta", children: a.detalle })] }, i))) }));
}
