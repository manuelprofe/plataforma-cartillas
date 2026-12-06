import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Final de cualquier misión: registra la misión, muestra lo ganado y pide la
// autoevaluación con caritas. Lo comparten todas las plantillas de juego.
// La misión se registra apenas se llega aquí: si el niño sale con ✕ o recarga sin
// tocar una carita, no pierde lo ganado. La carita solo agrega cómo se sintió.
import { Calcomania, CALCOMANIAS } from '../Calcomania';
import { useEffect, useRef, useState } from 'react';
import { fijarAutoevaluacion, registrarMision } from '../progreso';
import { sonar } from '../audio';
const CARITAS = [
    ['😄', 3],
    ['🙂', 2],
    ['🤔', 1],
];
export function CierreMision({ mision, errores, base, imagenFiesta, pronuncio = false, alRegistrar, onTerminar }) {
    const [premios, setPremios] = useState(null);
    const [sentir, setSentir] = useState(null);
    // El ref sobrevive al doble efecto de StrictMode: la misión se registra una vez.
    const registrada = useRef(false);
    useEffect(() => {
        if (registrada.current)
            return;
        registrada.current = true;
        alRegistrar();
        setPremios(registrarMision(mision.id, errores, pronuncio));
    }, [alRegistrar, mision.id, errores, pronuncio]);
    const autoevaluar = (valor) => {
        sonar('estrella');
        const premio = fijarAutoevaluacion(mision.id, valor);
        if (premio)
            setPremios((antes) => [...(antes ?? []), premio]);
        setSentir(valor);
    };
    return (_jsxs("main", { className: "cierre", children: [_jsx("img", { className: "cierre__guia", src: base + imagenFiesta, alt: "", width: "170", height: "152", draggable: false }), premios !== null && sentir === null && (_jsxs(_Fragment, { children: [_jsx("div", { className: "premios", children: premios.map((p) => (_jsxs("div", { className: "premio", children: [_jsx(Calcomania, { tipo: p.clave, alto: 64 }), _jsx("span", { className: "premio__nombre", children: CALCOMANIAS[p.clave === 'anterior' ? 'completar' : p.clave].nombre })] }, p.clave))) }), _jsx("div", { className: "caritas", role: "group", "aria-label": "\u00BFC\u00F3mo te sentiste?", children: CARITAS.map(([cara, valor]) => (_jsx("button", { type: "button", className: "carita", onClick: () => autoevaluar(valor), "aria-label": `Me sentí ${cara}`, children: cara }, valor))) })] })), premios !== null && sentir !== null && (_jsxs(_Fragment, { children: [_jsx("div", { className: "premio premio--total", children: premios.length ? (_jsxs(_Fragment, { children: [_jsx(Calcomania, { alto: 56 }), " +", premios.length] })) : ('👍') }), _jsx("button", { type: "button", className: "boton-seguir", onClick: onTerminar, "aria-label": "Volver al mapa", children: "\u279C" })] }))] }));
}
