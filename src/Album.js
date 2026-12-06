import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Álbum del explorador: las palabras que el niño encontró en el mundo, para
// volver a escucharlas, y las palabras de las misiones que conviene repasar porque
// costaron un poco. Las estelas viven en el vestidor (son del personaje).
// También guarda los "Recuerdos": las cinemáticas que ya vio, para volver a verlas.
import { useState } from 'react';
import { decir, sonar } from './audio';
export function Album({ palabras, repasar, total, recuerdos, sinVideo, onVerRecuerdo, base, vozIngles, onCerrar }) {
    // Tarjeta que no se pudo abrir: tiembla y muestra una nube en vez de ▶.
    const [dormido, setDormido] = useState(sinVideo);
    const verRecuerdo = (id) => {
        if (!navigator.onLine) {
            sonar('intenta');
            setDormido(null);
            requestAnimationFrame(() => setDormido(id));
            return;
        }
        sonar('toque');
        onVerRecuerdo(id);
    };
    return (_jsx("div", { className: "panel", role: "dialog", "aria-label": "\u00C1lbum de palabras", children: _jsxs("div", { className: "panel__caja panel__caja--album", children: [_jsxs("div", { className: "panel__cabeza", children: [_jsxs("strong", { children: ["\uD83D\uDCD6 ", palabras.length, "/", total] }), _jsx("button", { type: "button", className: "panel__cerrar", onClick: onCerrar, "aria-label": "Cerrar", children: "\u2715" })] }), recuerdos.length > 0 && (_jsxs("div", { className: "recuerdos", role: "group", "aria-label": "Recuerdos", children: [_jsx("span", { className: "repasar__marca", "aria-hidden": "true", children: "\uD83C\uDFAC" }), recuerdos.map((r) => (_jsxs("button", { type: "button", className: `recuerdos__uno${dormido === r.id ? ' es-dormido' : ''}`, onClick: () => verRecuerdo(r.id), "aria-label": `Volver a ver: ${r.titulo}${dormido === r.id ? ' (ahora no se puede, hace falta internet)' : ''}`, children: [r.poster && _jsx("img", { src: base + r.poster, alt: "", width: "54", height: "96", loading: "lazy", draggable: false }), _jsx("span", { className: "recuerdos__ver", "aria-hidden": "true", children: dormido === r.id ? '☁️' : '▶' }), _jsx("small", { children: r.titulo })] }, r.id)))] })), repasar.length > 0 && (_jsxs("div", { className: "repasar", "aria-label": "Para repasar", children: [_jsx("span", { className: "repasar__marca", "aria-hidden": "true", children: "\uD83D\uDD01" }), repasar.map((p) => (_jsxs("button", { type: "button", className: "repasar__una", onClick: () => {
                                sonar('toque');
                                decir(p.en, vozIngles);
                            }, "aria-label": `Repasar ${p.en}`, children: [_jsx("img", { src: base + p.icono, alt: "", width: "44", height: "44", draggable: false }), _jsx("span", { lang: "en", children: p.en })] }, p.en)))] })), palabras.length === 0 ? (_jsx("p", { className: "panel__vacio", children: "\u2726 \uD83E\uDD8B \uD83D\uDC38 \u2192 \uD83D\uDCD6" })) : (_jsx("div", { className: "album", children: palabras.map((p) => (_jsxs("button", { type: "button", className: "album__carta", onClick: () => {
                            sonar('toque');
                            decir(p.en, vozIngles);
                        }, children: [_jsx("img", { src: base + p.icono, alt: "", width: "56", draggable: false }), _jsx("span", { lang: "en", children: p.en }), _jsx("small", { children: p.es })] }, p.en))) }))] }) }));
}
