import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MATERIAS } from './datos';
import '../armador/armador.css';
export function ElegirPensum({ catalogo, valor, elegir }) {
    const actual = catalogo.find((c) => c.id === valor) ?? catalogo[0];
    const materias = MATERIAS.filter((m) => catalogo.some((c) => c.materia === m));
    const grados = catalogo.filter((c) => c.materia === actual?.materia).sort((a, b) => a.grado - b.grado);
    const ir = (materia, grado) => {
        const c = catalogo.find((x) => x.materia === materia && x.grado === grado) ?? catalogo.find((x) => x.materia === materia);
        if (c)
            elegir(c.id);
    };
    if (!actual)
        return null;
    return (_jsxs("div", { className: "elegir-pensum", children: [_jsx("div", { className: "armar-opciones", role: "group", "aria-label": "Materia", children: materias.map((m) => (_jsx("button", { type: "button", className: "boton boton--secundario", "aria-pressed": actual.materia === m, onClick: () => ir(m, actual.grado), children: m }, m))) }), _jsx("div", { className: "armar-opciones", role: "group", "aria-label": "Grado", children: grados.map((c) => (_jsx("button", { type: "button", className: "boton boton--secundario", "aria-pressed": actual.id === c.id, onClick: () => elegir(c.id), children: c.gradoNombre }, c.id))) })] }));
}
