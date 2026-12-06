import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Paquete de proyectar (esqueleto §2.3): solo lee el paquete de la cartilla. No importa nada de los
// datos del colegio ni de Supabase, y no muestra el nombre del docente ni su colegio.
// Rutas: /proyectar (temas) · /proyectar/:tema (menú) · /proyectar/:tema/:material (pantallas) · /proyectar/fin.
// Solo se proyectan materiales públicos: un material con datos de niños no tiene ruta aquí.
import { StrictMode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { navegar, useRuta } from '../navegacion';
import { marcarProyectando } from '../proyectando';
import { NOMBRE } from '../marca';
import { Boton, Enlace, Hueco } from '../adultos/base';
import { Icono } from '../adultos/Icono';
import { base, cargarIndice, cargarMaterial } from '../materiales/datos';
import { Visual } from '../materiales/Material';
import { resaltar, useCancion } from '../materiales/Cancion';
import { detener, sonar } from '../materiales/sonido';
import TEXTOS from './textos.json';
import './proyectar.css';
/** Texto fijo del telón (textos.json) con sus huecos `{nombre}` llenos. */
const tx = (clave, datos = {}) => TEXTOS[clave].replace(/\{(\w+)\}/g, (_, k) => String(datos[k] ?? ''));
export function montar(raiz) {
    createRoot(raiz).render(_jsx(StrictMode, { children: _jsx(Proyectar, {}) }));
}
function Proyectar() {
    const ruta = useRuta().replace(/\/+$/, '') || '/proyectar';
    const [, , tema, material] = ruta.split('/');
    useEffect(() => {
        document.title = `Proyectar · ${NOMBRE}`;
    }, []);
    if (tema === 'fin')
        return _jsx(Fin, {});
    if (!tema)
        return _jsx(Temas, {});
    if (!material)
        return _jsx(MenuTema, { tema: decodeURIComponent(tema) });
    return _jsx(Pieza, { tema: decodeURIComponent(tema), id: decodeURIComponent(material) });
}
function useIndice() {
    const [estado, setEstado] = useState({});
    useEffect(() => {
        let vivo = true;
        cargarIndice().then((indice) => vivo && setEstado({ indice }), () => vivo && setEstado({ error: true }));
        return () => {
            vivo = false;
        };
    }, []);
    return estado;
}
function Telon({ titulo, sub, atras, ayuda, alTecla, children }) {
    const [confirmar, setConfirmar] = useState(false);
    const tecla = useRef(alTecla);
    tecla.current = alTecla;
    const abierto = useRef(false);
    abierto.current = confirmar;
    // Mientras haya telón, este aparato cuenta como "proyectando" para la cortina del docente.
    useEffect(() => {
        marcarProyectando();
        const cada = window.setInterval(marcarProyectando, 60000);
        return () => window.clearInterval(cada);
    }, []);
    useEffect(() => {
        const f = (e) => {
            if (e.key === 'Escape')
                return setConfirmar((c) => !c);
            if (abierto.current)
                return;
            if (e.key === ' ') {
                // Espacio es del telón (otra vez, cantar o pausar). Si el foco está en un botón, el navegador
                // también lo "tocaría" al soltar la tecla y la acción se haría dos veces: se suelta el foco
                // antes. Dejar la tecla pulsada no repite la acción.
                e.preventDefault();
                if (e.repeat)
                    return;
                const foco = document.activeElement;
                if (foco instanceof HTMLButtonElement || foco instanceof HTMLAnchorElement)
                    foco.blur();
            }
            tecla.current?.(e);
        };
        window.addEventListener('keydown', f);
        return () => window.removeEventListener('keydown', f);
    }, []);
    useEffect(() => detener, []);
    return (_jsxs("div", { className: "telon", children: [_jsxs("header", { className: "telon__cabeza", children: [atras && (_jsxs(Enlace, { ruta: atras.ruta, className: "telon__atras", children: [_jsx(Icono, { nombre: "anterior" }), _jsx("span", { className: "sr", children: atras.etiqueta })] })), _jsxs("div", { className: "telon__titulo", children: [_jsx("h1", { children: titulo }), sub && _jsx("p", { className: "meta", children: sub })] }), ayuda && (_jsxs("p", { className: "telon__teclas", "aria-hidden": "true", children: [_jsx("kbd", { children: "Espacio" }), " otra vez ", _jsx("kbd", { children: "D" }), " despacio ", _jsx("kbd", { children: "\u2190" }), _jsx("kbd", { children: "\u2192" }), " pasar ", _jsx("kbd", { children: "Esc" }), " terminar"] })), _jsxs("button", { type: "button", className: "telon__terminar", onClick: () => setConfirmar(true), children: [_jsx(Icono, { nombre: "cerrar" }), "Terminar"] })] }), children, confirmar && (_jsx("div", { className: "telon__confirmar", role: "dialog", "aria-modal": "true", "aria-labelledby": "confirmar-titulo", children: _jsxs("div", { children: [_jsx("h2", { id: "confirmar-titulo", children: "\u00BFTerminar la proyecci\u00F3n?" }), _jsxs("div", { className: "acciones", children: [_jsx("button", { type: "button", autoFocus: true, className: "boton boton--secundario", onClick: () => setConfirmar(false), children: "Seguir proyectando" }), _jsx(Boton, { variante: "primario", onClick: () => navegar('/proyectar/fin', true), children: "Terminar" })] })] }) }))] }));
}
function Cargando() {
    return (_jsx("main", { className: "telon__cuerpo", "aria-busy": "true", children: _jsx("p", { role: "status", children: "Cargando\u2026" }) }));
}
function SinRed({ alReintentar }) {
    return (_jsx("main", { className: "telon__cuerpo", children: _jsx(Hueco, { titulo: "No se pudo abrir el tema", texto: "Hace falta se\u00F1al la primera vez, pero las l\u00E1minas impresas sostienen la clase.", children: _jsx("div", { children: _jsx(Boton, { onClick: alReintentar ?? (() => location.reload()), children: "Reintentar" }) }) }) }));
}
// ---------------------------------------------------------------- Temas y menú del tema
function Temas() {
    const { indice, error } = useIndice();
    return (_jsx(Telon, { titulo: "Elegir tema", sub: NOMBRE, children: error ? (_jsx(SinRed, {})) : !indice ? (_jsx(Cargando, {})) : (_jsxs("main", { className: "telon__cuerpo", children: [indice.temas[0]?.territorio && _jsx("p", { className: "telon__lead", children: indice.temas[0].territorio.split(",")[0] }), _jsx("div", { className: "tarjetas", children: indice.temas.map((t) => {
                        const abre = t.estado === 'listo' || t.materiales.length > 0;
                        const contenido = (_jsxs(_Fragment, { children: [_jsx("span", { className: "tarjeta-t__titulo", children: t.nombre }), _jsx("span", { className: "tarjeta-t__sub", children: t.estado === 'listo' ? t.titulo : abre ? tx('porAhoraCancion') : tx('aquiIra') })] }));
                        return abre ? (_jsx(Enlace, { ruta: `/proyectar/${t.id}`, className: "tarjeta-t", children: contenido }, t.id)) : (_jsx("div", { className: "tarjeta-t tarjeta-t--hueco", children: contenido }, t.id));
                    }) })] })) }));
}
const ICONO_TIPO = { laminas: 'materiales', cancion: 'sonido', prueba: 'lista', ficha: 'documento', decir: 'grupos', caritas: 'estrella' };
function MenuTema({ tema }) {
    const { indice, error } = useIndice();
    const e = indice?.temas.find((t) => t.id === tema);
    return (_jsx(Telon, { titulo: e?.nombre ?? 'Tema', sub: e?.territorio, atras: { ruta: '/proyectar', etiqueta: 'Elegir tema' }, children: error ? (_jsx(SinRed, {})) : !indice ? (_jsx(Cargando, {})) : !e ? (_jsx("main", { className: "telon__cuerpo", children: _jsx(Hueco, { titulo: "Ese tema no existe" }) })) : (_jsxs("main", { className: "telon__cuerpo telon__menu", children: [_jsxs("aside", { className: "telon__guia", children: [_jsx("img", { src: `${base()}${indice.guia ?? 'personajes/goma-senalar.webp'}`, width: "280", height: "320", alt: "" }), _jsx("p", { children: tx('hoyAprendemos', { tema: e.nombre.toLowerCase() }) })] }), _jsx("div", { className: "tarjetas", children: tarjetas(e, indice) })] })) }));
}
function tarjetas(e, _indice) {
    const lista = e.materiales.filter((m) => m.proyectar !== 'no');
    const juegos = e.juegos ?? [];
    const tiene = (tipo) => lista.some((m) => m.tipo === tipo);
    const aplica = (ranura) => !e.ranuras || e.ranuras.includes(ranura);
    const hueco = (clave, titulo, sub) => (_jsxs("div", { className: "tarjeta-t tarjeta-t--hueco", children: [_jsx("span", { className: "tarjeta-t__titulo", children: titulo }), _jsx("span", { className: "tarjeta-t__sub", children: sub })] }, clave));
    return (_jsxs(_Fragment, { children: [lista.map((m) => (_jsxs(Enlace, { ruta: `/proyectar/${e.id}/${m.id}`, className: "tarjeta-t", children: [_jsx("span", { className: "tarjeta-t__icono", children: _jsx(Icono, { nombre: ICONO_TIPO[m.tipo] ?? 'documento' }) }), _jsx("span", { className: "tarjeta-t__titulo", children: m.tipo === 'laminas' ? tx('laminas') : m.titulo.replace(/ ·.*$/, '') }), _jsx("span", { className: "tarjeta-t__sub", children: m.tipo === 'laminas' ? tx('palabras', { n: e.palabras ?? 0 }) : m.tipo === 'cancion' ? tx('conLetra') : m.proyectar === 'todo' ? tx('pantallaPorPantalla') : tx('laInstruccion') })] }, m.id))), e.misiones?.map((j) => (_jsxs("a", { href: `/jugar/${encodeURIComponent(_indice.cartilla)}/${encodeURIComponent(j.id)}`, className: "tarjeta-t", children: [_jsx("span", { className: "tarjeta-t__icono", children: _jsx(Icono, { nombre: "juegos" }) }), _jsx("span", { className: "tarjeta-t__titulo", children: j.titulo }), _jsx("span", { className: "tarjeta-t__sub", children: tx('juegoGrupo') })] }, j.id))), aplica('laminas') && !tiene('laminas') && hueco('laminas', tx('laminas'), tx('huecoLaminas', { tema: e.nombre.toLowerCase() })), !e.misiones && juegos.map((j) => hueco(j, j, tx('huecoJuego'))), aplica('cancion') && !tiene('cancion') && hueco('cancion', tx('cancionTema'), tx('huecoCancion', { tema: e.nombre.toLowerCase() })), aplica('prueba') && !tiene('prueba') && hueco('prueba', tx('elReto'), tx('huecoReto')), aplica('caritas') && !tiene('caritas') && hueco('caritas', tx('caritas'), tx('huecoCaritas'))] }));
}
// ---------------------------------------------------------------- Una pieza: pantallas o canción
function Pieza({ tema, id }) {
    const [estado, setEstado] = useState({ listo: false });
    useEffect(() => {
        let vivo = true;
        cargarMaterial(tema, id).then((r) => vivo && setEstado({ material: r.material, nombre: r.entrada?.nombre, listo: true }), () => vivo && setEstado({ listo: true, error: true }));
        return () => {
            vivo = false;
        };
    }, [tema, id]);
    const menu = `/proyectar/${encodeURIComponent(tema)}`;
    const { material } = estado;
    // Un material con datos de niños, o que no se proyecta, no tiene pantalla aquí.
    const sirve = material && material.privacidad === 'publico' && material.formatos.proyectar !== 'no';
    if (!estado.listo)
        return (_jsx(Telon, { titulo: "Proyectar", atras: { ruta: menu, etiqueta: 'Menú del tema' }, children: _jsx(Cargando, {}) }));
    if (estado.error)
        return (_jsx(Telon, { titulo: "Proyectar", atras: { ruta: menu, etiqueta: 'Menú del tema' }, children: _jsx(SinRed, {}) }));
    if (!sirve)
        return (_jsx(Telon, { titulo: "Proyectar", atras: { ruta: menu, etiqueta: 'Menú del tema' }, children: _jsx("main", { className: "telon__cuerpo", children: _jsx(Hueco, { titulo: "Aqu\u00ED ir\u00E1 esta pantalla", texto: "Todav\u00EDa no tiene contenido para proyectar.", children: _jsx("div", { children: _jsx(Boton, { ruta: menu, children: "Volver al men\u00FA del tema" }) }) }) }) }));
    const sub = `${estado.nombre ?? ''}`;
    const titulo = material.tipo === 'laminas' ? tx('laminas') : material.titulo;
    const cancion = material.bloques.find((b) => b.tipo === 'cancion');
    return cancion && cancion.tipo === 'cancion' ? (_jsx(CantoTelon, { titulo: titulo, sub: sub, menu: menu, audio: cancion.audio, ingles: cancion.ingles, lineas: cancion.lineas })) : (_jsx(Pantallas, { material: material, titulo: titulo, sub: sub, menu: menu }, material.id));
}
/** Solo lo proyectable: el guion, la clave, las casillas y lo del docente nunca llegan aquí. */
function diapositivas(m) {
    const todo = m.formatos.proyectar === 'todo';
    const res = [];
    for (const b of m.bloques) {
        if (b.solo === 'docente')
            continue;
        if (b.tipo === 'consigna')
            res.push({ k: 'consigna', iconos: b.iconos, texto: b.texto, audio: b.audio });
        else if (todo && b.tipo === 'palabra')
            res.push({ k: 'palabra', p: b });
        else if (todo && b.tipo === 'item-prueba')
            res.push({ k: 'item', fila: b.fila, objetivo: b.objetivo, audio: b.audio, opciones: b.opciones, respuesta: b.respuesta });
        else if (todo && b.tipo === 'titulo' && m.tipo === 'prueba')
            res.push({ k: 'titulo', texto: b.texto });
    }
    return res;
}
function Pantallas({ material, titulo, sub, menu }) {
    const slides = useMemo(() => diapositivas(material), [material]);
    const [i, setI] = useState(0);
    const [visto, setVisto] = useState(null);
    const n = slides.length;
    const d = slides[i];
    const oir = useCallback((lento) => {
        if (!d)
            return;
        if (d.k === 'palabra')
            sonar(d.p.audio, { despacio: lento });
        else if (d.k === 'item')
            sonar(d.audio, { veces: 2, despacio: lento });
        else if (d.k === 'consigna')
            sonar(d.audio, { despacio: lento });
    }, [d]);
    // Al llegar a una pantalla suena sola (se llegó con un toque o una tecla).
    useEffect(() => {
        setVisto(null);
        oir(false);
        return detener;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [i]);
    const pasar = (delta) => setI((x) => Math.max(0, Math.min(n - 1, x + delta)));
    const alTecla = (e) => {
        if (e.key === ' ')
            oir(false);
        else if (e.key === 'd' || e.key === 'D')
            oir(true);
        else if (e.key === 'ArrowRight' || e.key === 'PageDown')
            pasar(1);
        else if (e.key === 'ArrowLeft' || e.key === 'PageUp')
            pasar(-1);
    };
    if (!d)
        return (_jsx(Telon, { titulo: titulo, sub: sub, atras: { ruta: menu, etiqueta: 'Menú del tema' }, children: _jsx("main", { className: "telon__cuerpo", children: _jsx(Hueco, { titulo: "Aqu\u00ED ir\u00E1 esta pantalla" }) }) }));
    return (_jsxs(Telon, { titulo: titulo, sub: sub, atras: { ruta: menu, etiqueta: 'Menú del tema' }, ayuda: true, alTecla: alTecla, children: [_jsxs("main", { className: "deck", "aria-live": "polite", children: [d.k === 'palabra' && (_jsxs("button", { type: "button", className: "deck__lamina", onClick: () => oir(false), "aria-label": `Oír ${d.p.palabra}`, children: [_jsx(Visual, { p: d.p, tam: 400 }), _jsxs("span", { className: "deck__texto", children: [_jsx("span", { className: "deck__palabra", children: d.p.palabra }), _jsx("span", { className: "deck__suena", children: tx('suena', { suena: d.p.suena }) })] })] })), d.k === 'consigna' && (_jsxs("div", { className: "deck__consigna", children: [d.iconos.length > 0 && (_jsx("span", { className: "deck__iconos", children: d.iconos.map((x) => (_jsx("img", { src: base() + x, width: "120", height: "120", alt: "" }, x))) })), _jsx("p", { children: d.texto })] })), d.k === 'titulo' && _jsx("h2", { className: "deck__titulo", children: d.texto }), d.k === 'item' && (_jsxs("div", { className: "deck__item", children: [_jsxs("p", { className: "deck__escucha", children: [_jsx(Icono, { nombre: "sonido" }), tx('escuchaSenala')] }), _jsx("ol", { className: "deck__opciones", children: d.opciones.map((o, k) => {
                                    const correcta = k + 1 === d.respuesta;
                                    const marcada = visto !== null && correcta;
                                    return (_jsx("li", { children: _jsxs("button", { type: "button", className: `deck__opcion${marcada ? ' deck__opcion--si' : ''}`, onClick: () => setVisto(k), "aria-label": visto !== null && correcta ? `${o.palabra}, la que sonó` : `Opción ${k + 1}`, children: [_jsx(Visual, { p: o, tam: 200 }), marcada && _jsx("span", { className: "deck__respuesta", children: o.palabra })] }) }, k));
                                }) })] }))] }), _jsxs("div", { className: "deck__ctl", children: [_jsx("button", { type: "button", className: "deck__btn", onClick: () => pasar(-1), disabled: i === 0, "aria-label": "Anterior", children: _jsx(Icono, { nombre: "anterior" }) }), _jsxs("button", { type: "button", className: "deck__btn deck__btn--primario", onClick: () => oir(false), children: [_jsx(Icono, { nombre: "sonido" }), "Otra vez"] }), _jsxs("button", { type: "button", className: "deck__btn", onClick: () => oir(true), children: [_jsx(Icono, { nombre: "despacio" }), "Despacio"] }), _jsx("button", { type: "button", className: "deck__btn", onClick: () => pasar(1), disabled: i === n - 1, "aria-label": "Siguiente", children: _jsx(Icono, { nombre: "siguiente" }) }), _jsxs("span", { className: "deck__cuenta", children: [i + 1, " de ", n] })] })] }));
}
// ---------------------------------------------------------------- Canción en el telón
function CantoTelon({ titulo, sub, menu, audio, ingles, lineas }) {
    const c = useCancion(audio, lineas);
    const alTecla = (e) => {
        if (e.key === ' ')
            c.alternar();
        else if (e.key === 'd' || e.key === 'D')
            c.alternarDespacio();
        else if (e.key === 'ArrowRight')
            c.ir(c.activo + 1);
        else if (e.key === 'ArrowLeft')
            c.ir(c.activo - 1);
    };
    // Ventana de la letra: la que suena, la anterior y las que siguen (siempre hay letra a la vista).
    const desde = Math.max(0, Math.min(c.activo - 1, lineas.length - 5));
    const visibles = lineas.slice(desde, desde + 5);
    return (_jsxs(Telon, { titulo: titulo, sub: sub, atras: { ruta: menu, etiqueta: 'Menú del tema' }, alTecla: alTecla, children: [_jsx("main", { className: "deck deck--canto", children: _jsx("ol", { className: "canto", "aria-label": "Letra de la canci\u00F3n", children: visibles.map((l, k) => {
                        const i = desde + k;
                        return (_jsxs("li", { children: [(k === 0 || lineas[i - 1]?.seccion !== l.seccion) && _jsx("span", { className: "canto__seccion", children: l.seccion }), _jsx("button", { type: "button", className: `canto__linea${i === c.activo ? ' canto__linea--suena' : ''}`, "aria-current": i === c.activo ? 'true' : undefined, onClick: () => c.ir(i), children: resaltar(l.texto, ingles) })] }, i));
                    }) }) }), _jsxs("div", { className: "deck__ctl", children: [_jsx("button", { type: "button", className: "deck__btn", onClick: () => c.ir(c.activo - 1), "aria-label": "L\u00EDnea anterior", children: _jsx(Icono, { nombre: "anterior" }) }), _jsxs("button", { type: "button", className: "deck__btn deck__btn--primario", onClick: c.alternar, children: [_jsx(Icono, { nombre: c.sonando ? 'pausa' : 'reproducir' }), c.sonando ? 'Pausar' : 'Cantar'] }), _jsx("button", { type: "button", className: "deck__btn", onClick: c.desdeInicio, children: "Desde el inicio" }), _jsxs("button", { type: "button", className: "deck__btn", "aria-pressed": c.despacio, onClick: c.alternarDespacio, children: [_jsx(Icono, { nombre: "despacio" }), "Despacio"] }), _jsx("button", { type: "button", className: "deck__btn", onClick: () => c.ir(c.activo + 1), "aria-label": "L\u00EDnea siguiente", children: _jsx(Icono, { nombre: "siguiente" }) }), _jsxs("span", { className: "deck__cuenta", children: [Math.max(1, c.activo + 1), " de ", lineas.length] })] })] }));
}
function Fin() {
    return (_jsx("div", { className: "telon", children: _jsxs("main", { className: "telon__cuerpo telon__fin", children: [_jsx("h1", { children: "Proyecci\u00F3n terminada" }), _jsxs("div", { className: "acciones", children: [_jsx(Boton, { ruta: "/proyectar", children: "Volver a proyectar" }), _jsx(Boton, { variante: "primario", ruta: "/docente", children: "Ir a mi inicio" })] })] }) }));
}
