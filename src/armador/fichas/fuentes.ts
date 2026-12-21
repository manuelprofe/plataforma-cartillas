// Carga de contenido vivo para el armador de fichas desde pensum.json y los paquetes de cada cartilla.
// Ningún vocabulario ni pregunta vive en código: todo sale del pensum, materiales o cartilla.json.
import { rutaCartilla } from '../../cartillas';
import { cargarTema, indiceDe, type EntradaTema } from '../../materiales/datos';
import { cargarCatalogo, cargarPensum, type EntradaCatalogo, type Pensum, type Unidad } from '../../pensum/datos';
import type { ContextoTema, MateriaFicha, PalabraFuente } from './tipos';

/** Fuente escolar de trazo claro usada en las fichas imprimibles y en texto punteado. */
export const FUENTE_ESCOLAR = "'Didact Gothic', sans-serif";

interface CartillaLigera {
  territorios?: {
    misiones?: {
      id: string;
      titulo?: string;
      palabras?: { en?: string; es?: string; icono?: string; pronuncia?: string }[];
    }[];
  }[];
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

/** Construye el contexto completo de un tema (palabras reales de materiales, cartilla.json o pensum.json). */
export async function resolverContextoTema(
  paquete: PaqueteCartillaFichas,
  claveTema: string,
): Promise<ContextoTema> {
  const { pensum, temasListos, cartillaJson } = paquete;
  const materia = (['Matemáticas', 'Español', 'Inglés', 'Artística'].includes(pensum.materia)
    ? pensum.materia
    : 'Matemáticas') as MateriaFicha;

  const baseCartilla = rutaCartilla(pensum.cartilla);
  const palabras: PalabraFuente[] = [];
  const vistos = new Set<string>();
  const sumarPalabra = (p: PalabraFuente) => {
    const k = `${p.en.toLowerCase()}|${p.es.toLowerCase()}`;
    if (!p.en.trim() || vistos.has(k)) return;
    vistos.add(k);
    palabras.push(p);
  };

  // Caso 1: tema con materiales listos ("m:<id>")
  if (claveTema.startsWith('m:')) {
    const idTema = claveTema.slice(2);
    const entrada = temasListos.find((t) => t.id === idTema);
    if (entrada) {
      const doc = await cargarTema(entrada, pensum.cartilla).catch(() => null);
      if (doc) {
        for (const p of doc.palabras) {
          sumarPalabra({
            en: p.en,
            es: p.es,
            suena: p.suena,
            imagenCartilla: p.imagen ? baseCartilla + p.imagen : undefined,
          });
        }
      }
      const unidadRel = entrada.unidad ? pensum.unidades.find((u) => u.id === entrada.unidad) : pensum.unidades[0];
      return {
        cartillaId: pensum.cartilla,
        materia,
        grado: pensum.grado,
        gradoNombre: pensum.gradoNombre,
        tituloTema: entrada.nombre,
        unidadId: unidadRel?.id ?? entrada.id,
        temasPensum: unidadRel?.temas ?? [entrada.titulo],
        palabras,
        idsTema: [entrada.id],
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
      if (doc) {
        for (const p of doc.palabras) {
          sumarPalabra({
            en: p.en,
            es: p.es,
            suena: p.suena,
            imagenCartilla: p.imagen ? baseCartilla + p.imagen : undefined,
          });
        }
      }
    }
  }

  // Si aún faltan palabras y existe cartilla.json, se leen las misiones del periodo correspondiente.
  if (palabras.length < 6 && cartillaJson?.territorios?.length && unidad) {
    const idxPeriodo = Math.max(0, Math.min(cartillaJson.territorios.length - 1, (unidad.periodo['4'] ?? 1) - 1));
    const territorio = cartillaJson.territorios[idxPeriodo] ?? cartillaJson.territorios[0];
    for (const m of territorio?.misiones ?? []) {
      for (const p of m.palabras ?? []) {
        if (p.en) {
          sumarPalabra({
            en: p.en,
            es: p.es ?? '',
            suena: p.pronuncia,
            imagenCartilla: p.icono ? baseCartilla + p.icono : undefined,
          });
        }
      }
      if (palabras.length >= 12) break;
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
    temasPensum: unidad?.temas ?? [],
    palabras,
    idsTema: unidad ? temasListos.filter((t) => t.unidad === unidad.id).map((t) => t.id) : [],
  };
}
