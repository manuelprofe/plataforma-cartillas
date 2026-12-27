// Qué letras están sonando (pedido de Manuel, 26 dic 2026): al oír despacio, la palabra se marca en la pantalla al ritmo de la voz.
// `sonido.ts` avisa y `PalabraQueSuena` pinta.

/** Las letras de `texto` que suenan ahora, de `desde` a `hasta` (sin incluirla). */
export type Marca = { texto: string; desde: number; hasta: number };

let marca: Marca | null = null;
const oyentes = new Set<() => void>();

export const leerMarca = () => marca;

export function alMarcar(avisa: () => void) {
  oyentes.add(avisa);
  return () => {
    oyentes.delete(avisa);
  };
}

export function marcar(nueva: Marca | null) {
  if (marca === nueva || (marca && nueva && marca.texto === nueva.texto && marca.desde === nueva.desde && marca.hasta === nueva.hasta)) return;
  marca = nueva;
  oyentes.forEach((avisa) => avisa());
}

/** Dónde queda cada pedazo dentro del texto. El que lo dice completo al final ocupa todo. */
export function lugares(texto: string, partes: string[]): [number, number][] {
  const bajo = texto.toLowerCase();
  let va = 0;
  return partes.map((p) => {
    const i = bajo.indexOf(p.toLowerCase(), va);
    if (i < 0) return [0, texto.length];
    va = i + p.length;
    return [i, va];
  });
}

/** Lo que se marca en el segundo `t` de una grabación. `tiempos` trae cuándo empieza y termina cada palabra, en milisegundos. */
export function marcaEn(texto: string, tiempos: number[][], t: number): Marca | null {
  const palabras = [...texto.matchAll(/\S+/g)];
  if (palabras.length !== tiempos.length) return null;
  const ms = t * 1000;
  const k = tiempos.findIndex(([ini, fin]) => ms >= ini && ms < fin);
  if (k < 0) return null;
  const desde = palabras[k].index;
  const largo = palabras[k][0].length;
  // Una palabra sola se va llenando letra por letra; en una frase se marca entera la que suena.
  const [ini, fin] = tiempos[k];
  const letras = palabras.length > 1 ? largo : Math.min(largo, Math.floor(((ms - ini) / (fin - ini)) * largo) + 1);
  return { texto, desde, hasta: desde + letras };
}
