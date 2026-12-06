import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Coordinador (/colegio): docentes, invitaciones, grupos y cifras por grupo (esqueleto §3.1).
// Nunca muestra niños: solo las cifras sumadas de `cifras_grupos`. El código de un grupo no se
// ve aquí: el coordinador solo lo renueva.
import { descargarTablero } from './tablero/excel';
import { useState } from 'react';
import { leer } from './cuenta';
import { Boton, Encabezado, Panel, Vacio } from './base';
import { Campo, CampoOpciones, Cargado, Confirmar, FormInvitar, ListaInvitaciones, ListaPersonas, textoAccion, useCarga, useTitulo } from './comun';
import { asignables, asignarDocente, cambiarCartillaGrupo, cifrasGrupos, crearGrupo, listarCartillas, listarGrupos, listarHabilitadas, listarInvitaciones, listarPersonas, nombreCartilla, renovarCodigo } from './datos';
import { CARTILLA_PREDETERMINADA } from '../cartillas';
import { entregasColegio } from './entregas';
import { ResumenColegio } from './tablero/ResumenColegio';
import { useEnVivo } from './tablero/vivo';
const GRADOS = ['Preescolar', '1°', '2°', '3°', '4°', '5°'].map((g) => ({ valor: g, etiqueta: g === 'Preescolar' ? g : `Grado ${g}` }));
/** Suma los valores de un objeto de cifras ({"ingles-3/bosque-school": 4, …}). */
const sumar = (o) => Object.values(o ?? {}).reduce((a, b) => a + Number(b || 0), 0);
const fmt = (n) => n.toLocaleString('es-CO');
const etiquetaGrado = (g) => (g === 'Preescolar' ? g : /^\d/.test(g) ? `Grado ${g}` : g || 'Sin grado');
const cuentaDe = (g) => ({ activos: g.practicaron_semana ?? 0, conCuenta: g.autorizaciones ?? 0, misiones: sumar(g.misiones), estrellas: sumar(g.estrellas) });
const juntar = (cs) => cs.reduce((a, c) => ({ activos: a.activos + c.activos, conCuenta: a.conCuenta + c.conCuenta, misiones: a.misiones + c.misiones, estrellas: a.estrellas + c.estrellas }), { activos: 0, conCuenta: 0, misiones: 0, estrellas: 0 });
/**
 * Uso y avance: un tablero por grado y, dentro, una fila por grupo. Solo cifras del grupo
 * (niños que practicaron esta semana, misiones completadas y estrellas); los grupos de menos
 * de 5 niños con autorización no muestran cifras. Se imprime en una hoja (base.css).
 */
