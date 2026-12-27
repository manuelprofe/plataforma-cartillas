// La voz del aparato es el último recurso (lo grabado va primero). Cuando toca usarla, se escoge la más natural que haya.
const SIRVE = [/natural|neural/i, /google/i, /premium|enhanced|mejorada|siri/i];
const REGION: Record<string, string[]> = { es: ['es-CO', 'es-419', 'es-US', 'es-MX'], en: ['en-US', 'en-GB'] };

/** La mejor voz para ese idioma, o undefined si el aparato no tiene ninguna. */
export function mejorVoz(idioma: string, voces: SpeechSynthesisVoice[] = window.speechSynthesis.getVoices()): SpeechSynthesisVoice | undefined {
  const corto = idioma.slice(0, 2).toLowerCase();
  const puntos = (v: SpeechSynthesisVoice) => {
    const clase = SIRVE.findIndex((r) => r.test(v.name));
    const region = (REGION[corto] ?? []).indexOf(v.lang.replace('_', '-'));
    return (clase < 0 ? 0 : (SIRVE.length - clase) * 10) + (region < 0 ? 0 : 5 - region) - (/espeak/i.test(v.name) ? 50 : 0);
  };
  return voces.filter((v) => v.lang.slice(0, 2).toLowerCase() === corto).sort((a, b) => puntos(b) - puntos(a))[0];
}

/** Lo que se va a decir, ya con su idioma, su voz y su velocidad. */
export function frase(texto: string, idioma: string, velocidad: number): SpeechSynthesisUtterance {
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = idioma;
  const voz = mejorVoz(idioma);
  if (voz) u.voice = voz;
  u.rate = velocidad;
  return u;
}
