import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Plantilla de juego "contar y tocar". No contiene números ni objetos: cada ronda llega del
// contenido (mision.contar). Aparecen varios objetos iguales, la voz pide una cantidad y el niño
// toca esa cantidad; cada toque se cuenta en voz alta. Toca otra vez un objeto para soltarlo.
// Al tocar ✓ con otra cantidad no se pierde nada: la voz cuenta lo marcado, el guía anima y
// la ronda sigue; al segundo intento se marcan con brillo los que hacen falta.
import { useEffect, useRef, useState } from 'react';
import { CierreMision } from './CierreMision';
import { decirAyuda } from './ayuda';
import { callar, decir, sonar } from '../audio';
import './contar.css';
// Un leve giro a cada objeto, siempre el mismo, para que no parezcan una tabla.
const GIROS = [-6, 4, -2, 7, -5, 3, -8, 5, -3, 6, -4, 2];
export function ContarToca(props) {
    const { mision, base, idiomaVoz, imagenGuia, imagenFiesta, onTerminar, onSalir } = props;
    const rondas = mision.contar?.rondas ?? [];
    const numeros = mision.contar?.numeros ?? [];
    const [indice, setIndice] = useState(0);
    const [marcados, setMarcados] = useState([]);
    const [fallos, setFallos] = useState(0);
    const [errores, setErrores] = useState(0);
    const [resuelta, setResuelta] = useState(false);
    const [cierre, setCierre] = useState(false);
    const esperas = useRef([]);
    const ronda = rondas[indice];
    const luego = (f, ms) => {
        esperas.current.push(window.setTimeout(f, ms));
    };
    useEffect(() => () => {
        esperas.current.forEach(clearTimeout);
        callar();
    }, []);
    // Sin rondas en el contenido no hay juego: se vuelve al mapa.
    useEffect(() => {
        if (!rondas.length)
            onSalir();
    }, [rondas.length, onSalir]);
    // Cada ronda empieza limpia y la voz dice qué contar.
    useEffect(() => {
        if (cierre || !ronda)
            return;
        setMarcados([]);
        setFallos(0);
        setResuelta(false);
        const t = window.setTimeout(() => decir(ronda.dice, idiomaVoz), 400);
        return () => clearTimeout(t);
    }, [indice, cierre, ronda, idiomaVoz]);
    if (!ronda)
        return null;
    const repetir = () => {
        sonar('toque');
        decir(ronda.dice, idiomaVoz);
    };
    const tocar = (i) => {
        if (resuelta)
            return;
        if (marcados.includes(i)) {
            sonar('toque');
            setMarcados(marcados.filter((m) => m !== i));
            return;
        }
        const nuevos = [...marcados, i];
        setMarcados(nuevos);
        sonar('toque');
        const palabra = numeros[nuevos.length - 1];
        if (palabra)
            decir(palabra, idiomaVoz);
    };
    const listo = () => {
        if (resuelta || !marcados.length)
            return;
        if (marcados.length === ronda.cantidad) {
            sonar('acierto');
            setResuelta(true);
            luego(() => {
                if (indice + 1 < rondas.length)
                    setIndice(indice + 1);
                else {
                    sonar('fiesta');
                    setCierre(true);
                }
            }, 1400);
            return;
        }
        sonar('intenta');
        setErrores(errores + 1);
        const otra = fallos + 1;
        setFallos(otra);
        // Al segundo intento se muestran los que hacen falta, empezando de cero.
        if (otra >= 2)
            setMarcados([]);
        const contados = otra >= 2 ? '' : numeros.slice(0, marcados.length).join(', ');
        const despues = () => decirAyuda(props, 'contar-otra-vez', () => decir(ronda.dice, idiomaVoz));
        if (contados)
            decir(contados, idiomaVoz, despues);
        else
            despues();
    };
    const pista = fallos >= 2 && !resuelta;
    const grande = ronda.total <= 6;
    return (_jsxs("div", { className: "mision", children: [_jsxs("header", { className: "mision__barra", children: [_jsx("button", { type: "button", className: "boton-salir", onClick: onSalir, "aria-label": "Volver al mapa", children: "\u2715" }), !cierre && (_jsx("div", { className: "puntos", "aria-hidden": "true", children: rondas.map((_, i) => (_jsx("span", { className: `punto${i < indice ? ' punto--hecho' : i === indice ? ' punto--ahora' : ''}` }, i))) }))] }), !cierre && (_jsxs("main", { className: "contar", children: [_jsxs("button", { type: "button", className: "oir contar__oir", onClick: repetir, "aria-label": "Escuchar otra vez", children: [_jsx("img", { src: base + imagenGuia, alt: "", width: "96", height: "76", draggable: false }), _jsx("span", { className: "oir__onda", "aria-hidden": "true", children: "\uD83D\uDD0A" })] }), _jsx("div", { className: `contar__mesa${grande ? ' contar__mesa--grande' : ''}`, children: Array.from({ length: ronda.total }, (_, i) => {
                            const orden = marcados.indexOf(i);
                            const marcado = orden >= 0;
                            return (_jsxs("button", { type: "button", className: `contar__objeto${marcado ? ' contar__objeto--marcado' : ''}${pista && i < ronda.cantidad ? ' contar__objeto--pista' : ''}${resuelta && marcado ? ' contar__objeto--bien' : ''}`, style: { ['--giro']: `${GIROS[i % GIROS.length]}deg` }, onClick: () => tocar(i), "aria-pressed": marcado, "aria-label": `Objeto ${i + 1}`, children: [_jsx("img", { src: base + ronda.objeto, alt: "", draggable: false }), marcado && (_jsx("span", { className: "contar__cuenta", "aria-hidden": "true", children: orden + 1 }))] }, i));
                        }) }, indice), _jsx("button", { type: "button", className: `contar__listo${resuelta ? ' contar__listo--bien' : ''}`, onClick: listo, disabled: !marcados.length || resuelta, "aria-label": "Listo", children: "\u2713" })] })), cierre && _jsx(CierreMision, { mision: mision, errores: errores, base: base, imagenFiesta: imagenFiesta, alRegistrar: () => { }, onTerminar: onTerminar })] }));
}
