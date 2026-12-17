// Capa de datos de la cuenta del adulto: la única que habla con Supabase y guarda la sesión.
// Cliente mínimo con fetch (src/supabase.ts, compartido con el aparato del niño) en vez de @supabase/supabase-js: usamos seis
// llamadas y la librería agregaría unos 45 KB comprimidos y una dependencia al paquete de adultos.
// Solo la importa el paquete de adultos: el celular del niño nunca la descarga.
import { useSyncExternalStore } from 'react';
import { campo, ErrorCuenta, errorDe, pedir, renovarTokens, tokensDe, type Tokens } from '../supabase';

export { configurada, ErrorCuenta, type Falla } from '../supabase';

const LLAVE = 'pc_adulto_v1';
const LLAVE_CORREO = 'pc_adulto_correo_v1';

/** Correo recordado en este aparato (nunca guarda la contraseña). */
export function correoRecordado(): string {
  try {
    const v = localStorage.getItem(LLAVE_CORREO);
    return typeof v === 'string' ? v.trim() : '';
  } catch {
    return '';
  }
}

/** Guarda u olvida únicamente el correo en este aparato (jamás la contraseña). */
export function guardarCorreoRecordado(correo: string | null) {
  try {
    const limpio = correo?.trim() ?? '';
    if (limpio) localStorage.setItem(LLAVE_CORREO, limpio);
    else localStorage.removeItem(LLAVE_CORREO);
  } catch {
    // Sin almacenamiento: el correo no se recuerda al volver a entrar.
  }
}

export type Rol = 'dueno' | 'coordinador' | 'docente';
export interface Perfil {
  rol: Rol;
  nombre: string;
  colegio_id: string | null;
}

/** Inicio de cada rol. Un adulto que entra a la sección de otro rol vuelve aquí. */
export const INICIO: Record<Rol, string> = { dueno: '/plataforma', coordinador: '/colegio', docente: '/docente' };

interface Sesion extends Tokens {
  correo?: string;
  perfil?: Perfil;
}

export type Estado =
  | { tipo: 'cargando' }
  | { tipo: 'fuera' }
  /** Hay sesión (por ejemplo la del enlace de una invitación) pero no hubo red para saber el perfil. */
  | { tipo: 'sin-red' }
  /** Con sesión, pero sin rol: invitación sin aceptar o acceso desactivado. */
  | { tipo: 'sin-acceso'; correo?: string }
  /** `sinRed`: entró con lo último que tenía guardado; solo lectura. */
  | { tipo: 'dentro'; perfil: Perfil; correo?: string; sinRed: boolean };

// ---------------------------------------------------------------- Estado observable

let estado: Estado = { tipo: 'cargando' };
const oyentes = new Set<() => void>();

function poner(nuevo: Estado) {
  estado = nuevo;
  oyentes.forEach((o) => o());
}

/** Estado de la cuenta; el componente se vuelve a pintar cuando cambia. */
export function useCuenta(): Estado {
  return useSyncExternalStore(
    (o) => {
      oyentes.add(o);
      return () => oyentes.delete(o);
    },
    () => estado,
  );
}

// ---------------------------------------------------------------- Almacenamiento

function leerSesion(): Sesion | null {
  try {
    const s = JSON.parse(localStorage.getItem(LLAVE) ?? 'null') as Sesion | null;
    return s && typeof s.access === 'string' && typeof s.refresh === 'string' ? s : null;
  } catch {
    return null;
  }
}

function guardarSesion(s: Sesion | null) {
  try {
    if (s) localStorage.setItem(LLAVE, JSON.stringify(s));
    else localStorage.removeItem(LLAVE);
  } catch {
    // Almacenamiento lleno o bloqueado: la sesión dura lo que dure la pestaña.
  }
}

let sesion: Sesion | null = null;

/** Convierte la respuesta de /auth/v1/token en sesión. */
function sesionDe(datos: unknown, previa?: Sesion | null): Sesion {
  const correo = (datos as { user?: { email?: string } }).user?.email;
  return { ...tokensDe(datos), correo: correo ?? previa?.correo, perfil: previa?.perfil };
}

