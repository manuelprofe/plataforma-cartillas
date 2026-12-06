// Datos del dueño y del coordinador: colegios, personas, invitaciones, cartillas habilitadas y
// grupos. Todo pasa por cuenta.ts (rpc, leer, escribir); la seguridad por filas de Supabase
// decide qué ve y qué cambia cada rol. Nunca se piden datos de niños: solo cifras sumadas.
import { escribir, invitar, leer, rpc } from './cuenta';
export { invitar };
/** La invitación dura 14 días (`aceptar_invitacion` en la migración 002). */
const VIGENCIA_MS = 14 * 24 * 3600e3;
export function estadoInvitacion(i, ahora = Date.now()) {
    if (i.aceptada)
        return 'aceptada';
    return ahora - new Date(i.creado).getTime() > VIGENCIA_MS ? 'vencida' : 'pendiente';
}
// ---------------------------------------------------------------- Lecturas
export const listarColegios = () => leer('colegios', 'select=id,nombre,municipio,convenio,activo&order=nombre.asc').catch(() => leer('colegios', 'select=id,nombre,municipio,convenio&order=nombre.asc'));
/** Desactiva o reactiva un colegio (solo el dueño). Nada se borra. */
export const cambiarColegioActivo = (colegio, activo) => rpc('cambiar_colegio_activo', { p_colegio: colegio, p_activo: activo });
export const listarHabilitadas = () => leer('colegio_cartillas', 'select=colegio_id,cartilla_id,version');
export const listarCartillas = () => leer('cartillas', 'select=id,titulo,materia,grado,publicada&order=materia.asc,grado.asc');
/** "Inglés 3° · El Cuaderno de Goma". */
export const nombreCartilla = (c) => [[c.materia, c.grado && `${c.grado}°`].filter(Boolean).join(' '), c.titulo].filter(Boolean).join(' · ');
/** La versión más nueva de una cartilla (las versiones llegan de la más nueva a la más vieja). */
export const ultimaVersion = (versiones, cartilla) => versiones.find((v) => v.cartilla_id === cartilla);
export const listarVersiones = () => leer('cartilla_versiones', 'select=cartilla_id,version&order=version.desc');
export const listarPersonas = () => leer('perfiles', 'select=id,colegio_id,rol,nombre,correo,activo&order=nombre.asc');
/** Migración 003: `lista_invitaciones()` trae lo que ve cada rol y si la invitó el dueño. */
export const listarInvitaciones = () => rpc('lista_invitaciones', {});
export const listarGrupos = () => leer('grupos', 'select=id,colegio_id,docente_id,nombre,grado,cartilla_id&order=nombre.asc');
export const cifrasGrupos = (colegio) => rpc('cifras_grupos', colegio ? { p_colegio: colegio } : {});
// ---------------------------------------------------------------- Cambios
export async function crearColegio(d) {
    const [fila] = await escribir('colegios', 'POST', 'select=id,nombre,municipio,convenio', {
        nombre: d.nombre.trim(),
        municipio: d.municipio.trim() || null,
        convenio: d.convenio.trim() || null,
    });
    return fila;
}
export const habilitarCartilla = (colegio, v) => escribir('colegio_cartillas', 'POST', 'on_conflict=colegio_id,cartilla_id&select=colegio_id', { colegio_id: colegio, cartilla_id: v.cartilla_id, version: v.version }, true);
/** Publicar u ocultar una cartilla. Oculta no se puede habilitar en más colegios; los que ya la tienen la siguen usando. */
export const publicarCartilla = (id, publicada) => escribir('cartillas', 'PATCH', `id=eq.${encodeURIComponent(id)}&select=id`, { publicada });
export const cancelarInvitacion = (id) => escribir('invitaciones', 'DELETE', `id=eq.${encodeURIComponent(id)}&aceptada=is.null&select=id`);
export const cambiarActivo = (persona, activo) => escribir('perfiles', 'PATCH', `id=eq.${encodeURIComponent(persona)}&select=id`, { activo });
/** Vuelve a enviar el correo: la función de la base renueva la invitación y el servidor manda el enlace. */
export const reenviar = (i) => invitar({ correo: i.correo, nombre: i.nombre, rol: i.rol, colegio_id: i.colegio_id });
export const crearGrupo = (d) => rpc('crear_grupo', { p_nombre: d.nombre.trim(), p_grado: d.grado, p_docente: d.docente });
/** Pasa un grupo a otra cartilla habilitada en su colegio (migración 005; la base lo comprueba). */
export const cambiarCartillaGrupo = (grupo, cartilla) => escribir('grupos', 'PATCH', `id=eq.${encodeURIComponent(grupo)}&select=id`, { cartilla_id: cartilla });
export const asignarDocente = (grupo, docente) => escribir('grupos', 'PATCH', `id=eq.${encodeURIComponent(grupo)}&select=id`, { docente_id: docente });
export const renovarCodigo = (grupo) => rpc('renovar_codigo', { p_grupo: grupo });
/** Docentes a quienes se puede asignar un grupo: activos y con la invitación aceptada (lo exige la base). */
export function asignables(personas, invitaciones, colegio) {
    const aceptados = new Set(invitaciones.filter((i) => i.rol === 'docente' && i.aceptada && (!colegio || i.colegio_id === colegio)).map((i) => i.correo.toLowerCase()));
    return personas.filter((p) => p.rol === 'docente' && p.activo && (!colegio || p.colegio_id === colegio) && p.correo && aceptados.has(p.correo.toLowerCase()));
}
