// Generador puro de fichas imprimibles (tanda 1: 8 tipos en las cuatro materias).
// Todo es determinista según opciones.semilla, así "Otra igual con números nuevos" cambia los
// ejercicios y "Hoja de respuestas" corresponde siempre exactamente a la misma ficha.
import dibujosJson from './dibujos.json';
import type {
  ContextoTema,
  DefinicionTipoFicha,
  DibujoObjeto,
  DibujoVocal,
  FichaColorear,
  FichaContarEscribir,
  FichaDibujarGuia,
  FichaGenerada,
  FichaSilabaInicial,
  FichaSumasRestas,
  FichaTrazarLetras,
  FichaTrazarNumeros,
  FichaVocabularioIngles,
  ItemContar,
  ItemOperacion,
  ItemVocabularioIngles,
  LaminaColorear,
  MateriaFicha,
  OpcionesFicha,
  ParSilaba,
  PuntoGuia,
  TipoFichaId,
} from './tipos';

export const DIBUJOS_OBJETOS = dibujosJson.objetos as DibujoObjeto[];
export const DIBUJOS_VOCALES = dibujosJson.vocales as DibujoVocal[];
export const LAMINAS_COLOREAR = dibujosJson.laminas as LaminaColorear[];
export const PERSONAJES_ENCABEZADO = dibujosJson.personajes as Record<MateriaFicha | 'grupo', string>;

export const TIPOS_FICHA: readonly DefinicionTipoFicha[] = [
  {
    id: 'trazar-numeros',
    materia: 'Matemáticas',
    nombre: 'Trazar números',
    descripcion: 'Letra Andika punteada con flechas de dirección y apoyo de conteo',
  },
  {
    id: 'contar-escribir',
    materia: 'Matemáticas',
    nombre: 'Contar y escribir cuántos',
    descripcion: 'Colecciones con dibujos de línea negra para contar y anotar el número',
  },
  {
    id: 'sumas-restas',
    materia: 'Matemáticas',
    nombre: 'Sumas y restas',
    descripcion: 'En horizontal o en columna, con o sin llevar y con dibujos para los pequeños',
  },
  {
    id: 'trazar-letras',
    materia: 'Español',
    nombre: 'Trazar letras y vocales',
    descripcion: 'Vocales y letras del tema en Andika punteada con dirección de escritura',
  },
  {
    id: 'silaba-inicial',
    materia: 'Español',
    nombre: 'Unir dibujo con su sílaba inicial',
    descripcion: 'Dibujos claros para relacionar con la sílaba con la que empiezan',
  },
  {
    id: 'vocabulario-ingles',
    materia: 'Inglés',
    nombre: 'Vocabulario con dibujo',
    descripcion: 'Palabras del tema en inglés para trazar en Andika y unir con su dibujo',
  },
  {
    id: 'dibujar-guia',
    materia: 'Artística',
    nombre: 'Dibujar con guía',
    descripcion: 'Cuadrícula para copiar, terminar la otra mitad simétrica o unir puntos',
  },
  {
    id: 'colorear',
    materia: 'Artística',
    nombre: 'Colorear',
    descripcion: 'Láminas de paisajes de Norte de Santander o dibujos del entorno para colorear',
  },
];

export function tiposDeMateria(materia: MateriaFicha): DefinicionTipoFicha[] {
  return TIPOS_FICHA.filter((t) => t.materia === materia);
}

