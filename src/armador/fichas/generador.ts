// Generador puro de fichas imprimibles (tanda 1 y tanda 2a: 14 tipos en las cuatro materias).
// Todo es determinista según opciones.semilla, así "Otra igual con números nuevos" cambia los
// ejercicios y "Hoja de respuestas" corresponde siempre exactamente a la misma ficha.
import dibujosJson from './dibujos.json';
import siluetasPuntosJson from './siluetas-puntos.json';
import { generarEjercicios } from './ejercicios';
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
  FichaSopaLetras,
  FichaLaberinto,
  FichaOrdenarLetras,
  ItemOrdenarLetras,
  PalabraSopa,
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
    descripcion: 'Letra Didact Gothic punteada con flechas de dirección y apoyo de conteo',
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
    descripcion: 'Vocales y letras del tema en Didact Gothic punteada con dirección de escritura',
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
    descripcion: 'Palabras del tema en inglés para trazar en Didact Gothic y unir con su dibujo',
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
  // Pasatiempos
  {
    id: 'sopa-letras',
    materia: 'Español',
    materias: ['Español', 'Inglés', 'Matemáticas', 'Artística'],
    nombre: 'Sopa de letras',
    descripcion: 'Palabras del tema escondidas en una cuadrícula de letras, con la lista para buscar',
  },
  {
    id: 'laberinto',
    materia: 'Artística',
    materias: ['Artística', 'Matemáticas', 'Español', 'Inglés'],
    nombre: 'Laberinto',
    descripcion: 'Un camino para llegar a la meta; más sencillo o más enredado según el nivel',
  },
  {
    id: 'ordenar-letras',
    materia: 'Español',
    materias: ['Español', 'Inglés'],
    nombre: 'Ordena las letras',
    descripcion: 'Letras revueltas con el dibujo de la palabra para ordenarlas y escribirla',
  },
  // Ejercicios de texto, por grado y tema
  { id: 'comparar-numeros', materia: 'Matemáticas', nombre: 'Mayor, menor o igual', descripcion: 'Comparar dos números con <, > o =; el rango sube con el grado' },
  { id: 'descomponer', materia: 'Matemáticas', nombre: 'Descomponer números', descripcion: 'Decenas y unidades (o centenas, decenas y unidades desde 3.°)' },
  { id: 'incognita', materia: 'Matemáticas', nombre: 'Número que falta', descripcion: 'Igualdades con un cuadro vacío: sumas, restas o tablas de multiplicar' },
  { id: 'doble-mitad', materia: 'Matemáticas', nombre: 'Dobles y mitades', descripcion: 'El doble, la mitad y (desde 3.°) el triple de un número' },
  { id: 'contar-silabas', materia: 'Español', nombre: 'Cuenta las sílabas', descripcion: 'Palabras del tema para dar palmadas y contar sus sílabas' },
  { id: 'separar-silabas', materia: 'Español', nombre: 'Separa en sílabas', descripcion: 'Escribir cada sílaba de las palabras del tema' },
  { id: 'mayusculas', materia: 'Español', nombre: 'Mayúsculas y minúsculas', descripcion: 'Cambiar cada palabra del tema de un tipo de letra al otro' },
  { id: 'traducir', materia: 'Inglés', nombre: 'Escríbelo en inglés', descripcion: 'Palabras del tema para pasar de español a inglés y al revés' },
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
  const operacion = /multiplic|tablas? del|veces/.test(texto) ? 'multiplicacion' : /divis|dividir|repart/.test(texto) ? 'division' : /resta|quitar/.test(texto) && !/suma|juntar/.test(texto) ? 'resta' : /juntar|quitar|suma.*resta/.test(texto) ? 'mixta' : 'suma';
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
  const esProducto = op.operacion === 'multiplicacion' || op.operacion === 'division';
  const conDibujos = !esProducto && op.conDibujos && op.rangoMax <= 10 && op.formatoOperacion === 'horizontal';
  const maxItems = conDibujos ? Math.max(2, Math.min(10, op.cantidad)) : Math.max(4, Math.min(32, op.cantidad));
  const rango = Math.max(5, Math.min(99, op.rangoMax));
  const permitirLlevar = op.dificultad === 'alta';
  const objetos = barajar(DIBUJOS_OBJETOS, azar);

  const items: ItemOperacion[] = [];
  const usadas = new Set<string>();

  for (let intento = 0; intento < maxItems * 25 && items.length < maxItems; intento++) {
    if (esProducto) {
      // Tablas: con "hasta 10" salen las del 2 al 5; con más rango, las del 2 al 9 y factores hasta 10. La división es siempre exacta.
      const maxA = rango <= 10 ? 5 : 9;
      const maxB = rango <= 10 ? 5 : 10;
      const f1 = entero(azar, 2, maxA);
      const f2 = entero(azar, 1, maxB);
      const claveP = `${op.operacion}${f1}x${f2}`;
      if (usadas.has(claveP)) continue;
      usadas.add(claveP);
      items.push(
        op.operacion === 'multiplicacion'
          ? { a: f1, b: f2, signo: '×', resultado: f1 * f2 }
          : { a: f1 * f2, b: f1, signo: '÷', resultado: f2 },
      );
      continue;
    }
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

  const nombreOp =
    op.operacion === 'suma' ? 'Sumas' : op.operacion === 'resta' ? 'Restas' : op.operacion === 'multiplicacion' ? 'Multiplicaciones' : op.operacion === 'division' ? 'Divisiones' : 'Sumas y restas';
  return {
    tipo: 'sumas-restas',
    titulo: esProducto ? (op.operacion === 'multiplicacion' ? `Multiplicaciones: tablas del 2 al ${rango <= 10 ? 5 : 9}` : `Divisiones exactas: tablas del 2 al ${rango <= 10 ? 5 : 9}`) : `${nombreOp} hasta ${rango}`,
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

  // Regla de Manuel: lo que se nombra se ve. Solo se usa el dibujo de línea negra que corresponde a la palabra; si no
  // existe, no se le pone el de otra (ni el ícono suelto de la cartilla, que en verbos como «turn on» es un círculo), y
  // dos palabras nunca comparten el mismo dibujo.
  const rutasUsadas = new Set<string>();
  const candidatas: ItemVocabularioIngles[] = [];
  contexto.palabras.forEach((p, idx) => {
    const dibujoNegro = buscarDibujoParaPalabra(p.en, p.es);
    if (dibujoNegro && rutasUsadas.has(dibujoNegro.ruta)) return;
    if (dibujoNegro) rutasUsadas.add(dibujoNegro.ruta);
    else sinDibujosFaltantes.push(p.en);
    candidatas.push({
      id: `v-${idx}-${normalizar(p.en).replace(/\s+/g, '-')}`,
      en: p.en,
      es: p.es,
      suena: p.suena,
      dibujoRuta: dibujoNegro?.ruta,
      esDibujoNegro: Boolean(dibujoNegro),
    });
  });

  // Para unir hace falta algo que mostrar a la izquierda: el dibujo o, si no, la palabra en español.
  const conDibujoNegro = candidatas.filter((c) => c.esDibujoNegro);
  const conTraduccion = candidatas.filter((c) => !c.esDibujoNegro && c.es.trim());
  const soloTexto = candidatas.filter((c) => !c.esDibujoNegro && !c.es.trim());
  let modo = op.modoIngles;
  let ordenadas = [...barajar(conDibujoNegro, azar), ...barajar(conTraduccion, azar)];
  if (ordenadas.length < 2) {
    ordenadas = [...ordenadas, ...barajar(soloTexto, azar)];
    modo = 'trazar';
  }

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
  const sinDibujo = modo !== op.modoIngles || items.every((it) => !it.dibujoRuta);

  return {
    tipo: 'vocabulario-ingles',
    titulo: `Vocabulary · ${contexto.tituloTema}`,
    consigna: sinDibujo && modo === 'trazar' ? 'Lee cada palabra en inglés, repásala sobre las líneas punteadas y escríbela otra vez.' : consignaPorModo[modo],
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: op.renglonLibre,
    modo,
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
        if (dibujo && pares.some((x) => x.izqDibujoRuta === dibujo.ruta)) continue;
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
  // Pocos huecos y claros: los dos primeros números siempre se ven (así se descubre el paso) y,
  // salvo en dificultad alta, nunca hay dos casillas vacías seguidas.
  const proporcion = dificultad === 'basica' ? 0.3 : dificultad === 'media' ? 0.4 : 0.5;
  const maxHuecos = Math.max(1, Math.min(n - 3, Math.round(n * proporcion)));
  const candidatos: number[] = [];
  for (let i = 2; i < n; i++) candidatos.push(i);
  const ocultos = new Set<number>();
  for (const i of barajar(candidatos, azar)) {
    if (ocultos.size >= maxHuecos) break;
    if (dificultad !== 'alta' && (ocultos.has(i - 1) || ocultos.has(i + 1))) continue;
    ocultos.add(i);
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
      // Cada tren empieza donde sigue el anterior (1, 7, 13...), sin saltos al azar.
      const inicio = 1 + ((s * longitud) % inicioMax);
      valores = Array.from({ length: longitud }, (_, i) => String(inicio + i));
      etiqueta = 'Va de 1 en 1';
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
    consigna: modo === 'tren'
      ? 'Lee los números de cada tren de izquierda a derecha, descubre cómo van cambiando y escribe el número que falta en cada vagón vacío.'
      : 'Lee los números de izquierda a derecha, descubre cómo van cambiando y escribe el número que falta en cada casilla vacía.',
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
        dibujoRuta: dibujo?.ruta,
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

const COLORES_CLAVE: Record<string, string> = {
  Rojo: '#ef4444',
  Azul: '#3b82f6',
  Amarillo: '#facc15',
  Verde: '#22c55e',
  Naranja: '#f97316',
  Celeste: '#38bdf8',
  Morado: '#a855f7',
  Rosado: '#ec4899',
  Café: '#92400e',
};

const FORMAS_CLAVE: { forma: FormaClave; etiqueta: string }[] = [
  { forma: 'circulo', etiqueta: 'Círculo' },
  { forma: 'cuadrado', etiqueta: 'Cuadrado' },
  { forma: 'triangulo', etiqueta: 'Triángulo' },
  { forma: 'rombo', etiqueta: 'Rombo' },
  { forma: 'hexagono', etiqueta: 'Hexágono' },
];

/** Mosaico con diseño: cada dígito es el color (posición en `colores`); al pintarlo aparece la figura. */
interface DisenoMosaico {
  nombre: string;
  colores: string[];
  filas: string[];
}

const DISENOS_MOSAICO: DisenoMosaico[] = [
  { nombre: 'una casa', colores: ['Celeste', 'Rojo', 'Amarillo', 'Verde'], filas: ['001100', '011110', '111111', '022220', '023320', '023320'] },
  { nombre: 'un corazón', colores: ['Azul', 'Rojo', 'Amarillo'], filas: ['011011', '121111', '111111', '011110', '001100', '000000'] },
  { nombre: 'una flor', colores: ['Celeste', 'Rojo', 'Amarillo', 'Verde'], filas: ['00011000', '01011010', '00122100', '00122100', '01011010', '00033000', '03033000', '00033000'] },
  { nombre: 'un árbol', colores: ['Celeste', 'Verde', 'Café', 'Rojo'], filas: ['00011000', '00111100', '01131110', '01111310', '11111111', '00022000', '00022000', '11122111'] },
  { nombre: 'un barco', colores: ['Celeste', 'Rojo', 'Amarillo', 'Azul'], filas: ['00020000', '00022000', '00022200', '00022220', '00010000', '01111110', '33111133', '33333333'] },
  { nombre: 'una casa grande', colores: ['Celeste', 'Rojo', 'Amarillo', 'Café', 'Azul'], filas: ['0000110000', '0001111000', '0011111100', '0111111110', '1111111111', '0222222220', '0242222420', '0222332220', '0222332220', '0222332220'] },
  { nombre: 'una mariposa', colores: ['Celeste', 'Morado', 'Rosado', 'Café', 'Amarillo'], filas: ['0003003000', '0000330000', '0111331110', '1141331411', '1111331111', '0111331110', '0022332200', '0222332220', '0222332220', '0022332200'] },
  { nombre: 'un pez', colores: ['Celeste', 'Rojo', 'Amarillo', 'Azul'], filas: ['0000000000', '0000111100', '0001111110', '1011111310', '1111111110', '1011111110', '0001111110', '0000111100'] },
  { nombre: 'un cohete', colores: ['Celeste', 'Rojo', 'Amarillo', 'Azul'], filas: ['00011000', '00111100', '00333300', '00323300', '00333300', '01333310', '11333311', '00022000', '00222200', '00022000'] },
  { nombre: 'un helado', colores: ['Celeste', 'Rosado', 'Café', 'Amarillo'], filas: ['00111100', '01111110', '11113111', '11111111', '01111110', '02222220', '00222200', '00222200', '00022000', '00022000'] },
  { nombre: 'un sol', colores: ['Celeste', 'Amarillo', 'Rojo'], filas: ['0000220000', '0200110020', '0011111100', '0111111110', '2111111112', '2111111112', '0111111110', '0011111100', '0200110020', '0000220000'] },
];

function generarColorearClave(contexto: ContextoTema, op: OpcionesFicha): FichaColorearClave {
  const azar = crearAzar(op.semilla + 199);
  const modo = op.modoClave;
  const columnasPedidas = Math.max(3, Math.min(12, op.cantidad || (op.dificultad === 'basica' ? 6 : op.dificultad === 'media' ? 8 : 10)));
  const grado = contexto.grado;

  // Elige el diseño de tamaño más cercano al pedido; con «Otra igual» rota entre los del mismo tamaño.
  const distancia = (d: DisenoMosaico) => Math.abs(d.filas[0].length - columnasPedidas);
  const mejor = Math.min(...DISENOS_MOSAICO.map(distancia));
  const candidatos = DISENOS_MOSAICO.filter((d) => distancia(d) === mejor && (op.dificultad !== 'basica' || d.colores.length <= 4));
  const lista = candidatos.length > 0 ? candidatos : DISENOS_MOSAICO.filter((d) => distancia(d) === mejor);
  const diseno = lista[Math.abs(op.semilla - 1) % lista.length];
  const n = diseno.colores.length;
  const filasMosaico = diseno.filas.length;
  const columnasMosaico = diseno.filas[0].length;

  // Qué lleva cada color de la clave según el modo de la ficha.
  let rotulos: { etiqueta: string; forma?: FormaClave }[] = [];
  if (modo === 'figuras') {
    rotulos = FORMAS_CLAVE.slice(0, n).map((f) => ({ etiqueta: f.etiqueta, forma: f.forma }));
  } else if (modo === 'silabas') {
    const letrasTema = extraerLetrasDelTema(contexto).filter((l) => !['a', 'e', 'i', 'o', 'u'].includes(l));
    const cons = letrasTema[0] ?? ['m', 'p', 's', 'l', 't'][op.semilla % 5];
    rotulos = ['a', 'e', 'i', 'o', 'u'].slice(0, n).map((v) => ({ etiqueta: `${cons}${v}` }));
  } else if (modo === 'numeros') {
    const base = grado === 0 ? [1, 2, 3, 4, 5] : grado === 1 ? [10, 20, 30, 40, 50] : [2, 4, 6, 8, 10];
    const mult = grado >= 3 ? [3, 6, 9, 12, 15] : base;
    rotulos = mult.slice(0, n).map((num) => ({ etiqueta: String(num) }));
  } else {
    // Palabras sueltas y cortas del tema; si faltan, se completan en el mismo idioma de la materia.
    const esIng = contexto.materia === 'Inglés';
    const palabrasTema = contexto.palabras
      .map((p) => (esIng ? p.en : p.es || p.en).trim())
      .filter((w) => w.length >= 2 && w.length <= 8 && !/\s/.test(w) && !/[…\.]/.test(w));
    const respaldo = barajar(DIBUJOS_OBJETOS, azar)
      .map((o) => (esIng ? (o.clavesEn[0] ?? '') : o.es))
      .filter((w) => w.length >= 3 && w.length <= 6 && !/\s|-/.test(w));
    rotulos = [...new Set([...palabrasTema, ...respaldo])].slice(0, n).map((pal) => ({ etiqueta: pal }));
  }
  const clave: EntradaClaveColor[] = diseno.colores.map((nombre, i) => ({
    etiqueta: rotulos[i]?.etiqueta ?? nombre,
    colorNombre: nombre,
    colorHex: COLORES_CLAVE[nombre],
    forma: rotulos[i]?.forma,
  }));

  const celdas: number[] = [];
  for (const fila of diseno.filas) for (const ch of fila) celdas.push(Number(ch));

  return {
    tipo: 'colorear-clave',
    titulo: 'Colorea el mosaico según la clave',
    consigna: 'Mira la clave de arriba y pinta cada casilla del mosaico con el color que le toca. Al terminar descubrirás una figura sorpresa. ¿Qué es?',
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
    figura: diseno.nombre,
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


// ---------------------------------------------------------------- Pasatiempos

const PALABRAS_RESPALDO: Record<MateriaFicha, string[]> = {
  Matemáticas: ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'suma', 'resta', 'mitad', 'doble', 'cero', 'decena'],
  Español: [],
  Inglés: [],
  Artística: ['rojo', 'azul', 'verde', 'amarillo', 'color', 'pincel', 'dibujo', 'forma', 'linea', 'punto', 'pintar', 'cuadro', 'figura', 'circulo', 'cuadrado', 'arte'],
};

function sinTildes(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-̂̄-ͯ]/g, '').normalize('NFC');
}

/** Palabras sueltas (3 a 9 letras) del tema para los pasatiempos; si faltan, se completan en el idioma de la materia. */
function palabrasParaPasatiempo(contexto: ContextoTema, azar: () => number, cuantas: number, maxLetras = 9): { texto: string; dibujoRuta?: string }[] {
  const esIng = contexto.materia === 'Inglés';
  const salida: { texto: string; dibujoRuta?: string }[] = [];
  const vistas = new Set<string>();
  const agregar = (raw: string, ruta?: string) => {
    const t = raw.trim().toLowerCase();
    if (t.length < 3 || t.length > maxLetras || /[^a-záéíóúüñ]/.test(t) || vistas.has(t)) return;
    vistas.add(t);
    salida.push({ texto: t, dibujoRuta: ruta });
  };
  for (const p of barajar(contexto.palabras, azar)) {
    const w = esIng ? p.en : p.es || p.en;
    const d = buscarDibujoParaPalabra(p.en, p.es);
    agregar(w, d?.ruta);
  }
  for (const w of barajar(PALABRAS_RESPALDO[contexto.materia], azar)) agregar(w);
  if (salida.length < cuantas) {
    for (const o of barajar(DIBUJOS_OBJETOS, azar)) {
      agregar(esIng ? (o.clavesEn[0] ?? '') : o.es, o.ruta);
      if (salida.length >= cuantas + 4) break;
    }
  }
  return salida;
}

function generarSopaLetras(contexto: ContextoTema, op: OpcionesFicha): FichaSopaLetras {
  const azar = crearAzar(op.semilla + 211);
  const cuantas = Math.max(3, Math.min(14, op.cantidad || 8));
  const grado = contexto.grado;
  const elegidas = palabrasParaPasatiempo(contexto, azar, cuantas, grado === 0 ? 5 : grado <= 1 ? 6 : 9).slice(0, cuantas);
  const limpias = elegidas.map((p) => sinTildes(p.texto).toUpperCase());
  const largo = Math.max(...limpias.map((w) => w.length), 4);
  const total = limpias.reduce((s, w) => s + w.length, 0);
  const tam = Math.max(8, Math.min(14, Math.max(largo, Math.ceil(Math.sqrt(total * 2.6)))));
  const dirs: [number, number][] =
    op.dificultad === 'basica' ? [[0, 1], [1, 0]] : op.dificultad === 'media' ? [[0, 1], [1, 0], [1, 1]] : [[0, 1], [1, 0], [1, 1], [0, -1], [-1, 0], [1, -1]];

  const grilla: string[][] = Array.from({ length: tam }, () => Array(tam).fill(''));
  const colocadas: PalabraSopa[] = [];
  const orden = elegidas.map((p, i) => ({ p, w: limpias[i] })).sort((a, b) => b.w.length - a.w.length);
  for (const { p, w } of orden) {
    let puesta = false;
    for (let intento = 0; intento < 300 && !puesta; intento++) {
      const [dr, dc] = dirs[Math.floor(azar() * dirs.length)];
      const r = Math.floor(azar() * tam);
      const c = Math.floor(azar() * tam);
      const rf = r + dr * (w.length - 1);
      const cf = c + dc * (w.length - 1);
      if (rf < 0 || rf >= tam || cf < 0 || cf >= tam) continue;
      let ok = true;
      for (let k = 0; k < w.length; k++) {
        const ch = grilla[r + dr * k][c + dc * k];
        if (ch && ch !== w[k]) { ok = false; break; }
      }
      if (!ok) continue;
      for (let k = 0; k < w.length; k++) grilla[r + dr * k][c + dc * k] = w[k];
      colocadas.push({ texto: p.texto, r, c, dr, dc });
      puesta = true;
    }
  }
  const relleno = 'AAAEEEIIOOUBCDFGLMNPRSTV';
  for (let r = 0; r < tam; r++) for (let c = 0; c < tam; c++) if (!grilla[r][c]) grilla[r][c] = relleno[Math.floor(azar() * relleno.length)];

  return {
    tipo: 'sopa-letras',
    titulo: `Sopa de letras · ${contexto.tituloTema}`,
    consigna:
      op.dificultad === 'basica'
        ? 'Busca en la cuadrícula las palabras de la lista. Están escondidas de izquierda a derecha o de arriba hacia abajo. Enciérralas con tu lápiz.'
        : op.dificultad === 'media'
          ? 'Busca en la cuadrícula las palabras de la lista. Pueden estar en horizontal, en vertical o en diagonal. Enciérralas con tu lápiz.'
          : 'Busca en la cuadrícula las palabras de la lista. Pueden estar en cualquier dirección, incluso al revés. Enciérralas con tu lápiz.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    tam,
    grilla,
    palabras: colocadas.sort((a, b) => a.texto.localeCompare(b.texto)),
  };
}

function generarLaberinto(contexto: ContextoTema, op: OpcionesFicha): FichaLaberinto {
  const azar = crearAzar(op.semilla + 223);
  // El tamaño sube con el grado (Transición 5 casillas de ancho … 5.° 15) y el nivel lo ajusta; en los grados bajos se abren atajos para que haya varios caminos.
  const gradoL = Math.max(0, Math.min(5, contexto.grado));
  const columnas = Math.max(4, [5, 6, 8, 10, 12, 15][gradoL] + (op.dificultad === 'basica' ? -1 : op.dificultad === 'alta' ? 2 : 0));
  const filas = Math.max(5, Math.min(24, Math.floor(columnas * Math.max(0.6, op.aspectoCuerpo || 1.2) * 0.97)));
  const n = columnas * filas;
  const muros = Array(n).fill(15);
  const visitada = Array(n).fill(false);
  const abrir = (a: number, b: number, bitA: number, bitB: number) => { muros[a] &= ~bitA; muros[b] &= ~bitB; };
  // Recorrido en profundidad con pila: genera un laberinto con un solo camino entre dos casillas cualesquiera.
  const pila = [0];
  visitada[0] = true;
  while (pila.length) {
    const a = pila[pila.length - 1];
    const r = Math.floor(a / columnas);
    const c = a % columnas;
    const vecinos: [number, number, number][] = [];
    if (r > 0 && !visitada[a - columnas]) vecinos.push([a - columnas, 1, 4]);
    if (c < columnas - 1 && !visitada[a + 1]) vecinos.push([a + 1, 2, 8]);
    if (r < filas - 1 && !visitada[a + columnas]) vecinos.push([a + columnas, 4, 1]);
    if (c > 0 && !visitada[a - 1]) vecinos.push([a - 1, 8, 2]);
    if (!vecinos.length) { pila.pop(); continue; }
    const [b, bitA, bitB] = vecinos[Math.floor(azar() * vecinos.length)];
    abrir(a, b, bitA, bitB);
    visitada[b] = true;
    pila.push(b);
  }
  if (gradoL <= 2) {
    const atajos = Math.round(n * (gradoL === 0 ? 0.16 : gradoL === 1 ? 0.1 : 0.05));
    for (let k = 0; k < atajos; k++) {
      const a = Math.floor(azar() * n);
      if (a % columnas < columnas - 1) abrir(a, a + 1, 2, 8);
      else if (Math.floor(a / columnas) < filas - 1) abrir(a, a + columnas, 4, 1);
    }
  }
  // Camino de la entrada (arriba a la izquierda) a la salida (abajo a la derecha).
  const meta = n - 1;
  const previo = Array(n).fill(-1);
  const cola = [0];
  previo[0] = 0;
  while (cola.length && previo[meta] < 0) {
    const a = cola.shift()!;
    const r = Math.floor(a / columnas);
    const c = a % columnas;
    const sig: [number, number][] = [[a - columnas, 1], [a + 1, 2], [a + columnas, 4], [a - 1, 8]];
    for (const [b, bit] of sig) {
      if (muros[a] & bit) continue;
      if (b < 0 || b >= n || previo[b] >= 0) continue;
      if ((bit === 2 && c === columnas - 1) || (bit === 8 && c === 0) || (bit === 1 && r === 0) || (bit === 4 && r === filas - 1)) continue;
      previo[b] = a;
      cola.push(b);
    }
  }
  const camino: number[] = [];
  for (let a = meta; ; a = previo[a]) { camino.unshift(a); if (a === 0) break; }
  const meta1 = { ruta: palabrasParaPasatiempo(contexto, azar, 8, 9).find((p) => p.dibujoRuta)?.dibujoRuta ?? DIBUJOS_OBJETOS.find((o) => o.id === 'cuaderno')?.ruta };

  return {
    tipo: 'laberinto',
    titulo: `Laberinto · ${contexto.tituloTema}`,
    consigna: gradoL <= 1 ? 'Ayuda a llegar a la meta: pasa con tu lápiz por los caminos abiertos sin cruzar las paredes.' : 'Encuentra el camino de la entrada a la meta sin cruzar las paredes. Cuidado: hay callejones sin salida.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    columnas,
    filas,
    muros,
    camino,
    metaRuta: meta1?.ruta,
  };
}

function generarOrdenarLetras(contexto: ContextoTema, op: OpcionesFicha): FichaOrdenarLetras {
  const azar = crearAzar(op.semilla + 239);
  const cuantas = Math.max(2, Math.min(12, op.cantidad || 5));
  const esIng = contexto.materia === 'Inglés';
  // Solo palabras que tengan dibujo, para que el niño sepa cuál palabra armar.
  const candidatas = palabrasParaPasatiempo(contexto, azar, cuantas * 2, 8).filter((p) => p.dibujoRuta);
  const pool = candidatas.length >= cuantas
    ? candidatas
    : [...candidatas, ...barajar(DIBUJOS_OBJETOS, azar)
        .map((o) => ({ texto: (esIng ? (o.clavesEn[0] ?? '') : o.es).toLowerCase(), dibujoRuta: o.ruta }))
        .filter((p) => /^[a-záéíóúüñ]{3,8}$/.test(p.texto) && !candidatas.some((c) => c.texto === p.texto))];
  const items: ItemOrdenarLetras[] = pool.slice(0, cuantas).map((p, i) => {
    const letras = [...p.texto.toUpperCase()];
    let rev = barajar(letras, azar);
    for (let k = 0; k < 6 && rev.join('') === letras.join(''); k++) rev = barajar(letras, azar);
    return { id: `ol-${i}`, dibujoRuta: p.dibujoRuta, palabra: p.texto.toUpperCase(), revueltas: rev };
  });
  return {
    tipo: 'ordenar-letras',
    titulo: esIng ? `Unscramble the words · ${contexto.tituloTema}` : 'Ordena las letras y escribe la palabra',
    consigna: 'Mira el dibujo, ordena las letras revueltas y escribe la palabra en las casillas de abajo, una letra en cada una.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    items,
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
    case 'sopa-letras':
      return generarSopaLetras(contexto, opciones);
    case 'laberinto':
      return generarLaberinto(contexto, opciones);
    case 'ordenar-letras':
      return generarOrdenarLetras(contexto, opciones);
    case 'comparar-numeros':
    case 'descomponer':
    case 'incognita':
    case 'doble-mitad':
    case 'contar-silabas':
    case 'separar-silabas':
    case 'mayusculas':
    case 'traducir':
      return generarEjercicios(tipo, contexto, opciones, crearAzar(opciones.semilla + 307), PERSONAJES_ENCABEZADO[contexto.materia]);
  }
}
