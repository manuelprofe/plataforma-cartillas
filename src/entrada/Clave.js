import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// PIN de tres imágenes (`/clave`, boceto 02). Diez imágenes grandes siempre en el mismo sitio;
// cada toque llena la ranura siguiente y a la tercera se comprueba. Errar no suena a error ni
// cuenta intentos; tras varios errores Lumi "descansa" y ofrece jugar mientras tanto. Nunca
// se dice "bloqueado" (regla 6). Ninguna voz nombra la imagen tocada.
import { useEffect, useRef, useState } from 'react';
import { sonar } from '../audio';
import { entrarConPin } from '../perfiles';
import { Accion, Disco, Globo, Icono } from './comun';
import { DibujoPin, IMAGENES_PIN } from './pin';
import { SinRed } from './Tarjeta';
const MS_SACUDIR = 380;
const MS_BIENVENIDA = 1400;
/** Descanso tras varios errores: nunca un bloqueo; siempre se puede seguir jugando. */
export function Descanso({ paquete, ayuda, onInvitado, onQuien }) {
    const clave = ayuda ? 'entrada-ayuda' : 'entrada-descanso';
    useEffect(() => paquete.hablar(clave), [paquete, clave]);
    return (_jsxs("main", { className: "nino nino--descanso", children: [_jsx("div", { className: "nino__centro", children: _jsx(Globo, { paquete: paquete, clave: clave, grande: true }) }), _jsxs("div", { className: "nino__abajo", children: [_jsx(Accion, { icono: "jugar", tipo: "jugar", onClick: () => (sonar('fiesta'), onInvitado()), children: "Jugar mientras tanto" }), _jsx(Accion, { icono: "atras", tipo: "tarjeta", className: "accion--bajo", onClick: onQuien, children: "\u00BFQui\u00E9n va a jugar?" })] })] }));
}
export function Clave({ paquete, nino, onEntrar, onInvitado, onQuien, onVolver }) {
    const [pin, setPin] = useState([]);
    const [estado, setEstado] = useState('escribiendo');
    const esperas = useRef([]);
    useEffect(() => {
        paquete.hablar('entrada-clave');
        const e = esperas.current;
        return () => e.forEach(clearTimeout);
        // Solo al entrar.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const comprobar = (completo) => {
        setEstado('comprobando');
        entrarConPin(nino, completo.join(''))
            .catch(() => 'sin-red')
            .then((r) => {
            if (r === 'ok') {
                setEstado('bien');
                sonar('acierto');
                esperas.current.push(window.setTimeout(() => sonar('fiesta'), 300));
                paquete.hablar('entrada-hola');
                esperas.current.push(window.setTimeout(onEntrar, MS_BIENVENIDA));
            }
            else if (r === 'errado') {
                setEstado('errado');
                sonar('intenta');
                paquete.hablar('entrada-errado');
                esperas.current.push(window.setTimeout(() => {
                    setPin([]);
                    setEstado((e) => (e === 'errado' ? 'escribiendo' : e));
                }, MS_SACUDIR));
            }
            else if (r === 'descanso')
                setEstado('descanso');
            else if (r === 'sin-red')
                setEstado('sin-red');
            // 'ayuda' (el docente debe cambiar el PIN) y 'no-existe' (ya no está en el grupo): pedir ayuda a la profe.
            else
                setEstado('ayuda');
        });
    };
    const tocar = (cifra) => {
        if (estado !== 'escribiendo' || pin.length >= 3)
            return;
        sonar('toque');
        const nuevo = [...pin, cifra];
        setPin(nuevo);
        if (nuevo.length === 3)
            comprobar(nuevo);
    };
    if (estado === 'descanso' || estado === 'ayuda')
        return _jsx(Descanso, { paquete: paquete, ayuda: estado === 'ayuda', onInvitado: onInvitado, onQuien: onQuien });
    if (estado === 'sin-red')
        return _jsx(SinRed, { paquete: paquete, onInvitado: onInvitado, onVolver: onQuien });
    const bien = estado === 'bien';
    return (_jsxs("main", { className: `nino nino--clave${estado === 'errado' ? ' es-errado' : ''}${bien ? ' es-bien' : ''}`, children: [_jsxs("div", { className: "nino__barra", children: [bien ? (_jsx("span", { className: "redondo redondo--vacio" })) : (_jsx("button", { type: "button", className: "redondo", "aria-label": "Volver", onClick: onVolver, children: _jsx(Icono, { nombre: "atras" }) })), _jsxs("div", { className: "quien-soy", children: [_jsx(Disco, { paquete: paquete, avatar: nino.avatar, className: "disco--borde" }), _jsx("span", { children: nino.apodo })] }), _jsx("span", { className: "redondo redondo--vacio" })] }), _jsxs("div", { className: "ranuras", "aria-label": `${pin.length} de 3 dibujos`, role: "status", children: [[0, 1, 2].map((i) => (_jsx("span", { className: `ranura${pin[i] !== undefined ? ' ranura--llena' : ''}${bien ? ' ranura--brilla' : ''}`, children: pin[i] !== undefined && _jsx(DibujoPin, { cifra: pin[i], tam: 44 }) }, i))), _jsx("button", { type: "button", className: "redondo", "aria-label": "Borrar el \u00FAltimo dibujo", disabled: !pin.length || estado !== 'escribiendo', onClick: () => (sonar('volver'), setPin(pin.slice(0, -1))), children: _jsx(Icono, { nombre: "borrar" }) })] }), bien ? (_jsx("div", { className: "nino__centro", children: _jsx(Globo, { paquete: paquete, texto: `¡Hola, ${nino.apodo}! ${paquete.frase('entrada-hola').replace(/^¡Hola!\s*/, '')}`, clave: "entrada-hola", imagen: paquete.lumiFiesta, grande: true }) })) : (_jsxs(_Fragment, { children: [_jsx(Globo, { paquete: paquete, clave: estado === 'errado' ? 'entrada-errado' : 'entrada-clave' }), _jsx("div", { className: "teclado-pin", children: IMAGENES_PIN.map((img, i) => (_jsx("button", { type: "button", className: "tecla-pin", "aria-label": img.nombre, onClick: () => tocar(i), disabled: estado !== 'escribiendo', children: _jsx(DibujoPin, { cifra: i }) }, img.nombre))) })] }))] }));
}
