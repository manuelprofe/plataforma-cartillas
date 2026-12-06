// Reproduce el audio de una palabra del paquete (voz nativa en inglés). Una sola voz a la vez:
// tocar otra cosa corta la anterior. No guarda nada; solo suena.
import { base } from './datos';
let actual = null;
let temporizador = 0;
export function detener() {
    window.clearTimeout(temporizador);
    if ('speechSynthesis' in window)
        window.speechSynthesis.cancel();
    if (actual) {
        actual.onended = null;
        actual.pause();
        actual = null;
    }
}
/** Suena `veces` veces seguidas; `despacio` baja la velocidad (el tono se conserva). */
export function sonar(ruta, { veces = 1, despacio = false } = {}) {
    detener();
    if (!ruta)
        return;
    // Cartillas sin audio grabado (matemáticas, español): "tts:es-CO:arriba" lo dice la voz del aparato.
    if (ruta.startsWith('tts:'))
        return hablar(ruta, veces, despacio);
    const audio = new Audio(base() + ruta);
    audio.playbackRate = despacio ? 0.7 : 1;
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
        if (faltan > 0)
            temporizador = window.setTimeout(una, 600);
    };
    una();
}
/** Dice con la voz del aparato un texto escrito como "tts:<idioma>:<texto>". Sin voz, no suena. */
function hablar(ruta, veces, despacio) {
    if (!('speechSynthesis' in window))
        return;
    const [, idioma, ...resto] = ruta.split(':');
    const texto = resto.join(':');
    let faltan = veces;
    const una = () => {
        const u = new SpeechSynthesisUtterance(texto);
        u.lang = idioma || 'es-CO';
        u.rate = despacio ? 0.7 : 0.9;
        u.onend = () => {
            faltan -= 1;
            if (faltan > 0)
                temporizador = window.setTimeout(una, 600);
        };
        window.speechSynthesis.speak(u);
    };
    una();
}
