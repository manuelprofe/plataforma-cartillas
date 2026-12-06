import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Plantilla "Di y brilla" (Speak & Shine): el niño escucha la palabra y la dice.
// No contiene vocabulario: recibe las palabras de la misión.
// Se premia el intento (regla 6): cualquier cosa que diga cuenta y nunca se marca un error.
// Lo que oye el reconocedor no cuenta como tropiezo (falla con voces de niños y con ruido):
// solo lo que escribe y no le sale queda para repasar.
// Si no hay micrófono, puede escribirla o decirla en voz alta y tocar la mano.
// Sirve en inglés (escuchar y repetir) y en español; con `mision.leer` es lectura en voz alta:
// la palabra se ve escrita desde el principio y la voz solo la dice si el niño toca la carta.
import { useEffect, useRef, useState } from 'react';
import { anotarPractica } from '../progreso';
import { callar, decir, sonar } from '../audio';
import { comparaEscrito, escuchar, hayMicrofono, lengua, palabraMeta, seOyo } from '../escuchar';
import { CierreMision } from './CierreMision';
import { mezclar } from './mezclar';
const RONDAS = 5;
export function DiBrilla({ mision, base, idiomaVoz, imagenFiesta, onTerminar, onSalir }) {
    const [rondas] = useState(() => mezclar(mision.palabras).slice(0, RONDAS));
    const [indice, setIndice] = useState(0);
    const [estado, setEstado] = useState('listo');
    // El micrófono falló solo en esta ronda (red, otro programa usándolo...): la siguiente lo ofrece de nuevo.
    const [sinMicroAhora, setSinMicroAhora] = useState(false);
    const [escrito, setEscrito] = useState('');
    // Palabras que le costaron al escribirlas ('casi' u 'otra'). La voz nunca entra aquí.
    const [costaron, setCostaron] = useState([]);
    // Palabras que brillaron: solo estas pueden salir de la lista de repaso.
    const [salieron, setSalieron] = useState([]);
    const [fin, setFin] = useState(false);
    const cancelar = useRef(() => { });
    const campo = useRef(null);
    const esperas = useRef([]);
    const luego = (f, ms) => {
        const t = window.setTimeout(f, ms);
        esperas.current.push(t);
        return t;
    };
    const limpiarEsperas = () => {
        esperas.current.forEach(clearTimeout);
        esperas.current = [];
    };
    // Calla todo lo pendiente: voz que iba a sonar, voz sonando y micrófono abierto.
    const detener = () => {
        limpiarEsperas();
        cancelar.current();
        cancelar.current = () => { };
        callar();
    };
    // hayMicrofono() se consulta en cada render: si el permiso se negó, deja de ofrecerse.
    const micro = hayMicrofono() && !sinMicroAhora;
    const palabra = rondas[indice];
    const idioma = lengua(idiomaVoz);
    // Lo que se dice o se lee: la palabra en el idioma de la voz de la cartilla.
    const meta = palabra ? palabraMeta(palabra, idiomaVoz) : '';
    const leer = Boolean(mision.leer);
    // Después de intentarlo una vez, ya puede seguir.
    const intento = estado !== 'listo' && estado !== 'escuchando' && estado !== 'silencio' && estado !== 'escribir';
    // Después del intento se revela cómo se escribe, como modelo.
    const mostrarEscrita = intento || leer;
    useEffect(() => detener, []);
    useEffect(() => {
        if (fin || !palabra)
            return;
        // Para leer, la voz no se adelanta: el niño lee primero.
        if (leer)
            return;
        // Si el contenido trae la frase completa ("It's three o'clock."), se dice como modelo.
        const t = luego(() => decir(palabra.frase ?? meta, idiomaVoz), 400);
        return () => clearTimeout(t);
    }, [indice, fin, palabra, idiomaVoz]);
    useEffect(() => {
        if (estado === 'escribir')
            campo.current?.focus();
    }, [estado]);
    const costo = () => {
        if (!costaron.includes(palabra.en))
            setCostaron([...costaron, palabra.en]);
    };
    const brillar = () => {
        sonar('acierto');
        setEstado('brilla');
        setSalieron((s) => (s.includes(palabra.en) ? s : [...s, palabra.en]));
    };
    const oir = () => {
        // Si el micrófono está abierto, se cierra antes de hablar: así no se oye a sí mismo.
        if (estado === 'escuchando') {
            detener();
            setEstado('listo');
        }
        sonar('toque');
        decir(meta, idiomaVoz);
    };
    const hablar = () => {
        if (estado === 'escuchando')
            return;
        // Nada de voz sintética mientras escucha: ni la palabra pendiente ni la que está sonando.
        detener();
        sonar('toque');
        setEstado('escuchando');
        cancelar.current = escuchar(idiomaVoz, (r) => {
            cancelar.current = () => { };
            if (r.tipo === 'sin-micro') {
                // Sin micrófono en esta ronda: se ofrece la mano o escribir, sin decirle nada técnico.
                sonar('salto');
                setSinMicroAhora(true);
                setEstado('listo');
            }
            else if (r.tipo === 'silencio') {
                sonar('salto');
                setEstado('silencio');
            }
            else if (seOyo(r.frases, palabra, idiomaVoz)) {
                brillar();
            }
            else {
                // Dijo algo: se celebra el intento y se le vuelve a modelar la palabra.
                // No cuenta como tropiezo: el reconocedor se equivoca con niños y con ruido.
                sonar('salto');
                setEstado('intento');
                luego(() => decir(meta, idiomaVoz), 600);
            }
        });
    };
    const loDije = () => brillar();
    const revisarEscrito = (e) => {
        e.preventDefault();
        const r = comparaEscrito(escrito, meta, idiomaVoz);
        if (r === 'otra' && !escrito.trim())
            return;
        detener();
        if (r === 'bien')
            brillar();
        else {
            sonar('salto');
            costo();
            setEstado(r);
        }
        decir(meta, idiomaVoz);
    };
    const seguir = () => {
        detener();
        sonar('toque');
        setEscrito('');
        setEstado('listo');
        setSinMicroAhora(false);
        if (indice + 1 < rondas.length)
            setIndice(indice + 1);
        else {
            sonar('fiesta');
            setFin(true);
        }
    };
    return (_jsxs("div", { className: "mision", children: [_jsxs("header", { className: "mision__barra", children: [_jsx("button", { type: "button", className: "boton-salir", onClick: () => { detener(); onSalir(); }, "aria-label": "Volver al mapa", children: "\u2715" }), !fin && (_jsx("div", { className: "puntos", "aria-hidden": "true", children: rondas.map((p, i) => (_jsx("span", { className: `punto${i < indice ? ' punto--hecho' : i === indice ? ' punto--ahora' : ''}` }, p.en))) }))] }), !fin && palabra && (_jsxs("main", { className: `decir decir--${estado}`, children: [_jsxs("button", { type: "button", className: "carta-grande decir__carta", onClick: oir, "aria-label": mostrarEscrita ? `Escuchar ${meta}` : 'Escuchar la palabra', children: [_jsx("img", { src: base + palabra.icono, alt: "", width: "150", height: "150", draggable: false }), mostrarEscrita || !palabra.pronuncia ? (_jsx("strong", { lang: idioma, className: leer ? 'decir__leer' : undefined, children: meta })) : (_jsx("strong", { className: "decir__suena", children: palabra.pronuncia })), idioma === 'en' && _jsx("small", { children: palabra.es }), _jsx("span", { className: "carta-grande__oir", "aria-hidden": "true", children: "\uD83D\uDD0A" }), estado === 'brilla' && _jsx("span", { className: "decir__brillo", "aria-hidden": "true" })] }, palabra.en), _jsxs("div", { className: "decir__eco", "aria-live": "polite", children: [estado === 'brilla' && _jsx("span", { "aria-label": "\u00A1Brilla!", children: "\u2728\u2B50\u2728" }), (estado === 'intento' || estado === 'casi') && _jsx("span", { "aria-label": "\u00A1Buen intento!", children: "\uD83D\uDC4F" }), estado === 'silencio' && _jsx("span", { "aria-label": "No te o\u00ED, int\u00E9ntalo otra vez", children: "\uD83D\uDC42" }), estado === 'otra' && _jsx("span", { "aria-label": "Mira c\u00F3mo se escribe", children: "\uD83D\uDC40" })] }), estado === 'escribir' || estado === 'casi' || estado === 'otra' ? (_jsxs("form", { className: "escribir", onSubmit: revisarEscrito, children: [_jsx("input", { ref: campo, className: "escribir__campo", lang: idioma, value: escrito, onChange: (e) => setEscrito(e.target.value), autoComplete: "off", autoCorrect: "off", autoCapitalize: "off", spellCheck: false, enterKeyHint: "done", maxLength: 30, "aria-label": "Escribe la palabra" }), _jsx("button", { type: "submit", className: "escribir__listo", "aria-label": "Listo", children: "\u2713" })] })) : (_jsxs("div", { className: "decir__botones", children: [micro ? (_jsx("button", { type: "button", className: `microfono${estado === 'escuchando' ? ' es-escuchando' : ''}`, onClick: hablar, "aria-label": leer ? 'Toca y lee la palabra' : 'Toca y di la palabra', children: "\uD83C\uDFA4" })) : (_jsx("button", { type: "button", className: "microfono microfono--mano", onClick: loDije, "aria-label": leer ? 'Ya la leí en voz alta' : 'Ya la dije en voz alta', children: "\uD83D\uDDE3\uFE0F" })), _jsx("button", { type: "button", className: "boton-redondo", onClick: () => {
                                    detener();
                                    sonar('toque');
                                    setEstado('escribir');
                                }, "aria-label": "Escribir la palabra", children: "\u2328\uFE0F" })] })), intento && (_jsx("button", { type: "button", className: "boton-seguir", onClick: seguir, "aria-label": "Siguiente", children: "\u279C" }))] })), fin && (_jsx(CierreMision, { mision: mision, errores: costaron.length, pronuncio: true, base: base, imagenFiesta: imagenFiesta, alRegistrar: () => anotarPractica(rondas.filter((p) => salieron.includes(p.en) && !costaron.includes(p.en)), rondas.filter((p) => costaron.includes(p.en))), onTerminar: onTerminar }))] }));
}
