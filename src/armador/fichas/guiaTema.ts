// Generador de Guías de trabajo por tema (Parte 3) y persistencia local de ediciones del docente.
// Todas las correcciones del docente (metas, reto, nota para la casa) se guardan solo en localStorage
// del navegador (nunca en Supabase), igual que el encabezado institucional.
import type { ContenidoTemaAdaptado } from './adaptadorTema';
import { silabas } from './ejercicios';
import { buscarDibujoParaPalabra, generarFicha, recortarPalabras, sugerirOpciones, TIPOS_FICHA, tiposDeMateria } from './generador';
import { formatearHora, formatearPesos, ordenarOracionDisponible } from './generadorP5';
import type {
  BloquePracticaGuia,
  ContextoTema,
  DefinicionTipoFicha,
  Dificultad,
  EjemploGuia,
  GuiaTemaGenerada,
  MateriaFicha,
  OpcionesFicha,
  OpcionesGuiaTema,
  RetoFinalGuia,
  TipoFichaId,
} from './tipos';

const PERSONAJES_GUIA: Record<MateriaFicha, string> = {
  Matemáticas: 'fichas/dibujos/personajes/cuadrito.webp',
  Español: 'fichas/dibujos/personajes/renglon.webp',
  Inglés: 'fichas/dibujos/personajes/postal.webp',
  Artística: 'fichas/dibujos/personajes/goma-bata.webp',
};

/** Tipos que requieren la página entera en páginas 2 o 3 de la guía para no quedar apretados (R1). */
export const TIPOS_PAGINA_COMPLETA_GUIA = new Set<TipoFichaId>([
  'sopa-letras',
  'laberinto',
  'colorear-clave',
  'unir-puntos',
  'colorear',
]);

export function esTipoPaginaCompletaGuia(tipo: TipoFichaId): boolean {
  return TIPOS_PAGINA_COMPLETA_GUIA.has(tipo);
}

/** Detecta temas de Matemáticas centrados en espacio, posiciones, formas, patrones o medida (no numéricos). */
export function esTemaEspacialOMedida(contexto: ContextoTema): boolean {
  if (contexto.materia !== 'Matemáticas') return false;
  const texto = `${contexto.tituloTema} ${contexto.temasPensum.join(' ')} ${contexto.palabras.map((p) => p.es || p.en).join(' ')}`.toLowerCase();
  const esEspacial = /espacio|d[oó]nde|arriba|abajo|encima|debajo|dentro|fuera|delante|detr[aá]s|cerca|lejos|ubic|posici|figura|forma|geom|medid|tama[ñn]o|largo|corto|patr[oó]n|agrupar|clasific/.test(texto);
  const esNumerico = /n[úu]mero|contar|cantidad|suma|resta|multiplic|divis|tabla|operaci|decena|centena/.test(texto);
  return esEspacial && !esNumerico;
}

/** Tipos disponibles en los selectores de la guía según la materia y el tema (incluye completar y cuadrícula en Matemáticas). */
export function tiposParaGuia(contexto: ContextoTema): DefinicionTipoFicha[] {
  const base = tiposDeMateria(contexto.materia).filter(
    (t) => t.id !== 'ordenar-oracion' || ordenarOracionDisponible(contexto),
  );
  if (contexto.materia !== 'Matemáticas') return base;
  const ids = new Set(base.map((t) => t.id));
  const extras: TipoFichaId[] = ['completar-palabra', 'dibujar-guia'];
  const agregados = extras
    .filter((id) => !ids.has(id))
    .map((id) => TIPOS_FICHA.find((t) => t.id === id))
    .filter((t): t is DefinicionTipoFicha => Boolean(t));
  return [...base, ...agregados];
}

/** Tipos compactos aptos para el calentamiento de Página 1 o para compartir media página. */
export function tiposCompactosDeMateria(materia: MateriaFicha): TipoFichaId[] {
  return tiposDeMateria(materia)
    .map((t) => t.id)
    .filter((id) => !TIPOS_PAGINA_COMPLETA_GUIA.has(id));
}

export function tiposCompactosParaGuia(contexto: ContextoTema): DefinicionTipoFicha[] {
  return tiposParaGuia(contexto).filter((t) => !TIPOS_PAGINA_COMPLETA_GUIA.has(t.id));
}

// ---------------------------------------------------------------- Persistencia local (solo navegador)

const LLAVE_EDICIONES_GUIA = 'pc_fichas_guia_ediciones_v1';

