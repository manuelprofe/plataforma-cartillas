// Reproduce el audio de una palabra del paquete (voz nativa en inglés). Una sola voz a la vez:
// tocar otra cosa corta la anterior. No guarda nada; solo suena.
import { claveVoz } from '../claveVoz';
import { enPartes } from '../despacio';
import { frase } from '../vozAparato';
import { base } from './datos';
import { lugares, marcaEn, marcar } from './marca';
import lentas from './vozLenta.json';

/** Pausa entre pedazo y pedazo cuando se dice despacio. */
const MS_PAUSA = 260;
/** En inglés no se baja más: estirar la voz la distorsiona, y ahí lo que importa es la pronunciación. */
const velocidadLenta = (idioma: string) => (idioma.startsWith('en') ? 0.88 : 0.75);

/** Las grabaciones lentas ya vienen despacio; se bajan apenas un poco más (Manuel, 26 dic 2026), sin que se distorsionen. */
const VELOCIDAD_GRABADA_LENTA = 0.92;
const tiemposLentos = lentas.tiempos as Record<string, number[][]>;
type Lenta = { clave: string; veces: number; texto: string };

let actual: HTMLAudioElement | null = null;
let temporizador = 0;
let turno = 0;

export function detener() {
  turno += 1;
  marcar(null);
  window.clearTimeout(temporizador);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (actual) {
    actual.onended = null;
    actual.pause();
    actual = null;
  }
}

/** Suena `veces` veces seguidas; `despacio` la baja apenas (el tono se conserva): más que eso distorsiona la grabación. */
export function sonar(ruta: string | undefined, { veces = 1, despacio = false }: { veces?: number; despacio?: boolean } = {}) {
  detener();
  if (!ruta) return;
  const lenta = despacio && lentaDeRuta(ruta);
  if (lenta) return sonarLenta(lenta, () => sinGrabacionLenta(ruta, veces));
  sonarRuta(ruta, veces, despacio);
}

/** La grabación lenta no llegó (sin red, por ejemplo): se dice como antes de que existiera. */
function sinGrabacionLenta(ruta: string, veces: number) {
  detener();
  sonarRuta(ruta, veces, true);
}

function sonarRuta(ruta: string, veces: number, despacio: boolean) {
  // Cartillas sin audio grabado (matemáticas, español): "tts:es-CO:arriba" lo dice la voz del aparato.
  if (ruta.startsWith('tts:')) return hablar(ruta, veces, despacio);
  const audio = new Audio(base() + ruta);
  audio.playbackRate = despacio ? 0.88 : 1;
  actual = audio;
  let faltan = veces;
  const una = () => {
    audio.currentTime = 0;
    audio.play().catch(() => {
      // El navegador pidió un toque antes de sonar: la palabra siempre está escrita en pantalla.
    });
  };
  audio.onended = () => {
    faltan -= 1;
    if (faltan > 0) temporizador = window.setTimeout(una, 600);
  };
  una();
}

/** Dice una tras otra; si algo la interrumpe, no sigue con la que faltaba. */
export function sonarSeguido(rutas: string[]) {
  detener();
  const mio = turno;
  const paso = (k: number) => {
    const ruta = rutas[k];
    if (!ruta || mio !== turno) return;
    const sigue = () => {
      if (mio === turno) temporizador = window.setTimeout(() => paso(k + 1), 250);
    };
    if (ruta.startsWith('tts:')) {
      if (!('speechSynthesis' in window)) return;
      const [, idioma, ...resto] = ruta.split(':');
      const u = frase(resto.join(':'), idioma || 'es-CO', 0.9);
      u.onend = sigue;
      window.speechSynthesis.speak(u);
    } else {
      const audio = new Audio(base() + ruta);
      actual = audio;
      audio.onended = sigue;
      audio.play().catch(() => {});
    }
  };
  paso(0);
}

