import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// "¿Este camino lo recorriste tú?" (`/unir`, ronda-2-docente §2.3): un niño entra con su
// tarjeta y en el celular hay avance del invitado. Sí: se suma a su cuenta (nada se pierde ni
// se pisa) y Lumi cuenta sus estrellas. No: queda como invitado para quien lo reclame.
import { useEffect, useRef, useState } from 'react';
import { sonar } from '../audio';
import { Accion, Disco, Globo, Icono } from './comun';
const MS_VOLAR = 600;
const MS_CONTADAS = 1800;
const MAX_FAROLES = 18;
export function Unir({ paquete, heroe, misiones, onSi, onNo, onListo }) {
    const [sumando, setSumando] = useState(false);
    const esperas = useRef([]);
    useEffect(() => {
        paquete.hablar('entrada-unir');
        const e = esperas.current;
        return () => e.forEach(clearTimeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const si = () => {
        if (sumando)
            return;
        setSumando(true);
        onSi();
        sonar('acierto');
        esperas.current.push(window.setTimeout(() => {
            sonar('fiesta');
            paquete.hablar('entrada-contadas');
        }, MS_VOLAR), window.setTimeout(onListo, MS_VOLAR + MS_CONTADAS));
    };
    return (_jsxs("main", { className: `nino nino--unir${sumando ? ' es-sumando' : ''}`, children: [_jsx(Globo, { paquete: paquete, clave: sumando ? 'entrada-contadas' : 'entrada-unir', imagen: sumando ? paquete.lumiFiesta : undefined }), _jsxs("div", { className: "nino__centro", children: [_jsx(Disco, { paquete: paquete, avatar: heroe, className: "disco--grande disco--borde" }), _jsx("ul", { className: "faroles", "aria-label": `${misiones.length} ${misiones.length === 1 ? 'misión terminada' : 'misiones terminadas'}`, children: misiones.slice(0, MAX_FAROLES).map((m, i) => (_jsx("li", { className: "farol-chico", style: { transitionDelay: `${i * 25}ms` }, children: _jsx("img", { src: paquete.base + m.icono, alt: "", width: "32", height: "32" }) }, m.id))) })] }), !sumando && (_jsxs("div", { className: "nino__abajo nino__abajo--fila", children: [_jsx(Accion, { icono: "si", tipo: "si", onClick: si, children: "S\u00ED" }), _jsxs("button", { type: "button", className: "accion accion--tarjeta accion--bajo", onClick: () => (sonar('toque'), onNo()), children: [_jsx("span", { className: "accion__ico", children: _jsx(Icono, { nombre: "no" }) }), _jsx("span", { children: "No" })] })] }))] }));
}
