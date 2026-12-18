// Puente único entre la casa del estudiante (/familia), las tareas juego y los juegos.
// Abre los juegos locales de App.tsx; las tareas con juego 3D (motor 'juego3d', migración 028) abren
// el mundo 3D en /mundo/, donde el propio juego lee las tareas pendientes del niño con la sesión que
// comparte este sitio (pc_aparato_v1 + pc_nino_activo_v1) y registra el resultado. Las demás tareas
// con items siguen mostrando "Muy pronto" mientras URL_JUEGO_3D sea null.
import { juegosAbiertos } from '../entrada/Quien';
import { cartillaDe } from '../perfiles';
import { INVITADO } from '../progreso';

/** Dirección del juego 3D. Cuando la plataforma lo publique será '/juego3d/'. */
export const URL_JUEGO_3D: string | null = null;

/** El mundo 3D publicado dentro de este sitio. Solo lo abren las tareas con motor 'juego3d'. */
export const URL_MUNDO_TAREAS = '/mundo/';

/** El 3D solo lee `?modo=normal` y `?galeria=1`: no necesita nada en la URL (y nunca el apodo del niño). */
export const esTarea3DDelDocente = (tarea: Pick<TareaPuente, 'motor'>) => tarea.motor === 'juego3d';

export interface NinoPuente {
  id: string;
  /** Grado numérico (0 = transición, 1..5 = primaria). Si se omite se deduce de la cartilla del grupo. */
  grado?: number | null;
  /** Cartilla activa del grupo o del niño, como respaldo para deducir el grado. */
  cartillaId?: string | null;
}

export interface TareaPuente {
  id: string;
  titulo?: string;
  materia?: string;
  cartillaId?: string | null;
  misionId?: string | null;
  motor?: string;
  items?: string[];
}

export type ResultadoPuente =
  | { tipo: 'juego-3d'; url: string }
  | { tipo: 'juego-local' }
  | { tipo: 'mision-local'; misionId: string }
  | { tipo: 'cerrado' }
  | { tipo: 'muy-pronto' };

export const TITULO_JUEGOS_CERRADOS = 'Los juegos se están terminando';

export const TEXTO_JUEGOS_CERRADOS =
  'Goma y sus amigos están pintando los mapas nuevos y armando los juegos de cada grado, y muy pronto los podrás jugar con tu profe en el colegio.';

export const puedeAbrirJuegos = (): boolean => juegosAbiertos();

function idNino(nino: NinoPuente | string): string {
  const crudo = typeof nino === 'string' ? nino : nino.id;
  return crudo || INVITADO;
}

/** Deduce el grado numérico (0 = transición, 1..5) desde el id o etiqueta de una cartilla. */
export function gradoDeCartilla(cartillaId?: string | null, gradoTexto?: string | number | null): number | null {
  if (typeof gradoTexto === 'number' && Number.isInteger(gradoTexto) && gradoTexto >= 0 && gradoTexto <= 5) {
    return gradoTexto;
  }
  if (cartillaId) {
    const m = /-(\d+)$/.exec(cartillaId.trim());
    if (m) {
      const n = Number(m[1]);
      if (n >= 0 && n <= 5) return n;
    }
  }
  if (typeof gradoTexto === 'string') {
    const limpio = gradoTexto.trim().toLowerCase();
    if (limpio.startsWith('t')) return 0;
    const d = /[0-5]/.exec(limpio);
    if (d) return Number(d[0]);
  }
  return null;
}

function gradoNino(nino: NinoPuente | string, cartillaFallback?: string | null): number | null {
  if (typeof nino !== 'string') {
    if (typeof nino.grado === 'number' && Number.isInteger(nino.grado) && nino.grado >= 0 && nino.grado <= 5) {
      return nino.grado;
    }
    const porProp = gradoDeCartilla(nino.cartillaId);
    if (porProp !== null) return porProp;
  }
  const id = idNino(nino);
  const deGrupo = id !== INVITADO ? gradoDeCartilla(cartillaDe(id)) : null;
  if (deGrupo !== null) return deGrupo;
  return gradoDeCartilla(cartillaFallback);
}

