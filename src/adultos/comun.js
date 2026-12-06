import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Piezas compartidas por las pantallas de adultos: formularios, carga de datos, invitaciones y
// personas. Las usan la entrada (Adultos.tsx), el dueño (Plataforma.tsx) y el coordinador (Colegio.tsx).
import { useEffect, useState } from 'react';
import { Boton, Panel, Vacio } from './base';
import { ErrorCuenta } from './cuenta';
import { NOMBRE } from '../marca';
import { cancelarInvitacion, cambiarActivo, estadoInvitacion, invitar, reenviar } from './datos';
/** Título de la pestaña del navegador para cada pantalla. */
export function useTitulo(titulo) {
    useEffect(() => {
        document.title = `${titulo} · ${NOMBRE}`;
    }, [titulo]);
}
export const correoValido = (c) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.trim());
/** Texto para el adulto cuando una acción sobre los datos falla. */
export function textoAccion(e) {
    if (e instanceof ErrorCuenta) {
        if (e.falla === 'red')
            return 'No hay conexión, así que intente de nuevo cuando vuelva la señal.';
        if (e.falla === 'credenciales')
            return 'Su sesión venció, así que salga y vuelva a entrar.';
        if (e.falla === 'sin-config')
            return 'Esta copia de la plataforma no está conectada a Supabase.';
        if (e.falla === 'otro' && e.message && e.message !== 'otro' && !/^HTTP \d+$/.test(e.message))
            return e.message;
    }
    return 'No se pudo completar, así que intente de nuevo en un momento.';
}
const FECHA = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
export const fecha = (iso) => FECHA.format(new Date(iso));
export const NOMBRE_ROL_PERSONA = { dueno: 'Dueño', coordinador: 'Coordinador o rector', docente: 'Docente' };
/** Carga datos al montar y cuando cambia `clave`; `recargar` los pide otra vez sin vaciar la pantalla. */
export function useCarga(cargar, clave) {
    const [estado, setEstado] = useState({ cargando: true });
    const [n, setN] = useState(0);
    useEffect(() => {
        let vivo = true;
        cargar().then((datos) => vivo && setEstado({ datos, cargando: false }), (e) => vivo && setEstado((previo) => ({ datos: previo.datos, error: textoAccion(e), cargando: false })));
        return () => {
            vivo = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [clave, n]);
    return { ...estado, recargar: () => setN((v) => v + 1) };
}
/** Muestra "Cargando", el error con reintento o, cuando hay datos, el contenido. */
export function Cargado({ carga, children }) {
    if (carga.datos === undefined) {
        if (carga.cargando)
            return _jsx("p", { className: "sec", role: "status", children: "Cargando\u2026" });
        return (_jsx(Panel, { children: _jsx(Vacio, { titulo: "No se pudo cargar", texto: carga.error ?? 'Intente de nuevo.', children: _jsx(Boton, { onClick: carga.recargar, children: "Reintentar" }) }) }));
    }
    return (_jsxs(_Fragment, { children: [carga.error && (_jsxs("p", { className: "nota", role: "alert", children: [carga.error, " ", _jsx(Boton, { variante: "texto", onClick: carga.recargar, children: "Reintentar" })] })), children(carga.datos)] }));
}
// ---------------------------------------------------------------- Formularios
/** Campo de texto con etiqueta y su mensaje de error debajo. */
export function Campo(props) {
    const idError = `${props.id}-error`;
    const entrada = (_jsx("input", { id: props.id, type: props.ver ? (props.ver.activo ? 'text' : 'password') : (props.tipo ?? 'text'), inputMode: props.tipo === 'email' ? 'email' : undefined, autoComplete: props.autoComplete, autoCapitalize: props.nombre ? 'words' : 'none', spellCheck: props.nombre ? undefined : false, maxLength: props.maximo, value: props.valor, onChange: (e) => props.alCambiar(e.target.value), "aria-invalid": props.error ? true : undefined, "aria-describedby": props.error ? idError : undefined }));
    return (_jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: props.id, children: props.etiqueta }), props.ver ? (_jsxs("div", { className: "campo__fila", children: [entrada, _jsx(Boton, { onClick: props.ver.alternar, children: props.ver.activo ? 'Ocultar' : 'Ver' })] })) : (entrada), _jsx("p", { id: idError, className: "mensaje mensaje--error", children: props.error })] }));
}
export function CampoOpciones(props) {
    const idError = `${props.id}-error`;
    return (_jsxs("div", { className: "campo", children: [_jsx("label", { htmlFor: props.id, children: props.etiqueta }), _jsxs("select", { id: props.id, value: props.valor, disabled: props.disabled, onChange: (e) => props.alCambiar(e.target.value), "aria-invalid": props.error ? true : undefined, "aria-describedby": props.error ? idError : undefined, children: [props.vacio !== undefined && _jsx("option", { value: "", children: props.vacio }), props.opciones.map((o) => (_jsx("option", { value: o.valor, children: o.etiqueta }, o.valor)))] }), _jsx("p", { id: idError, className: "mensaje mensaje--error", children: props.error })] }));
}
/** Botón que pide confirmar antes de una acción que no se puede deshacer. */
export function Confirmar({ etiqueta, pregunta, si, alConfirmar, disabled, principal }) {
    const [abierto, setAbierto] = useState(false);
    if (!abierto)
        return (_jsx(Boton, { variante: principal ? 'primario' : 'texto', onClick: () => setAbierto(true), disabled: disabled, children: etiqueta }));
    return (_jsxs("span", { className: "pregunta", role: "group", "aria-label": pregunta, children: [_jsx("span", { children: pregunta }), _jsx(Boton, { onClick: () => {
                    setAbierto(false);
                    alConfirmar();
                }, children: si }), _jsx(Boton, { variante: "texto", onClick: () => setAbierto(false), children: "No" })] }));
}
// ---------------------------------------------------------------- Invitar
/** Formulario de invitación por correo. El dueño elige el rol; el coordinador solo invita docentes. */
export function FormInvitar({ colegioId, roles, sinRed, alListo }) {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [rol, setRol] = useState(roles[0]);
    const [errores, setErrores] = useState({});
    const [resultado, setResultado] = useState();
    const [enviando, setEnviando] = useState(false);
    const alEnviar = async (e) => {
        e.preventDefault();
        const nuevos = {
            nombre: nombre.trim() ? undefined : 'Escriba el nombre de la persona.',
            correo: !correo.trim() ? 'Escriba el correo.' : !correoValido(correo) ? 'Revise el correo: debe ser como nombre@colegio.edu.co.' : undefined,
        };
        setErrores(nuevos);
        setResultado(undefined);
        if (nuevos.nombre || nuevos.correo)
            return;
        setEnviando(true);
        try {
            const estado = await invitar({ correo: correo.trim(), nombre: nombre.trim(), rol, colegio_id: colegioId });
            setResultado({
                ok: true,
                texto: estado === 'ya-registrado'
                    ? `${correo.trim()} ya tiene cuenta, así que la invitación quedó registrada y entra con "Olvidé mi contraseña".`
                    : `Invitación enviada a ${correo.trim()}. El enlace dura 14 días; si no llega, pida revisar el correo no deseado.`,
            });
            setNombre('');
            setCorreo('');
            alListo();
        }
        catch (falla) {
            setResultado({ ok: false, texto: textoAccion(falla) });
        }
        finally {
            setEnviando(false);
        }
    };
    return (_jsxs("form", { className: "formulario", onSubmit: alEnviar, noValidate: true, children: [_jsx(Campo, { id: "inv-nombre", etiqueta: "Nombre", nombre: true, autoComplete: "off", valor: nombre, alCambiar: setNombre, error: errores.nombre, maximo: 80 }), _jsx(Campo, { id: "inv-correo", etiqueta: "Correo", tipo: "email", autoComplete: "off", valor: correo, alCambiar: setCorreo, error: errores.correo }), roles.length > 1 && (_jsx(CampoOpciones, { id: "inv-rol", etiqueta: "Rol", valor: rol, alCambiar: (v) => setRol(v === 'coordinador' ? 'coordinador' : 'docente'), opciones: roles.map((r) => ({ valor: r, etiqueta: r === 'coordinador' ? 'Coordinador o rector' : 'Docente' })) })), _jsx(Boton, { variante: "primario", tipo: "submit", disabled: enviando || sinRed, children: enviando ? 'Enviando…' : 'Enviar invitación' }), _jsx("p", { className: `mensaje ${resultado?.ok ? 'mensaje--ok' : 'mensaje--error'}`, role: resultado?.ok ? 'status' : 'alert', children: resultado?.texto })] }));
}
const ETIQUETA_ESTADO = { aceptada: 'Aceptada', pendiente: 'Pendiente', vencida: 'Vencida' };
/** Invitaciones con su estado; las que no se aceptaron se reenvían o se cancelan. */
export function ListaInvitaciones({ items, colegios, sinRed, alCambiar, puedeCancelar = () => true }) {
    const [aviso, setAviso] = useState();
    const [ocupada, setOcupada] = useState();
    const accion = async (i, que, textoOk) => {
        setOcupada(i.id);
        setAviso(undefined);
        try {
            await que();
            setAviso({ ok: true, texto: textoOk });
            alCambiar();
        }
        catch (falla) {
            setAviso({ ok: false, texto: textoAccion(falla) });
        }
        finally {
            setOcupada(undefined);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx("ul", { className: "lista", children: items.map((i) => {
                    const estado = estadoInvitacion(i);
                    const colegio = colegios?.find((c) => c.id === i.colegio_id)?.nombre;
                    return (_jsxs("li", { className: "item", children: [_jsxs("div", { className: "item__texto", children: [_jsxs("span", { className: "item__nombre", children: [i.nombre, _jsx("span", { className: `etiqueta ${estado === 'aceptada' ? 'etiqueta--ok' : estado === 'pendiente' ? 'etiqueta--aviso' : ''}`, children: ETIQUETA_ESTADO[estado] })] }), _jsxs("span", { className: "meta", children: [i.correo, " \u00B7 ", NOMBRE_ROL_PERSONA[i.rol], colegio ? ` · ${colegio}` : '', " \u00B7 ", estado === 'aceptada' ? `aceptó el ${fecha(i.aceptada)}` : `enviada el ${fecha(i.creado)}`] }), estado !== 'aceptada' && !puedeCancelar(i) && _jsx("span", { className: "meta", children: "Esta invitaci\u00F3n la envi\u00F3 el administrador de la plataforma; p\u00EDdale que la gestione." })] }), estado !== 'aceptada' && puedeCancelar(i) && (_jsxs("div", { className: "item__acciones", children: [_jsx(Boton, { onClick: () => void accion(i, () => reenviar(i), `Invitación reenviada a ${i.correo}.`), disabled: sinRed || ocupada === i.id, children: "Reenviar" }), _jsx(Confirmar, { etiqueta: "Cancelar invitaci\u00F3n", pregunta: "\u00BFCancelar la invitaci\u00F3n?", si: "S\u00ED, cancelar", disabled: sinRed || ocupada === i.id, alConfirmar: () => void accion(i, () => cancelarInvitacion(i.id), `Invitación a ${i.correo} cancelada.`) })] }))] }, i.id));
                }) }), _jsx("p", { className: `mensaje ${aviso?.ok ? 'mensaje--ok' : 'mensaje--error'}`, role: aviso?.ok ? 'status' : 'alert', style: { padding: '0 var(--e-4) var(--e-3)' }, children: aviso?.texto })] }));
}
// ---------------------------------------------------------------- Personas
/** Personas del colegio, con el botón de desactivar o activar. `puedeCambiar` deja fuera al dueño y a quien no corresponda. */
export function ListaPersonas({ items, sinRed, alCambiar, puedeCambiar }) {
    const [aviso, setAviso] = useState();
    const [ocupada, setOcupada] = useState();
    const cambiar = async (p) => {
        setOcupada(p.id);
        setAviso(undefined);
        try {
            await cambiarActivo(p.id, !p.activo);
            alCambiar();
        }
        catch (falla) {
            setAviso(textoAccion(falla));
        }
        finally {
            setOcupada(undefined);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx("ul", { className: "lista", children: items.map((p) => (_jsxs("li", { className: "item", children: [_jsxs("div", { className: "item__texto", children: [_jsxs("span", { className: "item__nombre", children: [p.nombre, !p.activo && _jsx("span", { className: "etiqueta", children: "Desactivado" })] }), _jsxs("span", { className: "meta", children: [p.correo ?? 'Sin correo', " \u00B7 ", NOMBRE_ROL_PERSONA[p.rol]] })] }), puedeCambiar(p) && (_jsx("div", { className: "item__acciones", children: p.activo ? (_jsx(Confirmar, { etiqueta: "Desactivar", pregunta: p.rol === 'coordinador' ? '¿Quitarle el acceso? Sus docentes y grupos quedan sin quien los administre.' : '¿Quitarle el acceso?', si: "S\u00ED, desactivar", disabled: sinRed || ocupada === p.id, alConfirmar: () => void cambiar(p) })) : (_jsx(Boton, { onClick: () => void cambiar(p), disabled: sinRed || ocupada === p.id, children: "Activar de nuevo" })) }))] }, p.id))) }), _jsx("p", { className: "mensaje mensaje--error", role: "alert", style: { padding: '0 var(--e-4) var(--e-3)' }, children: aviso })] }));
}
