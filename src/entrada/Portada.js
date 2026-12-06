import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Portada de un aparato nuevo: los mapas de los cuatro periodos pasan despacio al fondo, Goma
// saluda y hay dos puertas, "Soy estudiante" y "Soy profe o coordinador". Sin movimiento si el
// aparato pide menos movimiento (portada.css).
import { Accion } from './comun';
import './portada.css';
export function Portada({ paquete, onEstudiante, onAdulto }) {
    return (_jsxs("main", { className: "portada", children: [_jsxs("div", { className: "portada__fondo", "aria-hidden": "true", children: [_jsx("div", { className: "portada__cinta", children: [1, 2, 3, 4, 1, 2, 3, 4].map((n, i) => (_jsx("img", { src: `/portada/mapa-${n}.webp`, alt: "", width: "540", height: "675", decoding: "async", draggable: false, onLoad: (e) => e.currentTarget.classList.add('es-lista') }, i))) }), _jsx("div", { className: "portada__velo" })] }), _jsxs("div", { className: "portada__contenido", children: [_jsx("img", { className: "portada__goma", src: paquete.base + paquete.lumi, alt: "", width: "280", height: "263", draggable: false }), _jsx("h1", { className: "portada__titulo", children: paquete.titulo }), _jsx("p", { className: "portada__lema", children: "Cartillas vivas de matem\u00E1ticas, espa\u00F1ol e ingl\u00E9s, de transici\u00F3n a quinto." }), _jsxs("div", { className: "portada__puertas", children: [_jsx(Accion, { icono: "jugar", tipo: "jugar", className: "soy-estudiante", onClick: onEstudiante, children: "Soy estudiante" }), _jsx(Accion, { icono: "profe", tipo: "tarjeta", className: "soy-adulto", onClick: onAdulto, children: "Soy profe o coordinador" })] })] })] }));
}
