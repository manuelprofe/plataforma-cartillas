// Datos del dueño y del coordinador: colegios, personas, invitaciones, cartillas habilitadas y
// grupos. Todo pasa por cuenta.ts (rpc, leer, escribir); la seguridad por filas de Supabase
// decide qué ve y qué cambia cada rol. Nunca se piden datos de niños: solo cifras sumadas.
import { escribir, faltaMigracion, invitar, leer, rpc, type EnlaceRegistro } from './cuenta';

export { invitar };

export interface Colegio {
  id: string;
  nombre: string;
  municipio: string | null;
  convenio: string | null;
  /** Sigla de 3 letras de los códigos de los niños (SNJ-7K4P); la fija el dueño una sola vez (migración 030). */
  sigla?: string | null;
  /** Falso si el administrador lo desactivó (migración 019): nadie entra, sus datos quedan. */
  activo?: boolean;
}
export interface Persona {
  id: string;
  colegio_id: string | null;
  rol: 'dueno' | 'coordinador' | 'docente';
  nombre: string;
  correo: string | null;
  activo: boolean;
}
export interface Invitacion {
  id: string;
  correo: string;
  nombre: string;
  rol: 'coordinador' | 'docente';
  colegio_id: string;
  creado: string;
  aceptada: string | null;
  /** La envió el dueño: el coordinador no puede reenviarla ni cancelarla (la base la rechaza). */
  del_dueno: boolean;
}
export interface Habilitada {
  colegio_id: string;
  cartilla_id: string;
  version: string;
}
export interface Version {
  cartilla_id: string;
  version: string;
}
/** Una cartilla del catálogo (migración 004: `publicada`). */
export interface CartillaCat {
  id: string;
  titulo: string;
  materia: string | null;
  grado: string | null;
  publicada: boolean;
}
export interface Grupo {
  id: string;
  colegio_id: string;
  docente_id: string;
  nombre: string;
  grado: string;
  /** Cartilla del grupo (migración 004). */
  cartilla_id?: string;
}
export interface Cifra {
  grupo_id: string;
  nombre: string;
  grado: string;
  docente: string;
  con_cifras: boolean;
  ninos: number | null;
  autorizaciones: number | null;
  practicaron_semana: number | null;
  practicaron_mes?: number | null;
  /** "cartilla/tema" → estado del tema en el plan del grupo (se ve aunque el grupo no tenga cifras). */
  plan?: Record<string, { estado: 'por-hacer' | 'en-curso' | 'hecho'; clase1: string | null; clase2: string | null; actualizado: string }> | null;
  /** "cartilla/misión" → cuántos niños del grupo la completaron. */
  misiones?: Record<string, number> | null;
  /** Motivo → estrellas sumadas del grupo. */
  estrellas?: Record<string, number> | null;
}

/** La invitación dura 14 días (`aceptar_invitacion` en la migración 002). */
const VIGENCIA_MS = 14 * 24 * 3600e3;

export type EstadoInvitacion = 'aceptada' | 'pendiente' | 'vencida';
export function estadoInvitacion(i: Invitacion, ahora = Date.now()): EstadoInvitacion {
  if (i.aceptada) return 'aceptada';
  return ahora - new Date(i.creado).getTime() > VIGENCIA_MS ? 'vencida' : 'pendiente';
}

// ---------------------------------------------------------------- Lecturas

export const listarColegios = () =>
  leer<Colegio>('colegios', 'select=id,nombre,municipio,convenio,activo,sigla&order=nombre.asc')
    .catch(() => leer<Colegio>('colegios', 'select=id,nombre,municipio,convenio,activo&order=nombre.asc'))
    .catch(() => leer<Colegio>('colegios', 'select=id,nombre,municipio,convenio&order=nombre.asc'));

/** La sigla escrita como la pide la base: 3 letras sin tildes, y sin I, L ni O (se confunden con 1 y 0). Texto del problema, o undefined si sirve. */
export function problemaSigla(texto: string): string | undefined {
  const t = texto.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(t)) return 'La sigla lleva exactamente 3 letras, sin números ni tildes.';
  if (/[ILO]/.test(t)) return 'La sigla no puede llevar I, L ni O porque se confunden con el 1 y el 0.';
  return undefined;
}

/** Fija la sigla del colegio, una sola vez (`configurar_sigla_colegio`, migración 032: dice si otro colegio ya la usa). */
export const fijarSigla = (colegio: string, sigla: string) => rpc<string>('configurar_sigla_colegio', { p_colegio: colegio, p_sigla: sigla.trim() });
/** Desactiva o reactiva un colegio (solo el dueño). Nada se borra. */
export const cambiarColegioActivo = (colegio: string, activo: boolean) => rpc('cambiar_colegio_activo', { p_colegio: colegio, p_activo: activo });
export const listarHabilitadas = () => leer<Habilitada>('colegio_cartillas', 'select=colegio_id,cartilla_id,version');
export const listarCartillas = () => leer<CartillaCat>('cartillas', 'select=id,titulo,materia,grado,publicada&order=materia.asc,grado.asc');
/** "Inglés 3° · El Cuaderno de Goma". */
export const nombreCartilla = (c: Pick<CartillaCat, 'titulo' | 'materia' | 'grado'>) => [[c.materia, c.grado && `${c.grado}°`].filter(Boolean).join(' '), c.titulo].filter(Boolean).join(' · ');
/** La versión más nueva de una cartilla (las versiones llegan de la más nueva a la más vieja). */
export const ultimaVersion = (versiones: Version[], cartilla: string) => versiones.find((v) => v.cartilla_id === cartilla);
export const listarVersiones = () => leer<Version>('cartilla_versiones', 'select=cartilla_id,version&order=version.desc');
export const listarPersonas = () => leer<Persona>('perfiles', 'select=id,colegio_id,rol,nombre,correo,activo&order=nombre.asc');
/** Migración 003: `lista_invitaciones()` trae lo que ve cada rol y si la invitó el dueño. */
export const listarInvitaciones = () => rpc<Invitacion[]>('lista_invitaciones', {});
export const listarGrupos = () => leer<Grupo>('grupos', 'select=id,colegio_id,docente_id,nombre,grado,cartilla_id&order=nombre.asc');
export const cifrasGrupos = (colegio?: string) => rpc<Cifra[]>('cifras_grupos', colegio ? { p_colegio: colegio } : {});