export interface EdicionLocalGuia {
  metasEditables?: string[];
  retoEditable?: string;
  notaCasaEditable?: string;
}

type MapaEdicionesGuia = Record<string, EdicionLocalGuia>;

function claveEdicion(cartillaId: string, claveTema: string): string {
  return `${cartillaId}::${claveTema}`;
}

function leerMapaEdiciones(): MapaEdicionesGuia {
  try {
    const raw = localStorage.getItem(LLAVE_EDICIONES_GUIA);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as MapaEdicionesGuia) : {};
  } catch {
    return {};
  }
}

function escribirMapaEdiciones(mapa: MapaEdicionesGuia): void {
  try {
    const entradas = Object.entries(mapa);
    const acotado = entradas.length > 40 ? Object.fromEntries(entradas.slice(entradas.length - 40)) : mapa;
    localStorage.setItem(LLAVE_EDICIONES_GUIA, JSON.stringify(acotado));
  } catch {
    // Sin almacenamiento local disponible: las ediciones viven solo en memoria de esta sesión.
  }
}

export function cargarEdicionLocalGuia(cartillaId: string, claveTema: string): EdicionLocalGuia | null {
  const mapa = leerMapaEdiciones();
  return mapa[claveEdicion(cartillaId, claveTema)] ?? null;
}

export function guardarEdicionLocalGuia(
  cartillaId: string,
  claveTema: string,
  edicion: EdicionLocalGuia,
): void {
  const mapa = leerMapaEdiciones();
  const k = claveEdicion(cartillaId, claveTema);
  mapa[k] = { ...mapa[k], ...edicion };
  escribirMapaEdiciones(mapa);
}

export function limpiarEdicionLocalGuia(cartillaId: string, claveTema: string): void {
  const mapa = leerMapaEdiciones();
  delete mapa[claveEdicion(cartillaId, claveTema)];
  escribirMapaEdiciones(mapa);
}

// ---------------------------------------------------------------- Sugerencia de bloques progresivos

/** Sugiere 5 bloques [calentamiento, p2a, p2b, p3a, p3b] ordenados de menor a mayor dificultad según el tema. */
export function sugerirTiposBloquesGuia(contexto: ContextoTema): TipoFichaId[] {
  const t = `${contexto.tituloTema} ${contexto.temasPensum.join(' ')}`.toLowerCase();
  const disp = new Set(tiposParaGuia(contexto).map((d) => d.id));
  const filtrar = (lista: TipoFichaId[]): TipoFichaId[] => {
    const validos = lista.filter((id) => disp.has(id));
    const compactos = tiposCompactosParaGuia(contexto).map((d) => d.id);
    const respaldo = compactos[0] ?? 'relacionar';
    while (validos.length < 5) validos.push(compactos[validos.length % Math.max(1, compactos.length)] ?? respaldo);
    // El calentamiento (índice 0) siempre es compacto para convivir con la portada y el ejemplo en Página 1.
    if (TIPOS_PAGINA_COMPLETA_GUIA.has(validos[0])) {
      validos[0] = respaldo;
    }
    return validos.slice(0, 5);
  };

  if (contexto.materia === 'Matemáticas') {
    if (esTemaEspacialOMedida(contexto)) {
      // Temas de posiciones, espacio, formas o medida: usan palabras, dibujos y cuadrícula en vez de conteo/números.
      return filtrar(['relacionar', 'completar-palabra', 'texto-punteado', 'sopa-letras', 'dibujar-guia']);
    }
    if (contexto.grado === 0) {
      return filtrar(['trazar-numeros', 'contar-escribir', 'trazar-numeros', 'secuencia-numerica', 'comparar-numeros']);
    }
    if (/multiplic|tabla|divis/.test(t) || contexto.grado >= 3) {
      return filtrar(['sumas-restas', 'descomponer', 'incognita', 'doble-mitad', 'secuencia-numerica']);
    }
    if (contexto.grado === 1) {
      return filtrar(['contar-escribir', 'sumas-restas', 'secuencia-numerica', 'comparar-numeros', 'incognita']);
    }
    return filtrar(['sumas-restas', 'descomponer', 'comparar-numeros', 'incognita', 'doble-mitad']);
  }

  if (contexto.materia === 'Español') {
    if (contexto.grado === 0) {
      return filtrar(['trazar-letras', 'silaba-inicial', 'completar-palabra', 'ordenar-letras', 'texto-punteado']);
    }
    if (contexto.grado <= 2) {
      return filtrar(['completar-palabra', 'silaba-inicial', 'contar-silabas', 'separar-silabas', 'mayusculas']);
    }
    return filtrar(['completar-palabra', 'separar-silabas', 'mayusculas', 'ordenar-letras', 'relacionar']);
  }

  if (contexto.materia === 'Inglés') {
    return filtrar(['vocabulario-ingles', 'relacionar', 'completar-palabra', 'traducir', 'ordenar-letras']);
  }

  // Artística: calentamiento en cuadrícula + páginas 2 y 3 con actividades visuales de página completa (R1)
  return filtrar(['dibujar-guia', 'colorear-clave', 'dibujar-guia', 'unir-puntos', 'dibujar-guia']);
}

