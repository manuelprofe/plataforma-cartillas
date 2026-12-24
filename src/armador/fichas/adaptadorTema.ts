// Adaptador real de contenido por tema para Guías de trabajo (Parte 3) y Evaluaciones (Parte 4).
// Lee los bloques reales de public/cartillas/<cartilla>/materiales/<tema>.json vía cargarTema()
// (sin modificar src/materiales/datos.ts) y pensum.json, separando lo docente de lo que ve el niño.
import { rutaCartilla } from '../../cartillas';
import { cargarTema, textoOpcion, type Bloque, type Material, type TemaDoc, type Ver } from '../../materiales/datos';
import type { Unidad } from '../../pensum/datos';
import { resolverContextoTema, type PaqueteCartillaFichas } from './fuentes';
import type { ContextoTema, MateriaFicha, NotaCasaGuia, PalabraFuente } from './tipos';

export interface ItemPruebaAdaptado {
  numero: number;
  fila: string;
  objetivo: string;
  opciones: { palabra: string; imagen?: string }[];
  /** Índice basado en 1 (1..opciones.length) de la respuesta correcta. */
  respuesta: number;
  /** Con este campo las opciones van escritas: el tema es para quien ya lee. */
  ver?: Ver;
}

/** Ejercicio del repaso del tema: la fuente de unir, completar y verdadero o falso en la evaluación. */
export interface EjercicioRepasoTema {
  id: string;
  tipo: 'escoger' | 'completar' | 'unir' | 'ordenar';
  pregunta: string;
  frase?: string;
  dibujos?: string[];
  opciones?: { texto: string }[];
  correcta?: number;
  parejas?: { a: string; b: string }[];
}

export interface ContenidoTemaAdaptado {
  contexto: ContextoTema;
  tieneMaterialesPropios: boolean;
  metasNino: string[];
  explicacionNino: {
    texto: string;
    frasesEjemplo: string[];
    palabrasEjemplo: PalabraFuente[];
  };
  preguntasCaritas: string[];
  notaCasa: NotaCasaGuia;
  /** Deja lista la lectura real de `prueba` para la Parte 4 (Evaluaciones). */
  itemsPrueba: ItemPruebaAdaptado[];
  casillasObservacion: { columnas: string[]; filas: string[] } | null;
  /** Vacío si el tema no tiene repaso (Transición, 1.° o sin materiales). */
  repaso: EjercicioRepasoTema[];
}

async function cargarRepasoTema(base: string, idTema: string): Promise<EjercicioRepasoTema[]> {
  try {
    const r = await fetch(`${base}repasos/${idTema}.json`);
    if (!r.ok) return [];
    const d = (await r.json()) as { ejercicios?: EjercicioRepasoTema[] };
    return d.ejercicios ?? [];
  } catch {
    return [];
  }
}

