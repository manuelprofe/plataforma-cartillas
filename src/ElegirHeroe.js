import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Antes de empezar, el niño elige con qué personaje recorre Englishland.
// Se elige tocando: cada personaje saluda en voz alta y un botón grande confirma.
import { useState } from 'react';
import { decir, sonar } from './audio';
export function ElegirHeroe({ heroes, base, vozEspanol, elegido, onElegir }) {
    const [marcado, setMarcado] = useState(elegido);
    return (_jsxs("div", { className: "elegir", children: [_jsx("h1", { children: "\u00BFQui\u00E9n quieres ser?" }), _jsx("div", { className: "elegir__fila", children: heroes.map((h) => (_jsxs("button", { type: "button", className: `elegir__heroe${marcado === h.id ? ' es-elegido' : ''}`, "aria-pressed": marcado === h.id, "aria-label": h.nombre, onClick: () => {
                        sonar('salto');
                        setMarcado(h.id);
                        decir(h.saludo.es, vozEspanol);
                    }, children: [_jsx("img", { src: base + h.imagen, alt: "", draggable: false }), _jsx("span", { children: h.nombre })] }, h.id))) }), _jsx("button", { type: "button", className: "boton-jugar", "aria-label": "Empezar", disabled: !marcado, onClick: () => {
                    if (!marcado)
                        return;
                    sonar('fiesta');
                    onElegir(marcado);
                }, children: "\u2713" })] }));
}