/** Generador determinista Mulberry32 para que la ficha y su hoja de respuestas coincidan siempre. */
function crearAzar(semilla: number) {
  let a = (semilla >>> 0) || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function entero(azar: () => number, min: number, max: number): number {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  if (hi <= lo) return lo;
  return lo + Math.floor(azar() * (hi - lo + 1));
}

function barajar<T>(lista: readonly T[], azar: () => number): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/** Busca un dibujo de línea negra en public/fichas/dibujos/ que corresponda a una palabra en inglés o español. */
export function buscarDibujoParaPalabra(en: string, es: string): { ruta: string; esDibujoNegro: true } | null {
  const enNorm = normalizar(en).replace(/^(?:a|an|the)\s+/, '');
  const esNorm = normalizar(es).replace(/^(?:el|la|los|las|un|una)\s+/, '');

  for (const obj of DIBUJOS_OBJETOS) {
    if (obj.clavesEn.some((k) => normalizar(k) === enNorm) || normalizar(obj.es) === esNorm || obj.id === esNorm) {
      return { ruta: obj.ruta, esDibujoNegro: true };
    }
  }
  for (const voc of DIBUJOS_VOCALES) {
    if (voc.clavesEn.some((k) => normalizar(k) === enNorm) || normalizar(voc.es) === esNorm || voc.id === esNorm) {
      return { ruta: voc.ruta, esDibujoNegro: true };
    }
  }
  return null;
}

/** Sugiere opciones iniciales acordes al grado y al texto del tema en pensum.json. */
export function sugerirOpciones(contexto: ContextoTema, tipo: TipoFichaId, semilla = 1): OpcionesFicha {
  const texto = normalizar([contexto.tituloTema, ...contexto.temasPensum].join(' '));
  const grado = contexto.grado;

  // Rango numérico sugerido desde el tema o el grado
  let rangoMax = grado === 0 ? 10 : grado === 1 ? 20 : 99;
  if (/\bhasta\s+10\b|\b1\s+al\s+10\b/.test(texto)) rangoMax = 10;
  else if (/\bhasta\s+20\b|\b1\s+al\s+20\b/.test(texto)) rangoMax = 20;
  else if (/\bhasta\s+99\b|\bdecenas\b/.test(texto)) rangoMax = 99;

  const modoLetras = /vocal/.test(texto) ? 'vocales' : /abecedario|alfabeto/.test(texto) ? 'abecedario' : 'tema';
  const operacion = /resta|quitar/.test(texto) && !/suma|juntar/.test(texto) ? 'resta' : /juntar|quitar|suma.*resta/.test(texto) ? 'mixta' : 'suma';
  const laminaSugerida = /paramo|montana|naturaleza/.test(texto)
    ? 'paramo'
    : /rio|agua|valle/.test(texto)
      ? 'rio'
      : /bosque|arbol/.test(texto)
        ? 'bosque'
        : 'escuela';

  const cantidad =
    tipo === 'sumas-restas'
      ? grado <= 1 ? 8 : 12
      : tipo === 'contar-escribir'
        ? 6
        : tipo === 'silaba-inicial' || tipo === 'vocabulario-ingles'
          ? 5
          : 5;

  return {
    rangoMin: tipo === 'trazar-numeros' ? 1 : 1,
    rangoMax: tipo === 'trazar-numeros' ? Math.min(rangoMax, 10) : tipo === 'contar-escribir' ? Math.min(rangoMax, 10) : rangoMax,
    cantidad,
    dificultad: grado === 0 ? 'basica' : grado <= 2 ? 'media' : 'alta',
    operacion,
    formatoOperacion: rangoMax > 20 ? 'columna' : 'horizontal',
    conDibujos: grado <= 1 || tipo === 'contar-escribir' || tipo === 'silaba-inicial' || tipo === 'vocabulario-ingles',
    renglonLibre: true,
    modoLetras,
    modoIngles: 'trazar-unir',
    modoGuia: /simetri/.test(texto) ? 'simetria' : /punto/.test(texto) ? 'puntos' : 'cuadricula',
    modoColorear: 'lamina',
    laminaId: laminaSugerida,
    ahorrarTinta: true,
    conRespuestas: false,
    semilla,
  };
}

// ---------------------------------------------------------------- Generadores por tipo

function generarTrazarNumeros(contexto: ContextoTema, op: OpcionesFicha): FichaTrazarNumeros {
  const azar = crearAzar(op.semilla + 11);
  const min = Math.max(0, Math.min(op.rangoMin, op.rangoMax));
  const max = Math.max(min, Math.min(op.rangoMax, 20));
  const todos: number[] = [];
  for (let n = min; n <= max; n++) todos.push(n);

  // Máximo 5 filas para que quepa cómodo en una hoja carta con renglón amplio
  const maxFilas = Math.min(5, Math.max(3, op.cantidad));
  const seleccionados =
    todos.length <= maxFilas
      ? todos
      : op.semilla <= 1
        ? todos.slice(0, maxFilas)
        : barajar(todos, azar).slice(0, maxFilas).sort((a, b) => a - b);

  const objetosAzar = barajar(DIBUJOS_OBJETOS, azar);
  const filas = seleccionados.map((n, idx) => {
    const obj = objetosAzar[idx % objetosAzar.length];
    return {
      valor: String(n),
      cantidadVisual: n,
      dibujoRuta: op.conDibujos ? obj.ruta : undefined,
      dibujoAlt: op.conDibujos ? obj.es : undefined,
    };
  });

  return {
    tipo: 'trazar-numeros',
    titulo: `Trazamos los números (${min} al ${max})`,
    consigna: 'Sigue la flecha desde el punto 1, repasa los números punteados con lápiz y luego escríbelos en el espacio.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: op.renglonLibre,
    filas,
    repeticiones: op.renglonLibre ? 4 : 5,
    conDibujos: op.conDibujos,
  };
}

function generarContarEscribir(contexto: ContextoTema, op: OpcionesFicha): FichaContarEscribir {
  const azar = crearAzar(op.semilla + 23);
  const max = Math.max(3, Math.min(op.rangoMax, 12));
  const min = Math.max(1, Math.min(op.rangoMin, max - 1));
  const cantidad = Math.max(4, Math.min(8, op.cantidad));
  const objetos = barajar(DIBUJOS_OBJETOS, azar);

  const cantidades: number[] = [];
  for (let i = 0; i < cantidad; i++) {
    let val = entero(azar, min, max);
    if (cantidades.length > 0 && cantidades[cantidades.length - 1] === val && max > min) {
      val = val < max ? val + 1 : min;
    }
    cantidades.push(val);
  }

  const items: ItemContar[] = cantidades.map((c, idx) => {
    const obj = objetos[idx % objetos.length];
    return {
      cantidad: c,
      dibujoRuta: op.conDibujos ? obj.ruta : undefined,
      dibujoNombre: obj.es,
    };
  });

  return {
    tipo: 'contar-escribir',
    titulo: 'Contar y escribir cuántos hay',
    consigna: 'Cuenta con cuidado los dibujos de cada recuadro y escribe el número en la casilla.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    items,
    conDibujos: op.conDibujos,
  };
}

function generarSumasRestas(contexto: ContextoTema, op: OpcionesFicha): FichaSumasRestas {
  const azar = crearAzar(op.semilla + 37);
  const conDibujos = op.conDibujos && op.rangoMax <= 10 && op.formatoOperacion === 'horizontal';
  const maxItems = conDibujos ? Math.min(6, op.cantidad) : Math.max(6, Math.min(16, op.cantidad));
  const rango = Math.max(5, Math.min(99, op.rangoMax));
  const permitirLlevar = op.dificultad === 'alta';
  const objetos = barajar(DIBUJOS_OBJETOS, azar);

  const items: ItemOperacion[] = [];
  const usadas = new Set<string>();

  for (let intento = 0; intento < maxItems * 25 && items.length < maxItems; intento++) {
    const signo: '+' | '-' =
      op.operacion === 'suma' ? '+' : op.operacion === 'resta' ? '-' : items.length % 2 === 0 ? '+' : '-';

    let a = 1;
    let b = 1;
    if (signo === '+') {
      if (rango <= 10) {
        a = entero(azar, 1, Math.min(5, rango - 1));
        b = entero(azar, 1, Math.min(5, rango - a));
      } else if (rango <= 20) {
        a = entero(azar, 2, 12);
        b = entero(azar, 1, Math.min(9, rango - a));
      } else {
        a = entero(azar, 10, rango - 10);
        b = entero(azar, 10, rango - a);
        if (!permitirLlevar) {
          const uA = a % 10;
          const uB = entero(azar, 0, 9 - uA);
          const dMax = Math.floor((rango - a) / 10);
          const dB = entero(azar, 1, Math.max(1, dMax));
          b = dB * 10 + uB;
        }
      }
    } else {
      if (rango <= 10) {
        a = entero(azar, 2, rango);
        b = entero(azar, 1, a - 1);
      } else if (rango <= 20) {
        a = entero(azar, 6, rango);
        b = entero(azar, 1, Math.min(9, a - 1));
      } else {
        a = entero(azar, 21, rango);
        b = entero(azar, 10, a - 1);
        if (!permitirLlevar) {
          const uA = a % 10;
          const uB = entero(azar, 0, uA);
          const dB = entero(azar, 1, Math.max(1, Math.floor(a / 10) - 1));
          b = dB * 10 + uB;
        }
      }
    }

    const resultado = signo === '+' ? a + b : a - b;
    if (resultado < 0 || resultado > rango) continue;
    const clave = `${a}${signo}${b}`;
    if (usadas.has(clave)) continue;
    usadas.add(clave);

    const obj = objetos[items.length % objetos.length];
    items.push({
      a,
      b,
      signo,
      resultado,
      dibujoRuta: conDibujos ? obj.ruta : undefined,
      dibujoNombre: conDibujos ? obj.es : undefined,
    });
  }

  const nombreOp = op.operacion === 'suma' ? 'Sumas' : op.operacion === 'resta' ? 'Restas' : 'Sumas y restas';
  return {
    tipo: 'sumas-restas',
    titulo: `${nombreOp} hasta ${rango}`,
    consigna: conDibujos
      ? 'Observa los dibujos, resuelve cada operación y escribe el resultado en la casilla.'
      : 'Resuelve cada operación con calma y escribe el resultado en el espacio correspondiente.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    formato: conDibujos ? 'horizontal' : op.formatoOperacion,
    conDibujos,
    items,
  };
}

function extraerLetrasDelTema(contexto: ContextoTema): string[] {
  const texto = normalizar([contexto.tituloTema, ...contexto.temasPensum].join(' '));
  // Busca letras sueltas mencionadas en el pensum (ej. "m, p, s, l" o "a, e, i, o, u")
  const encontradas: string[] = [];
  const matches = texto.match(/\b[a-zñ]\b/g) ?? [];
  for (const m of matches) {
    if (m === 'y' || m === 'o') continue;
    if (!encontradas.includes(m)) encontradas.push(m);
  }
  if (encontradas.length >= 3) return encontradas;

  // Si no hay letras sueltas, toma las iniciales de las palabras del tema
  for (const p of contexto.palabras) {
    const ch = normalizar(p.es || p.en).charAt(0);
    if (/[a-z]/.test(ch) && !encontradas.includes(ch)) encontradas.push(ch);
  }
  return encontradas;
}

function generarTrazarLetras(contexto: ContextoTema, op: OpcionesFicha): FichaTrazarLetras {
  const azar = crearAzar(op.semilla + 53);
  const vocales = ['a', 'e', 'i', 'o', 'u'];
  const abecedario = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'l', 'm', 'n', 'o', 'p', 'r', 's', 't', 'u', 'v'];

  let letras: string[];
  if (op.modoLetras === 'vocales') {
    letras = vocales;
  } else if (op.modoLetras === 'abecedario') {
    const inicio = ((op.semilla - 1) * 5) % abecedario.length;
    letras = [];
    for (let i = 0; i < 5; i++) letras.push(abecedario[(inicio + i) % abecedario.length]);
  } else {
    const delTema = extraerLetrasDelTema(contexto);
    letras = delTema.length >= 3 ? delTema.slice(0, 5) : vocales;
  }

  const filas = letras.map((l) => {
    const min = l.toLowerCase();
    const may = l.toUpperCase();
    const dibujoVocal = DIBUJOS_VOCALES.find((v) => v.vocal === min);
    const dibujosObj = DIBUJOS_OBJETOS.filter((o) => o.letra === min);
    const dibujoObj = dibujosObj.length > 0 ? dibujosObj[Math.floor(azar() * dibujosObj.length)] : undefined;
    const elegido = dibujoVocal ?? dibujoObj;
    return {
      mayuscula: may,
      minuscula: min,
      dibujoRuta: op.conDibujos ? elegido?.ruta : undefined,
      palabraApoyo: op.conDibujos ? elegido?.es : undefined,
    };
  });

  const esVocales = op.modoLetras === 'vocales' || letras.every((l) => vocales.includes(l));
  return {
    tipo: 'trazar-letras',
    titulo: esVocales ? 'Trazamos las vocales' : `Trazamos letras · ${contexto.tituloTema}`,
    consigna: 'Empieza en el punto 1, sigue la flecha sobre las letras punteadas y practica en el renglón.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: op.renglonLibre,
    filas,
    conDibujos: op.conDibujos,
    soloMinuscula: op.dificultad === 'basica',
  };
}

