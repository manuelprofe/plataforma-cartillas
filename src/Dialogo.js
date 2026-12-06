import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Conversación con los personajes: una línea a la vez, con voz, opciones para
// decidir y el idioma que corresponde al avance del niño.
import { useEffect, useState } from 'react';
import { callar, decir, sonar } from './audio';
export function Dialogo({ lineas, luego, escenas, personajes, base, modo, vozIngles, vozEspanol, onDestino, onCerrar }) {
    const [actual, setActual] = useState({ lineas, luego });
    const [indice, setIndice] = useState(0);
    const [verOtro, setVerOtro] = useState(false);
    const linea = actual.lineas[indice];
    const personaje = personajes[linea.quien];
    const enIngles = modo !== 'es' || personaje.idioma === 'en';
    const principal = enIngles ? linea.en : linea.es;
    const otro = enIngles ? linea.es : linea.en;
    const hablar = () => decir(principal, enIngles ? vozIngles : vozEspanol);
    useEffect(() => {
        setVerOtro(false);
        const t = window.setTimeout(hablar, 250);
        return () => clearTimeout(t);
        // Solo debe repetirse al cambiar de línea.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [actual, indice]);
    useEffect(() => callar, []);
    const abrirEscena = (id) => {
        const escena = id ? escenas[id] : undefined;
        if (!escena) {
            onCerrar();
            return;
        }
        setActual(escena);
        setIndice(0);
    };
    const avanzar = () => {
        sonar('toque');
        if (indice + 1 < actual.lineas.length)
            setIndice(indice + 1);
        else
            abrirEscena(actual.luego);
    };
    const elegir = (opcion) => {
        sonar('acierto');
        if (opcion.destino)
            onDestino(opcion.destino);
        if (opcion.ir)
            abrirEscena(opcion.ir);
        else if (indice + 1 < actual.lineas.length)
            setIndice(indice + 1);
        else
            abrirEscena(actual.luego);
    };
    return (_jsxs("div", { className: "dialogo", role: "dialog", "aria-label": `Habla ${personaje.nombre}`, children: [_jsx("img", { className: "dialogo__retrato", src: base + personaje.imagen, alt: "", width: "150", height: "130", draggable: false }, linea.quien), _jsxs("div", { className: "dialogo__caja", children: [_jsxs("div", { className: "dialogo__cabeza", children: [_jsx("strong", { children: personaje.nombre }), _jsxs("span", { className: "dialogo__utiles", children: [_jsx("button", { type: "button", className: "chip", onClick: hablar, "aria-label": "Escuchar otra vez", children: "\uD83D\uDD0A" }), modo !== 'mixto' && otro !== principal && (_jsx("button", { type: "button", className: "chip", onClick: () => setVerOtro(!verOtro), "aria-pressed": verOtro, children: enIngles ? 'ES' : 'EN' }))] })] }), _jsx("p", { className: "dialogo__texto", lang: enIngles ? 'en' : 'es', children: principal }), (modo === 'mixto' || verOtro) && otro !== principal && (_jsx("p", { className: "dialogo__apoyo", lang: enIngles ? 'es' : 'en', children: otro })), linea.opciones ? (_jsx("div", { className: "dialogo__opciones", children: linea.opciones.map((o) => (_jsxs("button", { type: "button", className: "opcion-historia", onClick: () => elegir(o), children: [o.icono && _jsx("img", { src: base + o.icono, alt: "", width: "36", height: "36", draggable: false }), _jsxs("span", { children: [enIngles ? o.en : o.es, modo === 'mixto' && o.en !== o.es && _jsx("small", { children: o.es })] })] }, o.es))) })) : (_jsxs("button", { type: "button", className: "boton-continuar", onClick: avanzar, children: [enIngles ? 'Continue' : 'Continuar', " \u279C"] }))] }, `${indice}-${principal}`)] }));
}
