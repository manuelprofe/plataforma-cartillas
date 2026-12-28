// Lógica de preguntas y mazo de Carrera de naves (sin React).
// Toma ejercicios de los repasos de la cartilla: escoger/completar de 3 opciones y unir de 3+ parejas.
import { rutaCartilla } from '../../cartillas';
import { rutaDibujo } from '../../dibujoColor';
import { mezclar } from '../../juegos/mezclar';
import { cargarIndice, type EntradaTema } from '../../materiales/datos';
import { cargarCatalogo, cargarPensum, type EntradaCatalogo } from '../../pensum/datos';
import { cargarRepaso, temasConRepaso, traerDibujos, type Ejercicio, type Repaso } from '../../repaso/datos';
import { partirTemas } from './datos';
import TEXTOS from './textosNaves.json';

export interface PreguntaNave {
  id: string;
  pregunta: string;
  frase?: string;
  oye?: string;
  mudaFrase?: boolean;
  tachados?: number;
  corte?: number;
  dibujos: string[];
  opciones: { texto?: string; dibujos: string[]; voz: string }[]; // siempre 3
  correcta: number;
  ayudas: [string, string];
  explica?: string;
  idioma?: string;
}

export interface Mazo {
  siguiente(): PreguntaNave;
  devolver(p: PreguntaNave): void;
}

export const CARTILLAS_NAVES = ['matematicas-3', 'espanol-3'] as const;

let promesaCartillasRepaso: Promise<EntradaCatalogo[]> | null = null;
/** Todas las cartillas del catálogo que tienen al menos un tema con repaso. */
export function cartillasConRepaso(): Promise<EntradaCatalogo[]> {
  promesaCartillasRepaso ??= cargarCatalogo()
    .then(async (catalogo) => {
      const listas = await Promise.all(
        catalogo.map(async (c) => ((await temasConRepaso(c.id)).length > 0 ? c : null)),
      );
      return listas.filter((c): c is EntradaCatalogo => c !== null);
    })
    .catch((e) => {
      promesaCartillasRepaso = null;
      throw e;
    });
  return promesaCartillasRepaso;
}

const IMAGENES_NAVES: readonly string[] = [
  `${import.meta.env.BASE_URL}marca/juegos/naves/fondo.webp`,
  ...Array.from({ length: 16 }, (_, i) => `${import.meta.env.BASE_URL}marca/juegos/naves/planeta-${String(i + 1).padStart(2, '0')}.webp`),
  `${import.meta.env.BASE_URL}marca/juegos/naves/tripulada-goma.webp`,
  `${import.meta.env.BASE_URL}marca/juegos/naves/tripulada-cuadrito.webp`,
  `${import.meta.env.BASE_URL}marca/juegos/naves/tripulada-renglon.webp`,
  `${import.meta.env.BASE_URL}marca/juegos/naves/tripulada-postal.webp`,
];

function textoNoEs(x: string): string {
  return TEXTOS.noEs.replace('{x}', x);
}

function barajarOpciones(p: PreguntaNave): PreguntaNave {
  const orden = mezclar([0, 1, 2]);
  const opciones = orden.map((i) => p.opciones[i]);
  const correcta = orden.indexOf(p.correcta);
  let ayuda2 = p.ayudas[1];
  if (!ayuda2) {
    const equivocadas = [0, 1, 2].filter((idx) => idx !== correcta);
    const idx = equivocadas[Math.floor(Math.random() * equivocadas.length)];
    const op = opciones[idx];
    const etiqueta = op?.texto?.trim() || TEXTOS.marcas[idx];
    ayuda2 = textoNoEs(etiqueta);
  }
  return {
    ...p,
    opciones,
    correcta,
    ayudas: [p.ayudas[0], ayuda2],
  };
}