export function sugerirOpcionesGuia(
  adaptado: ContenidoTemaAdaptado,
  claveTema: string,
  prev?: Partial<OpcionesGuiaTema>,
): OpcionesGuiaTema {
  const edicion = cargarEdicionLocalGuia(adaptado.contexto.cartillaId, claveTema);
  return {
    extension: prev?.extension ?? 'completa',
    papel: prev?.papel ?? 'carta',
    ahorrarTinta: prev?.ahorrarTinta ?? true,
    incluirAutoevaluacion: prev?.incluirAutoevaluacion ?? true,
    incluirNotaCasa: prev?.incluirNotaCasa ?? true,
    incluirRespuestas: prev?.incluirRespuestas ?? false,
    metasEditables: edicion?.metasEditables?.length ? edicion.metasEditables : [...adaptado.metasNino],
    retoEditable: edicion?.retoEditable ?? '',
    notaCasaEditable: edicion?.notaCasaEditable ?? '',
    tiposBloques: sugerirTiposBloquesGuia(adaptado.contexto),
    semilla: prev?.semilla ?? 1,
  };
}

// ---------------------------------------------------------------- Ejemplo resuelto y Reto final

function construirEjemploGuia(adaptado: ContenidoTemaAdaptado): EjemploGuia {
  const { contexto, explicacionNino } = adaptado;
  const titLow = `${contexto.tituloTema} ${contexto.temasPensum.join(' ')}`.toLowerCase();

  if (contexto.materia === 'Matemáticas') {
    if (esTemaEspacialOMedida(contexto)) {
      const palabrasTema = contexto.palabras
        .map((p) => (p.es || p.en || '').trim())
        .filter((w) => w.length >= 2 && w.length <= 18);
      const frases: string[] = [];
      if (palabrasTema.length > 0) {
        frases.push(`Palabras del tema: ${palabrasTema.slice(0, 6).join(' · ')}.`);
      }
      for (const f of explicacionNino.frasesEjemplo) {
        if (frases.length >= 3) break;
        if (!frases.includes(f)) frases.push(f);
      }
      if (frases.length === 0) {
        frases.push(
          'Arriba y abajo · Encima y debajo · Dentro y fuera · Cerca y lejos.',
          'El balón está dentro de la caja. El gato está encima de la silla.',
        );
      }
      return {
        textoExplicacion: explicacionNino.texto,
        modo: 'frases',
        frases: frases.slice(0, 3),
      };
    }
    if (/n[úu]mero|contar|cantidad/.test(titLow) || contexto.grado === 0) {
      const dibujo = buscarDibujoParaPalabra('apple', 'manzana')?.ruta;
      return {
        textoExplicacion: explicacionNino.texto,
        modo: 'conteo',
        conteo: { cantidad: 4, dibujoRuta: dibujo, etiqueta: '1 · 2 · 3 · 4  →  Hay 4' },
      };
    }
    if (contexto.grado === 1) {
      const dibujo = buscarDibujoParaPalabra('ball', 'pelota')?.ruta;
      return {
        textoExplicacion: explicacionNino.texto,
        modo: 'operacion',
        operacion: { a: 3, b: 2, signo: '+', resultado: 5, dibujoRuta: dibujo },
      };
    }
    if (contexto.grado >= 3 && /multiplic|tabla/.test(titLow)) {
      return {
        textoExplicacion: explicacionNino.texto,
        modo: 'operacion',
        operacion: { a: 4, b: 3, signo: '×', resultado: 12 },
      };
    }
    return {
      textoExplicacion: explicacionNino.texto,
      modo: 'operacion',
      operacion: { a: 12, b: 5, signo: '+', resultado: 17 },
    };
  }

  if (contexto.materia === 'Inglés') {
    const tarjetas = contexto.palabras
      .filter((p) => p.en.trim())
      .slice(0, 3)
      .map((p) => {
        const ruta = buscarDibujoParaPalabra(p.en, p.es)?.ruta;
        return { en: p.en.trim(), es: p.es.trim(), dibujoRuta: ruta };
      });
    if (tarjetas.length > 0) {
      return {
        textoExplicacion: explicacionNino.texto,
        modo: 'vocabulario',
        vocabulario: tarjetas,
      };
    }
  }

  if (contexto.materia === 'Español') {
    const candidatas = contexto.palabras
      .map((p) => (p.es || p.en).trim().toLowerCase())
      .filter((w) => w.length >= 4 && !/\s/.test(w) && /^[a-záéíóúüñ]+$/.test(w));
    const base = candidatas.length >= 2 ? candidatas.slice(0, 2) : ['casa', 'pelota'];
    return {
      textoExplicacion: explicacionNino.texto,
      modo: 'silabas',
      silabas: base.map((w) => ({ palabra: w, partes: silabas(w) })),
    };
  }

  const frases = explicacionNino.frasesEjemplo.length > 0
    ? explicacionNino.frasesEjemplo.slice(0, 2)
    : ['Mira primero las líneas guía del modelo y luego traza despacio en tu espacio.'];
  return {
    textoExplicacion: explicacionNino.texto,
    modo: 'frases',
    frases,
  };
}

