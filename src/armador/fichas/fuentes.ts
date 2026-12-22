// Carga de contenido vivo para el armador de fichas desde pensum.json y los paquetes de cada cartilla.
// Ningún vocabulario ni pregunta vive en código: todo sale del pensum, materiales o cartilla.json.
import { rutaCartilla } from '../../cartillas';
import { cargarTema, indiceDe, type EntradaTema } from '../../materiales/datos';
import { cargarCatalogo, cargarPensum, type EntradaCatalogo, type Pensum, type Unidad } from '../../pensum/datos';
import type { ContextoTema, MateriaFicha, PalabraFuente } from './tipos';

/** Fuente escolar redonda (bolita y palito) usada en las fichas imprimibles. */
export const FUENTE_ESCOLAR = '"Didact Gothic", sans-serif';

interface CartillaLigera {
  territorios?: {
    misiones?: {
      id: string;
      titulo?: string;
      palabras?: { en?: string; es?: string; icono?: string; pronuncia?: string }[];
      frases?: string[];
      oraciones?: string[];
    }[];
  }[];
}

function limpiarOracionReal(raw: string): string[] {
  const sinMd = raw
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (!sinMd) return [];
  // Si el ítem docente cita una o más frases entre comillas, toma solo las citas limpias.
  const citas = [...sinMd.matchAll(/["«“]([^"»”]+)["»”]/g)].map((m) => m[1].trim());
  const candidatas = citas.length > 0 ? citas : [sinMd];
  const salida: string[] = [];
  for (const cand of candidatas) {
    // Separa si dentro de una cita hay dos oraciones (ej. "I am seven. My sister is eight.")
    const partes = cand
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    for (const p of partes) {
      if (/\b(?:docente|no se pide|el niño|los niños|en coro|sin exigir|con el gesto)\b/i.test(p)) continue;
      if (/[()]/.test(p)) continue;
      // Huecos para completar («___») y alternativas con barra no son oraciones para ordenar.
      if (/_|\//.test(p)) continue;
      const palabras = p.replace(/^[¿¡]+|[.!?]+$/g, '').trim().split(/\s+/).filter(Boolean);
      if (palabras.length < 3 || palabras.length > 9) continue;
      const limpia = /[.!?]$/.test(p) ? p : `${p}.`;
      salida.push(limpia.replace(/\p{L}/u, (l) => l.toUpperCase()));
    }
  }
  return salida;
}

const cacheCartilla = new Map<string, Promise<CartillaLigera | null>>();

function cargarCartillaLigera(id: string): Promise<CartillaLigera | null> {
  let p = cacheCartilla.get(id);
  if (!p) {
    p = fetch(`${rutaCartilla(id)}cartilla.json`)
      .then((r) => (r.ok ? (r.json() as Promise<CartillaLigera>) : null))
      .catch(() => null);
    cacheCartilla.set(id, p);
  }
  return p;
}

export interface PaqueteCartillaFichas {
  catalogo: EntradaCatalogo[];
  pensum: Pensum;
  temasListos: EntradaTema[];
  cartillaJson: CartillaLigera | null;
}

/** Carga el catálogo, el pensum de la cartilla elegida y sus materiales/misiones si existen. */
export async function cargarPaqueteFichas(cartillaId: string): Promise<PaqueteCartillaFichas> {
  const [catalogo, pensum, indice, cartillaJson] = await Promise.all([
    cargarCatalogo(),
    cargarPensum(cartillaId),
    indiceDe(cartillaId),
    cargarCartillaLigera(cartillaId),
  ]);
  const temasListos = indice ? indice.temas.filter((t) => t.estado === 'listo') : [];
  return { catalogo, pensum, temasListos, cartillaJson };
}

/** Extrae palabras de un tema de pensum.json (cuando el paquete aún no trae materiales propios). */
export function extraerPalabrasDePensum(unidad: Unidad, materia: MateriaFicha): PalabraFuente[] {
  const salida: PalabraFuente[] = [];
  const vistos = new Set<string>();
  const agregar = (en: string, es: string) => {
    const limpio = en.trim();
    const clave = limpio.toLowerCase();
    if (!limpio || limpio.length < 2 || limpio.length > 22 || vistos.has(clave)) return;
    vistos.add(clave);
    salida.push({ en: limpio, es: es.trim() });
  };

  if (materia === 'Inglés') {
    const descartar = new Set([
      'repaso', 'del', 'de', 'la', 'el', 'los', 'las', 'y', 'en', 'con', 'para', 'por',
      'rutina', 'normas', 'acciones', 'negativas', 'positivas', 'verbos', 'secuencia',
      'números', 'numeros', 'hora', 'punto', 'cuerpo', 'familia', 'emociones', 'salón',
      'muy', 'pertinentes', 'norte', 'santander', 'transición', 'hábitos', 'sanos',
      'ver', 'ajuste', 'sin', 'palabras', 'frases', 'sobre', 'animales', 'hábitats',
    ]);
    for (const linea of unidad.temas) {
      const sinPar = linea.replace(/\([^)]*\)/g, '').replace(/\.$/, '');
      const trozos = sinPar.split(/[,;]+/);
      for (const raw of trozos) {
        let trozo = raw.trim();
        // Quita encabezados en español como "rutina take a shower" o "verbos respect"
        trozo = trozo.replace(/^(?:rutina|normas|verbos|secuencia|acciones\s+negativas|acciones\s+positivas|positivas|negativas|la\s+hora\s+en\s+punto)\s+/i, '').trim();
        if (!trozo || /\d/.test(trozo)) continue;
        const palabras = trozo.split(/\s+/);
        if (palabras.length > 3) continue;
        if (palabras.every((w) => descartar.has(w.toLowerCase()))) continue;
        // Evita frases puramente en español con tildes o eñes
        if (/[áéíóúñ¿¡]/i.test(trozo)) continue;
        agregar(trozo, '');
      }
    }
  } else {
    for (const linea of unidad.temas) {
      const trozos = linea.replace(/\([^)]*\)/g, '').split(/[,;:]+/);
      for (const raw of trozos) {
        const t = raw.trim();
        if (t.length >= 2 && t.length <= 28) agregar(t, t);
      }
    }
  }
  return salida;
}

/** Fuera de Inglés la palabra ya viene en español, aunque el paquete no llene «es»: así encuentra su dibujo. */
function enEspanol(palabras: PalabraFuente[], materia: MateriaFicha): PalabraFuente[] {
  if (materia === 'Inglés') return palabras;
  // Sin el artículo, para que «el libro» se trace con la L y no con la E.
  return palabras.map((p) => (p.es.trim() ? p : { ...p, es: p.en.replace(/^(?:el|la|los|las|un|una)\s+/i, '') }));
}

/** Construye el contexto completo de un tema (palabras reales de materiales, cartilla.json o pensum.json). */
export async function resolverContextoTema(
  paquete: PaqueteCartillaFichas,
  claveTema: string,
): Promise<ContextoTema> {
  const { pensum, temasListos, cartillaJson } = paquete;
  const materia = (['Matemáticas', 'Español', 'Inglés', 'Artística'].includes(pensum.materia)
    ? pensum.materia
    : 'Matemáticas') as MateriaFicha;

  const palabras: PalabraFuente[] = [];
  const vistos = new Set<string>();
  const oraciones: string[] = [];
  const oracionesVistas = new Set<string>();
  const sumarOracion = (raw: string) => {
    for (const o of limpiarOracionReal(raw)) {
      const clave = o.toLowerCase().replace(/\s+/g, ' ');
      if (oracionesVistas.has(clave)) continue;
      oracionesVistas.add(clave);
      oraciones.push(o);
    }
  };
  const sumarPalabra = (p: PalabraFuente) => {
    const k = `${p.en.toLowerCase()}|${p.es.toLowerCase()}`;
    if (!p.en.trim() || vistos.has(k)) return;
    vistos.add(k);
    palabras.push(p);
  };

  const sumarPalabrasDeDoc = (doc: Awaited<ReturnType<typeof cargarTema>> | null) => {
    if (!doc) return;
    // Índice auxiliar desde bloques tipo "palabra" (guía/láminas) para completar traducciones cuando doc.palabras trae es vacío.
    const extras = new Map<string, { es: string; suena?: string }>();
    for (const mat of doc.materiales ?? []) {
      const bloques = mat.bloques ?? [];
      for (let i = 0; i < bloques.length; i++) {
        const b = bloques[i];
        if (b.tipo === 'palabra') {
          const clave = b.palabra.trim().toLowerCase();
          if (!clave) continue;
          const previo = extras.get(clave);
          extras.set(clave, {
            es: b.es?.trim() || previo?.es || '',
            suena: b.suena?.trim() || previo?.suena,
          });
        } else if (
          b.tipo === 'titulo' &&
          /frases\s+modelo|oraciones\s+modelo/i.test(b.texto) &&
          (mat.tipo === 'guia' || mat.tipo === 'decir')
        ) {
          const sig = bloques[i + 1];
          if (sig && sig.tipo === 'lista') {
            for (const it of sig.items) sumarOracion(it);
          }
        }
      }
    }
    for (const p of doc.palabras) {
      const ex = extras.get(p.en.trim().toLowerCase());
      sumarPalabra({
        en: p.en,
        es: p.es?.trim() || ex?.es || '',
        suena: p.suena?.trim() || ex?.suena,
      });
    }
    for (const [clave, ex] of extras) {
      if (!ex.es) continue;
      if (palabras.some((p) => p.en.trim().toLowerCase() === clave)) continue;
      sumarPalabra({
        en: clave,
        es: ex.es,
        suena: ex.suena,
      });
    }
  };

  // Caso 1: tema con materiales listos ("m:<id>")
  if (claveTema.startsWith('m:')) {
    const idTema = claveTema.slice(2);
    const entrada = temasListos.find((t) => t.id === idTema);
    if (entrada) {
      const doc = await cargarTema(entrada, pensum.cartilla).catch(() => null);
      sumarPalabrasDeDoc(doc);
      const unidadRel = entrada.unidad ? pensum.unidades.find((u) => u.id === entrada.unidad) : pensum.unidades[0];
      return {
        cartillaId: pensum.cartilla,
        materia,
        grado: pensum.grado,
        gradoNombre: pensum.gradoNombre,
        tituloTema: entrada.nombre,
        unidadId: unidadRel?.id ?? entrada.id,
        idsTema: [entrada.id],
        temasPensum: unidadRel?.temas ?? [entrada.titulo],
        palabras: enEspanol(palabras, materia),
        oraciones,
      };
    }
  }

  // Caso 2: unidad del pensum ("p:<unidadId>" o primera unidad por defecto)
  const unidadId = claveTema.startsWith('p:') ? claveTema.slice(2) : claveTema;
  const unidad = pensum.unidades.find((u) => u.id === unidadId) ?? pensum.unidades[0];

  // Si hay temas de materiales asociados a esta unidad, se cargan sus palabras reales.
  if (unidad) {
    const relacionados = temasListos.filter((t) => t.unidad === unidad.id);
    for (const entrada of relacionados.slice(0, 2)) {
      const doc = await cargarTema(entrada, pensum.cartilla).catch(() => null);
      sumarPalabrasDeDoc(doc);
    }
  }

  // Si aún faltan palabras u oraciones y existe cartilla.json, se leen las misiones del periodo correspondiente.
  if (cartillaJson?.territorios?.length && unidad) {
    const faltanPalabras = palabras.length < 6;
    const idxPeriodo = Math.max(0, Math.min(cartillaJson.territorios.length - 1, (unidad.periodo['4'] ?? 1) - 1));
    const territorio = cartillaJson.territorios[idxPeriodo] ?? cartillaJson.territorios[0];
    for (const m of territorio?.misiones ?? []) {
      for (const f of m.frases ?? []) sumarOracion(f);
      for (const f of m.oraciones ?? []) sumarOracion(f);
      if (faltanPalabras && palabras.length < 12) {
        for (const p of m.palabras ?? []) {
          if (p.en) {
            sumarPalabra({
              en: p.en,
              es: p.es ?? '',
              suena: p.pronuncia,
            });
          }
        }
      }
    }
  }

  // Respaldo del propio pensum.json (palabras del campo temas de la unidad).
  if (palabras.length < 4 && unidad) {
    for (const p of extraerPalabrasDePensum(unidad, materia)) {
      sumarPalabra(p);
    }
  }

  return {
    cartillaId: pensum.cartilla,
    materia,
    grado: pensum.grado,
    gradoNombre: pensum.gradoNombre,
    tituloTema: unidad?.titulo ?? pensum.titulo,
    unidadId: unidad?.id ?? 'u1',
    idsTema: unidad ? temasListos.filter((t) => t.unidad === unidad.id).map((t) => t.id) : [],
    temasPensum: unidad?.temas ?? [],
    palabras: enEspanol(palabras, materia),
    oraciones,
  };
}
