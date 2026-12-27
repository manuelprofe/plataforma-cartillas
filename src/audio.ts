// Voz y efectos de sonido.
// La voz viene grabada en el paquete de la cartilla; la síntesis del navegador queda de respaldo.
import { mejorVoz } from './vozAparato';
import { traerGrabada } from './vozGrabada';
import { useSyncExternalStore } from 'react';
import { cargarEfecto, precargarEfectos, tocarEfecto } from './efectosReales';
import { AUDIO_BUM } from './pelotas';

const CLAVE_SONIDO = 'pc_sonido_v1';
let silenciado = (() => {
  try {
    return localStorage.getItem(CLAVE_SONIDO) === 'no';
  } catch {
    return false;
  }
})();
const oyentesSilencio = new Set<() => void>();

/** Indica si el sonido está apagado en este aparato. */
export const estaSilenciado = () => silenciado;

/** Enciende o apaga los sonidos de la plataforma en este aparato. */
export function fijarSilencio(apagado: boolean) {
  if (silenciado === apagado) return;
  silenciado = apagado;
  try {
    localStorage.setItem(CLAVE_SONIDO, apagado ? 'no' : 'si');
  } catch {
    // Sin almacenamiento: la preferencia dura mientras la pestaña siga abierta.
  }
  if (apagado) {
    pararAmbiente();
    callar();
  } else {
    activarAudio();
  }
  oyentesSilencio.forEach((f) => f());
}

/** Estado reactivo del silencio para botones de sonido en la interfaz. */
export function useSilencio(): boolean {
  return useSyncExternalStore(
    (f) => {
      oyentesSilencio.add(f);
      return () => oyentesSilencio.delete(f);
    },
    () => silenciado,
  );
}

let ctx: AudioContext | null = null;
let bumBuffer: AudioBuffer | null = null;
let bumCargando: Promise<AudioBuffer | null> | null = null;
let ultimoBum = 0;

/** Debe llamarse dentro de un toque del usuario para que el navegador permita sonar. */
export function activarAudio() {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    if (!silenciado) {
      void precargarEfectos(ctx);
      void cargarBum(ctx);
    }
  } catch {
    ctx = null;
  }
  if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
}

/** Devuelve el contexto de audio compartido de la plataforma, activándolo si hace falta. */
export function obtenerContextoAudio(): AudioContext | null {
  if (!ctx) activarAudio();
  else if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
  return ctx;
}

function cargarBum(c: AudioContext): Promise<AudioBuffer | null> {
  if (bumBuffer) return Promise.resolve(bumBuffer);
  if (!bumCargando) {
    bumCargando = fetch(AUDIO_BUM)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((datos) => c.decodeAudioData(datos.slice(0)))
      .then((buf) => {
        bumBuffer = buf;
        return buf;
      })
      .catch(() => {
        bumCargando = null;
        return null;
      });
  }
  return bumCargando;
}

/**
 * Reproduce el sonido "bum" de un rebote de la pelota, respetando siempre si el sonido está
 * apagado y evitando que dos rebotes muy seguidos se monten uno encima del otro.
 */
export function sonarBum() {
  if (silenciado) return;
  const ahora = performance.now();
  if (ahora - ultimoBum < 140) return;
  ultimoBum = ahora;
  if (!ctx) activarAudio();
  const c = ctx;
  if (!c || c.state !== 'running') return;
  if (bumBuffer) {
    const fuente = c.createBufferSource();
    const gan = c.createGain();
    gan.gain.value = 0.65;
    fuente.buffer = bumBuffer;
    fuente.connect(gan).connect(c.destination);
    fuente.start();
    return;
  }
  // Si todavía está cargando la grabación real, la pide y no suena nada artificial.
  void cargarBum(c);
}

export type Efecto = 'toque' | 'acierto' | 'intenta' | 'salto' | 'estrella' | 'fiesta' | 'girar' | 'volver' | 'pareja' | 'atrapar' | 'frasco';

