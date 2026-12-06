import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Pantalla del armador: el docente elige duración, cuántas actividades, el tema y las actividades;
// el armador sugiere sin obligar. Al armar, la planeación queda en "Mis planeaciones" (aparato y cuenta)
// y se abre en el formato único, lista para imprimir o bajar en Word.
import { useEffect, useRef, useState } from 'react';
import { Boton, Encabezado, Fila, Panel, Vacio } from '../adultos/base';
import { Cargado, textoAccion, useCarga, useTitulo } from '../adultos/comun';
import { entregarPlan, miEntrega, NOMBRE_ESTADO, retirarEntrega } from '../adultos/entregas';
import { DocenteDelPlan } from '../materiales/Planeador';
import { cargarIndice, cargarTema, cartillaMateriales, elegirCartillaMateriales } from '../materiales/datos';
import { DURACIONES, elegirDuracion } from '../materiales/duracion';
import { MaterialPantalla } from '../materiales/Material';
import { navegar } from '../navegacion';
import { cargarCatalogo, cargarPensum, elegirPensum, nombreCartilla, nombreUnidad, porPeriodo, referentesDe, usePensumElegido } from '../pensum/datos';
import { ElegirPensum } from '../pensum/ElegirPensum';
import { ACTIVIDADES, armarMaterial, borrarPlan, guardarPlan, sugeridas, SUGERIDAS, useMisPlanes } from './armar';
import './armador.css';
export const RUTA_ARMAR = '/docente/planear/armar';
const VOLVER = { ruta: '/docente/planear', etiqueta: 'Planear' };
const fecha = (iso) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
export function MisPlaneaciones({ vacio }) {
    const planes = useMisPlanes();
    if (!planes.length && !vacio)
        return null;
    return (_jsx(Panel, { titulo: "Mis planeaciones", filas: true, children: planes.length ? (planes.map((p) => (_jsx(Fila, { ruta: `${RUTA_ARMAR}/${p.id}`, icono: "planear", titulo: `${p.nombreTema} · ${p.duracion} min`, detalle: `${p.actividades.map((id) => ACTIVIDADES.find((a) => a.id === id)?.nombre ?? id).join(', ')} · ${fecha(p.creada)}` }, p.id)))) : (_jsx(Vacio, { titulo: "A\u00FAn no ha armado planeaciones", texto: "Las que arme quedan aqu\u00ED y en su cuenta, para verlas tambi\u00E9n en otro aparato." })) }));
}
function Opciones({ etiqueta, valores, valor, elegir, texto }) {
    return (_jsx("div", { className: "armar-opciones", role: "group", "aria-label": etiqueta, children: valores.map((v) => (_jsx("button", { type: "button", className: "boton boton--secundario", "aria-pressed": valor === v, onClick: () => elegir(v), children: texto(v) }, v))) }));
}
/** Lo que el armador necesita de la cartilla elegida: su pensum y, si es la de los materiales, sus temas con láminas. */
async function cargarArmador(id) {
    const [catalogo, pensum] = await Promise.all([cargarCatalogo(), cargarPensum(id)]);
    const listos = id === cartillaMateriales() ? await cargarIndice().then((i) => i.temas.filter((t) => t.estado === 'listo')).catch(() => []) : [];
    return { catalogo, pensum, listos };
}
/** Tema que se eligió desde su ficha (Planear → tema → Armar la clase): el armador llega con él puesto. */
let temaPendiente = null;
export function armarConTema(cartilla, unidad) {
    elegirPensum(cartilla);
    temaPendiente = `p:${unidad}`;
    navegar(RUTA_ARMAR);
}
export function Armador() {
    useTitulo('Armar mi planeación');
    const cartilla = usePensumElegido(cartillaMateriales());
    const carga = useCarga(() => cargarArmador(cartilla), `armador-${cartilla}`);
    const [duracion, setDuracion] = useState(55);
    const [cuantas, setCuantas] = useState(SUGERIDAS[55]);
    const [tema, setTema] = useState(() => {
        const t = temaPendiente;
        temaPendiente = null;
        return t;
    });
    const [elegidas, setElegidas] = useState([]);
    const [error, setError] = useState('');
    // Cualquier cambio borra el aviso anterior; cambiar de cartilla borra el tema.
    useEffect(() => setError(''), [duracion, cuantas, tema, elegidas, cartilla]);
    const cartillaPrevia = useRef(cartilla);
    useEffect(() => {
        if (cartillaPrevia.current === cartilla)
            return;
        cartillaPrevia.current = cartilla;
        setTema(null);
    }, [cartilla]);
    const grado = carga.datos?.pensum.grado ?? 0;
    const disponibles = ACTIVIDADES.filter((a) => (a.desdeGrado ?? 0) <= grado);
    const sugerencia = sugeridas(cuantas, grado);
    const cambiarDuracion = (d) => {
        setDuracion(d);
        setCuantas(SUGERIDAS[d]);
        setElegidas((e) => e.slice(0, SUGERIDAS[d]));
    };
    const cambiarCuantas = (n) => {
        setCuantas(n);
        setElegidas((e) => e.slice(0, n));
    };
    const alternar = (id) => setElegidas((e) => (e.includes(id) ? e.filter((x) => x !== id) : e.length < cuantas ? [...e, id] : e));
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Armar mi planeaci\u00F3n", meta: "Elija la duraci\u00F3n, la materia y el grado, el tema y las actividades", volver: VOLVER }), _jsxs("div", { className: "armar", children: [_jsx(Panel, { titulo: "1. Duraci\u00F3n de la clase", children: _jsx(Opciones, { etiqueta: "Duraci\u00F3n de la clase", valores: DURACIONES, valor: duracion, elegir: cambiarDuracion, texto: (d) => `${d} min` }) }), _jsxs(Panel, { titulo: "2. \u00BFCu\u00E1ntas actividades?", children: [_jsxs("p", { className: "sec", children: ["Adem\u00E1s de la apertura y el cierre, que van siempre. Para ", duracion, " min sugerimos ", SUGERIDAS[duracion], "."] }), _jsx(Opciones, { etiqueta: "Cu\u00E1ntas actividades", valores: [1, 2, 3, 4], valor: cuantas, elegir: cambiarCuantas, texto: (n) => String(n) })] }), _jsx(Cargado, { carga: carga, children: ({ catalogo, pensum, listos }) => {
                            const unidad = (id) => pensum.unidades.find((u) => `p:${u.id}` === id);
                            const armar = () => {
                                const lista = tema?.startsWith('m:') ? listos.find((t) => `m:${t.id}` === tema) : undefined;
                                const u = tema ? unidad(tema) : undefined;
                                if (!lista && !u)
                                    return setError('Elija el tema de la clase.');
                                if (elegidas.length !== cuantas)
                                    return setError(`Elija ${cuantas} ${cuantas === 1 ? 'actividad' : 'actividades'}.`);
                                const plan = lista
                                    ? guardarPlan({ cartilla, tema: lista.id, nombreTema: lista.nombre, duracion, actividades: elegidas })
                                    : guardarPlan({ cartilla, tema: u.id, nombreTema: `${u.titulo} (${nombreCartilla(pensum)})`, duracion, actividades: elegidas, fuente: 'pensum' });
                                elegirDuracion(duracion);
                                navegar(`${RUTA_ARMAR}/${plan.id}`);
                            };
                            return (_jsxs(_Fragment, { children: [_jsx(Panel, { titulo: "3. Materia y grado", children: _jsx(ElegirPensum, { catalogo: catalogo, valor: cartilla, elegir: elegirPensum }) }), _jsxs(Panel, { titulo: "4. Tema", children: [_jsx("p", { className: "sec", children: "Los DBA, los est\u00E1ndares y los desempe\u00F1os del tema pasan solos a la planeaci\u00F3n." }), listos.length > 0 && (_jsxs(_Fragment, { children: [_jsx("p", { className: "armar-periodo", children: "Con l\u00E1minas y juegos listos" }), _jsx("div", { className: "armar-temas", role: "group", "aria-label": "Temas con l\u00E1minas", children: listos.map((t) => (_jsx("button", { type: "button", className: "boton boton--secundario", "aria-pressed": tema === `m:${t.id}`, onClick: () => setTema(`m:${t.id}`), children: t.nombre }, t.id))) })] })), porPeriodo(pensum).map((p) => (_jsxs("div", { children: [_jsxs("p", { className: "armar-periodo", children: ["Periodo ", p.numero, p.titulo ? ` · ${p.titulo}` : ''] }), _jsx("div", { className: "armar-temas", role: "group", "aria-label": `Temas del periodo ${p.numero}`, children: p.unidades.map((u) => (_jsx("button", { type: "button", className: "boton boton--secundario", "aria-pressed": tema === `p:${u.id}`, onClick: () => setTema(`p:${u.id}`), children: u.eje ? u.titulo : nombreUnidad(u) }, u.id))) })] }, p.numero)))] }), _jsx(Panel, { titulo: `5. Actividades (${elegidas.length} de ${cuantas})`, fin: _jsx(Boton, { variante: "texto", onClick: () => setElegidas(sugerencia), children: "Usar las sugeridas" }), children: _jsx("ul", { className: "armar-actividades", children: disponibles.map((a) => {
                                                const puesta = elegidas.includes(a.id);
                                                return (_jsx("li", { children: _jsxs("button", { type: "button", className: "armar-actividad", "aria-pressed": puesta, disabled: !puesta && elegidas.length >= cuantas, onClick: () => alternar(a.id), children: [_jsxs("span", { className: "armar-actividad__nombre", children: [a.nombre, sugerencia.includes(a.id) && _jsx("span", { className: "etiqueta", children: "Sugerida" })] }), _jsx("span", { className: "armar-actividad__para", children: a.paraQue }), _jsxs("span", { className: "armar-actividad__min", children: [a.minutos[String(duracion)], " min"] })] }) }, a.id));
                                            }) }) }), _jsx("p", { className: `mensaje${error ? ' mensaje--error' : ''}`, role: "status", children: error }), _jsx(Boton, { variante: "primario", ancho: true, icono: "planear", onClick: armar, children: "Armar planeaci\u00F3n" })] }));
                        } }), _jsx(MisPlaneaciones, {})] })] }));
}
/** Una unidad del pensum como tema de la planeación: sin palabras ni láminas, con sus referentes. */
function temaDeUnidad(p, u) {
    const tema = { id: `${p.cartilla}-${u.id}`, nombre: u.titulo, titulo: u.titulo, territorio: '', palabras: [], juegos: [], materiales: [] };
    const palabras = u.temas.slice(0, 2).join('; ');
    return { entrada: { id: tema.id, nombre: u.titulo }, tema, delPensum: { palabras, referentes: referentesDe(p, u) } };
}
/** Lo que hace falta para pintar una planeación: su tema (con láminas o del pensum). */
async function cargarFormato(plan) {
    if (plan.fuente === 'pensum') {
        const p = await cargarPensum(plan.cartilla);
        const u = p.unidades.find((x) => x.id === plan.tema);
        return u ? temaDeUnidad(p, u) : null;
    }
    // Los temas con láminas se leen de la cartilla de la planeación (el coordinador puede no tenerla elegida).
    elegirCartillaMateriales(plan.cartilla);
    const indice = await cargarIndice();
    const entrada = indice.temas.find((t) => t.id === plan.tema);
    return entrada ? { entrada, tema: await cargarTema(entrada) } : null;
}
/** Una planeación guardada, en el formato único. */
export function PlaneacionArmada({ id }) {
    const planes = useMisPlanes();
    const plan = planes.find((p) => p.id === id);
    useTitulo('Mi planeación');
    if (!plan)
        return (_jsx(Panel, { children: _jsx(Vacio, { titulo: "No encontramos esa planeaci\u00F3n", texto: "Puede que la haya borrado, pero si la arm\u00F3 en otro aparato, aparece aqu\u00ED cuando ese aparato tenga se\u00F1al.", children: _jsx(Boton, { ruta: RUTA_ARMAR, children: "Armar una nueva" }) }) }));
    return (_jsxs(PlanEnFormato, { plan: plan, volver: { ruta: RUTA_ARMAR, etiqueta: 'Armar' }, children: [_jsx(EntregarPlan, { plan: plan }), _jsx("div", { className: "mat-acciones no-imprimir armar-borrar", children: _jsx(Boton, { variante: "texto", onClick: () => {
                        borrarPlan(plan.id);
                        void retirarEntrega(plan.id).catch(() => { });
                        navegar(RUTA_ARMAR, true);
                    }, children: "Borrar esta planeaci\u00F3n" }) })] }));
}
/** Pinta una planeación en el formato del colegio; `children` va debajo (entregar, revisar). */
export function PlanEnFormato({ plan, volver, docente, antes, children }) {
    const carga = useCarga(() => cargarFormato(plan), `formato-${plan.id}-${plan.tema}-${plan.cartilla}`);
    return (_jsx(Cargado, { carga: carga, children: (d) => d ? (_jsxs(DocenteDelPlan.Provider, { value: docente, children: [antes, _jsx(MaterialPantalla, { material: armarMaterial(plan, d.tema, 'delPensum' in d ? d.delPensum : undefined), nombreTema: d.entrada.nombre, volver: volver, rutaProyectar: `/proyectar/${d.entrada.id}`, rutaMaterial: (m) => `/docente/temas/${encodeURIComponent(d.entrada.id)}/${encodeURIComponent(m)}` }), children] })) : (_jsx(Vacio, { titulo: "Ese tema ya no est\u00E1 en la cartilla", texto: "Arme una planeaci\u00F3n nueva." })) }));
}
/** Entregar la planeación al coordinador y ver cómo va la revisión. */
function EntregarPlan({ plan }) {
    const [vuelta, setVuelta] = useState(0);
    const carga = useCarga(() => miEntrega(plan.id).catch(() => undefined), `entrega-${plan.id}-${vuelta}`);
    const [ocupado, setOcupado] = useState(false);
    const [aviso, setAviso] = useState();
    const entregar = async () => {
        setOcupado(true);
        setAviso(undefined);
        try {
            await entregarPlan(plan);
            setAviso({ ok: true, texto: 'Entregada, así que su coordinador ya la puede ver.' });
            setVuelta((v) => v + 1);
        }
        catch (e) {
            setAviso({ ok: false, texto: textoAccion(e) });
        }
        finally {
            setOcupado(false);
        }
    };
    const e = carga.datos;
    // undefined: no se pudo leer (sin red o sin la migración); null: todavía no la ha entregado.
    if (carga.datos === undefined && !carga.error && carga.cargando)
        return null;
    return (_jsxs("section", { className: `entrega no-imprimir${e ? ` entrega--${e.estado}` : ''}`, "aria-label": "Entrega al coordinador", children: [_jsxs("div", { className: "entrega__texto", children: [_jsx("h2", { className: "h3", children: e ? NOMBRE_ESTADO[e.estado] : 'Entregar al coordinador' }), _jsx("p", { className: "sec", children: e
                            ? e.estado === 'por-revisar'
                                ? `La entregó el ${fecha(e.entregada)}. Su coordinador la verá en su panel.`
                                : `${e.estado === 'revisada' ? 'Revisada' : 'Su coordinador pidió ajustes'} el ${fecha(e.revisada ?? e.entregada)}.`
                            : 'Su coordinador la recibe en su panel, en el formato del colegio, así que no hace falta imprimirla ni enviarla por correo.' }), e?.comentario && _jsx("blockquote", { className: "entrega__comentario", children: e.comentario }), _jsx("p", { className: `mensaje${aviso ? (aviso.ok ? ' mensaje--ok' : ' mensaje--error') : ''}`, role: "status", children: aviso?.texto })] }), _jsx(Boton, { variante: e ? 'secundario' : 'primario', icono: "subir", disabled: ocupado, onClick: () => void entregar(), children: e ? 'Volver a entregar' : 'Entregar' })] }));
}
