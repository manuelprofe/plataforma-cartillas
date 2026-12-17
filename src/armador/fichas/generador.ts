// Generador puro de fichas imprimibles (tanda 1 y tanda 2a: 14 tipos en las cuatro materias).
// Todo es determinista según opciones.semilla, así "Otra igual con números nuevos" cambia los
// ejercicios y "Hoja de respuestas" corresponde siempre exactamente a la misma ficha.
import dibujosJson from './dibujos.json';
import siluetasPuntosJson from './siluetas-puntos.json';
import type {
  ContextoTema,
  DefinicionTipoFicha,
  DibujoObjeto,
  DibujoVocal,
  EntradaClaveColor,
  FichaColorear,
  FichaColorearClave,
  FichaCompletarPalabra,
  FichaContarEscribir,
  FichaDibujarGuia,
  FichaGenerada,
  FichaRelacionar,
  FichaSecuenciaNumerica,
  FichaSilabaInicial,
  FichaSumasRestas,
  FichaTextoPunteado,
  FichaTrazarLetras,
  FichaTrazarNumeros,
  FichaUnirPuntos,
  FichaVocabularioIngles,
  FilaTextoPunteado,
  FormaClave,
  ItemAnteriorSiguiente,
  ItemCompletarPalabra,
  ItemContar,
  ItemOperacion,
  ItemVocabularioIngles,
  LaminaColorear,
  MateriaFicha,
  ModoClave,
  ModoRelacionar,
  ModoSecuencia,
  OpcionesFicha,
  ParRelacionar,
  ParSilaba,
  PuntoGuia,
  SerieSecuencia,
  SiluetaPuntosId,
  TipoFichaId,
} from './tipos';

export interface SiluetaPuntosDef {
  id: SiluetaPuntosId;
  nombre: string;
  cerrada: boolean;
  puntos: [number, number][];
}

export const DIBUJOS_OBJETOS = dibujosJson.objetos as DibujoObjeto[];
export const DIBUJOS_VOCALES = dibujosJson.vocales as DibujoVocal[];
export const LAMINAS_COLOREAR = dibujosJson.laminas as LaminaColorear[];
export const PERSONAJES_ENCABEZADO = dibujosJson.personajes as Record<MateriaFicha | 'grupo', string>;
export const SILUETAS_PUNTOS = siluetasPuntosJson.siluetas as SiluetaPuntosDef[];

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
  // Tanda 2a
  {
    id: 'relacionar',
    materia: 'Español',
    materias: ['Matemáticas', 'Español', 'Inglés'],
    nombre: 'Relacionar con líneas',
    descripcion: 'Dos columnas para unir dibujos con palabras, cantidades, operaciones o definiciones',
  },
  {
    id: 'secuencia-numerica',
    materia: 'Matemáticas',
    nombre: 'Secuencia numérica',
    descripcion: 'Casillas en fila, tren, camino o número anterior y siguiente según el grado',
  },
  {
    id: 'unir-puntos',
    materia: 'Artística',
    materias: ['Matemáticas', 'Artística'],
    nombre: 'Unir puntos',
    descripcion: 'Siluetas numeradas para unir en orden según el grado y luego colorear',
  },
  {
    id: 'completar-palabra',
    materia: 'Español',
    materias: ['Español', 'Inglés'],
    nombre: 'Completar la palabra',
    descripcion: 'Dibujo con palabra incompleta y banco de sílabas o letras con colores',
  },
  {
    id: 'colorear-clave',
    materia: 'Artística',
    materias: ['Artística', 'Matemáticas', 'Español', 'Inglés'],
    nombre: 'Colorear con clave',
    descripcion: 'Mosaico en cuadrícula con clave de colores por figura, sílaba, número o palabra',
  },
  {
    id: 'texto-punteado',
    materia: 'Español',
    materias: ['Español', 'Matemáticas', 'Inglés'],
    nombre: 'Texto punteado',
    descripcion: 'Letras, números o palabras en puntos o trazo fantasma para repasar',
  },
];