/** Convierte un ejercicio `unir` (3+ parejas, sin `oir` y sin `b` repetidas) en una pregunta por pareja. */
export function deUnir(ej: Ejercicio): PreguntaNave[] {
  if (ej.tipo !== 'unir') return [];
  if (ej.oir || ej.parejas.length < 3) return [];
  const bs = ej.parejas.map((p) => p.b.trim().toLowerCase());
  if (new Set(bs).size < ej.parejas.length) return [];

  return ej.parejas.map((par, i) => {
    const otras = mezclar(ej.parejas.filter((_, k) => k !== i)).slice(0, 2);
    const opciones = [par, ...otras].map((p) => ({
      texto: p.b,
      dibujos: p.dibujoB ? [p.dibujoB] : [],
      voz: p.b,
    }));
    const ayuda2 = textoNoEs(otras[0].b);
    const base: PreguntaNave = {
      id: `${ej.id}-${i}`,
      pregunta: TEXTOS.cualVa,
      frase: par.a,
      dibujos: par.dibujo ? [par.dibujo] : [],
      opciones,
      correcta: 0,
      ayudas: [ej.pista, ayuda2],
      ...(ej.explica ? { explica: ej.explica } : {}),
    };
    return barajarOpciones(base);
  });
}

function deEscogerOCompletar(ej: Extract<Ejercicio, { tipo: 'escoger' | 'completar' }>): PreguntaNave | null {
  if (ej.opciones.length !== 3) return null;
  if (ej.correcta < 0 || ej.correcta >= 3) return null;
  if (ej.opciones.some((o) => o.tam)) return null;
  const opciones = ej.opciones.map((o) => ({
    ...(o.texto !== undefined ? { texto: o.texto } : {}),
    dibujos: o.dibujos ? [...o.dibujos] : [],
    voz: o.voz ?? o.texto ?? '',
  }));
  const pista2Limpia = ej.pista2?.trim();
  // Si no hay pista2 propia, `barajarOpciones` la arma tras barajar (usando texto o la marca sol/hoja/gota).
  const ayuda2 = pista2Limpia && pista2Limpia !== ej.pista.trim() ? pista2Limpia : '';

  return {
    id: ej.id,
    pregunta: ej.pregunta,
    ...(ej.frase !== undefined ? { frase: ej.frase } : {}),
    ...(ej.oye ? { oye: ej.oye } : {}),
    ...(ej.mudaFrase ? { mudaFrase: true } : {}),
    ...(ej.tachados ? { tachados: ej.tachados } : {}),
    ...(ej.corte !== undefined ? { corte: ej.corte } : {}),
    dibujos: ej.dibujos ? [...ej.dibujos] : [],
    opciones,
    correcta: ej.correcta,
    ayudas: [ej.pista, ayuda2],
    ...(ej.explica ? { explica: ej.explica } : {}),
  };
}

interface EntradaMazo {
  pregunta: PreguntaNave;
  /** Identificador del ejercicio `unir` de origen, para no sacar dos seguidas del mismo. */
  grupoUnir?: string;
}

function extraerPreguntas(temaId: string, ejercicios: Ejercicio[], idioma?: string): EntradaMazo[] {
  const res: EntradaMazo[] = [];
  for (const ej of ejercicios) {
    if (ej.tipo === 'escoger' || ej.tipo === 'completar') {
      const p = deEscogerOCompletar(ej);
      if (p) res.push({ pregunta: { ...p, id: `${temaId}/${p.id}`, ...(idioma ? { idioma } : {}) } });
    } else if (ej.tipo === 'unir') {
      const grupoUnir = `${temaId}/${ej.id}`;
      for (const p of deUnir(ej)) {
        res.push({ pregunta: { ...p, id: `${temaId}/${p.id}`, ...(idioma ? { idioma } : {}) }, grupoUnir });
      }
    }
  }
  return res;
}

/** Cuenta cuántas preguntas válidas de Naves salen de los repasos de una lista de temas. */
export function contarPreguntasNaves(repasos: Map<string, Repaso>, ids: string[]): number {
  let total = 0;
  for (const id of ids) {
    const r = repasos.get(id);
    if (r) total += extraerPreguntas(id, r.ejercicios, r.idioma).length;
  }
  return total;
}

