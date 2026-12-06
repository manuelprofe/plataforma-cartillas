import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Vestidor: el niño toca a su personaje y le pone lo que ha abierto con sus Mission Stars.
// Las calcomanías no se gastan: cada pieza y cada estela se abre al llegar a su número y se
// queda abierta. Qué piezas hay, cómo se llaman y con cuánto se abren lo dice el contenido.
import { Calcomania } from './Calcomania';
import { useState } from 'react';
import { sonar } from './audio';
import { elegirEstela, ponerAccesorio } from './progreso';
import { Figura, accesoriosPuestos } from './Figura';
export function Vestidor({ heroe, accesorios, estelas, estela, estrellas, puestos, vistos, base, alTocarCerrada, onCerrar }) {
    // Ficha que tiembla porque todavía está cerrada, y contador para que el héroe celebre cada cambio.
    const [tiembla, setTiembla] = useState(null);
    const [cambios, setCambios] = useState(0);
    const cerrada = (id) => {
        sonar('intenta');
        setTiembla(id);
        alTocarCerrada();
    };
    const tocarPieza = (a) => {
        if (estrellas < a.estrellas)
            return cerrada(a.id);
        if (puestos[a.ranura] === a.id) {
            sonar('volver');
            ponerAccesorio(a.ranura, undefined);
            return;
        }
        sonar(vistos.includes(a.id) ? 'acierto' : 'estrella');
        ponerAccesorio(a.ranura, a.id);
        setCambios(cambios + 1);
    };
    return (_jsx("div", { className: "panel", role: "dialog", "aria-label": "Vestir al personaje", children: _jsxs("div", { className: "panel__caja vestidor", children: [_jsxs("div", { className: "panel__cabeza", children: [_jsxs("strong", { className: "vestidor__cuenta", "aria-label": `${estrellas} calcomanías`, children: [_jsx(Calcomania, { alto: 30 }), " ", estrellas] }), _jsx("button", { type: "button", className: "panel__cerrar", onClick: onCerrar, "aria-label": "Cerrar", children: "\u2715" })] }), _jsxs("div", { className: "vestidor__cuerpo", children: [_jsx("div", { className: "vestidor__escena", children: _jsx("div", { className: "vestidor__heroe", children: _jsx(Figura, { heroe: heroe, puestos: accesoriosPuestos(accesorios, puestos, estrellas), base: base, ancho: 110 }) }, cambios) }), _jsx("div", { className: "estelas", role: "group", "aria-label": "Estela del personaje", children: estelas.map((e) => {
                                const abierta = estrellas >= e.estrellas;
                                return (_jsx("button", { type: "button", className: `estelas__una${estela === e.id ? ' es-elegido' : ''}${abierta ? '' : ' es-cerrada'}${tiembla === e.id ? ' es-tiembla' : ''}`, "aria-pressed": estela === e.id, "aria-label": abierta ? `Estela ${e.id}` : `Estela ${e.id}: se abre con ${e.estrellas} calcomanías`, style: { background: `conic-gradient(${[...e.colores, e.colores[0]].join(', ')})` }, onAnimationEnd: () => setTiembla(null), onClick: () => {
                                        if (!abierta)
                                            return cerrada(e.id);
                                        sonar('acierto');
                                        elegirEstela(e.id);
                                    }, children: !abierta && _jsxs("span", { className: "vestidor__falta", children: [_jsx(Calcomania, { alto: 14 }), e.estrellas] }) }, e.id));
                            }) }), accesorios.length > 0 && (_jsx("div", { className: "vestidor__grilla", role: "group", "aria-label": "Accesorios", children: accesorios.map((a) => {
                                const abierta = estrellas >= a.estrellas;
                                const puesta = abierta && puestos[a.ranura] === a.id;
                                const nueva = abierta && !vistos.includes(a.id);
                                return (_jsxs("button", { type: "button", className: `vestidor__una${puesta ? ' es-elegido' : ''}${abierta ? '' : ' es-cerrada'}${nueva ? ' es-nueva' : ''}${tiembla === a.id ? ' es-tiembla' : ''}`, "aria-pressed": puesta, "aria-label": abierta ? `${a.nombre.es}${nueva ? ' (nueva)' : ''}` : `${a.nombre.es}: se abre con ${a.estrellas} calcomanías`, onAnimationEnd: () => setTiembla(null), onClick: () => tocarPieza(a), children: [_jsx("img", { src: base + a.imagen, alt: "", width: "72", height: "72", draggable: false }), !abierta && _jsxs("span", { className: "vestidor__falta", children: [_jsx(Calcomania, { alto: 16 }), a.estrellas] })] }, a.id));
                            }) }))] })] }) }));
}