function construirRetoFinal(adaptado: ContenidoTemaAdaptado, retoEditable?: string): RetoFinalGuia {
  const { contexto } = adaptado;
  const titLow = contexto.tituloTema.toLowerCase();
  const modo: 'dibujar' | 'escribir' = contexto.grado <= 1 || contexto.materia === 'Artística' ? 'dibujar' : 'escribir';

  let consigna = '';
  let respuestaEsperada = '';

  if (contexto.materia === 'Matemáticas') {
    if (contexto.grado === 0) {
      if (/espacio|d[oó]nde|arriba|abajo/.test(titLow)) {
        consigna = 'Dibuja una mesa en el centro, un balón encima y un zapato debajo.';
        respuestaEsperada = 'Dibujo con un balón encima de la mesa y un zapato debajo.';
      } else {
        consigna = 'Dibuja en el recuadro tantas pelotas como dedos tienes en una mano y escribe el número.';
        respuestaEsperada = '5 pelotas y el número 5.';
      }
    } else if (contexto.grado === 1) {
      consigna = 'Dibuja 4 estrellas y luego 3 más. Escribe cuántas tienes en total.';
      respuestaEsperada = '4 + 3 = 7.';
    } else {
      consigna = `Inventa un problema corto sobre ${contexto.tituloTema.toLowerCase()} y escribe su respuesta.`;
      respuestaEsperada = 'Respuesta abierta revisada por el docente según el tema.';
    }
  } else if (contexto.materia === 'Inglés') {
    const muestra = contexto.palabras.slice(0, 2).map((p) => p.en).filter(Boolean);
    if (contexto.grado <= 1) {
      consigna = muestra.length > 0
        ? `Dibuja en el recuadro tu palabra favorita de hoy (${muestra.join(' o ')}) y escríbela en inglés.`
        : 'Dibuja en el recuadro una palabra que aprendiste hoy y escríbela en inglés.';
      respuestaEsperada = muestra.length > 0 ? `Dibujo correspondiente y palabra (${muestra.join(' / ')}).` : 'Dibujo + palabra en inglés.';
    } else {
      consigna = `Escribe dos oraciones cortas en inglés usando palabras de ${contexto.tituloTema}.`;
      respuestaEsperada = 'Dos oraciones cortas usando vocabulario del tema.';
    }
  } else if (contexto.materia === 'Español') {
    if (contexto.grado <= 1) {
      consigna = 'Dibuja algo que te guste de este tema y escribe su nombre debajo.';
      respuestaEsperada = 'Dibujo y escritura espontánea del nombre.';
    } else {
      consigna = `Escribe dos oraciones usando palabras de ${contexto.tituloTema.toLowerCase()} con mayúscula inicial y punto.`;
      respuestaEsperada = 'Dos oraciones con mayúscula inicial y punto final.';
    }
  } else {
    consigna = 'Crea en el recuadro un dibujo propio usando las líneas y formas que practicaste hoy.';
    respuestaEsperada = 'Creación libre del estudiante.';
  }

  const editado = retoEditable?.trim();
  return {
    consigna: editado || consigna,
    modo,
    respuestaEsperada,
  };
}

