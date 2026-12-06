import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Biblioteca del docente: la historia del cuaderno, los recursos por tema y periodo, el banco de
// actividades y los fundamentos (pensum, calcomanías, referencias), leídos del paquete de la
// cartilla (`biblioteca/*.json`, que se editan a mano). Nada de contenido escrito aquí.
import { useEffect, useMemo, useState } from 'react';
import { Boton, Encabezado, Fila, Panel, Vacio } from './base';
import { Cargado, useCarga, useTitulo } from './comun';
import { ElegirCartilla } from './ElegirCartilla';
import { base } from '../materiales/datos';
import { PaginaPensum } from '../pensum/PaginaPensum';
import './biblioteca.css';
const cache = new Map();
function pedir(archivo) {
    const url = `${base()}biblioteca/${archivo}`;
    let p = cache.get(url);
    if (!p) {
        p = fetch(url).then((r) => {
            if (!r.ok)
                throw new Error(`HTTP ${r.status}`);
            return r.json();
        });
        p.catch(() => cache.delete(url));
        cache.set(url, p);
    }
    return p;
}
const VOLVER = { ruta: '/docente/biblioteca', etiqueta: 'Biblioteca' };
/** Rutas /docente/biblioteca[/…]. */
export function Biblioteca({ resto }) {
    const [parte, id] = resto;
    if (parte === 'pensum')
        return _jsx(PaginaPensum, {});
    if (parte === 'historia')
        return _jsx(PaginaHistoria, {});
    if (parte === 'recursos')
        return _jsx(PaginaRecursos, { destacar: id });
    if (parte === 'actividades')
        return _jsx(PaginaActividades, {});
    if (parte === 'doc' && id)
        return _jsx(PaginaDocumento, { id: id });
    return _jsx(Inicio, {});
}
// Iconos de los documentos de fundamentos que se conocen; los demás llevan el de documento.
const ICONO_DOC = { pensum: 'cartillas', calcomanias: 'estrella' };
function Inicio() {
    useTitulo('Biblioteca');
    // Títulos y cantidades salen del paquete de la cartilla elegida, no de aquí.
    const carga = useCarga(() => Promise.all([pedir('historia.json'), pedir('actividades.json'), pedir('documentos.json')]), base());
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Biblioteca", meta: "Historia, recursos, actividades y fundamentos de la cartilla" }), _jsx(Panel, { filas: true, children: _jsx(Fila, { ruta: "/docente/biblioteca/pensum", icono: "cartillas", titulo: "Pensum del a\u00F1o", detalle: "Matem\u00E1ticas, espa\u00F1ol e ingl\u00E9s de transici\u00F3n a 5.\u00B0: temas por periodo, DBA y desempe\u00F1os." }) }), _jsx(ElegirCartilla, {}), _jsx(Cargado, { carga: carga, children: ([historia, actividades, docs]) => (_jsxs(_Fragment, { children: [_jsxs(Panel, { filas: true, children: [_jsx(Fila, { ruta: "/docente/biblioteca/historia", icono: "documento", titulo: `La historia: ${historia.titulo}`, detalle: `${historia.escenas.length} escenas${historia.escenas.some((e) => e.en) ? ' en español e inglés' : ''}. Para leer, proyectar o imprimir.` }), _jsx(Fila, { ruta: "/docente/biblioteca/recursos", icono: "descargar", titulo: "Recursos por tema", detalle: "Fichas, videos y juegos en l\u00EDnea, por periodo del pensum de 3.\u00B0." }), _jsx(Fila, { ruta: "/docente/biblioteca/actividades", icono: "lista", titulo: "Banco de actividades", detalle: `${actividades.actividades.length} actividades con sus fases enactiva, icónica y simbólica.` })] }), _jsx(Panel, { titulo: "Fundamentos", filas: true, children: docs.documentos.map((d) => (_jsx(Fila, { ruta: `/docente/biblioteca/doc/${d.id}`, icono: ICONO_DOC[d.id] ?? 'documento', titulo: d.titulo }, d.id))) })] })) }), _jsxs(Panel, { titulo: "Gu\u00EDa r\u00E1pida para docentes", children: [_jsx("p", { children: "C\u00F3mo activar la cuenta, crear el grupo, imprimir tarjetas y usar los materiales, en dos p\u00E1ginas." }), _jsx("div", { className: "atajos", children: _jsx("a", { className: "boton boton--secundario", href: "/guias/guia-docentes.pdf", target: "_blank", rel: "noopener", children: "Abrir la gu\u00EDa (PDF)" }) })] })] }));
}
// ---------------------------------------------------------------- La historia
function PaginaHistoria() {
    useTitulo('La historia');
    const carga = useCarga(() => pedir('historia.json'), 'bib-historia');
    const [idioma, setIdioma] = useState('es');
    const [telon, setTelon] = useState(null);
    return (_jsx(Cargado, { carga: carga, children: (h) => telon !== null ? (_jsx(Telon, { h: h, idioma: idioma, n: telon, ir: setTelon })) : (_jsxs("div", { className: "bib-historia", children: [_jsx(Encabezado, { titulo: idioma === 'es' ? h.titulo : h.en_titulo, volver: VOLVER }), _jsx("p", { className: "sec no-imprimir bib-intro", children: h.intro }), _jsxs("div", { className: "atajos no-imprimir", children: [_jsxs("div", { className: "bib-idioma", role: "group", "aria-label": "Idioma de la historia", children: [_jsx("button", { type: "button", className: "boton boton--secundario", "aria-pressed": idioma === 'es', onClick: () => setIdioma('es'), children: "Espa\u00F1ol" }), _jsx("button", { type: "button", className: "boton boton--secundario", "aria-pressed": idioma === 'en', onClick: () => setIdioma('en'), children: "English" })] }), _jsx(Boton, { icono: "proyectar", onClick: () => setTelon(0), children: "Proyectar" }), _jsx(Boton, { icono: "imprimir", onClick: () => window.print(), children: "Imprimir" })] }), h.escenas.map((e) => (_jsxs("article", { className: "bib-escena", children: [_jsx(Arte, { e: e }), _jsxs("div", { children: [_jsxs("p", { className: "meta", children: ["Escena ", e.n] }), _jsx("h2", { children: (e[idioma] ?? e.es).titulo }), (e[idioma] ?? e.es).parrafos.map((p, i) => (_jsx("p", { children: conPalabras(p, e.palabras) }, i)))] })] }, e.n))), h.personajes.length > 0 && (_jsx(Panel, { titulo: "Personajes como mediadores pedag\u00F3gicos", children: _jsx("ul", { className: "bib-personajes", children: h.personajes.map((p) => (_jsxs("li", { children: [_jsx("img", { src: base() + (p.imagen ?? `personajes/${p.nombre.toLowerCase()}-saludar.webp`), alt: "", onError: (ev) => (ev.currentTarget.style.visibility = 'hidden') }), _jsxs("span", { children: [_jsxs("strong", { children: [p.nombre, "."] }), " ", p.funcion] })] }, p.nombre))) }) }))] })) }));
}
function Arte({ e }) {
    const src = e.imagen ? base() + e.imagen : null;
    return src ? _jsx("img", { className: e.imagen ? 'bib-escena__img' : 'bib-escena__img bib-escena__img--personaje', src: src, alt: "", loading: "lazy" }) : _jsx("span", {});
}
/** Resalta las palabras en inglés de la escena dentro del párrafo. */
function conPalabras(texto, palabras) {
    const lista = palabras.filter((p) => p.length > 1).sort((a, b) => b.length - a.length);
    if (!lista.length)
        return texto;
    const re = new RegExp(`(${lista.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
    return texto.split(re).map((trozo, i) => (lista.includes(trozo) ? _jsx("mark", { className: "bib-magica", children: trozo }, i) : trozo));
}
/** La historia en grande para el telón: una escena por pantalla, sin datos de nadie. */
function Telon({ h, idioma, n, ir }) {
    const e = h.escenas[n];
    useEffect(() => {
        const tecla = (ev) => {
            if (ev.key === 'ArrowRight' && n < h.escenas.length - 1)
                ir(n + 1);
            else if (ev.key === 'ArrowLeft' && n > 0)
                ir(n - 1);
            else if (ev.key === 'Escape')
                ir(null);
        };
        window.addEventListener('keydown', tecla);
        document.documentElement.requestFullscreen?.().catch(() => { });
        return () => window.removeEventListener('keydown', tecla);
    }, [n, h.escenas.length, ir]);
    const salir = () => {
        if (document.fullscreenElement)
            void document.exitFullscreen().catch(() => { });
        ir(null);
    };
    return (_jsxs("div", { className: "bib-telon", children: [_jsxs("div", { className: "bib-telon__escena", children: [_jsx(Arte, { e: e }), _jsxs("div", { children: [_jsx("h2", { children: (e[idioma] ?? e.es).titulo }), (e[idioma] ?? e.es).parrafos.map((p, i) => (_jsx("p", { children: conPalabras(p, e.palabras) }, i)))] })] }), _jsxs("div", { className: "bib-telon__ctl", children: [_jsx(Boton, { icono: "anterior", onClick: () => ir(n - 1), disabled: n === 0, children: "Anterior" }), _jsxs("span", { className: "meta", children: [n + 1, " de ", h.escenas.length] }), _jsx(Boton, { variante: "primario", icono: "siguiente", onClick: () => ir(n + 1), disabled: n === h.escenas.length - 1, children: "Siguiente" }), _jsx(Boton, { icono: "cerrar", onClick: salir, children: "Terminar" })] })] }));
}
// ---------------------------------------------------------------- Recursos por tema
// Acepta youtube.com/watch?v=, youtu.be/, /shorts/ y /embed/.
const idVideo = (url) => /[?&]v=([\w-]{6,})/.exec(url)?.[1] ?? /(?:youtu\.be\/|\/shorts\/|\/embed\/)([\w-]{6,})/.exec(url)?.[1];
/**
 * Video de YouTube dentro de la página, en un cuadrito 16:9. Al principio es solo la miniatura
 * (liviana); el reproductor se carga al tocarla, desde youtube-nocookie.com (sin cookies hasta
 * que se reproduce). Se reproduce en YouTube, así que suma vistas al canal. Para cambiar un
 * video basta con cambiar su enlace en `biblioteca/recursos.json`.
 */
function VideoYoutube({ url, id }) {
    const [abierto, setAbierto] = useState(false);
    if (abierto) {
        return (_jsx("div", { className: "bib-video", children: _jsx("iframe", { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`, title: "Video de YouTube", allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullScreen: true, referrerPolicy: "strict-origin-when-cross-origin" }) }));
    }
    return (_jsxs("div", { className: "bib-video", children: [_jsxs("button", { type: "button", className: "bib-video__portada", onClick: () => setAbierto(true), "aria-label": "Ver el video aqu\u00ED", children: [_jsx("img", { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", loading: "lazy" }), _jsx("span", { className: "bib-video__play", "aria-hidden": "true", children: "\u25B6" })] }), _jsx("a", { className: "bib-video__fuera", href: url, target: "_blank", rel: "noopener", children: "Abrir en YouTube" })] }));
}
const nombreArchivo = (url) => decodeURIComponent(url.split('/').pop() ?? url).replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ');
function PaginaRecursos({ destacar }) {
    useTitulo('Recursos por tema');
    const carga = useCarga(() => pedir('recursos.json'), 'bib-recursos');
    useEffect(() => {
        if (destacar)
            setTimeout(() => document.getElementById(`tema-${destacar}`)?.scrollIntoView({ block: 'start' }), 200);
    }, [destacar]);
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Recursos por tema", volver: VOLVER }), _jsx("p", { className: "sec", children: "Recursos seleccionados: fichas descargables (British Council), videos de YouTube que se ven aqu\u00ED mismo y juegos en l\u00EDnea, as\u00ED que rev\u00EDselos antes de proyectarlos." }), _jsx(Cargado, { carga: carga, children: (d) => Object.entries(d.niveles).map(([clave, nivel]) => {
                    const temas = d.recursos.filter((r) => r.nivel === clave);
                    if (!temas.length)
                        return null;
                    return (_jsxs("section", { className: "bib-nivel", children: [_jsx("h2", { children: nivel.titulo }), _jsx("p", { className: "meta", children: nivel.territorio }), (nivel.importancia || nivel.pensum || nivel.evidencia) && (_jsxs("dl", { className: "bib-pensum", children: [nivel.importancia && (_jsxs(_Fragment, { children: [_jsx("dt", { children: "Meta" }), _jsx("dd", { children: nivel.importancia })] })), nivel.pensum && (_jsxs(_Fragment, { children: [_jsx("dt", { children: "Qu\u00E9 se ve" }), _jsx("dd", { children: nivel.pensum })] })), nivel.evidencia && (_jsxs(_Fragment, { children: [_jsx("dt", { children: "Evidencia" }), _jsx("dd", { children: nivel.evidencia })] }))] })), _jsx("div", { className: "bib-temas", children: temas.map((r) => (_jsxs("article", { id: `tema-${r.id}`, className: `bib-tema${destacar === r.id ? ' bib-tema--destacado' : ''}`, children: [_jsxs("div", { className: "bib-tema__cabeza", children: [r.imagen && _jsx("img", { src: base() + r.imagen, alt: "", loading: "lazy" }), _jsxs("div", { children: [_jsx("h3", { children: r.tema }), r.nota && _jsx("p", { className: "sec", children: r.nota })] })] }), r.videos.length > 0 && (_jsx("ul", { className: "bib-videos", children: r.videos.map((v) => {
                                                const vid = idVideo(v);
                                                return (_jsx("li", { children: vid ? (_jsx(VideoYoutube, { url: v, id: vid })) : (_jsx("a", { href: v, target: "_blank", rel: "noopener", children: "Ver el video" })) }, v));
                                            }) })), _jsxs("ul", { className: "bib-enlaces", children: [r.descargables.map((f) => (_jsx("li", { children: _jsxs("a", { href: f, target: "_blank", rel: "noopener", children: ["Ficha: ", nombreArchivo(f)] }) }, f))), r.juego_en_linea && _jsx("li", { children: _jsx("a", { href: r.juego_en_linea, target: "_blank", rel: "noopener", children: "Juego en l\u00EDnea (Kahoot)" }) })] })] }, r.id))) })] }, clave));
                }) })] }));
}
// ---------------------------------------------------------------- Banco de actividades
/** Solo las etiquetas de formato simples del contenido original; nada más pasa. */
function saneado(html) {
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
    const permitidas = new Set(['OL', 'UL', 'LI', 'STRONG', 'EM', 'B', 'I', 'P', 'BR']);
    const limpiar = (n) => {
        for (const hijo of [...n.children]) {
            limpiar(hijo);
            if (!permitidas.has(hijo.tagName))
                hijo.replaceWith(...hijo.childNodes);
            else
                for (const a of [...hijo.attributes])
                    hijo.removeAttribute(a.name);
        }
    };
    const raiz = doc.body.firstElementChild;
    limpiar(raiz);
    return raiz.innerHTML;
}
function PaginaActividades() {
    useTitulo('Banco de actividades');
    const carga = useCarga(() => pedir('actividades.json'), 'bib-actividades');
    const [nivel, setNivel] = useState('');
    const [tema, setTema] = useState('');
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Banco de actividades", volver: VOLVER }), _jsx(Cargado, { carga: carga, children: (d) => _jsx(Actividades, { lista: d.actividades, nivel: nivel, setNivel: setNivel, tema: tema, setTema: setTema }) })] }));
}
function Actividades({ lista, nivel, setNivel, tema, setTema }) {
    const niveles = useMemo(() => [...new Map(lista.map((a) => [a.nivel, a.nivel_nombre])).entries()], [lista]);
    const temas = useMemo(() => [...new Set(lista.filter((a) => !nivel || a.nivel === nivel).map((a) => a.tema))], [lista, nivel]);
    const vista = lista.filter((a) => (!nivel || a.nivel === nivel) && (!tema || a.tema === tema));
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "bib-filtros no-imprimir", children: [_jsxs("label", { className: "campo", children: [_jsx("span", { className: "campo__etiqueta", children: "Nivel" }), _jsxs("select", { className: "campo__control", value: nivel, onChange: (e) => (setNivel(e.target.value), setTema('')), children: [_jsx("option", { value: "", children: "Todos" }), niveles.map(([k, n]) => _jsx("option", { value: k, children: n }, k))] })] }), _jsxs("label", { className: "campo", children: [_jsx("span", { className: "campo__etiqueta", children: "Tema" }), _jsxs("select", { className: "campo__control", value: tema, onChange: (e) => setTema(e.target.value), children: [_jsx("option", { value: "", children: "Todos" }), temas.map((t) => _jsx("option", { value: t, children: t }, t))] })] }), _jsx(Boton, { icono: "imprimir", onClick: () => window.print(), children: "Imprimir" })] }), vista.length === 0 && _jsx(Vacio, { texto: "No hay actividades con ese filtro." }), vista.map((a) => (_jsxs("article", { className: "bib-actividad", children: [_jsxs("p", { className: "meta", children: [a.nivel_nombre, " \u00B7 ", a.tema, " \u00B7 ", a.estilo] }), _jsx("h2", { children: a.nombre }), _jsxs("dl", { className: "bib-ficha", children: [_jsx("dt", { children: "Recurso" }), _jsx("dd", { children: a.recurso }), _jsx("dt", { children: "DBA" }), _jsx("dd", { children: a.dba }), _jsx("dt", { children: "Est\u00E1ndar" }), _jsx("dd", { children: a.estandar }), a.adaptacion && (_jsxs(_Fragment, { children: [_jsx("dt", { children: "Adaptaci\u00F3n sugerida" }), _jsx("dd", { children: a.adaptacion })] }))] }), _jsx("div", { className: "bib-fases", children: ['enactiva', 'iconica', 'simbolica'].map((f) => a.fases[f] ? (_jsxs("section", { children: [_jsxs("h3", { children: ["Fase ", f === 'iconica' ? 'icónica' : f === 'simbolica' ? 'simbólica' : 'enactiva'] }), _jsx("div", { dangerouslySetInnerHTML: { __html: saneado(a.fases[f]) } })] }, f)) : null) })] }, `${a.nivel}-${a.nombre}`)))] }));
}
// ---------------------------------------------------------------- Documentos
function PaginaDocumento({ id }) {
    const carga = useCarga(() => pedir('documentos.json'), 'bib-documentos');
    return (_jsx(Cargado, { carga: carga, children: (d) => {
            const doc = d.documentos.find((x) => x.id === id);
            if (!doc)
                return _jsx(Vacio, { titulo: "No se encontr\u00F3 este documento", texto: "Vuelva a la biblioteca." });
            return _jsx(Documento, { titulo: doc.titulo, bloques: doc.bloques });
        } }));
}
function Documento({ titulo, bloques }) {
    useTitulo(titulo);
    // Los ítems seguidos van en una sola lista.
    const grupos = [];
    for (const b of bloques) {
        const ultimo = grupos[grupos.length - 1];
        if (b.t === 'item')
            Array.isArray(ultimo) ? ultimo.push(b) : grupos.push([b]);
        else
            grupos.push(b);
    }
    return (_jsxs("div", { className: "bib-doc", children: [_jsx(Encabezado, { titulo: titulo, volver: VOLVER }), _jsx("div", { className: "atajos no-imprimir", children: _jsx(Boton, { icono: "imprimir", onClick: () => window.print(), children: "Imprimir" }) }), grupos.map((g, i) => Array.isArray(g) ? (_jsx("ul", { children: g.map((b, j) => _jsx("li", { children: b.texto }, j)) }, i)) : g.t === 'titulo' ? ((g.n ?? 2) <= 2 ? _jsx("h2", { children: g.texto }, i) : _jsx("h3", { children: g.texto }, i)) : (_jsx("p", { children: g.texto }, i)))] }));
}
