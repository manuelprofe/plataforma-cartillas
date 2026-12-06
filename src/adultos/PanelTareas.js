import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Panel "Tareas para casa" del grupo (ficha docs/fichas/tareas-y-materias.md): dejar un juego de
// la cartilla como tarea, ver cuántos niños ya lo jugaron y quiénes, y quitarla.
// Si la base todavía no tiene la migración 016, el panel lo dice en una línea y no hace nada más.
import { useEffect, useRef, useState } from 'react';
import { Boton, Panel } from './base';
import { CampoOpciones, Confirmar, textoAccion, useCarga } from './comun';
import { cartillaDeGrupo, hoyCo } from './docente';
import { fechaCorta } from './docenteComun';
import { abierta, asignarTarea, cargarTareas, quitarTarea } from './tareas';
import { rutaCartilla } from '../cartillas';
import { cargarSala } from '../sala/Sala';
/** El juego que llega desde la Sala de juegos (?tarea=cartilla/juego). */
const pedidoDeSala = () => new URLSearchParams(location.search).get('tarea') ?? '';
export function TareasGrupo({ grupo, ninos, sinRed }) {
    const ids = ninos.map((n) => n.id);
    const tareas = useCarga(() => cargarTareas(grupo.id, ids), `tareas-${grupo.id}-${ids.length}`);
    const sala = useCarga(cargarSala, 'sala');
    const [abiertaId, setAbiertaId] = useState('');
    if (tareas.datos === null)
        return (_jsx(Panel, { titulo: "Tareas para casa", children: _jsx("p", { className: "meta", children: "Las tareas se activan cuando se actualice la base de datos de la plataforma." }) }));
    // Las materias del grupo: las cartillas del mismo grado que la suya.
    const propia = sala.datos?.find((c) => c.id === cartillaDeGrupo(grupo));
    const materias = sala.datos?.filter((c) => propia && c.grado === propia.grado) ?? [];
    const juegoDe = (t) => sala.datos?.find((c) => c.id === t.cartilla_id)?.juegos.find((j) => j.id === t.mision_id);
    const hoy = hoyCo();
    return (_jsxs(Panel, { titulo: "Tareas para casa", filas: true, children: [tareas.error ? (_jsx("p", { className: "meta panel__relleno", children: tareas.error })) : !tareas.datos ? (_jsx("p", { className: "meta panel__relleno", children: "Cargando tareas\u2026" })) : tareas.datos.length === 0 ? (_jsx("p", { className: "meta panel__relleno", children: "A\u00FAn no hay tareas, as\u00ED que deje un juego para que los ni\u00F1os lo jueguen en casa, y usted ver\u00E1 qui\u00E9n ya lo hizo." })) : (_jsx("ul", { className: "lista", children: tareas.datos.map((t) => {
                    const j = juegoDe(t);
                    const c = sala.datos?.find((x) => x.id === t.cartilla_id);
                    const vigente = abierta(t, hoy);
                    const abiertaAqui = abiertaId === t.id;
                    const si = ninos.filter((n) => t.hicieron.includes(n.id));
                    const no = ninos.filter((n) => !t.hicieron.includes(n.id));
                    return (_jsxs("li", { className: "tarea", children: [_jsxs("button", { type: "button", className: "tarea__fila", "aria-expanded": abiertaAqui, onClick: () => setAbiertaId(abiertaAqui ? '' : t.id), children: [_jsx("span", { className: "tarea__dibujo", "aria-hidden": "true", children: j?.icono && _jsx("img", { src: rutaCartilla(t.cartilla_id) + j.icono, alt: "", width: "32", height: "32", loading: "lazy" }) }), _jsxs("span", { className: "fila__texto", children: [_jsx("span", { children: j?.titulo ?? t.mision_id }), _jsxs("span", { className: "meta", children: [c ? `${c.materia} · ` : '', t.hasta ? (vigente ? `entrega ${fechaCorta(t.hasta)}` : `venció el ${fechaCorta(t.hasta)}`) : 'sin fecha de entrega'] })] }), _jsxs("span", { className: si.length === ninos.length && ninos.length ? 'tarea__cuenta tarea__cuenta--todos' : 'tarea__cuenta', children: [si.length, " de ", ninos.length, _jsx("span", { className: "meta", children: " ya la jugaron" })] })] }), abiertaAqui && (_jsxs("div", { className: "tarea__detalle", children: [_jsxs("p", { children: [_jsx("strong", { children: "Ya la jugaron:" }), " ", si.length ? si.map((n) => n.apodo).join(', ') : 'todavía nadie.'] }), no.length > 0 && (_jsxs("p", { children: [_jsx("strong", { children: "Todav\u00EDa no:" }), " ", no.map((n) => n.apodo).join(', ')] })), _jsxs("p", { className: "meta", children: ["Cuenta solo lo jugado desde el ", fechaCorta(t.desde), ", con la cuenta del ni\u00F1o. Lo que hagan sin cuenta no aparece."] }), _jsx(Quitar, { id: t.id, titulo: j?.titulo ?? 'esta tarea', sinRed: sinRed, alListo: tareas.recargar })] }))] }, t.id));
                }) })), tareas.datos && materias.length > 0 && _jsx(DejarTarea, { grupo: grupo, materias: materias, sinRed: sinRed, alListo: tareas.recargar })] }));
}
function Quitar({ id, titulo, sinRed, alListo }) {
    const [error, setError] = useState('');
    return (_jsxs(_Fragment, { children: [_jsx(Confirmar, { etiqueta: "Quitar la tarea", pregunta: `¿Quitar «${titulo}» de las tareas? Lo que ya jugaron los niños no se borra.`, si: "S\u00ED, quitar", disabled: sinRed, alConfirmar: () => {
                    setError('');
                    quitarTarea(id).then(alListo, (e) => setError(textoAccion(e)));
                } }), error && _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: error })] }));
}
function DejarTarea({ grupo, materias, sinRed, alListo }) {
    const opciones = materias.flatMap((c) => c.juegos.map((j) => ({ valor: `${c.id}/${j.id}`, etiqueta: materias.length > 1 ? `${c.materia} · ${j.titulo}` : j.titulo })));
    const [juego, setJuego] = useState(() => (opciones.some((o) => o.valor === pedidoDeSala()) ? pedidoDeSala() : ''));
    const [hasta, setHasta] = useState('');
    const [estado, setEstado] = useState({});
    const hoy = hoyCo();
    const forma = useRef(null);
    // Si llegó desde la Sala de juegos, se muestra el formulario con el juego ya elegido.
    useEffect(() => {
        if (pedidoDeSala())
            forma.current?.scrollIntoView({ block: 'center' });
    }, []);
    const enviar = (e) => {
        e.preventDefault();
        if (!juego)
            return setEstado({ sinJuego: 'Elija el juego que van a jugar en casa.' });
        const [cartilla, mision] = juego.split('/');
        setEstado({ enviando: true });
        asignarTarea(grupo.id, cartilla, mision, hasta || null).then(() => {
            setEstado({ listo: opciones.find((o) => o.valor === juego)?.etiqueta });
            setJuego('');
            setHasta('');
            alListo();
        }, (err) => setEstado({ error: textoAccion(err) }));
    };
    return (_jsxs("form", { ref: forma, className: "dejar-tarea panel__relleno", id: "dejar-tarea", onSubmit: enviar, noValidate: true, children: [_jsx("h3", { className: "h3", children: "Dejar una tarea" }), _jsx(CampoOpciones, { id: "tarea-juego", etiqueta: "Juego", valor: juego, alCambiar: (v) => setJuego(v), opciones: opciones, vacio: "Elija un juego", error: estado.sinJuego }), _jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: "tarea-hasta", children: "Fecha de entrega (si quiere)" }), _jsx("input", { id: "tarea-hasta", type: "date", value: hasta, min: hoy, onChange: (e) => setHasta(e.target.value) })] }), _jsxs("p", { className: "meta", children: ["Al entrar, los ni\u00F1os de ", grupo.nombre, " ver\u00E1n el juego con una mochila. Se abre aunque todav\u00EDa no hayan llegado a \u00E9l en el camino."] }), _jsx("div", { className: "acciones", children: _jsx(Boton, { variante: "primario", tipo: "submit", icono: "lista", disabled: sinRed || estado.enviando, children: estado.enviando ? 'Dejando la tarea…' : 'Dejar la tarea' }) }), sinRed && _jsx("p", { className: "meta", children: "Necesita internet." }), estado.error && _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: estado.error }), estado.listo && _jsxs("p", { role: "status", children: ["Listo: \u00AB", estado.listo, "\u00BB qued\u00F3 de tarea."] })] }));
}