// ---------------------------------------------------------------- Opciones calibradas por hueco

function cantidadParaHueco(
  tipo: TipoFichaId,
  hueco: 'calentamiento' | 'media' | 'completa',
  grado: number,
  sugerida: number,
): number {
  if (hueco === 'completa') return sugerida;
  if (hueco === 'calentamiento') {
    switch (tipo) {
      case 'trazar-numeros':
      case 'trazar-letras':
        return grado === 0 ? 3 : 3;
      case 'contar-escribir':
        return 4;
      case 'sumas-restas':
        return 4;
      case 'vocabulario-ingles':
      case 'silaba-inicial':
      case 'relacionar':
      case 'ordenar-letras':
        return 3;
      case 'completar-palabra':
      case 'secuencia-numerica':
        return 2;
      case 'texto-punteado':
        return 3;
      case 'monedas-billetes':
      case 'recta-numerica':
      case 'ordenar-oracion':
        return 2;
      case 'relojes':
        return grado === 0 ? 2 : 4;
      default:
        return 4;
    }
  }
  // Hueco de media página (Pág. 2 o Pág. 3 con 2 bloques apilados)
  switch (tipo) {
    case 'trazar-numeros':
    case 'trazar-letras':
      return 4;
    case 'contar-escribir':
      return 4;
    case 'sumas-restas':
      return 6;
    case 'vocabulario-ingles':
    case 'silaba-inicial':
    case 'relacionar':
    case 'ordenar-letras':
    case 'completar-palabra':
      return 4;
    case 'secuencia-numerica':
      return 3;
    case 'texto-punteado':
      return 4;
    case 'monedas-billetes':
    case 'recta-numerica':
    case 'ordenar-oracion':
      return 3;
    case 'relojes':
      return grado === 0 ? 3 : 4;
    default:
      return 6;
  }
}

