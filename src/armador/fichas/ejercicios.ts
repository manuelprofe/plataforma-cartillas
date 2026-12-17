// Ejercicios de texto del armador: comparar, descomponer, incógnitas, dobles y mitades, sílabas, mayúsculas y vocabulario.
// Se dibujan con un solo pintor (pdf.ts) y salen del tema y del grado: el rango y la dificultad suben con el grado.
import type { ContextoTema, FichaEjercicios, ItemEjercicio, OpcionesFicha } from './tipos';

type Azar = () => number;
const ent = (az: Azar, a: number, b: number) => a + Math.floor(az() * (b - a + 1));
const mezclar = <T,>(l: readonly T[], az: Azar): T[] => {
  const r = [...l];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(az() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};

// ---------------------------------------------------------------- Sílabas (español)
const FUERTES = 'aeoáéóíúàèò';
const esVocal = (c: string) => /[aeiouáéíóúü]/i.test(c);
const INSEPARABLES = new Set(['pl', 'pr', 'bl', 'br', 'tr', 'dr', 'cl', 'cr', 'gl', 'gr', 'fl', 'fr', 'kl', 'kr', 'ch', 'll', 'rr']);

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

// ---------------------------------------------------------------- Palabras del tema
function palabrasDelTema(ctx: ContextoTema, az: Azar, cuantas: number, ing: boolean): { es: string; en: string }[] {
  const base = ctx.palabras
    .map((p) => ({ es: (p.es ?? '').trim().toLowerCase(), en: (p.en ?? '').trim().toLowerCase() }))
    .filter((p) => (ing ? p.es && p.en : p.es) && !/\s/.test(ing ? p.en : p.es) && (ing ? p.en : p.es).length >= 3 && !/[^a-záéíóúüñ]/.test(ing ? p.en : p.es));
  const unicas = [...new Map(base.map((p) => [ing ? p.en : p.es, p])).values()];
  if (unicas.length >= cuantas) return mezclar(unicas, az).slice(0, cuantas);
  const respaldo = ['casa', 'mesa', 'luna', 'sol', 'gato', 'perro', 'flor', 'libro', 'pelota', 'mariposa', 'ventana', 'zapato', 'escuela', 'camino', 'manzana', 'ratón', 'plátano', 'cuaderno', 'montaña', 'estrella']
    .map((es) => ({ es, en: '' }))
    .filter((p) => !unicas.some((u) => u.es === p.es));
  return [...unicas, ...mezclar(respaldo, az)].slice(0, cuantas);
}

// ---------------------------------------------------------------- Generadores
function base(ctx: ContextoTema, op: OpcionesFicha, titulo: string, consigna: string): Omit<FichaEjercicios, 'tipo' | 'ejercicios' | 'columnas'> {
  return {
    titulo,
    consigna,
    materia: ctx.materia,
    gradoNombre: ctx.gradoNombre,
    tituloTema: ctx.tituloTema,
    personajeRuta: undefined as unknown as string,
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
  };
}

export function generarEjercicios(
  tipo: FichaEjercicios['tipo'],
  ctx: ContextoTema,
  op: OpcionesFicha,
  azar: Azar,
  personajeRuta: string,
): FichaEjercicios {
  const n = Math.max(4, Math.min(30, op.cantidad || 12));
  const g = ctx.grado;
  const tope = g === 0 ? 10 : g === 1 ? 20 : g === 2 ? 99 : g === 3 ? 999 : 9999;
  const cabeza = (titulo: string, consigna: string) => ({ ...base(ctx, op, titulo, consigna), personajeRuta });
  const items: ItemEjercicio[] = [];
  const vistos = new Set<string>();
  const nuevo = (k: string) => (vistos.has(k) ? false : (vistos.add(k), true));
  let pista: string | undefined;
  let titulo = '';
  let consigna = '';
  let columnas: 1 | 2 = 2;

  if (tipo === 'comparar-numeros') {
    const max = op.rangoMax > 20 && g >= 2 ? Math.min(tope, Math.max(op.rangoMax, g >= 3 ? 999 : 99)) : Math.max(10, Math.min(tope, op.rangoMax));
    for (let t = 0; t < n * 30 && items.length < n; t++) {
      const a = ent(azar, 0, max);
      const b = azar() < 0.15 ? a : g >= 2 && azar() < 0.5 ? Math.max(0, Math.min(max, a + ent(azar, -9, 9))) : ent(azar, 0, max);
      if (!nuevo(`${a}_${b}`)) continue;
      items.push({ partes: [String(a), null, String(b)], respuestas: [a < b ? '<' : a > b ? '>' : '='], hueco: 'caja' });
    }
    titulo = `Comparamos números hasta ${max}`;
    consigna = 'Escribe en cada cuadro el signo que corresponde: < (menor que), > (mayor que) o = (igual).';
    pista = 'La boca del signo siempre se abre hacia el número mayor.';
  } else if (tipo === 'descomponer') {
    const tres = g >= 3;
    for (let t = 0; t < n * 30 && items.length < n; t++) {
      const x = tres ? ent(azar, 100, Math.min(tope, 999)) : ent(azar, 11, Math.min(tope === 10 ? 20 : tope, 99));
      if (!nuevo(String(x))) continue;
      if (tres) items.push({ partes: [`${x} =`, null, 'centenas', null, 'decenas', null, 'unidades'], respuestas: [String(Math.floor(x / 100)), String(Math.floor(x / 10) % 10), String(x % 10)], hueco: 'caja' });
      else items.push({ partes: [`${x} =`, null, 'decenas', null, 'unidades'], respuestas: [String(Math.floor(x / 10)), String(x % 10)], hueco: 'caja' });
    }
    titulo = tres ? 'Descomponemos números de tres cifras' : 'Descomponemos en decenas y unidades';
    consigna = tres ? 'Escribe cuántas centenas, decenas y unidades tiene cada número.' : 'Escribe cuántas decenas y cuántas unidades tiene cada número.';
    columnas = tres ? 1 : 2;
  } else if (tipo === 'incognita') {
    const mul = op.operacion === 'multiplicacion' || op.operacion === 'division';
    const max = Math.max(10, Math.min(99, op.rangoMax));
    for (let t = 0; t < n * 40 && items.length < n; t++) {
      if (mul) {
        const a = ent(azar, 2, g >= 3 ? 9 : 5);
        const b = ent(azar, 1, 10);
        if (!nuevo(`m${a}_${b}`)) continue;
        items.push(azar() < 0.5
          ? { partes: [`${a} ×`, null, `= ${a * b}`], respuestas: [String(b)], hueco: 'caja' }
          : { partes: [null, `× ${a} = ${a * b}`], respuestas: [String(b)], hueco: 'caja' });
      } else {
        const a = ent(azar, 1, Math.max(2, Math.floor(max / 2)));
        const b = ent(azar, 1, Math.max(2, max - a));
        const c = a + b;
        if (!nuevo(`s${a}_${b}`)) continue;
        const f = ent(azar, 0, 3);
        items.push(
          f === 0 ? { partes: [`${a} +`, null, `= ${c}`], respuestas: [String(b)], hueco: 'caja' }
          : f === 1 ? { partes: [null, `+ ${b} = ${c}`], respuestas: [String(a)], hueco: 'caja' }
          : f === 2 ? { partes: [`${c} −`, null, `= ${b}`], respuestas: [String(a)], hueco: 'caja' }
          : { partes: [null, `− ${a} = ${b}`], respuestas: [String(c)], hueco: 'caja' },
        );
      }
    }
    titulo = mul ? 'Buscamos el factor que falta' : 'Buscamos el número que falta';
    consigna = 'Escribe en el cuadro el número que hace verdadera cada igualdad.';
  } else if (tipo === 'doble-mitad') {
    const max = Math.max(5, Math.min(50, g <= 1 ? 10 : g === 2 ? 30 : 50));
    for (let t = 0; t < n * 30 && items.length < n; t++) {
      const k = ent(azar, 0, g >= 3 ? 2 : 1);
      if (k === 0) { const x = ent(azar, 1, max); if (!nuevo(`d${x}`)) continue; items.push({ partes: [`El doble de ${x} es`, null], respuestas: [String(x * 2)], hueco: 'caja' }); }
      else if (k === 1) { const x = ent(azar, 1, Math.floor(max)) * 2; if (!nuevo(`h${x}`)) continue; items.push({ partes: [`La mitad de ${x} es`, null], respuestas: [String(x / 2)], hueco: 'caja' }); }
      else { const x = ent(azar, 1, 12); if (!nuevo(`t${x}`)) continue; items.push({ partes: [`El triple de ${x} es`, null], respuestas: [String(x * 3)], hueco: 'caja' }); }
    }
    titulo = 'Dobles y mitades';
    consigna = 'Piensa y escribe la respuesta en el cuadro. Puedes dibujar o usar objetos para comprobar.';
  } else if (tipo === 'contar-silabas') {
    for (const p of palabrasDelTema(ctx, azar, n, false)) {
      items.push({ partes: [p.es, '→', null, 'sílabas'], respuestas: [String(silabas(p.es).length)], hueco: 'caja' });
    }
    titulo = 'Contamos las sílabas';
    consigna = 'Da una palmada por cada sílaba y escribe cuántas tiene cada palabra.';
  } else if (tipo === 'separar-silabas') {
    for (const p of palabrasDelTema(ctx, azar, n, false)) {
      const s = silabas(p.es);
      if (s.length < 2) continue;
      const partes: (string | null)[] = [`${p.es} →`];
      s.forEach((_, i) => { if (i) partes.push('-'); partes.push(null); });
      items.push({ partes, respuestas: s, hueco: 'linea' });
    }
    titulo = 'Separamos en sílabas';
    consigna = 'Separa cada palabra en sílabas y escribe cada una en su línea.';
    columnas = 1;
  } else if (tipo === 'mayusculas') {
    for (const p of palabrasDelTema(ctx, azar, n, false)) {
      const mayus = azar() < 0.5;
      items.push(mayus
        ? { partes: [p.es, '→', null], respuestas: [p.es.toUpperCase()], hueco: 'linea' }
        : { partes: [p.es.toUpperCase(), '→', null], respuestas: [p.es], hueco: 'linea' });
    }
    titulo = 'Mayúsculas y minúsculas';
    consigna = 'Escribe cada palabra con el otro tipo de letra: las minúsculas en MAYÚSCULA y las MAYÚSCULAS en minúscula.';
  } else {
    // traducir (inglés)
    for (const p of palabrasDelTema(ctx, azar, n, true)) {
      items.push(azar() < 0.5
        ? { partes: [p.es, '→', null], respuestas: [p.en], hueco: 'linea' }
        : { partes: [p.en, '→', null], respuestas: [p.es], hueco: 'linea' });
    }
    titulo = 'Write it in English / Escríbelo en español';
    consigna = 'Escribe cada palabra en el otro idioma. / Write each word in the other language.';
  }
  return { ...cabeza(titulo, consigna), tipo, ejercicios: items, columnas, pista };
}