// ---------------------------------------------------------------- Cambios

export async function crearColegio(d: { nombre: string; municipio: string; convenio: string; sigla: string }): Promise<Colegio> {
  const [fila] = await escribir<Colegio>('colegios', 'POST', 'select=id,nombre,municipio,convenio,sigla', {
    nombre: d.nombre.trim(),
    sigla: d.sigla.trim().toUpperCase(),
    municipio: d.municipio.trim() || null,
    convenio: d.convenio.trim() || null,
  });
  return fila;
}

export const habilitarCartilla = (colegio: string, v: Version) =>
  escribir('colegio_cartillas', 'POST', 'on_conflict=colegio_id,cartilla_id&select=colegio_id', { colegio_id: colegio, cartilla_id: v.cartilla_id, version: v.version }, true);

/** Publicar u ocultar una cartilla. Oculta no se puede habilitar en más colegios; los que ya la tienen la siguen usando. */
export const publicarCartilla = (id: string, publicada: boolean) => escribir('cartillas', 'PATCH', `id=eq.${encodeURIComponent(id)}&select=id`, { publicada });

export const cancelarInvitacion = (id: string) => escribir('invitaciones', 'DELETE', `id=eq.${encodeURIComponent(id)}&aceptada=is.null&select=id`);

export const cambiarActivo = (persona: string, activo: boolean) => escribir('perfiles', 'PATCH', `id=eq.${encodeURIComponent(persona)}&select=id`, { activo });

/** Vuelve a enviar el correo: la función de la base renueva la invitación y el servidor manda el enlace. */
export const reenviar = (i: Invitacion) => invitar({ correo: i.correo, nombre: i.nombre, rol: i.rol, colegio_id: i.colegio_id });

export const crearGrupo = (d: { nombre: string; grado: string; docente: string }) => rpc<Grupo>('crear_grupo', { p_nombre: d.nombre.trim(), p_grado: d.grado, p_docente: d.docente });

/** Pasa un grupo a otra cartilla habilitada en su colegio (migración 005; la base lo comprueba). */
export const cambiarCartillaGrupo = (grupo: string, cartilla: string) => escribir('grupos', 'PATCH', `id=eq.${encodeURIComponent(grupo)}&select=id`, { cartilla_id: cartilla });

export const asignarDocente = (grupo: string, docente: string) => escribir('grupos', 'PATCH', `id=eq.${encodeURIComponent(grupo)}&select=id`, { docente_id: docente });

export const renovarCodigo = (grupo: string) => rpc('renovar_codigo', { p_grupo: grupo });

/** Docentes a quienes se puede asignar un grupo: activos y con la invitación aceptada (lo exige la base). */
export function asignables(personas: Persona[], invitaciones: Invitacion[], colegio?: string): Persona[] {
  const aceptados = new Set(invitaciones.filter((i) => i.rol === 'docente' && i.aceptada && (!colegio || i.colegio_id === colegio)).map((i) => i.correo.toLowerCase()));
  return personas.filter((p) => p.rol === 'docente' && p.activo && (!colegio || p.colegio_id === colegio) && p.correo && aceptados.has(p.correo.toLowerCase()));
}

// ---------------------------------------------------------------- Enlaces de registro (migración 029)

export type { EnlaceRegistro };

/**
 * Enlaces de registro que ve quien consulta: el dueño los de un colegio (o todos), el coordinador los del suyo.
 * Devuelve null si la base aún no tiene la migración 029: la pantalla oculta la tarjeta.
 */
export async function listarEnlacesRegistro(colegio?: string): Promise<EnlaceRegistro[] | null> {
  try {
    return await rpc<EnlaceRegistro[]>('lista_enlaces_registro', colegio ? { p_colegio: colegio } : {});
  } catch (e) {
    if (faltaMigracion(e)) return null;
    throw e;
  }
}

/** Crea un enlace de registro (siempre para docentes) y devuelve su código. */
export const crearEnlaceRegistro = (d: { colegio?: string; dias: number; cupo: number }) =>
  rpc<{ id: string; codigo: string; vence: string; cupo: number }>('crear_enlace_registro', { p_colegio: d.colegio ?? null, p_dias: d.dias, p_cupo: d.cupo });

export const desactivarEnlaceRegistro = (id: string) => rpc('desactivar_enlace_registro', { p_id: id });
