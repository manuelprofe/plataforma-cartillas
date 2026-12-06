import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Plantilla de juego "completar la operación" (sumas y restas). No contiene números fijos: cada
// nivel llega del contenido (mision.operacion) con su signo y su rango, y el juego arma las
// cuentas dentro de ese rango. La cuenta se ve con objetos (hasta 10) o con bloques de diez, y
// con cifras; el niño elige el resultado entre 3. Equivocarse no quita nada: la opción tocada
// se apaga, el guía anima y la voz repite la cuenta; al segundo intento brilla la buena.
import { useEffect, useRef, useState } from 'react';
import { CierreMision } from './CierreMision';
import { decirAyuda } from './ayuda';
import { mezclar } from './mezclar';
import { callar, decir, sonar } from '../audio';
import './operacion.css';
const azar = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
/** Arma una cuenta dentro del rango del nivel, distinta de las ya usadas si se puede. */
function armar(nivel, usadas) {
    const desde = Math.max(2, Math.min(nivel.desde, nivel.hasta));
    const hasta = Math.max(desde, nivel.hasta);
    let cuenta = { a: 1, b: 1, c: 2 };
    for (let intento = 0; intento < 30; intento++) {
        const mayor = azar(desde, hasta);
        const parte = azar(1, mayor - 1);
        cuenta = nivel.signo === '+' ? { a: parte, b: mayor - parte, c: mayor } : { a: mayor, b: parte, c: mayor - parte };
        if (!usadas.has(`${cuenta.a}${nivel.signo}${cuenta.b}`))
            break;
    }
    usadas.add(`${cuenta.a}${nivel.signo}${cuenta.b}`);
    // Dos opciones cercanas: los errores típicos son contar uno de más o de menos (o una decena).
    const cerca = [cuenta.c - 1, cuenta.c + 1, cuenta.c - 2, cuenta.c + 2];
    if (cuenta.c > 10)
        cerca.push(cuenta.c - 10, cuenta.c + 10);
    const otras = mezclar(cerca.filter((n, i, l) => n >= 0 && n !== cuenta.c && l.indexOf(n) === i)).slice(0, 2);
    return { signo: nivel.signo, ...cuenta, opciones: mezclar([cuenta.c, ...otras]), objeto: nivel.objeto };
}
function armarTodas(niveles) {
    const usadas = new Set();
    return niveles.flatMap((n) => Array.from({ length: Math.max(1, n.rondas) }, () => armar(n, usadas)));
}
const llenar = (frase, k) => frase.replace(/\{a\}/g, String(k.a)).replace(/\{b\}/g, String(k.b)).replace(/\{c\}/g, String(k.c));
/** Una cantidad dibujada: objetos sueltos hasta 10; con más, barras de diez y cuadritos. */
function Cantidad({ n, objeto, base, tachados = 0 }) {
    const conObjetos = objeto && n <= 10;
    if (conObjetos) {
        return (_jsx("span", { className: "operacion__grupo", style: { gridTemplateColumns: `repeat(${Math.min(n, 5)}, 28px)` }, "aria-hidden": "true", children: Array.from({ length: n }, (_, i) => (_jsx("img", { src: base + objeto, alt: "", draggable: false, className: i >= n - tachados ? 'operacion__se-va' : undefined }, i))) }));
    }
    const decenas = Math.floor(n / 10);
    const unidades = n % 10;
    return (_jsxs("span", { className: "operacion__grupo operacion__grupo--bloques", "aria-hidden": "true", children: [Array.from({ length: decenas }, (_, i) => (_jsx("i", { className: "operacion__diez" }, `d${i}`))), _jsx("span", { className: "operacion__unos", children: Array.from({ length: unidades }, (_, i) => (_jsx("i", { className: "operacion__uno" }, `u${i}`))) })] }));
}
export function Operacion(props) {
    const { mision, base, idiomaVoz, imagenGuia, imagenFiesta, onTerminar, onSalir } = props;
    const ajustes = mision.operacion;
    const [cuentas] = useState(() => armarTodas(ajustes?.niveles ?? []));
    const [indice, setIndice] = useState(0);
    const [apagadas, setApagadas] = useState([]);
    const [errores, setErrores] = useState(0);
    const [resuelta, setResuelta] = useState(false);
    const [cierre, setCierre] = useState(false);
    const esperas = useRef([]);
    const cuenta = cuentas[indice];
    const luego = (f, ms) => {
        esperas.current.push(window.setTimeout(f, ms));
    };
    useEffect(() => () => {
        esperas.current.forEach(clearTimeout);
        callar();
    }, []);
    // Sin niveles en el contenido no hay juego: se vuelve al mapa.
    useEffect(() => {
        if (!cuentas.length)
            onSalir();
    }, [cuentas.length, onSalir]);
    const preguntar = () => {
        if (ajustes && cuenta)
            decir(llenar(ajustes.pregunta[cuenta.signo], cuenta), idiomaVoz);
    };
    useEffect(() => {
        if (cierre || !cuenta)
            return;
        setApagadas([]);
        setResuelta(false);
        const t = window.setTimeout(preguntar, 400);
        return () => clearTimeout(t);
    }, [indice, cierre]);
    if (!cuenta || !ajustes)
        return null;
    const elegir = (n) => {
        if (resuelta || apagadas.includes(n))
            return;
        if (n === cuenta.c) {
            sonar('acierto');
            setResuelta(true);
            decir(llenar(ajustes.respuesta[cuenta.signo], cuenta), idiomaVoz);
            luego(() => {
                if (indice + 1 < cuentas.length)
                    setIndice(indice + 1);
                else {
                    sonar('fiesta');
                    setCierre(true);
                }
            }, 2200);
            return;
        }
        sonar('intenta');
        setErrores(errores + 1);
        setApagadas([...apagadas, n]);
        decirAyuda(props, 'operacion-otra-vez', preguntar);
    };
    const pista = apagadas.length >= 2 || (apagadas.length >= 1 && cuenta.opciones.length <= 2);
    const resta = cuenta.signo === '-';
    return (_jsxs("div", { className: "mision", children: [_jsxs("header", { className: "mision__barra", children: [_jsx("button", { type: "button", className: "boton-salir", onClick: onSalir, "aria-label": "Volver al mapa", children: "\u2715" }), !cierre && (_jsx("div", { className: "puntos", "aria-hidden": "true", children: cuentas.map((_, i) => (_jsx("span", { className: `punto${i < indice ? ' punto--hecho' : i === indice ? ' punto--ahora' : ''}` }, i))) }))] }), !cierre && (_jsxs("main", { className: "operacion", children: [_jsxs("button", { type: "button", className: "oir operacion__oir", onClick: () => { sonar('toque'); preguntar(); }, "aria-label": "Escuchar otra vez", children: [_jsx("img", { src: base + imagenGuia, alt: "", width: "96", height: "76", draggable: false }), _jsx("span", { className: "oir__onda", "aria-hidden": "true", children: "\uD83D\uDD0A" })] }), _jsxs("div", { className: "operacion__pizarra", "aria-label": `${cuenta.a} ${cuenta.signo} ${cuenta.b}`, children: [resta ? (_jsx("div", { className: "operacion__lado", children: _jsx(Cantidad, { n: cuenta.a, objeto: cuenta.objeto, base: base, tachados: cuenta.a <= 10 ? cuenta.b : 0 }) })) : (_jsxs("div", { className: "operacion__lado", children: [_jsx(Cantidad, { n: cuenta.a, objeto: cuenta.objeto, base: base }), _jsx("span", { className: "operacion__signo operacion__signo--chico", "aria-hidden": "true", children: "+" }), _jsx(Cantidad, { n: cuenta.b, objeto: cuenta.objeto, base: base })] })), resta && cuenta.a > 10 && (_jsxs("div", { className: "operacion__lado operacion__lado--quita", children: [_jsx("span", { className: "operacion__signo operacion__signo--chico", "aria-hidden": "true", children: "\u2212" }), _jsx(Cantidad, { n: cuenta.b, base: base })] })), _jsxs("p", { className: "operacion__cifras", "aria-hidden": "true", children: [_jsx("span", { children: cuenta.a }), _jsx("span", { className: "operacion__signo", children: resta ? '−' : '+' }), _jsx("span", { children: cuenta.b }), _jsx("span", { className: "operacion__signo", children: "=" }), _jsx("span", { className: `operacion__hueco${resuelta ? ' operacion__hueco--lleno' : ''}`, children: resuelta ? cuenta.c : '?' })] })] }, indice), _jsx("div", { className: "operacion__opciones", children: cuenta.opciones.map((n) => {
                            const apagada = apagadas.includes(n);
                            const bien = resuelta && n === cuenta.c;
                            return (_jsx("button", { type: "button", className: `operacion__opcion${apagada ? ' operacion__opcion--apagada' : ''}${bien ? ' operacion__opcion--bien' : ''}${pista && n === cuenta.c && !resuelta ? ' operacion__opcion--pista' : ''}`, onClick: () => elegir(n), disabled: apagada, "aria-label": String(n), children: n }, n));
                        }) })] })), cierre && _jsx(CierreMision, { mision: mision, errores: errores, base: base, imagenFiesta: imagenFiesta, alRegistrar: () => { }, onTerminar: onTerminar })] }));
}