function generarSilabaInicial(contexto: ContextoTema, op: OpcionesFicha): FichaSilabaInicial {
  const azar = crearAzar(op.semilla + 71);
  const cantidad = op.dificultad === 'basica' ? 5 : 6;
  const letrasTema = new Set(extraerLetrasDelTema(contexto));

  // Prioriza dibujos cuyas letras iniciales aparezcan en el tema del pensum, evitando sílabas repetidas en la misma hoja.
  const priorizados = [
    ...barajar(DIBUJOS_OBJETOS.filter((o) => letrasTema.has(o.letra)), azar),
    ...barajar(DIBUJOS_OBJETOS.filter((o) => !letrasTema.has(o.letra)), azar),
  ];

  const elegidos: DibujoObjeto[] = [];
  const silabasUsadas = new Set<string>();
  for (const obj of priorizados) {
    const silNorm = normalizar(obj.silaba);
    if (silabasUsadas.has(silNorm)) continue;
    silabasUsadas.add(silNorm);
    elegidos.push(obj);
    if (elegidos.length >= cantidad) break;
  }

  const pares: ParSilaba[] = elegidos.map((obj) => {
    const resto = obj.es.slice(obj.silaba.length);
    return {
      id: obj.id,
      dibujoRuta: obj.ruta,
      palabra: obj.es,
      silaba: obj.silaba,
      restoPalabra: resto,
    };
  });

  // Desordena la columna derecha evitando que coincidan en la misma fila.
  let derecha = barajar(pares.map((p) => ({ id: p.id, silaba: p.silaba })), azar);
  if (derecha.length > 1 && derecha.every((d, i) => d.id === pares[i].id)) {
    derecha = [...derecha.slice(1), derecha[0]];
  }

  return {
    tipo: 'silaba-inicial',
    titulo: 'Une cada dibujo con su sílaba inicial',
    consigna: op.dificultad === 'alta'
      ? 'Traza una línea desde cada dibujo hasta su sílaba inicial y completa la palabra.'
      : 'Observa cada dibujo, di su nombre en voz alta y únelo con una línea a la sílaba con la que empieza.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    pares,
    silabasOrdenadas: derecha,
    conCompletar: op.dificultad === 'alta',
  };
}