function construirBloque(
  contexto: ContextoTema,
  tipo: TipoFichaId,
  numero: number,
  hueco: 'calentamiento' | 'media' | 'completa',
  dificultad: Dificultad,
  etiquetaNivel: 'Fácil' | 'Medio' | 'Reto',
  tituloSeccion: string,
  opGuia: OpcionesGuiaTema,
  semillaBloque: number,
  ajusteRango?: { min: number; max: number },
): BloquePracticaGuia {
  const sug = sugerirOpciones(contexto, tipo, semillaBloque);
  const cantidad = cantidadParaHueco(tipo, hueco, contexto.grado, sug.cantidad);
  const opFicha: OpcionesFicha = {
    ...sug,
    papel: opGuia.papel,
    orientacion: 'vertical',
    hojasPorPagina: 1,
    dificultad,
    cantidad,
    cantidadManual: hueco !== 'completa',
    aspectoCuerpo: hueco === 'completa' ? 1.15 : hueco === 'media' ? 0.55 : 0.4,
    ahorrarTinta: opGuia.ahorrarTinta,
    conRespuestas: false,
    conAutoevaluacion: false,
    renglonLibre: false,
    semilla: semillaBloque,
  };
  if (ajusteRango) {
    opFicha.rangoMin = ajusteRango.min;
    opFicha.rangoMax = ajusteRango.max;
  }
  if (tipo === 'dibujar-guia' && hueco !== 'completa') {
    opFicha.modoGuia = 'cuadricula';
  }
  if (tipo === 'texto-punteado' && hueco !== 'completa') {
    opFicha.orientacion = 'horizontal';
  }

  // En temas de espacio/posiciones/medida (no numéricos), los bloques usan las palabras del tema en vez de números.
  let contextoBloque = contexto;
  if (esTemaEspacialOMedida(contexto)) {
    const palabrasEspaciales = contexto.palabras
      .map((p) => (p.es || p.en || '').trim().toLowerCase())
      .filter((w) => w.length >= 3 && !/\s/.test(w) && /^[a-záéíóúüñ]+$/.test(w));
    const lista = palabrasEspaciales.length >= 4
      ? palabrasEspaciales
      : ['arriba', 'abajo', 'dentro', 'fuera', 'cerca', 'lejos'];
    if (palabrasEspaciales.length < 4) {
      contextoBloque = {
        ...contexto,
        palabras: lista.map((w) => ({ en: w, es: w })),
      };
    }
    if (tipo === 'relacionar') {
      opFicha.modoRelacionar = 'imagen-palabra';
    }
    if (tipo === 'texto-punteado') {
      const i0 = Math.abs(semillaBloque + numero) % lista.length;
      const w1 = lista[i0];
      const w2 = lista[(i0 + 1) % lista.length];
      opFicha.textoPunteado = `${w1} ${w2}`.length <= 16 ? `${w1} ${w2}` : recortarPalabras(w1);
    }
  }

  let ficha = generarFicha(contextoBloque, tipo, opFicha);
  let fichaRespaldoSinDibujo: BloquePracticaGuia['fichaRespaldoSinDibujo'];

  // Si un bloque "relacionar" en modo imagen-palabra tiene pares con la misma palabra en ambos lados,
  // nunca debe quedar resuelto solo cuando falta el dibujo: si ya llega sin ruta lo cambiamos ahora,
  // y si depende de dibujos externos dejamos un bloque alternativo (completar-palabra) por si no cargan.
  if (ficha.tipo === 'relacionar' && ficha.modo === 'imagen-palabra') {
    const paresMismaPalabra = ficha.pares.filter(
      (p) => (p.izqTexto ?? '').trim().toLowerCase() === p.derTexto.trim().toLowerCase() && p.derTexto.trim() !== '',
    );
    const faltaRutaAhora = paresMismaPalabra.some((p) => !p.izqDibujoRuta);
    if (paresMismaPalabra.length > 0) {
      const tipoAlt: TipoFichaId = 'completar-palabra';
      const sugAlt = sugerirOpciones(contextoBloque, tipoAlt, semillaBloque + 503);
      const opAlt: OpcionesFicha = {
        ...opFicha,
        ...sugAlt,
        papel: opGuia.papel,
        orientacion: 'vertical',
        hojasPorPagina: 1,
        dificultad,
        cantidad: cantidadParaHueco(tipoAlt, hueco, contexto.grado, sugAlt.cantidad),
        cantidadManual: hueco !== 'completa',
        aspectoCuerpo: opFicha.aspectoCuerpo,
        ahorrarTinta: opGuia.ahorrarTinta,
        conRespuestas: false,
        conAutoevaluacion: false,
        renglonLibre: false,
        semilla: semillaBloque + 503,
      };
      const alt = generarFicha(contextoBloque, tipoAlt, opAlt);
      if (faltaRutaAhora) {
        if (alt.tipo === 'completar-palabra' && !alt.items.some((it) => Boolean(it.dibujoRuta))) {
          alt.consigna = alt.consigna.replace(/^Mira cada dibujo y\s+/i, (m) => (m ? '' : '')).replace(/^c/, 'C');
          if (!/^Completa/i.test(alt.consigna)) {
            alt.consigna = contexto.materia === 'Inglés'
              ? 'Completa cada palabra con las letras de arriba.'
              : 'Completa cada palabra con la sílaba de arriba.';
          }
        }
        ficha = alt;
      } else {
        fichaRespaldoSinDibujo = alt;
      }
    }
  }

  // En bloques de media página o calentamiento, si dibujar-guia es cuadrícula solo necesitamos 1 figura
  if (ficha.tipo === 'dibujar-guia' && hueco !== 'completa') {
    ficha.segundaFigura = undefined;
  }
  // En texto-punteado compacto, acotamos las filas al tamaño del bloque
  if (ficha.tipo === 'texto-punteado' && hueco !== 'completa') {
    const maxFilas = hueco === 'calentamiento' ? 3 : 4;
    ficha.filas = ficha.filas.slice(0, maxFilas);
  }

  return {
    numero,
    etiquetaNivel,
    tituloSeccion,
    paginaCompleta: hueco === 'completa',
    ficha,
    fichaRespaldoSinDibujo,
  };
}