/** Construye la URL del juego 3D principal con solo el id interno del niño y su grado (nunca el apodo). */
export function urlJuegoPrincipal3D(nino: NinoPuente | string): string | null {
  if (!URL_JUEGO_3D) return null;
  const params = new URLSearchParams({ nino: idNino(nino) });
  const grado = gradoNino(nino);
  if (grado !== null) params.set('grado', String(grado));
  return `${URL_JUEGO_3D}?${params.toString()}`;
}

/** Construye la URL del juego 3D para una tarea (nino, grado y tarea; los ítems nunca viajan en la URL). */
export function urlTareaJuego3D(tarea: TareaPuente, nino: NinoPuente | string): string | null {
  if (!URL_JUEGO_3D) return null;
  const params = new URLSearchParams({ nino: idNino(nino) });
  const grado = gradoNino(nino, tarea.cartillaId);
  if (grado !== null) params.set('grado', String(grado));
  params.set('tarea', tarea.id);
  return `${URL_JUEGO_3D}?${params.toString()}`;
}

/**
 * Abre el juego principal del niño:
 * - Si los juegos están cerrados (JUEGOS_PUBLICOS = false y sin ?vista-previa=1), avisa con Goma.
 * - Si URL_JUEGO_3D existe, navega a `${URL_JUEGO_3D}?nino=<id>`.
 * - Si no, delega al juego local actual (`onJuegoLocal` de App.tsx).
 */
export function abrirJuegoPrincipal(
  nino: NinoPuente | string,
  opciones?: {
    onJuegoLocal?: () => void;
    onCerrado?: () => void;
  },
): ResultadoPuente {
  if (!puedeAbrirJuegos()) {
    opciones?.onCerrado?.();
    return { tipo: 'cerrado' };
  }
  const url = urlJuegoPrincipal3D(nino);
  if (url) {
    location.assign(url);
    return { tipo: 'juego-3d', url };
  }
  opciones?.onJuegoLocal?.();
  return { tipo: 'juego-local' };
}

export interface MisionEnCurso {
  misionId: string;
  cartillaId: string;
  titulo?: string;
  guardadaEn: string;
}

const claveMisionEnCurso = (estudianteId: string) =>
  `cuaderno.nino.${estudianteId || INVITADO}.misionEnCurso`;