export function sonar(efecto: Efecto) {
  if (silenciado) return;
  if (!ctx) activarAudio();
  const c = ctx;
  if (!c) return;
  switch (efecto) {
    case 'toque':
      tocarEfecto(c, 'madera', { volumen: 0.22, tono: 1.25 });
      break;
    case 'acierto':
      tocarEfecto(c, 'cuatro-do', { tono: 1, volumen: 0.5, dura: 0.5 });
      tocarEfecto(c, 'cuatro-do', { tono: 1.5, volumen: 0.5, dura: 0.5, retraso: 0.11 });
      break;
    case 'intenta':
      // Suave y amable: nunca debe sonar a error ni a regaño.
      tocarEfecto(c, 'madera', { tono: 0.75, volumen: 0.2 });
      tocarEfecto(c, 'madera', { tono: 0.65, volumen: 0.2, retraso: 0.11 });
      break;
    case 'salto':
      tocarEfecto(c, 'globo-inflar', { tono: 1.6, dura: 0.25, volumen: 0.3 });
      break;
    case 'estrella':
      tocarEfecto(c, 'calcomania', { volumen: 0.4 });
      tocarEfecto(c, 'cuatro-do', { tono: 2, volumen: 0.4 });
      break;
    case 'fiesta':
      tocarEfecto(c, 'cuatro-rasgueo', { volumen: 0.5 });
      tocarEfecto(c, 'celebran-1', { volumen: 0.5 });
      break;
    case 'girar':
      tocarEfecto(c, 'crayola', { dura: 0.15, volumen: 0.3 });
      break;
    case 'volver':
      // Muy bajo: las cartas que vuelven no suenan a error.
      tocarEfecto(c, 'crayola', { tono: 0.8, dura: 0.12, volumen: 0.12 });
      break;
    case 'pareja':
      tocarEfecto(c, 'bloque-encaja');
      tocarEfecto(c, 'cuatro-do', { tono: 1.5, retraso: 0.12 });
      break;
    case 'atrapar':
      tocarEfecto(c, 'glup', { tono: 1.2 });
      break;
    case 'frasco':
      tocarEfecto(c, 'gota');
      break;
  }
}

// ---------- Sonido de ambiente ----------
// Grabaciones reales mezcladas a volumen bajito para acompañar sin estorbar la voz.

let ambiente: { nivel: GainNode; parar: () => void } | null = null;
const NIVEL_AMBIENTE = 0.9;

/** Enciende el sonido de fondo de un territorio. Requiere que el audio ya esté activado. */
export function iniciarAmbiente(tipo: 'bosque-noche') {
  pararAmbiente();
  if (silenciado || !ctx || tipo !== 'bosque-noche') return;
  const c = ctx;
  const nivel = c.createGain();
  nivel.gain.value = 0.0001;
  nivel.gain.exponentialRampToValueAtTime(NIVEL_AMBIENTE, c.currentTime + 2);
  nivel.connect(c.destination);

  let activo = true;
  let fuenteViento: AudioBufferSourceNode | null = null;

  // Viento muy bajo en bucle continuo.
  void cargarEfecto(c, 'viento').then((bufer) => {
    if (!activo || !bufer || c.state === 'closed') return;
    try {
      const fuente = c.createBufferSource();
      fuente.buffer = bufer;
      fuente.loop = true;
      const ganViento = c.createGain();
      ganViento.gain.value = 0.12;
      fuente.connect(ganViento).connect(nivel);
      fuente.start();
      fuenteViento = fuente;
    } catch {
      // Si el contexto se cerró o falló, el ambiente queda en silencio.
    }
  });

  // Gotas y pájaros de vez en cuando sobre el mismo bus de ambiente.
  const gotas = window.setInterval(() => {
    if (!activo || c.state !== 'running' || Math.random() < 0.45) return;
    tocarEfecto(c, 'gota', {
      volumen: 0.14 + Math.random() * 0.06,
      tono: 0.85 + Math.random() * 0.3,
      destino: nivel,
    });
  }, 4500);

  const pajaros = window.setInterval(() => {
    if (!activo || c.state !== 'running' || Math.random() < 0.4) return;
    tocarEfecto(c, 'pajaros', {
      volumen: 0.12 + Math.random() * 0.05,
      tono: 0.9 + Math.random() * 0.15,
      dura: 2.2,
      destino: nivel,
    });
  }, 11000);

  ambiente = {
    nivel,
    parar: () => {
      activo = false;
      clearInterval(gotas);
      clearInterval(pajaros);
      nivel.gain.cancelScheduledValues(c.currentTime);
      nivel.gain.setTargetAtTime(0.0001, c.currentTime, 0.2);
      window.setTimeout(() => {
        if (fuenteViento) {
          try {
            fuenteViento.stop();
          } catch {
            // Ya se había detenido.
          }
          fuenteViento = null;
        }
        nivel.disconnect();
      }, 900);
    },
  };
}