function generarVocabularioIngles(contexto: ContextoTema, op: OpcionesFicha): FichaVocabularioIngles {
  const azar = crearAzar(op.semilla + 89);
  const cantidad = Math.max(4, Math.min(6, op.cantidad));
  const sinDibujosFaltantes: string[] = [];

  const candidatas: ItemVocabularioIngles[] = contexto.palabras.map((p, idx) => {
    const dibujoNegro = buscarDibujoParaPalabra(p.en, p.es);
    if (!dibujoNegro) sinDibujosFaltantes.push(p.en);
    return {
      id: `v-${idx}-${normalizar(p.en).replace(/\s+/g, '-')}`,
      en: p.en,
      es: p.es,
      suena: p.suena,
      dibujoRuta: dibujoNegro ? dibujoNegro.ruta : p.imagenCartilla,
      esDibujoNegro: Boolean(dibujoNegro),
    };
  });

  // Prioriza las palabras del tema que sí tienen dibujo de línea negra disponible, luego el resto del tema.
  const conDibujoNegro = candidatas.filter((c) => c.esDibujoNegro);
  const conImagenCartilla = candidatas.filter((c) => !c.esDibujoNegro && c.dibujoRuta);
  const soloTexto = candidatas.filter((c) => !c.dibujoRuta);

  const ordenadas = [
    ...barajar(conDibujoNegro, azar),
    ...barajar(conImagenCartilla, azar),
    ...barajar(soloTexto, azar),
  ];

  const items = ordenadas.slice(0, cantidad);

  let ordenDerecha = barajar(items.map((it) => it.id), azar);
  if (ordenDerecha.length > 1 && ordenDerecha.every((id, i) => id === items[i].id)) {
    ordenDerecha = [...ordenDerecha.slice(1), ordenDerecha[0]];
  }

  const consignaPorModo = {
    'trazar-unir': 'Repasa cada palabra en inglés sobre las líneas punteadas y únela con una línea a su dibujo.',
    trazar: 'Observa cada dibujo, repasa la palabra en inglés sobre las líneas punteadas y escríbela otra vez.',
    unir: 'Mira cada dibujo y traza una línea hasta la palabra en inglés que le corresponde.',
  } as const;

  return {
    tipo: 'vocabulario-ingles',
    titulo: `Vocabulary · ${contexto.tituloTema}`,
    consigna: consignaPorModo[op.modoIngles],
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: op.renglonLibre,
    modo: op.modoIngles,
    items,
    ordenDerecha,
    sinDibujosFaltantes: [...new Set(sinDibujosFaltantes)],
  };
}