/** Renueva el token de acceso. Devuelve false si la sesión ya no sirve. */
async function renovar(): Promise<boolean> {
  if (!sesion) return false;
  const r = await renovarTokens(sesion.refresh);
  if (!r) return false;
  sesion = sesionDe(r.datos, sesion);
  guardarSesion(sesion);
  return true;
}

/** Token vigente, renovándolo si le queda menos de un minuto. */
async function token(): Promise<string> {
  if (!sesion) throw new ErrorCuenta('credenciales');
  if (sesion.vence - Date.now() < 60_000 && !(await renovar())) {
    cerrarLocal();
    throw new ErrorCuenta('credenciales');
  }
  return sesion.access;
}

/** Llama una función de la base de datos (`supabase/migraciones`). */
export async function rpc<T>(funcion: string, args: Record<string, unknown> = {}): Promise<T> {
  const r = await pedir(`/rest/v1/rpc/${funcion}`, { cuerpo: args, token: await token() });
  if (!r.ok) throw errorDe(r);
  return r.datos as T;
}

/** Lee filas de una tabla con la sintaxis de PostgREST (`select=...&id=eq...`). La seguridad por filas decide qué vuelve. */
export async function leer<T>(tabla: string, consulta: string): Promise<T[]> {
  const r = await pedir(`/rest/v1/${tabla}?${consulta}`, { token: await token() });
  if (!r.ok) throw errorDe(r);
  return r.datos as T[];
}

/**
 * Escribe en una tabla con PostgREST (POST, PATCH o DELETE) y devuelve las filas afectadas. La
 * `consulta` debe llevar `select=` con columnas con nombre (grupos no deja leer `codigo`). Si la
 * seguridad por filas no deja tocar nada, PostgREST responde 200 con 0 filas: aquí es un error.
 */
export async function escribir<T>(tabla: string, metodo: 'POST' | 'PATCH' | 'DELETE', consulta: string, cuerpo?: unknown, mezclar = false): Promise<T[]> {
  const r = await pedir(`/rest/v1/${tabla}?${consulta}`, {
    metodo,
    cuerpo,
    token: await token(),
    cabeceras: { Prefer: `return=representation${mezclar ? ',resolution=merge-duplicates' : ''}` },
  });
  if (!r.ok) throw errorDe(r);
  const filas = Array.isArray(r.datos) ? (r.datos as T[]) : [];
  if (metodo !== 'POST' && filas.length === 0) throw new ErrorCuenta('otro', 'No tiene permiso para este cambio o ya no existe');
  return filas;
}

// ---------------------------------------------------------------- Perfil

type FilaPerfil = Perfil & { activo: boolean };

/**
 * Pide el perfil propio al servidor (`mi_perfil()`: una sola fila, la del usuario de la sesión;
 * leer la tabla perfiles devolvería también los de otros adultos que el rol deja ver) y fija el
 * estado. Sin perfil, intenta aceptar una invitación.
 */
async function cargarPerfil(): Promise<void> {
  let fila = await rpc<FilaPerfil | null>('mi_perfil');
  if (!fila) {
    const rol = await rpc<Rol | null>('aceptar_invitacion');
    if (rol) fila = await rpc<FilaPerfil | null>('mi_perfil');
  }
  if (!sesion) return;
  if (!fila || !fila.activo) {
    sesion.perfil = undefined;
    guardarSesion(sesion);
    poner({ tipo: 'sin-acceso', correo: sesion.correo });
    return;
  }
  sesion.perfil = { rol: fila.rol, nombre: fila.nombre, colegio_id: fila.colegio_id };
  guardarSesion(sesion);
  poner({ tipo: 'dentro', perfil: sesion.perfil, correo: sesion.correo, sinRed: false });
}

let vigilando = false;

/**
 * Al abrir la app: recupera la sesión guardada. Sin red, entra con el último perfil (solo
 * lectura) y vuelve a comprobarlo cuando regresa la señal. Si la sesión viene del enlace de
 * una invitación, aceptarla es parte de cargar el perfil.
 */
