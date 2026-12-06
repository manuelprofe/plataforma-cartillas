import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Plantilla única de material (esqueleto §4): un documento de bloques que se ve en pantalla (celular
// del docente) y se imprime (carta o media carta, @media print en material.css). El telón de
// proyectar lee el mismo documento (src/proyectar). El contenido nunca vive aquí: todo sale del
// documento. Lo que falta se muestra como hueco "Aquí irá…".
import { Fragment, useEffect, useRef, useState } from 'react';
import './material.css';
import { Boton, Encabezado, Enlace, Hueco, Panel, Fila } from '../adultos/base';
import { Icono } from '../adultos/Icono';
import { base, TIPO_NOMBRE } from './datos';
import { sonar } from './sonido';
import { NOMBRE } from '../marca';
import { CancionPantalla, LetraImpresa } from './Cancion';
import { FormatoPlaneador } from './Planeador';
// ---------------------------------------------------------------- Piezas de imagen
/** Texto con **negritas** (el único formato inline de los .md). */
export function Texto({ t }) {
    return (_jsx(_Fragment, { children: t.split(/\*\*/).map((parte, i) => (i % 2 ? _jsx("strong", { children: parte }, i) : _jsx(Fragment, { children: parte }, i))) }));
}
const ESTRELLA = (() => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 ? 4.5 : 10;
        pts.push(`${(10 + r * Math.cos(a)).toFixed(1)},${(10.5 + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(' ');
})();
/** N estrellas en filas de cinco: la cantidad que acompaña al numeral. */
export function Estrellas({ n }) {
    const filas = Math.ceil(n / 5);
    const ancho = Math.min(n, 5) * 24;
    return (_jsx("svg", { className: "mat-estrellas", viewBox: `0 0 ${ancho} ${filas * 24}`, role: "img", "aria-label": `${n} estrellas`, children: Array.from({ length: n }, (_, i) => (_jsx("polygon", { points: ESTRELLA, transform: `translate(${(i % 5) * 24} ${Math.floor(i / 5) * 24})`, fill: "#ffd23f", stroke: "#4a2a14", strokeWidth: "1.4", strokeLinejoin: "round" }, i))) }));
}
function Img({ src, alt = '', tam }) {
    return _jsx("img", { src: base() + src, alt: alt, width: tam, height: tam, decoding: "async", draggable: false });
}
/** Lo que se ve de una palabra: su imagen, el objeto o la mano, y las estrellas si es un número. */
export function Visual({ p, tam }) {
    return (_jsxs("span", { className: "mat-visual", children: [p.imagen && _jsx(Img, { src: p.imagen, tam: tam, alt: p.alt ?? '' }), p.cantidad ? _jsx(Estrellas, { n: p.cantidad }) : null, p.apoyo && _jsx(Img, { src: p.apoyo, tam: tam })] }));
}
/** Marca de cada fila de la prueba (sol, luna…): la hoja del niño no lleva número ni texto. */
function MarcaFila({ nombre }) {
    const n = nombre.toLowerCase();
    const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };
    let dibujo;
    if (n === 'sol')
        dibujo = (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "16", cy: "16", r: "6", ...trazo }), [0, 45, 90, 135, 180, 225, 270, 315].map((a) => (_jsx("path", { d: "M16 4v4", transform: `rotate(${a} 16 16)`, ...trazo }, a)))] }));
    else if (n === 'luna')
        dibujo = _jsx("path", { d: "M24 20A10 10 0 1 1 12 6a8 8 0 0 0 12 14z", ...trazo });
    else if (n === 'árbol')
        dibujo = (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "16", cy: "12", r: "8", ...trazo }), _jsx("path", { d: "M16 20v9M12 29h8", ...trazo })] }));
    else if (n === 'estrella')
        dibujo = _jsx("polygon", { points: "16,3 19.5,12 29,12.6 21.6,18.6 24,28 16,22.8 8,28 10.4,18.6 3,12.6 12.5,12", ...trazo });
    else if (n === 'nube')
        dibujo = _jsx("path", { d: "M9 24a6 6 0 0 1-.6-11.9A8 8 0 0 1 23.6 11 6.5 6.5 0 0 1 23 24z", ...trazo });
    else if (n === 'flor')
        dibujo = (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "16", cy: "13", r: "3", ...trazo }), [0, 72, 144, 216, 288].map((a) => (_jsx("circle", { cx: "16", cy: "6.5", r: "3.5", transform: `rotate(${a} 16 13)`, ...trazo }, a))), _jsx("path", { d: "M16 21v9", ...trazo })] }));
    else
        dibujo = _jsx("text", { x: "16", y: "22", textAnchor: "middle", fontSize: "16", children: nombre.slice(0, 1) });
    return (_jsx("svg", { className: "mat-marca", viewBox: "0 0 32 32", role: "img", "aria-label": nombre, children: dibujo }));
}
function SonidoBoton({ audio, veces = 1, etiqueta }) {
    if (!audio)
        return null;
    return (_jsx("button", { type: "button", className: "mat-oir", onClick: () => sonar(audio, { veces }), "aria-label": etiqueta, children: _jsx(Icono, { nombre: "sonido" }) }));
}
function TarjetaPalabra({ b, ctx }) {
    const lamina = ctx.material.tipo === 'laminas';
    const dentro = (_jsxs(_Fragment, { children: [_jsx(Visual, { p: b, tam: lamina ? 120 : 64 }), _jsx("span", { className: "mat-palabra__en", children: b.palabra }), _jsx("span", { className: "mat-palabra__suena", children: b.suena }), !lamina && _jsx("span", { className: "mat-palabra__es", children: b.es })] }));
    const clase = `mat-palabra${lamina ? ' mat-palabra--lamina' : ''}`;
    if (ctx.modo === 'impresion')
        return _jsx("div", { className: clase, children: dentro });
    return (_jsxs("button", { type: "button", className: clase, onClick: () => sonar(b.audio), "aria-label": `Oír ${b.palabra}`, children: [dentro, _jsx("span", { className: "mat-palabra__oir", "aria-hidden": "true", children: _jsx(Icono, { nombre: "sonido" }) })] }));
}
function CeldaImagen({ it, etiquetas, tam }) {
    return (_jsxs("li", { className: "mat-celda", children: [_jsx(Visual, { p: it, tam: tam }), etiquetas && it.palabra && _jsx("span", { children: it.palabra })] }));
}
function ItemPrueba({ b, ctx }) {
    const verObjetivo = !ctx.oculta.has('objetivo');
    const imp = ctx.modo === 'impresion';
    return (_jsxs("div", { className: "mat-item", children: [_jsxs("div", { className: "mat-item__cab", children: [_jsx(MarcaFila, { nombre: b.fila }), verObjetivo && (_jsxs("span", { className: "objetivo", children: [_jsx("span", { className: "meta", children: "Suena dos veces" }), _jsx("strong", { children: b.objetivo })] })), !imp && _jsx(SonidoBoton, { audio: b.audio, veces: 2, etiqueta: `Oír ${b.objetivo} dos veces` })] }), _jsx("ol", { className: "mat-item__opciones", children: b.opciones.map((o, i) => (_jsxs("li", { className: imp && verObjetivo && i + 1 === b.respuesta ? 'correcta' : '', children: [_jsx(Visual, { p: o, tam: 56 }), imp && verObjetivo && i + 1 === b.respuesta && _jsx("span", { className: "correcta__marca", children: "Respuesta" })] }, i))) })] }));
}
function Momento({ b, ctx }) {
    const m = /^\*\*(.+?)\*\*\s*(.*)$/.exec(b.momento);
    const titulo = m ? m[1].replace(/\.$/, '') : b.momento;
    const cuerpo = m ? m[2] : '';
    const enlaces = b.enlaces?.map((e) => ctx.rutaMaterial ? (_jsx(Enlace, { ruta: ctx.rutaMaterial(e.id), className: "mat-chip", children: e.texto }, e.id)) : (_jsx("span", { className: "mat-chip", children: e.texto }, e.id)));
    const hay = cuerpo || b.material || b.observar || b.sinProyector;
    return (_jsx("li", { className: "mat-momento", children: _jsxs("details", { open: ctx.abrirMomentos, className: "mat-momento__det", children: [_jsxs("summary", { children: [_jsxs("span", { className: "mat-momento__min", children: [b.minutos, " min"] }), _jsx("span", { className: "mat-momento__tit", children: titulo }), b.ritmo && _jsx("span", { className: "meta mat-momento__ritmo", children: b.ritmo })] }), hay ? (_jsxs("dl", { children: [cuerpo && (_jsxs("div", { children: [_jsx("dt", { className: "sr", children: "Qu\u00E9 se hace" }), _jsx("dd", { children: _jsx(Texto, { t: cuerpo }) })] })), b.material && (_jsxs("div", { children: [_jsx("dt", { children: "Material" }), _jsxs("dd", { children: [b.material, enlaces && _jsx("span", { className: "mat-chips", children: enlaces })] })] })), b.observar && (_jsxs("div", { children: [_jsx("dt", { children: "Qu\u00E9 observar" }), _jsx("dd", { children: b.observar })] })), b.sinProyector && (_jsxs("div", { children: [_jsx("dt", { children: "Sin proyector" }), _jsx("dd", { children: b.sinProyector })] }))] })) : null] }) }));
}
function MomentoImpreso({ b }) {
    const m = /^\*\*(.+?)\*\*\s*(.*)$/.exec(b.momento);
    return (_jsxs("tr", { children: [_jsx("td", { className: "num", children: b.minutos }), _jsx("td", { children: m ? (_jsxs(_Fragment, { children: [_jsx("strong", { children: m[1] }), " ", m[2] && _jsx(Texto, { t: m[2] })] })) : (b.momento) }), _jsx("td", { children: b.material }), _jsx("td", { children: b.observar }), _jsx("td", { children: b.sinProyector })] }));
}
function BloqueUno({ b, ctx }) {
    switch (b.tipo) {
        case 'titulo':
            return _jsx("h2", { className: "mat-titulo h3", children: b.texto });
        case 'parrafo':
            return (_jsx("p", { className: "mat-parrafo", children: _jsx(Texto, { t: b.texto }) }));
        case 'lista':
            return (_jsx("ul", { className: "mat-lista", children: b.items.map((x, i) => (_jsx("li", { children: _jsx(Texto, { t: x }) }, i))) }));
        case 'tabla':
            return (_jsx("div", { className: "mat-tabla", children: _jsxs("table", { children: [_jsx("thead", { children: _jsx("tr", { children: b.columnas.map((c) => (_jsx("th", { scope: "col", children: c }, c))) }) }), _jsx("tbody", { children: b.filas.map((f, i) => (_jsx("tr", { children: f.map((c, j) => (_jsx("td", { "data-etiqueta": b.columnas[j], children: _jsx(Texto, { t: c }) }, j))) }, i))) })] }) }));
        case 'consigna':
            return (_jsxs("div", { className: "mat-consigna", children: [b.iconos.length > 0 && (_jsx("span", { className: "mat-consigna__iconos", children: b.iconos.map((i) => (_jsx(Img, { src: i, tam: 40 }, i))) })), _jsx("p", { children: b.texto }), ctx.modo === 'pantalla' && _jsx(SonidoBoton, { audio: b.audio, etiqueta: "O\u00EDr la consigna" })] }));
        case 'item-prueba':
            return _jsx(ItemPrueba, { b: b, ctx: ctx });
        case 'imagenes':
            return (_jsxs("div", { className: `mat-imagenes${b.recortable ? ' mat-imagenes--recortable' : ''}`, children: [b.titulo && _jsx("h3", { className: "mat-imagenes__tit", children: b.titulo }), _jsx("ul", { style: { ['--cols']: b.columnas }, children: b.items.map((it, i) => (_jsx(CeldaImagen, { it: it, etiquetas: b.etiquetas, tam: 64 }, i))) })] }));
        case 'guion':
            return (_jsxs("blockquote", { className: "mat-guion", children: [_jsx("span", { className: "mat-etiqueta", children: "Lo que dice el docente" }), _jsx(Texto, { t: b.texto })] }));
        case 'clave':
            return (_jsxs("div", { className: "mat-clave", children: [_jsx("span", { className: "mat-etiqueta", children: "Clave" }), _jsx("p", { children: _jsx(Texto, { t: b.texto }) }), ctx.modo === 'pantalla' && _jsx("p", { className: "meta", children: "Solo aparece en su pantalla y en la hoja del docente, y nunca se proyecta." })] }));
        case 'casillas':
            return (_jsx("div", { className: "mat-tabla mat-casillas", children: _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", children: "Se marca" }), b.columnas.map((c) => (_jsx("th", { scope: "col", children: c }, c)))] }) }), _jsx("tbody", { children: b.filas.map((f) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: f }), b.columnas.map((c) => (_jsx("td", { children: _jsx("span", { className: "mat-caja" }) }, c)))] }, f))) })] }) }));
        case 'nota':
            return ctx.modo === 'impresion' ? (_jsxs("div", { className: "mat-nota", children: [_jsx("span", { className: "mat-etiqueta", children: b.etiqueta }), _jsx("span", { className: "mat-rayas" }), _jsx("span", { className: "mat-rayas" })] })) : (_jsxs("p", { className: "meta mat-nota-pantalla", children: [b.etiqueta, ": la hoja impresa trae renglones al final para escribirlas."] }));
        case 'hueco':
            if (ctx.modo === 'impresion')
                return b.imprime ? _jsx("div", { className: "mat-hueco-imp", children: b.titulo }) : null;
            return _jsx(Hueco, { titulo: b.titulo, texto: "Llega con la pr\u00F3xima versi\u00F3n de la cartilla y traer\u00E1:", trae: b.trae });
        case 'cancion':
            return ctx.modo === 'impresion' ? _jsx(LetraImpresa, { ingles: b.ingles, lineas: b.lineas }) : _jsx(CancionPantalla, { audio: b.audio, ingles: b.ingles, lineas: b.lineas });
        default:
            return null;
    }
}
/** Recorre los bloques agrupando los que van juntos (palabras, momentos, imágenes con título). */
export function Bloques({ bloques, ctx }) {
    const visibles = bloques.filter((b) => {
        if (ctx.oculta.has(b.tipo))
            return false;
        if (b.solo === 'docente' && ctx.oculta.has('docente'))
            return false;
        return true;
    });
    const salida = [];
    for (let i = 0; i < visibles.length;) {
        const b = visibles[i];
        const mismo = (t) => {
            let j = i;
            while (j < visibles.length && visibles[j].tipo === t)
                j++;
            return visibles.slice(i, j);
        };
        if (b.tipo === 'palabra') {
            const grupo = mismo('palabra');
            salida.push(_jsx("div", { className: "mat-palabras", children: grupo.map((p) => (_jsx(TarjetaPalabra, { b: p, ctx: ctx }, p.palabra))) }, i));
            i += grupo.length;
        }
        else if (b.tipo === 'momento') {
            const grupo = mismo('momento');
            salida.push(ctx.modo === 'impresion' ? (_jsx("div", { className: "mat-tabla mat-momentos-imp", children: _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Min" }), _jsx("th", { children: "Momento" }), _jsx("th", { children: "Material" }), _jsx("th", { children: "Qu\u00E9 observar" }), _jsx("th", { children: "Sin proyector" })] }) }), _jsx("tbody", { children: grupo.map((m, k) => (_jsx(MomentoImpreso, { b: m }, k))) })] }) }, i)) : (_jsx("ol", { className: "mat-momentos", children: grupo.map((m, k) => (_jsx(Momento, { b: m, ctx: ctx }, k))) }, i)));
            i += grupo.length;
        }
        else if (b.tipo === 'item-prueba') {
            const grupo = mismo('item-prueba');
            salida.push(_jsx("div", { className: "mat-items", children: grupo.map((it, k) => (_jsx(BloqueUno, { b: it, ctx: ctx }, k))) }, i));
            i += grupo.length;
        }
        else if (b.tipo === 'imagenes' && b.titulo) {
            const grupo = mismo('imagenes');
            salida.push(_jsx("div", { className: "mat-imagenes-grupo", children: grupo.map((g, k) => (_jsx(BloqueUno, { b: g, ctx: ctx }, k))) }, i));
            i += grupo.length;
        }
        else {
            salida.push(_jsx(BloqueUno, { b: b, ctx: ctx }, i));
            i += 1;
        }
    }
    return _jsx(_Fragment, { children: salida });
}
/** Bloques de un material en pantalla, sin cabecera (los usa Planear para mostrar los dos planeadores). */
export function CuerpoMaterial({ material, rutaMaterial, abrirMomentos, nombreTema, otros, temaId }) {
    if (material.tipo === 'planeador')
        return _jsx(FormatoPlaneador, { material: material, nombreTema: nombreTema ?? '', rutaMaterial: rutaMaterial, otros: otros, temaId: temaId });
    return (_jsx("div", { className: "mat-cuerpo", children: _jsx(Bloques, { bloques: material.bloques, ctx: { modo: 'pantalla', material, oculta: new Set(), rutaMaterial, abrirMomentos } }) }));
}
// ---------------------------------------------------------------- Impresión
function Hoja({ material, impresion, nombreTema, copia, bloques }) {
    const oculta = new Set(impresion.oculta ?? []);
    const nino = oculta.size > 0;
    const ctx = { modo: 'impresion', material, oculta, abrirMomentos: true };
    return (_jsxs("section", { className: "mat-hoja", "data-copia": copia, children: [_jsxs("header", { className: "mat-hoja__cab", children: [_jsxs("span", { children: [NOMBRE, " \u00B7 ", nombreTema] }), nino && _jsx("span", { className: "mat-hoja__nombre", children: "Nombre:" })] }), material.tipo !== 'planeador' && material.tipo !== 'ficha' && material.tipo !== 'laminas' && _jsx("h1", { className: "mat-hoja__titulo", children: material.titulo }), material.avisoColor && _jsx("p", { className: "mat-hoja__aviso", children: material.avisoColor }), _jsx("div", { className: "mat-hoja__cuerpo", children: material.tipo === 'planeador' ? _jsx(FormatoPlaneador, { material: material, nombreTema: nombreTema, impreso: true }) : _jsx(Bloques, { bloques: bloques, ctx: ctx }) }), _jsxs("footer", { className: "mat-hoja__pie", children: [_jsxs("span", { children: [material.tipo === 'laminas' ? material.titulo : TIPO_NOMBRE[material.tipo], material.tipo === 'ficha' ? ` · ${material.titulo}` : ''] }), material.tipo === 'prueba' && nino && _jsx("span", { children: "Sin nota ni puntaje" })] })] }));
}
function Impreso({ material, indice, nombreTema }) {
    const impresion = material.impresiones?.[indice] ?? { nombre: 'Hoja' };
    const formato = impresion.formato ?? material.formatos.imprimir;
    const copias = impresion.copias ?? material.formatos.copias;
    const incluye = impresion.incluye;
    const bloques = material.bloques.filter((b) => !incluye || incluye.includes(b.tipo));
    // Láminas: una por media hoja. El resto: el documento entero, tantas veces como pida la hoja.
    const porPalabra = incluye?.length === 1 && incluye[0] === 'palabra';
    const hojas = porPalabra ? bloques.map((b) => [b]) : Array.from({ length: copias }, () => bloques);
    return (_jsx("div", { className: `mat-imp mat-imp--${formato}`, "data-formato": formato, "data-hoja": indice, children: hojas.map((bl, i) => (_jsx(Hoja, { material: material, impresion: impresion, nombreTema: nombreTema, copia: i + 1, bloques: bl }, i))) }));
}
// ---------------------------------------------------------------- Pantalla del material
const FORMATO_ETIQUETA = { carta: 'Carta', 'media-carta': 'Media carta · dos por hoja' };
export function MaterialPantalla({ material, nombreTema, volver, rutaProyectar, rutaMaterial }) {
    const [hoja, setHoja] = useState(0);
    const [eligiendo, setEligiendo] = useState(false);
    const [pedir, setPedir] = useState(0);
    const impresiones = material.impresiones ?? [];
    const proyecta = material.privacidad === 'publico' && material.formatos.proyectar !== 'no';
    const primero = useRef(true);
    // Imprimir es dos pasos: se elige la hoja (se pinta) y, ya pintada, se abre el diálogo del navegador.
    useEffect(() => {
        if (primero.current) {
            primero.current = false;
            return;
        }
        const id = window.requestAnimationFrame(() => window.print());
        return () => window.cancelAnimationFrame(id);
    }, [pedir]);
    const imprimir = (i) => {
        setHoja(i);
        setEligiendo(false);
        setPedir((n) => n + 1);
    };
    return (_jsxs("article", { className: "mat", children: [_jsxs("div", { className: "mat-pantalla", children: [_jsx(Encabezado, { titulo: material.titulo, meta: material.subtitulo, volver: volver }), _jsxs("div", { className: "mat-marcas", children: [_jsxs("span", { className: "mat-marca-fmt", children: [_jsx(Icono, { nombre: "imprimir" }), FORMATO_ETIQUETA[material.formatos.imprimir]] }), _jsxs("span", { className: "mat-marca-fmt", children: [_jsx(Icono, { nombre: "proyectar" }), material.formatos.proyectar === 'todo' ? 'Se proyecta' : material.formatos.proyectar === 'solo-consignas' ? 'Se proyecta la instrucción' : 'No se proyecta'] })] }), _jsxs("div", { className: "mat-acciones", children: [proyecta && (_jsx(Boton, { icono: "proyectar", ruta: rutaProyectar, variante: material.tipo === 'laminas' || material.tipo === 'prueba' ? 'primario' : 'secundario', children: "Proyectar" })), _jsx(Boton, { icono: "imprimir", variante: proyecta && (material.tipo === 'laminas' || material.tipo === 'prueba') ? 'secundario' : 'primario', onClick: () => (impresiones.length > 1 ? setEligiendo((v) => !v) : imprimir(0)), children: "Imprimir" })] }), eligiendo && (_jsx(Panel, { titulo: "\u00BFQu\u00E9 hoja imprime?", children: _jsx("div", { className: "mat-hojas", children: impresiones.map((h, i) => (_jsx(Boton, { ancho: true, onClick: () => imprimir(i), children: h.nombre }, h.nombre))) }) })), material.avisoColor && _jsx("p", { className: "nota", children: material.avisoColor }), _jsx(CuerpoMaterial, { material: material, rutaMaterial: rutaMaterial, nombreTema: nombreTema, temaId: material.tema })] }), _jsx(Impreso, { material: material, indice: hoja, nombreTema: nombreTema })] }));
}
// ---------------------------------------------------------------- Hueco: lo que aún no tiene contenido
export function MaterialHueco({ nombre, aqui, tipo, tema, volver, mientras }) {
    return (_jsx("article", { className: "mat", children: _jsxs("div", { className: "mat-pantalla", children: [_jsx(Encabezado, { titulo: nombre, meta: tema, volver: volver }), _jsx("div", { className: "mat-acciones", children: _jsx(Boton, { icono: "imprimir", disabled: true, children: "Imprimir" }) }), _jsx(Hueco, { titulo: `Aquí irá ${aqui}`, texto: "Llega con la pr\u00F3xima versi\u00F3n de la cartilla y traer\u00E1:", trae: tipo?.trae }), mientras.length > 0 && (_jsxs(_Fragment, { children: [_jsx("h2", { className: "h3", children: "Mientras tanto" }), _jsx(Panel, { filas: true, children: mientras.map((m) => (_jsx(Fila, { ruta: m.ruta, icono: "documento", titulo: m.titulo }, m.ruta))) })] }))] }) }));
}
