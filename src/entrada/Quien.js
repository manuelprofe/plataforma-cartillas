import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// "¿Quién va a jugar?" (`/`): la portada del celular de la familia (esqueleto.md §1.3, boceto 01).
// Sin niños con tarjeta: Lumi, "Jugar sin tarjeta" y "Tengo una tarjeta". Con niños: una cara
// por niño, la del invitado ("Sin tarjeta") y "Otro niño con tarjeta". El pie es la puerta del
// adulto (sostener 3 s), como siempre.
// La primera vez en un aparato sin niños ni avance se pregunta antes quién entra: el estudiante
// sigue a esta portada y el profe o coordinador va a la entrada de los adultos (/adultos). La
// respuesta queda en el aparato; el pie deja volver a esa pregunta.
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BotonSostenido } from '../BotonSostenido';
import { sonar } from '../audio';
import { Accion, Disco, Globo, Icono } from './comun';
import './entrada.css';
// La portada se ve una sola vez por aparato: se carga aparte para no pesar en cada visita.
const Portada = lazy(() => import('./Portada').then((m) => ({ default: m.Portada })));
const MS_PUERTA_FAMILIA = 3000;
const MS_ELEGIR = 320;
const LLAVE_SOY = 'pc_soy_v1';
const LLAVE_PROGRESO = 'pc_progreso_v4';
/** ¿Hay que preguntar quién entra? Solo si nadie eligió ni jugó en este aparato. */
function preguntarQuien() {
    try {
        return !localStorage.getItem(LLAVE_SOY) && !localStorage.getItem(LLAVE_PROGRESO);
    }
    catch {
        return false;
    }
}
function recordarSoy(valor) {
    try {
        if (valor)
            localStorage.setItem(LLAVE_SOY, valor);
        else
            localStorage.removeItem(LLAVE_SOY);
    }
    catch {
        /* sin almacenamiento: se vuelve a preguntar la próxima vez */
    }
}
const irAAdultos = () => {
    sonar('toque');
    recordarSoy('adulto');
    location.assign('/adultos');
};
export function Quien({ paquete, perfiles, heroeInvitado, onPerfil, onInvitado, onTarjeta, onFamilia }) {
    const [elegido, setElegido] = useState(null);
    const [pista, setPista] = useState(false);
    const [preguntar, setPreguntar] = useState(() => !perfiles.length && preguntarQuien());
    const espera = useRef(undefined);
    useEffect(() => {
        if (preguntar)
            return;
        paquete.hablar('entrada-quien');
        return () => clearTimeout(espera.current);
        // Solo al entrar a la pantalla (o al elegir "Soy estudiante").
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [preguntar]);
    const elegir = (id, luego) => {
        if (elegido)
            return;
        sonar('toque');
        setElegido(id);
        espera.current = window.setTimeout(luego, MS_ELEGIR);
    };
    const apodo = perfiles.find((p) => p.id === elegido)?.apodo;
    const pie = (_jsxs(_Fragment, { children: [_jsx(BotonSostenido, { ms: MS_PUERTA_FAMILIA, className: "pie-familia", onListo: onFamilia, onCorto: () => setPista(true), children: "Para la familia" }), _jsx("p", { className: "pie-familia__pista", role: "status", children: pista ? 'Mantenga presionado 3 segundos.' : '' }), _jsx("button", { type: "button", className: "pie-adulto", onClick: irAAdultos, children: "Soy profe o coordinador" })] }));
    if (preguntar) {
        const elegirEstudiante = () => {
            sonar('fiesta');
            recordarSoy('estudiante');
            setPreguntar(false);
        };
        return (_jsx(Suspense, { fallback: _jsx("main", { className: "nino", "aria-busy": "true" }), children: _jsx(Portada, { paquete: paquete, onEstudiante: elegirEstudiante, onAdulto: irAAdultos }) }));
    }
    if (!perfiles.length) {
        return (_jsxs("main", { className: "nino nino--quien", children: [_jsxs("div", { className: "nino__centro", children: [_jsx("img", { className: "nino__lumi", src: paquete.base + paquete.lumi, alt: "", width: "280", height: "263", draggable: false }), _jsx("h1", { className: "nino__titulo", children: paquete.titulo }), _jsx(Globo, { paquete: paquete, clave: "entrada-quien", imagen: undefined })] }), _jsxs("div", { className: "nino__abajo", children: [_jsx(Accion, { icono: "jugar", tipo: "jugar", className: "jugar-invitado", onClick: () => (sonar('fiesta'), onInvitado()), children: "Jugar sin tarjeta" }), _jsx(Accion, { icono: "tarjeta", tipo: "tarjeta", onClick: onTarjeta, children: "Tengo una tarjeta" })] }), pie] }));
    }
    return (_jsxs("main", { className: "nino nino--quien", children: [_jsx(Globo, { paquete: paquete, clave: elegido ? undefined : 'entrada-quien', texto: elegido ? `¡Hola${apodo ? `, ${apodo}` : ''}!` : undefined, imagen: elegido ? paquete.lumiFiesta : undefined }), _jsxs("div", { className: `rejilla${elegido ? ' rejilla--eligiendo' : ''}`, children: [perfiles.map((p) => (_jsxs("button", { type: "button", className: `cara${elegido === p.id ? ' cara--elegida' : ''}`, onClick: () => elegir(p.id, () => onPerfil(p)), children: [_jsx(Disco, { paquete: paquete, avatar: p.avatar }), _jsx("span", { className: "cara__apodo", children: p.apodo })] }, p.id))), _jsxs("button", { type: "button", className: `cara cara--invitado jugar-invitado${elegido === 'invitado' ? ' cara--elegida' : ''}`, onClick: () => elegir('invitado', onInvitado), children: [_jsx(Disco, { paquete: paquete, avatar: heroeInvitado }), _jsx("span", { className: "cara__apodo", children: "Sin tarjeta" })] })] }), _jsxs("button", { type: "button", className: "accion accion--tarjeta accion--otro", onClick: () => (sonar('toque'), onTarjeta()), children: [_jsx("span", { className: "accion__ico", children: _jsx(Icono, { nombre: "mas", tam: 28 }) }), _jsx("span", { children: "Otro ni\u00F1o con tarjeta" })] }), pie] }));
}
