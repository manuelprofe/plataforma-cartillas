/**
 * La clave de una frase hablada: dos frases que suenan igual tienen la misma clave y por eso usan una sola grabación,
 * aunque una lleve signos, mayúsculas o comillas y la otra no. La misma cuenta está en `herramientas/voces/clave.py`
 * y en el mundo 3D (`src/game/claveVoz.ts`): si cambia aquí, cambia en los tres.
 */
const FRACCION: Record<string, string> = { '1/2': 'un medio', '1/3': 'un tercio', '1/4': 'un cuarto', '1/5': 'un quinto', '1/6': 'un sexto' };

export function normaVoz(texto: string): string {
  return texto
    .toLowerCase()
    .replace(/_{2,}|□|…|\.{3}|\bmmm\b/g, ' _ ')
    .replace(/\$\s?([\d.]+)/g, (_, n: string) => `${n.replace(/\./g, '')} pesos`)
    .replace(/(\d)\.(?=\d{3})/g, '$1')
    .replace(/(\d),(?=\d)/g, '$1¸')
    .replace(/[−–](?=\s*\d)/g, ' menos ')
    .replace(/(^|[^\d/])(1\/[2-6])(?![\d/])/g, (_, a: string, f: string) => `${a}${FRACCION[f]}`)
    .replace(/ km²/g, ' kilómetros cuadrados')
    .replace(/ cm²/g, ' centímetros cuadrados')
    .replace(/ (km|cm|mm|ml|m)(?![\p{L}\d²³])/gu, (_, u: string) => ` ${{ km: 'kilómetros', cm: 'centímetros', mm: 'milímetros', ml: 'mililitros', m: 'metros' }[u]}`)
    .replace(/\s*%/g, ' por ciento')
    .replace(/a\. m\./g, 'de la mañana')
    .replace(/p\. m\./g, 'de la tarde')
    .replace(/[^\p{L}\p{N}_¸+×÷=<>/°²³-]+/gu, ' ')
    .trim();
}

/** Huella corta de la frase (cyrb53). */
export function claveVoz(texto: string, idioma: string): string {
  const s = `${idioma.slice(0, 2)}|${normaVoz(texto)}`;
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
