import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Dueño (/plataforma): colegios, cartillas (publicar, ocultar y habilitar por colegio), personas e
// invitaciones (esqueleto §3.2).
import { IdentidadColegio } from './Identidad';
import { TableroDueno } from './tablero/TableroDueno';
import { personajeDeMateria } from '../marca';
import { useState } from 'react';
import { navegar } from '../navegacion';
import { Boton, Encabezado, Fila, Panel, Vacio } from './base';
import { Campo, Cargado, Confirmar, FormInvitar, ListaInvitaciones, ListaPersonas, textoAccion, useCarga, useTitulo } from './comun';
import { cambiarColegioActivo, crearColegio, habilitarCartilla, listarCartillas, listarColegios, listarHabilitadas, listarInvitaciones, listarPersonas, listarVersiones, nombreCartilla, publicarCartilla, ultimaVersion } from './datos';
/** Páginas del dueño que tienen datos. Devuelve null si la sección no es de este archivo. */
export function PaginaDueno({ seccion, id, sinRed }) {
    if (seccion === '')
        return _jsx(Colegios, {});
    if (seccion === 'tablero')
        return _jsx(TableroDueno, {});
    if (seccion === 'colegios' && id === 'nuevo')
        return _jsx(NuevoColegio, { sinRed: sinRed });
    if (seccion === 'colegios' && id)
        return _jsx(ColegioDueno, { id: id, sinRed: sinRed });
    if (seccion === 'cuentas')
        return _jsx(Cuentas, { sinRed: sinRed });
    if (seccion === 'cartillas')
        return _jsx(Cartillas, { sinRed: sinRed });
    return null;
}
const detalleColegio = (c) => [c.municipio, c.convenio].filter(Boolean).join(' · ');
function Colegios() {
    useTitulo('Colegios');
    const carga = useCarga(() => Promise.all([listarColegios(), listarHabilitadas()]), 'colegios');
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "cabeza-pagina", children: [_jsx(Encabezado, { titulo: "Colegios", meta: carga.datos && carga.datos[0].length > 0 ? `${carga.datos[0].length} ${carga.datos[0].length === 1 ? 'colegio' : 'colegios'}` : undefined }), carga.datos && carga.datos[0].length > 0 && (_jsx(Boton, { variante: "primario", icono: "crear", ruta: "/plataforma/colegios/nuevo", children: "Crear colegio" }))] }), _jsx(Cargado, { carga: carga, children: ([colegios, habilitadas]) => colegios.length === 0 ? (_jsx(Panel, { children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay colegios", texto: "Cree el primero, y despu\u00E9s podr\u00E1 habilitarle la cartilla e invitar a su coordinador por correo.", children: _jsx(Boton, { variante: "primario", icono: "crear", ruta: "/plataforma/colegios/nuevo", children: "Crear colegio" }) }) })) : (_jsx(Panel, { filas: true, children: colegios.map((c) => {
                        const n = habilitadas.filter((x) => x.colegio_id === c.id).length;
                        return _jsx(Fila, { ruta: `/plataforma/colegios/${c.id}`, icono: "colegio", titulo: c.nombre, detalle: detalleColegio(c) || undefined, fin: _jsx("span", { className: "meta", children: c.activo === false ? 'Desactivado' : n === 0 ? 'Sin cartilla' : n === 1 ? '1 cartilla' : `${n} cartillas` }) }, c.id);
                    }) })) })] }));
}
function NuevoColegio({ sinRed }) {
    useTitulo('Crear colegio');
    const [nombre, setNombre] = useState('');
    const [municipio, setMunicipio] = useState('');
    const [convenio, setConvenio] = useState('');
    const [error, setError] = useState();
    const [general, setGeneral] = useState();
    const [enviando, setEnviando] = useState(false);
    const alEnviar = async (e) => {
        e.preventDefault();
        const malo = nombre.trim() ? undefined : 'Escriba el nombre del colegio.';
        setError(malo);
        setGeneral(undefined);
        if (malo)
            return;
        setEnviando(true);
        try {
            const c = await crearColegio({ nombre, municipio, convenio });
            navegar(`/plataforma/colegios/${c.id}`, true);
        }
        catch (falla) {
            setGeneral(textoAccion(falla));
            setEnviando(false);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Crear colegio", volver: { ruta: '/plataforma', etiqueta: 'Colegios' } }), _jsx(Panel, { children: _jsxs("form", { className: "formulario", onSubmit: alEnviar, noValidate: true, children: [_jsx(Campo, { id: "col-nombre", etiqueta: "Nombre del colegio", nombre: true, autoComplete: "off", valor: nombre, alCambiar: setNombre, error: error, maximo: 120 }), _jsx(Campo, { id: "col-municipio", etiqueta: "Municipio", nombre: true, autoComplete: "off", valor: municipio, alCambiar: setMunicipio, maximo: 80 }), _jsx(Campo, { id: "col-convenio", etiqueta: "Convenio", nombre: true, autoComplete: "off", valor: convenio, alCambiar: setConvenio, maximo: 200 }), _jsx("p", { className: "meta", children: "El convenio es opcional: n\u00FAmero o nombre del acuerdo con la instituci\u00F3n." }), _jsx(Boton, { variante: "primario", tipo: "submit", disabled: enviando || sinRed, children: enviando ? 'Creando…' : 'Crear colegio' }), _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: general })] }) })] }));
}
function ColegioDueno({ id, sinRed }) {
    const carga = useCarga(() => Promise.all([listarColegios(), listarHabilitadas(), listarVersiones(), listarPersonas(), listarInvitaciones(), listarCartillas()]), `colegio-${id}`);
    const colegio = carga.datos?.[0].find((c) => c.id === id);
    useTitulo(colegio?.nombre ?? 'Colegio');
    return (_jsx(Cargado, { carga: carga, children: ([colegios, habilitadas, versiones, personas, invitaciones, cartillas]) => {
            const c = colegios.find((x) => x.id === id);
            if (!c)
                return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Colegio no encontrado", volver: { ruta: '/plataforma', etiqueta: 'Colegios' } }), _jsx(Panel, { children: _jsx(Vacio, { texto: "Este colegio no existe o ya no tiene acceso a \u00E9l." }) })] }));
            return _jsx(FichaColegio, { c: c, cartillas: cartillas, habilitadas: habilitadas.filter((h) => h.colegio_id === id), versiones: versiones, personas: personas.filter((p) => p.colegio_id === id), invitaciones: invitaciones.filter((i) => i.colegio_id === id), sinRed: sinRed, recargar: carga.recargar });
        } }));
}
function FichaColegio({ c, cartillas, habilitadas, versiones, personas, invitaciones, sinRed, recargar }) {
    const [error, setError] = useState();
    const [ocupado, setOcupado] = useState(false);
    const pendientes = invitaciones.filter((i) => !i.aceptada).length;
    // Las publicadas, más las ocultas que este colegio ya usa.
    const visibles = cartillas.filter((k) => k.publicada || habilitadas.some((h) => h.cartilla_id === k.id));
    const [errorEstado, setErrorEstado] = useState();
    const cambiarEstado = async (activo) => {
        setOcupado(true);
        setErrorEstado(undefined);
        try {
            await cambiarColegioActivo(c.id, activo);
            recargar();
        }
        catch (falla) {
            setErrorEstado(textoAccion(falla));
        }
        finally {
            setOcupado(false);
        }
    };
    const habilitar = async (v) => {
        setOcupado(true);
        setError(undefined);
        try {
            await habilitarCartilla(c.id, v);
            recargar();
        }
        catch (falla) {
            setError(textoAccion(falla));
        }
        finally {
            setOcupado(false);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: c.nombre, meta: detalleColegio(c) || undefined, volver: { ruta: '/plataforma', etiqueta: 'Colegios' } }), _jsxs(Panel, { titulo: "Cartillas", filas: true, children: [visibles.length === 0 ? (_jsx("div", { style: { padding: 'var(--e-4)' }, children: _jsx(Vacio, { titulo: "No hay cartillas publicadas", texto: "Publique una cartilla y aqu\u00ED podr\u00E1 habilitarla para este colegio.", children: _jsx(Boton, { ruta: "/plataforma/cartillas", children: "Ver cartillas" }) }) })) : (visibles.map((k) => {
                        const h = habilitadas.find((x) => x.cartilla_id === k.id);
                        const ultima = ultimaVersion(versiones, k.id);
                        const nombre = nombreCartilla(k);
                        const detalle = h ? `Versión ${h.version} habilitada: sus docentes la ven` : ultima ? `Versión ${ultima.version} lista para habilitar` : 'Falta cargar una versión';
                        const accion = ultima && (!h || h.version !== ultima.version) ? (_jsx(Confirmar, { principal: !h, etiqueta: h ? `Pasar a ${ultima.version}` : `Habilitar ${ultima.version}`, pregunta: `¿${h ? 'Pasar' : 'Habilitar'} ${k.titulo} ${ultima.version} para ${c.nombre}?`, si: h ? 'Sí, pasar' : 'Sí, habilitar', disabled: sinRed || ocupado, alConfirmar: () => void habilitar(ultima) })) : undefined;
                        return _jsx(Fila, { icono: "cartillas", personaje: personajeDeMateria(k.materia), titulo: nombre, detalle: detalle, fin: accion }, k.id);
                    })), error && (_jsx("p", { className: "mensaje mensaje--error", role: "alert", style: { padding: '0 var(--e-4)' }, children: error }))] }), _jsx(IdentidadColegio, { colegioId: c.id, sinRed: sinRed }), _jsxs(Panel, { titulo: "Invitar por correo", children: [_jsx("p", { className: "sec", children: "La persona recibe un enlace, crea su contrase\u00F1a y entra a la parte que le corresponde." }), _jsx(FormInvitar, { colegioId: c.id, roles: ['coordinador', 'docente'], sinRed: sinRed, alListo: recargar })] }), _jsx(Panel, { titulo: "Personas", filas: true, children: personas.length === 0 ? (_jsx("div", { style: { padding: 'var(--e-4)' }, children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay personas", texto: "Invite al coordinador o rector de este colegio; cuando acepte, aparece aqu\u00ED." }) })) : (_jsx(ListaPersonas, { items: [...personas].sort((a, b) => Number(b.rol === 'coordinador') - Number(a.rol === 'coordinador')), sinRed: sinRed, alCambiar: recargar, puedeCambiar: (p) => p.rol !== 'dueno' })) }), _jsx(Panel, { titulo: pendientes ? `Invitaciones (${pendientes} sin aceptar)` : 'Invitaciones', filas: true, children: invitaciones.length === 0 ? (_jsx("div", { style: { padding: 'var(--e-4)' }, children: _jsx(Vacio, { texto: "Todav\u00EDa no ha enviado invitaciones a este colegio." }) })) : (_jsx(ListaInvitaciones, { items: invitaciones, sinRed: sinRed, alCambiar: recargar })) }), _jsxs(Panel, { titulo: "Estado del colegio", children: [c.activo === false ? (_jsxs(_Fragment, { children: [_jsx("p", { className: "meta", children: "Desactivado: sus profes, su coordinador y sus ni\u00F1os no entran, pero sus datos siguen guardados y cuentan en el tablero." }), _jsx(Confirmar, { principal: true, etiqueta: "Reactivar colegio", pregunta: `¿Reactivar ${c.nombre}? Todos vuelven a entrar como antes.`, si: "S\u00ED, reactivar", disabled: sinRed || ocupado, alConfirmar: () => void cambiarEstado(true) })] })) : (_jsxs(_Fragment, { children: [_jsx("p", { className: "meta", children: "Si el colegio deja la plataforma, desact\u00EDvelo para que nadie de ese colegio pueda entrar, pero nada se borra: su avance sigue en el tablero y se puede reactivar cuando quiera." }), _jsx(Confirmar, { etiqueta: "Desactivar colegio", pregunta: `¿Desactivar ${c.nombre}? Sus profes, coordinador y niños dejarán de entrar.`, si: "S\u00ED, desactivar", disabled: sinRed || ocupado, alConfirmar: () => void cambiarEstado(false) })] })), _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: errorEstado })] })] }));
}
/** Todas las invitaciones de todos los colegios. */
function Cuentas({ sinRed }) {
    useTitulo('Cuentas');
    const carga = useCarga(() => Promise.all([listarColegios(), listarInvitaciones()]), 'cuentas');
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Cuentas", meta: "Invitaciones de todos los colegios" }), _jsx(Cargado, { carga: carga, children: ([colegios, invitaciones]) => (_jsx(Panel, { filas: true, children: invitaciones.length === 0 ? (_jsx("div", { style: { padding: 'var(--e-4)' }, children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay invitaciones", texto: "Entre a un colegio para invitar a su coordinador o a un docente.", children: _jsx(Boton, { ruta: "/plataforma", children: "Ver colegios" }) }) })) : (_jsx(ListaInvitaciones, { items: invitaciones, colegios: colegios, sinRed: sinRed, alCambiar: carga.recargar })) })) })] }));
}
// ---------------------------------------------------------------- Cartillas
/** Catálogo: cada cartilla con su versión, en cuántos colegios está y si está publicada. */
function Cartillas({ sinRed }) {
    useTitulo('Cartillas');
    const carga = useCarga(() => Promise.all([listarCartillas(), listarVersiones(), listarHabilitadas()]), 'cartillas');
    const [error, setError] = useState();
    const [ocupado, setOcupado] = useState(false);
    const cambiar = async (k, publicada) => {
        setOcupado(true);
        setError(undefined);
        try {
            await publicarCartilla(k.id, publicada);
            carga.recargar();
        }
        catch (falla) {
            setError(textoAccion(falla));
        }
        finally {
            setOcupado(false);
        }
    };
    const meta = carga.datos ? `${carga.datos[0].length} ${carga.datos[0].length === 1 ? 'cartilla' : 'cartillas'} · ${((n) => (n === 1 ? '1 publicada' : `${n} publicadas`))(carga.datos[0].filter((k) => k.publicada).length)}` : undefined;
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Cartillas", meta: meta }), _jsx(Cargado, { carga: carga, children: ([cartillas, versiones, habilitadas]) => (_jsxs(_Fragment, { children: [_jsxs(Panel, { filas: true, children: [cartillas.length === 0 ? (_jsx("div", { style: { padding: 'var(--e-4)' }, children: _jsx(Vacio, { titulo: "Todav\u00EDa no hay cartillas", texto: "Una cartilla aparece aqu\u00ED cuando su paquete se carga en la base de datos." }) })) : (cartillas.map((k) => {
                                    const ultima = ultimaVersion(versiones, k.id);
                                    const colegios = habilitadas.filter((h) => h.cartilla_id === k.id).length;
                                    const detalle = [ultima ? `Versión ${ultima.version}` : 'Sin versión cargada', colegios === 1 ? 'en 1 colegio' : `en ${colegios} colegios`].join(' · ');
                                    const accion = k.publicada ? (_jsx(Confirmar, { etiqueta: "Ocultar", pregunta: `¿Ocultar ${k.titulo}? Los colegios que ya la tienen la siguen usando.`, si: "S\u00ED, ocultar", disabled: sinRed || ocupado, alConfirmar: () => void cambiar(k, false) })) : (_jsx(Confirmar, { principal: true, etiqueta: "Publicar", pregunta: `¿Publicar ${k.titulo}? Podrá habilitarla para cada colegio.`, si: "S\u00ED, publicar", disabled: sinRed || ocupado || !ultima, alConfirmar: () => void cambiar(k, true) }));
                                    return (_jsx(Fila, { icono: "cartillas", personaje: personajeDeMateria(k.materia), titulo: nombreCartilla(k), detalle: _jsxs(_Fragment, { children: [_jsx("span", { className: k.publicada ? 'estado-cartilla estado-cartilla--publicada' : 'estado-cartilla', children: k.publicada ? 'Publicada' : 'Oculta' }), " \u00B7 ", detalle] }), fin: accion }, k.id));
                                })), error && (_jsx("p", { className: "mensaje mensaje--error", role: "alert", style: { padding: '0 var(--e-4)' }, children: error }))] }), _jsx("p", { className: "meta", children: "Publicada: se puede habilitar para cualquier colegio desde su ficha; oculta: ya no se ofrece a m\u00E1s colegios, aunque los que ya la tienen la siguen usando." })] })) })] }));
}
