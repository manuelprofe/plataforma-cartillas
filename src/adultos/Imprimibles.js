import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Lo que el docente imprime (regla 9; esqueleto §2.5): las tarjetas de entrada, 8 por hoja carta,
// y la lista del grupo para marcar estrellas. En pantalla es una vista previa; la hoja sale con
// @media print (docente.css). El PIN nunca se pinta en pantalla: sus tres imágenes solo aparecen
// al imprimir, y solo para los niños cuyo PIN se generó en esta sesión (la base no lo guarda legible).
import { useState } from 'react';
import { DibujoPin } from '../entrada/pin';
import { Boton, Encabezado, Panel, Vacio } from './base';
import { Confirmar, textoAccion, useTitulo } from './comun';
import { cambiarPin, pinDe, URL_PUBLICA } from './docente';
import { Cara } from './docenteComun';
import { crearQr, trazoQr } from './qr';
const rutaGrupo = (id) => `/docente/grupos/${encodeURIComponent(id)}`;
function Qr({ texto }) {
    const { trazo, lado } = trazoQr(crearQr(texto));
    return (_jsxs("svg", { className: "qr", viewBox: `0 0 ${lado} ${lado}`, role: "img", "aria-label": `Código QR de ${texto}`, shapeRendering: "crispEdges", children: [_jsx("rect", { width: lado, height: lado, fill: "#fff" }), _jsx("path", { d: trazo, fill: "#000" })] }));
}
const SIN_HTTPS = URL_PUBLICA.replace(/^https?:\/\//, '');
function TarjetaEntrada({ nino, grupo, paquete, pin }) {
    return (_jsx("article", { className: "tarjeta-caja", children: _jsxs("div", { className: "tarjeta", children: [_jsxs("div", { className: "tarjeta__quien", children: [_jsx(Cara, { paquete: paquete, avatar: nino.avatar, className: "tarjeta__cara" }), _jsxs("p", { children: [_jsx("strong", { children: nino.apodo }), _jsxs("span", { children: ["Grupo ", grupo.nombre] })] })] }), _jsxs("div", { className: "tarjeta__qr", children: [_jsx(Qr, { texto: `${URL_PUBLICA}/t/${grupo.codigo}` }), _jsx("p", { className: "tarjeta__codigo", children: grupo.codigo })] }), _jsxs("ol", { className: "tarjeta__pasos", children: [_jsxs("li", { children: ["Escanee el cuadro, o escriba el c\u00F3digo en ", SIN_HTTPS] }), _jsx("li", { children: "Toque la cara del ni\u00F1o." }), _jsx("li", { children: "Toque sus tres im\u00E1genes en orden." })] }), _jsxs("div", { className: "tarjeta__pin", children: [_jsx("span", { className: "tarjeta__pin-titulo", children: "Su clave" }), [0, 1, 2].map((i) => (_jsxs("span", { className: "tarjeta__imagen", children: [_jsx("span", { className: "solo-pantalla" }), _jsx("span", { className: "solo-impresion", children: _jsx(DibujoPin, { cifra: Number(pin[i]), tam: 64 }) })] }, i)))] })] }) }));
}
export function Tarjetas({ grupo, ninos, paquete, solo, sinRed }) {
    useTitulo(`Tarjetas · ${grupo.nombre}`);
    const [, repintar] = useState(0);
    const [ocupado, setOcupado] = useState(false);
    const [error, setError] = useState();
    const elegidos = solo ? ninos.filter((n) => n.id === solo) : ninos;
    const listos = elegidos.filter((n) => pinDe(n.id));
    const sinPin = elegidos.filter((n) => !pinDe(n.id));
    const sinAutorizar = listos.filter((n) => !n.autorizacion);
    const generar = async () => {
        setOcupado(true);
        setError(undefined);
        try {
            for (const n of sinPin)
                await cambiarPin(n.id);
        }
        catch (e) {
            setError(textoAccion(e));
        }
        finally {
            setOcupado(false);
            repintar((v) => v + 1);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: "no-imprimir", children: _jsx(Encabezado, { titulo: solo && elegidos[0] ? `Tarjeta de ${elegidos[0].apodo}` : 'Tarjetas de entrada', meta: "Ocho por hoja carta, con l\u00EDnea de corte.", volver: { ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` } }) }), elegidos.length === 0 ? (_jsx(Panel, { children: _jsx(Vacio, { titulo: "No hay tarjetas para imprimir", texto: "Agregue ni\u00F1os al grupo y vuelva aqu\u00ED." }) })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "no-imprimir imprimir-cabeza", children: _jsxs(Panel, { children: [_jsx("p", { className: "sec", children: "El PIN de cada ni\u00F1o no se ve en pantalla porque sus tres im\u00E1genes aparecen solo en la hoja impresa, y por seguridad el PIN no se guarda legible, as\u00ED que si recarga esta p\u00E1gina, genere uno nuevo." }), sinAutorizar.length > 0 && (_jsxs("p", { className: "meta", children: ["Sin autorizaci\u00F3n marcada: ", sinAutorizar.map((n) => n.apodo).join(', '), ". Sus tarjetas no abren la entrada hasta que la marque."] })), sinPin.length > 0 && (_jsxs("div", { className: "item__acciones", children: [_jsx(Confirmar, { principal: listos.length === 0, etiqueta: sinPin.length === 1 ? 'Generar un PIN nuevo' : `Generar PIN nuevos para ${sinPin.length} niños`, pregunta: "\u00BFGenerar PIN nuevos? Las tarjetas anteriores de estos ni\u00F1os dejan de servir.", si: "S\u00ED, generar", disabled: sinRed || ocupado, alConfirmar: () => void generar() }), sinRed && _jsx("span", { className: "meta", children: "Necesita internet" })] })), _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: error }), listos.length > 0 && (_jsx("div", { children: _jsxs(Boton, { variante: "primario", icono: "imprimir", onClick: () => window.print(), children: ["Imprimir ", listos.length === 1 ? 'la tarjeta' : `${listos.length} tarjetas`] }) }))] }) }), _jsx("div", { className: "tarjetas imprimible", children: listos.map((n) => (_jsx(TarjetaEntrada, { nino: n, grupo: grupo, paquete: paquete, pin: pinDe(n.id) }, n.id))) })] }))] }));
}
/** Cuántas fechas lleva la lista: ocho clases bastan para un período. */
const FECHAS = 8;
export function ListaEstrellas({ grupo, ninos }) {
    useTitulo(`Lista · ${grupo.nombre}`);
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "no-imprimir", children: [_jsx(Encabezado, { titulo: "Lista para calcoman\u00EDas", meta: "En orden alfab\u00E9tico, con casillas para participar y colaborar por fecha.", volver: { ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` } }), ninos.length > 0 && (_jsx("div", { className: "imprimir-cabeza", children: _jsx(Boton, { variante: "primario", icono: "imprimir", onClick: () => window.print(), children: "Imprimir lista" }) }))] }), ninos.length === 0 ? (_jsx(Panel, { children: _jsx(Vacio, { titulo: "No hay ni\u00F1os en la lista", texto: "Agregue ni\u00F1os al grupo y vuelva aqu\u00ED." }) })) : (_jsxs("div", { className: "imprimible lista-hoja", children: [_jsxs("h2", { className: "solo-impresion", children: ["Lista del grupo ", grupo.nombre, " \u00B7 Calcoman\u00EDas"] }), _jsx("p", { className: "meta lista-hoja__ayuda", children: "P: participar (mano levantada) y C: colaborar (dos manos); como cada casilla es una calcoman\u00EDa, marque la casilla en la fecha de la clase y p\u00E1selas a la plataforma despu\u00E9s." }), _jsx("div", { className: "lista-hoja__tabla", children: _jsxs("table", { children: [_jsxs("thead", { children: [_jsxs("tr", { children: [_jsx("th", { scope: "col", rowSpan: 2, children: "Apodo" }), Array.from({ length: FECHAS }, (_, i) => (_jsxs("th", { scope: "colgroup", colSpan: 2, className: "fecha-celda", children: [_jsx("span", { className: "solo-impresion", children: "Fecha" }), _jsxs("span", { className: "solo-pantalla", children: ["Fecha ", i + 1] })] }, i)))] }), _jsx("tr", { children: Array.from({ length: FECHAS }, (_, i) => (_jsx(FragmentoPC, {}, i))) })] }), _jsx("tbody", { children: ninos.map((n) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: n.apodo }), Array.from({ length: FECHAS * 2 }, (_, i) => (_jsx("td", { children: _jsx("span", { className: "caja-marca" }) }, i)))] }, n.id))) })] }) })] }))] }));
}
function FragmentoPC() {
    return (_jsxs(_Fragment, { children: [_jsx("th", { scope: "col", className: "pc", children: "P" }), _jsx("th", { scope: "col", className: "pc", children: "C" })] }));
}