/** Baraja un bloque evitando en lo posible dos preguntas seguidas del mismo ejercicio `unir`. */
function barajarSinUnirSeguido(lista: EntradaMazo[], previoUnir: string | null): EntradaMazo[] {
  const pendientes = mezclar(lista);
  const salida: EntradaMazo[] = [];
  let ultimo = previoUnir;

  while (pendientes.length > 0) {
    const idx = pendientes.findIndex((x) => !x.grupoUnir || x.grupoUnir !== ultimo);
    if (idx >= 0) {
      const [elegida] = pendientes.splice(idx, 1);
      salida.push(elegida);
      ultimo = elegida.grupoUnir ?? null;
      continue;
    }
    const [elegida] = pendientes.splice(0, 1);
    const g = elegida.grupoUnir;
    let colocada = false;
    for (let pos = 0; pos < salida.length; pos++) {
      const ant = pos > 0 ? salida[pos - 1].grupoUnir : previoUnir;
      const sig = salida[pos].grupoUnir;
      if (ant !== g && sig !== g) {
        salida.splice(pos, 0, elegida);
        colocada = true;
        break;
      }
    }
    if (!colocada) {
      salida.push(elegida);
      ultimo = g ?? null;
    }
  }

  return salida;
}

/** Arma el mazo para una cartilla y uno o varios temas (`a+b`): primero los elegidos, luego mismo periodo, luego periodos anteriores. */
export async function armarMazo(cartilla: string, tema: string | string[]): Promise<Mazo | null> {
  const [indice, pensum] = await Promise.all([cargarIndice(cartilla), cargarPensum(cartilla).catch(() => undefined)]);
  const idsElegidos = Array.isArray(tema) ? [...new Set(tema.filter(Boolean))] : partirTemas(tema);
  const temasElegidos = idsElegidos
    .map((id) => indice.temas.find((t) => t.id === id))
    .filter((t): t is EntradaTema => Boolean(t));
  if (temasElegidos.length === 0) return null;

  const elegidosSet = new Set(temasElegidos.map((t) => t.id));
  const periodoPorUnidad = new Map<string, number>((pensum?.unidades ?? []).map((u) => [u.id, u.periodo['4']]));
  const periodoDe = (t: EntradaTema): number | undefined => {
    if (!pensum) return undefined;
    const encontrado = t.unidad ? periodoPorUnidad.get(t.unidad) : undefined;
    return encontrado ?? (t.archivo ? 1 : undefined);
  };
  const periodoActual = temasElegidos.map(periodoDe).find((p) => p !== undefined);

  const otrosMismoPeriodo =
    periodoActual === undefined ? [] : indice.temas.filter((t) => !elegidosSet.has(t.id) && periodoDe(t) === periodoActual);

  const temasAnteriores =
    periodoActual === undefined
      ? []
      : indice.temas.filter((t) => {
          const p = periodoDe(t);
          return !elegidosSet.has(t.id) && p !== undefined && p < periodoActual;
        });

  const idsACargar = [
    ...temasElegidos.map((t) => t.id),
    ...otrosMismoPeriodo.map((t) => t.id),
    ...temasAnteriores.map((t) => t.id),
  ];
  const repasos = new Map(
    await Promise.all(idsACargar.map(async (id) => [id, await cargarRepaso(cartilla, id).catch(() => null)] as const)),
  );

  const entradasDe = (id: string): EntradaMazo[] => {
    const r = repasos.get(id);
    return r ? extraerPreguntas(id, r.ejercicios, r.idioma) : [];
  };

  const bloqueTema = barajarSinUnirSeguido(
    temasElegidos.flatMap((t) => entradasDe(t.id)),
    null,
  );
  let ultimoUnirInicial = bloqueTema[bloqueTema.length - 1]?.grupoUnir ?? null;

  const bloquePeriodo = barajarSinUnirSeguido(
    otrosMismoPeriodo.flatMap((t) => entradasDe(t.id)),
    ultimoUnirInicial,
  );
  if (bloquePeriodo.length > 0) ultimoUnirInicial = bloquePeriodo[bloquePeriodo.length - 1].grupoUnir ?? null;

  const periodosPrevios = [...new Set(temasAnteriores.map(periodoDe).filter((p): p is number => p !== undefined))].sort(
    (a, b) => b - a,
  );
  const bloqueAnteriores: EntradaMazo[] = [];
  for (const p of periodosPrevios) {
    const delP = temasAnteriores.filter((t) => periodoDe(t) === p).flatMap((t) => entradasDe(t.id));
    const ordenado = barajarSinUnirSeguido(delP, ultimoUnirInicial);
    bloqueAnteriores.push(...ordenado);
    if (ordenado.length > 0) ultimoUnirInicial = ordenado[ordenado.length - 1].grupoUnir ?? null;
  }

  const iniciales: EntradaMazo[] = [...bloqueTema, ...bloquePeriodo, ...bloqueAnteriores];
  if (iniciales.length === 0) return null;

  // Precarga todas las imágenes del juego y los dibujos de las preguntas para aguantar cortes de red.
  if (typeof Image !== 'undefined') {
    const baseCartilla = rutaCartilla(cartilla);
    const dibujos = iniciales.flatMap(({ pregunta }) => [
      ...pregunta.dibujos.map((d) => rutaDibujo(baseCartilla, d)),
      ...pregunta.opciones.flatMap((o) => o.dibujos.map((d) => rutaDibujo(baseCartilla, d))),
    ]);
    traerDibujos([...IMAGENES_NAVES, ...dibujos]);
  }

  const porId = new Map<string, EntradaMazo>(iniciales.map((e) => [e.pregunta.id, e]));
  const cola: EntradaMazo[] = [...iniciales];
  const devueltas: EntradaMazo[] = [];
  let ultimaId: string | null = null;
  let ultimoUnir: string | null = null;

  const recargar = () => {
    if (devueltas.length > 0) {
      const lote = barajarSinUnirSeguido(devueltas.splice(0, devueltas.length), ultimoUnir);
      cola.push(...lote);
      // Si solo volvió la que acaba de salir y hay más preguntas, agrega el resto para no repetirla seguida.
      if (cola.length === 1 && cola[0].pregunta.id === ultimaId && iniciales.length > 1) {
        const resto = iniciales.filter((e) => e.pregunta.id !== ultimaId);
        cola.push(...barajarSinUnirSeguido(resto, ultimoUnir));
      }
      return;
    }
    const lote = barajarSinUnirSeguido(iniciales, ultimoUnir);
    if (lote.length > 1 && lote[0].pregunta.id === ultimaId) {
      const otro = lote.findIndex((e, i) => i > 0 && (!e.grupoUnir || e.grupoUnir !== ultimoUnir));
      const swap = otro > 0 ? otro : 1;
      [lote[0], lote[swap]] = [lote[swap], lote[0]];
    }
    cola.push(...lote);
  };

  return {
    siguiente(): PreguntaNave {
      if (cola.length === 0) recargar();
      let idx = cola.findIndex(
        (e) => e.pregunta.id !== ultimaId && (!e.grupoUnir || e.grupoUnir !== ultimoUnir),
      );
      if (idx < 0) idx = cola.findIndex((e) => e.pregunta.id !== ultimaId);
      if (idx < 0) idx = 0;

      const [elegida] = cola.splice(idx, 1);
      ultimaId = elegida.pregunta.id;
      ultimoUnir = elegida.grupoUnir ?? null;
      return barajarOpciones(elegida.pregunta);
    },
    devolver(p: PreguntaNave): void {
      if (devueltas.some((e) => e.pregunta.id === p.id)) return;
      const original = porId.get(p.id);
      devueltas.push(original ?? { pregunta: p });
    },
  };
}
