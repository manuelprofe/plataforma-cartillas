import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Coordinador: planeaciones que entregan los docentes de su colegio (/colegio/planeaciones).
// Las ve en el formato del colegio, las marca como revisadas o pide ajustes con un comentario,
// y las baja en Word desde el mismo formato. Datos en entregas_planeacion (migración 015).
import { useState } from 'react';
import { Boton, Encabezado, Fila, Panel, Vacio } from './base';
import { Cargado, textoAccion, useCarga, useTitulo } from './comun';
import { entregasColegio, NOMBRE_ESTADO, revisarEntrega } from './entregas';
import { PlanEnFormato } from '../armador/Armador';
import '../armador/armador.css';
const RUTA = '/colegio/planeaciones';
const rutaEntrega = (e) => `${RUTA}/${encodeURIComponent(e.docente_id)}/${encodeURIComponent(e.planeacion_id)}`;
const fecha = (iso) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
const ORDEN = ['por-revisar', 'ajustar', 'revisada'];
export function EstadoEntregaChip({ estado }) {
    return _jsx("span", { className: `estado-entrega estado-entrega--${estado}`, children: NOMBRE_ESTADO[estado] });
}
export function PlaneacionesColegio({ resto }) {
    const [docente, id] = resto;
    return docente && id ? _jsx(RevisarEntrega, { docente: docente, id: id }) : _jsx(ListaEntregas, {});
}
function ListaEntregas() {
    useTitulo('Planeaciones');
    const carga = useCarga(entregasColegio, 'entregas');
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Planeaciones", meta: "Las que entregan sus docentes, para revisar y bajar en Word" }), _jsx(Cargado, { carga: carga, children: (lista) => lista.length === 0 ? (_jsx(Panel, { children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay entregas", texto: "Cuando un docente arme su planeaci\u00F3n y toque Entregar, llega aqu\u00ED en el formato del colegio, as\u00ED que ya no hace falta pedirlas por correo ni impresas." }) })) : (_jsxs(_Fragment, { children: [_jsx(Resumen, { lista: lista }), ORDEN.map((estado) => {
                            const del = lista.filter((e) => e.estado === estado);
                            if (!del.length)
                                return null;
                            return (_jsx(Panel, { titulo: `${NOMBRE_ESTADO[estado]} (${del.length})`, filas: true, children: del.map((e) => (_jsx(Fila, { ruta: rutaEntrega(e), icono: "planear", titulo: e.titulo, detalle: `${e.docente_nombre} · entregada el ${fecha(e.entregada)}` }, `${e.docente_id}-${e.planeacion_id}`))) }, estado));
                        })] })) })] }));
}
/** Cuántas entregó cada docente y cuántas faltan por revisar. */
function Resumen({ lista }) {
    const docentes = [...new Set(lista.map((e) => e.docente_nombre))].sort((a, b) => a.localeCompare(b, 'es'));
    return (_jsx(Panel, { titulo: "Por docente", filas: true, children: docentes.map((d) => {
            const suyas = lista.filter((e) => e.docente_nombre === d);
            const porRevisar = suyas.filter((e) => e.estado === 'por-revisar').length;
            return _jsx(Fila, { icono: "cuenta", titulo: d, detalle: `${suyas.length} ${suyas.length === 1 ? 'entregada' : 'entregadas'}${porRevisar ? ` · ${porRevisar} por revisar` : ' · todas revisadas'}` }, d);
        }) }));
}
function RevisarEntrega({ docente, id }) {
    const [vuelta, setVuelta] = useState(0);
    const carga = useCarga(entregasColegio, `entregas-${vuelta}`);
    const e = carga.datos?.find((x) => x.docente_id === docente && x.planeacion_id === id);
    useTitulo(e ? e.titulo : 'Planeación');
    return (_jsx(Cargado, { carga: carga, children: () => !e ? (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Planeaci\u00F3n", volver: { ruta: RUTA, etiqueta: 'Planeaciones' } }), _jsx(Panel, { children: _jsx(Vacio, { texto: "Esa entrega ya no est\u00E1: el docente pudo retirarla." }) })] })) : (_jsx(PlanEnFormato, { plan: { ...e.datos, id: e.planeacion_id }, docente: e.docente_nombre, volver: { ruta: RUTA, etiqueta: 'Planeaciones' }, antes: _jsxs("div", { className: "revisar-atajo no-imprimir", children: [_jsxs("span", { children: [e.docente_nombre, " \u00B7 ", _jsx(EstadoEntregaChip, { estado: e.estado })] }), _jsx("a", { className: "boton boton--primario", href: "#revision", children: "Revisar" })] }), children: _jsx(FormRevisar, { entrega: e, alListo: () => setVuelta((v) => v + 1) }) })) }));
}
function FormRevisar({ entrega, alListo }) {
    const [comentario, setComentario] = useState(entrega.comentario ?? '');
    const [ocupado, setOcupado] = useState(false);
    const [aviso, setAviso] = useState();
    const revisar = async (estado) => {
        if (estado === 'ajustar' && !comentario.trim())
            return setAviso({ ok: false, texto: 'Escriba qué hay que ajustar, para que el docente lo vea.' });
        setOcupado(true);
        setAviso(undefined);
        try {
            await revisarEntrega(entrega, estado, comentario);
            setAviso({ ok: true, texto: estado === 'revisada' ? 'Marcada como revisada, así que el docente lo ve en su planeación.' : 'Ajustes pedidos. El docente ve su comentario.' });
            alListo();
        }
        catch (err) {
            setAviso({ ok: false, texto: textoAccion(err) });
        }
        finally {
            setOcupado(false);
        }
    };
    return (_jsx("section", { id: "revision", className: `entrega no-imprimir entrega--${entrega.estado}`, "aria-label": "Revisi\u00F3n", children: _jsxs("div", { className: "entrega__texto revisar", children: [_jsxs("h2", { className: "h3", children: ["Revisi\u00F3n ", _jsx(EstadoEntregaChip, { estado: entrega.estado })] }), _jsxs("p", { className: "sec", children: ["De ", entrega.docente_nombre, ", entregada el ", fecha(entrega.entregada), "."] }), _jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: "comentario-revision", children: "Comentario para el docente (opcional al marcar revisada)" }), _jsx("textarea", { id: "comentario-revision", maxLength: 1000, value: comentario, onChange: (ev) => setComentario(ev.target.value) })] }), _jsxs("div", { className: "acciones", children: [_jsx(Boton, { variante: "primario", icono: "marca", disabled: ocupado, onClick: () => void revisar('revisada'), children: "Marcar como revisada" }), _jsx(Boton, { icono: "volver", disabled: ocupado, onClick: () => void revisar('ajustar'), children: "Pedir ajustes" })] }), _jsx("p", { className: `mensaje${aviso ? (aviso.ok ? ' mensaje--ok' : ' mensaje--error') : ''}`, role: "status", children: aviso?.texto })] }) }));
}
