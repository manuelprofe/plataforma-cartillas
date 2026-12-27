// Separar en sílabas: lo usan las fichas y el botón «Despacio» de las láminas y los repasos.
const FUERTES = 'aeoáéóíúàèò';
const esVocal = (c: string) => /[aeiouáéíóúü]/i.test(c);
const INSEPARABLES = new Set(['pl', 'pr', 'bl', 'br', 'tr', 'dr', 'cl', 'cr', 'gl', 'gr', 'fl', 'fr', 'kl', 'kr', 'ch', 'll', 'rr', 'qu', 'gu']); // «qu» y «gu» con u muda no se separan: blo-ques

/** Separa en sílabas una palabra en español (reglas generales; sirve para las palabras del tema). */
export function silabas(palabra: string): string[] {
  const w = palabra.toLowerCase();
  // Marca qué letras son vocales: la «u» de qu/gue/gui no cuenta; la «y» solo al final.
  const voc = [...w].map((c, i) => {
    if (c === 'u' && (w[i - 1] === 'q' || (w[i - 1] === 'g' && /[ei]/.test(w[i + 1] ?? '')))) return false;
    if (c === 'y') return i === w.length - 1;
    return esVocal(c);
  });
  // Núcleos: vocales juntas forman diptongo salvo hiato (fuerte+fuerte o débil acentuada).
  const nucleos: [number, number][] = [];
  let i = 0;
  while (i < w.length) {
    if (!voc[i]) { i++; continue; }
    let j = i;
    while (j + 1 < w.length && voc[j + 1]) {
      const a = w[j], b = w[j + 1];
      const aFuerte = FUERTES.includes(a) && !'íú'.includes(a);
      const bFuerte = FUERTES.includes(b) && !'íú'.includes(b);
      const hiato = (aFuerte && bFuerte) || 'íú'.includes(a) || 'íú'.includes(b);
      if (hiato) break;
      j++;
    }
    nucleos.push([i, j]);
    i = j + 1;
  }
  if (nucleos.length <= 1) return [palabra];
  const cortes: number[] = [];
  for (let k = 0; k < nucleos.length - 1; k++) {
    const fin = nucleos[k][1];
    const ini = nucleos[k + 1][0];
    const n = ini - fin - 1; // consonantes entre núcleos
    if (n === 0) cortes.push(ini);
    else if (n === 1) cortes.push(fin + 1);
    else {
      const ultimas = w.slice(ini - 2, ini);
      if (n === 2) cortes.push(INSEPARABLES.has(ultimas) ? ini - 2 : fin + 2);
      else if (n === 3) cortes.push(INSEPARABLES.has(ultimas) ? ini - 2 : fin + 3);
      else cortes.push(fin + 3);
    }
  }
  const partes: string[] = [];
  let desde = 0;
  for (const c of cortes) { partes.push(palabra.slice(desde, c)); desde = c; }
  partes.push(palabra.slice(desde));
  return partes;
}
