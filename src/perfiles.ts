// Niños que ya entraron con su tarjeta en este aparato (celular de la familia) y los códigos de
// grupo que el aparato recuerda. Junto con progreso.ts es la capa de datos del modo estudiante:
// ningún componente toca el almacenamiento. Lo que necesita Supabase (consultar un código,
// comprobar un PIN, subir la cola) lo hace src/nube.ts, que se importa bajo demanda: nunca
// entra en la primera carga de `/`.
import { useSyncExternalStore } from 'react';
import { CARTILLA_PREDETERMINADA, esIdCartilla } from './cartillas';
import { descartarDeCola, INVITADO, leerCola, leerPelotasPendientes, olvidarProgreso, perfilActivo, progresoDe, quitarPelotaPendiente, sumarInvitadoA, usarPerfil } from './progreso';

// Vista previa de una cartilla que aún no está publicada: `/?cartilla=matematicas-0` la abre como
// invitado en esta pestaña (sin cuenta, sin datos). Sirve para que el dueño la pruebe antes de
// publicarla; los niños con perfil siempre juegan la de su grupo.
const CARTILLA_PRUEBA = (() => {
  try {
    const pedida = new URLSearchParams(location.search).get('cartilla');
    if (esIdCartilla(pedida)) sessionStorage.setItem('pc_cartilla_prueba', pedida);
    const v = sessionStorage.getItem('pc_cartilla_prueba');
    return esIdCartilla(v) ? v : null;
  } catch {
    return null;
  }
})();

/** Hay vista previa de una cartilla en esta pestaña: el invitado entra directo, sin elegir grado y materia. */
export const hayVistaPrevia = CARTILLA_PRUEBA !== null;

// Cartilla que eligió el niño sin tarjeta (grado y materia), recordada en el aparato.
const LLAVE_ELEGIDA = 'pc_invitado_cartilla_v1';
let elegidaInvitado: string | null = (() => {
  try {
    const v = localStorage.getItem(LLAVE_ELEGIDA);
    return esIdCartilla(v) ? v : null;
  } catch {
    return null;
  }
})();

/** El niño sin tarjeta eligió grado y materia: esa cartilla es la que juega desde ahora. */
export function elegirCartillaInvitado(id: string) {
  if (!esIdCartilla(id)) return;
  elegidaInvitado = id;
  try {
    localStorage.setItem(LLAVE_ELEGIDA, id);
  } catch {
    // Sin almacenamiento: dura lo que dure la pestaña.
  }
}

/** Hay dirección y clave pública de Supabase en esta copia (sin ellas, solo se juega sin tarjeta). */
export const hayNube = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_CLAVE_PUBLICA);

/** Un niño del grupo, como lo devuelve `lista_grupo`. */
export interface Cara {
  id: string;
  apodo: string;
  avatar: string;
  grupo: string;
  /** Cartilla del grupo (migración 004). Sin ella, la predeterminada. */
  cartilla?: string;
  /** Cartillas del grupo para la puerta de materias, la del grupo primero (migración 016). */
  materias?: string[];
}

/** Una tarea que el docente dejó al grupo (`mis_tareas`, migración 016). */
export interface TareaNino {
  id: string;
  cartilla: string;
  mision: string;
  hasta: string | null;
  hecha: boolean;
}

export interface PerfilNino extends Cara {
  codigo: string;
  /** Huella del PIN para entrar sin red (decisión 3 de esqueleto.md §9): se guarda tras entrar con red. */
  huella?: { sal: string; valor: string };
  /** PIN errados sin red desde el último acierto, y hasta cuándo descansa. */
  fallos?: number;
  esperaHasta?: number;
  /** Cuántas misiones tenía el invitado cuando este niño dijo "No, no lo recorrí yo". */
  noEsMio?: number;
  /** Materia que eligió en la puerta (una de `materias`). */
  materia?: string;
  /** Tareas de su grupo, guardadas para verlas sin red. */
  tareas?: TareaNino[];
}

export type Entrada = 'ok' | 'errado' | 'descanso' | 'ayuda' | 'no-existe' | 'sin-red';

const LLAVE = 'pc_perfiles_v1';
const LLAVE_CODIGOS = 'pc_codigos_v1';
const FALLOS_SIN_RED = 5;
const DESCANSO_SIN_RED_MS = 5 * 60_000;

function leer<T>(llave: string, vacio: T): T {
  try {
    const v = JSON.parse(localStorage.getItem(llave) ?? 'null') as T | null;
    return Array.isArray(v) ? v : vacio;
  } catch {
    return vacio;
  }
}

function escribir(llave: string, valor: unknown) {
  try {
    localStorage.setItem(llave, JSON.stringify(valor));
  } catch {
    // Sin almacenamiento: los perfiles duran lo que dure la pestaña.
  }
}