export async function iniciar(): Promise<void> {
  if (!vigilando) {
    vigilando = true;
    window.addEventListener('online', () => {
      if ((estado.tipo === 'dentro' && estado.sinRed) || estado.tipo === 'sin-red') void iniciar();
    });
  }
  sesion = leerSesion();
  if (!sesion) return poner({ tipo: 'fuera' });
  const guardado = sesion.perfil;
  if (guardado) poner({ tipo: 'dentro', perfil: guardado, correo: sesion.correo, sinRed: !navigator.onLine });
  try {
    await cargarPerfil();
  } catch (e) {
    if (e instanceof ErrorCuenta && e.falla === 'red') {
      if (guardado) poner({ tipo: 'dentro', perfil: guardado, correo: sesion?.correo, sinRed: true });
      // Sesión sin perfil (enlace de invitación recién abierto): los tokens quedan guardados y se reintenta.
      else poner({ tipo: 'sin-red' });
      return;
    }
    // Token revocado o vencido sin remedio: hay que entrar de nuevo.
    if (e instanceof ErrorCuenta && e.falla === 'credenciales') return poner({ tipo: 'fuera' });
    if (guardado) poner({ tipo: 'dentro', perfil: guardado, correo: sesion?.correo, sinRed: false });
    else poner({ tipo: 'fuera' });
  }
}

// ---------------------------------------------------------------- Acciones

export async function entrar(correo: string, clave: string): Promise<void> {
  const r = await pedir('/auth/v1/token?grant_type=password', { cuerpo: { email: correo.trim(), password: clave } });
  if (!r.ok) throw new ErrorCuenta(r.status === 400 || r.status === 401 ? 'credenciales' : 'otro', campo(r.datos, 'error_description') || campo(r.datos, 'msg'));
  sesion = sesionDe(r.datos);
  guardarSesion(sesion);
  await cargarPerfil();
}

/** Pide el correo para crear una contraseña nueva. Responde igual exista o no la cuenta. */
export async function recuperar(correo: string): Promise<void> {
  const destino = encodeURIComponent(`${location.origin}/adultos/clave-nueva`);
  const r = await pedir(`/auth/v1/recover?redirect_to=${destino}`, { cuerpo: { email: correo.trim() } });
  if (!r.ok) throw new ErrorCuenta('otro', r.status === 429 ? 'demasiados' : campo(r.datos, 'msg'));
}

/**
 * Invita a un adulto (dueño: coordinadores o docentes; coordinador: docentes de su colegio).
 * Lo hace la Edge Function `invitar` (supabase/funciones/invitar): registra la invitación con
 * la sesión de quien invita y envía el correo con la clave de servicio, que nunca llega aquí.
 * El enlace del correo lleva a /adultos (la app lo reconoce por el type=invite del hash).
 */
export async function invitar(datos: { correo: string; nombre: string; rol: 'coordinador' | 'docente'; colegio_id?: string }): Promise<'enviada' | 'ya-registrado'> {
  const r = await pedir('/functions/v1/invitar', { cuerpo: datos, token: await token() });
  if (!r.ok) throw new ErrorCuenta('otro', campo(r.datos, 'error') || `HTTP ${r.status}`);
  return campo(r.datos, 'estado') === 'ya-registrado' ? 'ya-registrado' : 'enviada';
}

// ---------------------------------------------------------------- Registro por enlace (migración 029)

/** Resultado de preguntar si el código de un enlace de registro sirve. `sin-migracion`: la 029 aún no está aplicada. */
export type EstadoEnlaceRegistro = { tipo: 'sirve'; colegio: string } | { tipo: 'no-sirve' } | { tipo: 'sin-migracion' };

/** Quita guiones y espacios y pasa a mayúsculas; null si no tiene la forma de un código (12 letras y números). */
export function limpiarCodigoRegistro(texto: string): string | null {
  const limpio = texto.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  return /^[A-HJKMNP-Z2-9]{12}$/.test(limpio) ? limpio : null;
}

/** El código como se muestra y se comparte: XXXX-XXXX-XXXX. */
export const verCodigoRegistro = (codigo: string) => codigo.replace(/(.{4})(?=.)/g, '$1-');

/** La base no tiene las funciones de la 029 (PostgREST responde 404 con PGRST202). */
export const faltaMigracion = (e: unknown) => e instanceof ErrorCuenta && (e.codigo === 'PGRST202' || e.codigo === '42883' || (e.status === 404 && e.codigo !== ''));

