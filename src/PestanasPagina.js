import { jsx as _jsx } from "react/jsx-runtime";
// Pestañas del cuaderno en el mapa de inglés: una por página abierta (cada periodo es una página).
// El niño vuelve a una página anterior tocando su pestaña; la que se ve sobresale.
import './pestanas.css';
export function PestanasPagina({ total, actual, onElegir }) {
    return (_jsx("nav", { className: "pestanas", "aria-label": "P\u00E1ginas del cuaderno", children: Array.from({ length: total }, (_, k) => (_jsx("button", { type: "button", className: `pestanas__una pestanas__una--${k + 1}${k === actual ? ' es-actual' : ''}`, "aria-label": `Página ${k + 1}`, "aria-current": k === actual ? 'page' : undefined, onClick: () => k !== actual && onElegir(k), children: k + 1 }, k))) }));
}
