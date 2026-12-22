// Paquete de adultos: entrada, docente, coordinador y dueño (esqueleto §1.5, §2 y §3).
// Tanda 2: entrada con cuenta (correo y contraseña, recuperar, invitación) y redirección por rol.
// Las secciones siguen con sus huecos hasta las tandas 4 a 7.
import { EncabezadoColegio, IdentidadColegio } from './Identidad';
import { dibujo, NOMBRE } from '../marca';
import { lazy, StrictMode, Suspense, useEffect, useState, useSyncExternalStore, type FormEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { navegar, useRuta } from '../navegacion';
import { Boton, Cascaron, Encabezado, Enlace, Fila, Hueco, MATERIAS_INFO, Panel, TableroWidgets, Widget, type Seccion } from './base';
import { aceptarEnlace, cambiarClave, correoDeSesion, correoRecordado, cuentasEnJuego, descartarEnlace, entrar, ErrorCuenta, guardarCorreoRecordado, iniciar, INICIO, limpiarCodigoRegistro, recuperar, salir, tomarEnlace, useCuenta, type Estado, type Falla, type Rol } from './cuenta';
import { Icono } from './Icono';
import { DocentesYGrupos, UsoYAvance } from './Colegio';
import { InicioColegio } from './InicioColegio';
import { Campo, Cargado, correoValido, useCarga, useTitulo } from './comun';
import { PaginaDueno } from './Plataforma';
import { FormRegistro, useFaseRegistro } from './RegistroEnlace';
import { MisGrupos, PaginaGrupo } from './PanelDocente';
import { PanelHoy } from './PanelHoy';
import { AyudaDocente } from './AyudaDocente';
import { AyudaColegio } from './AyudaColegio';
import { PaginaMiDiaDocente } from './PanelMiDia';
import { InformePeriodo } from './tablero/Informe';
import { ConCortina } from './docenteComun';
import { MiMes } from './calendario/MiMes';
import { BotonGomaBarra, GomaGuia } from './goma/Goma';
import { fuenteJuegos, Sala } from '../sala/Sala';
import { PlaneacionesColegio } from './PanelEntregas';
import { sincronizarCreaciones } from './nubeCreaciones';
import { fuentePlanes } from '../armador/armar';
import { ArmarJuego } from '../sala/ArmarJuego';
import { MaterialPagina, Planear, PlanTema, TemaMateriales, TemaPensum } from './Materiales';
import { Armador, PlaneacionArmada } from '../armador/Armador';
import { RUTA_FICHAS } from '../armador/fichas/ruta';
import { Biblioteca } from './Biblioteca';

const ArmadorFichas = lazy(() => import('../armador/fichas/ArmadorFichas').then((m) => ({ default: m.ArmadorFichas })));
import { useCartillaMateriales } from '../materiales/datos';
import { cargarGrupos, cargarNinos, olvidarLecturas } from './docente';
import { iniciarCola, prepararSalida, useAvisoSalida, useCola } from './estrellas';
import { iniciarColaRegistro, useColaRegistro } from './registro';
import { iniciarColaPlanes } from './planGrupo';
import { iniciarColaApoyo, useEstadoApoyo } from './apoyoEscolar';
import { iniciarColaEscala, useColaEscala } from './escala';
import { iniciarColaDimensiones, useColaDimensiones } from './tablero/dimensiones';
import { iniciarColaGrados, useEstadoGrados } from './gradosGrupo';
import { minutosDesdeProyeccion } from '../proyectando';

/** Resultado de leer la sesión que traen los enlaces de los correos (se lee antes de pintar). */
let enlace: ReturnType<typeof tomarEnlace> = 'nada';

export function montar(raiz: HTMLElement) {
  if (minutosDesdeProyeccion() !== null) document.documentElement.classList.add('proyectando');
  if (/^\/adultos\/(clave-nueva|invitacion)\/?$/.test(location.pathname)) {
    // El `type` del enlace decide la pantalla: invite → invitación, recovery → contraseña nueva.
    const tipo = new URLSearchParams(location.hash.slice(1)).get('type');
    const destino = tipo === 'recovery' ? '/adultos/clave-nueva' : tipo === 'invite' ? '/adultos/invitacion' : null;
    if (destino && !location.pathname.startsWith(destino)) history.replaceState(null, '', destino + location.hash);
    enlace = tomarEnlace();
  }
  // El correo de confirmación del registro por enlace vuelve a /adultos con type=signup (main.tsx no lo manda a /adultos/invitacion).
  // Si venció, llega como error y cae en la pantalla de enlace vencido de /adultos/invitacion.
  else if (/^\/adultos\/?$/.test(location.pathname)) {
    const datos = new URLSearchParams(location.hash.slice(1));
    if (datos.get('type') === 'signup' && datos.get('access_token')) enlace = tomarEnlace();
  }
  void iniciar();
  createRoot(raiz).render(
    <StrictMode>
      <Adultos />
    </StrictMode>,
  );
}

/** ¿Hay red ahora? Se vuelve a pintar al perderla o recuperarla. */
function useEnLinea(): boolean {
  return useSyncExternalStore(
    (cambio) => {
      window.addEventListener('online', cambio);
      window.addEventListener('offline', cambio);
      return () => {
        window.removeEventListener('online', cambio);
        window.removeEventListener('offline', cambio);
      };
    },
    () => navigator.onLine,
  );
}

const NOMBRE_ROL: Record<Rol, string> = { dueno: 'Dueño de la plataforma', coordinador: 'Coordinación', docente: 'Docente' };

function Adultos() {
  const ruta = useRuta().replace(/\/+$/, '') || '/';
  const cuenta = useCuenta();
  const enLinea = useEnLinea();
  const [, modo, ...resto] = ruta.split('/');
  if (modo === 'adultos') {
    switch (resto[0]) {
      case undefined:
        if (enlace === 'confirmar') return <ConfirmarEntrada alCambiar={() => navegar('/adultos', true)} />;
        return <Entrada cuenta={cuenta} puerta="colegio" />;
      // Registro de docentes por enlace del colegio (pública; el rol y el colegio los pone el servidor).
      case 'registro':
        return <Registro cuenta={cuenta} />;
      // Puerta propia del dueño de la plataforma: no se anuncia en la portada.
      case 'administrador':
        return <Entrada cuenta={cuenta} puerta="administrador" />;
      case 'recuperar':
        return <Recuperar />;
      case 'clave-nueva':
        return <ClaveNueva cuenta={cuenta} />;
      case 'invitacion':
        return <Invitacion cuenta={cuenta} />;
      default:
        return <AlInicio ruta="/adultos" />;
    }
  }
  // Docente, colegio y plataforma piden cuenta; cada rol vive solo en su sección.
  if (cuenta.tipo === 'cargando') return <Cargando />;
  if (cuenta.tipo !== 'dentro') return <AlInicio ruta={modo === 'plataforma' ? ENTRADA_DUENO : '/adultos'} />;
  const propio = INICIO[cuenta.perfil.rol];
  if (`/${modo}` !== propio) return <AlInicio ruta={propio} />;
  const sinRed = cuenta.sinRed || !enLinea;
  if (modo === 'docente') return <Docente resto={resto} cuenta={cuenta} sinRed={sinRed} />;
  if (modo === 'colegio') return <Colegio resto={resto} cuenta={cuenta} sinRed={sinRed} />;
  return <Plataforma resto={resto} cuenta={cuenta} sinRed={sinRed} />;
}

type Dentro = Extract<Estado, { tipo: 'dentro' }>;

/** Ruta desconocida dentro de un modo: a su inicio, sin dejarla en el historial. */
function AlInicio({ ruta }: { ruta: string }) {
  useEffect(() => navegar(ruta, true), [ruta]);
  return null;
}

function Cargando() {
  return <main className="cargando" aria-busy="true" aria-label="Cargando" />;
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
function AvisoSinRed({ texto }: { texto: string }) {
  return (
    <p className="aviso-red" role="status">
      <Icono nombre="sinRed" />
      <span>{texto}</span>
    </p>
  );
}

// ---------------------------------------------------------------- Entrada (/adultos)

/** Caja centrada de las pantallas de entrada, con la marca y el título. */
function CajaEntrada({ titulo, texto, alEnviar, children }: { titulo: string; texto?: ReactNode; alEnviar?: (e: FormEvent) => void; children: ReactNode }) {
  useTitulo(titulo);
  const cabeza = (
    <div className="encabezado">
      <img className="entrada__dibujo" src={dibujo('goma-saludar')} alt="" width="88" height="113" />
      <p className="entrada__marca">{NOMBRE}</p>
      <h1>{titulo}</h1>
      {texto && <p className="sec">{texto}</p>}
    </div>
  );
  return (
    <main className="entrada">
      {alEnviar ? (
        <form className="entrada__caja" onSubmit={alEnviar} noValidate>
          {cabeza}
          {children}
        </form>
      ) : (
        <div className="entrada__caja">
          {cabeza}
          {children}
        </div>
      )}
      <div className="entrada__amigos" aria-hidden="true">
        <img src={dibujo('cuadrito-saludar')} alt="" width="52" height="52" />
        <img src={dibujo('renglon-saludar')} alt="" width="52" height="46" />
        <img src={dibujo('postal-saludar')} alt="" width="52" height="57" />
      </div>
    </main>
  );
}

const SIN_RED_ENTRAR = 'No hay conexión, y para entrar la primera vez hace falta internet.';

/** Texto para el adulto según lo que falló. */
function textoFalla(e: unknown, contexto: 'entrar' | 'clave' | 'correo'): string {
  const falla: Falla = e instanceof ErrorCuenta ? e.falla : 'otro';
  switch (falla) {
    case 'red':
      return contexto === 'entrar' ? SIN_RED_ENTRAR : 'No hay conexión, así que intente de nuevo cuando vuelva la señal.';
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
function Entrada({ cuenta, puerta }: { cuenta: Estado; puerta: 'colegio' | 'administrador' }) {
  const [ver, setVer] = useState(false);
  // La puerta que tocó en el inicio; la cuenta es la misma y cada rol llega a su panel.
  const para = new URLSearchParams(location.search).get('para');
  const recordadoInicial = puerta === 'colegio' ? correoRecordado() : '';
  const [correo, setCorreo] = useState(recordadoInicial);
  const [recordar, setRecordar] = useState(Boolean(recordadoInicial));
  const [clave, setClave] = useState('');
  const [errores, setErrores] = useState<{ correo?: string; clave?: string; general?: string }>({});
  const [enviando, setEnviando] = useState(false);
  const avisoSalida = useAvisoSalida();
  const ajena = cuenta.tipo === 'dentro' && (cuenta.perfil.rol === 'dueno') !== (puerta === 'administrador');
  useEffect(() => {
    if (!ajena) return;
    void salir();
    setErrores({ general: puerta === 'administrador' ? 'Esta entrada es solo para la administración de la plataforma.' : 'Esta cuenta no entra por aquí.' });
  }, [ajena, puerta]);

  if (ajena) return <Cargando />;
  if (cuenta.tipo === 'dentro') return <AlInicio ruta={INICIO[cuenta.perfil.rol]} />;
  if (cuenta.tipo === 'cargando') return <Cargando />;
  if (cuenta.tipo === 'sin-red') return <SinRedPerfil />;
  if (cuenta.tipo === 'sin-acceso') return <SinAcceso correo={cuenta.correo} />;

  const alEnviar = async (e: FormEvent) => {
    e.preventDefault();
    const nuevos = {
      correo: !correo.trim() ? 'Escriba su correo.' : !correoValido(correo) ? 'Revise el correo: debe ser como nombre@colegio.edu.co.' : undefined,
      clave: !clave ? 'Escriba su contraseña.' : undefined,
    };
    setErrores(nuevos);
    if (nuevos.correo || nuevos.clave) return;
    setEnviando(true);
    try {
      await entrar(correo, clave);
      if (puerta === 'colegio') {
        guardarCorreoRecordado(recordar ? correo.trim() : null);
      }
    } catch (falla) {
      const texto = textoFalla(falla, 'entrar');
      setErrores(falla instanceof ErrorCuenta && falla.falla === 'credenciales' ? { clave: texto } : { general: texto });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <CajaEntrada titulo={puerta === 'administrador' ? 'Administración' : para === 'coordinacion' ? 'Coordinación' : para === 'docente' ? 'Docente' : 'Entrar'} texto={puerta === 'administrador' ? 'Entrada del administrador de la plataforma.' : 'Entre con el correo que registró su colegio.'} alEnviar={alEnviar}>
      {avisoSalida && (
        <p className="nota" role="status">
          {avisoSalida}
        </p>
      )}
      <Campo id="correo" etiqueta="Correo" tipo="email" autoComplete="username" valor={correo} alCambiar={setCorreo} error={errores.correo} />
      <Campo id="clave" etiqueta="Contraseña" autoComplete="current-password" valor={clave} alCambiar={setClave} error={errores.clave} ver={{ activo: ver, alternar: () => setVer(!ver) }} />
      {puerta === 'colegio' && (
        <label className="recordar-correo">
          <span className="casilla">
            <input
              type="checkbox"
              id="recordar-correo"
              checked={recordar}
              onChange={(e) => {
                setRecordar(e.target.checked);
                if (!e.target.checked) guardarCorreoRecordado(null);
              }}
            />
            <span className="casilla__caja" aria-hidden="true">
              <Icono nombre="marca" />
            </span>
          </span>
          <span className="recordar-correo__texto">
            <strong>Recordar mi correo en este aparato</strong>
            <span className="meta">Solo guarda su correo para entrar con menos pasos, nunca la contraseña.</span>
          </span>
        </label>
      )}
      <Boton variante="primario" ancho tipo="submit" disabled={enviando}>
        {enviando ? 'Entrando…' : 'Entrar'}
      </Boton>
      <p className="mensaje mensaje--error" role="alert">
        {errores.general}
      </p>
      <div className="entrada__pie">
        <Boton variante="texto" ruta="/adultos/recuperar">
          Olvidé mi contraseña
        </Boton>
        <Boton variante="texto" ruta="/">
          Volver al inicio
        </Boton>
        <a className="entrada__privacidad" href="/privacidad/">Política de privacidad</a>
      </div>
    </CajaEntrada>
  );
}

/** Hay sesión pero no hubo red para saber el perfil (por ejemplo al abrir el enlace de una invitación sin señal). */
function SinRedPerfil() {
  return (
    <CajaEntrada titulo="Sin conexión" texto="No pudimos terminar de entrar porque no hay señal, pero su enlace sigue guardado en este aparato, así que no hace falta abrirlo de nuevo.">
      <Boton variante="primario" ancho onClick={() => void iniciar()}>
        Reintentar
      </Boton>
      <div className="entrada__pie">
        <Boton variante="texto" icono="salir" onClick={cerrarSesion}>
          Salir
        </Boton>
      </div>
    </CajaEntrada>
  );
}

/** Un enlace de correo llegó a un aparato que ya tiene a otra persona dentro: se pregunta antes de cambiar. */
function ConfirmarEntrada({ alCambiar }: { alCambiar: () => void }) {
  const [cuentas, setCuentas] = useState<{ enlace?: string; abierta?: string }>();
  useEffect(() => {
    void cuentasEnJuego().then(setCuentas);
  }, []);
  return (
    <CajaEntrada titulo="Cambiar de cuenta" texto={`Va a entrar como ${cuentas?.enlace ?? 'la persona que recibió el correo'}.${cuentas?.abierta ? ` Ahora está abierta la cuenta de ${cuentas.abierta}; se cerrará en este aparato.` : ' Se cerrará la cuenta que está abierta en este aparato.'}`}>
      <Boton
        variante="primario"
        ancho
        onClick={() => {
          enlace = 'ok';
          void aceptarEnlace();
          alCambiar();
        }}
      >
        Continuar
      </Boton>
      <Boton
        ancho
        onClick={() => {
          enlace = 'nada';
          descartarEnlace();
          navegar('/adultos', true);
        }}
      >
        Cancelar
      </Boton>
    </CajaEntrada>
  );
}

/** Cuenta que existe en Auth pero no tiene rol: invitación sin aceptar o acceso desactivado. */
function SinAcceso({ correo }: { correo?: string }) {
  return (
    <CajaEntrada titulo="Su cuenta no tiene acceso" texto={`${correo ? `La cuenta ${correo}` : 'Esta cuenta'} no tiene un colegio asignado o su acceso fue desactivado.`}>
      <p className="sec">Si recibió una invitación, ábrala desde el enlace del correo; si se registró con un enlace, es posible que venciera o se llenara antes de confirmar, así que pida uno nuevo; y si su acceso se desactivó, hable con la coordinación de su colegio.</p>
      <Boton variante="primario" ancho icono="salir" onClick={cerrarSesion}>
        Salir
      </Boton>
    </CajaEntrada>
  );
}

function Recuperar() {
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState<string>();
  const [general, setGeneral] = useState<string>();
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const alEnviar = async (e: FormEvent) => {
    e.preventDefault();
    const malo = !correo.trim() ? 'Escriba su correo.' : !correoValido(correo) ? 'Revise el correo: debe ser como nombre@colegio.edu.co.' : undefined;
    setError(malo);
    setGeneral(undefined);
    if (malo) return;
    setEnviando(true);
    try {
      await recuperar(correo);
      setEnviado(true);
    } catch (falla) {
      setGeneral(textoFalla(falla, 'correo'));
    } finally {
      setEnviando(false);
    }
  };

  if (enviado)
    return (
      <CajaEntrada titulo="Revise su correo" texto={`Si ${correo.trim()} tiene cuenta, le llegó un enlace para crear una contraseña nueva, y conviene revisar también el correo no deseado.`}>
        <Boton variante="primario" ancho ruta="/adultos">
          Volver a entrar
        </Boton>
      </CajaEntrada>
    );
  return (
    <CajaEntrada titulo="Recuperar la contraseña" texto="Escriba el correo con el que entra y le enviaremos un enlace para crear una contraseña nueva." alEnviar={alEnviar}>
      <Campo id="correo" etiqueta="Correo" tipo="email" autoComplete="username" valor={correo} alCambiar={setCorreo} error={error} />
      <Boton variante="primario" ancho tipo="submit" disabled={enviando}>
        {enviando ? 'Enviando…' : 'Enviar el enlace'}
      </Boton>
      <p className="mensaje mensaje--error" role="alert">
        {general}
      </p>
      <div className="entrada__pie">
        <Boton variante="texto" icono="volver" ruta="/adultos">
          Volver a entrar
        </Boton>
      </div>
    </CajaEntrada>
  );
}

/** Formulario de contraseña nueva, común a recuperar e invitación. */
function FormClave({ titulo, texto, boton, alGuardar }: { titulo: string; texto: ReactNode; boton: string; alGuardar: () => void }) {
  const [clave, setClave] = useState('');
  const [ver, setVer] = useState(false);
  const [error, setError] = useState<string>();
  const [general, setGeneral] = useState<string>();
  const [enviando, setEnviando] = useState(false);

  const alEnviar = async (e: FormEvent) => {
    e.preventDefault();
    const malo = clave.length < 8 ? 'Use una contraseña de al menos 8 caracteres.' : undefined;
    setError(malo);
    setGeneral(undefined);
    if (malo) return;
    setEnviando(true);
    try {
      await cambiarClave(clave);
      alGuardar();
    } catch (falla) {
      const f = falla instanceof ErrorCuenta ? falla.falla : 'otro';
      if (f === 'clave-corta' || f === 'misma-clave') setError(textoFalla(falla, 'clave'));
      else setGeneral(textoFalla(falla, 'clave'));
      setEnviando(false);
    }
  };

  return (
    <CajaEntrada titulo={titulo} texto={texto} alEnviar={alEnviar}>
      <Campo id="clave-nueva" etiqueta="Contraseña nueva" autoComplete="new-password" valor={clave} alCambiar={setClave} error={error} ver={{ activo: ver, alternar: () => setVer(!ver) }} />
      <p className="meta">Debe tener al menos 8 caracteres, y es mejor usarla solo en esta plataforma.</p>
      <Boton variante="primario" ancho tipo="submit" disabled={enviando}>
        {enviando ? 'Guardando…' : boton}
      </Boton>
      <p className="mensaje mensaje--error" role="alert">
        {general}
      </p>
    </CajaEntrada>
  );
}

/** El correo de la sesión que abrió el enlace, para mostrarlo. */
function useCorreo(cuenta: Estado): string | undefined {
  const inicial = cuenta.tipo === 'dentro' || cuenta.tipo === 'sin-acceso' ? cuenta.correo : undefined;
  const [correo, setCorreo] = useState(inicial);
  useEffect(() => {
    if (!correo && (cuenta.tipo === 'dentro' || cuenta.tipo === 'sin-acceso')) void correoDeSesion().then(setCorreo, () => undefined);
  }, [correo, cuenta.tipo]);
  return correo ?? inicial;
}

function EnlaceVencido({ titulo, texto, accion }: { titulo: string; texto: string; accion: { ruta: string; etiqueta: string } }) {
  return (
    <CajaEntrada titulo={titulo} texto={texto}>
      <Boton variante="primario" ancho ruta={accion.ruta}>
        {accion.etiqueta}
      </Boton>
      <div className="entrada__pie">
        <Boton variante="texto" icono="volver" ruta="/adultos">
          Volver a entrar
        </Boton>
      </div>
    </CajaEntrada>
  );
}

/** /adultos/clave-nueva: llega desde el correo de "Olvidé mi contraseña". */
function ClaveNueva({ cuenta }: { cuenta: Estado }) {
  const correo = useCorreo(cuenta);
  if (enlace === 'confirmar') return <ConfirmarEntrada alCambiar={() => navegar('/adultos/clave-nueva', true)} />;
  if (cuenta.tipo === 'cargando') return <Cargando />;
  if (cuenta.tipo === 'sin-red') return <SinRedPerfil />;
  if (enlace === 'enlace' || cuenta.tipo === 'fuera')
    return <EnlaceVencido titulo="El enlace ya no sirve" texto="El enlace venció o ya se usó, así que pida uno nuevo, que llega en un par de minutos." accion={{ ruta: '/adultos/recuperar', etiqueta: 'Pedir un enlace nuevo' }} />;
  return <FormClave titulo="Contraseña nueva" texto={correo ? `Para la cuenta ${correo}.` : 'Escriba la contraseña con la que va a entrar.'} boton="Guardar y entrar" alGuardar={() => navegar(cuenta.tipo === 'dentro' ? INICIO[cuenta.perfil.rol] : '/adultos', true)} />;
}

/** /adultos/invitacion: llega desde el correo de invitación; crea la contraseña y entra. */
function Invitacion({ cuenta }: { cuenta: Estado }) {
  const correo = useCorreo(cuenta);
  if (enlace === 'confirmar') return <ConfirmarEntrada alCambiar={() => navegar('/adultos/invitacion', true)} />;
  if (cuenta.tipo === 'cargando') return <Cargando />;
  if (cuenta.tipo === 'sin-red') return <SinRedPerfil />;
  // Con sesión abierta y sin enlace (se recargó o se llegó a mano): a su inicio.
  if (cuenta.tipo === 'dentro' && enlace === 'nada') return <AlInicio ruta={INICIO[cuenta.perfil.rol]} />;
  if (enlace === 'enlace')
    return <EnlaceVencido titulo="La invitación ya no sirve" texto="El enlace venció o ya se usó, así que pida a quien lo invitó que se la envíe de nuevo (o, si se registró con el enlace de su colegio, vuelva a registrarse), aunque si ya creó su contraseña, puede entrar con ella." accion={{ ruta: '/adultos', etiqueta: 'Entrar con mi contraseña' }} />;
  if (cuenta.tipo === 'fuera')
    return <EnlaceVencido titulo="Aceptar la invitación" texto="Abra el enlace de la invitación que le llegó al correo, aunque si ya creó su contraseña, puede entrar con ella." accion={{ ruta: '/adultos', etiqueta: 'Entrar con mi contraseña' }} />;
  if (cuenta.tipo === 'sin-acceso')
    return (
      <CajaEntrada titulo="No encontramos su invitación" texto={`${correo ? `El correo ${correo}` : 'Este correo'} no tiene una invitación vigente, porque las invitaciones duran 14 días.`}>
        <p className="sec">Pida a quien lo invitó que se la envíe de nuevo, con este mismo correo.</p>
        <Boton variante="primario" ancho icono="salir" onClick={cerrarSesion}>
          Salir
        </Boton>
      </CajaEntrada>
    );
  return (
    <FormClave
      titulo={`Le damos la bienvenida, ${cuenta.perfil.nombre}`}
      texto={`Entra como ${NOMBRE_ROL[cuenta.perfil.rol].toLowerCase()}${correo ? ` con ${correo}` : ''}, así que cree su contraseña para las próximas veces.`}
      boton="Guardar y entrar"
      alGuardar={() => navegar(INICIO[cuenta.perfil.rol], true)}
    />
  );
}

/** /adultos/registro: el docente crea su cuenta con el enlace que le compartió su colegio. */
function Registro({ cuenta }: { cuenta: Estado }) {
  const { codigo, setCodigo, fase, setFase, consultar } = useFaseRegistro();
  const [errorCodigo, setErrorCodigo] = useState<string>();
  const alCodigo = (e: FormEvent) => {
    e.preventDefault();
    if (!limpiarCodigoRegistro(codigo)) return setErrorCodigo('Escriba el código completo: 12 letras y números.');
    setErrorCodigo(undefined);
    void consultar(codigo);
  };
  if (cuenta.tipo === 'dentro') return <AlInicio ruta={INICIO[cuenta.perfil.rol]} />;
  if (cuenta.tipo === 'cargando') return <Cargando />;
  const pie = (
    <div className="entrada__pie">
      <Boton variante="texto" ruta="/adultos">
        Ya tengo cuenta, quiero entrar
      </Boton>
      <a className="entrada__privacidad" href="/privacidad/">Política de privacidad</a>
    </div>
  );
  switch (fase.tipo) {
    case 'consultando':
      return (
        <CajaEntrada titulo="Crear mi cuenta" texto="Estamos revisando el enlace…">
<div className="registro-enlace">
          <p className="sec" role="status" aria-busy="true">Un momento.</p>
        </div>
</CajaEntrada>
      );
    case 'pidiendo-codigo':
      return (
        <CajaEntrada titulo="Crear mi cuenta" texto="Escriba el código del enlace que le compartió su colegio." alEnviar={alCodigo}>
<div className="registro-enlace">
          <Campo id="codigo" etiqueta="Código del enlace" autoComplete="off" valor={codigo} alCambiar={setCodigo} error={errorCodigo} maximo={20} />
          <Boton variante="primario" ancho tipo="submit">
            Continuar
          </Boton>
          {pie}
        </div>
</CajaEntrada>
      );
    case 'listo':
      return (
        <CajaEntrada titulo="Crear mi cuenta" texto={<>Para docentes de <strong>{fase.colegio}</strong>. Le enviaremos un correo para confirmar que es suyo.</>}>
          <div className="registro-enlace">
          <FormRegistro codigo={codigo} colegio={fase.colegio} alEnviar={(correo) => setFase({ tipo: 'enviado', correo })} />
          {pie}
        </div>
</CajaEntrada>
      );
    case 'enviado':
      return (
        <CajaEntrada titulo="Revise su correo" texto={`Si ${fase.correo} puede registrarse, le llegará un mensaje para confirmar su cuenta; toque el enlace y entrará a la plataforma.`}>
<div className="registro-enlace">
          <p className="sec">Puede tardar unos minutos, y si no llega, revise el correo no deseado.</p>
          <Boton variante="primario" ancho ruta="/adultos">
            Ir a la entrada
          </Boton>
        </div>
</CajaEntrada>
      );
    case 'sin-migracion':
      return (
        <CajaEntrada titulo="Registro no disponible" texto="El registro por enlace todavía no está activo en esta plataforma, así que pida a la coordinación de su colegio una invitación por correo.">
<div className="registro-enlace">
          {pie}
        </div>
</CajaEntrada>
      );
    case 'sin-red':
      return (
        <CajaEntrada titulo="Sin conexión" texto="Para crear la cuenta hace falta internet, así que intente de nuevo cuando vuelva la señal.">
<div className="registro-enlace">
          <Boton variante="primario" ancho onClick={() => void consultar(codigo)}>
            Reintentar
          </Boton>
          {pie}
        </div>
</CajaEntrada>
      );
    default:
      return (
        <CajaEntrada titulo="Este enlace ya no sirve" texto="El enlace venció, se llenó o fue desactivado, así que pida uno nuevo a la coordinación de su colegio.">
<div className="registro-enlace">
          <Boton variante="primario" ancho onClick={() => { setCodigo(''); setFase({ tipo: 'pidiendo-codigo' }); }}>
            Escribir otro código
          </Boton>
          {pie}
        </div>
</CajaEntrada>
      );
  }
}

function inicialesNombre(nombre: string): string {
  const partes = nombre.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return 'D';
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
}

/** Cuenta del adulto: Perfil, Entrar más rápido y Sesión en tablero de widgets. */
function MiCuenta({ cuenta, volver }: { cuenta: Dentro; volver?: { ruta: string; etiqueta: string } }) {
  useTitulo('Cuenta');
  const [recordar, setRecordar] = useState(() => Boolean(correoRecordado()));
  const alternarRecordar = (activo: boolean) => {
    setRecordar(activo);
    guardarCorreoRecordado(activo ? (cuenta.correo ?? '') : null);
  };
  const mostrarRapido = cuenta.perfil.rol !== 'dueno';
  const cols = mostrarRapido ? 2 : 3;
  return (
    <>
      <Encabezado titulo="Cuenta" volver={volver} ilustracion="cuenta" />
      <TableroWidgets label="Opciones de cuenta">
        <Widget cols={cols} titulo="Perfil">
          <div className="cuenta-perfil">
            <span className="cuenta-avatar" aria-hidden="true">
              {inicialesNombre(cuenta.perfil.nombre)}
            </span>
            <div className="cuenta-perfil__datos">
              <strong className="cuenta-perfil__nombre">{cuenta.perfil.nombre}</strong>
              <span className="cuenta-perfil__rol">{NOMBRE_ROL[cuenta.perfil.rol]}</span>
              {cuenta.correo && <span className="meta cuenta-perfil__correo">{cuenta.correo}</span>}
            </div>
          </div>
        </Widget>

        {mostrarRapido && (
          <Widget cols={cols} icono="guardado" titulo="Entrar más rápido" linea="Recordar correo en este aparato">
            <label className="cuenta-switch" htmlFor="cuenta-recordar-correo">
              <input
                type="checkbox"
                role="switch"
                id="cuenta-recordar-correo"
                checked={recordar}
                onChange={(e) => alternarRecordar(e.target.checked)}
              />
              <span className="cuenta-switch__pista" aria-hidden="true">
                <span className="cuenta-switch__punto" />
              </span>
              <span className="cuenta-switch__estado">{recordar ? 'Activado' : 'Desactivado'}</span>
            </label>
          </Widget>
        )}

        <Widget
          cols={cols}
          icono="salir"
          titulo="Sesión"
          dato="Activa"
          linea="Abierta en este navegador"
          pie={
            <Boton variante="secundario" icono="salir" onClick={cerrarSesion} ancho>
              Salir
            </Boton>
          }
        />
      </TableroWidgets>
    </>
  );
}

// ---------------------------------------------------------------- Docente (/docente)

const DOCENTE: Seccion[] = [
  { ruta: '/docente', etiqueta: 'Hoy', icono: 'inicio', zona: 'hoy' },
  { ruta: '/docente/grupos', etiqueta: 'Grupo', icono: 'grupos', zona: 'grupo' },
  { ruta: '/docente/planear', etiqueta: 'Planear', icono: 'materiales', zona: 'cartillas', activaEn: ['/docente/temas'] },
  { ruta: RUTA_FICHAS, etiqueta: 'Armar ficha', icono: 'imprimir', solo: 'computador' },
  { ruta: '/docente/mi-dia', etiqueta: 'Mi día y buzón', icono: 'buzon', solo: 'computador' },
  { ruta: '/docente/calendario', etiqueta: 'Mi mes', icono: 'calendario', solo: 'computador' },
  { ruta: '/docente/juegos', etiqueta: 'Juegos', icono: 'juegos', solo: 'computador' },
  { ruta: '/docente/biblioteca', etiqueta: 'Biblioteca', icono: 'documento', solo: 'computador' },
  { ruta: '/docente/informe', etiqueta: 'Informe', icono: 'uso', solo: 'computador' },
  { ruta: '/proyectar', etiqueta: 'Proyectar', icono: 'proyectar', solo: 'computador' },
  { ruta: '/docente/ayuda', etiqueta: 'Ayuda', icono: 'ayuda', solo: 'computador' },
  { ruta: '/docente/cuenta', etiqueta: 'Cuenta', icono: 'cuenta', solo: 'computador' },
  {
    ruta: '/docente/mas',
    etiqueta: 'Más',
    icono: 'mas',
    zona: 'mas',
    solo: 'celular',
    activaEn: ['/docente/fichas', '/docente/mi-dia', '/docente/calendario', '/docente/juegos', '/docente/biblioteca', '/docente/informe', '/docente/ayuda', '/docente/cuenta'],
  },
];

const SIN_RED_DOCENTE = 'No hay conexión, pero lo que marque se guarda en este celular y sube solo cuando vuelva la señal.';
const SIN_RED_LECTURA = 'No hay conexión, así que ve lo último que se cargó, y para cambiar algo hace falta internet.';

function zonaDocente(seccion: string): 'hoy' | 'grupo' | 'cartillas' | 'mas' {
  if (seccion === '') return 'hoy';
  if (seccion === 'grupos') return 'grupo';
  if (seccion === 'planear' || seccion === 'temas') return 'cartillas';
  return 'mas';
}

function Docente({ resto, cuenta, sinRed }: { resto: string[]; cuenta: Dentro; sinRed: boolean }) {
  const [seccion = '', ...mas] = resto;
  const activa = seccion === '' ? '/docente' : seccion === 'temas' ? '/docente/planear' : `/docente/${seccion}`;
  const zona = zonaDocente(seccion);
  const [gomaAbierta, setGomaAbierta] = useState(false);
  const cola = useCola();
  const colaReg = useColaRegistro();
  const estadoApoyo = useEstadoApoyo();
  const colaEscala = useColaEscala();
  const colaDim = useColaDimensiones();
  const estadoGrados = useEstadoGrados();
  const cartilla = useCartillaMateriales();
  useEffect(iniciarCola, []);
  useEffect(iniciarColaRegistro, []);
  useEffect(iniciarColaPlanes, []);
  useEffect(iniciarColaApoyo, []);
  useEffect(iniciarColaEscala, []);
  useEffect(iniciarColaDimensiones, []);
  useEffect(iniciarColaGrados, []);
  useEffect(() => {
    if (seccion === 'ayuda') setGomaAbierta(false);
  }, [seccion]);
  // Las planeaciones y juegos que armó en otro aparato bajan; lo de aquí sube (migración 014).
  useEffect(() => {
    void sincronizarCreaciones(fuentePlanes).then(() => sincronizarCreaciones(fuenteJuegos));
  }, []);
  const totalPorSubir =
    cola.porSubir +
    colaReg.totalPorSubir +
    estadoApoyo.totalPorSubir +
    colaEscala.porSubir +
    colaDim.porSubir +
    estadoGrados.porSubir;
  const estado = totalPorSubir > 0 ? (
    <>
      <Icono nombre="subir" />
      <span>
        {totalPorSubir}
        <span className="barra__estado-texto"> por subir</span>
      </span>
    </>
  ) : (
    <>
      <Icono nombre="guardado" />
      <span className="barra__estado-texto">Todo guardado</span>
    </>
  );
  return (
    <Cascaron
      inicio="/docente"
      zona={zona}
      antesEstado={
        seccion !== 'ayuda' ? (
          <BotonGomaBarra abierta={gomaAbierta} alAlternar={() => setGomaAbierta((v) => !v)} />
        ) : undefined
      }
      estado={estado}
      aviso={sinRed && <AvisoSinRed texto={SIN_RED_DOCENTE} />}
      secciones={DOCENTE}
      activa={activa}
      nombre="Secciones del docente"
    >
      {/* Al cambiar de cartilla, Planear y Biblioteca se vuelven a cargar con la nueva. */}
      <PaginaDocente key={cartilla} seccion={seccion} mas={mas} cuenta={cuenta} sinRed={sinRed} />
      {seccion !== 'ayuda' && <GomaGuia abierta={gomaAbierta} alCambiarAbierta={setGomaAbierta} />}
    </Cascaron>
  );
}

function PaginaDocente({ seccion, mas, cuenta, sinRed }: { seccion: string; mas: string[]; cuenta: Dentro; sinRed: boolean }) {
  switch (seccion) {
    case '':
      return <PanelHoy colegioId={cuenta.perfil.colegio_id} sinRed={sinRed} />;
    case 'grupos':
      return mas[0] ? <PaginaGrupo resto={mas} sinRed={sinRed} colegioId={cuenta.perfil.colegio_id} docente={cuenta.perfil.nombre} /> : <MisGrupos sinRed={sinRed} />;
    case 'planear':
      if (mas[0] === 'tema') return <TemaPensum cartilla={mas[1] ?? ''} unidad={mas[2] ?? ''} />;
      if (mas[0] === 'armar') return mas[1] ? <PlaneacionArmada id={mas[1]} /> : <Armador />;
      return mas[0] ? <PlanTema tema={mas[0]} /> : <Planear />;
    case 'temas':
      return mas[1] ? <MaterialPagina tema={mas[0]} id={mas[1]} /> : mas[0] ? <TemaMateriales tema={mas[0]} /> : <AlInicio ruta="/docente/planear" />;
    case 'juegos':
      return mas[0] === 'armar' ? <ArmarJuego id={mas[1]} /> : <Sala />;
    case 'fichas':
      return (
        <Suspense fallback={<p className="sec" role="status">Cargando armador de fichas…</p>}>
          <ArmadorFichas />
        </Suspense>
      );
    case 'biblioteca':
      return <Biblioteca resto={mas} />;
    case 'calendario':
      return <MiMes mes={mas[0]} />;
    case 'mi-dia':
      return <PaginaMiDiaDocente sinRed={sinRed} />;
    case 'informe':
      return <PaginaInformeDocente docente={cuenta.perfil.nombre} />;
    case 'ayuda':
      return <AyudaDocente sinRed={sinRed} />;
    case 'cuenta':
      return <MiCuenta cuenta={cuenta} />;
    case 'mas':
      return <DocenteMas />;
    default:
      return <AlInicio ruta="/docente" />;
  }
}

/** Atajo al Informe de periodo desde Más o la barra lateral del docente. */
function PaginaInformeDocente({ docente }: { docente: string }) {
  useTitulo('Informe');
  const grupos = useCarga(cargarGrupos, 'grupos');
  const [elegido, setElegido] = useState<string | null>(null);
  const lista = grupos.datos ?? [];
  const grupo = lista.find((g) => g.id === elegido) ?? lista[0] ?? null;
  const ninos = useCarga(
    () => (grupo ? cargarNinos(grupo.id) : Promise.resolve([])),
    `informe-ninos-${grupo?.id ?? 'ninguno'}`,
  );
  const activos = (ninos.datos ?? []).filter((n) => !n.archivado_en);

  if (!grupos.datos) return <Cargado carga={grupos}>{() => null}</Cargado>;
  if (!grupo) {
    return (
      <div className="informe">
        <Encabezado titulo="Informe" ilustracion="informe" />
        <TableroWidgets label="Informe sin grupos">
          <Widget
            cols={6}
            ilustracion="informe"
            icono="uso"
            arteGrande
            titulo="Informe de periodo"
            linea="Crea un grupo para ver el avance e imprimir."
            pie={
              <Boton variante="primario" icono="crear" ruta="/docente/grupos">
                Crear grupo
              </Boton>
            }
          />
        </TableroWidgets>
        <div className="informe-kpis informe-apagado" aria-hidden="true">
          <Widget icono="grupos" titulo="Niños activos" dato={0} linea="En este periodo" />
          <Widget icono="juegos" titulo="Juegos jugados" dato={0} linea="Misiones completadas" />
          <Widget icono="estrella" titulo="Estrellas" dato={0} linea="Ganadas en el grupo" />
          <Widget icono="uso" titulo="Promedio" dato="0%" linea="Participación" />
        </div>
        <Widget icono="uso" titulo="Avance por materia" className="informe-apagado">
          <div className="informe-barras-mat" aria-hidden="true">
            {(['matematicas', 'espanol', 'ingles', 'artistica'] as const).map((clave) => (
              <div key={clave} className="informe-barra-fila" data-materia={clave}>
                <span className="informe-barra-fila__nombre">{MATERIAS_INFO[clave].nombre}</span>
                <span className="informe-barra-fila__pista">
                  <span className="informe-barra-fila__relleno" style={{ width: '0%' }} />
                </span>
                <span className="informe-barra-fila__valor">0%</span>
              </div>
            ))}
          </div>
        </Widget>
      </div>
    );
  }
  return (
    <ConCortina>
      {lista.length > 1 && (
        <div className="hoy-grupos-bar no-imprimir" role="group" aria-label="Elegir grupo para el informe">
          {lista.map((g) => (
            <button key={g.id} type="button" className="hoy-chip" aria-pressed={grupo.id === g.id} onClick={() => setElegido(g.id)}>
              {g.nombre}
            </button>
          ))}
        </div>
      )}
      <Cargado carga={ninos}>{() => <InformePeriodo grupo={grupo} ninos={activos} docente={docente} />}</Cargado>
      <p className="meta no-imprimir">
        ¿Busca el informe de un grupo archivado?{' '}
        <Enlace ruta="/docente/grupos" className="enlace">
          Vaya a Mis grupos
        </Enlace>
        .
      </p>
    </ConCortina>
  );
}

function DocenteMas() {
  useTitulo('Más');
  const accesos: { ruta: string; icono: Seccion['icono']; titulo: string }[] = [
    { ruta: RUTA_FICHAS, icono: 'imprimir', titulo: 'Armar ficha' },
    { ruta: '/docente/mi-dia', icono: 'buzon', titulo: 'Mi día' },
    { ruta: '/docente/calendario', icono: 'calendario', titulo: 'Mi mes' },
    { ruta: '/docente/juegos', icono: 'juegos', titulo: 'Juegos' },
    { ruta: '/docente/biblioteca', icono: 'documento', titulo: 'Biblioteca' },
    { ruta: '/docente/informe', icono: 'uso', titulo: 'Informe' },
    { ruta: '/proyectar', icono: 'proyectar', titulo: 'Proyectar' },
    { ruta: '/docente/ayuda', icono: 'ayuda', titulo: 'Ayuda' },
    { ruta: '/docente/cuenta', icono: 'cuenta', titulo: 'Cuenta' },
  ];
  return (
    <>
      <Encabezado titulo="Más" />
      <nav className="mas-rejilla" aria-label="Más secciones">
        {accesos.map((a) => (
          <Enlace key={a.ruta} ruta={a.ruta} className="mas-tile">
            <span className="mas-tile__icono" aria-hidden="true">
              <Icono nombre={a.icono} tam={34} />
            </span>
            <span className="mas-tile__titulo">{a.titulo}</span>
          </Enlace>
        ))}
      </nav>
    </>
  );
}

/** Sección todavía sin contenido: su título y el hueco donde caerá. */
function SeccionVacia({ titulo, hueco, texto, volver, ilustracion }: { titulo: string; hueco: string; texto?: string; volver?: { ruta: string; etiqueta: string }; ilustracion?: string }) {
  useTitulo(titulo);
  return (
    <>
      <Encabezado titulo={titulo} volver={volver} ilustracion={ilustracion} />
      <Hueco titulo={hueco} texto={texto} />
    </>
  );
}

// ---------------------------------------------------------------- Coordinador (/colegio)

const COLEGIO: Seccion[] = [
  { ruta: '/colegio', etiqueta: 'Inicio', icono: 'inicio' },
  { ruta: '/colegio/avance', etiqueta: 'Avance', icono: 'uso' },
  { ruta: '/colegio/docentes', etiqueta: 'Docentes', icono: 'grupos' },
  { ruta: '/colegio/planeaciones', etiqueta: 'Planeaciones', icono: 'planear' },
  { ruta: '/colegio/ayuda', etiqueta: 'Ayuda', icono: 'ayuda', solo: 'computador' },
  { ruta: '/colegio/cuenta', etiqueta: 'Cuenta', icono: 'cuenta', activaEn: ['/colegio/ayuda'] },
];

/** Salir, a la derecha de la barra (en colegio solo se muestra en computador; en celular vive en Cuenta). */
const BOTON_SALIR = (
  <Boton variante="texto" icono="salir" onClick={cerrarSesion}>
    Salir
  </Boton>
);

const BOTON_SALIR_PC = <span className="barra__solo-pc">{BOTON_SALIR}</span>;

/** Pantalla informativa de /colegio/cierre mientras llega el cierre del año escolar. */
function CierreColegio() {
  useTitulo('Cierre del año');
  return (
    <>
      <Encabezado titulo="Cierre del año" meta="Disponible antes de terminar el año escolar" ilustracion="mi-mes" />
      <Panel titulo="Cierre sin perder información">
        <p className="sec">
          El cierre del año archivará los grupos del año escolar sin borrar nada: el avance de los niños, los historiales y las cifras nunca se eliminan y quedarán disponibles para consulta e informes.
        </p>
        <p className="sec">
          Esta herramienta se habilitará antes del final del año escolar. Mientras tanto, puede seguir trabajando normalmente en sus grupos y revisar el avance del colegio.
        </p>
        <div className="acciones">
          <Boton variante="primario" icono="inicio" ruta="/colegio">
            Volver al inicio
          </Boton>
        </div>
      </Panel>
    </>
  );
}

function Colegio({ resto, cuenta, sinRed }: { resto: string[]; cuenta: Dentro; sinRed: boolean }) {
  useEffect(iniciarColaEscala, []);
  useEffect(iniciarColaGrados, []);
  const [seccion = '', ...mas] = resto;
  const activa = seccion === '' ? '/colegio' : `/colegio/${seccion === 'grupos' ? 'docentes' : seccion}`;
  let pagina;
  switch (seccion) {
    case '':
      pagina = <InicioColegio nombre={cuenta.perfil.nombre} sinRed={sinRed} />;
      break;
    case 'avance':
      pagina = <UsoYAvance />;
      break;
    case 'docentes':
    case 'grupos':
      pagina = <DocentesYGrupos sinRed={sinRed} />;
      break;
    case 'planeaciones':
      pagina = <PlaneacionesColegio resto={mas} />;
      break;
    case 'materiales':
      pagina = <AlInicio ruta="/colegio" />;
      break;
    case 'cierre':
      pagina = <CierreColegio />;
      break;
    case 'ayuda':
      pagina = <AyudaColegio />;
      break;
    case 'cuenta':
      pagina = (
        <>
          <MiCuenta cuenta={cuenta} />
          <Panel titulo="Ayuda" filas>
            <Fila
              ruta="/colegio/ayuda"
              icono="ayuda"
              titulo="Ayuda para coordinación"
              detalle="Invitaciones, cifras, planeaciones y avisos"
            />
          </Panel>
          {cuenta.perfil.colegio_id && <IdentidadColegio colegioId={cuenta.perfil.colegio_id} sinRed={sinRed} />}
        </>
      );
      break;
    default:
      pagina = <AlInicio ruta="/colegio" />;
  }
  return (
    <Cascaron inicio="/colegio" zona="colegio" fin={BOTON_SALIR_PC} aviso={sinRed && <AvisoSinRed texto={SIN_RED_LECTURA} />} secciones={COLEGIO} activa={activa} nombre="Secciones del colegio">
      <EncabezadoColegio colegioId={cuenta.perfil.colegio_id} />
      {pagina}
    </Cascaron>
  );
}

// ---------------------------------------------------------------- Dueño (/plataforma)

const PLATAFORMA: Seccion[] = [
  { ruta: '/plataforma', etiqueta: 'Colegios', icono: 'colegio' },
  { ruta: '/plataforma/tablero', etiqueta: 'Tablero', icono: 'uso' },
  { ruta: '/plataforma/uso', etiqueta: 'Uso', icono: 'buscar' },
  { ruta: '/plataforma/cartillas', etiqueta: 'Cartillas', icono: 'cartillas' },
  { ruta: '/plataforma/documentos', etiqueta: 'Documentos', icono: 'documento' },
  { ruta: '/plataforma/cuentas', etiqueta: 'Cuentas', icono: 'cuenta' },
  { ruta: '/plataforma/piloto', etiqueta: 'Piloto', icono: 'descargar' },
];

const PAGINAS_PLATAFORMA: Record<string, { titulo: string; hueco: string; texto?: string }> = {
  documentos: { titulo: 'Documentos de plataforma', hueco: 'Aquí irán los documentos de la plataforma', texto: 'Autorización base, instrucciones de la tarjeta y ayuda.' },
  piloto: { titulo: 'Datos del piloto', hueco: 'Aún no hay datos para exportar', texto: 'El resumen se descargará sin apodos.' },
};

function Plataforma({ resto, sinRed }: { resto: string[]; cuenta: Dentro; sinRed: boolean }) {
  useEffect(iniciarColaEscala, []);
  const [seccion = '', id] = resto;
  const datos = PAGINAS_PLATAFORMA[seccion];
  const activa = seccion === '' || seccion === 'colegios' ? '/plataforma' : `/plataforma/${seccion}`;
  const propia = datos ? null : <PaginaDueno seccion={seccion} id={id} sinRed={sinRed} />;
  const valida = seccion === '' || seccion === 'tablero' || seccion === 'uso' || seccion === 'cuentas' || seccion === 'cartillas' || (seccion === 'colegios' && id);
  return (
    <Cascaron inicio="/plataforma" fin={BOTON_SALIR} aviso={sinRed && <AvisoSinRed texto={SIN_RED_LECTURA} />} secciones={PLATAFORMA} activa={activa} nombre="Secciones de la plataforma">
      {datos ? <SeccionVacia {...datos} /> : valida ? propia : <AlInicio ruta="/plataforma" />}
    </Cascaron>
  );
}
