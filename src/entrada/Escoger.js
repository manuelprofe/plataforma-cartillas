import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Grado, materia y periodo (`/escoger`): el niño que juega sin tarjeta elige qué cartilla abrir.
// Tres pasos con tarjetas grandes; Goma dice cada pregunta y el nombre de lo que se toca. Los
// grados y materias que aún no traen juegos se ven con candado ("pronto"). Los periodos se abren
// en orden: el 1 siempre, y cada uno cuando el anterior está completo (los repasos opcionales no
// cuentan), igual que en el mapa. Los nombres y dibujos de las cartillas salen del índice.
import { useEffect, useRef, useState } from 'react';
import { decir, sonar } from '../audio';
import { cargarMaterias, rutaCartilla } from '../cartillas';
import { periodoAbierto } from '../periodos';
import { Accion, Globo } from './comun';
import './entrada.css';
import './puerta.css';
import './escoger.css';
const MS_ELEGIR = 420;
const GRADOS = ['Transición', 'Primero', 'Segundo', 'Tercero', 'Cuarto', 'Quinto'];
const CIFRA = ['T', '1.°', '2.°', '3.°', '4.°', '5.°'];
const MATERIAS = [
    { prefijo: 'matematicas', nombre: 'Matemáticas' },
    { prefijo: 'espanol', nombre: 'Español' },
    { prefijo: 'ingles', nombre: 'Inglés' },
];
/** Cada periodo tiene su paisaje: el barrio, el valle del río, el bosque y el páramo. */
const PERIODOS = 4;
const PREGUNTA = {
    grado: '¿En qué grado estás?',
    materia: '¿Qué quieres aprender hoy?',
    periodo: '¿En qué periodo vamos?',
};
const jugables = (indice, id) => indice.find((c) => c.id === id && c.juegos.length > 0);
export function Escoger({ paquete, voz, progreso, actual, onListo }) {
    const [indice, setIndice] = useState(null);
    const [paso, setPaso] = useState('grado');
    const [grado, setGrado] = useState(null);
    const [cartilla, setCartilla] = useState(null);
    const [aviso, setAviso] = useState(null);
    const [tocado, setTocado] = useState(null);
    const espera = useRef(undefined);
    const decirlo = (texto) => decir(texto, voz);
    useEffect(() => {
        cargarMaterias()
            .then(setIndice)
            .catch(() => setIndice([]));
        return () => clearTimeout(espera.current);
    }, []);
    useEffect(() => {
        setAviso(null);
        setTocado(null);
        decirlo(PREGUNTA[paso]);
        // Cada vez que cambia el paso.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [paso]);
    /** Marca lo tocado, dice su nombre y sigue tras un momento. */
    const elegir = (clave, nombre, seguir) => {
        if (tocado)
            return;
        sonar('toque');
        decirlo(nombre);
        setTocado(clave);
        espera.current = window.setTimeout(seguir, MS_ELEGIR);
    };
    const cerrado = (texto) => {
        sonar('toque');
        setAviso(texto);
        decirlo(texto);
    };
    const atras = () => {
        sonar('toque');
        setPaso(paso === 'periodo' ? 'materia' : 'grado');
    };
    const actualIdx = indice?.find((c) => c.id === actual);
    const info = cartilla && indice ? jugables(indice, cartilla) : undefined;
    const abierto = info ? periodoAbierto(info.juegos.map((j) => ({ id: j.id, periodo: j.periodo, opcional: j.opcional })), progreso) : 1;
    const texto = aviso ?? PREGUNTA[paso];
    return (_jsxs("main", { className: `nino nino--escoger escoger--${paso}`, children: [_jsx(Globo, { paquete: paquete, texto: texto, alTocar: () => decirlo(texto) }), _jsx("ol", { className: "escoger__pasos", "aria-label": "Pasos", children: ['grado', 'materia', 'periodo'].map((p, i) => (_jsx("li", { className: p === paso ? 'es-actual' : '', "aria-current": p === paso ? 'step' : undefined, children: i + 1 }, p))) }), paso === 'grado' && (_jsx("div", { className: `escoger__rejilla${tocado ? ' es-eligiendo' : ''}`, "aria-busy": !indice, children: indice &&
                    GRADOS.map((nombre, g) => {
                        const hay = MATERIAS.some((m) => jugables(indice, `${m.prefijo}-${g}`));
                        return (_jsxs("button", { type: "button", className: `grado${hay ? '' : ' es-cerrado'}${tocado === `g${g}` ? ' es-elegido' : ''}${actualIdx?.grado === g ? ' es-actual' : ''}`, "aria-label": hay ? nombre : `${nombre}, pronto`, onClick: () => hay
                                ? elegir(`g${g}`, nombre, () => {
                                    setGrado(g);
                                    setPaso('materia');
                                })
                                : cerrado(`${nombre} llega muy pronto. Elige otro grado.`), children: [_jsx("span", { className: "grado__cifra", children: CIFRA[g] }), _jsx("span", { className: "grado__nombre", children: nombre }), !hay && _jsx(Candado, {})] }, g));
                    }) })), paso === 'materia' && indice && grado !== null && (_jsx("div", { className: `elegir-materia${tocado ? ' elegir-materia--eligiendo' : ''}`, children: MATERIAS.map(({ prefijo, nombre }) => {
                    const id = `${prefijo}-${grado}`;
                    const m = jugables(indice, id);
                    return (_jsxs("button", { type: "button", className: `materia${m ? '' : ' es-cerrado'}${tocado === id ? ' materia--elegida' : ''}${actual === id ? ' materia--actual' : ''}`, "aria-label": m ? m.materia : `${nombre}, pronto`, onClick: () => m
                            ? elegir(id, m.materia, () => {
                                setCartilla(id);
                                setPaso('periodo');
                            })
                            : cerrado(`${nombre} de ${GRADOS[grado].toLowerCase()} llega muy pronto.`), children: [m?.portada ? _jsx("img", { className: "materia__guia", src: rutaCartilla(id) + m.portada, alt: "", width: "112", height: "105", draggable: false }) : _jsx("span", { className: "materia__guia materia__guia--vacia" }), _jsx("span", { className: "materia__nombre", children: m?.materia ?? nombre }), !m && _jsx(Candado, {})] }, id));
                }) })), paso === 'periodo' && info && (_jsx("div", { className: `escoger__rejilla escoger__rejilla--periodos${tocado ? ' es-eligiendo' : ''}`, children: Array.from({ length: PERIODOS }, (_, k) => k + 1).map((p) => {
                    const abre = p <= abierto;
                    const hay = info.juegos.some((j) => j.periodo === p);
                    return (_jsxs("button", { type: "button", className: `periodo${abre ? '' : ' es-cerrado'}${tocado === `p${p}` ? ' es-elegido' : ''}`, "aria-label": abre ? `Periodo ${p}` : `Periodo ${p}, cerrado`, onClick: () => abre
                            ? elegir(`p${p}`, `Periodo ${p}`, () => onListo(info.id, p))
                            : cerrado(hay ? `El periodo ${p} se abre cuando termines el periodo ${p - 1}.` : `El periodo ${p} llega muy pronto.`), children: [_jsx("img", { src: `/portada/mapa-${p}.webp`, alt: "", width: "540", height: "675", draggable: false }), _jsxs("span", { className: "periodo__nombre", children: ["Periodo ", p] }), !abre && _jsx(Candado, {})] }, p));
                }) })), paso !== 'grado' && (_jsx(Accion, { icono: "atras", tipo: "tarjeta", className: "accion--bajo escoger__atras", onClick: atras, children: "Volver" }))] }));
}
function Candado() {
    return (_jsx("span", { className: "candado", "aria-hidden": "true", children: _jsxs("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("rect", { x: "4", y: "11", width: "16", height: "10", rx: "2" }), _jsx("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })] }) }));
}
