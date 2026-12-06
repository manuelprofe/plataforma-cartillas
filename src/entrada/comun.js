import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { activarAudio } from '../audio';
const TRAZOS = {
    jugar: _jsx("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }),
    tarjeta: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M13 19a4 4 0 00-8 0" }), _jsx("path", { d: "M16 10h2" }), _jsx("path", { d: "M16 14h2" }), _jsx("circle", { cx: "9", cy: "12", r: "3" }), _jsx("rect", { x: "2", y: "5", width: "20", height: "14", rx: "2" })] })),
    mas: _jsx("path", { d: "M5 12h14M12 5v14" }),
    atras: _jsx("path", { d: "m15 18-6-6 6-6" }),
    borrar: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), _jsx("path", { d: "M3 3v5h5" })] })),
    voz: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }), _jsx("path", { d: "M16 9a5 5 0 0 1 0 6" }), _jsx("path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" })] })),
    profe: (_jsxs(_Fragment, { children: [_jsx("rect", { x: "3", y: "3", width: "18", height: "12", rx: "2" }), _jsx("path", { d: "M7 8h6M7 11h4M8 21l2-6M16 21l-2-6" })] })),
    si: _jsx("path", { d: "M20 6 9 17l-5-5" }),
    no: _jsx("path", { d: "M18 6 6 18M6 6l12 12" }),
};
export function Icono({ nombre, tam = 28 }) {
    return (_jsx("svg", { className: "icono", viewBox: "0 0 24 24", width: tam, height: tam, fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: TRAZOS[nombre] }));
}
/** Lumi y su globo. Tocar el globo repite la frase en voz alta. */
export function Globo({ paquete, clave, texto, imagen, grande = false, alTocar }) {
    const dice = texto ?? (clave ? paquete.frase(clave) : '');
    return (_jsxs("div", { className: `lumi-dice${grande ? ' lumi-dice--grande' : ''}`, children: [_jsx("img", { src: paquete.base + (imagen ?? paquete.lumi), alt: "", width: "280", height: "263", draggable: false }), _jsxs("button", { type: "button", className: "globo", "aria-live": "polite", onClick: () => {
                    activarAudio();
                    if (alTocar)
                        alTocar();
                    else if (clave)
                        paquete.hablar(clave);
                }, children: [_jsx(Icono, { nombre: "voz", tam: 24 }), _jsx("span", { children: dice })] })] }));
}
/** La cara de un niño: su personaje en un círculo. Sin personaje conocido, Lumi. */
export function Disco({ paquete, avatar, className = '' }) {
    const heroe = paquete.heroes.find((h) => h.id === avatar);
    // Se encuadra la cara con el ancla que el paquete ya trae para los accesorios.
    const y = heroe?.anclas?.cara ? Math.max(0, heroe.anclas.cara.y * 100 - 18) : 20;
    return (_jsx("span", { className: `disco ${className}`, children: _jsx("img", { src: paquete.base + (heroe?.imagen ?? paquete.lumi), alt: "", width: "170", height: "280", draggable: false, style: { objectPosition: `50% ${y}%` } }) }));
}
/** Botón grande de acción del niño (88 px el principal, 72 px el secundario). */
export function Accion({ icono, tipo, children, onClick, className = '' }) {
    return (_jsxs("button", { type: "button", className: `accion accion--${tipo} ${className}`, onClick: () => {
            activarAudio();
            onClick();
        }, children: [_jsx("span", { className: "accion__ico", children: _jsx(Icono, { nombre: icono, tam: 30 }) }), _jsx("span", { children: children })] }));
}