/**
 * Pregunta, sin sesión, si el código de un enlace sirve y de qué colegio es (`consultar_enlace_registro`).
 * No distingue entre un código que no existe, uno vencido, lleno o desactivado.
 */
export async function consultarEnlaceRegistro(codigo: string): Promise<EstadoEnlaceRegistro> {
  const limpio = limpiarCodigoRegistro(codigo);
  if (!limpio) return { tipo: 'no-sirve' };
  const r = await pedir('/rest/v1/rpc/consultar_enlace_registro', { cuerpo: { p_codigo: limpio } });
  if (!r.ok) {
    const e = errorDe(r);
    if (faltaMigracion(e)) return { tipo: 'sin-migracion' };
    throw e;
  }
  const d = r.datos as { sirve?: boolean; colegio?: string } | null;
  return d?.sirve && typeof d.colegio === 'string' ? { tipo: 'sirve', colegio: d.colegio } : { tipo: 'no-sirve' };
}

/**
 * Crea la cuenta de un docente con el código de un enlace de registro. Auth manda el correo de
 * confirmación (que vuelve a /adultos con type=signup) y el perfil nace al confirmarlo, en el servidor.
 * El código viaja en `data.codigo_registro`, pero el servidor no confía en él: lo revalida siempre.
 * Responde igual si el correo ya tenía cuenta: nunca revela si existe.
 */
export async function registrarseConEnlace(d: { codigo: string; nombre: string; correo: string; clave: string }): Promise<void> {
  const codigo = limpiarCodigoRegistro(d.codigo);
  if (!codigo) throw new ErrorCuenta('enlace');
  const destino = encodeURIComponent(`${location.origin}/adultos`);
  const r = await pedir(`/auth/v1/signup?redirect_to=${destino}`, {
    cuerpo: { email: d.correo.trim(), password: d.clave, data: { codigo_registro: codigo, nombre: d.nombre.trim() } },
  });
  if (!r.ok) {
    const clave = campo(r.datos, 'error_code') || campo(r.datos, 'code');
    if (r.status === 429) throw new ErrorCuenta('otro', 'demasiados');
    if (clave === 'weak_password' || (r.status === 422 && /password/i.test(campo(r.datos, 'msg')))) throw new ErrorCuenta('clave-corta', campo(r.datos, 'msg'));
    // Lo que rechaza el gancho (enlace vencido, lleno o desactivado) llega como 4xx con su mensaje.
    if (r.status === 400 || r.status === 403 || r.status === 422) throw new ErrorCuenta('enlace', campo(r.datos, 'msg') || campo(r.datos, 'message'));
    throw new ErrorCuenta('otro', campo(r.datos, 'msg') || `HTTP ${r.status}`);
  }
  // Si el proyecto no pide confirmar el correo, Auth devuelve la sesión: se entra de una vez.
  if (r.datos && typeof r.datos === 'object' && 'access_token' in r.datos && 'refresh_token' in r.datos) {
    sesion = sesionDe(r.datos);
    guardarSesion(sesion);
    await cargarPerfil();
  }
}

/** Lo que gestiona el dueño y el coordinador: un enlace de registro con su uso (`lista_enlaces_registro`). */
export interface EnlaceRegistro {
  id: string;
  colegio_id: string;
  codigo: string;
  creado: string;
  vence: string;
  cupo: number;
  usados: number;
  activo: boolean;
  vigente: boolean;
}

/** Dirección que se comparte con los docentes para registrarse. */
export const direccionRegistro = (codigo: string) => `${location.origin}/adultos/registro?codigo=${codigo}`;

/** Sesión del enlace que espera la confirmación de quien ya tenía otra cuenta abierta en este aparato. */
let enlacePendiente: Sesion | null = null;

/**
 * Lee la sesión que trae el enlace de un correo (recuperar o invitación) y la borra de la
 * dirección. Devuelve 'ok', 'enlace' (vencido o ya usado), 'nada' (se abrió sin enlace) o
 * 'confirmar' (el aparato ya tiene la sesión de otra persona: no se pisa sin preguntar).
 */
