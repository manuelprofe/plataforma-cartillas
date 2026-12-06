import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Botones redondos del mapa del niño: cambiar de materia, abrir la tarea de esta materia y
// escuchar las canciones. Se cargan aparte (solo los ven los niños con varias materias, con tarea
// o con canciones en su cartilla), para que la primera carga siga liviana. Van en columna a la
// derecha, debajo del botón de cambiar de jugador, en el orden en que aparecen.
import './botones-mapa.css';
import { IconoExtra } from './IconoExtra';
const fila = (n) => ({ top: `calc(max(8px, env(safe-area-inset-top)) + ${n * 76}px)` });
export function BotonesMapa({ materias, tareaEnOtra, tareaIcono, canciones, alMaterias, alTarea, alCanciones }) {
    let n = 0;
    return (_jsxs(_Fragment, { children: [materias && (_jsx("button", { type: "button", className: "boton-mapa boton-mapa--materias", style: fila(n++), "aria-label": "Cambiar de materia", onClick: alMaterias, children: _jsxs("span", { children: [_jsx(IconoExtra, { nombre: "materias", tam: 30 }), tareaEnOtra && _jsx("i", { className: "boton-mapa__punto" })] }) })), tareaIcono !== undefined && (_jsx("button", { type: "button", className: "boton-mapa boton-mapa--tarea", style: fila(n++), "aria-label": "Tarea", onClick: alTarea, children: _jsxs("span", { children: [_jsx("img", { src: tareaIcono, alt: "", width: "40", height: "40", draggable: false }), _jsx("i", { className: "boton-mapa__mochila", children: _jsx(IconoExtra, { nombre: "mochila", tam: 18 }) })] }) })), canciones && alCanciones && (_jsx("button", { type: "button", className: "boton-mapa boton-mapa--canciones", style: fila(n++), "aria-label": "Canciones", onClick: alCanciones, children: _jsx("span", { children: _jsx(IconoExtra, { nombre: "nota", tam: 30 }) }) }))] }));
}