export function pararAmbiente() {
  ambiente?.parar();
  ambiente = null;
}

/** Baja el ambiente mientras un personaje habla, para que se entienda la voz. */
export function atenuarAmbiente(bajo: boolean) {
  if (!ambiente || !ctx) return;
  ambiente.nivel.gain.cancelScheduledValues(ctx.currentTime);
  ambiente.nivel.gain.setTargetAtTime(bajo ? NIVEL_AMBIENTE * 0.3 : NIVEL_AMBIENTE, ctx.currentTime, 0.3);
}

let turnoVoz = 0;

// ---------- Voz grabada ----------
// El paquete de la cartilla trae la voz ya generada (herramientas/generar_voz.py): un índice
// texto → archivo por idioma. Lo que no esté en el índice se dice con la voz del navegador.

type IndiceVoz = Record<string, Record<string, string>>;
let voz: { base: string; indice: IndiceVoz } | null = null;
// Se guarda el audio comprimido (pocos KB por frase), no el decodificado: en un celular de
// gama baja el decodificado de todas las frases ocuparía decenas de MB.
const grabaciones = new Map<string, Promise<ArrayBuffer>>();
let sonando: AudioBufferSourceNode | null = null;
/** Si la grabación no está lista en este tiempo, esa frase la dice la voz del navegador. */
const MS_ESPERA_GRABACION = 1500;

// Voz de la interfaz (bienvenida, casa, videos...): frases fijas grabadas con ElevenLabs en public/voz-ui
// (herramientas/generar_voz_interfaz.py). Se consulta cuando la cartilla no trae la frase.
let vozUi: IndiceVoz | null = null;
let cargandoVozUi = false;
function cargarVozUi() {
  if (vozUi || cargandoVozUi) return;
  cargandoVozUi = true;
  fetch(`${import.meta.env.BASE_URL}voz-ui/indice.json`)
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => { if (j) vozUi = j as IndiceVoz; })
    .catch(() => undefined);
}
cargarVozUi();

/** Le dice al audio dónde está la voz grabada de la cartilla. */
export function configurarVoz(base: string, indice: IndiceVoz | undefined) {
  voz = indice ? { base, indice } : null;
  grabaciones.clear();
}

function grabacion(url: string): Promise<ArrayBuffer> {
  let g = grabaciones.get(url);
  if (!g) {
    g = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)));
    grabaciones.set(url, g);
    // Si falló (sin red y sin guardar todavía), que se pueda volver a intentar después.
    g.catch(() => grabaciones.delete(url));
  }
  return g;
}

// El navegador puede pausar el audio (llamada, cambio de app, pestaña en segundo plano):
// se reanuda al volver y con cualquier toque.
function reanudar() {
  if (ctx && ctx.state !== 'running') void ctx.resume().catch(() => {});
}
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', reanudar, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => !document.hidden && reanudar());
}

function pararGrabacion() {
  if (!sonando) return;
  sonando.onended = null;
  try {
    sonando.stop();
  } catch {
    // Ya había terminado.
  }
  sonando = null;
}

