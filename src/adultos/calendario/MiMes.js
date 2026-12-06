import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// "Mi mes" (/docente/calendario[/AAAA-MM]): el mes del docente a pantalla completa. Muestra las
// clases de cada grupo (fechas del plan por grupo) y sus planeaciones con fecha; en computador se
// arrastran entre días y desde la bandeja "Sin fecha"; en celular se usa "Poner fecha". "Armar el
// mes" reparte los temas que siguen del pensum en los días de clase, saltando festivos.
import { useMemo, useState } from 'react';
import './calendario.css';
import { Boton, Encabezado, Enlace, Panel, Vacio } from '../base';
import { CampoOpciones, Cargado, textoAccion, useCarga, useTitulo } from '../comun';
import { hoyCo } from '../docente';
import { navegar } from '../../navegacion';
import { ponerFechaPlan, useMisPlanes } from '../../armador/armar';
import { entregarPlan, tituloPlan } from '../entregas';
import { festivo } from './festivos';
import { armarMes, cargarMes, clasesDe, diaSemana, guardarPropuesta, mesDe, mesSiguiente, moverClase, nombreMes, semanasDelMes, sumarDias, temaDe } from './datos';
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const DIAS_CORTOS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const rutaMes = (mes) => `/docente/calendario/${mes}`;
const fechaLarga = (iso) => {
    const t = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
    return t.charAt(0).toUpperCase() + t.slice(1);
};
export function MiMes({ mes: pedido }) {
    useTitulo('Mi mes');
    const hoy = hoyCo();
    const mes = pedido && /^\d{4}-\d{2}$/.test(pedido) ? pedido : mesDe(hoy);
    const carga = useCarga(cargarMes, 'mi-mes');
    const planes = useMisPlanes();
    const [dia, setDia] = useState(() => (mesDe(hoy) === mes ? hoy : `${mes}-01`));
    const [ocultos, setOcultos] = useState(new Set());
    const [armando, setArmando] = useState(false);
    const [aviso, setAviso] = useState();
    const diaDelMes = mesDe(dia) === mes ? dia : `${mes}-01`;
    return (_jsxs("div", { className: "mi-mes", children: [_jsxs("div", { className: "cabeza-pagina", children: [_jsx(Encabezado, { titulo: `Mi mes · ${nombreMes(mes)}`, meta: "Sus clases por grupo y sus planeaciones con fecha" }), _jsxs("div", { className: "mi-mes__navegar no-imprimir", children: [_jsx("button", { type: "button", className: "boton boton--secundario mi-mes__flecha", "aria-label": "Mes anterior", onClick: () => navegar(rutaMes(mesSiguiente(mes, -1))), children: "\u2039" }), _jsx(Boton, { onClick: () => navegar(rutaMes(mesDe(hoy))), children: "Hoy" }), _jsx("button", { type: "button", className: "boton boton--secundario mi-mes__flecha", "aria-label": "Mes siguiente", onClick: () => navegar(rutaMes(mesSiguiente(mes, 1))), children: "\u203A" })] })] }), _jsx(Cargado, { carga: carga, children: (d) => d.grupos.length === 0 ? (_jsx(Panel, { children: _jsx(Vacio, { titulo: "Todav\u00EDa no tiene grupos", texto: "Cree su grupo y aqu\u00ED ver\u00E1 sus clases del mes.", children: _jsx(Boton, { variante: "primario", icono: "crear", ruta: "/docente/grupos", children: "Crear un grupo" }) }) })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "mi-mes__barra no-imprimir", children: [_jsx("div", { className: "mi-mes__chips", role: "group", "aria-label": "Grupos que se ven", children: d.grupos.map((gm) => (_jsxs("button", { type: "button", className: "mes-chip", "aria-pressed": !ocultos.has(gm.g.id), style: { ['--color']: gm.color }, onClick: () => setOcultos((o) => { const n = new Set(o); if (n.has(gm.g.id))
                                            n.delete(gm.g.id);
                                        else
                                            n.add(gm.g.id); return n; }), children: [_jsx("i", { className: "mes-chip__punto", "aria-hidden": "true" }), gm.g.nombre] }, gm.g.id))) }), _jsxs("div", { className: "acciones", children: [_jsx(Boton, { variante: "primario", icono: "planear", onClick: () => setArmando(!armando), children: "Armar el mes" }), _jsx(Boton, { icono: "imprimir", onClick: () => window.print(), children: "Imprimir" }), _jsx(EntregarMes, { mes: mes, planes: planes, avisar: setAviso })] })] }), aviso && (_jsx("p", { className: `mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'} no-imprimir`, role: aviso.ok ? 'status' : 'alert', children: aviso.texto })), armando && _jsx(ArmarMes, { d: d, mes: mes, cerrar: () => setArmando(false), listo: (texto) => { setArmando(false); setAviso({ ok: true, texto }); carga.recargar(); } }), _jsx(Mes, { d: d, mes: mes, planes: planes, ocultos: ocultos, dia: diaDelMes, elegir: setDia, recargar: carga.recargar, avisar: setAviso })] })) })] }));
}
function Mes({ d, mes, planes, ocultos, dia, elegir, recargar, avisar }) {
    const hoy = hoyCo();
    const clases = useMemo(() => clasesDe(d.grupos.filter((g) => !ocultos.has(g.g.id))), [d, ocultos]);
    const delDia = (f) => ({ clases: clases.filter((c) => c.fecha === f).sort((a, b) => a.grupo.g.nombre.localeCompare(b.grupo.g.nombre)), planes: planes.filter((p) => p.fecha === f) });
    const sinFecha = planes.filter((p) => !p.fecha);
    const [sobre, setSobre] = useState();
    const mover = async (dato, fecha) => {
        const [tipo, ...resto] = dato.split('|');
        try {
            if (tipo === 'plan')
                ponerFechaPlan(resto[0], fecha);
            if (tipo === 'clase') {
                const c = clases.find((x) => x.grupo.g.id === resto[0] && x.fila.tema_id === resto[1] && String(x.clase) === resto[2]);
                if (c && c.fecha !== fecha) {
                    await moverClase(c, fecha);
                    recargar();
                }
            }
        }
        catch (e) {
            avisar({ ok: false, texto: textoAccion(e) });
        }
    };
    const soltar = (fecha) => (e) => {
        e.preventDefault();
        setSobre(undefined);
        const dato = e.dataTransfer.getData('text/x-mi-mes');
        if (dato)
            void mover(dato, fecha);
    };
    const elDia = delDia(dia);
    return (_jsxs("div", { className: "mi-mes__cuerpo", children: [_jsxs("div", { className: "mes", role: "grid", "aria-label": `Calendario de ${nombreMes(mes)}`, children: [_jsx("div", { className: "mes__cabeza", role: "row", children: DIAS.map((n, i) => (_jsxs("span", { role: "columnheader", className: i > 4 ? 'mes__finde' : undefined, children: [_jsx("span", { className: "mes__dia-largo", children: i > 4 ? n.slice(0, 3) : n }), _jsx("span", { className: "mes__dia-corto", "aria-hidden": "true", children: DIAS_CORTOS[i] })] }, n))) }), semanasDelMes(mes).map((semana) => (_jsx("div", { className: "mes__semana", role: "row", children: semana.map((f) => {
                            const { clases: cs, planes: ps } = delDia(f);
                            const fest = festivo(f);
                            const fuera = mesDe(f) !== mes;
                            const clase = ['mes__celda', fuera && 'mes__celda--fuera', diaSemana(f) > 4 && 'mes__celda--finde', fest && 'mes__celda--festivo', f === hoy && 'mes__celda--hoy', f === dia && 'mes__celda--elegida', sobre === f && 'mes__celda--sobre'].filter(Boolean).join(' ');
                            return (_jsxs("div", { role: "gridcell", className: clase, "aria-selected": f === dia, onClick: () => elegir(f), onDragOver: (e) => { e.preventDefault(); setSobre(f); }, onDragLeave: () => setSobre((s) => (s === f ? undefined : s)), onDrop: soltar(f), children: [_jsx("button", { type: "button", className: "mes__numero", "aria-label": `${fechaLarga(f)}${cs.length + ps.length ? `, ${cs.length + ps.length} en el calendario` : ''}${fest ? `, festivo: ${fest}` : ''}`, onClick: () => elegir(f), children: Number(f.slice(8)) }), fest && _jsx("span", { className: "mes__festivo", children: fest }), _jsxs("div", { className: "mes__items", children: [cs.map((c) => _jsx(ItemClase, { c: c, d: d }, `${c.grupo.g.id}-${c.fila.tema_id}-${c.clase}`)), ps.map((p) => _jsx(ItemPlan, { p: p }, p.id))] }), cs.length + ps.length > 0 && (_jsxs("span", { className: "mes__puntos", "aria-hidden": "true", children: [cs.slice(0, 4).map((c, i) => _jsx("i", { style: { background: c.grupo.color } }, i)), ps.length > 0 && _jsx("i", { className: "mes__punto-plan" })] }))] }, f));
                        }) }, semana[0])))] }), _jsxs("aside", { className: "mi-mes__lado", children: [_jsx(Panel, { titulo: fechaLarga(dia), fin: festivo(dia) ? _jsxs("span", { className: "meta", children: ["Festivo: ", festivo(dia)] }) : undefined, children: elDia.clases.length + elDia.planes.length === 0 ? (_jsx("p", { className: "meta", children: "No hay nada en este d\u00EDa, as\u00ED que ponga aqu\u00ED una planeaci\u00F3n de la bandeja o arme el mes." })) : (_jsxs("ul", { className: "dia-lista", children: [elDia.clases.map((c) => {
                                    const t = temaDe(c.grupo, d.indice, c.fila.tema_id);
                                    return (_jsxs("li", { className: "dia-item", style: { ['--color']: c.grupo.color }, children: [_jsx(Enlace, { ruta: t.ruta, className: "dia-item__titulo", children: t.nombre }), _jsxs("span", { className: "meta", children: ["Grupo ", c.grupo.g.nombre, " \u00B7 Clase ", c.clase, c.fila.estado === 'hecho' ? ' · dada' : ''] }), _jsx(CambiarFecha, { etiqueta: "Mover a", valor: c.fecha, alCambiar: (f) => void mover(`clase|${c.grupo.g.id}|${c.fila.tema_id}|${c.clase}`, f) })] }, `${c.grupo.g.id}-${c.fila.tema_id}-${c.clase}`));
                                }), elDia.planes.map((p) => (_jsxs("li", { className: "dia-item dia-item--plan", children: [_jsx(Enlace, { ruta: `/docente/planear/armar/${p.id}`, className: "dia-item__titulo", children: tituloPlan(p) }), _jsx("span", { className: "meta", children: "Mi planeaci\u00F3n" }), _jsx(CambiarFecha, { etiqueta: "Mover a", valor: p.fecha ?? '', alCambiar: (f) => ponerFechaPlan(p.id, f), quitar: () => ponerFechaPlan(p.id, null) })] }, p.id)))] })) }), _jsx(Panel, { titulo: "Sin fecha", fin: _jsx("span", { className: "meta", children: sinFecha.length }), children: sinFecha.length === 0 ? (_jsxs("p", { className: "meta", children: ["Todas sus planeaciones tienen fecha. ", _jsx(Enlace, { ruta: "/docente/planear/armar", className: "enlace", children: "Armar una planeaci\u00F3n" })] })) : (_jsxs(_Fragment, { children: [_jsx("p", { className: "meta mi-mes__ayuda-arrastrar", children: "Arrastre una planeaci\u00F3n a un d\u00EDa, o p\u00F3ngale fecha." }), _jsx("ul", { className: "dia-lista", children: sinFecha.map((p) => (_jsxs("li", { className: "dia-item dia-item--plan", draggable: true, onDragStart: (e) => e.dataTransfer.setData('text/x-mi-mes', `plan|${p.id}`), children: [_jsx(Enlace, { ruta: `/docente/planear/armar/${p.id}`, className: "dia-item__titulo", children: tituloPlan(p) }), _jsx(CambiarFecha, { etiqueta: "Poner fecha", valor: "", sugerida: dia, alCambiar: (f) => ponerFechaPlan(p.id, f) })] }, p.id))) })] })) })] })] }));
}
function ItemClase({ c, d }) {
    const t = temaDe(c.grupo, d.indice, c.fila.tema_id);
    return (_jsx(Enlace, { ruta: t.ruta, className: `mes-item${c.fila.estado === 'hecho' ? ' mes-item--hecho' : ''}`, children: _jsxs("span", { className: "mes-item__dentro", style: { ['--color']: c.grupo.color }, draggable: true, onDragStart: (e) => e.dataTransfer.setData('text/x-mi-mes', `clase|${c.grupo.g.id}|${c.fila.tema_id}|${c.clase}`), title: `${c.grupo.g.nombre} · ${t.nombre} · Clase ${c.clase}`, children: [_jsx("strong", { children: c.grupo.g.nombre }), " \u00B7 ", t.nombre, " \u00B7 C", c.clase] }) }));
}
function ItemPlan({ p }) {
    return (_jsx(Enlace, { ruta: `/docente/planear/armar/${p.id}`, className: "mes-item mes-item--plan", children: _jsx("span", { className: "mes-item__dentro", draggable: true, onDragStart: (e) => e.dataTransfer.setData('text/x-mi-mes', `plan|${p.id}`), title: tituloPlan(p), children: tituloPlan(p) }) }));
}
function CambiarFecha({ etiqueta, valor, sugerida, alCambiar, quitar }) {
    const [abierto, setAbierto] = useState(false);
    const [f, setF] = useState(valor || sugerida || '');
    if (!abierto)
        return (_jsxs("span", { className: "cambiar-fecha", children: [_jsx("button", { type: "button", className: "boton boton--texto", onClick: (e) => { e.stopPropagation(); setAbierto(true); }, children: etiqueta }), quitar && _jsx("button", { type: "button", className: "boton boton--texto", onClick: quitar, children: "Quitar fecha" })] }));
    return (_jsxs("span", { className: "cambiar-fecha", children: [_jsx("input", { type: "date", value: f, "aria-label": etiqueta, onChange: (e) => setF(e.target.value) }), _jsx(Boton, { disabled: !f, onClick: () => { alCambiar(f); setAbierto(false); }, children: "Listo" })] }));
}
// ---------------------------------------------------------------- Entregar el mes
function EntregarMes({ mes, planes, avisar }) {
    const [ocupado, setOcupado] = useState(false);
    const delMes = planes.filter((p) => p.fecha && mesDe(p.fecha) === mes);
    const entregar = async () => {
        if (!delMes.length)
            return avisar({ ok: false, texto: `No tiene planeaciones con fecha en ${nombreMes(mes).toLowerCase()}. Póngales fecha y vuelva a entregar.` });
        setOcupado(true);
        try {
            for (const p of delMes)
                await entregarPlan(p);
            avisar({ ok: true, texto: `Entregó al coordinador ${delMes.length === 1 ? 'una planeación' : `${delMes.length} planeaciones`} de ${nombreMes(mes).toLowerCase()}.` });
        }
        catch (e) {
            avisar({ ok: false, texto: textoAccion(e) });
        }
        finally {
            setOcupado(false);
        }
    };
    return (_jsx(Boton, { icono: "subir", disabled: ocupado, onClick: () => void entregar(), children: ocupado ? 'Entregando…' : 'Entregar al coordinador' }));
}
// ---------------------------------------------------------------- Armar el mes
function ArmarMes({ d, mes, cerrar, listo }) {
    const hoy = hoyCo();
    const finMes = sumarDias(`${mesSiguiente(mes, 1)}-01`, -1);
    const [grupoId, setGrupoId] = useState(d.grupos[0].g.id);
    const gm = d.grupos.find((g) => g.g.id === grupoId);
    const [desde, setDesde] = useState(mesDe(hoy) === mes ? hoy : `${mes}-01`);
    const [hasta, setHasta] = useState(finMes);
    const [dias, setDias] = useState([0, 2]);
    const [porTema, setPorTema] = useState(2);
    const [ocupado, setOcupado] = useState(false);
    const [error, setError] = useState();
    const propuesta = useMemo(() => armarMes(gm, desde, hasta, dias, porTema), [gm, desde, hasta, dias, porTema]);
    const guardar = async () => {
        setOcupado(true);
        setError(undefined);
        try {
            await guardarPropuesta(gm, propuesta);
            listo(`Quedaron ${propuesta.length} ${propuesta.length === 1 ? 'tema' : 'temas'} de ${gm.g.nombre} en el calendario, y puede moverlos cuando quiera.`);
        }
        catch (e) {
            setError(textoAccion(e));
        }
        finally {
            setOcupado(false);
        }
    };
    return (_jsx(Panel, { titulo: "Armar el mes", fin: _jsx("button", { type: "button", className: "boton boton--texto", onClick: cerrar, children: "Cerrar" }), children: _jsxs("div", { className: "armar-mes", children: [_jsxs("div", { className: "armar-mes__campos", children: [_jsx(CampoOpciones, { id: "armar-grupo", etiqueta: "Grupo", valor: grupoId, alCambiar: setGrupoId, opciones: d.grupos.map((g) => ({ valor: g.g.id, etiqueta: `${g.g.nombre}${g.pensum ? ` · ${g.pensum.materia} ${g.pensum.gradoNombre}` : ''}` })) }), _jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: "armar-desde", children: "Desde" }), _jsx("input", { id: "armar-desde", type: "date", value: desde, onChange: (e) => e.target.value && setDesde(e.target.value) })] }), _jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: "armar-hasta", children: "Hasta" }), _jsx("input", { id: "armar-hasta", type: "date", value: hasta, min: desde, onChange: (e) => e.target.value && setHasta(e.target.value) })] })] }), _jsxs("fieldset", { className: "armar-mes__dias", children: [_jsx("legend", { children: "D\u00EDas de clase" }), _jsx("div", { className: "mi-mes__chips", children: DIAS.slice(0, 5).map((n, i) => (_jsx("button", { type: "button", className: "mes-chip", "aria-pressed": dias.includes(i), onClick: () => setDias((ds) => (ds.includes(i) ? ds.filter((x) => x !== i) : [...ds, i].sort())), children: n }, n))) })] }), _jsxs("fieldset", { className: "armar-mes__dias", children: [_jsx("legend", { children: "Clases por tema" }), _jsx("div", { className: "mi-mes__chips", children: [1, 2].map((n) => (_jsx("button", { type: "button", className: "mes-chip", "aria-pressed": porTema === n, onClick: () => setPorTema(n), children: n === 1 ? 'Una' : 'Dos' }, n))) })] }), _jsx("p", { className: "meta", children: "Toma los temas del pensum que a\u00FAn no tienen fecha, en orden, y salta los festivos de Colombia, pero no cambia lo que ya est\u00E1 en el calendario." }), !gm.pensum ? (_jsx("p", { className: "mensaje mensaje--error", children: "No se pudo leer el pensum de este grupo, as\u00ED que revise la conexi\u00F3n." })) : propuesta.length === 0 ? (_jsx("p", { className: "meta", children: "No hay d\u00EDas de clase libres en esas fechas, o ya todos los temas tienen fecha." })) : (_jsx("ol", { className: "armar-mes__vista", children: propuesta.map((p) => (_jsxs("li", { children: [_jsx("strong", { children: p.tema.nombre }), _jsxs("span", { className: "meta", children: [fechaLarga(p.clase1), p.clase2 ? ` y ${fechaLarga(p.clase2).toLowerCase()}` : ''] })] }, p.tema.id))) })), error && _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: error }), _jsx("div", { className: "acciones", children: _jsx(Boton, { variante: "primario", disabled: ocupado || propuesta.length === 0, onClick: () => void guardar(), children: ocupado ? 'Guardando…' : `Poner ${propuesta.length} ${propuesta.length === 1 ? 'tema' : 'temas'} en el calendario` }) })] }) }));
}
// ---------------------------------------------------------------- Hoy (en Inicio)
/** Lo de hoy en "Mi mes": las clases de sus grupos y sus planeaciones con la fecha de hoy. */
export function HoyEnMiMes() {
    const hoy = hoyCo();
    const carga = useCarga(cargarMes, 'mi-mes');
    const planes = useMisPlanes().filter((p) => p.fecha === hoy);
    const clases = carga.datos ? clasesDe(carga.datos.grupos).filter((c) => c.fecha === hoy) : [];
    return (_jsx(Panel, { titulo: `Hoy · ${fechaLarga(hoy)}`, fin: _jsx(Enlace, { ruta: "/docente/calendario", className: "enlace", children: "Ver mi mes" }), children: clases.length + planes.length === 0 ? (_jsxs("p", { className: "meta", children: [festivo(hoy) ? `Festivo: ${festivo(hoy)}.` : 'No tiene clases ni planeaciones con fecha de hoy.', " En \"Mi mes\" puede armar el mes en un paso."] })) : (_jsxs("ul", { className: "dia-lista", children: [clases.map((c) => {
                    const t = temaDe(c.grupo, carga.datos.indice, c.fila.tema_id);
                    return (_jsxs("li", { className: "dia-item", style: { ['--color']: c.grupo.color }, children: [_jsx(Enlace, { ruta: t.ruta, className: "dia-item__titulo", children: t.nombre }), _jsxs("span", { className: "meta", children: ["Grupo ", c.grupo.g.nombre, " \u00B7 Clase ", c.clase] })] }, `${c.grupo.g.id}-${c.fila.tema_id}-${c.clase}`));
                }), planes.map((p) => (_jsxs("li", { className: "dia-item dia-item--plan", children: [_jsx(Enlace, { ruta: `/docente/planear/armar/${p.id}`, className: "dia-item__titulo", children: tituloPlan(p) }), _jsx("span", { className: "meta", children: "Mi planeaci\u00F3n \u00B7 lista para proyectar o imprimir" })] }, p.id)))] })) }));
}
