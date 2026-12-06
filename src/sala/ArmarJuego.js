import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Armador de juegos (/docente/juegos/armar[/id]): el docente elige la materia y el grado, el tipo
// de juego y las palabras con imagen del banco de esa cartilla. El juego queda en "Mis juegos",
// listo para proyectar. No se escribe contenido nuevo: solo se elige del paquete de la cartilla.
import { useEffect, useMemo, useState } from 'react';
import { Boton, Encabezado, Panel, Vacio } from '../adultos/base';
import { Cargado, useCarga, useTitulo } from '../adultos/comun';
import { rutaCartilla } from '../cartillas';
import { navegar } from '../navegacion';
import { bancoDePalabras, guardarJuegoPropio, leerJuegosPropios, plantillasDe } from './propios';
import { cargarSala, fuenteJuegos, nombreTipo, RUTA_SALA, rutaJugar, TIPOS } from './Sala';
import { miId } from '../adultos/cuenta';
import { subirCreacion } from '../adultos/nubeCreaciones';
const MINIMO = 3;
const MAXIMO = 12;
const VOLVER = { ruta: RUTA_SALA, etiqueta: 'Sala de juegos' };
const cache = new Map();
function cargarCartilla(id) {
    let p = cache.get(id);
    if (!p) {
        p = fetch(`${rutaCartilla(id)}cartilla.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))));
        p.catch(() => cache.delete(id));
        cache.set(id, p);
    }
    return p;
}
export function ArmarJuego({ id }) {
    const previo = useMemo(() => (id ? leerJuegosPropios().find((j) => j.id === id) : undefined), [id]);
    useTitulo(previo ? 'Cambiar mi juego' : 'Armar un juego');
    const sala = useCarga(cargarSala, 'sala');
    const [cartilla, setCartilla] = useState(previo?.cartilla ?? '');
    useEffect(() => {
        if (!cartilla && sala.datos?.length)
            setCartilla(sala.datos[0].id);
    }, [cartilla, sala.datos]);
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: previo ? 'Cambiar mi juego' : 'Armar un juego', meta: "Elija la materia y el grado, el tipo de juego y las palabras", volver: VOLVER }), _jsx(Cargado, { carga: sala, children: (cartillas) => (_jsxs("div", { className: "armar-juego", children: [_jsxs(Panel, { titulo: "1. Materia y grado", children: [_jsx("div", { className: "sala-chips", role: "group", "aria-label": "Materia y grado", children: cartillas.map((c) => (_jsxs("button", { type: "button", className: "sala-chip", "aria-pressed": cartilla === c.id, onClick: () => setCartilla(c.id), children: [c.materia, " \u00B7 ", c.gradoNombre] }, c.id))) }), _jsx("p", { className: "meta", children: "Aparecen las cartillas que ya tienen palabras e im\u00E1genes listas." })] }), cartilla && _jsx(Pasos, { cartillaId: cartilla, previo: previo?.cartilla === cartilla ? previo : undefined }, cartilla)] })) })] }));
}
function Pasos({ cartillaId, previo }) {
    const carga = useCarga(() => cargarCartilla(cartillaId), `cartilla-${cartillaId}`);
    const [plantilla, setPlantilla] = useState(previo?.plantilla ?? null);
    const [elegidas, setElegidas] = useState(previo?.palabras ?? []);
    const [titulo, setTitulo] = useState(previo?.titulo ?? '');
    const [error, setError] = useState('');
    useEffect(() => setError(''), [plantilla, elegidas, titulo]);
    return (_jsx(Cargado, { carga: carga, children: (c) => {
            const banco = bancoDePalabras(c);
            const tipos = plantillasDe(c);
            const grupos = [...new Set(banco.map((b) => b.mision))];
            const alternar = (en) => setElegidas((e) => (e.includes(en) ? e.filter((x) => x !== en) : e.length < MAXIMO ? [...e, en] : e));
            const verPalabra = (en) => banco.find((b) => b.palabra.en === en)?.palabra;
            const decirla = (en) => {
                const p = verPalabra(en);
                if (!p)
                    return '';
                return c.idiomaVoz.startsWith('en') ? p.en : p.es;
            };
            const guardar = () => {
                if (!plantilla)
                    return setError('Elija el tipo de juego.');
                if (elegidas.length < MINIMO)
                    return setError(`Elija al menos ${MINIMO} palabras.`);
                const nombre = titulo.trim() || `${nombreTipo(plantilla)}: ${elegidas.slice(0, 3).map(decirla).join(', ')}`;
                const j = guardarJuegoPropio({ id: previo?.id, cartilla: c.id, plantilla, titulo: nombre.slice(0, 80), palabras: elegidas, icono: verPalabra(elegidas[0])?.icono, uid: previo?.uid ?? miId(), nube: previo?.nube });
                void subirCreacion(fuenteJuegos, j);
                navegar(`${RUTA_SALA}?listo=${encodeURIComponent(j.id)}`);
            };
            if (!banco.length)
                return _jsx(Vacio, { texto: "Esta cartilla todav\u00EDa no tiene palabras con imagen para armar juegos." });
            return (_jsxs(_Fragment, { children: [_jsx(Panel, { titulo: "2. Tipo de juego", children: _jsx("ul", { className: "armar-juego__tipos", children: tipos.map((t) => (_jsx("li", { children: _jsxs("button", { type: "button", className: "armar-actividad", "aria-pressed": plantilla === t, onClick: () => setPlantilla(t), children: [_jsx("span", { className: "armar-actividad__nombre", children: TIPOS[t].nombre }), _jsx("span", { className: "armar-actividad__para", children: TIPOS[t].hace })] }) }, t))) }) }), _jsxs(Panel, { titulo: `3. Palabras (${elegidas.length} de ${MAXIMO})`, fin: elegidas.length > 0 && _jsx(Boton, { variante: "texto", onClick: () => setElegidas([]), children: "Quitar todas" }), children: [_jsxs("p", { className: "sec", children: ["Toque de ", MINIMO, " a ", MAXIMO, " palabras. Puede mezclar temas para un repaso."] }), grupos.map((g) => (_jsxs("div", { className: "armar-juego__grupo", children: [_jsx("p", { className: "armar-periodo", children: g }), _jsx("ul", { className: "armar-juego__palabras", children: banco
                                            .filter((b) => b.mision === g)
                                            .map(({ palabra: p }) => {
                                            const puesta = elegidas.includes(p.en);
                                            return (_jsx("li", { children: _jsxs("button", { type: "button", className: "palabra-chip", "aria-pressed": puesta, disabled: !puesta && elegidas.length >= MAXIMO, onClick: () => alternar(p.en), children: [_jsx("img", { src: rutaCartilla(c.id) + p.icono, alt: "", width: "40", height: "40", loading: "lazy", decoding: "async" }), _jsx("span", { children: c.idiomaVoz.startsWith('en') ? p.en : p.es })] }) }, p.en));
                                        }) })] }, g)))] }), _jsx(Panel, { titulo: "4. Nombre del juego", children: _jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: "nombre-juego", children: "As\u00ED lo ver\u00E1 en Mis juegos (opcional)" }), _jsx("input", { id: "nombre-juego", type: "text", maxLength: 80, value: titulo, placeholder: plantilla ? `${nombreTipo(plantilla)} de…` : 'Por ejemplo: Memoria de los colores', onChange: (e) => setTitulo(e.target.value) })] }) }), _jsx("p", { className: `mensaje${error ? ' mensaje--error' : ''}`, role: "status", children: error }), _jsxs("div", { className: "mat-acciones", children: [_jsx(Boton, { variante: "primario", icono: "guardado", onClick: guardar, children: "Guardar en Mis juegos" }), previo && (_jsx(Boton, { icono: "proyectar", ruta: rutaJugar(previo.cartilla, previo.id), children: "Jugar" }))] })] }));
        } }));
}
