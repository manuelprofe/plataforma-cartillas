import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Canciones del niño (`/canciones`, ficha docs/fichas/canciones-nino.md): la lista de canciones de
// su cartilla y el reproductor con la letra siempre a la vista. La línea que suena se enciende y
// las palabras en inglés van destacadas. Las canciones y sus letras vienen del paquete
// (`cartilla.canciones`), nunca del código; el trabajador sin conexión las guarda con la cartilla.
// No guarda nada del niño: solo reproduce.
import { Fragment, useEffect, useRef, useState } from 'react';
import { sonar, callar } from '../audio';
import { Accion } from '../entrada/comun';
import { resaltar, useCancion } from '../materiales/Cancion';
import '../entrada/entrada.css';
import './canciones.css';
export function Canciones({ canciones, base, onVolver }) {
    const [elegida, setElegida] = useState(canciones.length === 1 ? canciones[0] : null);
    useEffect(() => callar, []);
    if (elegida)
        return _jsx(Reproductor, { cancion: elegida, base: base, onVolver: canciones.length > 1 ? () => setElegida(null) : onVolver });
    return (_jsxs("main", { className: "nino canciones", children: [_jsx("div", { className: "canciones__lista", children: canciones.map((c) => (_jsxs("button", { type: "button", className: "cancion-tarjeta", "aria-label": c.titulo, onClick: () => (sonar('toque'), setElegida(c)), children: [_jsx("img", { src: base + c.icono, alt: "", width: "88", height: "88", draggable: false }), _jsx("span", { className: "cancion-tarjeta__titulo", children: c.titulo }), _jsx("span", { className: "cancion-tarjeta__nota", "aria-hidden": "true", children: _jsx(Nota, {}) })] }, c.id))) }), _jsx(Accion, { icono: "atras", tipo: "tarjeta", className: "accion--bajo", onClick: onVolver, children: "Volver" })] }));
}
function Reproductor({ cancion, base, onVolver }) {
    const [letra, setLetra] = useState(null);
    const [fallo, setFallo] = useState(false);
    useEffect(() => {
        let vivo = true;
        fetch(base + cancion.letra)
            .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
            .then((l) => vivo && setLetra(l))
            .catch(() => vivo && setFallo(true));
        return () => {
            vivo = false;
        };
    }, [base, cancion.letra]);
    return (_jsxs("main", { className: "nino canciones canciones--sonando", children: [_jsxs("header", { className: "canciones__cabeza", children: [_jsx("img", { src: base + cancion.icono, alt: "", width: "56", height: "56", draggable: false }), _jsx("h1", { children: cancion.titulo })] }), letra ? _jsx(Sonando, { cancion: cancion, base: base, letra: letra }) : _jsx("p", { className: "canciones__espera", children: fallo ? 'Esta canción necesita internet la primera vez.' : '' }), _jsx(Accion, { icono: "atras", tipo: "tarjeta", className: "accion--bajo", onClick: onVolver, children: "Volver" })] }));
}
const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function Sonando({ cancion, base, letra }) {
    const c = useCancion(cancion.audio, letra.lineas, base);
    const caja = useRef(null);
    // La línea que suena queda a la vista, en el primer tercio de la caja.
    useEffect(() => {
        const k = caja.current;
        const li = k?.querySelector('[aria-current="true"]')?.parentElement;
        if (!k || !li || !c.sonando)
            return;
        k.scrollTo({ top: li.offsetTop - k.clientHeight / 3, behavior: reducido() ? 'auto' : 'smooth' });
    }, [c.activo, c.sonando]);
    return (_jsxs(_Fragment, { children: [_jsx("ol", { className: "canto-nino", ref: caja, "aria-label": "Letra de la canci\u00F3n", children: letra.lineas.map((l, i) => (_jsxs(Fragment, { children: [(i === 0 || letra.lineas[i - 1].seccion !== l.seccion) && _jsx("li", { className: "canto-nino__seccion", "aria-hidden": "true" }), _jsx("li", { children: _jsx("button", { type: "button", className: `canto-nino__linea${i === c.activo ? ' canto-nino__linea--suena' : ''}`, "aria-current": i === c.activo ? 'true' : undefined, onClick: () => c.ir(i), children: resaltar(l.texto, letra.ingles) }) })] }, i))) }), _jsxs("div", { className: "canciones__mando", children: [_jsx("button", { type: "button", className: "mando mando--grande", "aria-label": c.sonando ? 'Pausar' : 'Cantar', onClick: c.alternar, children: c.sonando ? _jsx(Pausa, {}) : _jsx(Reproducir, {}) }), _jsx("button", { type: "button", className: "mando", "aria-label": "Desde el inicio", onClick: c.desdeInicio, children: _jsx(Inicio, {}) }), _jsx("button", { type: "button", className: "mando", "aria-label": "Despacio", "aria-pressed": c.despacio, onClick: c.alternarDespacio, children: _jsx(Tortuga, {}) })] })] }));
}
// Dibujos de los botones (sin texto: el niño no necesita leer).
const svg = (hijos, tam = 36) => (_jsx("svg", { viewBox: "0 0 24 24", width: tam, height: tam, fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: hijos }));
const Reproducir = () => svg(_jsx("path", { d: "M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z", fill: "currentColor" }), 44);
const Pausa = () => svg(_jsxs(_Fragment, { children: [_jsx("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", fill: "currentColor" }), _jsx("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", fill: "currentColor" })] }), 44);
const Inicio = () => svg(_jsxs(_Fragment, { children: [_jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7" }), _jsx("path", { d: "M3 4v5h5" })] }));
const Tortuga = () => svg(_jsxs(_Fragment, { children: [_jsx("path", { d: "M4 15c0-4 3.5-7 8-7s8 3 8 7z" }), _jsx("path", { d: "M20 13h1.5a1.5 1.5 0 0 0 0-3H20" }), _jsx("path", { d: "M7 15v3M17 15v3" }), _jsx("path", { d: "M9 11l3 4 3-4" })] }));
const Nota = () => svg(_jsxs(_Fragment, { children: [_jsx("path", { d: "M9 18V5l12-2v13" }), _jsx("circle", { cx: "6", cy: "18", r: "3", fill: "currentColor" }), _jsx("circle", { cx: "18", cy: "16", r: "3", fill: "currentColor" })] }), 28);
