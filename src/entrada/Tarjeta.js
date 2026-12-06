import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// La tarjeta de entrada (esqueleto.md §1.3): el adulto escribe el código del grupo (o lo trae el
// QR de la tarjeta: /t/CÓDIGO) y el niño busca su cara. El código se escribe una vez por grupo:
// el celular lo recuerda. Sin red en un celular nuevo, Lumi invita a jugar sin tarjeta.
import { useEffect, useRef, useState } from 'react';
import { sonar } from '../audio';
import { buscarGrupo, codigosRecordados, LETRAS_CODIGO } from '../perfiles';
import { Accion, Disco, Globo, Icono } from './comun';
const LARGO = 5;
/** "Para usar tu tarjeta hace falta internet una vez. Mientras tanto, ¡a jugar!" (boceto 01). */
export function SinRed({ paquete, onInvitado, onVolver }) {
    useEffect(() => paquete.hablar('entrada-sin-red'), [paquete]);
    return (_jsxs("main", { className: "nino", children: [_jsx("div", { className: "nino__centro", children: _jsx(Globo, { paquete: paquete, clave: "entrada-sin-red", grande: true }) }), _jsxs("div", { className: "nino__abajo", children: [_jsx(Accion, { icono: "jugar", tipo: "jugar", onClick: () => (sonar('fiesta'), onInvitado()), children: "Jugar sin tarjeta" }), _jsx(Accion, { icono: "atras", tipo: "tarjeta", className: "accion--bajo", onClick: onVolver, children: "Volver" })] })] }));
}
/** Pantalla para el adulto: escribe el código del grupo con un teclado propio de letras grandes. */
export function TarjetaCodigo({ paquete, inicial, onCaras, onInvitado, onVolver }) {
    const limpio = (t) => [...t.toUpperCase()].filter((c) => LETRAS_CODIGO.includes(c)).join('').slice(0, LARGO);
    const [codigo, setCodigo] = useState(() => limpio(inicial ?? ''));
    const [estado, setEstado] = useState(() => (navigator.onLine ? 'escribiendo' : 'sin-red'));
    const recordados = codigosRecordados();
    const pedido = useRef(0);
    // Lo escrito hasta ahora, al día aunque lleguen varias teclas antes de pintar.
    const escrito = useRef(codigo);
    const consultar = (c) => {
        if (c.length < LARGO)
            return;
        const turno = ++pedido.current;
        setEstado('buscando');
        buscarGrupo(c)
            .then((r) => {
            if (turno !== pedido.current)
                return;
            if (r.tipo === 'ok')
                onCaras(c, r.caras);
            else
                setEstado(r.tipo);
        })
            .catch(() => turno === pedido.current && setEstado('fallo'));
    };
    // El QR trae el código completo: se consulta enseguida.
    useEffect(() => {
        if (codigo.length === LARGO && estado === 'escribiendo')
            consultar(codigo);
        // Solo al abrir.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const poner = (nuevo) => {
        if (estado === 'buscando')
            return;
        const c = limpio(nuevo);
        if (c === escrito.current && c.length === LARGO)
            return;
        escrito.current = c;
        setCodigo(c);
        setEstado('escribiendo');
        if (c.length === LARGO)
            consultar(c);
    };
    // Teclado físico (computador o tableta con teclado).
    useEffect(() => {
        const tecla = (e) => {
            if (e.ctrlKey || e.metaKey || e.altKey)
                return;
            if (e.key === 'Backspace')
                poner(escrito.current.slice(0, -1));
            else if (e.key.length === 1 && LETRAS_CODIGO.includes(e.key.toUpperCase()))
                poner(escrito.current + e.key);
            else
                return;
            e.preventDefault();
        };
        window.addEventListener('keydown', tecla);
        return () => window.removeEventListener('keydown', tecla);
    });
    if (estado === 'sin-red')
        return _jsx(SinRed, { paquete: paquete, onInvitado: onInvitado, onVolver: onVolver });
    const aviso = {
        escribiendo: '',
        buscando: 'Buscando el grupo…',
        'no-existe': 'Ese código no existe, así que revise la tarjeta.',
        espera: 'Se probaron muchos códigos en este celular, así que intente de nuevo en una hora.',
        fallo: 'No se pudo consultar, así que intente de nuevo en un momento.',
    }[estado];
    return (_jsxs("main", { className: "nino nino--tarjeta", children: [_jsx("div", { className: "nino__barra", children: _jsx("button", { type: "button", className: "redondo", "aria-label": "Volver", onClick: onVolver, children: _jsx(Icono, { nombre: "atras" }) }) }), _jsx("h1", { className: "tarjeta__titulo", children: "Escriba el c\u00F3digo del grupo que est\u00E1 en la tarjeta" }), recordados.length > 0 && (_jsx("div", { className: "tarjeta__recordados", children: recordados.map((r) => (_jsxs("button", { type: "button", className: "tarjeta__recordado", onClick: () => poner(r.codigo), children: [r.grupo, " \u00B7 ", r.codigo] }, r.codigo))) })), _jsx("div", { className: "tarjeta__casillas", "aria-label": `Código: ${codigo.split('').join(' ') || 'vacío'}`, role: "status", children: Array.from({ length: LARGO }, (_, i) => (_jsx("span", { className: `tarjeta__casilla${i === codigo.length ? ' es-actual' : ''}`, children: codigo[i] ?? '' }, i))) }), _jsx("p", { className: `tarjeta__aviso${estado !== 'buscando' && aviso ? ' es-error' : ''}`, role: "alert", children: aviso }), _jsxs("div", { className: "teclado-codigo", "aria-busy": estado === 'buscando', children: [[...LETRAS_CODIGO].map((c) => (_jsx("button", { type: "button", onClick: () => poner(escrito.current + c), disabled: codigo.length >= LARGO, children: c }, c))), _jsx("button", { type: "button", className: "teclado-codigo__borrar", "aria-label": "Borrar la \u00FAltima", onClick: () => poner(escrito.current.slice(0, -1)), disabled: !codigo, children: _jsx(Icono, { nombre: "borrar", tam: 22 }) })] }), _jsx("button", { type: "button", className: "tarjeta__seguir", disabled: codigo.length < LARGO || estado === 'buscando', onClick: () => consultar(codigo), children: "Seguir" })] }));
}
/** "¿Quién eres?": las caras del grupo, en orden alfabético. */
export function TarjetaQuien({ paquete, caras, onCara, onVolver }) {
    useEffect(() => paquete.hablar('entrada-busca'), [paquete]);
    const orden = [...caras].sort((a, b) => a.apodo.localeCompare(b.apodo, 'es'));
    return (_jsxs("main", { className: "nino nino--caras", children: [_jsx("div", { className: "nino__barra", children: _jsx("button", { type: "button", className: "redondo", "aria-label": "Volver", onClick: onVolver, children: _jsx(Icono, { nombre: "atras" }) }) }), _jsx(Globo, { paquete: paquete, clave: "entrada-busca" }), _jsx("div", { className: "rejilla rejilla--tres", children: orden.map((c) => (_jsxs("button", { type: "button", className: "cara cara--chica", onClick: () => (sonar('toque'), onCara(c)), children: [_jsx(Disco, { paquete: paquete, avatar: c.avatar }), _jsx("span", { className: "cara__apodo", children: c.apodo })] }, c.id))) })] }));
}
