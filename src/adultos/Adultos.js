import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Paquete de adultos: entrada, docente, coordinador y dueño (esqueleto §1.5, §2 y §3).
// Tanda 2: entrada con cuenta (correo y contraseña, recuperar, invitación) y redirección por rol.
// Las secciones siguen con sus huecos hasta las tandas 4 a 7.
import { IdentidadColegio } from './Identidad';
import { dibujo, NOMBRE } from '../marca';
import { StrictMode, useEffect, useState, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import { navegar, useRuta } from '../navegacion';
import { Boton, Cascaron, Encabezado, Fila, Hueco, Panel } from './base';
import { aceptarEnlace, cambiarClave, correoDeSesion, cuentasEnJuego, descartarEnlace, entrar, ErrorCuenta, iniciar, INICIO, recuperar, salir, tomarEnlace, useCuenta } from './cuenta';
import { Icono } from './Icono';
import { DocentesYGrupos, UsoYAvance } from './Colegio';
import { Campo, correoValido, useTitulo } from './comun';
import { PaginaDueno } from './Plataforma';
import { DocenteInicio, MisGrupos, PaginaGrupo } from './PanelDocente';
import { MiMes } from './calendario/MiMes';
import { GomaGuia } from './goma/Goma';
import { fuenteJuegos, Sala } from '../sala/Sala';
import { PlaneacionesColegio } from './PanelEntregas';
import { sincronizarCreaciones } from './nubeCreaciones';
import { fuentePlanes } from '../armador/armar';
import { ArmarJuego } from '../sala/ArmarJuego';
import { MaterialPagina, Planear, PlanTema, TemaMateriales, TemaPensum } from './Materiales';
import { Armador, PlaneacionArmada } from '../armador/Armador';
import { Biblioteca } from './Biblioteca';
import { useCartillaMateriales } from '../materiales/datos';
import { olvidarLecturas } from './docente';
import { iniciarCola, prepararSalida, useAvisoSalida, useCola } from './estrellas';
/** Resultado de leer la sesión que traen los enlaces de los correos (se lee antes de pintar). */
let enlace = 'nada';
export function montar(raiz) {
    if (/^\/adultos\/(clave-nueva|invitacion)\/?$/.test(location.pathname)) {
        // El `type` del enlace decide la pantalla: invite → invitación, recovery → contraseña nueva.
        const tipo = new URLSearchParams(location.hash.slice(1)).get('type');
        const destino = tipo === 'recovery' ? '/adultos/clave-nueva' : tipo === 'invite' ? '/adultos/invitacion' : null;
        if (destino && !location.pathname.startsWith(destino))
            history.replaceState(null, '', destino + location.hash);
        enlace = tomarEnlace();
    }
    void iniciar();
    createRoot(raiz).render(_jsx(StrictMode, { children: _jsx(Adultos, {}) }));
}
/** ¿Hay red ahora? Se vuelve a pintar al perderla o recuperarla. */
function useEnLinea() {
    return useSyncExternalStore((cambio) => {
        window.addEventListener('online', cambio);
        window.addEventListener('offline', cambio);
        return () => {
            window.removeEventListener('online', cambio);
            window.removeEventListener('offline', cambio);
        };
    }, () => navigator.onLine);
}
const NOMBRE_ROL = { dueno: 'Dueño de la plataforma', coordinador: 'Coordinación', docente: 'Docente' };
function Adultos() {
    const ruta = useRuta().replace(/\/+$/, '') || '/';
    const cuenta = useCuenta();
    const enLinea = useEnLinea();
    const [, modo, ...resto] = ruta.split('/');
    if (modo === 'adultos') {
        switch (resto[0]) {
            case undefined:
                return _jsx(Entrada, { cuenta: cuenta, puerta: "colegio" });
            // Puerta propia del dueño de la plataforma: no se anuncia en la portada.
            case 'administrador':
                return _jsx(Entrada, { cuenta: cuenta, puerta: "administrador" });
            case 'recuperar':
                return _jsx(Recuperar, {});
            case 'clave-nueva':
                return _jsx(ClaveNueva, { cuenta: cuenta });
            case 'invitacion':
                return _jsx(Invitacion, { cuenta: cuenta });
            default:
                return _jsx(AlInicio, { ruta: "/adultos" });
        }
    }
    // Docente, colegio y plataforma piden cuenta; cada rol vive solo en su sección.
    if (cuenta.tipo === 'cargando')
        return _jsx(Cargando, {});
    if (cuenta.tipo !== 'dentro')
        return _jsx(AlInicio, { ruta: modo === 'plataforma' ? ENTRADA_DUENO : '/adultos' });
    const propio = INICIO[cuenta.perfil.rol];
    if (`/${modo}` !== propio)
        return _jsx(AlInicio, { ruta: propio });
    const sinRed = cuenta.sinRed || !enLinea;
    if (modo === 'docente')
        return _jsx(Docente, { resto: resto, cuenta: cuenta, sinRed: sinRed });
    if (modo === 'colegio')
        return _jsx(Colegio, { resto: resto, cuenta: cuenta, sinRed: sinRed });
    return _jsx(Plataforma, { resto: resto, cuenta: cuenta, sinRed: sinRed });
}
/** Ruta desconocida dentro de un modo: a su inicio, sin dejarla en el historial. */
function AlInicio({ ruta }) {
    useEffect(() => navegar(ruta, true), [ruta]);
    return null;
}
function Cargando() {
    return _jsx("main", { className: "cargando", "aria-busy": "true", "aria-label": "Cargando" });
}
/** Entrada del dueño de la plataforma, aparte de la de docentes y directivos. */
const ENTRADA_DUENO = '/adultos/administrador';
async function cerrarSesion() {
    // Con estrellas pendientes intenta subirlas antes de cerrar; si no puede, la entrada lo avisa.
    await prepararSalida().catch(() => undefined);
    olvidarLecturas();
    void salir();
    navegar(location.pathname.startsWith('/plataforma') ? ENTRADA_DUENO : '/adultos', true);
}
/** Banda de "sin conexión" arriba del contenido (esqueleto §2.6). */
function AvisoSinRed({ texto }) {
    return (_jsxs("p", { className: "aviso-red", role: "status", children: [_jsx(Icono, { nombre: "sinRed" }), _jsx("span", { children: texto })] }));
}
// ---------------------------------------------------------------- Entrada (/adultos)
/** Caja centrada de las pantallas de entrada, con la marca y el título. */
function CajaEntrada({ titulo, texto, alEnviar, children }) {
    useTitulo(titulo);
    const cabeza = (_jsxs("div", { className: "encabezado", children: [_jsx("img", { className: "entrada__dibujo", src: dibujo('goma-saludar'), alt: "", width: "88", height: "113" }), _jsx("p", { className: "entrada__marca", children: NOMBRE }), _jsx("h1", { children: titulo }), texto && _jsx("p", { className: "sec", children: texto })] }));
    return (_jsxs("main", { className: "entrada", children: [alEnviar ? (_jsxs("form", { className: "entrada__caja", onSubmit: alEnviar, noValidate: true, children: [cabeza, children] })) : (_jsxs("div", { className: "entrada__caja", children: [cabeza, children] })), _jsxs("div", { className: "entrada__amigos", "aria-hidden": "true", children: [_jsx("img", { src: dibujo('cuadrito-saludar'), alt: "", width: "52", height: "52" }), _jsx("img", { src: dibujo('renglon-saludar'), alt: "", width: "52", height: "46" }), _jsx("img", { src: dibujo('postal-saludar'), alt: "", width: "52", height: "57" })] })] }));
}
const SIN_RED_ENTRAR = 'No hay conexión, y para entrar la primera vez hace falta internet.';
/** Texto para el adulto según lo que falló. */
function textoFalla(e, contexto) {
    const falla = e instanceof ErrorCuenta ? e.falla : 'otro';
    switch (falla) {
        case 'red':
            return contexto === 'entrar' ? SIN_RED_ENTRAR : 'Sin conexión. Intente de nuevo cuando vuelva la señal.';
        case 'credenciales':
            return 'El correo o la contraseña no coinciden.';
        case 'clave-corta':
            return 'Use una contraseña de al menos 8 caracteres.';
        case 'misma-clave':
            return 'Esa es la contraseña que ya tenía, así que escriba otra.';
        case 'enlace':
            return 'El enlace venció o ya se usó, así que pida uno nuevo.';
        case 'sin-config':
            return 'La entrada con cuenta no está disponible en esta copia de la plataforma.';
        default:
            return e instanceof ErrorCuenta && e.message === 'demasiados' ? 'Se pidieron muchos correos seguidos, así que espere unos minutos e intente de nuevo.' : 'No se pudo completar, así que intente de nuevo en un momento.';
    }
}
/**
 * Entrar con correo y contraseña. Cada puerta recibe solo sus cuentas: la del colegio (docentes y
 * directivos) y la del administrador (el dueño). Una cuenta que llega por la otra puerta sale sin
 * entrar y se le dice que esta no es su entrada.
 */
function Entrada({ cuenta, puerta }) {
    const [ver, setVer] = useState(false);
    const [correo, setCorreo] = useState('');
    const [clave, setClave] = useState('');
    const [errores, setErrores] = useState({});
    const [enviando, setEnviando] = useState(false);
    const avisoSalida = useAvisoSalida();
    const ajena = cuenta.tipo === 'dentro' && (cuenta.perfil.rol === 'dueno') !== (puerta === 'administrador');
    useEffect(() => {
        if (!ajena)
            return;
        void salir();
        setErrores({ general: puerta === 'administrador' ? 'Esta entrada es solo para la administración de la plataforma.' : 'Esta cuenta no entra por aquí.' });
    }, [ajena, puerta]);
    if (ajena)
        return _jsx(Cargando, {});
    if (cuenta.tipo === 'dentro')
        return _jsx(AlInicio, { ruta: INICIO[cuenta.perfil.rol] });
    if (cuenta.tipo === 'cargando')
        return _jsx(Cargando, {});
    if (cuenta.tipo === 'sin-red')
        return _jsx(SinRedPerfil, {});
    if (cuenta.tipo === 'sin-acceso')
        return _jsx(SinAcceso, { correo: cuenta.correo });
    const alEnviar = async (e) => {
        e.preventDefault();
        const nuevos = {
            correo: !correo.trim() ? 'Escriba su correo.' : !correoValido(correo) ? 'Revise el correo: debe ser como nombre@colegio.edu.co.' : undefined,
            clave: !clave ? 'Escriba su contraseña.' : undefined,
        };
        setErrores(nuevos);
        if (nuevos.correo || nuevos.clave)
            return;
        setEnviando(true);
        try {
            await entrar(correo, clave);
        }
        catch (falla) {
            const texto = textoFalla(falla, 'entrar');
            setErrores(falla instanceof ErrorCuenta && falla.falla === 'credenciales' ? { clave: texto } : { general: texto });
        }
        finally {
            setEnviando(false);
        }
    };
    return (_jsxs(CajaEntrada, { titulo: puerta === 'administrador' ? 'Administración' : 'Entrar', texto: puerta === 'administrador' ? 'Entrada del administrador de la plataforma.' : 'Para docentes y directivos del colegio.', alEnviar: alEnviar, children: [avisoSalida && (_jsx("p", { className: "nota", role: "status", children: avisoSalida })), _jsx(Campo, { id: "correo", etiqueta: "Correo", tipo: "email", autoComplete: "username", valor: correo, alCambiar: setCorreo, error: errores.correo }), _jsx(Campo, { id: "clave", etiqueta: "Contrase\u00F1a", autoComplete: "current-password", valor: clave, alCambiar: setClave, error: errores.clave, ver: { activo: ver, alternar: () => setVer(!ver) } }), _jsx(Boton, { variante: "primario", ancho: true, tipo: "submit", disabled: enviando, children: enviando ? 'Entrando…' : 'Entrar' }), _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: errores.general }), _jsxs("div", { className: "entrada__pie", children: [_jsx(Boton, { variante: "texto", ruta: "/adultos/recuperar", children: "Olvid\u00E9 mi contrase\u00F1a" }), _jsx(Boton, { variante: "texto", ruta: "/", children: "Volver al juego" }), _jsx("a", { className: "entrada__privacidad", href: "/privacidad/", children: "Pol\u00EDtica de privacidad" })] })] }));
}
/** Hay sesión pero no hubo red para saber el perfil (por ejemplo al abrir el enlace de una invitación sin señal). */
function SinRedPerfil() {
    return (_jsxs(CajaEntrada, { titulo: "Sin conexi\u00F3n", texto: "No pudimos terminar de entrar porque no hay se\u00F1al, pero su enlace sigue guardado en este aparato, as\u00ED que no hace falta abrirlo de nuevo.", children: [_jsx(Boton, { variante: "primario", ancho: true, onClick: () => void iniciar(), children: "Reintentar" }), _jsx("div", { className: "entrada__pie", children: _jsx(Boton, { variante: "texto", icono: "salir", onClick: cerrarSesion, children: "Salir" }) })] }));
}
/** Un enlace de correo llegó a un aparato que ya tiene a otra persona dentro: se pregunta antes de cambiar. */
function ConfirmarEntrada({ alCambiar }) {
    const [cuentas, setCuentas] = useState();
    useEffect(() => {
        void cuentasEnJuego().then(setCuentas);
    }, []);
    return (_jsxs(CajaEntrada, { titulo: "Cambiar de cuenta", texto: `Va a entrar como ${cuentas?.enlace ?? 'la persona que recibió el correo'}.${cuentas?.abierta ? ` Ahora está abierta la cuenta de ${cuentas.abierta}; se cerrará en este aparato.` : ' Se cerrará la cuenta que está abierta en este aparato.'}`, children: [_jsx(Boton, { variante: "primario", ancho: true, onClick: () => {
                    enlace = 'ok';
                    void aceptarEnlace();
                    alCambiar();
                }, children: "Continuar" }), _jsx(Boton, { ancho: true, onClick: () => {
                    descartarEnlace();
                    navegar('/adultos', true);
                }, children: "Cancelar" })] }));
}
/** Cuenta que existe en Auth pero no tiene rol: invitación sin aceptar o acceso desactivado. */
function SinAcceso({ correo }) {
    return (_jsxs(CajaEntrada, { titulo: "Su cuenta no tiene acceso", texto: `${correo ? `La cuenta ${correo}` : 'Esta cuenta'} no tiene un colegio asignado o su acceso fue desactivado.`, children: [_jsx("p", { className: "sec", children: "Si recibi\u00F3 una invitaci\u00F3n, \u00E1brala desde el enlace del correo, pero si su acceso se desactiv\u00F3, hable con la coordinaci\u00F3n de su colegio." }), _jsx(Boton, { variante: "primario", ancho: true, icono: "salir", onClick: cerrarSesion, children: "Salir" })] }));
}
function Recuperar() {
    const [correo, setCorreo] = useState('');
    const [error, setError] = useState();
    const [general, setGeneral] = useState();
    const [enviado, setEnviado] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const alEnviar = async (e) => {
        e.preventDefault();
        const malo = !correo.trim() ? 'Escriba su correo.' : !correoValido(correo) ? 'Revise el correo: debe ser como nombre@colegio.edu.co.' : undefined;
        setError(malo);
        setGeneral(undefined);
        if (malo)
            return;
        setEnviando(true);
        try {
            await recuperar(correo);
            setEnviado(true);
        }
        catch (falla) {
            setGeneral(textoFalla(falla, 'correo'));
        }
        finally {
            setEnviando(false);
        }
    };
    if (enviado)
        return (_jsx(CajaEntrada, { titulo: "Revise su correo", texto: `Si ${correo.trim()} tiene cuenta, le llegó un enlace para crear una contraseña nueva, y conviene revisar también el correo no deseado.`, children: _jsx(Boton, { variante: "primario", ancho: true, ruta: "/adultos", children: "Volver a entrar" }) }));
    return (_jsxs(CajaEntrada, { titulo: "Recuperar la contrase\u00F1a", texto: "Escriba el correo con el que entra y le enviaremos un enlace para crear una contrase\u00F1a nueva.", alEnviar: alEnviar, children: [_jsx(Campo, { id: "correo", etiqueta: "Correo", tipo: "email", autoComplete: "username", valor: correo, alCambiar: setCorreo, error: error }), _jsx(Boton, { variante: "primario", ancho: true, tipo: "submit", disabled: enviando, children: enviando ? 'Enviando…' : 'Enviar el enlace' }), _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: general }), _jsx("div", { className: "entrada__pie", children: _jsx(Boton, { variante: "texto", icono: "volver", ruta: "/adultos", children: "Volver a entrar" }) })] }));
}
/** Formulario de contraseña nueva, común a recuperar e invitación. */
function FormClave({ titulo, texto, boton, alGuardar }) {
    const [clave, setClave] = useState('');
    const [ver, setVer] = useState(false);
    const [error, setError] = useState();
    const [general, setGeneral] = useState();
    const [enviando, setEnviando] = useState(false);
    const alEnviar = async (e) => {
        e.preventDefault();
        const malo = clave.length < 8 ? 'Use una contraseña de al menos 8 caracteres.' : undefined;
        setError(malo);
        setGeneral(undefined);
        if (malo)
            return;
        setEnviando(true);
        try {
            await cambiarClave(clave);
            alGuardar();
        }
        catch (falla) {
            const f = falla instanceof ErrorCuenta ? falla.falla : 'otro';
            if (f === 'clave-corta' || f === 'misma-clave')
                setError(textoFalla(falla, 'clave'));
            else
                setGeneral(textoFalla(falla, 'clave'));
            setEnviando(false);
        }
    };
    return (_jsxs(CajaEntrada, { titulo: titulo, texto: texto, alEnviar: alEnviar, children: [_jsx(Campo, { id: "clave-nueva", etiqueta: "Contrase\u00F1a nueva", autoComplete: "new-password", valor: clave, alCambiar: setClave, error: error, ver: { activo: ver, alternar: () => setVer(!ver) } }), _jsx("p", { className: "meta", children: "Al menos 8 caracteres. \u00DAsela solo en esta plataforma." }), _jsx(Boton, { variante: "primario", ancho: true, tipo: "submit", disabled: enviando, children: enviando ? 'Guardando…' : boton }), _jsx("p", { className: "mensaje mensaje--error", role: "alert", children: general })] }));
}
/** El correo de la sesión que abrió el enlace, para mostrarlo. */
function useCorreo(cuenta) {
    const inicial = cuenta.tipo === 'dentro' || cuenta.tipo === 'sin-acceso' ? cuenta.correo : undefined;
    const [correo, setCorreo] = useState(inicial);
    useEffect(() => {
        if (!correo && (cuenta.tipo === 'dentro' || cuenta.tipo === 'sin-acceso'))
            void correoDeSesion().then(setCorreo, () => undefined);
    }, [correo, cuenta.tipo]);
    return correo ?? inicial;
}
function EnlaceVencido({ titulo, texto, accion }) {
    return (_jsxs(CajaEntrada, { titulo: titulo, texto: texto, children: [_jsx(Boton, { variante: "primario", ancho: true, ruta: accion.ruta, children: accion.etiqueta }), _jsx("div", { className: "entrada__pie", children: _jsx(Boton, { variante: "texto", icono: "volver", ruta: "/adultos", children: "Volver a entrar" }) })] }));
}
/** /adultos/clave-nueva: llega desde el correo de "Olvidé mi contraseña". */
function ClaveNueva({ cuenta }) {
    const correo = useCorreo(cuenta);
    if (enlace === 'confirmar')
        return _jsx(ConfirmarEntrada, { alCambiar: () => navegar('/adultos/clave-nueva', true) });
    if (cuenta.tipo === 'cargando')
        return _jsx(Cargando, {});
    if (cuenta.tipo === 'sin-red')
        return _jsx(SinRedPerfil, {});
    if (enlace === 'enlace' || cuenta.tipo === 'fuera')
        return _jsx(EnlaceVencido, { titulo: "El enlace ya no sirve", texto: "El enlace venci\u00F3 o ya se us\u00F3, as\u00ED que pida uno nuevo, que llega en un par de minutos.", accion: { ruta: '/adultos/recuperar', etiqueta: 'Pedir un enlace nuevo' } });
    return _jsx(FormClave, { titulo: "Contrase\u00F1a nueva", texto: correo ? `Para la cuenta ${correo}.` : 'Escriba la contraseña con la que va a entrar.', boton: "Guardar y entrar", alGuardar: () => navegar(cuenta.tipo === 'dentro' ? INICIO[cuenta.perfil.rol] : '/adultos', true) });
}
/** /adultos/invitacion: llega desde el correo de invitación; crea la contraseña y entra. */
function Invitacion({ cuenta }) {
    const correo = useCorreo(cuenta);
    if (enlace === 'confirmar')
        return _jsx(ConfirmarEntrada, { alCambiar: () => navegar('/adultos/invitacion', true) });
    if (cuenta.tipo === 'cargando')
        return _jsx(Cargando, {});
    if (cuenta.tipo === 'sin-red')
        return _jsx(SinRedPerfil, {});
    // Con sesión abierta y sin enlace (se recargó o se llegó a mano): a su inicio.
    if (cuenta.tipo === 'dentro' && enlace === 'nada')
        return _jsx(AlInicio, { ruta: INICIO[cuenta.perfil.rol] });
    if (enlace === 'enlace')
        return _jsx(EnlaceVencido, { titulo: "La invitaci\u00F3n ya no sirve", texto: "El enlace venci\u00F3 o ya se us\u00F3, as\u00ED que pida a quien lo invit\u00F3 que se la env\u00EDe de nuevo, aunque si ya cre\u00F3 su contrase\u00F1a, puede entrar con ella.", accion: { ruta: '/adultos', etiqueta: 'Entrar con mi contraseña' } });
    if (cuenta.tipo === 'fuera')
        return _jsx(EnlaceVencido, { titulo: "Aceptar la invitaci\u00F3n", texto: "Abra el enlace de la invitaci\u00F3n que le lleg\u00F3 al correo, aunque si ya cre\u00F3 su contrase\u00F1a, puede entrar con ella.", accion: { ruta: '/adultos', etiqueta: 'Entrar con mi contraseña' } });
    if (cuenta.tipo === 'sin-acceso')
        return (_jsxs(CajaEntrada, { titulo: "No encontramos su invitaci\u00F3n", texto: `${correo ? `El correo ${correo}` : 'Este correo'} no tiene una invitación vigente. Las invitaciones duran 14 días.`, children: [_jsx("p", { className: "sec", children: "Pida a quien lo invit\u00F3 que se la env\u00EDe de nuevo, con este mismo correo." }), _jsx(Boton, { variante: "primario", ancho: true, icono: "salir", onClick: cerrarSesion, children: "Salir" })] }));
    return (_jsx(FormClave, { titulo: `Le damos la bienvenida, ${cuenta.perfil.nombre}`, texto: `Entra como ${NOMBRE_ROL[cuenta.perfil.rol].toLowerCase()}${correo ? ` con ${correo}` : ''}. Cree su contraseña para las próximas veces.`, boton: "Guardar y entrar", alGuardar: () => navegar(INICIO[cuenta.perfil.rol], true) }));
}
/** Cuenta del adulto: nombre, correo, rol y salir. */
function MiCuenta({ cuenta, volver }) {
    useTitulo('Cuenta');
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "Cuenta", volver: volver }), _jsxs(Panel, { filas: true, children: [_jsx(Fila, { icono: "cuenta", titulo: cuenta.perfil.nombre, detalle: cuenta.correo }), _jsx(Fila, { titulo: NOMBRE_ROL[cuenta.perfil.rol], detalle: "Rol en la plataforma" }), _jsx(Fila, { alTocar: cerrarSesion, icono: "salir", titulo: "Salir", detalle: "Cierra la sesi\u00F3n en este aparato" })] })] }));
}
// ---------------------------------------------------------------- Docente (/docente)
const DOCENTE = [
    { ruta: '/docente', etiqueta: 'Inicio', icono: 'inicio' },
    { ruta: '/docente/grupos', etiqueta: 'Grupos', icono: 'grupos' },
    { ruta: '/docente/planear', etiqueta: 'Planear', icono: 'planear' },
    { ruta: '/docente/calendario', etiqueta: 'Mi mes', icono: 'calendario', solo: 'computador' },
    { ruta: '/docente/juegos', etiqueta: 'Juegos', icono: 'juegos' },
    { ruta: '/docente/biblioteca', etiqueta: 'Biblioteca', icono: 'documento' },
    { ruta: '/proyectar', etiqueta: 'Proyectar', icono: 'proyectar', solo: 'computador' },
    { ruta: '/docente/ayuda', etiqueta: 'Ayuda', icono: 'ayuda', solo: 'computador' },
    { ruta: '/docente/cuenta', etiqueta: 'Cuenta', icono: 'cuenta', solo: 'computador' },
    { ruta: '/docente/mas', etiqueta: 'Más', icono: 'mas', solo: 'celular', activaEn: ['/docente/calendario', '/docente/ayuda', '/docente/cuenta'] },
];
const SIN_RED_DOCENTE = 'No hay conexión, pero lo que marque se guarda en este celular y sube solo cuando vuelva la señal.';
const SIN_RED_LECTURA = 'No hay conexión, así que ve lo último que se cargó, y para cambiar algo hace falta internet.';
function Docente({ resto, cuenta, sinRed }) {
    const [seccion = '', ...mas] = resto;
    const activa = seccion === '' ? '/docente' : seccion === 'temas' ? '/docente/planear' : `/docente/${seccion}`;
    const cola = useCola();
    const cartilla = useCartillaMateriales();
    useEffect(iniciarCola, []);
    // Las planeaciones y juegos que armó en otro aparato bajan; lo de aquí sube (migración 014).
    useEffect(() => {
        void sincronizarCreaciones(fuentePlanes).then(() => sincronizarCreaciones(fuenteJuegos));
    }, []);
    const estado = cola.porSubir > 0 ? (_jsxs(_Fragment, { children: [_jsx(Icono, { nombre: "subir" }), cola.porSubir, " por subir"] })) : (_jsxs(_Fragment, { children: [_jsx(Icono, { nombre: "guardado" }), "Todo guardado"] }));
    return (_jsxs(Cascaron, { inicio: "/docente", estado: estado, aviso: sinRed && _jsx(AvisoSinRed, { texto: SIN_RED_DOCENTE }), secciones: DOCENTE, activa: activa, nombre: "Secciones del docente", children: [_jsx(PaginaDocente, { seccion: seccion, mas: mas, cuenta: cuenta, sinRed: sinRed }, cartilla), _jsx(GomaGuia, {})] }));
}
function PaginaDocente({ seccion, mas, cuenta, sinRed }) {
    switch (seccion) {
        case '':
            return _jsx(DocenteInicio, { colegioId: cuenta.perfil.colegio_id });
        case 'grupos':
            return mas[0] ? _jsx(PaginaGrupo, { resto: mas, sinRed: sinRed }) : _jsx(MisGrupos, { sinRed: sinRed });
        case 'planear':
            if (mas[0] === 'tema')
                return _jsx(TemaPensum, { cartilla: mas[1] ?? '', unidad: mas[2] ?? '' });
            if (mas[0] === 'armar')
                return mas[1] ? _jsx(PlaneacionArmada, { id: mas[1] }) : _jsx(Armador, {});
            return mas[0] ? _jsx(PlanTema, { tema: mas[0] }) : _jsx(Planear, {});
        case 'temas':
            return mas[1] ? _jsx(MaterialPagina, { tema: mas[0], id: mas[1] }) : mas[0] ? _jsx(TemaMateriales, { tema: mas[0] }) : _jsx(AlInicio, { ruta: "/docente/planear" });
        case 'juegos':
            return mas[0] === 'armar' ? _jsx(ArmarJuego, { id: mas[1] }) : _jsx(Sala, {});
        case 'biblioteca':
            return _jsx(Biblioteca, { resto: mas });
        case 'calendario':
            return _jsx(MiMes, { mes: mas[0] });
        case 'ayuda':
            return _jsx(SeccionVacia, { titulo: "Ayuda", hueco: "Aqu\u00ED ir\u00E1 la gu\u00EDa de uso de la plataforma" });
        case 'cuenta':
            return _jsx(MiCuenta, { cuenta: cuenta });
        case 'mas':
            return _jsx(DocenteMas, {});
        default:
            return _jsx(AlInicio, { ruta: "/docente" });
    }
}
function DocenteMas() {
    useTitulo('Más');
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: "M\u00E1s" }), _jsxs(Panel, { filas: true, children: [_jsx(Fila, { ruta: "/docente/calendario", icono: "calendario", titulo: "Mi mes", detalle: "Calendario con sus clases y planeaciones" }), _jsx(Fila, { ruta: "/proyectar", icono: "proyectar", titulo: "Proyectar", detalle: "Juegos y l\u00E1minas en el tablero o el televisor" }), _jsx(Fila, { ruta: "/docente/ayuda", icono: "ayuda", titulo: "Ayuda" }), _jsx(Fila, { ruta: "/docente/cuenta", icono: "cuenta", titulo: "Cuenta" }), _jsx(Fila, { alTocar: cerrarSesion, icono: "salir", titulo: "Salir" })] })] }));
}
/** Sección todavía sin contenido: su título y el hueco donde caerá. */
function SeccionVacia({ titulo, hueco, texto, volver }) {
    useTitulo(titulo);
    return (_jsxs(_Fragment, { children: [_jsx(Encabezado, { titulo: titulo, volver: volver }), _jsx(Hueco, { titulo: hueco, texto: texto })] }));
}
// ---------------------------------------------------------------- Coordinador (/colegio)
const COLEGIO = [
    { ruta: '/colegio', etiqueta: 'Uso y avance', icono: 'uso' },
    { ruta: '/colegio/docentes', etiqueta: 'Docentes', icono: 'grupos' },
    { ruta: '/colegio/planeaciones', etiqueta: 'Planeaciones', icono: 'planear' },
    { ruta: '/colegio/cierre', etiqueta: 'Cierre', icono: 'cierre' },
    { ruta: '/colegio/cuenta', etiqueta: 'Cuenta', icono: 'cuenta' },
];
/** Salir, a la derecha de la barra (coordinador y dueño no tienen pestaña "Más"). */
const BOTON_SALIR = (_jsx(Boton, { variante: "texto", icono: "salir", onClick: cerrarSesion, children: "Salir" }));
function Colegio({ resto, cuenta, sinRed }) {
    const [seccion = '', ...mas] = resto;
    const activa = seccion === '' ? '/colegio' : `/colegio/${seccion === 'grupos' ? 'docentes' : seccion}`;
    let pagina;
    switch (seccion) {
        case '':
            pagina = _jsx(UsoYAvance, {});
            break;
        case 'docentes':
        case 'grupos':
            pagina = _jsx(DocentesYGrupos, { sinRed: sinRed });
            break;
        case 'planeaciones':
            pagina = _jsx(PlaneacionesColegio, { resto: mas });
            break;
        case 'materiales':
            pagina = _jsx(SeccionVacia, { titulo: "Materiales", hueco: "Aqu\u00ED ir\u00E1n los materiales de la cartilla", texto: "Solo para leer e imprimir." });
            break;
        case 'cierre':
            pagina = _jsx(SeccionVacia, { titulo: "Cierre del a\u00F1o", hueco: "Aqu\u00ED ir\u00E1 el cierre del a\u00F1o escolar", texto: "Explicar\u00E1 qu\u00E9 se borra al cerrar el a\u00F1o y pedir\u00E1 escribir el a\u00F1o para confirmar." });
            break;
        case 'cuenta':
            pagina = (_jsxs(_Fragment, { children: [_jsx(MiCuenta, { cuenta: cuenta }), cuenta.perfil.colegio_id && _jsx(IdentidadColegio, { colegioId: cuenta.perfil.colegio_id, sinRed: sinRed })] }));
            break;
        default:
            pagina = _jsx(AlInicio, { ruta: "/colegio" });
    }
    return (_jsx(Cascaron, { inicio: "/colegio", fin: BOTON_SALIR, aviso: sinRed && _jsx(AvisoSinRed, { texto: SIN_RED_LECTURA }), secciones: COLEGIO, activa: activa, nombre: "Secciones del colegio", children: pagina }));
}
// ---------------------------------------------------------------- Dueño (/plataforma)
const PLATAFORMA = [
    { ruta: '/plataforma', etiqueta: 'Colegios', icono: 'colegio' },
    { ruta: '/plataforma/tablero', etiqueta: 'Tablero', icono: 'uso' },
    { ruta: '/plataforma/cartillas', etiqueta: 'Cartillas', icono: 'cartillas' },
    { ruta: '/plataforma/documentos', etiqueta: 'Documentos', icono: 'documento' },
    { ruta: '/plataforma/cuentas', etiqueta: 'Cuentas', icono: 'cuenta' },
    { ruta: '/plataforma/piloto', etiqueta: 'Piloto', icono: 'descargar' },
];
const PAGINAS_PLATAFORMA = {
    documentos: { titulo: 'Documentos de plataforma', hueco: 'Aquí irán los documentos de la plataforma', texto: 'Autorización base, instrucciones de la tarjeta y ayuda.' },
    piloto: { titulo: 'Datos del piloto', hueco: 'Aún no hay datos para exportar', texto: 'El resumen se descargará sin apodos.' },
};
function Plataforma({ resto, sinRed }) {
    const [seccion = '', id] = resto;
    const datos = PAGINAS_PLATAFORMA[seccion];
    const activa = seccion === '' || seccion === 'colegios' ? '/plataforma' : `/plataforma/${seccion}`;
    const propia = datos ? null : _jsx(PaginaDueno, { seccion: seccion, id: id, sinRed: sinRed });
    const valida = seccion === '' || seccion === 'tablero' || seccion === 'cuentas' || seccion === 'cartillas' || (seccion === 'colegios' && id);
    return (_jsx(Cascaron, { inicio: "/plataforma", fin: BOTON_SALIR, aviso: sinRed && _jsx(AvisoSinRed, { texto: SIN_RED_LECTURA }), secciones: PLATAFORMA, activa: activa, nombre: "Secciones de la plataforma", children: datos ? _jsx(SeccionVacia, { ...datos }) : valida ? propia : _jsx(AlInicio, { ruta: "/plataforma" }) }));
}