export function tiposDeMateria(materia: MateriaFicha): DefinicionTipoFicha[] {
  return TIPOS_FICHA.filter((t) => (t.materias ? t.materias.includes(materia) : t.materia === materia));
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
  const sinPuntuacion = (t: string) => normalizar(t).replace(/[^a-z0-9ñ' ]+/g, '').trim();
  const enNorm = sinPuntuacion(en).replace(/^(?:a|an|the)\s+/, '');
  const esNorm = normalizar(es).replace(/^(?:el|la|los|las|un|una)\s+/, '');

  const frases = ((dibujosJson as { frases?: { ruta: string; clavesEn: string[] }[] }).frases ?? []);
  for (const fr of frases) {
    if (fr.clavesEn.some((k) => sinPuntuacion(k) === enNorm)) return { ruta: fr.ruta, esDibujoNegro: true };
  }
  for (const obj of DIBUJOS_OBJETOS) {
    if (obj.clavesEn.some((k) => sinPuntuacion(k) === enNorm) || normalizar(obj.es) === esNorm || obj.id === esNorm) {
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
        : tipo === 'relacionar'
          ? grado === 0 ? 4 : grado <= 2 ? 6 : 8
          : tipo === 'completar-palabra'
            ? grado === 0 ? 4 : 6
            : tipo === 'silaba-inicial' || tipo === 'vocabulario-ingles'
              ? 5
              : 5;

  const modoRelacionar: ModoRelacionar =
    contexto.materia === 'Matemáticas'
      ? grado <= 1
        ? 'numero-cantidad'
        : 'operacion-resultado'
      : contexto.materia === 'Inglés'
        ? 'imagen-palabra'
        : grado >= 3
          ? 'palabra-definicion'
          : 'imagen-palabra';

  const modoSecuencia: ModoSecuencia = /anterior|siguiente/.test(texto)
    ? 'anterior-siguiente'
    : grado === 0
      ? 'tren'
      : grado === 1
        ? 'camino'
        : 'fila';

  const siluetaPuntosId: SiluetaPuntosId = /arbol|bosque/.test(texto)
    ? 'arbol'
    : /pez|rio|agua/.test(texto)
      ? 'pez'
      : /barco/.test(texto)
        ? 'barco'
        : /mariposa|insecto/.test(texto)
          ? 'mariposa'
          : /cohete|espacio/.test(texto)
            ? 'cohete'
            : 'casa';

  const modoClave: ModoClave =
    contexto.materia === 'Matemáticas'
      ? 'numeros'
      : contexto.materia === 'Español'
        ? 'silabas'
        : contexto.materia === 'Inglés'
          ? 'palabras'
          : 'figuras';

  const palabraInicialPunteado =
    contexto.materia === 'Matemáticas'
      ? grado === 0
        ? '1 2 3 4 5'
        : '10 20 30'
      : contexto.palabras[0]?.en && contexto.materia === 'Inglés'
        ? contexto.palabras[0].en.slice(0, 12)
        : contexto.palabras[0]?.es
          ? contexto.palabras[0].es.slice(0, 12)
          : grado === 0
            ? 'a e i o u'
            : 'mi escuela';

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
    hojasPorPagina: 1,
    papel: 'carta',
    orientacion: 'vertical',
    cantidadManual: false,
    aspectoCuerpo: 1.3,
    modoRelacionar,
    modoSecuencia,
    siluetaPuntosId,
    modoClave,
    textoPunteado: palabraInicialPunteado,
    estiloPunteado: 'puntos',
    usarNombreEnPunteado: false,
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

  // La cantidad de filas la fija el docente o se ajusta sola para llenar la hoja elegida
  const maxFilas = Math.min(10, Math.max(2, op.cantidad));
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
  const cantidad = Math.max(2, Math.min(16, op.cantidad));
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
  const maxItems = conDibujos ? Math.max(2, Math.min(10, op.cantidad)) : Math.max(4, Math.min(32, op.cantidad));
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

  const nLetras = Math.max(2, Math.min(10, op.cantidad || 5));
  let letras: string[];
  if (op.modoLetras === 'vocales') {
    letras = vocales.slice(0, Math.min(5, nLetras));
  } else if (op.modoLetras === 'abecedario') {
    const inicio = ((op.semilla - 1) * 5) % abecedario.length;
    letras = [];
    for (let i = 0; i < nLetras; i++) letras.push(abecedario[(inicio + i) % abecedario.length]);
  } else {
    const delTema = extraerLetrasDelTema(contexto);
    letras = delTema.length >= 3 ? delTema.slice(0, nLetras) : vocales.slice(0, Math.min(5, nLetras));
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
  const cantidad = Math.max(2, Math.min(10, op.cantidad || (op.dificultad === 'basica' ? 5 : 6)));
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
  const cantidad = Math.max(2, Math.min(12, op.cantidad));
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

// ---------------------------------------------------------------- Generadores tanda 2a

const DEFINICIONES_CORTAS: Record<string, string> = {
  arbol: 'Planta grande con tronco, ramas y hojas',
  arepa: 'Alimento redondo de maíz muy típico',
  avion: 'Medio de transporte que vuela por el cielo',
  banano: 'Fruta alargada y dulce de cáscara amarilla',
  barco: 'Vehículo que navega sobre el agua',
  bicicleta: 'Vehículo de dos ruedas que anda con pedales',
  borrador: 'Útil escolar que quita los trazos de lápiz',
  bus: 'Vehículo grande que lleva muchos pasajeros',
  caballo: 'Animal fuerte de cuatro patas que trota',
  carro: 'Vehículo de cuatro ruedas que va por la carretera',
  casa: 'Lugar donde vive y descansa una familia',
  conejo: 'Animal pequeño de orejas largas que salta',
  cuaderno: 'Hojas reunidas para escribir y dibujar',
  flor: 'Parte colorida y aromática de una planta',
  fresa: 'Fruta pequeña, roja y dulce con semillitas',
  gallina: 'Ave de granja que pone huevos',
  gato: 'Mascota suave que maúlla y persigue ratones',
  lapiz: 'Útil de madera con mina para escribir',
  libro: 'Conjunto de páginas impresas para leer',
  luna: 'Cuerpo del cielo que ilumina las noches',
  manzana: 'Fruta redonda y jugosa que crece en árboles',
  mariposa: 'Insecto con alas grandes y coloridas',
  morral: 'Bolso que se lleva en la espalda para ir a clase',
  nube: 'Masa blanca de vapor que flota en el cielo',
  oveja: 'Animal de granja cubierto de lana suave',
  pato: 'Ave acuática con pico ancho que sabe nadar',
  pelota: 'Objeto redondo para jugar y rebotar',
  perro: 'Mascota fiel que ladra y cuida la casa',
  pez: 'Animal con aletas y escamas que vive en el agua',
  rana: 'Animal verde que salta y vive cerca del agua',
  regla: 'Instrumento recto para medir y trazar líneas',
  sol: 'Cuerpo brillante del cielo que nos da luz y calor de día',
  tijeras: 'Herramienta de dos hojas para recortar papel',
  tortuga: 'Animal tranquilo que lleva un caparazón duro',
  vaca: 'Animal de granja que nos da leche',
};

function desordenarSinFijos<T extends { id: string }>(lista: readonly T[], azar: () => number): string[] {
  let ids = barajar(lista.map((x) => x.id), azar);
  if (ids.length > 1 && ids.every((id, i) => id === lista[i].id)) {
    ids = [...ids.slice(1), ids[0]];
  }
  return ids;
}

function generarRelacionar(contexto: ContextoTema, op: OpcionesFicha): FichaRelacionar {
  const azar = crearAzar(op.semilla + 131);
  const cantidadDef = op.dificultad === 'basica' ? 4 : op.dificultad === 'media' ? 6 : 8;
  const cantidad = Math.max(2, Math.min(12, op.cantidad || cantidadDef));
  const modo = op.modoRelacionar;
  const pares: ParRelacionar[] = [];

  if (modo === 'imagen-palabra') {
    if (contexto.materia === 'Inglés' && contexto.palabras.length > 0) {
      const candidatas = barajar(contexto.palabras, azar);
      for (let i = 0; i < candidatas.length && pares.length < cantidad; i++) {
        const p = candidatas[i];
        const dibujo = buscarDibujoParaPalabra(p.en, p.es);
        pares.push({
          id: `rel-${pares.length}`,
          izqDibujoRuta: dibujo?.ruta,
          izqTexto: dibujo ? undefined : p.es || p.en,
          derTexto: p.en,
        });
      }
    } else {
      const letrasTema = new Set(extraerLetrasDelTema(contexto));
      const pool = [
        ...barajar(DIBUJOS_OBJETOS.filter((o) => letrasTema.has(o.letra)), azar),
        ...barajar(DIBUJOS_OBJETOS.filter((o) => !letrasTema.has(o.letra)), azar),
      ];
      for (const obj of pool) {
        if (pares.length >= cantidad) break;
        pares.push({
          id: `rel-${obj.id}`,
          izqDibujoRuta: obj.ruta,
          derTexto: obj.es,
        });
      }
    }
  } else if (modo === 'numero-cantidad') {
    const maxN = op.dificultad === 'basica' ? 6 : op.dificultad === 'media' ? 10 : 12;
    const minN = op.dificultad === 'alta' ? 3 : 1;
    const todos: number[] = [];
    for (let n = minN; n <= maxN; n++) todos.push(n);
    const elegidos = barajar(todos, azar).slice(0, Math.min(cantidad, todos.length));
    const objetos = barajar(DIBUJOS_OBJETOS, azar);
    elegidos.forEach((n, idx) => {
      pares.push({
        id: `rel-n-${n}`,
        izqCantidad: n,
        izqDibujoRuta: op.conDibujos && n <= 8 ? objetos[idx % objetos.length].ruta : undefined,
        derTexto: String(n),
      });
    });
  } else if (modo === 'operacion-resultado') {
    const resultadosUsados = new Set<number>();
    const grado = contexto.grado;
    for (let intento = 0; intento < 160 && pares.length < cantidad; intento++) {
      let expr = '';
      let res = 0;
      if (op.dificultad === 'basica' || grado === 0) {
        const a = entero(azar, 1, 5);
        const b = entero(azar, 1, 5);
        expr = `${a} + ${b}`;
        res = a + b;
      } else if (op.dificultad === 'media' || grado <= 2) {
        if (pares.length % 2 === 0) {
          const a = entero(azar, 4, 12);
          const b = entero(azar, 2, 8);
          expr = `${a} + ${b}`;
          res = a + b;
        } else {
          const a = entero(azar, 8, 19);
          const b = entero(azar, 2, a - 1);
          expr = `${a} - ${b}`;
          res = a - b;
        }
      } else {
        if (pares.length % 2 === 0) {
          const a = entero(azar, 2, 9);
          const b = entero(azar, 2, 9);
          expr = `${a} × ${b}`;
          res = a * b;
        } else {
          const a = entero(azar, 12, 35);
          const b = entero(azar, 5, 19);
          expr = `${a} + ${b}`;
          res = a + b;
        }
      }
      if (resultadosUsados.has(res)) continue;
      resultadosUsados.add(res);
      pares.push({
        id: `rel-op-${pares.length}`,
        izqTexto: expr,
        derTexto: String(res),
      });
    }
  } else {
    // palabra-definicion
    const conDef = barajar(
      DIBUJOS_OBJETOS.filter((o) => Boolean(DEFINICIONES_CORTAS[o.id])),
      azar,
    );
    for (const obj of conDef) {
      if (pares.length >= cantidad) break;
      pares.push({
        id: `rel-def-${obj.id}`,
        izqTexto: obj.es,
        izqDibujoRuta: op.dificultad === 'basica' ? obj.ruta : undefined,
        derTexto: DEFINICIONES_CORTAS[obj.id],
      });
    }
  }

  const titulosPorModo: Record<ModoRelacionar, string> = {
    'imagen-palabra': 'Relaciona cada imagen con su palabra',
    'numero-cantidad': 'Relaciona cada cantidad con su número',
    'operacion-resultado': 'Relaciona cada operación con su resultado',
    'palabra-definicion': 'Relaciona cada palabra con su significado',
  };
  const consignasPorModo: Record<ModoRelacionar, string> = {
    'imagen-palabra': 'Observa la columna izquierda y traza una línea hasta la palabra que le corresponde.',
    'numero-cantidad': 'Cuenta los elementos de cada grupo y únelo con una línea al número correcto.',
    'operacion-resultado': 'Resuelve cada operación y traza una línea hasta el resultado correcto.',
    'palabra-definicion': 'Lee con atención cada palabra y únela con una línea a su definición corta.',
  };

  return {
    tipo: 'relacionar',
    titulo: titulosPorModo[modo],
    consigna: consignasPorModo[modo],
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    modo,
    pares,
    ordenDerecha: desordenarSinFijos(pares, azar),
  };
}

function construirSerie(
  valores: string[],
  etiqueta: string,
  dificultad: OpcionesFicha['dificultad'],
  azar: () => number,
): SerieSecuencia {
  const n = valores.length;
  const proporcion = dificultad === 'basica' ? 0.35 : dificultad === 'media' ? 0.5 : 0.62;
  const maxHuecos = Math.max(2, Math.min(n - 2, Math.round(n * proporcion)));
  // Dejamos el primer y al menos un valor intermedio visibles para deducir el paso.
  const indicesCandidatos: number[] = [];
  for (let i = 1; i < n; i++) indicesCandidatos.push(i);
  const ocultos = new Set(barajar(indicesCandidatos, azar).slice(0, maxHuecos));
  // Asegura que al menos 2 casillas queden visibles
  if (n - ocultos.size < 2 && ocultos.size > 0) {
    const lista = [...ocultos];
    const ultimo = lista[lista.length - 1];
    ocultos.delete(ultimo);
  }
  return {
    etiqueta,
    casillas: valores.map((valor, i) => ({ valor, oculto: ocultos.has(i) })),
  };
}

function generarSecuenciaNumerica(contexto: ContextoTema, op: OpcionesFicha): FichaSecuenciaNumerica {
  const azar = crearAzar(op.semilla + 151);
  const grado = contexto.grado;
  const modo = op.modoSecuencia;

  if (modo === 'anterior-siguiente') {
    const cuantos = Math.max(2, Math.min(24, op.cantidad || (op.dificultad === 'basica' ? 6 : op.dificultad === 'media' ? 8 : 10)));
    const min = grado === 0 ? 2 : grado === 1 ? 10 : grado === 2 ? 20 : 100;
    const max = grado === 0 ? 19 : grado === 1 ? 98 : grado === 2 ? 98 : 998;
    const usados = new Set<number>();
    const anteriorSiguiente: ItemAnteriorSiguiente[] = [];
    for (let intento = 0; intento < 100 && anteriorSiguiente.length < cuantos; intento++) {
      const c = entero(azar, min, max);
      if (usados.has(c)) continue;
      usados.add(c);
      anteriorSiguiente.push({
        anterior: String(c - 1),
        centro: String(c),
        siguiente: String(c + 1),
      });
    }
    return {
      tipo: 'secuencia-numerica',
      titulo: 'Número anterior y siguiente',
      consigna: 'Observa el número del centro y escribe en las casillas el número que va antes y el que va después.',
      materia: contexto.materia,
      gradoNombre: contexto.gradoNombre,
      tituloTema: contexto.tituloTema,
      personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
      ahorrarTinta: op.ahorrarTinta,
      conRespuestas: op.conRespuestas,
      renglonLibre: false,
      modo,
      series: [],
      anteriorSiguiente,
    };
  }

  const longitud = modo === 'camino' ? Math.max(6, Math.min(28, op.cantidad || 12)) : modo === 'tren' ? 6 : 7;
  const numSeries = modo === 'camino' ? 1 : Math.max(1, Math.min(12, op.cantidad || (modo === 'tren' ? 3 : 4)));
  const series: SerieSecuencia[] = [];

  for (let s = 0; s < numSeries; s++) {
    let valores: string[] = [];
    let etiqueta = '';

    if (grado === 0) {
      // Transición: 1 al 20 de 1 en 1
      const inicioMax = Math.max(1, 20 - longitud + 1);
      const inicio = s === 0 ? 1 : entero(azar, 1, inicioMax);
      valores = Array.from({ length: longitud }, (_, i) => String(inicio + i));
      etiqueta = 'De 1 en 1';
    } else if (grado === 1) {
      // 1.°: hasta 100 (de 1 en 1, o de 2 en 2 / 10 en 10 en dificultad alta)
      const paso = op.dificultad === 'alta' && s % 2 === 1 ? (s === 1 ? 2 : 10) : 1;
      const maxInicio = Math.max(1, 100 - paso * (longitud - 1));
      const inicio = paso === 10 ? 10 : entero(azar, 1, maxInicio);
      valores = Array.from({ length: longitud }, (_, i) => String(inicio + i * paso));
      etiqueta = paso === 1 ? `Familia del ${Math.floor(inicio / 10) * 10 || 1}` : `De ${paso} en ${paso}`;
    } else if (grado === 2) {
      // 2.°: de 2 en 2, de 5 en 5, de 10 en 10
      const pasos = [2, 5, 10];
      const paso = pasos[(s + op.semilla) % pasos.length];
      const maxInicio = Math.max(paso, 100 - paso * (longitud - 1));
      const inicio = paso === 10 ? 10 : Math.floor(entero(azar, paso, maxInicio) / paso) * paso;
      valores = Array.from({ length: longitud }, (_, i) => String(inicio + i * paso));
      etiqueta = `De ${paso} en ${paso}`;
    } else {
      // 3.° a 5.°: múltiplos, decimales sencillos y fracciones sencillas
      const variante = (s + (op.dificultad === 'alta' ? 1 : 0)) % 3;
      if (variante === 0) {
        const mult = [3, 4, 6, 7, 8, 9][(s + op.semilla) % 6];
        const base = entero(azar, 1, 4);
        valores = Array.from({ length: longitud }, (_, i) => String((base + i) * mult));
        etiqueta = `Múltiplos de ${mult}`;
      } else if (variante === 1) {
        const pasoDec = op.dificultad === 'alta' ? 0.25 : 0.5;
        const inicio = entero(azar, 1, 4) * 0.5;
        valores = Array.from({ length: longitud }, (_, i) =>
          (inicio + i * pasoDec).toFixed(pasoDec === 0.25 ? 2 : 1).replace('.', ','),
        );
        etiqueta = `Decimales (+${String(pasoDec).replace('.', ',')})`;
      } else {
        const denom = op.dificultad === 'basica' ? 2 : op.dificultad === 'media' ? 4 : 5;
        const inicio = entero(azar, 1, 3);
        valores = Array.from({ length: longitud }, (_, i) => `${inicio + i}/${denom}`);
        etiqueta = `Fracciones (+1/${denom})`;
      }
    }

    series.push(construirSerie(valores, etiqueta, op.dificultad, azar));
  }

  const tituloModo =
    modo === 'tren'
      ? 'Completa los vagones del tren'
      : modo === 'camino'
        ? 'Completa el camino de números'
        : 'Completa las secuencias numéricas';

  return {
    tipo: 'secuencia-numerica',
    titulo: tituloModo,
    consigna: 'Descubre de cuánto en cuánto avanza cada secuencia y escribe los números que faltan en las casillas vacías.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    modo,
    series,
    anteriorSiguiente: [],
  };
}

function muestrearPolilinea(base: [number, number][], cantidad: number, cerrada: boolean): [number, number][] {
  if (cantidad <= base.length) {
    const salida: [number, number][] = [];
    for (let i = 0; i < cantidad; i++) {
      const idx = Math.floor((i * base.length) / cantidad);
      salida.push(base[idx]);
    }
    return salida;
  }
  const puntos = base.map((p) => [...p] as [number, number]);
  while (puntos.length < cantidad) {
    // Subdivide el segmento más largo para mantener limpia la silueta
    let mejorIdx = 0;
    let mejorDist = -1;
    const limite = cerrada ? puntos.length : puntos.length - 1;
    for (let i = 0; i < limite; i++) {
      const a = puntos[i];
      const b = puntos[(i + 1) % puntos.length];
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d > mejorDist) {
        mejorDist = d;
        mejorIdx = i;
      }
    }
    const a = puntos[mejorIdx];
    const b = puntos[(mejorIdx + 1) % puntos.length];
    const medio: [number, number] = [Math.round((a[0] + b[0]) / 2), Math.round((a[1] + b[1]) / 2)];
    puntos.splice(mejorIdx + 1, 0, medio);
  }
  return puntos;
}

function generarUnirPuntos(contexto: ContextoTema, op: OpcionesFicha): FichaUnirPuntos {
  const grado = contexto.grado;
  const silueta =
    SILUETAS_PUNTOS.find((s) => s.id === op.siluetaPuntosId) ??
    SILUETAS_PUNTOS[Math.abs(op.semilla - 1) % SILUETAS_PUNTOS.length];

  let totalPuntos = 14;
  let paso = 1;
  if (grado === 0) {
    totalPuntos = op.dificultad === 'basica' ? 10 : op.dificultad === 'media' ? 14 : 18;
    paso = 1;
  } else if (grado === 1) {
    totalPuntos = op.dificultad === 'basica' ? 12 : op.dificultad === 'media' ? 16 : 20;
    paso = 1;
  } else if (grado === 2) {
    totalPuntos = op.dificultad === 'basica' ? 14 : op.dificultad === 'media' ? 16 : 20;
    paso = op.dificultad === 'basica' ? 1 : op.dificultad === 'media' ? 2 : 5;
  } else {
    totalPuntos = op.dificultad === 'basica' ? 16 : op.dificultad === 'media' ? 18 : 20;
    paso = op.dificultad === 'basica' ? 2 : op.dificultad === 'media' ? 3 : 5;
  }

  const coords = muestrearPolilinea(silueta.puntos, totalPuntos, silueta.cerrada);
  const puntos: PuntoGuia[] = coords.map(([x, y], i) => ({
    n: (i + 1) * paso,
    x,
    y,
  }));

  const ultimo = puntos[puntos.length - 1]?.n ?? totalPuntos;
  const descripcionRango = paso === 1 ? `del 1 al ${ultimo}` : `de ${paso} en ${paso} hasta el ${ultimo}`;

  return {
    tipo: 'unir-puntos',
    titulo: `Une los puntos ${descripcionRango}`,
    consigna: `Empieza en el número ${paso}, une los puntos en orden ${descripcionRango} para descubrir la figura y luego coloréala.`,
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: op.renglonLibre,
    siluetaId: silueta.id,
    nombreFigura: silueta.nombre,
    cerrada: silueta.cerrada,
    paso,
    puntos,
  };
}

function partirPalabraIngles(palabra: string, dificultad: OpcionesFicha['dificultad']): {
  antes: string;
  faltante: string;
  despues: string;
} {
  const limpia = palabra.trim();
  if (limpia.length <= 2) {
    return { antes: '', faltante: limpia.charAt(0), despues: limpia.slice(1) };
  }
  if (dificultad === 'basica') {
    return { antes: '', faltante: limpia.charAt(0), despues: limpia.slice(1) };
  }
  // Busca una vocal interna (media) o letra interna (alta)
  const idxVocal = limpia.slice(1, -1).search(/[aeiou]/i);
  const idx =
    dificultad === 'media' && idxVocal >= 0
      ? idxVocal + 1
      : Math.max(1, Math.min(limpia.length - 2, Math.floor(limpia.length / 2)));
  return {
    antes: limpia.slice(0, idx),
    faltante: limpia.charAt(idx),
    despues: limpia.slice(idx + 1),
  };
}

function partirPalabraEspanol(
  obj: DibujoObjeto,
  dificultad: OpcionesFicha['dificultad'],
): { antes: string; faltante: string; despues: string } {
  const palabra = obj.es;
  if (dificultad === 'basica' || palabra.length <= 3) {
    const sil = obj.silaba;
    if (palabra.toLowerCase().startsWith(sil.toLowerCase())) {
      return { antes: '', faltante: palabra.slice(0, sil.length), despues: palabra.slice(sil.length) };
    }
    return { antes: '', faltante: palabra.slice(0, 2), despues: palabra.slice(2) };
  }
  if (dificultad === 'media') {
    // Última sílaba aproximada (últimas 2 letras)
    const corte = Math.max(2, palabra.length - 2);
    return { antes: palabra.slice(0, corte), faltante: palabra.slice(corte), despues: '' };
  }
  // Alta: falta una sílaba o letra intermedia
  const inicio = Math.max(1, Math.floor(palabra.length / 2) - 1);
  const largo = palabra.length >= 6 ? 2 : 1;
  return {
    antes: palabra.slice(0, inicio),
    faltante: palabra.slice(inicio, inicio + largo),
    despues: palabra.slice(inicio + largo),
  };
}

function generarCompletarPalabra(contexto: ContextoTema, op: OpcionesFicha): FichaCompletarPalabra {
  const azar = crearAzar(op.semilla + 173);
  const esIngles = contexto.materia === 'Inglés';
  const cantidad = Math.max(2, Math.min(12, op.cantidad || (op.dificultad === 'basica' ? 4 : 6)));
  const items: ItemCompletarPalabra[] = [];

  if (esIngles) {
    const candidatas = contexto.palabras.filter((p) => /^[a-z]+$/i.test(p.en.trim()) && p.en.trim().length >= 3);
    const respaldo = DIBUJOS_OBJETOS.map((o) => ({
      en: o.clavesEn[0] ?? o.id,
      es: o.es,
      imagenCartilla: o.ruta,
    }));
    const pool = barajar(candidatas.length >= 4 ? candidatas : respaldo, azar);
    for (const p of pool) {
      if (items.length >= cantidad) break;
      const dibujo = buscarDibujoParaPalabra(p.en, p.es);
      const partes = partirPalabraIngles(p.en, op.dificultad);
      items.push({
        id: `cp-en-${items.length}`,
        dibujoRuta: dibujo?.ruta ?? p.imagenCartilla,
        palabraCompleta: p.en.trim(),
        ...partes,
        pista: p.es,
      });
    }
  } else {
    const letrasTema = new Set(extraerLetrasDelTema(contexto));
    const pool = [
      ...barajar(DIBUJOS_OBJETOS.filter((o) => letrasTema.has(o.letra) && o.es.length >= 4), azar),
      ...barajar(DIBUJOS_OBJETOS.filter((o) => !letrasTema.has(o.letra) && o.es.length >= 4), azar),
    ];
    for (const obj of pool) {
      if (items.length >= cantidad) break;
      const partes = partirPalabraEspanol(obj, op.dificultad);
      items.push({
        id: `cp-es-${obj.id}`,
        dibujoRuta: obj.ruta,
        palabraCompleta: obj.es,
        ...partes,
      });
    }
  }

  const piezasBanco = items.map((it) => it.faltante);
  if (op.dificultad === 'alta') {
    const distractores = esIngles ? ['e', 'o', 'r', 's'] : ['ma', 'pa', 'lo', 'su', 'ta'];
    for (const d of barajar(distractores, azar)) {
      if (!piezasBanco.includes(d)) {
        piezasBanco.push(d);
        if (piezasBanco.length >= items.length + 2) break;
      }
    }
  }
  const banco = barajar(piezasBanco, azar).map((texto, idx) => ({
    texto,
    colorIdx: idx % 6,
  }));

  return {
    tipo: 'completar-palabra',
    titulo: esIngles ? `Complete the word · ${contexto.tituloTema}` : 'Completa cada palabra',
    consigna: esIngles
      ? 'Observa cada dibujo, busca la letra que falta en el banco de arriba y escríbela sobre la línea.'
      : 'Observa cada dibujo, elige la sílaba o letra que falta en el banco de colores y completa la palabra.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    esIngles,
    items,
    banco,
  };
}

const PALETA_CLAVE: { nombre: string; hex: string }[] = [
  { nombre: 'Rojo', hex: '#ef4444' },
  { nombre: 'Azul', hex: '#3b82f6' },
  { nombre: 'Amarillo', hex: '#facc15' },
  { nombre: 'Verde', hex: '#22c55e' },
  { nombre: 'Naranja', hex: '#f97316' },
];

const FORMAS_CLAVE: { forma: FormaClave; etiqueta: string }[] = [
  { forma: 'circulo', etiqueta: 'Círculo' },
  { forma: 'cuadrado', etiqueta: 'Cuadrado' },
  { forma: 'triangulo', etiqueta: 'Triángulo' },
  { forma: 'rombo', etiqueta: 'Rombo' },
  { forma: 'hexagono', etiqueta: 'Hexágono' },
];

function generarColorearClave(contexto: ContextoTema, op: OpcionesFicha): FichaColorearClave {
  const azar = crearAzar(op.semilla + 199);
  const modo = op.modoClave;
  const maxColumnas = modo === 'palabras' ? 5 : modo === 'silabas' ? 7 : modo === 'numeros' ? 8 : 12;
  const columnasMosaico = Math.max(3, Math.min(maxColumnas, op.cantidad || (op.dificultad === 'basica' ? 4 : op.dificultad === 'media' ? 5 : 6)));
  const filasMosaico = Math.max(3, Math.min(14, Math.round(columnasMosaico * Math.max(0.5, Math.min(2.2, op.aspectoCuerpo - 0.18)))));
  const numColores = op.dificultad === 'basica' ? 3 : op.dificultad === 'media' ? 4 : 5;
  const grado = contexto.grado;

  let clave: EntradaClaveColor[] = [];

  if (modo === 'figuras') {
    clave = FORMAS_CLAVE.slice(0, numColores).map((f, i) => ({
      etiqueta: f.etiqueta,
      colorNombre: PALETA_CLAVE[i].nombre,
      colorHex: PALETA_CLAVE[i].hex,
      forma: f.forma,
    }));
  } else if (modo === 'silabas') {
    const letrasTema = extraerLetrasDelTema(contexto).filter((l) => !['a', 'e', 'i', 'o', 'u'].includes(l));
    const cons = letrasTema[0] ?? ['m', 'p', 's', 'l', 't'][op.semilla % 5];
    const sils = ['a', 'e', 'i', 'o', 'u'].map((v) => `${cons}${v}`);
    clave = sils.slice(0, numColores).map((sil, i) => ({
      etiqueta: sil,
      colorNombre: PALETA_CLAVE[i].nombre,
      colorHex: PALETA_CLAVE[i].hex,
    }));
  } else if (modo === 'numeros') {
    const base = grado === 0 ? [1, 2, 3, 4, 5] : grado === 1 ? [10, 20, 30, 40, 50] : [2, 4, 6, 8, 10];
    const mult = grado >= 3 ? [3, 6, 9, 12, 15] : base;
    clave = mult.slice(0, numColores).map((num, i) => ({
      etiqueta: String(num),
      colorNombre: PALETA_CLAVE[i].nombre,
      colorHex: PALETA_CLAVE[i].hex,
    }));
  } else {
    const palabrasTema = contexto.palabras
      .map((p) => (contexto.materia === 'Inglés' ? p.en : p.es || p.en).trim())
      .filter((w) => w.length >= 2 && w.length <= 10);
    const respaldo = barajar(DIBUJOS_OBJETOS, azar)
      .map((o) => o.es)
      .filter((w) => w.length <= 8);
    const fuente = [...new Set([...palabrasTema, ...respaldo])].slice(0, numColores);
    clave = fuente.map((pal, i) => ({
      etiqueta: pal,
      colorNombre: PALETA_CLAVE[i].nombre,
      colorHex: PALETA_CLAVE[i].hex,
    }));
  }

  // Genera un mosaico simétrico (espejo horizontal) para que al colorear aparezca un patrón bonito.
  const celdas: number[] = [];
  const mitad = Math.ceil(columnasMosaico / 2);
  for (let f = 0; f < filasMosaico; f++) {
    const filaIzq: number[] = [];
    for (let c = 0; c < mitad; c++) {
      filaIzq.push(entero(azar, 0, clave.length - 1));
    }
    for (let c = 0; c < columnasMosaico; c++) {
      const idxEspejo = c < mitad ? c : columnasMosaico - 1 - c;
      celdas.push(filaIzq[idxEspejo]);
    }
  }

  return {
    tipo: 'colorear-clave',
    titulo: `Colorea el mosaico según la clave`,
    consigna: 'Observa la clave de colores de arriba y colorea cada casilla del mosaico con el color que le corresponde.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    modo,
    columnas: columnasMosaico,
    filas: filasMosaico,
    clave,
    celdas,
  };
}

function generarTextoPunteado(contexto: ContextoTema, op: OpcionesFicha): FichaTextoPunteado {
  const limpio = (op.textoPunteado || '').trim().slice(0, 12);
  const respaldo =
    contexto.materia === 'Matemáticas'
      ? '1 2 3 4 5'
      : contexto.palabras[0]?.en && contexto.materia === 'Inglés'
        ? contexto.palabras[0].en.trim().slice(0, 12)
        : contexto.palabras[0]?.es
          ? contexto.palabras[0].es.trim().slice(0, 12)
          : 'mi escuela';
  const textoBase = limpio || respaldo;

  const filas: FilaTextoPunteado[] =
    op.dificultad === 'basica'
      ? [
          { texto: textoBase, tamano: 'grande', tipo: 'modelo' },
          { texto: textoBase, tamano: 'grande', tipo: 'repaso' },
          { texto: textoBase, tamano: 'mediano', tipo: 'repaso' },
          { texto: '', tamano: 'mediano', tipo: 'libre' },
        ]
      : op.dificultad === 'media'
        ? [
            { texto: textoBase, tamano: 'grande', tipo: 'modelo' },
            { texto: textoBase, tamano: 'mediano', tipo: 'repaso' },
            { texto: textoBase, tamano: 'pequeno', tipo: 'repaso' },
            { texto: '', tamano: 'mediano', tipo: 'libre' },
            { texto: '', tamano: 'pequeno', tipo: 'libre' },
          ]
        : [
            { texto: textoBase, tamano: 'mediano', tipo: 'modelo' },
            { texto: textoBase, tamano: 'pequeno', tipo: 'repaso' },
            { texto: '', tamano: 'pequeno', tipo: 'libre' },
            { texto: '', tamano: 'pequeno', tipo: 'libre' },
            { texto: '', tamano: 'pequeno', tipo: 'libre' },
          ];

  return {
    tipo: 'texto-punteado',
    titulo: op.estiloPunteado === 'puntos' ? 'Repasa el texto punteado' : 'Repasa el texto en trazo fantasma',
    consigna:
      op.estiloPunteado === 'puntos'
        ? 'Une con cuidado los puntos de cada letra o número con tu lápiz y luego escríbelo en los renglones libres.'
        : 'Repasa con lápiz sobre el trazo gris suave y luego escribe el mismo texto en los renglones libres.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: true,
    textoBase,
    estilo: op.estiloPunteado,
    usarNombreNino: op.usarNombreEnPunteado,
    filas,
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
    case 'relacionar':
      return generarRelacionar(contexto, opciones);
    case 'secuencia-numerica':
      return generarSecuenciaNumerica(contexto, opciones);
    case 'unir-puntos':
      return generarUnirPuntos(contexto, opciones);
    case 'completar-palabra':
      return generarCompletarPalabra(contexto, opciones);
    case 'colorear-clave':
      return generarColorearClave(contexto, opciones);
    case 'texto-punteado':
      return generarTextoPunteado(contexto, opciones);
  }
}