/** Dice con la voz del aparato un texto escrito como "tts:<idioma>:<texto>". Sin voz, no suena. */
function hablar(ruta: string, veces: number, despacio: boolean) {
  if (!('speechSynthesis' in window)) return;
  const [, idioma, ...resto] = ruta.split(':');
  const texto = resto.join(':');
  if (despacio) return porPartes(texto, idioma || 'es-CO');
  let faltan = veces;
  const una = () => {
    const u = frase(texto, idioma || 'es-CO', 0.9);
    u.onend = () => {
      faltan -= 1;
      if (faltan > 0) temporizador = window.setTimeout(una, 600);
    };
    window.speechSynthesis.speak(u);
  };
  una();
}

/** Grabación de una profe diciéndolo despacio, si la hay. */
function lentaDe(texto: string, idioma: string): Lenta | undefined {
  if (!idioma.startsWith('en')) return undefined;
  const clave = claveVoz(texto, 'en');
  // Una palabra suelta se oye dos veces; una frase, una.
  return tiemposLentos[clave] ? { clave, texto, veces: texto.trim().split(/\s+/).length <= 2 ? 2 : 1 } : undefined;
}

function lentaDeRuta(ruta: string) {
  if (ruta.startsWith('tts:')) {
    const [, idioma, ...resto] = ruta.split(':');
    return lentaDe(resto.join(':'), idioma);
  }
  const texto = (lentas.rutas as Record<string, string>)[ruta];
  return texto ? lentaDe(texto, 'en') : undefined;
}

function sonarLenta({ clave, veces, texto }: Lenta, siFalla: () => void, alTerminar?: () => void) {
  const mio = turno;
  const audio = new Audio(`${import.meta.env.BASE_URL}voz-lenta/en/${clave}.mp3`);
  actual = audio;
  let faltan = veces;
  const una = () => {
    if (mio !== turno) return;
    audio.playbackRate = VELOCIDAD_GRABADA_LENTA;
    audio.currentTime = 0;
    audio.play().catch(() => {
      // Si no cargó, responde `onerror`; si el navegador pidió un toque, la palabra está escrita en pantalla.
    });
  };
  const pinta = () => {
    if (mio !== turno || audio.ended || audio.error) return;
    marcar(marcaEn(texto, tiemposLentos[clave], audio.currentTime));
    requestAnimationFrame(pinta);
  };
  audio.onplaying = pinta;
  audio.onerror = () => {
    if (mio === turno) siFalla();
  };
  audio.onended = () => {
    if (mio !== turno) return;
    marcar(null);
    faltan -= 1;
    if (faltan > 0) temporizador = window.setTimeout(una, 600);
    else alTerminar?.();
  };
  una();
}

/** Dice cada pedazo y espera un momento antes del siguiente. */
function porPartes(texto: string, idioma: string, alTerminar?: () => void) {
  const mio = turno;
  const partes = enPartes(texto, idioma);
  const donde = lugares(texto, partes);
  const paso = (k: number) => {
    if (mio !== turno) return;
    if (k >= partes.length) {
      marcar(null);
      return alTerminar?.();
    }
    marcar({ texto, desde: donde[k][0], hasta: donde[k][1] });
    const u = frase(partes[k], idioma, velocidadLenta(idioma));
    u.onend = () => {
      if (mio === turno) temporizador = window.setTimeout(() => paso(k + 1), MS_PAUSA);
    };
    window.speechSynthesis.speak(u);
  };
  paso(0);
}

/** Dice despacio una o varias frases seguidas, cada una con su idioma. */
export function decirDespacio(frases: [texto: string, idioma: string][]) {
  detener();
  const mio = turno;
  const paso = (k: number) => {
    if (mio !== turno || !frases[k]) return;
    const [texto, idioma] = frases[k];
    const sigue = () => {
      temporizador = window.setTimeout(() => paso(k + 1), MS_PAUSA);
    };
    const conAparato = () => ('speechSynthesis' in window ? porPartes(texto, idioma, sigue) : sigue());
    const lenta = lentaDe(texto, idioma);
    if (lenta) sonarLenta(lenta, conAparato, sigue);
    else conAparato();
  };
  paso(0);
}
