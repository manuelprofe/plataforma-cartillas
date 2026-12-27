// Reproductor liviano de efectos de sonido reales (archivos .mp3 en public/sonidos/).
// Cada grabación se descarga y decodifica una sola vez bajo demanda; si falla, se queda en silencio
// sin dañar la pantalla ni el juego.

/** Lista exacta de grabaciones reales que usa la plataforma (public/sonidos/<nombre>.mp3). */
export const EFECTOS = [
  'bloque-encaja',
  'calcomania',
  'campana-escuela',
  'celebran-1',
  'crayola',
  'cuatro-do',
  'cuatro-rasgueo',
  'globo-inflar',
  'glup',
  'gota',
  'impulso',
  'madera',
  'ninos-celebran',
  'pajaros',
  'pasa',
  'viento',
] as const;

export type NombreEfecto = (typeof EFECTOS)[number];

export interface OpcionesEfecto {
  /** Volumen entre 0 y 1. Por defecto 0,5. */
  volumen?: number;
  /** Tono y velocidad de reproducción (`playbackRate`). Por defecto 1. */
  tono?: number;
  /** Segundo inicial dentro de la grabación. Por defecto 0. */
  desde?: number;
  /** Duración máxima en segundos reales; si se omite, suena hasta el final. */
  dura?: number;
  /** Espera en segundos antes de arrancar. Por defecto 0. */
  retraso?: number;
  /** Nodo de salida; si se omite, sale directo a `ctx.destination`. */
  destino?: AudioNode;
}

const SALIDA_SUAVE_SEG = 0.03;

const buffers = new Map<NombreEfecto, AudioBuffer>();
const enCurso = new Map<NombreEfecto, Promise<AudioBuffer | null>>();

/** Carga y decodifica una grabación una sola vez; devuelve `null` si no está disponible. */
export function cargarEfecto(ctx: AudioContext, nombre: NombreEfecto): Promise<AudioBuffer | null> {
  const listo = buffers.get(nombre);
  if (listo) return Promise.resolve(listo);
  if (ctx.state === 'closed') return Promise.resolve(null);

  const existente = enCurso.get(nombre);
  if (existente) return existente;

  const url = `${import.meta.env.BASE_URL}sonidos/${nombre}.mp3`;
  const promesa = fetch(url)
    .then((respuesta) => (respuesta.ok ? respuesta.arrayBuffer() : Promise.reject(respuesta.status)))
    .then((datos) => ctx.decodeAudioData(datos))
    .then((bufer) => {
      buffers.set(nombre, bufer);
      return bufer;
    })
    .catch(() => null);

  enCurso.set(nombre, promesa);
  return promesa;
}

/** Precarga todas las grabaciones de la plataforma sin bloquear la interfaz. */
export function precargarEfectos(ctx: AudioContext): Promise<void> {
  return Promise.all(EFECTOS.map((nombre) => cargarEfecto(ctx, nombre))).then(() => undefined);
}

function reproducirBuffer(ctx: AudioContext, bufer: AudioBuffer, opciones: OpcionesEfecto): void {
  try {
    const volumen = Math.max(0, opciones.volumen ?? 0.5);
    if (volumen <= 0) return;

    const tono = Math.max(0.05, opciones.tono ?? 1);
    const desde = Math.min(Math.max(0, opciones.desde ?? 0), Math.max(0, bufer.duration - 0.005));
    const restanteReal = Math.max(0, (bufer.duration - desde) / tono);
    const duracionReal =
      opciones.dura !== undefined ? Math.min(Math.max(0, opciones.dura), restanteReal) : restanteReal;
    if (duracionReal <= 0.005) return;

    const retraso = Math.max(0, opciones.retraso ?? 0);
    const tInicio = ctx.currentTime + retraso;
    const tFin = tInicio + duracionReal;
    const salida = Math.min(SALIDA_SUAVE_SEG, duracionReal * 0.5);
    const tInicioSalida = Math.max(tInicio, tFin - salida);

    const fuente = ctx.createBufferSource();
    fuente.buffer = bufer;
    fuente.playbackRate.value = tono;

    const gan = ctx.createGain();
    gan.gain.setValueAtTime(volumen, tInicio);
    gan.gain.setValueAtTime(volumen, tInicioSalida);
    gan.gain.linearRampToValueAtTime(0, tFin);

    fuente.connect(gan).connect(opciones.destino ?? ctx.destination);
    fuente.start(tInicio, desde);
    // Se detiene un instante después de llegar a cero para no generar chasquidos.
    fuente.stop(tFin + 0.005);
  } catch {
    // Si falla la reproducción, sigue en silencio sin romper nada.
  }
}

/**
 * Reproduce un efecto real con salida suave de 30 ms para evitar chasquidos al cortar.
 * Si todavía no se ha cargado, lo descarga en el momento y suena al quedar listo.
 */
export function tocarEfecto(
  ctx: AudioContext,
  nombre: NombreEfecto,
  opciones: OpcionesEfecto = {},
): void {
  if (ctx.state === 'closed') return;
  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  const listo = buffers.get(nombre);
  if (listo) {
    reproducirBuffer(ctx, listo, opciones);
    return;
  }

  void cargarEfecto(ctx, nombre).then((bufer) => {
    if (!bufer || ctx.state === 'closed') return;
    reproducirBuffer(ctx, bufer, opciones);
  });
}
