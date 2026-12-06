import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Docente (esqueleto §2, tanda 4): Inicio, Mis grupos, un Grupo (código, niños, autorización, PIN,
// personaje, archivar) y Dar estrellas. Lo imprimible vive en Imprimibles.tsx.
// Inicio y Mis grupos nunca muestran apodos; solo el grupo y las estrellas los muestran, y ambos
// van detrás de la cortina si se proyectó hace poco desde este aparato.
import { useEffect, useRef, useState } from 'react';
import './docente.css';
import { navegar } from '../navegacion';
import { Boton, Encabezado, Enlace, Fila, Hueco, Panel, Farol, Vacio } from './base';
import { Campo, CampoOpciones, Cargado, Confirmar, textoAccion, useCarga, useTitulo } from './comun';
import { agregarNinos, apodosDe, cambiarPin, cargarGrupos, cartillaDeGrupo, cargarNinos, cargarPaquete, crearMiGrupo, GRADOS, hoyCo, nombreColegio, ponerAutorizacion, ponerPersonaje, reconocidosHoy, archivarNino, archivarGrupo, gruposArchivados } from './docente';
import { Cara, ConCortina, fechaCorta, useAhora } from './docenteComun';
import { darEstrellas, deshacer, olvidarRechazo, useCola } from './estrellas';
import { Calcomania } from '../Calcomania';
import { Icono } from './Icono';
import { Tarjetas, ListaEstrellas } from './Imprimibles';
import { AvanceGrupo } from './tablero/AvanceGrupo';
import { InformePeriodo } from './tablero/Informe';
import { TareasGrupo } from './PanelTareas';
import { HoyEnMiMes } from './calendario/MiMes';
import { FraseDelDia } from './goma/Goma';
import { cargarIndice, cargarTema } from '../materiales/datos';
import { cargarPlan, diaDeClase, farolClase, proximaClase } from './planGrupo';
const SIN_INTERNET = 'Necesita internet';
/**
 * La próxima clase del primer grupo según su plan (tema, clase 1 o 2 y fecha). Sin plan, el primer
 * tema con materiales, para invitar a planearlo.
 */
async function proximaDelGrupo(g) {
    const [indice, plan] = await Promise.all([cargarIndice(), cargarPlan(g.id, cartillaDeGrupo(g)).catch(() => [])]);
    const proxima = proximaClase(plan);
    const e = (proxima && indice.temas.find((t) => t.id === proxima.tema)) || indice.temas.find((t) => t.estado === 'listo');
    if (!e)
        throw new Error('sin temas');
    const doc = e.estado === 'listo' ? await cargarTema(e) : undefined;
    const clases = doc?.materiales.filter((m) => m.tipo === 'planeador').map((m) => m.titulo) ?? [];
    return {
        id: e.id,
        nombre: e.nombre,
        titulo: e.titulo,
        proxima: proxima && proxima.tema === e.id ? proxima : null,
        fila: plan.find((p) => p.tema_id === e.id),
        clases,
    };
}
const hoyEscrito = () => {
    const t = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
    return t.charAt(0).toUpperCase() + t.slice(1);
};
const rutaGrupo = (id, sub = '') => `/docente/grupos/${encodeURIComponent(id)}${sub}`;
// ---------------------------------------------------------------- Inicio
export function DocenteInicio({ colegioId }) {
    useTitulo('Inicio');
    const grupos = useCarga(cargarGrupos, 'grupos');
    const colegio = useCarga(() => nombreColegio(colegioId).catch(() => null), 'colegio');
    const cola = useCola();
    const primero = useCarga(async () => {
        const lista = await cargarGrupos();
        return lista[0] ? proximaDelGrupo(lista[0]) : null;
    }, 'proxima-clase');
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Inicio", meta: colegio.datos ? `${hoyEscrito()} · ${colegio.datos}` : hoyEscrito() }), _jsx(FraseDelDia, {}), _jsx(Cargado, { carga: grupos, children: (lista) => lista.length === 0 ? (_jsxs(_Fragment, { children: [_jsx(Panel, { children: _jsx(Vacio, { titulo: "Todav\u00EDa no tiene grupos", texto: "Cree su grupo para que la plataforma le d\u00E9 el c\u00F3digo que los ni\u00F1os usan en casa, y despu\u00E9s agrega los apodos.", children: _jsx(Boton, { variante: "primario", icono: "crear", ruta: "/docente/grupos", children: "Crear un grupo" }) }) }), _jsxs(Panel, { titulo: "Mientras tanto puede proyectar", children: [_jsx("p", { className: "sec", children: "Los juegos y las l\u00E1minas no necesitan grupo ni cuenta." }), _jsx("div", { children: _jsx(Boton, { icono: "proyectar", ruta: "/proyectar", children: "Abrir proyectar" }) })] })] })) : (_jsxs(_Fragment, { children: [_jsx(Panel, { titulo: `Próxima clase · ${lista[0].nombre}`, fin: _jsxs("span", { className: "faroles", children: [_jsx(Farol, { estado: farolClase(primero.datos?.fila, 1), de: "Clase 1" }), _jsx(Farol, { estado: farolClase(primero.datos?.fila, 2), de: "Clase 2" })] }), children: primero.datos ? (_jsxs(_Fragment, { children: [primero.datos.proxima ? (_jsxs("p", { className: "proxima-clase", children: [_jsxs("strong", { children: [diaDeClase(primero.datos.proxima.fecha), " \u00B7 Clase ", primero.datos.proxima.clase] }), primero.datos.proxima.atrasada && _jsx("span", { className: "meta", children: " \u00B7 a\u00FAn sin marcar como dada" })] })) : (_jsxs("p", { className: "sec", children: ["Su grupo ", lista[0].nombre, " no tiene tema planeado. Empiece por el primero:"] })), _jsxs("p", { children: [_jsx("strong", { children: primero.datos.nombre }), " ", _jsxs("span", { className: "meta", children: ["\u00B7 ", primero.datos.titulo] })] }), primero.datos.clases.length > 0 && (_jsx("p", { className: "sec", children: primero.datos.proxima ? primero.datos.clases[primero.datos.proxima.clase - 1] ?? primero.datos.clases.join('. ') : primero.datos.clases.join('. ') })), _jsxs("div", { className: "atajos", children: [_jsxs(Boton, { variante: "primario", icono: "proyectar", ruta: `/proyectar/${primero.datos.id}`, children: ["Proyectar ", primero.datos.nombre.toLowerCase()] }), _jsx(Boton, { icono: "planear", ruta: `/docente/planear/${primero.datos.id}`, children: primero.datos.proxima ? 'Ver el planeador' : 'Planear el primer tema' })] })] })) : (_jsx(Hueco, { titulo: "Aqu\u00ED ir\u00E1 su pr\u00F3xima clase", texto: "El tema, si es la clase 1 o la 2, y el planeador." })) }), _jsx(HoyEnMiMes, {}), _jsxs("div", { className: "atajos atajos--cuatro", children: [_jsx(Boton, { variante: "primario", icono: "proyectar", ruta: "/proyectar", children: "Proyectar" }), _jsx(Boton, { icono: "estrella", ruta: rutaGrupo(lista[0].id, '/estrellas'), children: "Dar calcoman\u00EDas" }), _jsxs(Boton, { icono: "lista", ruta: rutaGrupo(lista[0].id), children: ["Lista de ", lista[0].nombre] }), _jsx(Boton, { icono: "imprimir", ruta: rutaGrupo(lista[0].id, '/lista'), children: "Imprimir lista" }), _jsxs(Boton, { icono: "uso", ruta: rutaGrupo(lista[0].id, '/avance'), children: ["Avance de ", lista[0].nombre, " en los juegos"] })] }), cola.porSubir > 0 && (_jsx(Panel, { filas: true, children: _jsx(Fila, { icono: "subir", titulo: `${cola.porSubir} ${cola.porSubir === 1 ? 'calcomanía' : 'calcomanías'} por subir`, detalle: "Suben solas cuando hay se\u00F1al" }) })), cola.rechazo && _jsx(Rechazo, { texto: cola.rechazo }), lista.length > 1 && (_jsxs("p", { className: "meta otros-grupos", children: ["Otros grupos:", ' ', lista.slice(1).map((g, i) => (_jsxs("span", { children: [i > 0 && ', ', _jsx(Enlace, { ruta: rutaGrupo(g.id), children: g.nombre })] }, g.id)))] }))] })) }), _jsxs(Panel, { titulo: "Primeros pasos", filas: true, children: [_jsx(Fila, { ruta: "/docente/biblioteca", icono: "documento", titulo: "Biblioteca", detalle: "La historia, recursos por tema, actividades y fundamentos" }), _jsxs("a", { className: "fila", href: "/guias/guia-docentes.pdf", target: "_blank", rel: "noopener", children: [_jsx(Icono, { nombre: "descargar" }), _jsxs("span", { className: "fila__texto", children: [_jsx("span", { children: "Gu\u00EDa r\u00E1pida para docentes" }), _jsx("span", { className: "meta", children: "PDF de dos p\u00E1ginas" })] })] })] })] }));
}
function Rechazo({ texto }) {
    return (_jsxs("p", { className: "nota", role: "alert", children: [texto, " ", _jsx(Boton, { variante: "texto", onClick: olvidarRechazo, children: "Entendido" })] }));
}
// ---------------------------------------------------------------- Mis grupos
export function MisGrupos({ sinRed }) {
    useTitulo('Mis grupos');
    const grupos = useCarga(cargarGrupos, 'grupos');
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Mis grupos" }), _jsx(Cargado, { carga: grupos, children: (lista) => (_jsxs(_Fragment, { children: [lista.length === 0 ? (_jsx(Panel, { children: _jsx(Vacio, { titulo: "Todav\u00EDa no tiene grupos", texto: "Cree su grupo para que la plataforma le d\u00E9 el c\u00F3digo que los ni\u00F1os usan en casa, y despu\u00E9s agrega los apodos, aunque si su coordinador ya deb\u00EDa asignarle uno, p\u00EDdaselo a \u00E9l y aparecer\u00E1 aqu\u00ED." }) })) : (_jsx(Panel, { filas: true, children: lista.map((g) => (_jsx(Fila, { ruta: rutaGrupo(g.id), titulo: g.nombre, detalle: `${g.grado === 'Preescolar' ? g.grado : `Grado ${g.grado}`} · ${g.ninos} ${g.ninos === 1 ? 'niño' : 'niños'}`, fin: _jsx("span", { className: "codigo-chico", children: g.codigo }) }, g.id))) })), _jsx(Panel, { titulo: "Crear un grupo", children: _jsx(FormGrupo, { sinRed: sinRed }) }), _jsx(Archivados, { sinRed: sinRed, alCambiar: grupos.recargar })] })) })] }));
}
/** Grupos archivados: ya no dejan entrar, pero su avance sigue en los tableros y se pueden traer de vuelta. */
function Archivados({ sinRed, alCambiar }) {
    const archivados = useCarga(gruposArchivados, 'grupos-archivados');
    const [error, setError] = useState();
    const lista = (archivados.datos ?? []).filter((g) => g.archivado_en);
    if (!lista.length)
        return null;
    return (_jsxs(Panel, { titulo: "Grupos archivados", filas: true, children: [_jsx("ul", { className: "lista", children: lista.map((g) => (_jsxs("li", { className: "item archivado", children: [_jsxs("span", { children: [_jsx("strong", { children: g.nombre }), _jsxs("span", { className: "meta", children: [" \u00B7 ", g.grado === 'Preescolar' ? g.grado : `Grado ${g.grado}`, " \u00B7 archivado el ", fechaCorta(g.archivado_en.slice(0, 10))] })] }), _jsx(Boton, { disabled: sinRed, onClick: () => void archivarGrupo(g.id, false).then(() => (archivados.recargar(), alCambiar()), (e) => setError(textoAccion(e))), children: "Sacar del archivo" })] }, g.id))) }), _jsx("p", { className: "mensaje mensaje--error panel__relleno", role: "alert", children: error })] }));
}
function FormGrupo({ sinRed }) {
    const [nombre, setNombre] = useState('');
    const [grado, setGrado] = useState('3°');
    const [error, setError] = useState();
    const [ocupado, setOcupado] = useState(false);
    const alEnviar = async (e) => {
        e.preventDefault();
        if (!nombre.trim())
            return setError('Escriba el nombre del grupo, por ejemplo 3B.');
        setError(undefined);
        setOcupado(true);
        try {
            const g = await crearMiGrupo(nombre, grado);
            navegar(rutaGrupo(g.id));
        }
        catch (falla) {
            setError(textoAccion(falla));
            setOcupado(false);
        }
    };
    return (_jsxs("form", { className: "formulario", onSubmit: alEnviar, noValidate: true, children: [_jsx(Campo, { id: "grupo-nombre", etiqueta: "Nombre del grupo", autoComplete: "off", nombre: true, valor: nombre, alCambiar: setNombre, maximo: 20 }), _jsx(CampoOpciones, { id: "grupo-grado", etiqueta: "Grado", valor: grado, alCambiar: setGrado, opciones: GRADOS }), _jsx(Boton, { variante: "primario", tipo: "submit", icono: "crear", disabled: ocupado || sinRed, children: sinRed ? SIN_INTERNET : ocupado ? 'Creando…' : 'Crear grupo' }), _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: error })] }));
}
// ---------------------------------------------------------------- Un grupo
/** Rutas bajo /docente/grupos/:g: el grupo, sus estrellas y lo imprimible. */
export function PaginaGrupo({ resto, sinRed }) {
    const id = decodeURIComponent(resto[0]);
    const sub = resto[1] ?? '';
    const grupos = useCarga(cargarGrupos, 'grupos');
    const todos = useCarga(() => cargarNinos(id), `ninos-${id}`);
    // Los archivados no cuentan en el grupo: solo se ven abajo, para devolverlos.
    const ninos = { ...todos, datos: todos.datos?.filter((n) => !n.archivado_en) };
    const archivadosNinos = todos.datos?.filter((n) => n.archivado_en) ?? [];
    const grupo = grupos.datos?.find((g) => g.id === id);
    // Los personajes son los de la cartilla del grupo: se piden cuando se sabe cuál es.
    const cartilla = grupo ? cartillaDeGrupo(grupo) : '';
    const paquete = useCarga(() => (cartilla ? cargarPaquete(cartilla) : new Promise(() => { })), `paquete-${cartilla}`);
    useTitulo(grupo ? `Grupo ${grupo.nombre}` : 'Grupo');
    if (grupos.datos && !grupo)
        return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Grupo", volver: { ruta: '/docente/grupos', etiqueta: 'Mis grupos' } }), _jsx(Panel, { children: _jsx(Vacio, { titulo: "No se encontr\u00F3 este grupo", texto: "Puede que ya no sea suyo, as\u00ED que vuelva a Mis grupos." }) })] }));
    if (!grupo || !paquete.datos || !ninos.datos)
        return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Grupo", volver: { ruta: '/docente/grupos', etiqueta: 'Mis grupos' } }), _jsx(Cargado, { carga: (!grupo ? grupos : !paquete.datos ? paquete : todos), children: () => null })] }));
    return (_jsx(ConCortina, { children: sub === 'estrellas' ? (_jsx(Estrellas, { grupo: grupo, ninos: ninos.datos, paquete: paquete.datos })) : sub === 'tarjetas' ? (_jsx(Tarjetas, { grupo: grupo, ninos: ninos.datos, paquete: paquete.datos, solo: resto[2], sinRed: sinRed })) : sub === 'avance' ? (_jsx(AvanceGrupo, { grupo: grupo, ninos: ninos.datos })) : sub === 'informe' ? (_jsx(InformePeriodo, { grupo: grupo, ninos: ninos.datos })) : sub === 'lista' ? (_jsx(ListaEstrellas, { grupo: grupo, ninos: ninos.datos })) : (_jsx(Grupo, { grupo: grupo, ninos: ninos.datos, archivados: archivadosNinos, paquete: paquete.datos, sinRed: sinRed, recargar: () => (todos.recargar(), grupos.recargar()) })) }));
}
function Grupo({ grupo, ninos, archivados, paquete, sinRed, recargar }) {
    const [errorArchivo, setErrorArchivo] = useState();
    const campo = useRef(null);
    const sinAutorizar = ninos.filter((n) => !n.autorizacion).length;
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: `Grupo ${grupo.nombre}`, meta: `${grupo.grado === 'Preescolar' ? grupo.grado : `Grado ${grupo.grado}`} · ${ninos.length} ${ninos.length === 1 ? 'niño' : 'niños'}`, volver: { ruta: '/docente/grupos', etiqueta: 'Mis grupos' } }), _jsxs(Panel, { titulo: "C\u00F3digo del grupo", children: [_jsx("p", { className: "codigo-grande", "aria-label": `Código ${grupo.codigo.split('').join(' ')}`, children: grupo.codigo }), _jsx("p", { className: "meta", children: "Va en la tarjeta de cada ni\u00F1o y en su QR. Solo muestra a los ni\u00F1os con autorizaci\u00F3n; para entrar hace falta adem\u00E1s su PIN." }), _jsxs("div", { className: "acciones", children: [_jsx(Boton, { variante: "primario", icono: "estrella", ruta: rutaGrupo(grupo.id, '/estrellas'), children: "Dar calcoman\u00EDas" }), _jsx(Boton, { icono: "uso", ruta: rutaGrupo(grupo.id, '/avance'), children: "Ver avance" }), _jsx(Boton, { icono: "imprimir", ruta: rutaGrupo(grupo.id, '/informe'), children: "Informe de periodo" }), _jsx(Boton, { icono: "imprimir", ruta: rutaGrupo(grupo.id, '/tarjetas'), children: "Imprimir tarjetas" }), _jsx(Boton, { icono: "imprimir", ruta: rutaGrupo(grupo.id, '/lista'), children: "Imprimir lista" })] })] }), _jsx(TareasGrupo, { grupo: grupo, ninos: ninos, sinRed: sinRed }), _jsx(Panel, { titulo: "Ni\u00F1os", filas: true, children: ninos.length === 0 ? (_jsx("div", { className: "panel__relleno", children: _jsx(Vacio, { titulo: `Aquí aparecerán los niños de ${grupo.nombre}`, texto: "Escriba solo el apodo o el primer nombre, sin apellidos.", children: _jsx(Boton, { variante: "primario", icono: "crear", onClick: () => campo.current?.focus(), children: "Agregar ni\u00F1os" }) }) })) : (_jsxs(_Fragment, { children: [_jsx("ul", { className: "lista", children: ninos.map((n) => (_jsx(FilaNino, { n: n, grupo: grupo, paquete: paquete, sinRed: sinRed, alCambiar: recargar }, n.id))) }), sinAutorizar > 0 && (_jsxs("p", { className: "meta panel__relleno", children: [sinAutorizar === 1 ? 'Un niño no tiene' : `${sinAutorizar} niños no tienen`, " la autorizaci\u00F3n marcada. Sin ella no entra con tarjeta; juega sin cuenta y en clase hace todo igual."] }))] })) }), _jsx(Panel, { titulo: "Agregar ni\u00F1os", children: _jsx(AgregarNinos, { grupo: grupo, ninos: ninos, paquete: paquete, sinRed: sinRed, alListo: recargar, campo: campo }) }), archivados.length > 0 && (_jsx(Panel, { titulo: "Ni\u00F1os archivados", filas: true, children: _jsx("ul", { className: "lista", children: archivados.map((n) => (_jsxs("li", { className: "item archivado", children: [_jsxs("span", { className: "nino__fila", children: [_jsx(Cara, { paquete: paquete, avatar: n.avatar, className: "cara-d--32" }), _jsx("span", { className: "nino__apodo", children: n.apodo })] }), _jsx(Boton, { disabled: sinRed, onClick: () => void archivarNino(n.id, false).then(recargar, (e) => setErrorArchivo(textoAccion(e))), children: "Devolver al grupo" })] }, n.id))) }) })), _jsxs(Panel, { titulo: "Archivar el grupo", children: [_jsx("p", { className: "meta", children: "Sirve al terminar el a\u00F1o o cuando el grupo ya no se usa: el c\u00F3digo deja de servir y el grupo sale de su lista, pero nada se borra, porque su avance sigue en los informes y tableros y lo puede sacar del archivo cuando quiera." }), _jsx(Confirmar, { etiqueta: "Archivar el grupo", pregunta: `¿Archivar ${grupo.nombre}? Los niños ya no podrán entrar con este código.`, si: "S\u00ED, archivar", disabled: sinRed, alConfirmar: () => void archivarGrupo(grupo.id).then(() => navegar('/docente/grupos'), (e) => setErrorArchivo(textoAccion(e))) }), _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: errorArchivo })] })] }));
}
function FilaNino({ n, grupo, paquete, sinRed, alCambiar }) {
    const [abierta, setAbierta] = useState(false);
    const [ocupado, setOcupado] = useState(false);
    const [aviso, setAviso] = useState();
    const hacer = async (que, ok) => {
        setOcupado(true);
        setAviso(undefined);
        try {
            await que();
            if (ok)
                setAviso({ ok: true, ...ok });
            alCambiar();
        }
        catch (falla) {
            setAviso({ ok: false, texto: textoAccion(falla) });
        }
        finally {
            setOcupado(false);
        }
    };
    const bloqueado = sinRed || ocupado;
    const id = `n-${n.id}`;
    return (_jsxs("li", { className: "nino", children: [_jsxs("div", { className: "nino__fila", children: [_jsx(Cara, { paquete: paquete, avatar: n.avatar, className: "cara-d--32" }), _jsxs("span", { className: "nino__texto", children: [_jsx("span", { className: "nino__apodo", children: n.apodo }), _jsx("span", { className: n.autorizacion ? 'meta' : 'meta meta--aviso', children: n.autorizacion ? `Autorización: ${fechaCorta(n.autorizacion)}` : 'Falta la autorización' })] }), _jsxs("label", { className: "casilla", title: sinRed ? SIN_INTERNET : 'Autorización recibida', children: [_jsx("input", { type: "checkbox", checked: Boolean(n.autorizacion), disabled: bloqueado, "aria-label": `Autorización recibida de ${n.apodo}`, onChange: (e) => void hacer(() => ponerAutorizacion(n.id, e.target.checked ? hoyCo() : null)) }), _jsx("span", { className: "casilla__caja", "aria-hidden": "true", children: _jsx(Icono, { nombre: "marca" }) })] }), _jsx("button", { type: "button", className: "boton boton--texto nino__mas", "aria-expanded": abierta, "aria-controls": id, "aria-label": `Opciones de ${n.apodo}`, onClick: () => setAbierta(!abierta), children: _jsx(Icono, { nombre: "mas" }) })] }), abierta && (_jsxs("div", { className: "nino__opciones", id: id, children: [n.autorizacion && (_jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: `${id}-fecha`, children: "Fecha de la autorizaci\u00F3n" }), _jsx("input", { id: `${id}-fecha`, type: "date", value: n.autorizacion, max: hoyCo(), disabled: bloqueado, onChange: (e) => e.target.value && void hacer(() => ponerAutorizacion(n.id, e.target.value)) })] })), _jsxs("fieldset", { className: "personajes", children: [_jsx("legend", { children: "Personaje" }), paquete.heroes.map((h) => (_jsxs("label", { className: "personaje", children: [_jsx("input", { type: "radio", name: `${id}-personaje`, checked: n.avatar === h.id, disabled: bloqueado, onChange: () => void hacer(() => ponerPersonaje(n.id, h.id)) }), _jsx(Cara, { paquete: paquete, avatar: h.id, className: "cara-d--40" }), _jsx("span", { children: h.nombre })] }, h.id)))] }), _jsxs("div", { className: "item__acciones", children: [_jsx(Boton, { disabled: bloqueado, onClick: () => void hacer(() => cambiarPin(n.id), { texto: 'PIN nuevo guardado, que solo se ve en la tarjeta impresa.', imprimir: true }), children: "Cambiar PIN" }), _jsx(Confirmar, { etiqueta: "Archivar", pregunta: `¿Archivar a ${n.apodo}? Sale del grupo y ya no entra con su tarjeta; su avance y sus calcomanías quedan guardados.`, si: "S\u00ED, archivar", disabled: bloqueado, alConfirmar: () => void hacer(() => archivarNino(n.id)) })] }), sinRed && _jsxs("p", { className: "meta", children: [SIN_INTERNET, " para cambiar algo de un ni\u00F1o."] }), aviso && (_jsxs("p", { className: `mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'}`, role: aviso.ok ? 'status' : 'alert', children: [aviso.texto, ' ', aviso.imprimir && (_jsx(Enlace, { ruta: rutaGrupo(grupo.id, `/tarjetas/${encodeURIComponent(n.id)}`), className: "enlace", children: "Imprimir la tarjeta" }))] }))] }))] }));
}
function AgregarNinos({ grupo, ninos, paquete, sinRed, alListo, campo }) {
    const [texto, setTexto] = useState('');
    const [avatar, setAvatar] = useState('');
    const [ocupado, setOcupado] = useState(false);
    const [resultado, setResultado] = useState();
    const alEnviar = async (e) => {
        e.preventDefault();
        const apodos = apodosDe(texto);
        if (apodos.length === 0)
            return setResultado({ ok: false, lineas: ['Escriba al menos un apodo.'] });
        if (apodos.length > 60)
            return setResultado({ ok: false, lineas: ['Agregue hasta 60 niños a la vez.'] });
        const largo = apodos.find((a) => a.length > 30);
        if (largo)
            return setResultado({ ok: false, lineas: [`"${largo}" tiene más de 30 letras, así que use solo el apodo o el primer nombre.`] });
        const existentes = new Set(ninos.map((n) => n.apodo.toLocaleLowerCase('es')));
        const repetidos = apodos.filter((a) => existentes.has(a.toLocaleLowerCase('es')));
        const nuevos = apodos.filter((a) => !existentes.has(a.toLocaleLowerCase('es')));
        setOcupado(true);
        setResultado(undefined);
        try {
            const r = await agregarNinos(grupo.id, nuevos, avatar, paquete.heroes, ninos.length);
            const fallas = [...repetidos.map((apodo) => ({ apodo, motivo: 'ya está en el grupo' })), ...r.fallas];
            setTexto(fallas.map((f) => f.apodo).join('\n'));
            setResultado({
                ok: fallas.length === 0,
                imprimir: r.creados.length > 0,
                lineas: [r.creados.length > 0 ? `Se ${r.creados.length === 1 ? 'agregó 1 niño' : `agregaron ${r.creados.length} niños`}.` : '', ...fallas.map((f) => `${f.apodo}: ${f.motivo}. Si se repite un apodo, agregue una inicial (Juan M).`)].filter(Boolean),
            });
            if (r.creados.length)
                alListo();
        }
        catch (falla) {
            setResultado({ ok: false, lineas: [textoAccion(falla)] });
            alListo();
        }
        finally {
            setOcupado(false);
        }
    };
    return (_jsxs("form", { className: "formulario", onSubmit: alEnviar, noValidate: true, children: [_jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: "nuevos-apodos", children: "Apodos" }), _jsx("textarea", { id: "nuevos-apodos", ref: campo, rows: 4, value: texto, onChange: (e) => setTexto(e.target.value), autoCapitalize: "words", spellCheck: false, autoComplete: "off", "aria-describedby": "nuevos-ayuda" }), _jsx("p", { id: "nuevos-ayuda", className: "meta", children: "Uno por l\u00EDnea, o para varios a la vez pegue la lista: use solo el apodo o el primer nombre, sin apellidos, y si se repite, agregue una inicial (Juan M)." })] }), _jsx(CampoOpciones, { id: "nuevos-personaje", etiqueta: "Personaje", valor: avatar, alCambiar: setAvatar, vacio: "Alternar entre los tres", opciones: paquete.heroes.map((h) => ({ valor: h.id, etiqueta: h.nombre })) }), _jsx(Boton, { variante: "primario", tipo: "submit", icono: "crear", disabled: ocupado || sinRed, children: sinRed ? SIN_INTERNET : ocupado ? 'Agregando…' : 'Agregar' }), resultado && (_jsxs("div", { className: `mensaje ${resultado.ok ? 'mensaje--ok' : 'mensaje--error'}`, role: resultado.ok ? 'status' : 'alert', children: [resultado.lineas.map((l) => (_jsx("p", { children: l }, l))), resultado.imprimir && (_jsxs("p", { className: "meta", children: ["Marque la autorizaci\u00F3n de cada ni\u00F1o para que pueda entrar. El PIN solo se ve al imprimir:", ' ', _jsx(Enlace, { ruta: rutaGrupo(grupo.id, '/tarjetas'), className: "enlace", children: "imprimir tarjetas" }), "."] }))] }))] }));
}
// ---------------------------------------------------------------- Dar calcomanías
const NOMBRE_MOTIVO = { participar: 'participar', colaborar: 'colaborar' };
function Estrellas({ grupo, ninos, paquete }) {
    useTitulo(`Calcomanías · ${grupo.nombre}`);
    const cola = useCola();
    const ids = ninos.map((n) => n.id);
    const hoy = useCarga(() => reconocidosHoy(ids), `hoy-${grupo.id}-${ids.length}`);
    const [hoja, setHoja] = useState(null);
    const [equipo, setEquipo] = useState(false);
    const [marcados, setMarcados] = useState(new Set());
    const hayPorDeshacer = cola.acciones.some((a) => a.listoEn > Date.now());
    const ahora = useAhora(hayPorDeshacer);
    const nombres = new Map(ninos.map((n) => [n.id, n.apodo]));
    const deHoy = new Set(cola.acciones.filter((a) => a.creado > Date.now() - 24 * 3600e3).flatMap((a) => a.ninos));
    const reconocido = (id) => deHoy.has(id) || cola.subidas.includes(id) || Boolean(hoy.datos?.has(id));
    const avisos = cola.acciones.filter((a) => a.listoEn > ahora && a.ninos.some((id) => nombres.has(id))).slice(-3).reverse();
    const dar = (idsNinos, motivo) => {
        darEstrellas(idsNinos, motivo, paquete.cartilla);
        setHoja(null);
        setEquipo(false);
        setMarcados(new Set());
    };
    const quien = (a) => {
        const primero = nombres.get(a.ninos[0]) ?? 'Un niño';
        return a.ninos.length === 1 ? primero : `${primero} y ${a.ninos.length - 1} más`;
    };
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: `Calcomanías · ${grupo.nombre}`, meta: "Toque a un ni\u00F1o y elija mano levantada (participar) o dos manos (colaborar), pues cada una es una calcoman\u00EDa, y una calcoman\u00EDa pegada no se quita.", volver: { ruta: rutaGrupo(grupo.id), etiqueta: `Grupo ${grupo.nombre}` } }), cola.rechazo && _jsx(Rechazo, { texto: cola.rechazo }), ninos.length === 0 ? (_jsx(Panel, { children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay ni\u00F1os", texto: "Cuando agregue ni\u00F1os al grupo podr\u00E1 darles calcoman\u00EDas aqu\u00ED.", children: _jsx(Boton, { variante: "primario", icono: "crear", ruta: rutaGrupo(grupo.id), children: "Agregar ni\u00F1os" }) }) })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "acciones", children: _jsx(Boton, { icono: "grupos", onClick: () => (setEquipo(!equipo), setMarcados(new Set())), children: equipo ? 'Cancelar el equipo' : 'Colaborar en equipo' }) }), _jsx(Panel, { filas: true, children: _jsx("ul", { className: "lista", children: ninos.map((n) => {
                                const reciente = cola.acciones.find((a) => a.ninos.includes(n.id) && ahora - a.creado < 1200 && a.listoEn > ahora);
                                const contenido = (_jsxs(_Fragment, { children: [_jsx(Cara, { paquete: paquete, avatar: n.avatar, className: "cara-d--32" }), _jsx("span", { className: "nino__apodo", children: n.apodo }), reconocido(n.id) && (_jsx("span", { className: "punto", role: "img", "aria-label": "Ya reconocido hoy", title: "Ya reconocido hoy" })), reciente && (_jsxs("span", { className: "mas-estrellas", children: ["+", _jsx(Calcomania, { tipo: reciente.motivo, alto: 22 })] }))] }));
                                return (_jsx("li", { children: equipo ? (_jsxs("label", { className: "estrella-fila estrella-fila--marca", children: [_jsx("input", { type: "checkbox", checked: marcados.has(n.id), onChange: () => setMarcados((m) => { const s = new Set(m); if (!s.delete(n.id))
                                                    s.add(n.id); return s; }) }), _jsx("span", { className: "casilla__caja", "aria-hidden": "true", children: _jsx(Icono, { nombre: "marca" }) }), contenido] })) : (_jsx("button", { type: "button", className: "estrella-fila", onClick: () => setHoja(n), children: contenido })) }, n.id));
                            }) }) }), _jsxs("p", { className: "meta", children: [_jsx("span", { className: "punto punto--texto", "aria-hidden": "true" }), " Ya reconocido hoy. Solo usted lo ve."] })] })), equipo && (_jsx("div", { className: "barra-equipo", children: _jsx(Boton, { variante: "primario", ancho: true, disabled: marcados.size === 0, onClick: () => dar([...marcados], 'colaborar'), children: marcados.size === 0 ? 'Marque a los niños' : `Dar colaborar a ${marcados.size}` }) })), avisos.length > 0 && (_jsx("div", { className: `avisos${equipo ? ' avisos--alto' : ''}`, role: "status", "aria-live": "polite", children: avisos.map((a) => (_jsxs("p", { className: "aviso-estrella", children: [_jsxs("span", { children: [quien(a), ": ", NOMBRE_MOTIVO[a.motivo]] }), _jsx("button", { type: "button", className: "boton boton--texto", onClick: () => deshacer(a.accion), children: "Deshacer" })] }, a.accion))) })), hoja && _jsx(HojaEstrellas, { nino: hoja, paquete: paquete, alElegir: (m) => dar([hoja.id], m), alCerrar: () => setHoja(null) })] }));
}
function HojaEstrellas({ nino, paquete, alElegir, alCerrar }) {
    const primero = useRef(null);
    useEffect(() => {
        primero.current?.focus();
        const tecla = (e) => e.key === 'Escape' && alCerrar();
        window.addEventListener('keydown', tecla);
        return () => window.removeEventListener('keydown', tecla);
    }, [alCerrar]);
    return (_jsx("div", { className: "hoja-fondo", onClick: (e) => e.target === e.currentTarget && alCerrar(), children: _jsxs("div", { className: "hoja", role: "dialog", "aria-modal": "true", "aria-labelledby": "hoja-titulo", children: [_jsxs("div", { className: "hoja__cabeza", children: [_jsx(Cara, { paquete: paquete, avatar: nino.avatar, className: "cara-d--40" }), _jsx("h2", { id: "hoja-titulo", className: "h3", children: nino.apodo })] }), _jsxs("button", { type: "button", ref: primero, className: "boton boton--primario hoja__boton", onClick: () => alElegir('participar'), children: [_jsx(Calcomania, { tipo: "participar", alto: 34 }), _jsx("span", { children: "Participar" })] }), _jsxs("button", { type: "button", className: "boton boton--primario hoja__boton", onClick: () => alElegir('colaborar'), children: [_jsx(Calcomania, { tipo: "colaborar", alto: 28 }), _jsx("span", { children: "Colaborar" })] }), _jsx(Boton, { variante: "texto", ancho: true, onClick: alCerrar, children: "Cerrar" })] }) }));
}