function limpiarMarkdown(texto: string): string {
  return texto
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function capitalizar(texto: string): string {
  const limpio = texto.trim();
  if (!limpio) return '';
  return limpio.charAt(0).toUpperCase() + limpio.slice(1);
}

function asegurarPunto(texto: string): string {
  const limpio = texto.trim();
  if (!limpio) return '';
  return /[.!?]$/.test(limpio) ? limpio : `${limpio}.`;
}

/** Convierte una redacción docente en tercera persona a una meta clara y directa para el niño. */
function reescribirMetaParaNino(raw: string): string {
  let t = limpiarMarkdown(raw)
    .replace(/^Objetivo\s*\([^)]*\)\s*:\s*/i, '')
    .replace(/^Objetivo\s*:\s*/i, '')
    .replace(/^Desempeño\s*(?:\([^)]*\))?\s*:\s*/i, '')
    .replace(/^(?:saber\s+(?:hacer|ser)|saber|hacer|ser)\s*[:—–-]*\s*/i, '')
    .replace(/^que\s+(?:el\s+niño|la\s+niña|el\s+estudiante|los\s+niños)\s+/i, '')
    .replace(/^(?:el\s+niño|la\s+niña|el\s+estudiante)\s+/i, '')
    .trim();

  if (!t) return '';

  // Transforma formas verbales en 3.ª persona o subjuntivo comunes en las cartillas a infinitivo claro.
  const reemplazos: [RegExp, string][] = [
    [/^cuente\b/i, 'Contar'],
    [/^cuenta\b/i, 'Contar'],
    [/^reconozca\b/i, 'Reconocer'],
    [/^reconoce\b/i, 'Reconocer'],
    [/^identifique\b/i, 'Identificar'],
    [/^identifica\b/i, 'Identificar'],
    [/^ubique\b/i, 'Ubicar'],
    [/^se\s+ubique\s+y\s+ubique\b/i, 'Ubicar tu cuerpo y'],
    [/^se\s+ubica\s+y\s+ubica\b/i, 'Ubicar tu cuerpo y'],
    [/^describe\b/i, 'Describir'],
    [/^describa\b/i, 'Describir'],
    [/^muestra\b/i, 'Mostrar'],
    [/^muestre\b/i, 'Mostrar'],
    [/^relaciona\b/i, 'Relacionar'],
    [/^relacione\b/i, 'Relacionar'],
    [/^sigue\b/i, 'Seguir'],
    [/^siga\b/i, 'Seguir'],
    [/^dice\b/i, 'Decir'],
    [/^diga\b/i, 'Decir'],
    [/^usa\b/i, 'Usar'],
    [/^use\b/i, 'Usar'],
    [/^escribe\b/i, 'Escribir'],
    [/^escriba\b/i, 'Escribir'],
    [/^lee\b/i, 'Leer'],
    [/^lea\b/i, 'Leer'],
    [/^compara\b/i, 'Comparar'],
    [/^compare\b/i, 'Comparar'],
    [/^resuelve\b/i, 'Resolver'],
    [/^resuelva\b/i, 'Resolver'],
    [/^ordena\b/i, 'Ordenar'],
    [/^ordene\b/i, 'Ordenar'],
    [/^cuida\b/i, 'Cuidar'],
    [/^cuide\b/i, 'Cuidar'],
    [/^se\s+preocupa\s+por\b/i, 'Cuidar'],
    [/^mima\b/i, 'Representar con gestos'],
    [/^mime\b/i, 'Representar con gestos'],
  ];
  for (const [rx, rep] of reemplazos) {
    if (rx.test(t)) {
      t = t.replace(rx, rep);
      break;
    }
  }

  // Reemplaza posesivos y verbos de tercera persona por tuteo / infinitivo natural.
  t = t
    .replace(/\bcon\s+su\s+cuerpo\b/gi, 'con tu cuerpo')
    .replace(/\bcuidando\s+su\s+cuerpo\b/gi, 'cuidando tu cuerpo')
    .replace(/\bcuidando\s+su\s+salón\b/gi, 'cuidando tu salón')
    .replace(/\bsu\s+salón\b/gi, 'tu salón')
    .replace(/\bsu\s+rutina\b/gi, 'tu rutina')
    .replace(/\bsu\s+aseo\s+personal\b/gi, 'tu aseo personal')
    .replace(/\bsu\s+entorno\b/gi, 'tu entorno')
    .replace(/\by\s+la\s+cuenta\b/gi, 'y contarla')
    .replace(/\by\s+limpia\b/gi, 'y limpiar')
    .replace(/\bque\s+oye\b/gi, 'que oyes');

  // Si es demasiado larga, recorta en el primer punto y coma o coma limpia cerca de 92 caracteres.
  if (t.length > 105) {
    const corte = t.slice(0, 102).replace(/[,;:\s]+[^,;:\s]*$/, '').trim();
    if (corte.length >= 28) t = corte;
  }

  return asegurarPunto(capitalizar(t));
}