// Figuras geométricas puras (sin texto de vocabulario) para Artística: cuadrícula, simetría y punto a punto.
const FIGURAS_CUADRICULA: { nombre: string; tam: number; segmentos: [number, number, number, number][] }[] = [
  {
    nombre: 'Casa del campo',
    tam: 6,
    segmentos: [
      [1, 3, 3, 1], [3, 1, 5, 3], [1, 3, 5, 3],
      [1, 3, 1, 5], [5, 3, 5, 5], [1, 5, 5, 5],
      [2, 5, 2, 4], [2, 4, 3, 4], [3, 4, 3, 5],
    ],
  },
  {
    nombre: 'Barco en el río',
    tam: 6,
    segmentos: [
      [1, 4, 5, 4], [5, 4, 4, 5], [4, 5, 2, 5], [2, 5, 1, 4],
      [3, 4, 3, 1], [3, 1, 5, 3], [5, 3, 3, 3],
    ],
  },
  {
    nombre: 'Árbol geométrico',
    tam: 6,
    segmentos: [
      [3, 1, 1, 3], [1, 3, 5, 3], [5, 3, 3, 1],
      [2, 3, 1, 4], [1, 4, 5, 4], [5, 4, 4, 3],
      [3, 4, 3, 5], [2, 5, 4, 5],
    ],
  },
  {
    nombre: 'Estrella de montaña',
    tam: 6,
    segmentos: [
      [3, 1, 4, 2], [4, 2, 5, 3], [5, 3, 4, 4], [4, 4, 3, 5],
      [3, 5, 2, 4], [2, 4, 1, 3], [1, 3, 2, 2], [2, 2, 3, 1],
      [3, 1, 3, 5], [1, 3, 5, 3],
    ],
  },
];