let perfiles: PerfilNino[] = leer(LLAVE, []);
const oyentes = new Set<() => void>();

function guardar(nuevos: PerfilNino[]) {
  perfiles = nuevos;
  escribir(LLAVE, nuevos);
  oyentes.forEach((f) => f());
}

// Un perfil que ya no está en el aparato no puede seguir activo.
if (perfilActivo() !== INVITADO && !perfiles.some((p) => p.id === perfilActivo())) usarPerfil(INVITADO);

export function usePerfiles(): PerfilNino[] {
  return useSyncExternalStore(
    (f) => {
      oyentes.add(f);
      return () => oyentes.delete(f);
    },
    () => perfiles,
  );
}

export const perfilDe = (id: string) => perfiles.find((p) => p.id === id);

/** La cartilla que juega un perfil: la de su grupo; el invitado, la que eligió (o la predeterminada). */
export function cartillaDe(id: string): string {
  const p = perfilDe(id);
  if (p?.materia && esIdCartilla(p.materia) && p.materias?.includes(p.materia)) return p.materia;
  const c = p?.cartilla;
  return esIdCartilla(c) ? c : id === INVITADO ? (CARTILLA_PRUEBA ?? elegidaInvitado ?? CARTILLA_PREDETERMINADA) : CARTILLA_PREDETERMINADA;
}

function actualizar(id: string, cambio: Partial<PerfilNino>) {
  guardar(perfiles.map((p) => (p.id === id ? { ...p, ...cambio } : p)));
}

/** Materias entre las que elige este niño en la puerta. Con una sola, no hay puerta. */
export const materiasDe = (id: string): string[] => (perfilDe(id)?.materias ?? []).filter(esIdCartilla);

export function elegirMateria(id: string, cartilla: string) {
  if (materiasDe(id).includes(cartilla)) actualizar(id, { materia: cartilla });
}

/**
 * La materia elegida no abrió (sin red y sin guardar): vuelve a la del grupo. Devuelve si cambió algo,
 * para que la app no se quede en "no se pudo abrir" con una materia que nunca va a abrir sin internet.
 */
export function volverAMateriaDelGrupo(id: string): boolean {
  const p = perfilDe(id);
  if (!p?.materia || p.materia === p.cartilla) return false;
  actualizar(id, { materia: undefined });
  return true;
}

/** Tareas pendientes de un niño (las hechas se esconden). */
export const tareasDe = (id: string): TareaNino[] => (perfilDe(id)?.tareas ?? []).filter((t) => !t.hecha);

/** El niño terminó una misión: si era tarea, queda hecha en el aparato (la base lo confirma al subir). */
export function marcarTarea(id: string, cartilla: string, mision: string) {
  const t = perfilDe(id)?.tareas;
  if (t?.some((x) => !x.hecha && x.cartilla === cartilla && x.mision === mision))
    actualizar(id, { tareas: t.map((x) => (x.cartilla === cartilla && x.mision === mision ? { ...x, hecha: true } : x)) });
}

/** Trae las tareas del grupo de los niños del aparato. Sin red o sin la migración 016, deja lo que había. */
let tareasLeidas = 0;
export async function traerTareas(forzar = false): Promise<void> {
  if (!hayNube || !navigator.onLine || !perfiles.length) return;
  // Se preguntan como mucho cada tres minutos (al volver al mapa), salvo al entrar.
  if (!forzar && Date.now() - tareasLeidas < 3 * 60_000) return;
  tareasLeidas = Date.now();
  const nube = await import('./nube');
  for (const p of perfiles) {
    const tareas = await nube.misTareas(p.id).catch(() => null);
    if (!tareas) continue;
    // Lo que el niño ya hizo sin red sigue hecho aunque la base todavía no lo sepa.
    const hechas = new Set((p.tareas ?? []).filter((t) => t.hecha).map((t) => t.id));
    actualizar(p.id, { tareas: tareas.map((t) => ({ ...t, hecha: t.hecha || hechas.has(t.id) })) });
  }
}

/** Misiones que tiene el invitado. */
export const misionesInvitado = () => Object.keys(progresoDe(INVITADO).misiones).length;
/** El invitado ya jugó algo (o eligió personaje): su cara cuenta como un perfil más. */
export const invitadoUsado = () => {
  const p = progresoDe(INVITADO);
  return Boolean(p.heroe || p.pelota) || Object.keys(p.misiones).length > 0;
};

// ---------------------------------------------------------------- Códigos de grupo

export interface Codigo {
  codigo: string;
  grupo: string;
}

export const codigosRecordados = (): Codigo[] => leer(LLAVE_CODIGOS, []);

function recordarCodigo(c: Codigo) {
  escribir(LLAVE_CODIGOS, [c, ...codigosRecordados().filter((x) => x.codigo !== c.codigo)].slice(0, 6));
}

