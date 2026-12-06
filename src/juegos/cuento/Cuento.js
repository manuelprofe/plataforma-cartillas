import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Plantilla de juego "cuento vivo" (español, transición a 2.°). Primero se escucha el cuento,
// página por página, con su dibujo y su texto (el texto acompaña: en transición no hace falta
// leerlo). Luego vienen las preguntas de comprensión: quién, qué pasó, en qué orden, qué sintió.
// No contiene cuentos ni preguntas: todo llega del contenido (mision.cuento). En las preguntas
// se puede volver a ver el cuento cuando se quiera; un error nunca quita nada.
import { useEffect, useMemo, useRef, useState } from 'react';
import { CierreMision } from '../CierreMision';
import { decirAyuda } from '../ayuda';
import { mezclar } from '../mezclar';
import { callar, decir, sonar } from '../../audio';
import './cuento.css';
export function Cuento(props) {
    const { mision, base, idiomaVoz, imagenGuia, imagenFiesta, onTerminar, onSalir } = props;
    const paginas = mision.cuento?.paginas ?? [];
    const preguntas = mision.cuento?.preguntas ?? [];
    const [fase, setFase] = useState({ tipo: 'leer', pagina: 0, repaso: false });
    const [indicePregunta, setIndicePregunta] = useState(0);
    const [hablando, setHablando] = useState(false);
    const [errores, setErrores] = useState(0);
    const [cierre, setCierre] = useState(false);
    const esperas = useRef([]);
    const luego = (f, ms) => {
        esperas.current.push(window.setTimeout(f, ms));
    };
    useEffect(() => () => {
        esperas.current.forEach(clearTimeout);
        callar();
    }, []);
    useEffect(() => {
        if (!paginas.length)
            onSalir();
    }, [paginas.length, onSalir]);
    const narrar = (texto) => {
        setHablando(true);
        decir(texto, idiomaVoz, () => setHablando(false));
    };
    // Cada página se cuenta sola al aparecer.
    const pagina = fase.tipo === 'leer' ? paginas[fase.pagina] : undefined;
    useEffect(() => {
        if (!pagina)
            return;
        const t = window.setTimeout(() => narrar(pagina.texto), 450);
        return () => {
            clearTimeout(t);
            callar();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pagina]);
    const pasar = (hacia) => {
        if (fase.tipo !== 'leer')
            return;
        sonar('girar');
        const otra = fase.pagina + hacia;
        if (otra < 0)
            return;
        if (otra < paginas.length) {
            setFase({ ...fase, pagina: otra });
            return;
        }
        callar();
        if (!preguntas.length) {
            sonar('fiesta');
            setCierre(true);
            return;
        }
        if (!fase.repaso)
            decirAyuda(props, 'cuento-preguntas');
        setFase({ tipo: 'pregunta', indice: indicePregunta });
    };
    const siguientePregunta = () => {
        if (indicePregunta + 1 < preguntas.length) {
            setIndicePregunta(indicePregunta + 1);
            setFase({ tipo: 'pregunta', indice: indicePregunta + 1 });
        }
        else {
            sonar('fiesta');
            setCierre(true);
        }
    };
    const repasar = () => {
        sonar('toque');
        callar();
        setFase({ tipo: 'leer', pagina: 0, repaso: true });
    };
    const total = paginas.length + preguntas.length;
    const hecho = fase.tipo === 'leer' ? (fase.repaso ? paginas.length + indicePregunta : fase.pagina) : paginas.length + fase.indice;
    return (_jsxs("div", { className: "mision cuento", children: [_jsxs("header", { className: "mision__barra", children: [_jsx("button", { type: "button", className: "boton-salir", onClick: onSalir, "aria-label": "Volver al mapa", children: "\u2715" }), !cierre && (_jsx("div", { className: "puntos", "aria-hidden": "true", children: Array.from({ length: total }, (_, i) => (_jsx("span", { className: `punto${i < hecho ? ' punto--hecho' : i === hecho ? ' punto--ahora' : ''}` }, i))) })), !cierre && fase.tipo === 'pregunta' && (_jsx("button", { type: "button", className: "cuento__repasar", onClick: repasar, "aria-label": "Ver el cuento otra vez", children: "\uD83D\uDCD6" }))] }), !cierre && pagina && fase.tipo === 'leer' && (_jsxs("main", { className: "cuento__pagina", children: [_jsx("button", { type: "button", className: "cuento__dibujo", onClick: () => narrar(pagina.texto), "aria-label": "Escuchar la p\u00E1gina otra vez", children: _jsx("img", { src: base + pagina.imagen, alt: "", draggable: false }) }), _jsx("p", { className: "cuento__texto", lang: idiomaVoz, children: pagina.texto }), _jsxs("div", { className: "cuento__pasar", children: [_jsx("button", { type: "button", className: "cuento__boton", onClick: () => pasar(-1), disabled: fase.pagina === 0, "aria-label": "P\u00E1gina anterior", children: "\u25C0" }), _jsx("button", { type: "button", className: `cuento__boton cuento__boton--seguir${hablando ? '' : ' cuento__boton--listo'}`, onClick: () => pasar(1), "aria-label": "P\u00E1gina siguiente", children: "\u25B6" })] })] }, fase.pagina)), !cierre && fase.tipo === 'pregunta' && (_jsx(Pregunta, { pregunta: preguntas[fase.indice], props: props, base: base, idiomaVoz: idiomaVoz, imagenGuia: imagenGuia, alFallar: () => setErrores((n) => n + 1), alTerminar: () => luego(siguientePregunta, 1500) }, fase.indice)), cierre && _jsx(CierreMision, { mision: mision, errores: errores, base: base, imagenFiesta: imagenFiesta, alRegistrar: () => { }, onTerminar: onTerminar })] }));
}
function Pregunta({ pregunta, props, base, idiomaVoz, imagenGuia, alFallar, alTerminar }) {
    const [fallos, setFallos] = useState(0);
    const [bien, setBien] = useState(false);
    const [elegida, setElegida] = useState(null);
    const [orden, setOrden] = useState([]);
    // Ordenar: las imágenes se muestran revueltas (nunca en el orden correcto).
    const revueltas = useMemo(() => {
        if (pregunta.tipo !== 'ordenar')
            return [];
        const indices = pregunta.imagenes.map((_, i) => i);
        let r = mezclar(indices);
        for (let i = 0; i < 5 && r.every((v, j) => v === j); i++)
            r = mezclar(indices);
        return r;
    }, [pregunta]);
    useEffect(() => {
        const t = window.setTimeout(() => decir(pregunta.dice, idiomaVoz), 1200);
        return () => clearTimeout(t);
    }, [pregunta, idiomaVoz]);
    const acertar = () => {
        sonar('acierto');
        setBien(true);
        if (pregunta.bien)
            decir(pregunta.bien, idiomaVoz);
        alTerminar();
    };
    const fallar = (despues) => {
        sonar('intenta');
        alFallar();
        setFallos((n) => n + 1);
        decirAyuda(props, 'cuento-otra-vez', () => {
            despues?.();
            decir(pregunta.dice, idiomaVoz);
        });
    };
    const elegir = (i) => {
        if (bien || pregunta.tipo !== 'elegir')
            return;
        setElegida(i);
        if (i === pregunta.correcta)
            acertar();
        else
            fallar(() => setElegida(null));
    };
    const tocarParaOrdenar = (i) => {
        if (bien || pregunta.tipo !== 'ordenar')
            return;
        if (orden.includes(i)) {
            sonar('toque');
            setOrden(orden.filter((o) => o !== i));
            return;
        }
        sonar('toque');
        const nuevo = [...orden, i];
        setOrden(nuevo);
        if (nuevo.length < pregunta.imagenes.length)
            return;
        if (nuevo.every((v, j) => v === j))
            acertar();
        else
            fallar(() => setOrden([]));
    };
    return (_jsxs("main", { className: "cuento__pregunta", children: [_jsxs("button", { type: "button", className: "oir oir--chico", onClick: () => decir(pregunta.dice, idiomaVoz), "aria-label": "Escuchar la pregunta otra vez", children: [_jsx("img", { src: base + imagenGuia, alt: "", width: "72", height: "58", draggable: false }), _jsx("span", { className: "oir__onda", "aria-hidden": "true", children: "\uD83D\uDD0A" })] }), _jsx("p", { className: "cuento__dice", lang: idiomaVoz, children: pregunta.dice }), pregunta.tipo === 'elegir' && (_jsx("div", { className: "cuento__opciones", children: pregunta.opciones.map((o, i) => (_jsxs("button", { type: "button", className: `cuento__opcion${bien && i === pregunta.correcta ? ' cuento__opcion--bien' : ''}${elegida === i && !bien ? ' cuento__opcion--no' : ''}${fallos >= 2 && !bien && i === pregunta.correcta ? ' cuento__opcion--pista' : ''}`, onClick: () => elegir(i), "aria-label": o.texto ?? `Opción ${i + 1}`, children: [_jsx("img", { src: base + o.imagen, alt: "", draggable: false }), o.texto && _jsx("span", { children: o.texto })] }, i))) })), pregunta.tipo === 'ordenar' && (_jsx("div", { className: "cuento__ordenar", children: revueltas.map((i) => {
                    const puesto = orden.indexOf(i);
                    return (_jsxs("button", { type: "button", className: `cuento__escena${puesto >= 0 ? ' cuento__escena--puesta' : ''}${bien ? ' cuento__opcion--bien' : ''}${fallos >= 2 && !bien && puesto < 0 && i === orden.length ? ' cuento__opcion--pista' : ''}`, onClick: () => tocarParaOrdenar(i), "aria-label": puesto >= 0 ? `Puesta en el lugar ${puesto + 1}` : 'Escena del cuento', children: [_jsx("img", { src: base + pregunta.imagenes[i], alt: "", draggable: false }), puesto >= 0 && _jsx("span", { className: "cuento__numero", children: puesto + 1 })] }, i));
                }) }))] }));
}
