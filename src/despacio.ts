// «Despacio» no es la misma voz más lenta (casi no se nota y algunas voces lo ignoran): es partir lo que se dice.
// Una palabra se oye por sílabas y al final completa («ma… ri… po… sa… mariposa»); una frase, de a pocas palabras.
// En inglés la palabra no se parte (partida se pronuncia mal): se dice completa, una pausa, y otra vez.
import { silabas } from './silabas';

/** Los pedazos que se dicen con una pausa entre uno y otro. */
export function enPartes(texto: string, idioma: string): string[] {
  const limpio = texto.replace(/\s*(?:_{2,}|□)\s*([.,;:?!]?)/g, ', mmm$1 ').replace(/^, /, '').replace(/\s+/g, ' ').trim();
  const palabras = limpio.split(' ');
  if (palabras.length <= 2 && idioma.startsWith('es') && !/\d/.test(limpio)) {
    const partes = palabras.flatMap((p) => silabas(p.replace(/[^\p{L}]/gu, ''))).filter(Boolean);
    return partes.length > 1 ? [...partes, limpio] : [limpio];
  }
  if (idioma.startsWith('en') && palabras.length <= 2) return [limpio, limpio];
  // Cada pedazo termina en un signo o, a lo sumo, en la tercera palabra. Las cortas («de», «la») no quedan al final
  // de un pedazo, ni una palabra queda sola antes de un signo.
  const cierra = (p?: string) => p !== undefined && /[.,;:?!]$/.test(p);
  const partes: string[] = [];
  let va: string[] = [];
  for (const [k, p] of palabras.entries()) {
    va.push(p);
    const sigueSola = cierra(palabras[k + 1]) || k === palabras.length - 2;
    if (cierra(p) || k === palabras.length - 1 || (va.length >= 3 && p.length > 3 && !sigueSola)) {
      partes.push(va.join(' '));
      va = [];
    }
  }
  return partes;
}