/** Letras y números del código del grupo (sin los que se confunden), como en `nuevo_codigo()`. */
export const LETRAS_CODIGO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export type Busqueda = { tipo: 'ok'; caras: Cara[] } | { tipo: 'no-existe' } | { tipo: 'espera' } | { tipo: 'sin-red' };

/** Caras del grupo de un código. El aparato lo recuerda si existe. */
export async function buscarGrupo(codigo: string): Promise<Busqueda> {
  if (!hayNube || !navigator.onLine) return { tipo: 'sin-red' };
  const nube = await import('./nube');
  const r = await nube.listaGrupo(codigo);
  if (r.tipo === 'ok' && r.caras.length) recordarCodigo({ codigo, grupo: r.caras[0].grupo });
  return r.tipo === 'ok' && !r.caras.length ? { tipo: 'no-existe' } : r;
}

/** Adelanta la descarga del cliente de Supabase cuando ya se sabe que hará falta. */
export function prepararNube() {
  if (hayNube) void import('./nube').catch(() => undefined);
}

// ---------------------------------------------------------------- PIN

async function huellaDe(sal: string, id: string, pin: string): Promise<string> {
  const datos = new TextEncoder().encode(`${sal}:${id}:${pin}`);
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', datos));
  return [...h].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function salNueva() {
  const b = crypto.getRandomValues(new Uint8Array(16));
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

/**
 * Comprueba el PIN (tres imágenes, "0" a "9" cada una). Con red pregunta a Supabase, que lleva
 * la cuenta de errores y esperas; si responde 'ok', el niño queda guardado en el aparato con la
 * huella para entrar sin red. Sin red, compara con la huella guardada.
 */
/** Contrato con el mundo 3D (mismo sitio, /mundo/): al entrar un niño se deja aquí solo su id de estudiante. */
export const LLAVE_NINO_ACTIVO = 'pc_nino_activo_v1';
export function marcarNinoActivo(id: string) {
  try {
    localStorage.setItem(LLAVE_NINO_ACTIVO, id);
  } catch {
    // Sin almacenamiento, el 3D simplemente no ve tareas.
  }
}

export async function entrarConPin(nino: Cara & { codigo: string }, pin: string): Promise<Entrada> {
  const guardado = perfilDe(nino.id);
  if (guardado?.esperaHasta && guardado.esperaHasta > Date.now()) return 'descanso';
  if (hayNube && navigator.onLine) {
    const nube = await import('./nube');
    const r = await nube.entrar(nino.codigo, nino.id, pin);
    if (r !== 'red') {
      if (r === 'ok') {
        marcarNinoActivo(nino.id);
        const sal = salNueva();
        const huella = { sal, valor: await huellaDe(sal, nino.id, pin) };
        const datos: PerfilNino = { ...guardado, id: nino.id, apodo: nino.apodo, avatar: nino.avatar, grupo: nino.grupo, cartilla: nino.cartilla ?? guardado?.cartilla, materias: nino.materias ?? guardado?.materias, codigo: nino.codigo, huella, fallos: 0, esperaHasta: undefined };
        guardar(guardado ? perfiles.map((p) => (p.id === nino.id ? datos : p)) : [...perfiles, datos]);
        // La cartilla del niño, no la que estaba cargada en el aparato (puede ser otra materia).
        void nube.traer(nino.id, cartillaDe(nino.id)).catch(() => undefined);
        void traerTareas(true);
      }
      return r;
    }
  }
  if (!guardado?.huella) return 'sin-red';
  if ((await huellaDe(guardado.huella.sal, nino.id, pin)) === guardado.huella.valor) {
    actualizar(nino.id, { fallos: 0, esperaHasta: undefined });
    marcarNinoActivo(nino.id);
    return 'ok';
  }
  const fallos = (guardado.fallos ?? 0) + 1;
  if (fallos < FALLOS_SIN_RED) {
    actualizar(nino.id, { fallos });
    return 'errado';
  }
  actualizar(nino.id, { fallos: 0, esperaHasta: Date.now() + DESCANSO_SIN_RED_MS });
  return 'descanso';
}

// ---------------------------------------------------------------- Código único del niño

/** Sigla del colegio: 3 letras sin I, L ni O (migración 032). */
export const LETRAS_SIGLA = 'ABCDEFGHJKMNPQRSTUVWXYZ';
/** Los 4 símbolos al azar del código del niño: sin vocales para que no se formen palabras (migración 032). */
export const SIMBOLOS_CODIGO_NINO = 'CDFGHJKMNPQRTVWX34679';

/** "snj-7k4p" o "SNJ7K4P" → "SNJ-7K4P"; null si no tiene la forma del código del niño. */
export function formatoCodigoNino(texto: string): string | null {
  const t = texto.toUpperCase().replace(/[\s-]/g, '');
  return /^[A-Z]{3}[A-Z0-9]{4}$/.test(t) ? `${t.slice(0, 3)}-${t.slice(3)}` : null;
}

/**
 * Entra con el código único del niño y su PIN. Con red pregunta a Supabase (que lleva la cuenta
 * de errores y esperas); si acierta, deja al niño guardado en el aparato como en `entrarConPin`.
 * Sin red no hay forma de saber quién es: 'sin-red'.
 */
export async function entrarConCodigo(codigo: string, pin: string): Promise<{ resultado: Entrada; cara?: Cara }> {
  if (!hayNube || !navigator.onLine) return { resultado: 'sin-red' };
  const nube = await import('./nube');
  const r = await nube.entrarPorCodigo(codigo, pin);
  if (r === 'red') return { resultado: 'sin-red' };
  if (r.estado !== 'ok' || !r.estudiante_id) return { resultado: r.estado === 'ok' ? 'errado' : r.estado };
  const id = r.estudiante_id;
  const cara: Cara = { id, apodo: r.apodo ?? '', avatar: r.avatar ?? '', grupo: r.grupo ?? '', cartilla: r.cartilla, materias: r.materias };
  marcarNinoActivo(id);
  const guardado = perfilDe(id);
  const sal = salNueva();
  const huella = { sal, valor: await huellaDe(sal, id, pin) };
  const datos: PerfilNino = { ...guardado, ...cara, cartilla: cara.cartilla ?? guardado?.cartilla, materias: cara.materias ?? guardado?.materias, codigo: guardado?.codigo ?? '', huella, fallos: 0, esperaHasta: undefined };
  guardar(guardado ? perfiles.map((p) => (p.id === id ? datos : p)) : [...perfiles, datos]);
  void nube.traer(id, cartillaDe(id)).catch(() => undefined);
  void traerTareas(true);
  return { resultado: 'ok', cara };
}

// ---------------------------------------------------------------- Invitado y cola

/** ¿Hay que preguntarle a este niño si el camino del invitado lo recorrió él? */
export function preguntarSiEsSuyo(id: string): boolean {
  const n = misionesInvitado();
  return n > 0 && n > (perfilDe(id)?.noEsMio ?? 0);
}

export function noEsMio(id: string) {
  actualizar(id, { noEsMio: misionesInvitado() });
}

export function sumarInvitado(id: string, misionesDeLaCartilla?: Set<string>) {
  sumarInvitadoA(id, misionesDeLaCartilla);
  guardar(perfiles.map((p) => ({ ...p, noEsMio: undefined })));
  sincronizar();
}

let subiendo: Promise<void> | null = null;

/**
 * Sube la cola a Supabase si hay algo, hay red y no se está jugando una misión (la carita de
 * cierre todavía puede sumarse al envío). Nunca avisa al niño: si falla, sigue en la cola.
 */
export function sincronizar(): Promise<void> {
  if (subiendo) return subiendo;
  const hayPelotas = Object.keys(leerPelotasPendientes()).length > 0;
  if (!hayNube || !navigator.onLine || location.pathname.startsWith('/mision/') || (!leerCola().length && !hayPelotas)) return Promise.resolve();
  subiendo = import('./nube')
    .then((n) => n.subir())
    .then(() => traerTareas(true))
    .catch(() => undefined)
    .finally(() => {
      subiendo = null;
    });
  return subiendo;
}

/**
 * "Quitar de este celular" (zona de la familia): borra al niño y su avance del aparato, no de
 * su cuenta. Si tiene juego sin subir, o el servidor no pudo soltarlo, no se quita ('pendiente')
 * para no perder nada. Con `descartar` (el adulto ya confirmó) se tira lo pendiente y se quita.
 */
export async function quitarPerfil(id: string, descartar = false): Promise<'ok' | 'pendiente'> {
  if (descartar) descartarDeCola(id);
  else {
    await sincronizar();
    if (leerCola().some((e) => e.estudiante === id)) return 'pendiente';
  }
  if (hayNube && navigator.onLine) {
    try {
      await import('./nube').then((n) => n.soltar(id));
    } catch {
      if (!descartar) return 'pendiente';
    }
  }
  guardar(perfiles.filter((p) => p.id !== id));
  quitarPelotaPendiente(id);
  olvidarProgreso(id);
  return 'ok';
}

/** Al abrir otra materia de un niño con cuenta, trae su avance de esa cartilla (sin red no pasa nada). */
const traidas = new Set<string>();
export function traerAvanceDe(id: string, cartilla: string) {
  if (id === INVITADO || !perfilDe(id) || traidas.has(`${id}/${cartilla}`)) return;
  traidas.add(`${id}/${cartilla}`);
  void import('./nube').then((nube) => nube.traer(id, cartilla)).catch(() => traidas.delete(`${id}/${cartilla}`));
}