function extraerMetasDeGuia(
  guia: Material | undefined,
  unidad: Unidad | undefined,
  contexto: ContextoTema,
): string[] {
  const metas: string[] = [];
  const vistas = new Set<string>();
  const agregar = (texto: string) => {
    const m = reescribirMetaParaNino(texto);
    const clave = m.toLowerCase();
    if (!m || m.length < 12 || vistas.has(clave)) return;
    vistas.add(clave);
    metas.push(m);
  };

  if (guia) {
    // 1) Desempeños en "Referentes del MEN" (suelen ser 2 o 3 metas breves y concretas)
    const idxMen = guia.bloques.findIndex(
      (b) => b.tipo === 'titulo' && /referentes\s+del\s+men/i.test(b.texto),
    );
    if (idxMen >= 0) {
      const sig = guia.bloques[idxMen + 1];
      if (sig && sig.tipo === 'lista') {
        for (const it of sig.items) {
          if (/^desempeño\s*:/i.test(limpiarMarkdown(it))) {
            agregar(it);
          }
        }
      }
    }

    // 2) Párrafo "Objetivo (una línea):" (si todavía faltan metas)
    const obj = guia.bloques.find(
      (b): b is Extract<Bloque, { tipo: 'parrafo' }> =>
        b.tipo === 'parrafo' && /objetivo/i.test(b.texto),
    );
    if (obj && metas.length < 3) {
      const limpio = limpiarMarkdown(obj.texto).replace(/^Objetivo\s*(?:\([^)]*\))?\s*:\s*/i, '');
      // Parte cláusulas separadas por ", " cuando el objetivo trae 2 o 3 acciones
      const partes = limpio.split(/,\s+(?=(?:y\s+)?(?:ubique|diga|sepa|reconozca|cuente|use|identifique|muestre))/i);
      for (const p of partes) {
        if (metas.length >= 3) break;
        agregar(p.replace(/^y\s+/i, ''));
      }
    }
  }

  // 3) Unidad del pensum (temas del periodo)
  if (metas.length < 2 && unidad) {
    for (const linea of unidad.temas) {
      if (metas.length >= 3) break;
      const limpio = limpiarMarkdown(linea).replace(/\([^)]*\)/g, '').trim();
      if (limpio.length >= 6 && limpio.length <= 85) {
        agregar(`Practicar ${limpio.charAt(0).toLowerCase()}${limpio.slice(1)}`);
      }
    }
  }

  // 4) Respaldo garantizado por materia y grado
  if (metas.length === 0) {
    const porMateria: Record<MateriaFicha, string[]> = {
      Matemáticas: [
        `Practicar ${contexto.tituloTema.toLowerCase()} paso a paso.`,
        'Resolver ejercicios contando y revisando tu respuesta.',
      ],
      Español: [
        `Leer y escribir palabras de ${contexto.tituloTema.toLowerCase()}.`,
        'Reconocer sonidos, letras y sílabas con calma.',
      ],
      Inglés: [
        `Reconocer palabras nuevas de ${contexto.tituloTema.toLowerCase()} en inglés.`,
        'Relacionar cada palabra en inglés con su dibujo y significado.',
      ],
      Artística: [
        `Observar formas y trazos en ${contexto.tituloTema.toLowerCase()}.`,
        'Crear y colorear con cuidado usando tus manos.',
      ],
    };
    return porMateria[contexto.materia];
  }

  return metas.slice(0, 3);
}

