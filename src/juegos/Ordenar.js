import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Plantilla de juego "ordenar". No contiene números ni cuentos: cada ronda llega del contenido
// (mision.ordenar) con sus tarjetas en el orden correcto, y aquí se revuelven. Sirve para
// ordenar números, secuencias o los sucesos de un relato.
// El niño toca una tarjeta (o la arrastra hasta la fila de arriba): la voz la dice y, si es la
// que sigue, se queda en su puesto. Si no, vuelve a la mesa sin perder nada y el guía anima; al
// segundo intento, la que sigue brilla. Las tarjetas ya puestas se pueden tocar para oírlas.
import { useEffect, useRef, useState } from 'react';
import { CierreMision } from './CierreMision';
import { decirAyuda } from './ayuda';
import { mezclar } from './mezclar';
import { callar, decir, sonar } from '../audio';
import './ordenar.css';
/** Movimiento (px) desde el que un toque se vuelve arrastre. */
const UMBRAL_ARRASTRE = 10;
export function Ordenar(props) {
    const { mision, base, idiomaVoz, imagenGuia, imagenFiesta, onTerminar, onSalir } = props;
    const rondas = mision.ordenar ?? [];
    const [indice, setIndice] = useState(0);
    const ronda = rondas[indice];
    // Posiciones (en el orden correcto) en el orden en que aparecen en la mesa.
    const [mesa, setMesa] = useState([]);
    const [puestas, setPuestas] = useState(0);
    const [fallos, setFallos] = useState(0);
    const [errores, setErrores] = useState(0);
    const [temblando, setTemblando] = useState(null);
    const [cierre, setCierre] = useState(false);
    const esperas = useRef([]);
    const fila = useRef(null);
    const arrastre = useRef(null);
    const luego = (f, ms) => {
        esperas.current.push(window.setTimeout(f, ms));
    };
    useEffect(() => () => {
        esperas.current.forEach(clearTimeout);
        callar();
    }, []);
    useEffect(() => {
        if (!rondas.length)
            onSalir();
    }, [rondas.length, onSalir]);
    // Cada ronda: tarjetas revueltas (nunca ya en orden) y la voz dice qué hacer.
    useEffect(() => {
        if (cierre || !ronda)
            return;
        const n = ronda.tarjetas.length;
        const enOrden = Array.from({ length: n }, (_, i) => i);
        let revuelta = mezclar(enOrden);
        for (let k = 0; k < 5 && n > 1 && revuelta.every((v, i) => v === i); k++)
            revuelta = mezclar(enOrden);
        setMesa(revuelta);
        setPuestas(0);
        setFallos(0);
        const t = window.setTimeout(() => decir(ronda.pide, idiomaVoz), 400);
        return () => clearTimeout(t);
    }, [indice, cierre, ronda, idiomaVoz]);
    if (!ronda)
        return null;
    const n = ronda.tarjetas.length;
    const completa = puestas === n;
    const repetir = () => {
        sonar('toque');
        decir(ronda.pide, idiomaVoz);
    };
    const oir = (t) => {
        sonar('toque');
        decir(t.dice, idiomaVoz);
    };
    const elegir = (i) => {
        if (completa)
            return;
        const t = ronda.tarjetas[i];
        if (i === puestas) {
            sonar('acierto');
            const ahora = puestas + 1;
            setPuestas(ahora);
            setFallos(0);
            if (ahora < n) {
                decir(t.dice, idiomaVoz);
                return;
            }
            // Ronda completa: la voz repite todo en orden y sigue la próxima.
            decir(ronda.tarjetas.map((x) => x.dice).join('. '), idiomaVoz);
            luego(() => {
                if (indice + 1 < rondas.length)
                    setIndice(indice + 1);
                else {
                    sonar('fiesta');
                    setCierre(true);
                }
            }, 1800);
            return;
        }
        sonar('intenta');
        setErrores(errores + 1);
        setFallos(fallos + 1);
        setTemblando(i);
        luego(() => setTemblando(null), 450);
        decir(t.dice, idiomaVoz, () => decirAyuda(props, 'ordenar-otra-vez'));
    };
    // Tocar o arrastrar: si la tarjeta se movió, solo cuenta si se suelta sobre la fila.
    const bajar = (i) => (e) => {
        if (completa)
            return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        arrastre.current = { i, x: e.clientX, y: e.clientY, moviendo: false, el: e.currentTarget };
    };
    const mover = (e) => {
        const a = arrastre.current;
        if (!a)
            return;
        const dx = e.clientX - a.x;
        const dy = e.clientY - a.y;
        if (!a.moviendo && Math.hypot(dx, dy) < UMBRAL_ARRASTRE)
            return;
        a.moviendo = true;
        a.el.classList.add('ordenar__tarjeta--arrastrando');
        a.el.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
    };
    const soltar = (e) => {
        const a = arrastre.current;
        arrastre.current = null;
        if (!a)
            return;
        a.el.classList.remove('ordenar__tarjeta--arrastrando');
        a.el.style.transform = '';
        if (!a.moviendo)
            return elegir(a.i);
        const r = fila.current?.getBoundingClientRect();
        if (r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top - 24 && e.clientY <= r.bottom + 24)
            elegir(a.i);
    };
    const cancelar = () => {
        const a = arrastre.current;
        arrastre.current = null;
        if (!a)
            return;
        a.el.classList.remove('ordenar__tarjeta--arrastrando');
        a.el.style.transform = '';
    };
    const cara = (t) => (_jsxs(_Fragment, { children: [t.icono && _jsx("img", { src: base + t.icono, alt: "", draggable: false }), t.texto && _jsx("strong", { children: t.texto })] }));
    return (_jsxs("div", { className: "mision", children: [_jsxs("header", { className: "mision__barra", children: [_jsx("button", { type: "button", className: "boton-salir", onClick: onSalir, "aria-label": "Volver al mapa", children: "\u2715" }), !cierre && (_jsx("div", { className: "puntos", "aria-hidden": "true", children: rondas.map((_, i) => (_jsx("span", { className: `punto${i < indice ? ' punto--hecho' : i === indice ? ' punto--ahora' : ''}` }, i))) }))] }), !cierre && (_jsxs("main", { className: "ordenar", style: { ['--n']: n }, children: [_jsxs("button", { type: "button", className: "oir ordenar__oir", onClick: repetir, "aria-label": "Escuchar otra vez", children: [_jsx("img", { src: base + imagenGuia, alt: "", width: "96", height: "76", draggable: false }), _jsx("span", { className: "oir__onda", "aria-hidden": "true", children: "\uD83D\uDD0A" })] }), _jsx("ol", { className: `ordenar__fila${completa ? ' ordenar__fila--completa' : ''}`, ref: fila, children: ronda.tarjetas.map((t, i) => (_jsx("li", { className: "ordenar__puesto", children: i < puestas ? (_jsx("button", { type: "button", className: `ordenar__tarjeta ordenar__tarjeta--puesta${t.texto && !t.icono ? ' ordenar__tarjeta--cifra' : ''}`, onClick: () => oir(t), "aria-label": t.dice, children: cara(t) })) : (_jsx("span", { className: "ordenar__hueco", "aria-hidden": "true", children: i + 1 })) }, i))) }), _jsx("div", { className: "ordenar__mesa", children: mesa
                            .filter((i) => i >= puestas)
                            .map((i) => {
                            const t = ronda.tarjetas[i];
                            const pista = fallos >= 2 && i === puestas;
                            return (_jsx("button", { type: "button", className: `ordenar__tarjeta${t.texto && !t.icono ? ' ordenar__tarjeta--cifra' : ''}${temblando === i ? ' ordenar__tarjeta--no' : ''}${pista ? ' ordenar__tarjeta--pista' : ''}`, onPointerDown: bajar(i), onPointerMove: mover, onPointerUp: soltar, onPointerCancel: cancelar, onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), elegir(i)), "aria-label": t.dice, children: cara(t) }, i));
                        }) })] }, indice)), cierre && _jsx(CierreMision, { mision: mision, errores: errores, base: base, imagenFiesta: imagenFiesta, alRegistrar: () => { }, onTerminar: onTerminar })] }));
}
