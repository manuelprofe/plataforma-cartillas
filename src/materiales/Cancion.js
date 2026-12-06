import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Canción con su letra siempre a la vista (decisión de Manuel: el audio tiene algo de eco, así que
// nunca suena sin letra). La línea que suena se resalta, las que siguen quedan visibles y las
// palabras en inglés van destacadas. Los tiempos vienen de canciones/<tema>.letra.json (paquete).
// No guarda nada: solo reproduce. La usan la pantalla del docente, el telón y la hoja impresa.
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Icono } from '../adultos/Icono';
import { base } from './datos';
const ADELANTO = 0.12; // segundos: la línea se enciende un instante antes de que se oiga
/** Texto de una línea con las palabras en inglés destacadas (insensible a mayúsculas). */
export function resaltar(texto, ingles) {
    if (!ingles.length)
        return texto;
    const rx = new RegExp(`(?<![\\p{L}])(${ingles.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}])`, 'giu');
    return texto.split(rx).map((trozo, i) => (i % 2 ? _jsx("b", { className: "en", children: trozo }, i) : _jsx(Fragment, { children: trozo }, i)));
}
/** `raiz`: carpeta del paquete (con barra final); por omisión, la cartilla que ve el docente. */
export function useCancion(audio, lineas, raiz) {
    const el = useRef(null);
    const [sonando, setSonando] = useState(false);
    const [activo, setActivo] = useState(-1);
    const [despacio, setDespacio] = useState(false);
    const [duracion, setDuracion] = useState(0);
    const [tiempo, setTiempo] = useState(0);
    const lineasRef = useRef(lineas);
    lineasRef.current = lineas;
    const calcular = () => {
        const a = el.current;
        if (!a)
            return;
        const t = a.currentTime + ADELANTO;
        let idx = -1;
        for (let i = 0; i < lineasRef.current.length; i++)
            if (lineasRef.current[i].t <= t)
                idx = i;
        setActivo((previo) => (previo === idx ? previo : idx));
        setTiempo(a.currentTime);
    };
    useEffect(() => {
        const a = new Audio((raiz ?? base()) + audio);
        a.preload = 'metadata';
        el.current = a;
        const alPlay = () => setSonando(true);
        const alPausa = () => setSonando(false);
        const alFin = () => {
            setSonando(false);
            setActivo(-1);
            setTiempo(0);
        };
        a.addEventListener('play', alPlay);
        a.addEventListener('pause', alPausa);
        a.addEventListener('ended', alFin);
        a.addEventListener('seeked', calcular);
        a.addEventListener('timeupdate', calcular);
        a.addEventListener('loadedmetadata', () => setDuracion(a.duration));
        return () => {
            a.pause();
            a.removeAttribute('src');
            el.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [audio, raiz]);
    // Mientras suena se mira el reloj en cada cuadro: timeupdate solo avisa unas cuatro veces por segundo.
    useEffect(() => {
        if (!sonando)
            return;
        let id = 0;
        const vuelta = () => {
            calcular();
            id = window.requestAnimationFrame(vuelta);
        };
        id = window.requestAnimationFrame(vuelta);
        return () => window.cancelAnimationFrame(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sonando]);
    const reproducir = () => {
        const a = el.current;
        if (!a)
            return;
        a.playbackRate = despacio ? 0.8 : 1;
        void a.play().catch(() => setSonando(false));
    };
    return {
        sonando,
        activo,
        despacio,
        duracion,
        tiempo,
        alternar: () => (sonando ? el.current?.pause() : reproducir()),
        desdeInicio: () => {
            if (el.current)
                el.current.currentTime = 0;
            reproducir();
        },
        ir: (i) => {
            const a = el.current;
            if (!a)
                return;
            a.currentTime = Math.max(0, lineasRef.current[Math.max(0, Math.min(i, lineasRef.current.length - 1))].t - 0.05);
            reproducir();
        },
        alternarDespacio: () => {
            setDespacio((d) => {
                if (el.current)
                    el.current.playbackRate = d ? 1 : 0.8;
                return !d;
            });
        },
    };
}
const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Lista de la letra: cada línea es un botón que lleva la canción a ese punto. */
export function Letra({ lineas, ingles, activo, sonando, alElegir }) {
    const caja = useRef(null);
    useEffect(() => {
        const c = caja.current;
        const li = c?.querySelector('[aria-current="true"]')?.parentElement;
        if (!c || !li || !sonando)
            return;
        c.scrollTo({ top: li.offsetTop - c.clientHeight / 3, behavior: reducido() ? 'auto' : 'smooth' });
    }, [activo, sonando]);
    return (_jsx("ol", { className: "letra", ref: caja, "aria-label": "Letra de la canci\u00F3n", children: lineas.map((l, i) => (_jsxs(Fragment, { children: [(i === 0 || lineas[i - 1].seccion !== l.seccion) && _jsx("li", { className: "letra__seccion", "aria-hidden": "true", children: l.seccion }), _jsx("li", { children: _jsx("button", { type: "button", className: `letra__linea${i === activo ? ' letra__linea--suena' : ''}${i < activo ? ' letra__linea--paso' : ''}`, "aria-current": i === activo ? 'true' : undefined, onClick: () => alElegir(i), children: resaltar(l.texto, ingles) }) })] }, i))) }));
}
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/** Pantalla del docente: reproductor y letra a la vez. */
export function CancionPantalla({ audio, ingles, lineas }) {
    const c = useCancion(audio, lineas);
    return (_jsxs("div", { className: "cancion", children: [_jsxs("div", { className: "cancion__control", children: [_jsxs("button", { type: "button", className: "boton boton--primario", onClick: c.alternar, children: [_jsx(Icono, { nombre: c.sonando ? 'pausa' : 'reproducir' }), c.sonando ? 'Pausar' : c.tiempo > 0 ? 'Seguir' : 'Escuchar'] }), _jsx("button", { type: "button", className: "boton", onClick: c.desdeInicio, children: "Desde el inicio" }), _jsxs("button", { type: "button", className: "boton", "aria-pressed": c.despacio, onClick: c.alternarDespacio, children: [_jsx(Icono, { nombre: "despacio" }), "Despacio"] }), _jsxs("span", { className: "meta cancion__tiempo", children: [mmss(c.tiempo), c.duracion ? ` de ${mmss(c.duracion)}` : ''] })] }), _jsx(Letra, { lineas: lineas, ingles: ingles, activo: c.activo, sonando: c.sonando, alElegir: c.ir })] }));
}
/** Hoja impresa: la letra completa con sus secciones y las palabras en inglés en negrita. */
export function LetraImpresa({ ingles, lineas }) {
    const secciones = [];
    for (const l of lineas) {
        const ult = secciones[secciones.length - 1];
        if (ult && ult.nombre === l.seccion)
            ult.lineas.push(l.texto);
        else
            secciones.push({ nombre: l.seccion, lineas: [l.texto] });
    }
    const todas = useMemo(() => secciones, [lineas]); // eslint-disable-line react-hooks/exhaustive-deps
    return (_jsx("div", { className: "letra-imp", children: todas.map((s, i) => (_jsxs("section", { children: [_jsx("h3", { children: s.nombre }), s.lineas.map((t, k) => (_jsx("p", { children: resaltar(t, ingles) }, k)))] }, i))) }));
}