/** Decodifica y suena unos datos de audio en `c`; si no llegan a tiempo o fallan, corre `respaldo`. */
function sonarDatos(
  datosPromesa: Promise<ArrayBuffer | null>,
  c: AudioContext,
  turno: number,
  respaldo: () => void,
  alTerminar?: () => void,
) {
  let resuelto = false;
  const alFallar = () => {
    if (resuelto || turno !== turnoVoz) return;
    resuelto = true;
    respaldo();
  };
  const plazo = window.setTimeout(alFallar, MS_ESPERA_GRABACION);
  // Se intenta reanudar en paralelo mientras llegan los datos para no perder el gesto del usuario.
  const reanudar = c.state === 'running' ? null : c.resume().catch(() => undefined);
  datosPromesa
    .then((datos) => {
      if (!datos) return Promise.reject(new Error('sin datos'));
      return Promise.all([datos, reanudar]);
    })
    // decodeAudioData se queda con los datos que recibe: se le pasa una copia.
    .then(([datos]) => c.decodeAudioData(datos.slice(0)))
    .then((bufer) => {
      clearTimeout(plazo);
      if (resuelto || turno !== turnoVoz) return;
      if (c.state !== 'running') {
        alFallar();
        return;
      }
      resuelto = true;
      const fuente = c.createBufferSource();
      fuente.buffer = bufer;
      fuente.connect(c.destination);
      fuente.onended = () => {
        if (sonando === fuente) sonando = null;
        if (turno === turnoVoz) alTerminar?.();
      };
      sonando = fuente;
      fuente.start();
    })
    .catch(() => {
      clearTimeout(plazo);
      alFallar();
    });
}

/**
 * Dice un texto. `alTerminar` se llama cuando termina de sonar, solo si nada lo interrumpió
 * (si no hay voz disponible, se llama enseguida para no trancar el juego).
 */
export function decir(texto: string, idioma: string, alTerminar?: () => void) {
  const turno = ++turnoVoz;
  pararGrabacion();
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (silenciado) {
    if (alTerminar) window.setTimeout(() => turno === turnoVoz && alTerminar(), 0);
    return;
  }
  // Pantallas a las que se llega sin pasar por "Jugar" (la de la familia): se intenta aquí.
  if (!ctx) activarAudio();
  const c = ctx;
  const respaldo = () => {
    if (turno !== turnoVoz) return;
    decirConNavegador(texto, idioma, turno, alTerminar);
  };
  if (!c) {
    respaldo();
    return;
  }
  const clave = texto.trim();
  let base = voz?.base ?? '';
  let archivo = voz?.indice[idioma.slice(0, 2)]?.[clave];
  if (!archivo) {
    archivo = vozUi?.[idioma.slice(0, 2)]?.[clave];
    if (archivo) base = `${import.meta.env.BASE_URL}voz-ui/`;
  }
  const datosPromesa: Promise<ArrayBuffer | null> = archivo
    ? grabacion(base + archivo)
    : traerGrabada(texto, idioma).then((blob) => (blob ? blob.arrayBuffer() : null));
  sonarDatos(datosPromesa, c, turno, respaldo, alTerminar);
}

function decirConNavegador(texto: string, idioma: string, turno: number, alTerminar?: () => void) {
  if (!('speechSynthesis' in window)) {
    alTerminar?.();
    return;
  }
  const sint = window.speechSynthesis;
  const frase = new SpeechSynthesisUtterance(texto);
  const vozNavegador = mejorVoz(idioma);
  if (vozNavegador) frase.voice = vozNavegador;
  frase.lang = idioma;
  frase.rate = 0.82;
  frase.pitch = 1.1;
  if (alTerminar) {
    frase.onend = () => turno === turnoVoz && alTerminar();
    // Sin voz disponible el navegador avisa con error: se sigue igual para no trancar el juego.
    frase.onerror = (e) => e.error !== 'interrupted' && e.error !== 'canceled' && turno === turnoVoz && alTerminar();
  }
  sint.speak(frase);
}

export function callar() {
  turnoVoz++;
  pararGrabacion();
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}