export function tomarEnlace(): 'ok' | 'enlace' | 'nada' | 'confirmar' {
  const datos = new URLSearchParams(location.hash.slice(1));
  const consulta = new URLSearchParams(location.search);
  if (location.hash || location.search) history.replaceState(history.state, '', location.pathname);
  if (datos.get('error') || datos.get('error_code') || consulta.get('error')) return 'enlace';
  const access = datos.get('access_token');
  const refresh = datos.get('refresh_token');
  if (!access || !refresh) return sesion ? 'ok' : 'nada';
  const nueva = sesionDe({ access_token: access, refresh_token: refresh, expires_in: Number(datos.get('expires_in')) || 3600, expires_at: Number(datos.get('expires_at')) || undefined });
  const abierta = leerSesion();
  if (abierta && abierta.refresh !== nueva.refresh) {
    enlacePendiente = nueva;
    return 'confirmar';
  }
  sesion = nueva;
  guardarSesion(sesion);
  return 'ok';
}

/** Correo de la cuenta que abre el enlace y de la que está abierta ahora, para el aviso de confirmación. */
export async function cuentasEnJuego(): Promise<{ enlace?: string; abierta?: string }> {
  const r = enlacePendiente ? await pedir('/auth/v1/user', { token: enlacePendiente.access }).catch(() => null) : null;
  return { enlace: r?.ok ? campo(r.datos, 'email') || undefined : undefined, abierta: leerSesion()?.correo };
}

/** El adulto confirmó: la cuenta del enlace reemplaza a la abierta y se carga su perfil. */
export async function aceptarEnlace(): Promise<void> {
  if (!enlacePendiente) return;
  poner({ tipo: 'cargando' });
  sesion = enlacePendiente;
  enlacePendiente = null;
  guardarSesion(sesion);
  await iniciar();
}

/** El adulto no quiso cambiar de cuenta: se descarta el enlace y sigue la sesión que estaba. */
export function descartarEnlace() {
  enlacePendiente = null;
}

/** Correo de la sesión abierta con el enlace, para mostrarlo en el formulario. */
export async function correoDeSesion(): Promise<string | undefined> {
  if (sesion?.correo) return sesion.correo;
  const r = await pedir('/auth/v1/user', { token: await token() });
  const correo = r.ok ? campo(r.datos, 'email') : '';
  if (sesion && correo) {
    sesion.correo = correo;
    guardarSesion(sesion);
  }
  return correo || undefined;
}

/** Fija la contraseña de la sesión abierta (recuperar o primera vez). */
export async function cambiarClave(clave: string): Promise<void> {
  const r = await pedir('/auth/v1/user', { metodo: 'PUT', cuerpo: { password: clave }, token: await token() });
  if (!r.ok) {
    const codigo = campo(r.datos, 'error_code') || campo(r.datos, 'code');
    if (codigo === 'weak_password' || r.status === 422) throw new ErrorCuenta(codigo === 'same_password' ? 'misma-clave' : 'clave-corta', campo(r.datos, 'msg'));
    throw new ErrorCuenta(r.status === 401 ? 'enlace' : 'otro', campo(r.datos, 'msg'));
  }
}

/** Quien guarda datos de la sesión (copias locales) se anota aquí para borrarlos cuando la sesión se cierra o vence. */
const alCerrar = new Set<() => void>();
export const alCerrarSesion = (f: () => void) => void alCerrar.add(f);

function cerrarLocal() {
  sesion = null;
  guardarSesion(null);
  alCerrar.forEach((f) => f());
}

/** Identificador de quien tiene la sesión: el `sub` del token (o, si no se puede leer, el correo). Sin sesión, undefined. */
export function miId(): string | undefined {
  if (!sesion) return undefined;
  try {
    const carga = sesion.access.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const sub = (JSON.parse(atob(carga)) as { sub?: unknown }).sub;
    if (typeof sub === 'string' && sub) return sub;
  } catch {
    // No es un JWT legible: se usa el correo.
  }
  return sesion.correo;
}

/** Cierra la sesión en el servidor (si hay red) y en este aparato. */
export async function salir(): Promise<void> {
  const access = sesion?.access;
  cerrarLocal();
  poner({ tipo: 'fuera' });
  if (access) await pedir('/auth/v1/logout', { cuerpo: {}, token: access }).catch(() => undefined);
}
