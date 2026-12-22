// Ejercicios de texto del armador: comparar, descomponer, incógnitas, dobles y mitades, sílabas, mayúsculas y vocabulario.
// Se dibujan con un solo pintor (pdf.ts) y salen del tema y del grado: el rango y la dificultad suben con el grado.
import dibujosJson from './dibujos.json';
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
const INSEPARABLES = new Set(['pl', 'pr', 'bl', 'br', 'tr', 'dr', 'cl', 'cr', 'gl', 'gr', 'fl', 'fr', 'kl', 'kr', 'ch', 'll', 'rr', 'qu', 'gu']); // «qu» y «gu» con u muda no se separan: blo-ques

/** El número más alto que nombra el título del tema («hasta 999», «hasta 9.999», «del 1 al 10»), o null. Solo el título:
 * los detalles del pensum citan otros números («de diez en diez hasta 100») que no son el rango de la ficha. */
export function topeDelTema(contexto: ContextoTema): number | null {
  const texto = contexto.tituloTema.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const m = /\bhasta\s+(?:el\s+)?(\d{1,3}(?:[.\s]\d{3})*|\d+)\b/.exec(texto) ?? /\b1\s+al\s+(\d+)\b/.exec(texto);
  if (!m) return null;
  const n = Number(m[1].replace(/\D/g, ''));
  return n >= 5 ? Math.min(9999, n) : null;
}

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
function normalizarBasico(t: string): string {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function buscarTraduccionEnCatalogo(en: string): string {
  const clave = normalizarBasico(en).replace(/[^a-z0-9' ]+/g, '').replace(/^(?:a|an|the)\s+/, '');
  if (!clave) return '';
  const objetos = (dibujosJson.objetos ?? []) as { es: string; clavesEn: string[] }[];
  for (const obj of objetos) {
    if (obj.clavesEn.some((k) => normalizarBasico(k) === clave)) return obj.es;
  }
  const vocales = (dibujosJson.vocales ?? []) as { es: string; clavesEn: string[] }[];
  for (const voc of vocales) {
    if (voc.clavesEn.some((k) => normalizarBasico(k) === clave)) return voc.es;
  }
  const frases = ((dibujosJson as { frases?: { es: string; clavesEn: string[] }[] }).frases ?? []);
  for (const fr of frases) {
    if (fr.clavesEn.some((k) => normalizarBasico(k) === clave)) return fr.es;
  }
  return '';
}

const RESPALDO_ESPANOL_INICIAL = [
  'casa', 'mesa', 'luna', 'sol', 'gato', 'perro', 'pato', 'sapo', 'mano', 'nube',
  'sopa', 'lupa', 'cama', 'dado', 'dedo', 'copa', 'moto', 'pino', 'vela', 'rama',
  'pera', 'lima', 'rosa', 'pala', 'mapa', 'lago', 'mono', 'oso', 'uva', 'loro',
];

const RESPALDO_ESPANOL_GENERAL = [
  ...RESPALDO_ESPANOL_INICIAL,
  'flor', 'libro', 'pelota', 'mariposa', 'ventana', 'zapato', 'escuela',
  'camino', 'manzana', 'ratón', 'plátano', 'cuaderno', 'montaña', 'estrella',
];

const RESPALDO_NOMBRES_COLOMBIA = [
  'Mateo', 'Sofía', 'Lucía', 'Tomás', 'Camila', 'Samuel', 'Valeria', 'Nicolás',
  'Bogotá', 'Cúcuta', 'Medellín', 'Cali', 'Pamplona', 'Colombia', 'Magdalena', 'Andes',
];

/** Filtro infantil aplicado ÚNICAMENTE a palabras de respaldo (nunca saca palabras del tema). */
function esPalabraRespaldoInfantil(palabra: string, grado: number): boolean {
  if (grado >= 2) return true;
  const norm = normalizarBasico(palabra);
  if (!norm || norm.length > (grado <= 0 ? 7 : 8)) return false;
  if (/^h/.test(norm)) return false;
  if (/(?:br|bl|cr|cl|dr|fl|fr|gl|gr|pl|pr|tr)/.test(norm)) return false;
  return silabas(palabra).length <= 3;
}

function palabrasDelTema(ctx: ContextoTema, az: Azar, cuantas: number, ing: boolean): { es: string; en: string }[] {
  if (ing) {
    const paresValidos: { es: string; en: string }[] = [];
    const vistos = new Set<string>();
    for (const p of ctx.palabras) {
      const en = (p.en ?? '').trim().toLowerCase();
      const esRaw = (p.es ?? '').trim().toLowerCase() || buscarTraduccionEnCatalogo(en).toLowerCase();
      if (!en || !esRaw) continue;
      if (en.length < 2 || en.length > 20 || esRaw.length < 2 || esRaw.length > 24) continue;
      if (/\d/.test(en) || /\d/.test(esRaw)) continue;
      if (normalizarBasico(en) === normalizarBasico(esRaw)) continue;
      if (vistos.has(en)) continue;
      vistos.add(en);
      paresValidos.push({ en, es: esRaw });
    }
    // Nunca se agregan filas vacías sin traducción: si el tema trae menos pares, salen solo los reales.
    return mezclar(paresValidos, az).slice(0, cuantas);
  }

  // Primero todas las palabras reales del tema (sin filtro infantil: el tema siempre manda).
  const baseTema = ctx.palabras
    .map((p) => ({ es: (p.es ?? '').trim().toLowerCase(), en: (p.en ?? '').trim().toLowerCase() }))
    .filter((p) => p.es && !/\s/.test(p.es) && p.es.length >= 3 && !/[^a-záéíóúüñ]/.test(p.es));
  const unicas = [...new Map(baseTema.map((p) => [p.es, p])).values()];
  if (unicas.length >= cuantas) return mezclar(unicas, az).slice(0, cuantas);

  // Solo para el respaldo se aplica el filtro escolar según el grado.
  const banco = ctx.grado <= 1 ? RESPALDO_ESPANOL_INICIAL : RESPALDO_ESPANOL_GENERAL;
  const respaldo = banco
    .filter((es) => esPalabraRespaldoInfantil(es, ctx.grado) && !unicas.some((u) => u.es === es))
    .map((es) => ({ es, en: '' }));
  return [...mezclar(unicas, az), ...mezclar(respaldo, az)].slice(0, cuantas);
}

/** Extrae nombres propios y palabras útiles del tema y del pensum para «Mayúsculas»; usa el banco solo como respaldo. */
function palabrasParaMayusculas(ctx: ContextoTema, az: Azar, cuantas: number): string[] {
  const salida: string[] = [];
  const vistos = new Set<string>();
  const agregar = (raw: string) => {
    const t = raw.trim();
    const norm = normalizarBasico(t);
    if (t.length < 3 || t.length > 16 || /[^a-záéíóúüñA-ZÁÉÍÓÚÜÑ]/.test(t) || vistos.has(norm)) return;
    vistos.add(norm);
    salida.push(t);
  };

  // 1) Nombres propios mencionados en el tema o en el pensum (palabras capitalizadas en mitad o texto)
  const conectores = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'de', 'del', 'en', 'con', 'por', 'para', 'sin', 'sobre', 'entre', 'y', 'o', 'a', 'al', 'su', 'sus', 'mi', 'mis', 'tu', 'tus', 'que', 'como', 'mas', 'más']);
  const fuentesTexto = [ctx.tituloTema, ...ctx.temasPensum];
  const nombresTema: string[] = [];
  const palabrasPensum: string[] = [];
  for (const linea of fuentesTexto) {
    const tokens = linea.split(/[^a-záéíóúüñA-ZÁÉÍÓÚÜÑ]+/).filter(Boolean);
    tokens.forEach((tok, idx) => {
      const low = tok.toLowerCase();
      if (tok.length < 3 || conectores.has(low)) return;
      if (idx > 0 && tok[0] === tok[0].toUpperCase() && tok[0] !== low[0]) {
        nombresTema.push(tok);
      } else {
        palabrasPensum.push(low);
      }
    });
  }

  // 2) Palabras reales del tema (ctx.palabras) primero
  const delTema = ctx.palabras
    .map((p) => (p.es ?? '').trim())
    .filter((w) => w.length >= 3 && !/\s/.test(w) && !/[^a-záéíóúüñA-ZÁÉÍÓÚÜÑ]/.test(w));

  for (const w of mezclar(nombresTema, az)) agregar(w);
  for (const w of mezclar(delTema, az)) agregar(w);
  for (const w of mezclar(palabrasPensum, az)) {
    if (salida.length >= cuantas) break;
    agregar(w);
  }

  // 3) Respaldo limpio solo si faltan palabras para completar la ficha
  if (salida.length < cuantas) {
    const respaldo = ctx.grado >= 2
      ? [...RESPALDO_NOMBRES_COLOMBIA, ...RESPALDO_ESPANOL_INICIAL]
      : RESPALDO_ESPANOL_INICIAL.filter((w) => esPalabraRespaldoInfantil(w, ctx.grado));
    for (const w of mezclar(respaldo, az)) {
      agregar(w);
      if (salida.length >= cuantas) break;
    }
  }
  return salida.slice(0, cuantas);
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
  const topeTema = topeDelTema(ctx);
  const tope = topeTema ?? (g === 0 ? 10 : g === 1 ? 20 : g === 2 ? 99 : g === 3 ? 999 : 9999);
  const cabeza = (titulo: string, consigna: string) => ({ ...base(ctx, op, titulo, consigna), personajeRuta });
  const items: ItemEjercicio[] = [];
  const vistos = new Set<string>();
  const nuevo = (k: string) => (vistos.has(k) ? false : (vistos.add(k), true));
  let pista: string | undefined;
  let banco: string[] | undefined;
  let conRecuadroDibujo = false;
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
    consigna = 'Escribe en cada cuadro el signo correcto: <, > o =.';
    pista = 'La boca del signo siempre se abre hacia el número mayor.';
  } else if (tipo === 'descomponer') {
    const tres = g >= 3 || (g === 2 && tope >= 100);
    const cuatro = g >= 3 && topeTema !== null && topeTema >= 1000;
    for (let t = 0; t < n * 30 && items.length < n; t++) {
      const x = cuatro ? ent(azar, 1000, tope) : tres ? ent(azar, 100, Math.min(tope, 999)) : ent(azar, 11, Math.min(tope === 10 ? 20 : tope, 99));
      if (!nuevo(String(x))) continue;
      if (cuatro) items.push({ partes: [`${x} =`, null, 'um', null, 'c', null, 'd', null, 'u'], respuestas: [1000, 100, 10, 1].map((p) => String(Math.floor(x / p) % 10)), hueco: 'caja' });
      else if (tres) items.push({ partes: [`${x} =`, null, 'centenas', null, 'decenas', null, 'unidades'], respuestas: [String(Math.floor(x / 100)), String(Math.floor(x / 10) % 10), String(x % 10)], hueco: 'caja' });
      else items.push({ partes: [`${x} =`, null, 'decenas', null, 'unidades'], respuestas: [String(Math.floor(x / 10)), String(x % 10)], hueco: 'caja' });
    }
    titulo = cuatro ? 'Descomponemos números de cuatro cifras' : tres ? 'Descomponemos números de tres cifras' : 'Descomponemos en decenas y unidades';
    consigna = cuatro ? 'Escribe cuántas unidades de mil (um), centenas (c), decenas (d) y unidades (u) tiene cada número.' : tres ? 'Escribe cuántas centenas, decenas y unidades tiene cada número.' : 'Escribe cuántas decenas y unidades tiene cada número.';
    columnas = tres || items.length <= 6 ? 1 : 2;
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
    consigna = 'Escribe en cada cuadro el número que completa la igualdad.';
  } else if (tipo === 'doble-mitad') {
    const max = Math.max(5, Math.min(50, g <= 1 ? 10 : g === 2 ? 30 : 50));
    for (let t = 0; t < n * 30 && items.length < n; t++) {
      const k = ent(azar, 0, g >= 3 ? 2 : 1);
      if (k === 0) { const x = ent(azar, 1, max); if (!nuevo(`d${x}`)) continue; items.push({ partes: [`El doble de ${x} es`, null], respuestas: [String(x * 2)], hueco: 'caja' }); }
      else if (k === 1) { const x = ent(azar, 1, Math.floor(max)) * 2; if (!nuevo(`h${x}`)) continue; items.push({ partes: [`La mitad de ${x} es`, null], respuestas: [String(x / 2)], hueco: 'caja' }); }
      else { const x = ent(azar, 1, 12); if (!nuevo(`t${x}`)) continue; items.push({ partes: [`El triple de ${x} es`, null], respuestas: [String(x * 3)], hueco: 'caja' }); }
    }
    titulo = 'Dobles y mitades';
    consigna = g >= 3
      ? 'Calcula y escribe en cada cuadro el doble, la mitad o el triple.'
      : 'Calcula y escribe en cada cuadro el doble o la mitad.';
  } else if (tipo === 'contar-silabas') {
    let lista = palabrasDelTema(ctx, azar, n, false);
    if (new Set(lista.map((p) => silabas(p.es).length)).size < 2) {
      // Si todas tienen las mismas sílabas la respuesta se repite: se cambia una de cada tres por otra cantidad.
      const igual = silabas(lista[0]?.es ?? '').length;
      const otras = mezclar(['pan', 'sol', 'flor', 'tren', 'pelota', 'camisa', 'gallina', 'mariposa', 'bicicleta'].filter((w) => silabas(w).length !== igual), azar);
      lista = lista.map((p, i) => (i % 3 === 2 && otras.length ? { es: otras.shift()!, en: '' } : p));
    }
    for (const p of lista) {
      items.push({ partes: [p.es, '→', null, 'sílabas'], respuestas: [String(silabas(p.es).length)], hueco: 'caja' });
    }
    titulo = 'Contamos las sílabas';
    consigna = 'Da una palmada por cada sílaba y escribe cuántas tiene.';
  } else if (tipo === 'separar-silabas') {
    const maxSilRespaldo = g <= 2 ? 3 : 4;
    const candidatas = palabrasDelTema(ctx, azar, Math.max(n + 4, 14), false);
    const temasNorm = new Set(ctx.palabras.map((p) => normalizarBasico(p.es ?? '')).filter(Boolean));
    for (const p of candidatas) {
      if (items.length >= n) break;
      const s = silabas(p.es);
      if (s.length < 2) continue;
      if (!temasNorm.has(normalizarBasico(p.es)) && s.length > maxSilRespaldo) continue;
      const partes: (string | null)[] = [`${p.es} →`];
      s.forEach((_, i) => { if (i) partes.push('-'); partes.push(null); });
      items.push({ partes, respuestas: s, hueco: 'linea' });
    }
    titulo = 'Separamos en sílabas';
    consigna = 'Separa cada palabra en sílabas y escríbela en las líneas.';
    columnas = 1;
  } else if (tipo === 'mayusculas') {
    const lista = palabrasParaMayusculas(ctx, azar, n);
    for (const w of lista) {
      const esPropio = w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase();
      if (esPropio && g >= 2) {
        items.push({ partes: [w.toLowerCase(), '→', null], respuestas: [w], hueco: 'linea' });
      } else {
        const aMayus = azar() < 0.5;
        items.push(aMayus
          ? { partes: [w.toLowerCase(), '→', null], respuestas: [w.toUpperCase()], hueco: 'linea' }
          : { partes: [w.toUpperCase(), '→', null], respuestas: [w.toLowerCase()], hueco: 'linea' });
      }
    }
    titulo = 'Mayúsculas y minúsculas';
    consigna = 'Escribe cada palabra en mayúscula o minúscula según corresponda.';
  } else {
    // traducir (inglés): un solo bloque (Español → Inglés) sin regalar respuestas,
    // con banco de palabras en 1.° y 2.° y recuadro para dibujar cuando sobra hoja.
    const paresBrutos = palabrasDelTema(ctx, azar, n + 4, true);
    const vistosEs = new Set<string>();
    const pares = paresBrutos.filter((p) => {
      const k = normalizarBasico(p.es);
      if (!k || vistosEs.has(k)) return false;
      vistosEs.add(k);
      return true;
    }).slice(0, n);
    for (const p of pares) {
      items.push({ partes: [p.es, '→', null], respuestas: [p.en], hueco: 'linea' });
    }
    const hayLargas = pares.some((p) => p.es.length > 10 || p.en.length > 10);
    columnas = hayLargas || items.length <= 7 ? 1 : 2;
    if (g <= 2 && pares.length > 0) {
      banco = mezclar(pares.map((p) => p.en), azar);
    }
    // Si es un solo bloque de pocos ítems en hoja completa (no 2/hoja horizontal apretada), agrega recuadro para dibujar.
    conRecuadroDibujo = columnas === 1 && items.length > 0 && items.length <= 7;
    titulo = `Escríbelo en inglés · ${ctx.tituloTema}`;
    consigna = banco && conRecuadroDibujo
      ? 'Elige cada palabra en inglés del banco, escríbela y haz su dibujo.'
      : banco
        ? 'Busca cada palabra en inglés en el banco y escríbela.'
        : conRecuadroDibujo
          ? 'Escribe cada palabra en inglés sobre la línea y haz su dibujo.'
          : 'Escribe cada palabra en inglés sobre la línea.';
  }
  return {
    ...cabeza(titulo, consigna),
    tipo,
    ejercicios: items,
    columnas,
    pista,
    banco,
    conRecuadroDibujo: conRecuadroDibujo || undefined,
  };
}