export function leerMisionEnCurso(estudianteId: string): MisionEnCurso | null {
  try {
    const crudo = localStorage.getItem(claveMisionEnCurso(estudianteId));
    if (!crudo) return null;
    const dato = JSON.parse(crudo) as Partial<MisionEnCurso>;
    if (typeof dato.misionId === 'string' && typeof dato.cartillaId === 'string') {
      return {
        misionId: dato.misionId,
        cartillaId: dato.cartillaId,
        titulo: typeof dato.titulo === 'string' ? dato.titulo : undefined,
        guardadaEn: typeof dato.guardadaEn === 'string' ? dato.guardadaEn : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function guardarMisionEnCurso(
  estudianteId: string,
  mision: Omit<MisionEnCurso, 'guardadaEn'>,
): void {
  try {
    localStorage.setItem(
      claveMisionEnCurso(estudianteId),
      JSON.stringify({ ...mision, guardadaEn: new Date().toISOString() }),
    );
  } catch {
    /* sin almacenamiento local */
  }
}

export function limpiarMisionEnCurso(estudianteId: string, misionId?: string): void {
  try {
    if (misionId) {
      const actual = leerMisionEnCurso(estudianteId);
      if (actual && actual.misionId !== misionId) return;
    }
    localStorage.removeItem(claveMisionEnCurso(estudianteId));
  } catch {
    /* sin almacenamiento local */
  }
}

/**
 * Busca la última misión que el niño dejó a medias según el progreso local:
 * 1) Una misión en curso guardada al entrar sin terminarla en esta cartilla.
 * 2) El destino elegido en progreso local que todavía no esté completado.
 */
export function misionParaContinuar(
  estudianteId: string,
  cartillaId: string,
  misionesCartilla: readonly { id: string; titulo: string }[],
  progreso: { destino?: string; misiones: Record<string, unknown> },
): { id: string; titulo: string } | null {
  const guardada = leerMisionEnCurso(estudianteId);
  if (guardada && guardada.cartillaId === cartillaId) {
    const encontrada = misionesCartilla.find((m) => m.id === guardada.misionId);
    if (encontrada) return { id: encontrada.id, titulo: encontrada.titulo };
  }
  if (progreso.destino && !progreso.misiones[progreso.destino]) {
    const destino = misionesCartilla.find((m) => m.id === progreso.destino);
    if (destino) return { id: destino.id, titulo: destino.titulo };
  }
  return null;
}

/**
 * Abre la última misión que el niño dejó a medias o, si no hay ninguna, el juego principal.
 */
export function abrirJuegoOContinuar(
  nino: NinoPuente | string,
  misionPendiente: { id: string; titulo?: string } | null,
  opciones?: {
    onContinuarMision?: (misionId: string) => void;
    onJuegoLocal?: () => void;
    onCerrado?: () => void;
  },
): ResultadoPuente {
  if (!puedeAbrirJuegos()) {
    opciones?.onCerrado?.();
    return { tipo: 'cerrado' };
  }
  if (misionPendiente) {
    const url = urlJuegoPrincipal3D(nino);
    if (url) {
      const separador = url.includes('?') ? '&' : '?';
      const urlConMision = `${url}${separador}mision=${encodeURIComponent(misionPendiente.id)}`;
      location.assign(urlConMision);
      return { tipo: 'juego-3d', url: urlConMision };
    }
    if (opciones?.onContinuarMision) {
      opciones.onContinuarMision(misionPendiente.id);
      return { tipo: 'mision-local', misionId: misionPendiente.id };
    }
  }
  return abrirJuegoPrincipal(nino, opciones);
}

/**
 * Abre una tarea juego:
 * - Si trae `misionId`, abre la misión local como hoy (respetando juegosAbiertos).
 * - Si trae `motor` e `items` y existe `URL_JUEGO_3D`, navega a `${URL_JUEGO_3D}?nino=<id>&tarea=<id-tarea>`.
 * - Si todavía no existe el juego 3D, abre la vista amable "Muy pronto" con voz de Goma.
 */
export function abrirTareaJuego(
  tarea: TareaPuente,
  nino: NinoPuente | string,
  opciones?: {
    onMisionLocal?: (misionId: string, tareaId: string) => void;
    onMuyPronto?: (tarea: TareaPuente) => void;
    onCerrado?: () => void;
  },
): ResultadoPuente {
  if (tarea.misionId) {
    if (!puedeAbrirJuegos()) {
      opciones?.onCerrado?.();
      return { tipo: 'cerrado' };
    }
    opciones?.onMisionLocal?.(tarea.misionId, tarea.id);
    return { tipo: 'mision-local', misionId: tarea.misionId };
  }

  // Tarea que dejó el docente con un juego del mundo 3D: se abre /mundo/ y el 3D muestra el reto.
  if (esTarea3DDelDocente(tarea)) {
    if (!puedeAbrirJuegos()) {
      opciones?.onCerrado?.();
      return { tipo: 'cerrado' };
    }
    location.assign(URL_MUNDO_TAREAS);
    return { tipo: 'juego-3d', url: URL_MUNDO_TAREAS };
  }

  const esTarea3D = Boolean(tarea.motor && Array.isArray(tarea.items));
  if (esTarea3D && URL_JUEGO_3D) {
    if (!puedeAbrirJuegos()) {
      opciones?.onCerrado?.();
      return { tipo: 'cerrado' };
    }
    const url = urlTareaJuego3D(tarea, nino);
    if (url) {
      location.assign(url);
      return { tipo: 'juego-3d', url };
    }
  }

  opciones?.onMuyPronto?.(tarea);
  return { tipo: 'muy-pronto' };
}

/** Ruta de regreso a la casa del niño celebrando una tarea recién completada. */
export function rutaRegresoTareaHecha(tareaId: string): string {
  const params = new URLSearchParams({ 'tarea-hecha': tareaId });
  return `/familia?${params.toString()}`;
}

/** Lee `?tarea-hecha=<id>` de la URL actual y limpia el parámetro sin recargar la página. */
export function leerYLimpiarTareaHecha(): string | null {
  try {
    const params = new URLSearchParams(location.search);
    const id = params.get('tarea-hecha')?.trim();
    if (!id) return null;
    params.delete('tarea-hecha');
    const restante = params.toString();
    const nuevaUrl = `${location.pathname}${restante ? `?${restante}` : ''}${location.hash}`;
    history.replaceState(history.state, '', nuevaUrl);
    return id;
  } catch {
    return null;
  }
}