/** Genera la estructura completa de la Guía de trabajo por tema lista para vista previa y PDF. */
export function generarGuiaTema(
  adaptado: ContenidoTemaAdaptado,
  op: OpcionesGuiaTema,
): GuiaTemaGenerada {
  const { contexto } = adaptado;
  const tiposBase = op.tiposBloques.length >= 5 ? op.tiposBloques : sugerirTiposBloquesGuia(contexto);
  const compactos = tiposCompactosDeMateria(contexto.materia);
  const tipoCalentamiento = TIPOS_PAGINA_COMPLETA_GUIA.has(tiposBase[0]) ? (compactos[0] ?? 'relacionar') : tiposBase[0];

  const semillaBase = Math.max(1, op.semilla);

  // Calentamiento en Página 1 (siempre fácil y compacto)
  const rangoCalentamiento =
    tipoCalentamiento === 'trazar-numeros' && contexto.grado === 0 ? { min: 1, max: 5 } : undefined;
  const calentamiento = construirBloque(
    contexto,
    tipoCalentamiento,
    1,
    'calentamiento',
    'basica',
    'Fácil',
    '1. Empieza aquí',
    op,
    semillaBase + 11,
    rangoCalentamiento,
  );

  const paginasPractica: BloquePracticaGuia[][] = [];

  if (op.extension === 'compacta') {
    // Versión compacta (2 págs.): en la parte superior de Página 2 va 1 bloque compacto de nivel medio.
    const t2 = TIPOS_PAGINA_COMPLETA_GUIA.has(tiposBase[1]) ? (compactos[1] ?? compactos[0] ?? 'relacionar') : tiposBase[1];
    const bloque2 = construirBloque(
      contexto,
      t2,
      2,
      'media',
      'media',
      'Medio',
      '2. Practica lo aprendido',
      op,
      semillaBase + 29,
    );
    paginasPractica.push([bloque2]);
  } else {
    // Versión completa (4 págs.): Página 2 y Página 3 de práctica progresiva (con soporte R1 página completa).
    let num = 2;

    // Página 2
    const t2a = tiposBase[1];
    if (TIPOS_PAGINA_COMPLETA_GUIA.has(t2a)) {
      paginasPractica.push([
        construirBloque(contexto, t2a, num++, 'completa', 'media', 'Medio', `${num - 1}. Practica`, op, semillaBase + 29),
      ]);
    } else {
      const t2b = TIPOS_PAGINA_COMPLETA_GUIA.has(tiposBase[2])
        ? (compactos.find((x) => x !== t2a) ?? t2a)
        : tiposBase[2];
      const rango2b =
        t2b === 'trazar-numeros' && contexto.grado === 0 ? { min: 6, max: 10 } : undefined;
      const b2a = construirBloque(contexto, t2a, num++, 'media', 'basica', 'Fácil', `${num - 1}. Practica`, op, semillaBase + 29);
      const b2b = construirBloque(
        contexto,
        t2b,
        num++,
        'media',
        'media',
        'Medio',
        `${num - 1}. Sigue practicando`,
        op,
        semillaBase + 47,
        rango2b,
      );
      paginasPractica.push([b2a, b2b]);
    }

    // Página 3
    const t3a = tiposBase[3];
    if (TIPOS_PAGINA_COMPLETA_GUIA.has(t3a)) {
      paginasPractica.push([
        construirBloque(contexto, t3a, num++, 'completa', 'alta', 'Reto', `${num - 1}. Sube el nivel`, op, semillaBase + 71),
      ]);
    } else {
      const t3b = TIPOS_PAGINA_COMPLETA_GUIA.has(tiposBase[4])
        ? (compactos.find((x) => x !== t3a) ?? t3a)
        : tiposBase[4];
      const b3a = construirBloque(contexto, t3a, num++, 'media', 'media', 'Medio', `${num - 1}. Sube el nivel`, op, semillaBase + 71);
      const b3b = construirBloque(contexto, t3b, num++, 'media', 'alta', 'Reto', `${num - 1}. Aplica lo aprendido`, op, semillaBase + 89);
      paginasPractica.push([b3a, b3b]);
    }
  }

  const metasLimpias = op.metasEditables.map((m) => m.trim()).filter(Boolean);
  const notaCasaEditada = op.notaCasaEditable?.trim();
  const notaCasa = notaCasaEditada
    ? {
        resumen: notaCasaEditada,
        invitacion: '',
        palabrasRepaso: adaptado.notaCasa.palabrasRepaso,
      }
    : adaptado.notaCasa;

  return {
    cartillaId: contexto.cartillaId,
    materia: contexto.materia,
    grado: contexto.grado,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    tituloGuia: `Guía de trabajo · ${contexto.tituloTema}`,
    personajeRuta: PERSONAJES_GUIA[contexto.materia],
    extension: op.extension,
    ahorrarTinta: op.ahorrarTinta,
    metas: metasLimpias,
    ejemplo: construirEjemploGuia(adaptado),
    calentamiento,
    paginasPractica,
    reto: construirRetoFinal(adaptado, op.retoEditable),
    preguntasCaritas: adaptado.preguntasCaritas,
    incluirAutoevaluacion: op.incluirAutoevaluacion,
    notaCasa,
    incluirNotaCasa: op.incluirNotaCasa,
    incluirRespuestas: op.incluirRespuestas,
    totalPaginasEstudiante: op.extension === 'compacta' ? 2 : 4,
  };
}