const FIGURAS_SIMETRIA: { nombre: string; tam: number; segmentos: [number, number, number, number][] }[] = [
  {
    nombre: 'Mariposa simétrica',
    tam: 6,
    // Solo la mitad izquierda (x entre 0 y 3); el eje de simetría está en x = 3
    segmentos: [
      [3, 1, 2, 0], [3, 2, 1, 1], [1, 1, 0, 2], [0, 2, 1, 3], [1, 3, 3, 3],
      [3, 3, 1, 4], [1, 4, 2, 5], [2, 5, 3, 4],
    ],
  },
  {
    nombre: 'Casa simétrica',
    tam: 6,
    segmentos: [
      [3, 1, 1, 3], [1, 3, 3, 3], [1, 3, 1, 5], [1, 5, 3, 5],
      [2, 5, 2, 4], [2, 4, 3, 4],
    ],
  },
  {
    nombre: 'Árbol simétrico',
    tam: 6,
    segmentos: [
      [3, 0, 1, 2], [1, 2, 2, 2], [2, 2, 0, 4], [0, 4, 3, 4],
      [2, 4, 2, 6], [2, 6, 3, 6],
    ],
  },
  {
    nombre: 'Corona geométrica',
    tam: 6,
    segmentos: [
      [3, 1, 2, 3], [2, 3, 1, 2], [1, 2, 1, 5], [1, 5, 3, 5],
    ],
  },
];

