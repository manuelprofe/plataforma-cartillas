import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Mundo de matemáticas: el camino de Cuadrito, visto de lado como el juego de plataformas. Cada
// parada es una misión y se abre al terminar la anterior; cada periodo es una etapa del camino
// (las que aún no tienen misiones se ven cerradas al final). El héroe del niño espera en la
// parada que sigue y camina hasta la que se toque.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useProgreso } from '../progreso';
import { estados, porTema, useCelebrarPeriodo, useEntrada, useVestidor } from './comun';
import { sonar } from '../audio';
import './camino.css';
const PASO = 150;
/** Espacio de más entre el final de un periodo y el comienzo del siguiente, para su letrero. */
const ENTRE = 190;
const INICIO = 130;
/** Alto de cada parada sobre el suelo, en escalones: el camino sube y baja como una colina. */
const ALTURAS = [0, 1, 2, 1, 0, 1, 2, 2, 1, 0];
const ESCALON = 34;
export function Camino({ territorio, periodos, heroe, etapas, estelas, accesorios, base, voz, onEntrar, periodoVisto }) {
    const progreso = useProgreso();
    const misiones = territorio.misiones;
    const estado = estados(misiones, progreso, true);
    const siguiente = Math.max(0, estado.findIndex((e) => e === 'libre'));
    const [donde, setDonde] = useState(siguiente);
    const [caminando, setCaminando] = useState(false);
    const lienzo = useRef(null);
    const { abrir, decirGuia, dialogo, hablando } = useEntrada({
        territorio,
        base,
        voz,
        onEntrar,
    });
    const estela = estelas.find((e) => e.id === progreso.estela && progreso.estrellas >= e.estrellas) ?? estelas[0];
    const vestir = useVestidor({
        heroe,
        base,
        progreso,
        vestidor: { accesorios, estelas, estela: estela?.id ?? '' },
        alTocarCerrada: () => { },
    });
    const periodo = (i) => misiones[i]?.periodo ?? 1;
    const x = (i) => INICIO + i * PASO + (periodo(i) - 1) * ENTRE;
    const ultimo = misiones.length ? periodo(misiones.length - 1) : 1;
    const abierto = (p) => misiones.some((m, i) => (m.periodo ?? 1) === p && estado[i] !== 'dormida');
    const alto = (i) => ALTURAS[i % ALTURAS.length] * ESCALON;
    const fin = x(misiones.length - 1) + PASO;
    const ancho = fin + Math.max(0, etapas.length - ultimo) * 170 + 120;
    const grupos = porTema(misiones);
    // Al llegar, la cámara deja ver al héroe en su parada.
    useLayoutEffect(() => {
        const el = lienzo.current;
        const pedido = periodoVisto && periodo(siguiente) !== periodoVisto ? misiones.findIndex((m) => (m.periodo ?? 1) === periodoVisto) : -1;
        if (el)
            el.scrollLeft = Math.max(0, x(pedido >= 0 ? pedido : siguiente) - el.clientWidth * 0.4);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    // Al terminar un periodo, el guía celebra que se abrió el siguiente.
    useCelebrarPeriodo(misiones, progreso, periodos, decirGuia);
    // La primera vez, el guía cuenta de qué se trata.
    useEffect(() => {
        if (!Object.keys(progreso.misiones).length) {
            const t = window.setTimeout(() => decirGuia(`¡Hola, soy ${territorio.personajes[territorio.guia]?.nombre}! Este es mi camino: en cada parada hay un juego, así que toca la que brilla.`), 600);
            return () => clearTimeout(t);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const tocar = (i) => {
        if (caminando)
            return;
        if (estado[i] === 'dormida') {
            sonar('intenta');
            decirGuia('Esta parada todavía duerme, así que primero juega la que brilla.');
            return;
        }
        if (i === donde) {
            abrir(i);
            return;
        }
        sonar('salto');
        setCaminando(true);
        setDonde(i);
        const ms = Math.min(1400, 260 + Math.abs(i - donde) * 260);
        window.setTimeout(() => {
            setCaminando(false);
            abrir(i);
        }, ms);
    };
    const puntos = misiones.map((_, i) => `${x(i)},${-alto(i)}`).join(' ');
    return (_jsxs("div", { className: "camino", children: [_jsx("div", { className: "camino__lienzo", ref: lienzo, children: _jsxs("div", { className: "camino__mundo", style: { width: ancho }, children: [_jsx("div", { className: "camino__suelo" }), _jsx("svg", { className: "camino__sendero", width: ancho, height: "200", viewBox: `0 -170 ${ancho} 200`, "aria-hidden": "true", children: _jsx("polyline", { points: `40,0 ${puntos} ${fin},0` }) }), grupos.map((g, k) => (_jsx("div", { className: "camino__letrero", style: {
                                left: x(g.indices[0]) - 58,
                                bottom: `calc(var(--suelo) + ${alto(g.indices[0]) + 176}px)`,
                            }, children: g.tema === 'repaso' ? 'Repaso' : g.tema }, k))), _jsxs("div", { className: "camino__etapa", style: { left: 18 }, children: [_jsx("strong", { children: "Periodo 1" }), etapas[0]] }), misiones.map((m, i) => (_jsxs("div", { className: "camino__parada", style: { left: x(i), bottom: `var(--suelo)` }, children: [_jsx("div", { className: "camino__pilar", style: { height: alto(i) } }), _jsxs("button", { type: "button", className: `nodo camino__nodo camino__nodo--${estado[i]}${i === siguiente && estado[i] === 'libre' ? ' camino__nodo--ahora' : ''}`, style: { bottom: alto(i) }, onClick: () => tocar(i), "aria-label": m.titulo, children: [_jsx("img", { src: base + m.icono, alt: "", draggable: false }), estado[i] === 'hecha' && (_jsx("span", { className: "camino__hecha", "aria-hidden": "true", children: "\u2713" })), estado[i] === 'dormida' && (_jsx("span", { className: "camino__candado", "aria-hidden": "true", children: "\uD83D\uDD12" }))] }), _jsx("span", { className: "camino__titulo", style: { bottom: alto(i) - 30 }, children: m.titulo })] }, m.id))), misiones.map((_, i) => i > 0 && periodo(i) !== periodo(i - 1) ? (_jsxs("div", { className: `camino__puerta${abierto(periodo(i)) ? '' : ' camino__puerta--cerrada'}`, style: { left: x(i) - (PASO + ENTRE) / 2 }, children: [periodos[periodo(i) - 1]?.fondo && _jsx("img", { src: base + periodos[periodo(i) - 1].fondo, alt: "", loading: "lazy", draggable: false }), _jsxs("strong", { children: ["Periodo ", periodo(i)] }), _jsx("span", { children: etapas[periodo(i) - 1] }), !abierto(periodo(i)) && _jsx("i", { "aria-hidden": "true", children: "\uD83D\uDD12" })] }, `p${periodo(i)}`)) : null), etapas.slice(ultimo).map((nombre, k) => (_jsxs("div", { className: "camino__cerrada", style: { left: fin + k * 170 }, children: [_jsx("span", { "aria-hidden": "true", children: "\uD83D\uDD12" }), _jsxs("strong", { children: ["Periodo ", k + ultimo + 1] }), nombre, _jsx("small", { children: "Pronto" })] }, nombre))), _jsx("div", { className: `camino__heroe${caminando ? ' camino__heroe--anda' : ''}`, style: {
                                left: x(donde),
                                bottom: `calc(var(--suelo) + ${alto(donde) + 86}px)`,
                            }, children: _jsx("img", { src: base + heroe.imagen, alt: "", draggable: false }) })] }) }), _jsxs("div", { className: "camino__cabeza", children: [_jsx("img", { src: base + territorio.personajes[territorio.guia]?.imagen, alt: "", draggable: false }), _jsx("span", { children: periodos[periodo(donde) - 1]?.nombre ?? territorio.nombre })] }), !hablando && !vestir.abierto && _jsx("div", { className: "utiles", children: vestir.boton }), vestir.panel, dialogo] }));
}
