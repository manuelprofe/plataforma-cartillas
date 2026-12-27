// Reproduce el audio de una palabra del paquete (voz nativa en inglés). Una sola voz a la vez:
// tocar otra cosa corta la anterior. No guarda nada; solo suena.
import { enPartes } from '../despacio';
import { frase } from '../vozAparato';
import { base } from './datos';

/** Pausa entre pedazo y pedazo cuando se dice despacio. */
const MS_PAUSA = 260;
/** En inglés no se baja más: estirar la voz la distorsiona, y ahí lo que importa es la pronunciación. */
const velocidadLenta = (idioma: string) => (idioma.startsWith('en') ? 0.88 : 0.75);

let actual: HTMLAudioElement | null = null;
let temporizador = 0;
let turno = 0;

export function detener() {
  turno += 1;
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

/** Dice cada pedazo y espera un momento antes del siguiente. */
function porPartes(texto: string, idioma: string, alTerminar?: () => void) {
  const mio = turno;
  const partes = enPartes(texto, idioma);
  const paso = (k: number) => {
    if (mio !== turno) return;
    if (k >= partes.length) return alTerminar?.();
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
  if (!('speechSynthesis' in window)) return;
  const mio = turno;
  const paso = (k: number) => {
    if (mio !== turno || !frases[k]) return;
    porPartes(frases[k][0], frases[k][1], () => (temporizador = window.setTimeout(() => paso(k + 1), MS_PAUSA)));
  };
  paso(0);
}