const FIGURAS_PUNTOS: { nombre: string; puntos: PuntoGuia[] }[] = [
  {
    nombre: 'Estrella',
    puntos: [
      { n: 1, x: 50, y: 10 },
      { n: 2, x: 62, y: 36 },
      { n: 3, x: 90, y: 38 },
      { n: 4, x: 68, y: 56 },
      { n: 5, x: 76, y: 86 },
      { n: 6, x: 50, y: 69 },
      { n: 7, x: 24, y: 86 },
      { n: 8, x: 32, y: 56 },
      { n: 9, x: 10, y: 38 },
      { n: 10, x: 38, y: 36 },
    ],
  },
  {
    nombre: 'Casa',
    puntos: [
      { n: 1, x: 22, y: 85 },
      { n: 2, x: 22, y: 45 },
      { n: 3, x: 14, y: 45 },
      { n: 4, x: 50, y: 14 },
      { n: 5, x: 86, y: 45 },
      { n: 6, x: 78, y: 45 },
      { n: 7, x: 78, y: 85 },
      { n: 8, x: 60, y: 85 },
      { n: 9, x: 60, y: 60 },
      { n: 10, x: 40, y: 60 },
      { n: 11, x: 40, y: 85 },
    ],
  },
  {
    nombre: 'Barco de papel',
    puntos: [
      { n: 1, x: 15, y: 62 },
      { n: 2, x: 48, y: 62 },
      { n: 3, x: 48, y: 16 },
      { n: 4, x: 78, y: 52 },
      { n: 5, x: 52, y: 52 },
      { n: 6, x: 52, y: 62 },
      { n: 7, x: 85, y: 62 },
      { n: 8, x: 72, y: 82 },
      { n: 9, x: 28, y: 82 },
    ],
  },
  {
    nombre: 'Pez del río',
    puntos: [
      { n: 1, x: 16, y: 50 },
      { n: 2, x: 34, y: 28 },
      { n: 3, x: 58, y: 28 },
      { n: 4, x: 72, y: 44 },
      { n: 5, x: 88, y: 28 },
      { n: 6, x: 88, y: 72 },
      { n: 7, x: 72, y: 56 },
      { n: 8, x: 58, y: 72 },
      { n: 9, x: 34, y: 72 },
    ],
  },
];

