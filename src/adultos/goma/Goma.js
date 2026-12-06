import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Goma acompaña al docente: la frase o el tip del día en Inicio y "Pregúntale a Goma", una guía de
// preguntas en árbol (cada respuesta ofrece las siguientes) con buscador y sugerencias según la
// pantalla. El contenido vive en public/goma/guia.json, aparte del código: se amplía sin programar
// y más adelante puede alimentar un asistente con IA.
import { useEffect, useMemo, useRef, useState } from 'react';
import './goma.css';
import { dibujo } from '../../marca';
import { navegar, useRuta } from '../../navegacion';
import { hoyCo } from '../docente';
let guia = null;
const cargarGuia = () => (guia ?? (guia = fetch(`${import.meta.env.BASE_URL}goma/guia.json`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .catch((e) => {
    guia = null;
    throw e;
})));
function useGuia() {
    const [g, setG] = useState(null);
    useEffect(() => {
        let vivo = true;
        cargarGuia().then((x) => vivo && setG(x), () => undefined);
        return () => {
            vivo = false;
        };
    }, []);
    return g;
}
const sinTildes = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/** Preguntas que coinciden con lo escrito, de la más a la menos parecida. */
export function buscar(g, texto) {
    // Raíz sencilla: "tímidos" encuentra "tímido" y "planeaciones" encuentra "planeación".
    const palabras = sinTildes(texto)
        .split(/[^a-z0-9ñ]+/)
        .filter((p) => p.length > 2)
        .map((p) => (p.length > 5 ? p.replace(/(es|s)$/, '') : p));
    if (!palabras.length)
        return [];
    return Object.entries(g.nodos)
        .map(([id, n]) => {
        const claves = sinTildes(n.palabras.join(' '));
        const pregunta = sinTildes(n.pregunta);
        const respuesta = sinTildes(n.respuesta.join(' '));
        const puntos = palabras.reduce((a, p) => a + (claves.includes(p) ? 3 : 0) + (pregunta.includes(p) ? 2 : 0) + (respuesta.includes(p) ? 1 : 0), 0);
        return { id, puntos };
    })
        .filter((x) => x.puntos > 0)
        .sort((a, b) => b.puntos - a.puntos)
        .slice(0, 6)
        .map((x) => x.id);
}
// ---------------------------------------------------------------- Frase del día
export function FraseDelDia() {
    const g = useGuia();
    if (!g?.frases.length)
        return null;
    const dia = Math.floor(Date.parse(`${hoyCo()}T00:00:00Z`) / 86400000);
    const f = g.frases[dia % g.frases.length];
    return (_jsxs("aside", { className: "frase-goma", "aria-label": f.tipo === 'tip' ? 'Tip de hoy' : 'Frase de hoy', children: [_jsx("img", { src: dibujo('goma-saludar'), alt: "", width: "40", height: "51" }), _jsxs("p", { children: [_jsx("span", { className: "frase-goma__tipo", children: f.tipo === 'tip' ? 'Tip de hoy' : 'Frase de hoy' }), f.texto] })] }));
}
// ---------------------------------------------------------------- Pregúntale a Goma
export function GomaGuia() {
    const [abierta, setAbierta] = useState(false);
    const boton = useRef(null);
    return (_jsxs(_Fragment, { children: [_jsxs("button", { ref: boton, type: "button", className: "goma-boton no-imprimir", "aria-expanded": abierta, "aria-controls": "goma-guia", onClick: () => setAbierta(!abierta), children: [_jsx("img", { src: dibujo('goma-senalar'), alt: "", width: "34", height: "43" }), _jsx("span", { children: "Preg\u00FAntale a Goma" })] }), abierta && _jsx(Ventana, { cerrar: () => { setAbierta(false); boton.current?.focus(); } })] }));
}
function Ventana({ cerrar }) {
    const g = useGuia();
    const ruta = useRuta();
    const [pila, setPila] = useState([]);
    const [tema, setTema] = useState();
    const [texto, setTexto] = useState('');
    const caja = useRef(null);
    useEffect(() => {
        caja.current?.focus();
        const tecla = (e) => e.key === 'Escape' && cerrar();
        document.addEventListener('keydown', tecla);
        return () => document.removeEventListener('keydown', tecla);
    }, [cerrar]);
    useEffect(() => {
        const cuerpo = caja.current?.querySelector('.goma-guia__cuerpo');
        if (cuerpo)
            cuerpo.scrollTop = 0;
    }, [pila, tema]);
    const actual = pila[pila.length - 1];
    const resultados = useMemo(() => (g && texto ? buscar(g, texto) : []), [g, texto]);
    const deAqui = useMemo(() => {
        if (!g)
            return [];
        // La pantalla más específica primero ("/docente/grupos" antes que "/docente").
        const largo = (n) => Math.max(0, ...(n.pantallas ?? []).filter((p) => ruta === p || ruta.startsWith(`${p}/`)).map((p) => p.length));
        return Object.entries(g.nodos)
            .map(([id, n]) => ({ id, l: largo(n) }))
            .filter((x) => x.l > 0)
            .sort((a, b) => b.l - a.l)
            .slice(0, 3)
            .map((x) => x.id);
    }, [g, ruta]);
    const abrir = (id) => {
        setPila((p) => [...p, id]);
        setTexto('');
    };
    const Lista = ({ ids }) => (_jsx("ul", { className: "goma-preguntas", children: ids.map((id) => (_jsx("li", { children: _jsx("button", { type: "button", onClick: () => abrir(id), children: g.nodos[id].pregunta }) }, id))) }));
    const nodo = actual && g ? g.nodos[actual] : undefined;
    const temaActual = g?.temas.find((t) => t.id === tema);
    return (_jsxs("div", { className: "goma-guia", id: "goma-guia", role: "dialog", "aria-modal": "false", "aria-label": "Preg\u00FAntale a Goma", tabIndex: -1, ref: caja, children: [_jsxs("div", { className: "goma-guia__cabeza", children: [_jsx("img", { src: dibujo('goma-saludar'), alt: "", width: "36", height: "46" }), _jsxs("div", { children: [_jsx("p", { className: "goma-guia__titulo", children: "Preg\u00FAntale a Goma" }), _jsx("p", { className: "meta", children: "Dudas de la plataforma y consejos para la clase" })] }), _jsx("button", { type: "button", className: "boton boton--texto goma-guia__cerrar", onClick: cerrar, "aria-label": "Cerrar", children: "\u2715" })] }), _jsx("div", { className: "goma-guia__buscar", children: _jsx("input", { type: "search", value: texto, placeholder: "Escriba su duda: imprimir, t\u00EDmidos, nota\u2026", "aria-label": "Buscar una pregunta", onChange: (e) => setTexto(e.target.value) }) }), _jsx("div", { className: "goma-guia__cuerpo", children: !g ? (_jsx("p", { className: "meta", children: "Cargando\u2026" })) : texto ? (resultados.length ? (_jsx(Lista, { ids: resultados })) : (_jsx("p", { className: "meta", children: "No encontr\u00E9 esa pregunta, as\u00ED que pruebe con otra palabra o elija un tema." }))) : nodo ? (_jsxs("article", { className: "goma-respuesta", children: [_jsx("button", { type: "button", className: "boton boton--texto goma-volver", onClick: () => setPila((p) => p.slice(0, -1)), children: "\u2190 Volver" }), _jsx("h3", { children: nodo.pregunta }), nodo.respuesta.map((p, i) => (_jsx("p", { children: p }, i))), nodo.ir && (_jsx("button", { type: "button", className: "boton boton--primario", onClick: () => { navegar(nodo.ir.ruta); cerrar(); }, children: nodo.ir.etiqueta })), nodo.siguientes.length > 0 && (_jsxs(_Fragment, { children: [_jsx("p", { className: "goma-guia__sub", children: "Tambi\u00E9n le puede servir" }), _jsx(Lista, { ids: nodo.siguientes })] }))] })) : temaActual ? (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "boton boton--texto goma-volver", onClick: () => setTema(undefined), children: "\u2190 Temas" }), _jsx("p", { className: "goma-guia__sub", children: temaActual.nombre }), _jsx(Lista, { ids: temaActual.inicio })] })) : (_jsxs(_Fragment, { children: [deAqui.length > 0 && (_jsxs(_Fragment, { children: [_jsx("p", { className: "goma-guia__sub", children: "Para esta pantalla" }), _jsx(Lista, { ids: deAqui })] })), _jsx("p", { className: "goma-guia__sub", children: "Temas" }), _jsx("div", { className: "goma-temas", children: g.temas.map((t) => (_jsx("button", { type: "button", onClick: () => setTema(t.id), children: t.nombre }, t.id))) })] })) })] }));
}
