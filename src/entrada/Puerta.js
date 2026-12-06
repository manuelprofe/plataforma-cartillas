import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Puerta de materias (`/materias`): el niño cuyo grupo tiene varias cartillas (matemáticas,
// español, inglés) elige con cuál jugar. Una tarjeta grande por materia con su guía; tocarla
// dice el nombre de la materia y entra. Si el docente dejó tarea en una materia, su tarjeta
// lleva la mochila. Los nombres y los dibujos salen del índice de cartillas, no del código.
import { useEffect, useRef, useState } from 'react';
import { decir, sonar } from '../audio';
import { cargarMaterias, rutaCartilla } from '../cartillas';
import { Globo } from './comun';
import './entrada.css';
import './puerta.css';
import { IconoExtra } from './IconoExtra';
const MS_ELEGIR = 420;
export function Puerta({ paquete, materias, actual, tareas, voz, onElegir }) {
    const [indice, setIndice] = useState(null);
    const [elegida, setElegida] = useState(null);
    const espera = useRef(undefined);
    useEffect(() => {
        paquete.hablar('entrada-materia');
        cargarMaterias()
            .then(setIndice)
            .catch(() => setIndice([]));
        return () => clearTimeout(espera.current);
        // Solo al entrar a la pantalla.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const elegir = (id, nombre) => {
        if (elegida)
            return;
        sonar('toque');
        if (nombre)
            decir(nombre, voz);
        setElegida(id);
        espera.current = window.setTimeout(() => onElegir(id), MS_ELEGIR);
    };
    return (_jsxs("main", { className: "nino nino--puerta", children: [_jsx(Globo, { paquete: paquete, clave: "entrada-materia" }), _jsx("div", { className: `elegir-materia${elegida ? ' elegir-materia--eligiendo' : ''}`, "aria-busy": !indice, children: indice &&
                    materias.map((id) => {
                        const m = indice.find((x) => x.id === id);
                        const n = tareas[id] ?? 0;
                        const nombre = m?.materia ?? '';
                        return (_jsxs("button", { type: "button", className: `materia${elegida === id ? ' materia--elegida' : ''}${actual === id ? ' materia--actual' : ''}`, "aria-label": nombre || undefined, onClick: () => elegir(id, nombre), children: [m?.portada && _jsx("img", { className: "materia__guia", src: rutaCartilla(id) + m.portada, alt: "", width: "112", height: "105", draggable: false }), _jsx("span", { className: "materia__nombre", children: nombre }), n > 0 && (_jsxs("span", { className: "materia__tarea", "aria-label": "Tarea", children: [_jsx(IconoExtra, { nombre: "mochila", tam: 26 }), n > 1 && _jsx("b", { children: n })] }))] }, id));
                    }) })] }));
}
