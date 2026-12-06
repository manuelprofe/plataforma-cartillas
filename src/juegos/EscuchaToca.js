import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Plantilla de juego "escucha y toca". No contiene vocabulario: recibe las
// palabras de la misión y sirve igual para cualquier cartilla.
import { useEffect, useRef, useState } from 'react';
import { anotarPractica } from '../progreso';
import { CierreMision } from './CierreMision';
import { mezclar } from './mezclar';
import { callar, decir, sonar } from '../audio';
const RONDAS = 6;
const OPCIONES = 3;
export function EscuchaToca({ mision, base, idiomaVoz, imagenGuia, imagenFiesta, onTerminar, onSalir }) {
    const [seleccion] = useState(() => mezclar(mision.palabras).slice(0, RONDAS));
    const [orden] = useState(() => mezclar(seleccion));
    const [fase, setFase] = useState('mirar');
    const [indice, setIndice] = useState(0);
    const [opciones, setOpciones] = useState([]);
    const [falladas, setFalladas] = useState([]);
    const [resuelta, setResuelta] = useState(false);
    const [errores, setErrores] = useState(0);
    const [costaron, setCostaron] = useState([]);
    const esperas = useRef([]);
    const luego = (f, ms) => {
        esperas.current.push(window.setTimeout(f, ms));
    };
    useEffect(() => () => {
        esperas.current.forEach(clearTimeout);
        callar();
    }, []);
    const objetivo = fase === 'jugar' ? orden[indice] : seleccion[indice];
    // Al cambiar de palabra: se arma la ronda y el guía la dice.
    useEffect(() => {
        if (fase === 'cierre' || !objetivo)
            return;
        if (fase === 'jugar') {
            const distractores = mezclar(mision.palabras.filter((p) => p.en !== objetivo.en)).slice(0, OPCIONES - 1);
            setOpciones(mezclar([objetivo, ...distractores]));
            setFalladas([]);
            setResuelta(false);
        }
        // Al mirar se dice la frase completa si el contenido la trae; al jugar, la palabra sola.
        const texto = fase === 'mirar' && objetivo.frase ? objetivo.frase : objetivo.en;
        const t = window.setTimeout(() => decir(texto, idiomaVoz), 350);
        return () => clearTimeout(t);
    }, [fase, indice, objetivo, mision.palabras, idiomaVoz]);
    const repetir = () => {
        sonar('toque');
        if (objetivo)
            decir(objetivo.en, idiomaVoz);
    };
    const siguienteCarta = () => {
        sonar('toque');
        if (indice + 1 < seleccion.length)
            setIndice(indice + 1);
        else {
            setIndice(0);
            setFase('jugar');
        }
    };
    const elegir = (p) => {
        if (resuelta || falladas.includes(p.en))
            return;
        if (p.en === objetivo.en) {
            sonar('acierto');
            setResuelta(true);
            luego(() => {
                if (indice + 1 < orden.length)
                    setIndice(indice + 1);
                else {
                    sonar('fiesta');
                    setFase('cierre');
                }
            }, 1200);
        }
        else {
            sonar('intenta');
            setFalladas([...falladas, p.en]);
            setErrores(errores + 1);
            if (!costaron.includes(objetivo.en))
                setCostaron([...costaron, objetivo.en]);
            luego(() => decir(objetivo.en, idiomaVoz), 500);
        }
    };
    const puntos = fase === 'mirar' ? seleccion : orden;
    return (_jsxs("div", { className: "mision", children: [_jsxs("header", { className: "mision__barra", children: [_jsx("button", { type: "button", className: "boton-salir", onClick: onSalir, "aria-label": "Volver al mapa", children: "\u2715" }), fase !== 'cierre' && (_jsx("div", { className: "puntos", "aria-hidden": "true", children: puntos.map((p, i) => (_jsx("span", { className: `punto${i < indice ? ' punto--hecho' : i === indice ? ' punto--ahora' : ''}${fase === 'mirar' ? ' punto--mirar' : ''}` }, p.en))) }))] }), fase === 'mirar' && objetivo && (_jsxs("main", { className: "mirar", children: [_jsxs("button", { type: "button", className: "carta-grande", onClick: repetir, "aria-label": `Escuchar ${objetivo.en}`, children: [_jsx("img", { src: base + objetivo.icono, alt: "", width: "160", height: "160", draggable: false }), objetivo.cifra && _jsx("span", { className: "carta-grande__cifra", children: objetivo.cifra }), _jsx("strong", { lang: idiomaVoz, children: objetivo.en }), objetivo.es !== objetivo.en && _jsx("small", { children: objetivo.es }), _jsx("span", { className: "carta-grande__oir", "aria-hidden": "true", children: "\uD83D\uDD0A" })] }, objetivo.en), _jsx("button", { type: "button", className: "boton-seguir", onClick: siguienteCarta, "aria-label": "Siguiente", children: "\u279C" })] })), fase === 'jugar' && objetivo && (_jsxs("main", { className: "jugar", children: [_jsxs("button", { type: "button", className: "oir", onClick: repetir, "aria-label": "Escuchar otra vez", children: [_jsx("img", { src: base + imagenGuia, alt: "", width: "110", height: "87", draggable: false }), _jsx("span", { className: "oir__onda", "aria-hidden": "true", children: "\uD83D\uDD0A" })] }), _jsx("div", { className: "opciones", children: opciones.map((p) => {
                            const acertada = resuelta && p.en === objetivo.en;
                            const fallada = falladas.includes(p.en);
                            const pista = !resuelta && falladas.length >= 2 && p.en === objetivo.en;
                            return (_jsxs("button", { type: "button", className: `opcion${acertada ? ' opcion--bien' : ''}${fallada ? ' opcion--no' : ''}${pista ? ' opcion--pista' : ''}`, onClick: () => elegir(p), "aria-label": p.en, children: [_jsx("img", { src: base + p.icono, alt: "", width: "96", height: "96", draggable: false }), acertada && _jsx("strong", { children: p.en })] }, `${indice}-${p.en}`));
                        }) })] })), fase === 'cierre' && (_jsx(CierreMision, { mision: mision, errores: errores, base: base, imagenFiesta: imagenFiesta, alRegistrar: () => anotarPractica(seleccion.filter((p) => !costaron.includes(p.en)), seleccion.filter((p) => costaron.includes(p.en))), onTerminar: onTerminar }))] }));
}
