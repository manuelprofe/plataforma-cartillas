import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Mundo de español: la biblioteca de Renglón. Cada misión es un libro y cada tema, un estante;
// los cuentos llevan tapa ilustrada. Un libro terminado lleva su cinta y el que sigue brilla.
// Los periodos que aún no tienen libros se ven como estantes cerrados al final.
import { useEffect, useLayoutEffect, useRef } from 'react';
import { useProgreso } from '../progreso';
import { estados, porTema, useCelebrarPeriodo, useEntrada, useVestidor } from './comun';
import { sonar } from '../audio';
import './biblioteca.css';
/** Color de la tapa de cada estante, en orden. */
const TAPAS = ['#f08a5d', '#6cc3d5', '#b08bd8', '#f6c445', '#7fc97f', '#ef7aa1', '#8aa1f2'];
export function Biblioteca({ territorio, periodos, heroe, etapas, estelas, accesorios, base, voz, onEntrar, periodoVisto }) {
    const progreso = useProgreso();
    const misiones = territorio.misiones;
    const estado = estados(misiones, progreso, false);
    const siguiente = estado.findIndex((e) => e === 'libre');
    const grupos = porTema(misiones);
    const periodo = (i) => misiones[i]?.periodo ?? 1;
    const numeros = [...new Set(misiones.map((m) => m.periodo ?? 1))];
    const ultimo = numeros[numeros.length - 1] ?? 1;
    const sala = useRef(null);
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
    const guia = territorio.personajes[territorio.guia];
    // Al volver, el estante del libro que sigue queda a la vista.
    useLayoutEffect(() => {
        const pedido = periodoVisto && siguiente >= 0 && periodo(siguiente) !== periodoVisto ? misiones.findIndex((m) => (m.periodo ?? 1) === periodoVisto) : -1;
        const libro = pedido >= 0 ? sala.current?.querySelectorAll('.libro')[pedido] : sala.current?.querySelector('.libro--ahora');
        libro?.scrollIntoView({ block: 'center' });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    // Al terminar un periodo, el guía celebra que se abrió el siguiente.
    useCelebrarPeriodo(misiones, progreso, periodos, decirGuia);
    useEffect(() => {
        if (!Object.keys(progreso.misiones).length) {
            const t = window.setTimeout(() => decirGuia(`¡Hola, soy ${guia?.nombre}! Esta es mi biblioteca: cada libro es un cuento o un juego, así que toca el que brilla.`), 600);
            return () => clearTimeout(t);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const tocar = (i) => {
        if (estado[i] === 'dormida') {
            sonar('intenta');
            decirGuia(periodo(i) > 1 && misiones.every((_, k) => periodo(k) !== periodo(i) || estado[k] === 'dormida')
                ? 'Estos libros se abren cuando termines los del estante de arriba.'
                : 'Este libro todavía duerme, así que primero lee el que está antes en el estante.');
            return;
        }
        abrir(i);
    };
    return (_jsxs("div", { className: "biblioteca", ref: sala, children: [_jsxs("header", { className: "biblioteca__cabeza", children: [_jsx("img", { src: base + guia?.imagen, alt: "", draggable: false }), _jsxs("div", { children: [_jsx("strong", { children: territorio.nombre }), _jsxs("span", { children: ["Periodo 1 \u00B7 ", etapas[0]] })] })] }), numeros.map((p) => (_jsxs("section", { className: "biblioteca__periodo", "aria-label": `Periodo ${p}`, children: [p > 1 && (_jsxs("header", { className: "biblioteca__paisaje", children: [periodos[p - 1]?.fondo && _jsx("img", { src: base + periodos[p - 1].fondo, alt: "", loading: "lazy", draggable: false }), _jsxs("div", { children: [_jsx("strong", { children: periodos[p - 1]?.nombre }), _jsxs("span", { children: ["Periodo ", p, " \u00B7 ", etapas[p - 1]] })] })] })), _jsx("div", { className: "biblioteca__mueble", children: grupos.map((g, k) => periodo(g.indices[0]) !== p ? null : (_jsxs("section", { className: "estante", "aria-label": g.tema === 'repaso' ? 'Repaso' : g.tema, children: [_jsx("h2", { className: "estante__tema", children: g.tema === 'repaso' ? 'Repaso' : g.tema }), _jsx("div", { className: "estante__libros", children: g.indices.map((i) => {
                                        const m = misiones[i];
                                        const cuento = m.plantilla === 'cuento';
                                        return (_jsxs("button", { type: "button", className: `nodo libro libro--${estado[i]}${cuento ? ' libro--cuento' : ''}${i === siguiente ? ' libro--ahora' : ''}`, style: {
                                                ['--tapa']: TAPAS[k % TAPAS.length],
                                            }, onClick: () => tocar(i), "aria-label": m.titulo, children: [_jsx("span", { className: "libro__tapa", children: _jsx("img", { src: base + m.icono, alt: "", draggable: false }) }), _jsx("span", { className: "libro__titulo", children: m.titulo }), estado[i] === 'hecha' && _jsx("span", { className: "libro__cinta", "aria-hidden": "true" }), estado[i] === 'dormida' && (_jsx("span", { className: "libro__candado", "aria-hidden": "true", children: "\uD83D\uDD12" }))] }, m.id));
                                    }) })] }, k))) })] }, p))), _jsx("div", { className: "biblioteca__pronto", children: etapas.slice(ultimo).map((nombre, k) => (_jsxs("div", { className: "estante-cerrado", children: [_jsx("span", { "aria-hidden": "true", children: "\uD83D\uDD12" }), _jsxs("strong", { children: ["Periodo ", k + ultimo + 1] }), nombre, _jsx("small", { children: "Pronto" })] }, nombre))) }), !hablando && !vestir.abierto && _jsx("div", { className: "utiles", children: vestir.boton }), vestir.panel, dialogo] }));
}