function generarDibujarGuia(contexto: ContextoTema, op: OpcionesFicha): FichaDibujarGuia {
  const idx = Math.abs(op.semilla - 1);
  if (op.modoGuia === 'simetria') {
    const fig = FIGURAS_SIMETRIA[idx % FIGURAS_SIMETRIA.length];
    return {
      tipo: 'dibujar-guia',
      titulo: `Completa la mitad simétrica · ${fig.nombre}`,
      consigna: 'Observa el dibujo de la izquierda y completa la otra mitad al lado derecho guiándote por la cuadrícula.',
      materia: contexto.materia,
      gradoNombre: contexto.gradoNombre,
      tituloTema: contexto.tituloTema,
      personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
      ahorrarTinta: op.ahorrarTinta,
      conRespuestas: op.conRespuestas,
      renglonLibre: op.renglonLibre,
      modo: 'simetria',
      nombreFigura: fig.nombre,
      tamCuadricula: fig.tam,
      segmentos: fig.segmentos,
      puntos: [],
    };
  }
  if (op.modoGuia === 'puntos') {
    const fig = FIGURAS_PUNTOS[idx % FIGURAS_PUNTOS.length];
    return {
      tipo: 'dibujar-guia',
      titulo: 'Une los puntos en orden y descubre la figura',
      consigna: 'Empieza en el número 1, une los puntos en orden hasta el final y luego colorea tu dibujo.',
      materia: contexto.materia,
      gradoNombre: contexto.gradoNombre,
      tituloTema: contexto.tituloTema,
      personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
      ahorrarTinta: op.ahorrarTinta,
      conRespuestas: op.conRespuestas,
      renglonLibre: op.renglonLibre,
      modo: 'puntos',
      nombreFigura: fig.nombre,
      tamCuadricula: 0,
      segmentos: [],
      puntos: fig.puntos,
    };
  }
  const fig = FIGURAS_CUADRICULA[idx % FIGURAS_CUADRICULA.length];
  return {
    tipo: 'dibujar-guia',
    titulo: `Copia en la cuadrícula · ${fig.nombre}`,
    consigna: 'Mira el dibujo de la izquierda, cuenta los cuadritos y cópialo igual en la cuadrícula de la derecha.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: op.renglonLibre,
    modo: 'cuadricula',
    nombreFigura: fig.nombre,
    tamCuadricula: fig.tam,
    segmentos: fig.segmentos,
    puntos: [],
  };
}

function generarColorear(contexto: ContextoTema, op: OpcionesFicha): FichaColorear {
  const azar = crearAzar(op.semilla + 101);
  if (op.modoColorear === 'objetos') {
    const cuantos = op.dificultad === 'basica' ? 1 : op.dificultad === 'media' ? 2 : 4;
    const objetos = barajar(DIBUJOS_OBJETOS, azar).slice(0, cuantos);
    return {
      tipo: 'colorear',
      titulo: `Colorea con calma · ${contexto.tituloTema}`,
      consigna: 'Elige tus colores favoritos y colorea los dibujos sin salirte de la línea negra.',
      materia: contexto.materia,
      gradoNombre: contexto.gradoNombre,
      tituloTema: contexto.tituloTema,
      personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
      ahorrarTinta: op.ahorrarTinta,
      conRespuestas: false,
      renglonLibre: op.renglonLibre,
      modo: 'objetos',
      objetos,
    };
  }

  const lamina = LAMINAS_COLOREAR.find((l) => l.id === op.laminaId) ?? LAMINAS_COLOREAR[0];
  return {
    tipo: 'colorear',
    titulo: `Colorea el paisaje · ${lamina.titulo}`,
    consigna: 'Observa el paisaje de nuestra región, coloréalo a tu gusto y cuéntale a tu compañero qué ves en él.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: false,
    renglonLibre: op.renglonLibre,
    modo: 'lamina',
    lamina,
    objetos: [],
  };
}

/** Genera la ficha completa lista para previsualizar, imprimir o descargar en PDF carta. */
export function generarFicha(contexto: ContextoTema, tipo: TipoFichaId, opciones: OpcionesFicha): FichaGenerada {
  switch (tipo) {
    case 'trazar-numeros':
      return generarTrazarNumeros(contexto, opciones);
    case 'contar-escribir':
      return generarContarEscribir(contexto, opciones);
    case 'sumas-restas':
      return generarSumasRestas(contexto, opciones);
    case 'trazar-letras':
      return generarTrazarLetras(contexto, opciones);
    case 'silaba-inicial':
      return generarSilabaInicial(contexto, opciones);
    case 'vocabulario-ingles':
      return generarVocabularioIngles(contexto, opciones);
    case 'dibujar-guia':
      return generarDibujarGuia(contexto, opciones);
    case 'colorear':
      return generarColorear(contexto, opciones);
  }
}