/** Resume en texto corto las respuestas de un bloque para la hoja de respuestas del docente. */
export function resumirRespuestasBloque(ficha: BloquePracticaGuia['ficha']): string {
  switch (ficha.tipo) {
    case 'trazar-numeros':
      return `Trazos: ${ficha.filas.map((f) => f.valor).join(', ')}.`;
    case 'trazar-letras':
      return `Letras: ${ficha.filas.map((f) => `${f.mayuscula}/${f.minuscula}`).join(', ')}.`;
    case 'contar-escribir':
      return ficha.items.map((it, i) => `${i + 1}) ${it.cantidad}`).join('  ·  ');
    case 'sumas-restas':
      return ficha.items.map((it) => `${it.a} ${it.signo} ${it.b} = ${it.resultado}`).join('  ·  ');
    case 'secuencia-numerica':
      if (ficha.modo === 'anterior-siguiente') {
        return ficha.anteriorSiguiente.map((x) => `${x.anterior} - ${x.centro} - ${x.siguiente}`).join('  ·  ');
      }
      return ficha.series
        .map((s, i) => `${i + 1}) ${s.casillas.map((c) => (c.oculto ? `[${c.valor}]` : c.valor)).join(', ')}`)
        .join('  |  ');
    case 'silaba-inicial':
      return ficha.pares.map((p) => `${p.palabra} (${p.silaba})`).join('  ·  ');
    case 'vocabulario-ingles':
      return ficha.items.map((it) => `${it.en} = ${it.es || it.en}`).join('  ·  ');
    case 'relacionar':
      return ficha.pares.map((p) => `${p.izqTexto ?? p.izqCantidad ?? 'Dibujo'} → ${p.derTexto}`).join('  ·  ');
    case 'completar-palabra':
      return ficha.items.map((it) => `${it.palabraCompleta} (${it.faltante})`).join('  ·  ');
    case 'ordenar-letras':
      return ficha.items.map((it) => it.palabra).join('  ·  ');
    case 'sopa-letras':
      return `Palabras escondidas: ${ficha.palabras.map((p) => p.texto.toUpperCase()).join(', ')}.`;
    case 'colorear-clave':
      return ficha.figura ? `Figura revelada: ${ficha.figura}.` : 'Seguir la clave de color/forma.';
    case 'unir-puntos':
      return `Figura descubierta: ${ficha.nombreFigura}.`;
    case 'dibujar-guia':
      return ficha.segundaFigura
        ? `Figuras: ${ficha.nombreFigura} y ${ficha.segundaFigura.nombre}.`
        : `Figura: ${ficha.nombreFigura}.`;
    case 'laberinto':
      return 'Camino continuo desde ENTRADA hasta META sin cruzar paredes.';
    case 'colorear':
      return 'Coloreado libre con cuidado dentro de las líneas.';
    case 'texto-punteado':
      return `Trazo guiado: «${ficha.textoBase}».`;
    case 'monedas-billetes':
      return ficha.items
        .map((it, i) =>
          ficha.modo === 'vueltas' && it.vueltas !== undefined
            ? `${i + 1}) ${formatearPesos(it.vueltas)}`
            : `${i + 1}) ${formatearPesos(it.valorObjetivo)}`,
        )
        .join('  ·  ');
    case 'relojes':
      return ficha.items
        .map((it, i) =>
          ficha.modo === 'transcurrido' && it.horaFin
            ? `${i + 1}) ${formatearHora(it.hora)} → ${formatearHora(it.horaFin)} (${it.minutosPasados ?? 0} min)`
            : `${i + 1}) ${formatearHora(it.hora)}`,
        )
        .join('  ·  ');
    case 'recta-numerica':
      return ficha.items
        .map((it, i) => {
          if (it.salto) return `${i + 1}) ${it.salto.resultadoEtiqueta}`;
          const falt = it.marcas.filter((m) => m.oculto).map((m) => (m.letra ? `${m.letra}=${m.etiqueta}` : m.etiqueta));
          return `${i + 1}) ${falt.join(', ')}`;
        })
        .join('  ·  ');
    case 'ordenar-oracion':
      return ficha.items.map((it, i) => `${i + 1}) ${it.oracion}`).join('  ·  ');
    default:
      return ficha.ejercicios
        .map((e, i) => `${i + 1}) ${e.respuestas.join(', ')}`)
        .join('  ·  ');
  }
}