/** Limpia una línea de "Frases modelo" dejando solo la frase útil para el niño (sin notas docentes). */
function limpiarFraseModeloParaNino(raw: string): string {
  const limpio = limpiarMarkdown(raw);
  // Si hay frases entre comillas, extrae las citas limpias.
  const citas = [...limpio.matchAll(/["«“]([^"»”]+)["»”]/g)].map((m) => m[1].trim()).filter((c) => c.length >= 3);
  if (citas.length > 0) {
    return asegurarPunto(capitalizar(citas[0]));
  }
  // Si no trae comillas, descarta si habla del docente o instrucciones de aula.
  if (/\b(?:docente|no se pide|el niño|los niños|en coro)\b/i.test(limpio)) return '';
  return limpio.length <= 95 ? asegurarPunto(capitalizar(limpio)) : '';
}

function extraerExplicacionDeGuia(
  guia: Material | undefined,
  contexto: ContextoTema,
): ContenidoTemaAdaptado['explicacionNino'] {
  const frasesEjemplo: string[] = [];
  if (guia) {
    const idxFm = guia.bloques.findIndex(
      (b) => b.tipo === 'titulo' && /frases\s+modelo/i.test(b.texto),
    );
    if (idxFm >= 0) {
      const sig = guia.bloques[idxFm + 1];
      if (sig && sig.tipo === 'lista') {
        for (const it of sig.items) {
          const f = limpiarFraseModeloParaNino(it);
          if (f && !frasesEjemplo.includes(f)) frasesEjemplo.push(f);
          if (frasesEjemplo.length >= 3) break;
        }
      }
    }
  }

  // Explicación breve en palabras de niño (tuteo), guiada por el tema real y no solo por la materia o el grado.
  let texto = '';
  const textoTema = `${contexto.tituloTema} ${contexto.temasPensum.join(' ')} ${contexto.palabras.map((p) => p.es || p.en).join(' ')}`.toLowerCase();
  const esEspacial = /espacio|d[oó]nde|arriba|abajo|encima|debajo|dentro|fuera|delante|detr[aá]s|cerca|lejos|ubic|posici|figura|forma|geom|medid|tama[ñn]o|largo|corto|patr[oó]n|agrupar|clasific/.test(textoTema);
  const esOperacion = /suma|resta|multiplic|divis|tabla|operaci/.test(textoTema);
  const esNumerico = /n[úu]mero|contar|cantidad|decena|centena|secuencia/.test(textoTema) || esOperacion;

  if (contexto.materia === 'Matemáticas') {
    if (esEspacial && !esNumerico) {
      texto = 'Observa dónde está cada objeto tomando un punto de referencia: arriba, abajo, dentro, fuera, cerca o lejos.';
    } else if (esOperacion) {
      texto = 'Mira bien el signo antes de resolver: al sumar juntas cantidades y al restar quitas.';
    } else if (esNumerico || contexto.grado === 0) {
      texto = 'Cuenta señalando cada objeto una sola vez. El último número que dices indica cuántos hay.';
    } else {
      texto = 'Lee con calma el ejemplo resuelto y usa la misma idea en los ejercicios de la guía.';
    }
  } else if (contexto.materia === 'Inglés') {
    texto = 'Mira el dibujo, lee la palabra en inglés en voz alta y recuerda qué significa en español.';
  } else if (contexto.materia === 'Español') {
    texto = 'Lee despacio cada palabra, escucha sus sonidos y fíjate en cómo se forma cada trazo.';
  } else {
    texto = 'Observa las líneas y formas del modelo antes de empezar tu dibujo con calma.';
  }

  const palabrasEjemplo = contexto.palabras.slice(0, 4);
  return { texto, frasesEjemplo, palabrasEjemplo };
}

function extraerCaritas(doc: TemaDoc | null, contexto: ContextoTema): string[] {
  const mat = doc?.materiales.find((m) => m.tipo === 'caritas');
  if (mat) {
    const preguntas = mat.bloques
      .filter((b): b is Extract<Bloque, { tipo: 'imagenes' }> => b.tipo === 'imagenes' && !b.solo && Boolean(b.titulo?.trim()))
      .map((b) => limpiarMarkdown(b.titulo!))
      .filter(Boolean);
    if (preguntas.length > 0) return preguntas.slice(0, 3);
  }
  const porMateria: Record<MateriaFicha, string[]> = {
    Matemáticas: [
      '¿Entendí cómo resolver los ejercicios?',
      '¿Revisé mis respuestas con calma?',
      '¿Pedí ayuda cuando la necesité?',
    ],
    Español: [
      '¿Leí con atención cada palabra?',
      '¿Escribí las letras con buena forma?',
      '¿Pedí ayuda cuando la necesité?',
    ],
    Inglés: [
      '¿Reconocí las palabras nuevas en inglés?',
      '¿Me animé a decir una en voz alta?',
      '¿Pedí ayuda cuando la necesité?',
    ],
    Artística: [
      '¿Seguí el modelo con atención?',
      '¿Trabajé con calma y cuidado?',
      '¿Disfruté haciendo mi dibujo?',
    ],
  };
  return porMateria[contexto.materia];
}

function extraerNotaCasa(
  doc: TemaDoc | null,
  contexto: ContextoTema,
): NotaCasaGuia {
  const mat = doc?.materiales.find((m) => m.tipo === 'casa');
  if (mat) {
    const parrafos = mat.bloques
      .filter((b): b is Extract<Bloque, { tipo: 'parrafo' }> => b.tipo === 'parrafo' && !b.solo && Boolean(b.texto.trim()))
      .map((b) => limpiarMarkdown(b.texto));
    const palabrasRepaso: PalabraFuente[] = mat.bloques
      .filter((b): b is Extract<Bloque, { tipo: 'palabra' }> => b.tipo === 'palabra' && !b.solo)
      .slice(0, 3)
      .map((b) => ({
        en: b.palabra,
        es: b.es || '',
        suena: b.suena || undefined,
      }));
    if (parrafos.length > 0) {
      return {
        resumen: parrafos[0],
        invitacion: parrafos[1] ?? 'Dediquen cinco minutos en casa a repasar juntos el tema con objetos cotidianos.',
        palabrasRepaso,
      };
    }
  }

  const porMateria: Record<MateriaFicha, { resumen: string; invitacion: string }> = {
    Matemáticas: {
      resumen: `Esta semana trabajamos ${contexto.tituloTema.toLowerCase()} en clase.`,
      invitacion: 'En casa, cuenten y comparen objetos cotidianos (cucharas, frutas o escalones) durante cinco minutos.',
    },
    Español: {
      resumen: `Esta semana practicamos ${contexto.tituloTema.toLowerCase()} en clase.`,
      invitacion: 'En casa, lean juntos los letreros o etiquetas de un empaque y busquen las letras o sílabas del tema.',
    },
    Inglés: {
      resumen: `Esta semana aprendimos vocabulario de ${contexto.tituloTema.toLowerCase()} en inglés.`,
      invitacion: 'En casa, señalen dos o tres objetos o acciones del día y digan la palabra en inglés jugando, sin presión.',
    },
    Artística: {
      resumen: `Esta semana exploramos ${contexto.tituloTema.toLowerCase()} en clase.`,
      invitacion: 'En casa, inviten al niño a mostrarles su trabajo y contar qué figuras o colores escogió.',
    },
  };
  return {
    ...porMateria[contexto.materia],
    palabrasRepaso: contexto.palabras.slice(0, 3),
  };
}

/** Extrae ítems de `prueba` reales con resolución en 3 niveles (preparado para Parte 4). */
function extraerPrueba(
  doc: TemaDoc | null,
  baseCartilla: string,
): { itemsPrueba: ItemPruebaAdaptado[]; casillasObservacion: { columnas: string[]; filas: string[] } | null } {
  const mat = doc?.materiales.find((m) => m.tipo === 'prueba');
  if (!mat) return { itemsPrueba: [], casillasObservacion: null };

  const bloqueClave = mat.bloques.find((b): b is Extract<Bloque, { tipo: 'clave' }> => b.tipo === 'clave');
  const numerosClave = bloqueClave
    ? (bloqueClave.texto.match(/^\s*\d+(?:\s*,\s*\d+)*/)?.[0]?.split(',').map((s) => Number(s.trim())) ?? [])
    : [];

  const itemsPrueba: ItemPruebaAdaptado[] = [];
  const crudos = mat.bloques.filter((b): b is Extract<Bloque, { tipo: 'item-prueba' }> => b.tipo === 'item-prueba');
  crudos.forEach((it, idx) => {
    let resp = 1;
    // Nivel 1: campo respuesta válido en el ítem
    if (typeof it.respuesta === 'number' && it.respuesta >= 1 && it.respuesta <= it.opciones.length) {
      resp = it.respuesta;
    } else if (numerosClave[idx] >= 1 && numerosClave[idx] <= it.opciones.length) {
      // Nivel 2: secuencia numérica del bloque clave
      resp = numerosClave[idx];
    } else {
      // Nivel 3: coincidencia de opcion.palabra dentro de item.objetivo
      const objLow = it.objetivo.toLowerCase();
      const pos = it.opciones.findIndex((op) => op.palabra && objLow.includes(op.palabra.toLowerCase()));
      if (pos >= 0) resp = pos + 1;
    }

    itemsPrueba.push({
      numero: it.numero,
      fila: it.fila,
      objetivo: it.leer ? `Escriba «${it.leer}» en el tablero. ${limpiarMarkdown(it.objetivo)}` : limpiarMarkdown(it.objetivo),
      opciones: it.opciones.map((o) => ({
        palabra: textoOpcion(o),
        imagen: o.imagen ? baseCartilla + o.imagen : undefined,
      })),
      ver: it.ver,
      respuesta: resp,
    });
  });

  const bloqueCasillas = mat.bloques.find(
    (b): b is Extract<Bloque, { tipo: 'casillas' }> => b.tipo === 'casillas',
  );
  const casillasObservacion = bloqueCasillas
    ? { columnas: bloqueCasillas.columnas, filas: bloqueCasillas.filas }
    : null;

  return { itemsPrueba, casillasObservacion };
}

/** Carga y adapta toda la información viva del tema actual para armar guías y evaluaciones. */
export async function adaptarContenidoTema(
  paquete: PaqueteCartillaFichas,
  claveTema: string,
): Promise<ContenidoTemaAdaptado> {
  const contexto = await resolverContextoTema(paquete, claveTema);
  const { pensum, temasListos } = paquete;
  const baseCartilla = rutaCartilla(pensum.cartilla);

  let doc: TemaDoc | null = null;
  let unidad: Unidad | undefined;

  if (claveTema.startsWith('m:')) {
    const idTema = claveTema.slice(2);
    const entrada = temasListos.find((t) => t.id === idTema);
    if (entrada) {
      doc = await cargarTema(entrada, pensum.cartilla).catch(() => null);
      unidad = entrada.unidad ? pensum.unidades.find((u) => u.id === entrada.unidad) : pensum.unidades[0];
    }
  } else {
    const unidadId = claveTema.startsWith('p:') ? claveTema.slice(2) : claveTema;
    unidad = pensum.unidades.find((u) => u.id === unidadId) ?? pensum.unidades[0];
    if (unidad) {
      const relacionado = temasListos.find((t) => t.unidad === unidad!.id);
      if (relacionado) {
        doc = await cargarTema(relacionado, pensum.cartilla).catch(() => null);
      }
    }
  }

  const guiaMat = doc?.materiales.find((m) => m.tipo === 'guia');
  const metasNino = extraerMetasDeGuia(guiaMat, unidad, contexto);
  const explicacionNino = extraerExplicacionDeGuia(guiaMat, contexto);
  const preguntasCaritas = extraerCaritas(doc, contexto);
  const notaCasa = extraerNotaCasa(doc, contexto);
  const { itemsPrueba, casillasObservacion } = extraerPrueba(doc, baseCartilla);
  const repaso = doc ? await cargarRepasoTema(baseCartilla, doc.id) : [];

  return {
    contexto,
    tieneMaterialesPropios: Boolean(doc),
    metasNino,
    explicacionNino,
    preguntasCaritas,
    notaCasa,
    itemsPrueba,
    casillasObservacion,
    repaso,
  };
}