export function UsoYAvance() {
    useTitulo('Uso y avance');
    // Los grupos archivados (019) siguen en las cifras; por defecto se ve solo lo activo.
    const carga = useCarga(() => Promise.all([cifrasGrupos(), entregasColegio().catch(() => null), leer('grupos', 'select=id&archivado_en=not.is.null').catch(() => [])]), 'cifras');
    const [conArchivo, setConArchivo] = useState(false);
    const hora = useEnVivo(carga.recargar, Boolean(carga.datos));
    const hoy = new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
    return (_jsxs("div", { className: "tablero-uso tablero", children: [_jsxs("div", { className: "cabeza-pagina", children: [_jsx(Encabezado, { titulo: "Uso y avance", meta: `${hoy} · se actualiza solo · ${hora}` }), _jsxs("div", { className: "no-imprimir", children: [_jsx(Boton, { icono: "descargar", onClick: () => descargarTablero('Uso y avance'), children: "Descargar en Excel" }), _jsx(Boton, { icono: "imprimir", onClick: () => window.print(), children: "Imprimir" })] })] }), _jsx(Cargado, { carga: carga, children: ([todos, entregas, archivados]) => {
                    const fuera = new Set(archivados.map((g) => g.id));
                    const grupos = conArchivo ? todos : todos.filter((g) => !fuera.has(g.grupo_id));
                    const interruptor = fuera.size > 0 && (_jsxs("label", { className: "no-imprimir t-interruptor", children: [_jsx("input", { type: "checkbox", checked: conArchivo, onChange: (e) => setConArchivo(e.target.checked) }), " Incluir ", fuera.size === 1 ? 'el grupo archivado' : `los ${fuera.size} grupos archivados`] }));
                    if (grupos.length === 0)
                        return (_jsx(Panel, { children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay grupos", texto: "Cuando sus docentes creen grupos, aqu\u00ED ver\u00E1 el uso de la cartilla por grado, y adem\u00E1s puede crearlos usted en Docentes.", children: _jsx(Boton, { ruta: "/colegio/docentes", children: "Ir a Docentes" }) }) }));
                    const grados = [...new Set(grupos.map((g) => g.grado))].sort((a, b) => ordenGrado(a) - ordenGrado(b) || a.localeCompare(b));
                    return (_jsxs(_Fragment, { children: [interruptor, _jsx(ResumenColegio, { grupos: grupos, entregas: entregas, orden: (a, b) => ordenGrado(a) - ordenGrado(b) || a.localeCompare(b) }), _jsx("h2", { className: "tablero__seccion", children: "Por grado y grupo" }), grados.map((grado) => {
                                const delGrado = grupos.filter((g) => g.grado === grado);
                                const conCifras = delGrado.filter((g) => g.con_cifras);
                                const total = juntar(conCifras.map(cuentaDe));
                                return (_jsxs(Panel, { titulo: etiquetaGrado(grado), fin: _jsx("span", { className: "meta", children: delGrado.length === 1 ? '1 grupo' : `${delGrado.length} grupos` }), children: [conCifras.length > 0 && delGrado.length > 1 && (_jsxs("div", { className: "tablero-uso__total", children: [_jsxs("span", { className: "meta", children: ["Todo el grado", conCifras.length < delGrado.length ? ' (solo grupos con cifras)' : ''] }), _jsx(Cifras, { c: total })] })), _jsx("ul", { className: "lista", children: delGrado.map((g) => (_jsx(FilaCifras, { g: g }, g.grupo_id))) })] }, grado));
                            }), _jsx("p", { className: "meta", children: "Activos son los ni\u00F1os que jugaron al menos una vez en los \u00FAltimos 7 d\u00EDas, y Misiones, cu\u00E1ntas veces un ni\u00F1o complet\u00F3 una misi\u00F3n por primera vez. Como lo que viene de la app muestra solo a quienes juegan con cuenta, no sirve para calificar ni para comparar docentes." })] }));
                } })] }));
}
function Cifras({ c }) {
    return (_jsxs("dl", { className: "tablero-uso__cifras", children: [_jsxs("div", { children: [_jsx("dt", { children: "Activos esta semana" }), _jsxs("dd", { children: [fmt(c.activos), " ", _jsxs("span", { className: "meta", children: ["de ", fmt(c.conCuenta)] })] })] }), _jsxs("div", { children: [_jsx("dt", { children: "Misiones completadas" }), _jsx("dd", { children: fmt(c.misiones) })] }), _jsxs("div", { children: [_jsx("dt", { children: "Calcoman\u00EDas" }), _jsx("dd", { children: fmt(c.estrellas) })] })] }));
}
function FilaCifras({ g }) {
    return (_jsxs("li", { className: "item tablero-uso__grupo", children: [_jsxs("div", { className: "item__texto", children: [_jsx("span", { className: "tablero-uso__nombre", children: g.nombre }), _jsxs("span", { className: "meta", children: ["Docente: ", g.docente] })] }), g.con_cifras ? _jsx(Cifras, { c: cuentaDe(g) }) : _jsx("p", { className: "meta", children: "Sin cifras: hay menos de 5 ni\u00F1os con autorizaci\u00F3n" })] }));
}
/** Cartillas que el colegio puede usar en sus grupos (las habilitadas), con su nombre. */
const opcionesCartilla = (habilitadas, catalogo) => habilitadas.map((h) => {
    const c = catalogo.find((k) => k.id === h.cartilla_id);
    return { valor: h.cartilla_id, etiqueta: c ? nombreCartilla(c) : h.cartilla_id };
});
const cartillaDe = (g) => g.cartilla_id ?? CARTILLA_PREDETERMINADA;
/** Grados en el orden de la escuela; un grado escrito distinto va al final. */
const ordenGrado = (g) => {
    const i = GRADOS.findIndex((x) => x.valor === g);
    return i < 0 ? GRADOS.length : i;
};
/** Docentes y grupos. */
export function DocentesYGrupos({ sinRed }) {
    useTitulo('Docentes y grupos');
    const carga = useCarga(() => Promise.all([listarPersonas(), listarInvitaciones(), listarGrupos(), listarHabilitadas(), listarCartillas()]), 'docentes');
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Docentes y grupos" }), _jsx(Cargado, { carga: carga, children: ([personas, invitaciones, grupos, habilitadas, catalogo]) => {
                    const docentes = personas.filter((p) => p.rol === 'docente');
                    const lista = asignables(docentes, invitaciones);
                    const cartillas = opcionesCartilla(habilitadas, catalogo);
                    const grados = [...new Set(grupos.map((g) => g.grado))].sort((a, b) => ordenGrado(a) - ordenGrado(b));
                    const nombreDe = (id) => cartillas.find((c) => c.valor === id)?.etiqueta ?? catalogo.find((k) => k.id === id)?.titulo ?? id;
                    return (_jsxs(_Fragment, { children: [_jsx(Panel, { titulo: "Docentes", filas: true, children: docentes.length === 0 ? (_jsx("div", { style: { padding: 'var(--e-4)' }, children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay docentes", texto: "Invite a su primer docente con su correo, m\u00E1s abajo, y cuando acepte, aparece aqu\u00ED." }) })) : (_jsx(ListaPersonas, { items: docentes, sinRed: sinRed, alCambiar: carga.recargar, puedeCambiar: () => true })) }), _jsx(Panel, { titulo: "Invitar docente", children: _jsx(FormInvitar, { roles: ['docente'], sinRed: sinRed, alListo: carga.recargar }) }), invitaciones.length > 0 && (_jsx(Panel, { titulo: "Invitaciones", filas: true, children: _jsx(ListaInvitaciones, { items: invitaciones, sinRed: sinRed, alCambiar: carga.recargar, puedeCancelar: (i) => !i.del_dueno }) })), grupos.length === 0 ? (_jsx(Panel, { titulo: "Grupos", children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay grupos", texto: "Cree el primero y as\u00EDgnelo a un docente que ya haya aceptado su invitaci\u00F3n." }) })) : (grados.map((grado) => (_jsx(Panel, { titulo: `Grupos de ${GRADOS.find((x) => x.valor === grado)?.etiqueta.replace('Grado ', 'grado ') ?? grado}`, filas: true, children: _jsx("ul", { className: "lista", children: grupos
                                        .filter((g) => g.grado === grado)
                                        .map((g) => (_jsx(FilaGrupo, { g: g, docentes: docentes, lista: lista, cartillas: cartillas, nombreCartilla: nombreDe(cartillaDe(g)), sinRed: sinRed, alCambiar: carga.recargar }, g.id))) }) }, grado)))), _jsx(Panel, { titulo: "Crear grupo", children: _jsx(FormGrupo, { lista: lista, cartillas: cartillas, sinRed: sinRed, alListo: carga.recargar }) })] }));
                } })] }));
}
function FilaGrupo({ g, docentes, lista, cartillas, nombreCartilla, sinRed, alCambiar }) {
    const [aviso, setAviso] = useState();
    const [ocupado, setOcupado] = useState(false);
    const actual = docentes.find((d) => d.id === g.docente_id);
    const correr = async (que, textoOk) => {
        setOcupado(true);
        setAviso(undefined);
        try {
            await que();
            if (textoOk)
                setAviso({ ok: true, texto: textoOk });
            alCambiar();
        }
        catch (falla) {
            setAviso({ ok: false, texto: textoAccion(falla) });
        }
        finally {
            setOcupado(false);
        }
    };
    const opcionesCar = cartillas.some((c) => c.valor === cartillaDe(g)) ? cartillas : [{ valor: cartillaDe(g), etiqueta: nombreCartilla }, ...cartillas];
    // El docente actual va siempre en la lista para que el selector lo muestre, aunque ya no se pueda asignar.
    const opciones = [...(actual && !lista.some((d) => d.id === actual.id) ? [actual] : []), ...lista].map((d) => ({ valor: d.id, etiqueta: d.activo ? d.nombre : `${d.nombre} (desactivado)` }));
    return (_jsxs("li", { className: "item", children: [_jsxs("div", { className: "item__texto", children: [_jsxs("span", { children: [g.nombre, " ", _jsxs("span", { className: "meta", children: ["\u00B7 ", g.grado] })] }), _jsxs("span", { className: "meta", children: ["Docente: ", actual ? actual.nombre : 'sin asignar', actual && !actual.activo ? ' (desactivado: asigne a otro docente)' : ''] }), _jsxs("span", { className: "meta", children: ["Cartilla: ", nombreCartilla] }), _jsx("p", { className: `mensaje ${aviso?.ok ? 'mensaje--ok' : 'mensaje--error'}`, role: aviso?.ok ? 'status' : 'alert', children: aviso?.texto })] }), _jsxs("div", { className: "item__acciones", children: [_jsx(CampoOpciones, { id: `doc-${g.id}`, etiqueta: "Cambiar docente", disabled: sinRed || ocupado, valor: g.docente_id, opciones: opciones, alCambiar: (v) => v !== g.docente_id && void correr(() => asignarDocente(g.id, v), 'Docente cambiado.') }), opcionesCar.length > 1 && (_jsx(CampoOpciones, { id: `car-${g.id}`, etiqueta: "Cambiar cartilla", disabled: sinRed || ocupado, valor: cartillaDe(g), opciones: opcionesCar, alCambiar: (v) => v !== cartillaDe(g) && void correr(() => cambiarCartillaGrupo(g.id, v), 'Cartilla cambiada, así que los niños la ven la próxima vez que entren con el código.') })), _jsx(Confirmar, { etiqueta: "Renovar c\u00F3digo", pregunta: "\u00BFRenovar el c\u00F3digo?", si: "S\u00ED, renovar", disabled: sinRed || ocupado, alConfirmar: () => void correr(() => renovarCodigo(g.id), 'Código renovado, de modo que el docente ve el nuevo en su grupo mientras los niños que ya entraron siguen dentro.') })] })] }));
}
function FormGrupo({ lista, cartillas, sinRed, alListo }) {
    const [nombre, setNombre] = useState('');
    const [grado, setGrado] = useState('3°');
    const [docente, setDocente] = useState('');
    const [cartilla, setCartilla] = useState(cartillas.find((c) => c.valor === CARTILLA_PREDETERMINADA)?.valor ?? cartillas[0]?.valor ?? '');
    const [errores, setErrores] = useState({});
    const [resultado, setResultado] = useState();
    const [enviando, setEnviando] = useState(false);
    if (lista.length === 0)
        return _jsx("p", { className: "nota", children: "Para crear un grupo hace falta un docente que ya haya aceptado su invitaci\u00F3n, as\u00ED que inv\u00EDtelo en \"Invitar docente\"." });
    const alEnviar = async (e) => {
        e.preventDefault();
        const nuevos = { nombre: nombre.trim() ? undefined : 'Escriba el nombre del grupo, por ejemplo 3B.', docente: docente ? undefined : 'Elija el docente del grupo.' };
        setErrores(nuevos);
        setResultado(undefined);
        if (nuevos.nombre || nuevos.docente)
            return;
        setEnviando(true);
        try {
            const nuevo = await crearGrupo({ nombre, grado, docente });
            // El grupo nace con la cartilla predeterminada; si se eligió otra, se cambia enseguida.
            if (cartilla && nuevo?.id && cartilla !== (nuevo.cartilla_id ?? CARTILLA_PREDETERMINADA))
                await cambiarCartillaGrupo(nuevo.id, cartilla);
            setResultado({ ok: true, texto: `Grupo ${nombre.trim()} creado.` });
            setNombre('');
            setDocente('');
            alListo();
        }
        catch (falla) {
            setResultado({ ok: false, texto: textoAccion(falla) });
        }
        finally {
            setEnviando(false);
        }
    };
    return (_jsxs("form", { className: "formulario", onSubmit: alEnviar, noValidate: true, children: [_jsx(Campo, { id: "gr-nombre", etiqueta: "Nombre del grupo", nombre: true, autoComplete: "off", valor: nombre, alCambiar: setNombre, error: errores.nombre, maximo: 30 }), _jsx(CampoOpciones, { id: "gr-grado", etiqueta: "Grado", valor: grado, alCambiar: setGrado, opciones: GRADOS }), _jsx(CampoOpciones, { id: "gr-docente", etiqueta: "Docente", valor: docente, alCambiar: setDocente, vacio: "Elija un docente", opciones: lista.map((d) => ({ valor: d.id, etiqueta: d.nombre })), error: errores.docente }), cartillas.length > 1 && _jsx(CampoOpciones, { id: "gr-cartilla", etiqueta: "Cartilla", valor: cartilla, alCambiar: setCartilla, opciones: cartillas }), _jsx(Boton, { variante: "primario", tipo: "submit", disabled: enviando || sinRed, children: enviando ? 'Creando…' : 'Crear grupo' }), _jsx("p", { className: `mensaje ${resultado?.ok ? 'mensaje--ok' : 'mensaje--error'}`, role: resultado?.ok ? 'status' : 'alert', children: resultado?.texto })] }));
}
