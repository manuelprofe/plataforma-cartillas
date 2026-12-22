// Generador puro de fichas imprimibles (tanda 1 y tanda 2a: 14 tipos en las cuatro materias).
// Todo es determinista según opciones.semilla, así "Otra igual con números nuevos" cambia los
// ejercicios y "Hoja de respuestas" corresponde siempre exactamente a la misma ficha.
import dibujosJson from './dibujos.json';
import siluetasPuntosJson from './siluetas-puntos.json';
import { generarEjercicios, silabas, topeDelTema } from './ejercicios';
import { DENSIDAD_POR_GRADO, normalizarGrado } from './estiloFicha';
import {
  generarMonedasBilletes,
  generarOrdenarOracion,
  generarRectaNumerica,
  generarRelojes,
  modosMonedasParaGrado,
  modosRectaParaGrado,
  modosRelojesParaGrado,
} from './generadorP5';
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
    descripcion: 'Letra escolar punteada con flechas de dirección y apoyo de conteo',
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
    descripcion: 'Vocales y letras del tema en línea punteada con dirección de escritura',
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
    descripcion: 'Palabras del tema en inglés para trazar en línea punteada y unir con su dibujo',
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
  // Parte 5
  {
    id: 'monedas-billetes',
    materia: 'Matemáticas',
    nombre: 'Monedas y billetes',
    descripcion: 'Dinero colombiano vigente: reconocer, contar, pagar precios o calcular vueltas según el grado',
  },
  {
    id: 'relojes',
    materia: 'Matemáticas',
    nombre: 'Relojes y la hora',
    descripcion: 'Encerrar la hora en Transición; leer, dibujar manecillas o calcular tiempo transcurrido desde 1.°',
  },
  {
    id: 'recta-numerica',
    materia: 'Matemáticas',
    nombre: 'Recta numérica',
    descripcion: 'Saltos visuales en Transición; completar números, sumar o restar con saltos, y decimales o fracciones en 4.° y 5.°',
  },
  {
    id: 'ordenar-oracion',
    materia: 'Español',
    materias: ['Español', 'Inglés'],
    nombre: 'Ordena la oración',
    descripcion: 'Tarjetas de palabras reales del tema (o escritas por el docente) para ordenar y escribir en pauta',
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
export function buscarDibujoParaPalabra(en: string | undefined, es: string | undefined): { ruta: string; esDibujoNegro: true } | null {
  const sinPuntuacion = (t: string) => normalizar(t ?? '').replace(/[^a-z0-9ñ' ]+/g, '').trim();
  const enNorm = sinPuntuacion(en ?? '').replace(/^(?:a|an|the)\s+/, '');
  const esNorm = normalizar(es ?? '').replace(/^(?:el|la|los|las|un|una)\s+/, '');
  if (!enNorm && !esNorm) return null;

  const frases = ((dibujosJson as { frases?: { ruta: string; clavesEn: string[] }[] }).frases ?? []);
  if (enNorm) {
    for (const fr of frases) {
      if (fr.clavesEn.some((k) => sinPuntuacion(k) === enNorm)) return { ruta: fr.ruta, esDibujoNegro: true };
    }
  }
  const catalogo = [...DIBUJOS_OBJETOS, ...DIBUJOS_VOCALES];
  const esExacto = (es ?? '').trim().toLowerCase().replace(/^(?:el|la|los|las|un|una)\s+/, '');
  // Primero la clave en inglés; luego el español con sus tildes («papá» no es la «papa»); y sin tildes solo
  // cuando a la palabra no le puso ninguna quien la escribió («jugó» no es «jugo»).
  const porEn = enNorm ? catalogo.find((o) => o.clavesEn.some((k) => sinPuntuacion(k) === enNorm)) : undefined;
  const porEs = esExacto ? catalogo.find((o) => o.es.toLowerCase() === esExacto) : undefined;
  const sinTildes = esNorm && !/[áéíóú]/.test(esExacto) ? catalogo.find((o) => normalizar(o.es) === esNorm || o.id === esNorm) : undefined;
  const hallado = porEn ?? porEs ?? sinTildes;
  return hallado ? { ruta: hallado.ruta, esDibujoNegro: true } : null;
}

const PALABRAS_EXCLUIDAS_RESPALDO = new Set([
  'halloween',
  'hamster',
  'feliz',
  'triste',
  'enojado',
  'asustado',
  'sorprendido',
  'cansado',
  'enfermo',
  'tranquilo',
  'avergonzado',
  'aburrido',
  'orgulloso',
  // Acciones, parejas y escenas: solo salen cuando el tema las pide, porque no sirven para contar.
  'correr',
  'saltar',
  'hermano',
  'hermana',
  'fruta',
  'mar',
]);

const PALABRAS_COMPLEJAS_INICIAL = new Set([
  'callejon',
  'fraile',
  'frailejon',
  'hermanos',
  'abrigo',
  'aguacate',
  'hipopotamo',
  'rinoceronte',
  'murcielago',
  'dinosaurio',
  'helicoptero',
  'refrigerador',
  'computador',
  'ventilador',
  'paraguas',
  'calendario',
  'sombrilla',
  'biblioteca',
  'marioneta',
  'telescopio',
  'microscopio',
  'submarino',
  'ambulancia',
  'serpiente',
  'escalera',
  'estuche',
]);

/** Filtra sustantivos concretos de una palabra (sin festividades, emociones ni duplicados -2/-3) para bancos de respaldo. */
function esObjetoEscolarBasico(obj: DibujoObjeto): boolean {
  if (/-\d+$/.test(obj.id)) return false;
  const es = obj.es.trim();
  if (!es || /\s/.test(es)) return false;
  if (es[0] !== es[0].toLowerCase()) return false; // Evita nombres propios / fechas especiales
  if (PALABRAS_EXCLUIDAS_RESPALDO.has(normalizar(es))) return false;
  return true;
}

/**
 * Filtro infantil aplicado ÚNICAMENTE a palabras de respaldo del catálogo general.
 * Nunca se usa para descartar palabras que vengan del tema (`contexto.palabras`).
 */
function esPalabraInicialInfantil(obj: DibujoObjeto, grado: number): boolean {
  if (!esObjetoEscolarBasico(obj)) return false;
  if (grado >= 2) return true;
  const norm = normalizar(obj.es);
  if (PALABRAS_COMPLEJAS_INICIAL.has(norm)) return false;
  if (/^h/.test(norm)) return false;
  if (/(?:br|bl|cr|cl|dr|fl|fr|gl|gr|pl|pr|tr)/.test(norm)) return false;
  const maxLargo = grado <= 0 ? 7 : 8;
  if (norm.length > maxLargo) return false;
  if (silabas(obj.es).length > 3) return false;
  return true;
}

function catalogoRespaldoInfantil(grado: number): DibujoObjeto[] {
  const estricto = DIBUJOS_OBJETOS.filter((o) => esPalabraInicialInfantil(o, grado));
  return estricto.length >= 6 ? estricto : DIBUJOS_OBJETOS.filter(esObjetoEscolarBasico);
}

const CONSONANTES_SILABAS = new Set(['m', 'p', 's', 'l', 't', 'n', 'd', 'r', 'b', 'c', 'f', 'g', 'v']);

/** Recorta por palabras completas, para que un texto largo nunca quede cortado a la mitad («take a showe»). */
export function recortarPalabras(texto: string, max = 16): string {
  const t = texto.trim();
  if (t.length <= max) return t;
  const corte = t.slice(0, max + 1).lastIndexOf(' ');
  return t.slice(0, corte > 0 ? corte : max).trim();
}

/** Sugiere opciones iniciales acordes al grado y al texto del tema en pensum.json. */
export function sugerirOpciones(contexto: ContextoTema, tipo: TipoFichaId, semilla = 1): OpcionesFicha {
  const texto = normalizar([contexto.tituloTema, ...contexto.temasPensum].join(' '));
  const grado = contexto.grado;

  // Rango numérico sugerido desde el tema o el grado
  let rangoMax = grado === 0 ? 10 : grado === 1 ? 20 : 99;
  const topeTema = topeDelTema(contexto);
  if (topeTema) rangoMax = grado === 0 ? Math.min(20, topeTema) : topeTema;
  else if (/\bhasta\s+10\b|\b1\s+al\s+10\b/.test(texto)) rangoMax = 10;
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
      : tipo === 'contar-escribir' || tipo === 'trazar-numeros'
        ? Math.min(10, rangoMax)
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
      ? grado === 0 || rangoMax <= 10
        ? '1 2 3 4 5'
        : rangoMax <= 20
          ? '5 10 15 20'
          : rangoMax >= 1000
            ? '1000 2000'
            : rangoMax >= 300 && grado >= 2
              ? '100 200 300'
              : '10 20 30'
      : contexto.palabras[0]?.en && contexto.materia === 'Inglés'
        ? recortarPalabras(contexto.palabras[0].en)
        : contexto.palabras[0]?.es
          ? recortarPalabras(contexto.palabras[0].es)
          : grado === 0
            ? 'a e i o u'
            : 'mi escuela';

  // De 1.° en adelante, «hasta 20» traza los números nuevos (11 al 20): los primeros diez ya se trazaron en transición.
  const trazaNuevos = tipo === 'trazar-numeros' && grado >= 1 && topeTema === 20;

  return {
    rangoMin: trazaNuevos ? 11 : 1,
    rangoMax: tipo === 'trazar-numeros' ? (trazaNuevos ? 20 : Math.min(rangoMax, 10)) : tipo === 'contar-escribir' ? Math.min(rangoMax, 10) : rangoMax,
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
    modoMonedas: modosMonedasParaGrado(grado)[0],
    modoRelojes: modosRelojesParaGrado(grado)[0],
    modoRecta: modosRectaParaGrado(grado)[0],
    oracionesPropias: '',
    ahorrarTinta: true,
    conRespuestas: false,
    conAutoevaluacion: true,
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
  const maxFilas = Math.min(20, Math.max(2, op.cantidad));
  const seleccionados =
    todos.length <= maxFilas
      ? todos
      : op.semilla <= 1
        ? todos.slice(0, maxFilas)
        : barajar(todos, azar).slice(0, maxFilas).sort((a, b) => a - b);

  const objetosAzar = barajar(catalogoRespaldoInfantil(contexto.grado), azar);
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
    consigna: min > 10
      ? `${op.conDibujos ? 'Cuenta los puntos' : 'Di cada número'}, repasa los números punteados y escríbelos en tu cuaderno.`
      : 'Sigue la flecha, repasa cada número punteado y escríbelo en el renglón.',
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
  const huellaTema = [...contexto.tituloTema].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 9973, 7);
  const azar = crearAzar(op.semilla + 23 + huellaTema);
  const max = Math.max(3, Math.min(op.rangoMax, 12));
  const min = Math.max(1, Math.min(op.rangoMin, max - 1));
  const cantidad = Math.max(2, Math.min(16, op.cantidad));
  const delTema = contexto.palabras
    .map((p) => {
      const d = buscarDibujoParaPalabra(p.en, p.es);
      return d ? { ruta: d.ruta, es: p.es || p.en } : null;
    })
    .filter((x): x is { ruta: string; es: string } => Boolean(x));
  const objetosRespaldo = barajar(catalogoRespaldoInfantil(contexto.grado), azar).map((o) => ({ ruta: o.ruta, es: o.es }));
  const objetos = [...barajar(delTema, azar), ...objetosRespaldo];

  // Una casilla por cada número de la serie, en desorden: ninguno se repite hasta que hayan salido todos.
  const serie = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const cantidades: number[] = [];
  while (cantidades.length < cantidad) {
    const vuelta = barajar(serie, azar);
    if (vuelta[0] === cantidades[cantidades.length - 1]) vuelta.push(vuelta.shift()!);
    cantidades.push(...vuelta.slice(0, cantidad - cantidades.length));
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
    consigna: 'Cuenta los dibujos de cada recuadro y escribe el número en la casilla.',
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
  const rango = Math.max(5, Math.min(9999, op.rangoMax));
  const permitirLlevar = op.dificultad === 'alta';
  const objetos = barajar(catalogoRespaldoInfantil(contexto.grado), azar);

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
    if (rango >= 200) {
      // Números de tres o cuatro cifras; «sin llevar» se cumple cifra por cifra.
      const piso = rango >= 1000 ? 1000 : 100;
      a = entero(azar, signo === '+' ? piso : piso * 2, signo === '+' ? rango - piso : rango);
      if (permitirLlevar) b = entero(azar, piso / 10, signo === '+' ? rango - a : a - 1);
      else {
        b = 0;
        for (let peso = 1; peso <= a; peso *= 10) {
          const d = Math.floor(a / peso) % 10;
          b += entero(azar, 0, signo === '+' ? 9 - d : d) * peso;
        }
        if (b < 10 || b === a) continue;
      }
    } else if (signo === '+') {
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
      ? 'Observa los dibujos, resuelve cada operación y escribe el resultado.'
      : 'Resuelve cada operación con calma y escribe el resultado.',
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

  const respaldoInfantil = catalogoRespaldoInfantil(contexto.grado);
  const filas = letras.map((l) => {
    const min = l.toLowerCase();
    const may = l.toUpperCase();
    // 1) Palabra del tema con dibujo que empiece por esta letra (sin filtro infantil)
    const delTema = contexto.palabras.find((p) => {
      const es = (p.es ?? '').trim();
      if (!es || normalizar(es).charAt(0) !== min) return false;
      return Boolean(buscarDibujoParaPalabra(p.en, p.es));
    });
    if (delTema) {
      const rutaTema = buscarDibujoParaPalabra(delTema.en, delTema.es)?.ruta;
      return {
        mayuscula: may,
        minuscula: min,
        dibujoRuta: op.conDibujos ? rutaTema : undefined,
        palabraApoyo: op.conDibujos ? delTema.es.trim().toLowerCase() : undefined,
      };
    }
    // 2) Respaldo infantil limpio
    const dibujoVocal = DIBUJOS_VOCALES.find((v) => v.vocal === min);
    const dibujosInf = respaldoInfantil.filter((o) => o.letra === min);
    const dibujosBase = dibujosInf.length > 0 ? dibujosInf : DIBUJOS_OBJETOS.filter((o) => esObjetoEscolarBasico(o) && o.letra === min);
    const dibujoObj = dibujosBase.length > 0 ? dibujosBase[Math.floor(azar() * dibujosBase.length)] : undefined;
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
    consigna: 'Sigue la flecha, repasa las letras punteadas y practica en el renglón.',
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

  type CandSilaba = { id: string; ruta: string; es: string; silaba: string; letra: string; tieneDibujo: boolean };
  // 1) Palabras reales del tema primero (nunca filtradas por esPalabraInicialInfantil), priorizando las que tienen dibujo.
  const delTemaConDibujo: CandSilaba[] = [];
  const delTemaSinDibujo: CandSilaba[] = [];
  for (let i = 0; i < contexto.palabras.length; i++) {
    const p = contexto.palabras[i];
    const es = (p.es ?? '').trim().toLowerCase();
    if (!es || /\s/.test(es) || es.length < 3 || /[^a-záéíóúüñ]/.test(es)) continue;
    const sils = silabas(es);
    if (sils.length < 2) continue;
    const ruta = buscarDibujoParaPalabra(p.en, p.es)?.ruta ?? '';
    const item: CandSilaba = {
      id: `tema-sil-${i}-${normalizar(es)}`,
      ruta,
      es,
      silaba: sils[0],
      letra: normalizar(es).charAt(0),
      tieneDibujo: Boolean(ruta),
    };
    if (item.tieneDibujo) delTemaConDibujo.push(item);
    else delTemaSinDibujo.push(item);
  }

  // 2) Respaldo del catálogo general filtrado por grado (esPalabraInicialInfantil)
  const infantil = catalogoRespaldoInfantil(contexto.grado).map<CandSilaba>((o) => ({
    id: o.id,
    ruta: o.ruta,
    es: o.es,
    silaba: o.silaba,
    letra: o.letra,
    tieneDibujo: true,
  }));
  const basico = DIBUJOS_OBJETOS.filter(esObjetoEscolarBasico).map<CandSilaba>((o) => ({
    id: o.id,
    ruta: o.ruta,
    es: o.es,
    silaba: o.silaba,
    letra: o.letra,
    tieneDibujo: true,
  }));

  const priorizados: CandSilaba[] = [
    ...barajar(delTemaConDibujo, azar),
    ...barajar(infantil.filter((o) => letrasTema.has(o.letra)), azar),
    ...barajar(infantil.filter((o) => !letrasTema.has(o.letra)), azar),
    ...barajar(delTemaSinDibujo, azar),
    ...barajar(basico, azar),
  ];

  const elegidos: CandSilaba[] = [];
  const silabasUsadas = new Set<string>();
  const palabrasUsadas = new Set<string>();
  for (const obj of priorizados) {
    const silNorm = normalizar(obj.silaba);
    const palNorm = normalizar(obj.es);
    if (silabasUsadas.has(silNorm) || palabrasUsadas.has(palNorm)) continue;
    silabasUsadas.add(silNorm);
    palabrasUsadas.add(palNorm);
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
      ? 'Une cada dibujo con su sílaba inicial y completa la palabra.'
      : 'Di el nombre de cada dibujo y únelo con su sílaba inicial.',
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
  // Si el tema trae al menos tres palabras con dibujo, la hoja usa solo esas: nada de recuadros con texto en español.
  let ordenadas = conDibujoNegro.length >= 3
    ? barajar(conDibujoNegro, azar)
    : [...barajar(conDibujoNegro, azar), ...barajar(conTraduccion, azar)];
  if (ordenadas.length < 2) {
    ordenadas = [...ordenadas, ...barajar(soloTexto, azar)];
    modo = 'trazar';
  }

  const items = ordenadas.slice(0, cantidad);
  const sinDibujo = modo !== op.modoIngles || items.every((it) => !it.dibujoRuta);

  const hayTexto = items.some((it) => !it.dibujoRuta);
  let ordenDerecha = barajar(items.map((it) => it.id), azar);
  if (ordenDerecha.length > 1 && ordenDerecha.every((id, i) => id === items[i].id)) {
    ordenDerecha = [...ordenDerecha.slice(1), ordenDerecha[0]];
  }

  const consignaPorModo = {
    'trazar-unir': 'Repasa cada palabra en inglés y únela con una línea a su dibujo.',
    trazar: 'Observa cada dibujo, repasa la palabra en inglés y escríbela debajo.',
    unir: 'Mira cada dibujo y traza una línea hasta su palabra en inglés.',
  } as const;

  return {
    tipo: 'vocabulario-ingles',
    titulo: `Vocabulario · ${contexto.tituloTema}`,
    consigna: sinDibujo && modo === 'trazar'
      ? 'Lee cada palabra en inglés, repásala sobre las líneas punteadas y escríbela otra vez.'
      : hayTexto && modo === 'trazar-unir'
        ? 'Repasa cada palabra en inglés y únela con una línea a su dibujo o a su significado.'
        : hayTexto && modo === 'unir'
          ? 'Traza una línea desde cada dibujo o significado hasta su palabra en inglés.'
          : consignaPorModo[modo],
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
      consigna: 'Observa la mitad izquierda y dibuja la otra mitad igual en la cuadrícula.',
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
      consigna: 'Une los puntos en orden desde el 1 y colorea la figura.',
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
  const segunda =
    FIGURAS_CUADRICULA.length >= 2
      ? FIGURAS_CUADRICULA[(idx + 1) % FIGURAS_CUADRICULA.length]
      : undefined;
  return {
    tipo: 'dibujar-guia',
    titulo: 'Copia en la cuadrícula',
    consigna: 'Cuenta los cuadritos del modelo y copia el dibujo en tu cuadrícula.',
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
    segundaFigura: segunda
      ? { nombre: segunda.nombre, tamCuadricula: segunda.tam, segmentos: segunda.segmentos }
      : undefined,
    puntos: [],
  };
}

function generarColorear(contexto: ContextoTema, op: OpcionesFicha): FichaColorear {
  const azar = crearAzar(op.semilla + 101);
  if (op.modoColorear === 'objetos') {
    const cuantos = op.dificultad === 'basica' ? 1 : op.dificultad === 'media' ? 2 : 4;
    const palabrasTemaNorm = new Set(contexto.palabras.map((p) => normalizar(p.es || p.en)).filter(Boolean));
    const delTema = DIBUJOS_OBJETOS.filter((o) => palabrasTemaNorm.has(normalizar(o.es)));
    const respaldo = catalogoRespaldoInfantil(contexto.grado).filter((o) => !palabrasTemaNorm.has(normalizar(o.es)));
    const objetos = [...barajar(delTema, azar), ...barajar(respaldo, azar)].slice(0, cuantos);
    return {
      tipo: 'colorear',
      titulo: `Colorea con calma · ${contexto.tituloTema}`,
      consigna: 'Colorea cada dibujo con tus colores favoritos sin salirte de la línea.',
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
    titulo: `${lamina.encabezado ?? 'Colorea el dibujo'} · ${lamina.titulo}`,
    consigna: lamina.consigna ?? 'Colorea este dibujo con los colores que más te gusten.',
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
      const rutaDe = (p: ContextoTema['palabras'][number]) => buscarDibujoParaPalabra(p.en, p.es)?.ruta;
      const conDibujo = contexto.palabras.filter((p) => Boolean(rutaDe(p)));
      const sinDibujo = contexto.palabras.filter((p) => !rutaDe(p) && Boolean(p.es?.trim()));
      const resto = contexto.palabras.filter((p) => !rutaDe(p) && !p.es?.trim());
      const dibujosDistintos = new Set(conDibujo.map(rutaDe)).size;
      const candidatas = dibujosDistintos >= 3
        ? barajar(conDibujo, azar)
        : [...barajar(conDibujo, azar), ...barajar(sinDibujo, azar), ...barajar(resto, azar)];
      for (let i = 0; i < candidatas.length && pares.length < cantidad; i++) {
        const p = candidatas[i];
        const ruta = rutaDe(p);
        if (ruta && pares.some((x) => x.izqDibujoRuta === ruta)) continue;
        pares.push({
          id: `rel-${pares.length}`,
          izqDibujoRuta: ruta,
          izqTexto: p.es?.trim() || (ruta ? undefined : p.en),
          derTexto: p.en,
        });
      }
    } else {
      const textoTema = normalizar([contexto.tituloTema, ...contexto.temasPensum].join(' '));
      const esTemaVocales = /vocal/.test(textoTema);
      const respaldoInf = catalogoRespaldoInfantil(contexto.grado);
      const palabrasTemaNorm = new Set(contexto.palabras.map((p) => normalizar(p.es || p.en)).filter(Boolean));
      const letrasTema = new Set(extraerLetrasDelTema(contexto));

      const candidatos: { id: string; ruta?: string; es: string }[] = [];
      // Primero palabras reales del tema con dibujo (sin filtro infantil)
      const delTema = contexto.palabras
        .map((p, idx) => {
          const es = (p.es || p.en || '').trim().toLowerCase();
          const ruta = buscarDibujoParaPalabra(p.en, p.es)?.ruta;
          return es && ruta ? { id: `tema-${idx}`, ruta, es } : null;
        })
        .filter((x): x is { id: string; ruta: string; es: string } => Boolean(x));

      if (esTemaVocales) {
        candidatos.push(
          ...barajar(delTema, azar),
          ...barajar(DIBUJOS_VOCALES.map((v) => ({ id: `voc-${v.id}`, ruta: v.ruta, es: v.es })), azar),
          ...barajar(
            respaldoInf
              .filter((o) => ['a', 'e', 'i', 'o', 'u'].includes(o.letra))
              .map((o) => ({ id: o.id, ruta: o.ruta, es: o.es })),
            azar,
          ),
        );
      } else {
        candidatos.push(
          ...barajar(delTema, azar),
          ...barajar(DIBUJOS_OBJETOS.filter((o) => palabrasTemaNorm.has(normalizar(o.es))), azar),
          ...barajar(respaldoInf.filter((o) => !palabrasTemaNorm.has(normalizar(o.es)) && letrasTema.has(o.letra)), azar),
          ...barajar(respaldoInf.filter((o) => !palabrasTemaNorm.has(normalizar(o.es)) && !letrasTema.has(o.letra)), azar),
        );
      }
      const vistos = new Set<string>();
      for (const obj of candidatos) {
        if (pares.length >= cantidad) break;
        const clave = normalizar(obj.es);
        if (vistos.has(clave)) continue;
        vistos.add(clave);
        pares.push({
          id: `rel-${obj.id}`,
          izqDibujoRuta: obj.ruta,
          izqTexto: obj.es,
          derTexto: obj.es,
        });
      }
    }
  } else if (modo === 'numero-cantidad') {
    const tope = op.dificultad === 'basica' ? 6 : op.dificultad === 'media' ? 10 : 12;
    const minN = op.dificultad === 'alta' ? 3 : 1;
    // Si el docente pide más parejas que ese tope, se usan todos los números del rango del tema.
    const maxN = Math.max(tope, Math.min(12, op.rangoMax, minN + cantidad - 1));
    const todos: number[] = [];
    for (let n = minN; n <= maxN; n++) todos.push(n);
    const elegidos = barajar(todos, azar).slice(0, Math.min(cantidad, todos.length));
    const objetos = barajar(catalogoRespaldoInfantil(contexto.grado), azar);
    elegidos.forEach((n, idx) => {
      pares.push({
        id: `rel-n-${n}`,
        izqCantidad: n,
        izqDibujoRuta: op.conDibujos && n <= 10 ? objetos[idx % objetos.length].ruta : undefined,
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
    // palabra-definicion: prioriza primero las palabras del tema que tengan definición corta.
    const palabrasTemaNorm = new Set(contexto.palabras.map((p) => normalizar(p.es || p.en)).filter(Boolean));
    const conDefTodos = DIBUJOS_OBJETOS.filter((o) => Boolean(DEFINICIONES_CORTAS[o.id]));
    const conDef = [
      ...barajar(conDefTodos.filter((o) => palabrasTemaNorm.has(normalizar(o.es))), azar),
      ...barajar(conDefTodos.filter((o) => !palabrasTemaNorm.has(normalizar(o.es))), azar),
    ];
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
  // Transición: hasta 20, o hasta 10 si el tema es «del 1 al 10».
  const topeTema = topeDelTema(contexto);
  const topeInicial = Math.min(20, topeTema ?? (/\bhasta\s+10\b|\b1\s+al\s+10\b/.test(normalizar([contexto.tituloTema, ...contexto.temasPensum].join(' '))) ? 10 : 20));
  // De 1.° en adelante las series no se salen del número que nombra el tema.
  const topeSerie = topeTema ?? (grado <= 2 ? 100 : 1000);

  if (modo === 'anterior-siguiente') {
    const cuantos = Math.max(2, Math.min(24, op.cantidad || (op.dificultad === 'basica' ? 6 : op.dificultad === 'media' ? 8 : 10)));
    const max = grado === 0 ? topeInicial - 1 : Math.max(9, topeSerie - (topeSerie % 10 === 9 ? 1 : 2));
    const minGrado = grado === 0 ? 2 : grado === 1 ? 10 : grado === 2 ? (max > 99 ? 100 : 20) : max > 999 ? 1000 : 100;
    const min = Math.max(2, Math.min(minGrado, max - cuantos));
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

  const largoPedido = modo === 'camino' ? Math.max(6, Math.min(28, op.cantidad || 12)) : modo === 'tren' ? 6 : 7;
  const longitud = grado === 0 ? Math.min(largoPedido, topeInicial) : Math.min(largoPedido, topeSerie);
  const numSeries = modo === 'camino' ? 1 : Math.max(1, Math.min(12, op.cantidad || (modo === 'tren' ? 3 : 4)));
  const series: SerieSecuencia[] = [];

  for (let s = 0; s < numSeries; s++) {
    let valores: string[] = [];
    let etiqueta = '';

    if (grado === 0) {
      // Transición: de 1 en 1
      const inicioMax = Math.max(1, topeInicial - longitud + 1);
      // Cada tren empieza donde sigue el anterior (1, 7, 13...), sin saltos al azar.
      const inicio = 1 + ((s * longitud) % inicioMax);
      valores = Array.from({ length: longitud }, (_, i) => String(inicio + i));
      etiqueta = 'Va de 1 en 1';
    } else if (grado === 1) {
      // 1.°: hasta 100 o hasta el número del tema (de 1 en 1, o de 2 en 2 / 10 en 10 en dificultad alta)
      const pasoAlto = s === 1 ? 2 : 10;
      const paso = op.dificultad === 'alta' && s % 2 === 1 && pasoAlto * longitud <= topeSerie ? pasoAlto : 1;
      const maxInicio = Math.max(1, topeSerie - paso * (longitud - 1));
      const inicio = paso === 10 ? 10 : entero(azar, 1, maxInicio);
      valores = Array.from({ length: longitud }, (_, i) => String(inicio + i * paso));
      etiqueta = paso === 1 ? `Familia del ${Math.floor(inicio / 10) * 10 || 1}` : `De ${paso} en ${paso}`;
    } else if (grado === 2) {
      // 2.°: de 2 en 2, de 5 en 5, de 10 en 10
      const pasos = [2, 5, 10];
      const posible = pasos[(s + op.semilla) % pasos.length];
      const paso = posible * longitud <= topeSerie ? posible : 1;
      const maxInicio = Math.max(paso, topeSerie - paso * (longitud - 1));
      const inicio = paso === 10 && topeSerie <= 100 ? 10 : Math.max(paso, Math.floor(entero(azar, paso, maxInicio) / paso) * paso);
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
      ? 'Lee cada tren de izquierda a derecha y escribe el número que falta en los vagones.'
      : 'Lee cada secuencia de izquierda a derecha y escribe el número que falta.',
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
    // Quita uno a uno el punto que menos cambia la silueta (el del triángulo más pequeño con sus vecinos).
    const salida = [...base];
    while (salida.length > cantidad) {
      let quitar = 1;
      let menor = Infinity;
      for (let i = cerrada ? 0 : 1; i < salida.length - (cerrada ? 0 : 1); i++) {
        const a = salida[(i - 1 + salida.length) % salida.length];
        const b = salida[i];
        const c = salida[(i + 1) % salida.length];
        const area = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]));
        if (area < menor) {
          menor = area;
          quitar = i;
        }
      }
      salida.splice(quitar, 1);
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
    consigna: silueta.cerrada
      ? `Une los puntos en orden ${descripcionRango}, vuelve al primero para cerrar la figura y coloréala.`
      : `Une los puntos en orden ${descripcionRango} y colorea tu figura.`,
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

function partirPalabraEspanolTexto(
  palabra: string,
  dificultad: OpcionesFicha['dificultad'],
  silabaCatalogo?: string,
): { antes: string; faltante: string; despues: string } {
  const sils = silabas(palabra);
  if (dificultad === 'basica' || palabra.length <= 3) {
    const sil = silabaCatalogo && palabra.toLowerCase().startsWith(silabaCatalogo.toLowerCase())
      ? palabra.slice(0, silabaCatalogo.length)
      : sils[0] ?? palabra.slice(0, 2);
    return { antes: '', faltante: sil, despues: palabra.slice(sil.length) };
  }
  if (dificultad === 'media') {
    const ult = sils.length >= 2 ? sils[sils.length - 1] : palabra.slice(Math.max(2, palabra.length - 2));
    const corte = Math.max(1, palabra.length - ult.length);
    return { antes: palabra.slice(0, corte), faltante: palabra.slice(corte), despues: '' };
  }
  // Alta: falta una sílaba intermedia o letra interior
  if (sils.length >= 3) {
    const antes = sils[0];
    const faltante = sils[1];
    return { antes, faltante, despues: palabra.slice(antes.length + faltante.length) };
  }
  const inicio = Math.max(1, Math.floor(palabra.length / 2) - 1);
  const largo = palabra.length >= 6 ? 2 : 1;
  return {
    antes: palabra.slice(0, inicio),
    faltante: palabra.slice(inicio, inicio + largo),
    despues: palabra.slice(inicio + largo),
  };
}

function candidatosParticionEspanol(
  palabra: string,
  dificultad: OpcionesFicha['dificultad'],
  silabaCatalogo?: string,
): { antes: string; faltante: string; despues: string }[] {
  const sils = silabas(palabra);
  const lista: { antes: string; faltante: string; despues: string }[] = [];
  const vistas = new Set<string>();
  const agregar = (p: { antes: string; faltante: string; despues: string }) => {
    if (!p.faltante) return;
    const k = `${p.antes}|${p.faltante}|${p.despues}`;
    if (vistas.has(k)) return;
    vistas.add(k);
    lista.push(p);
  };

  // 1) Siempre probamos primero la partición estándar para no alterar fichas sin colisión.
  agregar(partirPalabraEspanolTexto(palabra, dificultad, silabaCatalogo));

  // 2) Alternativas limpias por sílaba (final, intermedia, inicial) o tramo interno de 2 letras.
  if (sils.length >= 2) {
    const ult = sils[sils.length - 1];
    const corteUlt = Math.max(1, palabra.length - ult.length);
    agregar({ antes: palabra.slice(0, corteUlt), faltante: palabra.slice(corteUlt), despues: '' });
  }
  if (sils.length >= 3) {
    const antes = sils[0];
    const faltante = sils[1];
    agregar({ antes, faltante, despues: palabra.slice(antes.length + faltante.length) });
  }
  if (sils.length >= 2) {
    agregar({ antes: '', faltante: sils[0], despues: palabra.slice(sils[0].length) });
  }
  if (palabra.length >= 4) {
    const mid = Math.max(1, Math.floor(palabra.length / 2) - 1);
    const len = palabra.length >= 5 ? 2 : 1;
    agregar({
      antes: palabra.slice(0, mid),
      faltante: palabra.slice(mid, mid + len),
      despues: palabra.slice(mid + len),
    });
  }
  return lista;
}

function candidatosParticionIngles(
  palabra: string,
  dificultad: OpcionesFicha['dificultad'],
): { antes: string; faltante: string; despues: string }[] {
  const lista: { antes: string; faltante: string; despues: string }[] = [];
  const vistas = new Set<string>();
  const agregar = (p: { antes: string; faltante: string; despues: string }) => {
    if (!p.faltante) return;
    const k = `${p.antes}|${p.faltante}|${p.despues}`;
    if (vistas.has(k)) return;
    vistas.add(k);
    lista.push(p);
  };
  agregar(partirPalabraIngles(palabra, dificultad));
  if (palabra.length >= 4) {
    agregar({ antes: palabra.slice(0, palabra.length - 2), faltante: palabra.slice(palabra.length - 2), despues: '' });
    agregar({ antes: '', faltante: palabra.slice(0, 2), despues: palabra.slice(2) });
  }
  for (let i = 1; i < palabra.length - 1; i++) {
    agregar({ antes: palabra.slice(0, i), faltante: palabra[i], despues: palabra.slice(i + 1) });
  }
  return lista;
}

function esParticionSinAmbiguedad(
  palabra: string,
  partes: { antes: string; faltante: string; despues: string },
  itemsActuales: ItemCompletarPalabra[],
  palabrasConocidas: Set<string>,
): boolean {
  const mascara = `${normalizar(partes.antes)}|${normalizar(partes.despues)}`;
  const palNorm = normalizar(palabra);
  const faltNorm = normalizar(partes.faltante);

  for (const prev of itemsActuales) {
    const mascPrev = `${normalizar(prev.antes)}|${normalizar(prev.despues)}`;
    // Nunca dos huecos iguales en la misma ficha (ej. ___bajo para abajo y debajo).
    if (mascPrev === mascara) return false;

    const prevFaltNorm = normalizar(prev.faltante);
    if (prevFaltNorm !== faltNorm) {
      // Ninguna pieza de otro ítem puede formar otra palabra válida al encajar en este hueco.
      const cruce1 = normalizar(`${partes.antes}${prev.faltante}${partes.despues}`);
      if (cruce1 !== palNorm && palabrasConocidas.has(cruce1)) return false;

      // Y esta pieza tampoco puede formar otra palabra válida en un hueco ya elegido.
      const prevPalNorm = normalizar(prev.palabraCompleta);
      const cruce2 = normalizar(`${prev.antes}${partes.faltante}${prev.despues}`);
      if (cruce2 !== prevPalNorm && palabrasConocidas.has(cruce2)) return false;
    }
  }
  return true;
}

function generarCompletarPalabra(contexto: ContextoTema, op: OpcionesFicha): FichaCompletarPalabra {
  const azar = crearAzar(op.semilla + 173);
  const esIngles = contexto.materia === 'Inglés';
  const cantidad = Math.max(2, Math.min(12, op.cantidad || (op.dificultad === 'basica' ? 4 : 6)));
  const items: ItemCompletarPalabra[] = [];
  const palabrasConocidas = new Set<string>(
    contexto.palabras
      .flatMap((p) => [p.es, p.en])
      .map((w) => normalizar(w || ''))
      .filter((w) => w.length >= 3),
  );

  if (esIngles) {
    // 1) Palabras del tema (sin filtro infantil): primero las que tienen dibujo, luego el resto del tema.
    const validasTema = contexto.palabras
      .filter((p) => /^[a-z]+$/i.test(p.en.trim()) && p.en.trim().length >= 3)
      .map((p) => {
        const ruta = buscarDibujoParaPalabra(p.en, p.es)?.ruta;
        return { en: p.en.trim(), es: (p.es ?? '').trim(), ruta };
      });
    const temaConDibujo = barajar(validasTema.filter((x) => Boolean(x.ruta)), azar);
    const temaSinDibujo = barajar(validasTema.filter((x) => !x.ruta), azar);
    const soloTema = [...temaConDibujo, ...temaSinDibujo];

    // 2) Respaldo infantil solo si el tema aporta menos de 4 palabras válidas.
    const respaldo = soloTema.length >= 4
      ? []
      : barajar(catalogoRespaldoInfantil(contexto.grado), azar)
          .map((o) => ({ en: (o.clavesEn[0] ?? '').trim(), es: o.es, ruta: o.ruta }))
          .filter((o) => /^[a-z]+$/i.test(o.en) && o.en.length >= 3);

    const pool = [...soloTema, ...respaldo];
    for (const p of pool) palabrasConocidas.add(normalizar(p.en));
    const vistos = new Set<string>();
    for (const [i, p] of pool.entries()) {
      // Las palabras que no son del tema solo entran para que la hoja llegue a cuatro.
      if (items.length >= cantidad || (i >= soloTema.length && items.length >= 4)) break;
      const clave = p.en.toLowerCase();
      if (vistos.has(clave)) continue;
      const cands = candidatosParticionIngles(p.en, op.dificultad);
      const elegida = cands.find((c) => esParticionSinAmbiguedad(p.en, c, items, palabrasConocidas));
      if (!elegida) continue;
      vistos.add(clave);
      items.push({
        id: `cp-en-${items.length}`,
        dibujoRuta: p.ruta,
        palabraCompleta: p.en,
        ...elegida,
        pista: p.es || undefined,
      });
    }
  } else {
    const letrasTema = new Set(extraerLetrasDelTema(contexto));
    type CandEs = { id: string; es: string; ruta?: string; silaba?: string; letra: string };
    // 1) Palabras reales del tema (nunca filtradas por esPalabraInicialInfantil), primero las que tienen dibujo.
    const temaConDib: CandEs[] = [];
    const temaSinDib: CandEs[] = [];
    for (let i = 0; i < contexto.palabras.length; i++) {
      const p = contexto.palabras[i];
      const es = (p.es || p.en || '').trim().toLowerCase();
      if (!es || /\s/.test(es) || es.length < 4 || /[^a-záéíóúüñ]/.test(es)) continue;
      const ruta = buscarDibujoParaPalabra(p.en, p.es)?.ruta;
      const cand: CandEs = { id: `tema-${i}`, es, ruta, letra: normalizar(es).charAt(0) };
      if (ruta) temaConDib.push(cand);
      else temaSinDib.push(cand);
    }

    // 2) Respaldo del catálogo filtrado por grado (esPalabraInicialInfantil) — todas traen dibujo.
    const infantil = catalogoRespaldoInfantil(contexto.grado)
      .filter((o) => o.es.length >= 4)
      .map<CandEs>((o) => ({ id: o.id, es: o.es, ruta: o.ruta, silaba: o.silaba, letra: o.letra }));
    const basicos = DIBUJOS_OBJETOS
      .filter((o) => esObjetoEscolarBasico(o) && o.es.length >= 4)
      .map<CandEs>((o) => ({ id: o.id, es: o.es, ruta: o.ruta, silaba: o.silaba, letra: o.letra }));

    const pool: CandEs[] = [
      ...barajar(temaConDib, azar),
      ...barajar(infantil.filter((o) => letrasTema.has(o.letra)), azar),
      ...barajar(infantil.filter((o) => !letrasTema.has(o.letra)), azar),
      ...barajar(basicos, azar),
    ];
    for (const o of [...pool, ...temaSinDib]) palabrasConocidas.add(normalizar(o.es));
    const vistos = new Set<string>();
    const idsTema = new Set(temaConDib.map((c) => c.id));
    for (const obj of pool) {
      // Las palabras que no son del tema solo entran para que la hoja llegue a cuatro.
      if (items.length >= cantidad) break;
      if (!idsTema.has(obj.id) && items.length >= Math.min(4, cantidad)) continue;
      const clave = normalizar(obj.es);
      if (vistos.has(clave)) continue;
      const cands = candidatosParticionEspanol(obj.es, op.dificultad, obj.silaba);
      const elegida = cands.find((c) => esParticionSinAmbiguedad(obj.es, c, items, palabrasConocidas));
      if (!elegida) continue;
      vistos.add(clave);
      items.push({
        id: `cp-es-${obj.id}`,
        dibujoRuta: obj.ruta,
        palabraCompleta: obj.es,
        ...elegida,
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
      ? items.every((it) => it.dibujoRuta)
        ? 'Mira cada dibujo y completa la palabra con las letras de arriba.'
        : 'Lee cada pista y completa la palabra con las letras de arriba.'
      : 'Mira cada dibujo y completa la palabra con la sílaba de arriba.',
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
  { nombre: 'una casa', colores: ['Celeste', 'Rojo', 'Amarillo', 'Verde'], filas: ['001100', '011110', '111111', '022220', '023320', '333333'] },
  { nombre: 'un corazón', colores: ['Celeste', 'Rojo', 'Amarillo'], filas: ['011011', '121121', '122121', '012210', '001100', '000000'] },
  { nombre: 'una cometa', colores: ['Celeste', 'Rojo', 'Amarillo', 'Verde'], filas: ['0001000', '0011200', '0111220', '1112222', '0223330', '0033300', '0003000'] },
  { nombre: 'una flor', colores: ['Celeste', 'Rojo', 'Amarillo', 'Verde'], filas: ['00011000', '01111110', '00122100', '00122100', '01111110', '00033000', '03333330', '00033000'] },
  { nombre: 'un árbol', colores: ['Celeste', 'Verde', 'Café', 'Rojo'], filas: ['00011000', '00111100', '01311310', '01133110', '11111111', '00022000', '00022000', '22222222'] },
  { nombre: 'un barco', colores: ['Celeste', 'Rojo', 'Amarillo', 'Azul'], filas: ['00020000', '00022000', '00022200', '00022220', '00010000', '01111110', '33111133', '33333333'] },
  { nombre: 'una casa grande', colores: ['Celeste', 'Rojo', 'Amarillo', 'Café', 'Azul'], filas: ['0000110000', '0001111000', '0011111100', '0111111110', '1111111111', '0222222220', '0244224420', '0244334420', '0222332220', '0222332220'] },
  { nombre: 'una mariposa', colores: ['Celeste', 'Morado', 'Rosado', 'Café', 'Amarillo'], filas: ['0003003000', '0000330000', '0111331110', '1144334411', '1144334411', '0111331110', '0022332200', '0222332220', '0222332220', '0022332200'] },
  { nombre: 'un pez', colores: ['Celeste', 'Rojo', 'Amarillo', 'Azul'], filas: ['0000000000', '0000112200', '0001122110', '2011122310', '2211122110', '2011122110', '0001122110', '3333333333'] },
  { nombre: 'un cohete', colores: ['Celeste', 'Rojo', 'Amarillo', 'Azul'], filas: ['00011000', '00111100', '00333300', '00322300', '00333300', '01333310', '11333311', '00222200', '00222200', '00022000'] },
  { nombre: 'un helado', colores: ['Celeste', 'Rosado', 'Café', 'Amarillo'], filas: ['00111100', '01111110', '11333311', '11111111', '01111110', '02222220', '00222200', '00222200', '00022000', '00022000'] },
  { nombre: 'un sol', colores: ['Celeste', 'Amarillo', 'Rojo'], filas: ['0000220000', '0200110020', '0011111100', '0111111110', '2111111112', '2111111112', '0111111110', '0011111100', '0200110020', '0000220000'] },
];

function generarColorearClave(contexto: ContextoTema, op: OpcionesFicha): FichaColorearClave {
  const azar = crearAzar(op.semilla + 199);
  const modo = op.modoClave;
  const nivel = normalizarGrado(contexto.grado, contexto.gradoNombre);
  const dens = DENSIDAD_POR_GRADO[nivel];
  const ladoBase = op.cantidadManual ? op.cantidad : dens.mosaicoLado;
  const ajusteDif = op.dificultad === 'basica' ? -1 : op.dificultad === 'alta' ? 1 : 0;
  const columnasPedidas = Math.max(6, Math.min(10, op.cantidadManual ? ladoBase : ladoBase + ajusteDif));
  const grado = contexto.grado;

  // Elige el diseño más cercano al tamaño pedido respetando el tope de colores del grado.
  const distancia = (d: DisenoMosaico) => Math.abs(d.filas[0].length - columnasPedidas);
  const maxColores = op.dificultad === 'basica' ? Math.min(4, dens.mosaicoClaves) : dens.mosaicoClaves;
  const aptos = DISENOS_MOSAICO.filter((d) => d.colores.length <= maxColores);
  const poolDisenos = aptos.length > 0 ? aptos : DISENOS_MOSAICO;
  const mejor = Math.min(...poolDisenos.map(distancia));
  const lista = poolDisenos.filter((d) => distancia(d) === mejor);
  const diseno = lista[Math.abs(op.semilla - 1) % lista.length];
  const n = diseno.colores.length;
  const filasMosaico = diseno.filas.length;
  const columnasMosaico = diseno.filas[0].length;

  // Qué lleva cada color de la clave según el modo de la ficha.
  const textoTema = normalizar([contexto.tituloTema, ...contexto.temasPensum].join(' '));
  let rotulos: { etiqueta: string; forma?: FormaClave }[] = [];
  if (modo === 'figuras') {
    rotulos = FORMAS_CLAVE.slice(0, n).map((f) => ({ etiqueta: f.etiqueta, forma: f.forma }));
  } else if (modo === 'silabas') {
    if (/vocal/.test(textoTema) || grado === 0) {
      rotulos = ['a', 'e', 'i', 'o', 'u'].slice(0, n).map((v) => ({ etiqueta: v }));
    } else {
      const letrasTema = extraerLetrasDelTema(contexto).filter((l) => CONSONANTES_SILABAS.has(l));
      const cons = letrasTema[0] ?? ['m', 'p', 's', 'l', 't'][op.semilla % 5];
      rotulos = ['a', 'e', 'i', 'o', 'u'].slice(0, n).map((v) => ({ etiqueta: `${cons}${v}` }));
    }
  } else if (modo === 'numeros') {
    const chico = (topeDelTema(contexto) ?? 100) <= 20;
    const base = grado === 0 ? [1, 2, 3, 4, 5] : grado === 1 && !chico ? [10, 20, 30, 40, 50] : [2, 4, 6, 8, 10];
    const mult = grado >= 3 ? [3, 6, 9, 12, 15] : base;
    rotulos = mult.slice(0, n).map((num) => ({ etiqueta: String(num) }));
  } else {
    // Palabras sueltas del tema; si faltan, se completan en el mismo idioma de la materia.
    const esIng = contexto.materia === 'Inglés';
    const palabrasTema = contexto.palabras
      .map((p) => (esIng ? p.en : p.es || p.en).trim())
      .filter((w) => w.length >= 2 && w.length <= 10 && !/\s/.test(w) && !/[….]/.test(w));
    const respaldo = barajar(DIBUJOS_OBJETOS.filter(esObjetoEscolarBasico), azar)
      .map((o) => (esIng ? (o.clavesEn[0] ?? '') : o.es))
      .filter((w) => w.length >= 3 && w.length <= 7 && !/\s|-/.test(w));
    rotulos = [...new Set([...palabrasTema, ...respaldo])].slice(0, n).map((pal) => ({ etiqueta: pal }));
  }

  // Si alguna etiqueta supera 3 caracteres (ej. "notebook"), las casillas muestran un código corto (1, 2, 3...)
  // y la clave muestra "1 · notebook -> color" para que nunca haya texto diminuto dentro del mosaico.
  const usarCodigoCorto = rotulos.some((r) => !r.forma && r.etiqueta.length > 3);
  const clave: EntradaClaveColor[] = diseno.colores.map((nombre, i) => ({
    etiqueta: rotulos[i]?.etiqueta ?? nombre,
    codigo: usarCodigoCorto ? String(i + 1) : undefined,
    colorNombre: nombre,
    colorHex: COLORES_CLAVE[nombre],
    forma: rotulos[i]?.forma,
  }));

  const celdas: number[] = [];
  for (const fila of diseno.filas) for (const ch of fila) celdas.push(Number(ch));

  return {
    tipo: 'colorear-clave',
    titulo: 'Colorea el mosaico según la clave',
    consigna: 'Pinta cada casilla del mosaico según la clave de arriba y descubre la figura.',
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
  const nivel = normalizarGrado(contexto.grado, contexto.gradoNombre);
  const limpio = recortarPalabras(op.textoPunteado || '');
  const respaldo =
    contexto.materia === 'Matemáticas'
      ? '1 2 3 4 5'
      : contexto.palabras[0]?.en && contexto.materia === 'Inglés'
        ? recortarPalabras(contexto.palabras[0].en)
        : contexto.palabras[0]?.es
          ? recortarPalabras(contexto.palabras[0].es)
          : 'mi escuela';
  const textoBase = limpio || respaldo;

  // Cantidad de renglones adaptada al alto real de la hoja y a la mano del grado para llenar ~90 % del cuerpo.
  const esCompacta = op.hojasPorPagina === 2 || op.orientacion === 'horizontal' || (op.aspectoCuerpo > 0 && op.aspectoCuerpo < 0.92);
  const totalFilas = esCompacta
    ? (nivel === 0 ? 4 : 5)
    : op.papel === 'oficio'
      ? (nivel === 0 ? 7 : nivel === 1 ? 8 : 9)
      : (nivel === 0 ? 6 : nivel === 1 ? 7 : 8);

  const nRepaso =
    op.dificultad === 'basica'
      ? Math.max(2, Math.ceil((totalFilas - 1) * 0.6))
      : op.dificultad === 'media'
        ? Math.max(2, Math.floor((totalFilas - 1) * 0.5))
        : Math.max(1, Math.floor((totalFilas - 1) * 0.35));
  const nLibres = Math.max(1, totalFilas - 1 - nRepaso);

  const tamModelo: FilaTextoPunteado['tamano'] = op.dificultad === 'alta' ? 'mediano' : 'grande';
  const tamRepaso: FilaTextoPunteado['tamano'] = op.dificultad === 'basica' ? 'grande' : op.dificultad === 'media' ? 'mediano' : 'pequeno';
  const tamLibre: FilaTextoPunteado['tamano'] = op.dificultad === 'basica' ? 'mediano' : 'pequeno';

  const filas: FilaTextoPunteado[] = [{ texto: textoBase, tamano: tamModelo, tipo: 'modelo' }];
  for (let i = 0; i < nRepaso; i++) {
    filas.push({
      texto: textoBase,
      tamano: i === 0 && op.dificultad === 'basica' ? 'grande' : tamRepaso,
      tipo: 'repaso',
    });
  }
  for (let i = 0; i < nLibres; i++) {
    filas.push({ texto: '', tamano: tamLibre, tipo: 'libre' });
  }

  return {
    tipo: 'texto-punteado',
    titulo: op.estiloPunteado === 'puntos' ? 'Repasa el texto punteado' : 'Repasa el texto en trazo fantasma',
    consigna:
      op.estiloPunteado === 'puntos'
        ? 'Repasa cada trazo punteado con tu lápiz y escríbelo en los renglones libres.'
        : 'Repasa sobre el trazo suave con lápiz y escríbelo en los renglones libres.',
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
  Artística: ['rojo', 'azul', 'verde', 'amarillo', 'color', 'pincel', 'dibujo', 'forma', 'línea', 'punto', 'pintar', 'cuadro', 'figura', 'círculo', 'cuadrado', 'arte'],
};

function sinTildes(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-̂̄-ͯ]/g, '').normalize('NFC');
}

/**
 * Palabras sueltas del tema para pasatiempos.
 * Primero agota todas las palabras válidas del tema (sin filtro infantil y permitiendo palabras reales un poco más largas
 * antes de acudir a palabras ajenas al tema); el respaldo sí pasa por `esPalabraInicialInfantil`.
 */
function palabrasParaPasatiempo(
  contexto: ContextoTema,
  azar: () => number,
  cuantas: number,
  maxLetras = 9,
  maxLetrasTema = maxLetras,
): { texto: string; dibujoRuta?: string; pista?: string; esDelTema: boolean }[] {
  const esIng = contexto.materia === 'Inglés';
  const delTemaCortas: { texto: string; dibujoRuta?: string; pista?: string; esDelTema: boolean }[] = [];
  const delTemaExtendidas: { texto: string; dibujoRuta?: string; pista?: string; esDelTema: boolean }[] = [];
  const vistas = new Set<string>();

  for (const p of barajar(contexto.palabras, azar)) {
    const raw = esIng ? p.en : p.es || p.en;
    const t = raw.trim().toLowerCase();
    if (t.length < 3 || t.length > Math.max(maxLetras, maxLetrasTema) || /[^a-záéíóúüñ]/.test(t) || vistas.has(t)) continue;
    vistas.add(t);
    const d = buscarDibujoParaPalabra(p.en, p.es);
    const entrada = {
      texto: t,
      dibujoRuta: d?.ruta,
      pista: esIng ? (p.es?.trim() || undefined) : undefined,
      esDelTema: true,
    };
    if (t.length <= maxLetras) delTemaCortas.push(entrada);
    else delTemaExtendidas.push(entrada);
  }

  const soloTema = [...delTemaCortas, ...delTemaExtendidas];
  // Si el tema aporta 4 o más palabras válidas (o cubre todas las pedidas), no mezclamos palabras ajenas al tema.
  if (soloTema.length >= Math.min(cuantas, 4)) {
    return soloTema;
  }

  const salida = [...soloTema];
  const agregarRespaldo = (raw: string, ruta?: string, pista?: string) => {
    const t = raw.trim().toLowerCase();
    if (t.length < 3 || t.length > maxLetras || /[^a-záéíóúüñ]/.test(t) || vistas.has(t)) return;
    if (PALABRAS_EXCLUIDAS_RESPALDO.has(normalizar(t))) return;
    vistas.add(t);
    salida.push({ texto: t, dibujoRuta: ruta, pista, esDelTema: false });
  };

  for (const w of barajar(PALABRAS_RESPALDO[contexto.materia], azar)) agregarRespaldo(w);
  if (salida.length < cuantas) {
    for (const o of barajar(catalogoRespaldoInfantil(contexto.grado), azar)) {
      agregarRespaldo(esIng ? (o.clavesEn[0] ?? '') : o.es, o.ruta, esIng ? o.es : undefined);
      if (salida.length >= cuantas + 4) break;
    }
  }
  return salida;
}

function generarSopaLetras(contexto: ContextoTema, op: OpcionesFicha): FichaSopaLetras {
  const azar = crearAzar(op.semilla + 211);
  const nivel = normalizarGrado(contexto.grado, contexto.gradoNombre);
  const dens = DENSIDAD_POR_GRADO[nivel];
  const cuantas = Math.max(
    3,
    Math.min(op.cantidadManual ? 14 : dens.sopaPalabras, op.cantidad || dens.sopaPalabras),
  );
  // En Transición mantenemos <= 6 letras para preservar la grilla 6×6; desde 1.° permitimos palabras reales del tema hasta 9 letras.
  const maxTema = nivel === 0 ? dens.sopaMaxLargo : Math.max(dens.sopaMaxLargo, 9);
  const elegidas = palabrasParaPasatiempo(contexto, azar, cuantas, dens.sopaMaxLargo, maxTema).slice(0, cuantas);
  const limpias = elegidas.map((p) => sinTildes(p.texto).toUpperCase());
  const largo = Math.max(...limpias.map((w) => w.length), 4);
  const total = limpias.reduce((s, w) => s + w.length, 0);
  const ajusteDif = nivel >= 2 && op.dificultad === 'alta' ? 1 : 0;
  const tamBase = dens.sopaTam + ajusteDif;
  const tamMinNecesario = Math.max(largo, Math.ceil(Math.sqrt(total * 2.1)));
  // En Transición el techo es estricto (6 × 6): si una palabra no cabe, queda por fuera en lugar de agrandar la cuadrícula.
  const tam = nivel === 0
    ? 6
    : Math.max(6, Math.min(13, Math.max(tamBase, tamMinNecesario)));
  const permiteDiag = dens.sopaDiagonal || (nivel >= 2 && op.dificultad === 'alta');
  const dirs: [number, number][] =
    !permiteDiag || op.dificultad === 'basica'
      ? [[0, 1], [1, 0]]
      : op.dificultad === 'media'
        ? [[0, 1], [1, 0], [1, 1]]
        : [[0, 1], [1, 0], [1, 1], [0, -1], [-1, 0], [1, -1]];

  const grilla: string[][] = Array.from({ length: tam }, () => Array(tam).fill(''));
  const colocadas: PalabraSopa[] = [];
  const orden = elegidas
    .map((p, i) => ({ p, w: limpias[i] }))
    .filter(({ w }) => w.length <= tam)
    .sort((a, b) => b.w.length - a.w.length);

  const intentarColocar = (r: number, c: number, dr: number, dc: number, w: string): boolean => {
    const rf = r + dr * (w.length - 1);
    const cf = c + dc * (w.length - 1);
    if (rf < 0 || rf >= tam || cf < 0 || cf >= tam) return false;
    for (let k = 0; k < w.length; k++) {
      const ch = grilla[r + dr * k][c + dc * k];
      if (ch && ch !== w[k]) return false;
    }
    for (let k = 0; k < w.length; k++) grilla[r + dr * k][c + dc * k] = w[k];
    return true;
  };

  for (const { p, w } of orden) {
    let puesta = false;
    for (let intento = 0; intento < 300 && !puesta; intento++) {
      const [dr, dc] = dirs[Math.floor(azar() * dirs.length)];
      const r = Math.floor(azar() * tam);
      const c = Math.floor(azar() * tam);
      if (intentarColocar(r, c, dr, dc, w)) {
        colocadas.push({ texto: p.texto, r, c, dr, dc });
        puesta = true;
      }
    }
    // Barrido determinista de respaldo para no descartar palabras que sí caben en la cuadrícula fija (ej. 6 × 6).
    if (!puesta) {
      for (const [dr, dc] of dirs) {
        for (let r = 0; r < tam && !puesta; r++) {
          for (let c = 0; c < tam && !puesta; c++) {
            if (intentarColocar(r, c, dr, dc, w)) {
              colocadas.push({ texto: p.texto, r, c, dr, dc });
              puesta = true;
            }
          }
        }
      }
    }
  }
  const relleno = 'AAAEEEIIOOUBCDFGLMNPRSTV';
  for (let r = 0; r < tam; r++) for (let c = 0; c < tam; c++) if (!grilla[r][c]) grilla[r][c] = relleno[Math.floor(azar() * relleno.length)];

  return {
    tipo: 'sopa-letras',
    titulo: `Sopa de letras · ${contexto.tituloTema}`,
    consigna:
      dirs.length === 2
        ? 'Busca cada palabra de la lista en horizontal o vertical y enciérrala.'
        : 'Busca cada palabra de la lista en la cuadrícula y enciérrala.',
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
  const nivel = normalizarGrado(contexto.grado, contexto.gradoNombre);
  const dens = DENSIDAD_POR_GRADO[nivel];
  const ajusteDif = op.dificultad === 'basica' ? -1 : op.dificultad === 'alta' ? 1 : 0;
  const columnas = Math.max(4, Math.min(15, dens.laberintoCols + ajusteDif));
  const filasProp = Math.round(columnas * Math.max(0.6, Math.min(1.35, op.aspectoCuerpo || 1.15)));
  const filas = Math.max(4, Math.min(Math.max(dens.laberintoFilas + 2, 16), filasProp));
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
  if (nivel <= 2) {
    const atajos = Math.round(n * (nivel === 0 ? 0.16 : nivel === 1 ? 0.1 : 0.05));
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
  const meta1 = { ruta: palabrasParaPasatiempo(contexto, azar, 8, 9, 9).find((p) => p.dibujoRuta)?.dibujoRuta ?? DIBUJOS_OBJETOS.find((o) => o.id === 'estrella')?.ruta };

  return {
    tipo: 'laberinto',
    titulo: `Laberinto · ${contexto.tituloTema}`,
    consigna: 'Traza con lápiz el camino desde la entrada hasta la meta sin cruzar muros.',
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
  const nivel = normalizarGrado(contexto.grado, contexto.gradoNombre);
  const dens = DENSIDAD_POR_GRADO[nivel];
  const maxLetras = dens.ordenarMaxLargo;
  // En Transición mantenemos <= 4 letras; desde 1.° agotamos primero palabras reales del tema hasta 8 letras antes de usar respaldo.
  const maxTema = nivel === 0 ? maxLetras : Math.max(maxLetras, 8);
  const cuantas = Math.max(2, Math.min(10, op.cantidad || (nivel === 0 ? 4 : 5)));
  const esIng = contexto.materia === 'Inglés';

  type CandOrdenar = { texto: string; dibujoRuta?: string; pista?: string };
  const temaCortasConDib: CandOrdenar[] = [];
  const temaLargasConDib: CandOrdenar[] = [];
  const temaSinDib: CandOrdenar[] = [];
  const vistas = new Set<string>();

  for (const p of barajar(contexto.palabras, azar)) {
    const raw = esIng ? p.en : p.es || p.en;
    const t = raw.trim().toLowerCase();
    if (t.length < 3 || t.length > maxTema || /[^a-záéíóúüñ]/.test(t) || vistas.has(t)) continue;
    vistas.add(t);
    const d = buscarDibujoParaPalabra(p.en, p.es);
    const ruta = d?.ruta;
    const entrada: CandOrdenar = { texto: t, dibujoRuta: ruta, pista: esIng ? (p.es?.trim() || undefined) : undefined };
    if (ruta && t.length <= maxLetras) temaCortasConDib.push(entrada);
    else if (ruta) temaLargasConDib.push(entrada);
    else temaSinDib.push(entrada);
  }

  // En Transición y 1.° sin dibujo ni pista no hay cómo saber qué palabra es: esas se cambian por palabras con dibujo.
  const soloTema = [...temaCortasConDib, ...temaLargasConDib, ...temaSinDib.filter((x) => contexto.grado >= 2 || x.pista)];
  const respaldo: CandOrdenar[] = [];
  // Solo completamos con respaldo si el tema tiene menos de 4 palabras válidas (evita meter goose/cloud en My classroom).
  if (soloTema.length < Math.min(cuantas, 4)) {
    for (const o of barajar(catalogoRespaldoInfantil(contexto.grado), azar)) {
      const raw = esIng ? (o.clavesEn[0] ?? '') : o.es;
      const t = raw.trim().toLowerCase();
      if (t.length < 3 || t.length > maxLetras || /[^a-záéíóúüñ]/.test(t) || vistas.has(t)) continue;
      if (PALABRAS_EXCLUIDAS_RESPALDO.has(normalizar(t))) continue;
      vistas.add(t);
      respaldo.push({ texto: t, dibujoRuta: o.ruta, pista: esIng ? o.es : undefined });
      if (soloTema.length + respaldo.length >= Math.min(cuantas, 4)) break;
    }
  }

  const pool = [...soloTema, ...respaldo];
  const items: ItemOrdenarLetras[] = pool.slice(0, cuantas).map((p, i) => {
    const letras = [...p.texto.toUpperCase()];
    let rev = barajar(letras, azar);
    for (let k = 0; k < 6 && rev.join('') === letras.join(''); k++) rev = barajar(letras, azar);
    return { id: `ol-${i}`, dibujoRuta: p.dibujoRuta, palabra: p.texto.toUpperCase(), revueltas: rev, pista: p.pista };
  });
  return {
    tipo: 'ordenar-letras',
    titulo: esIng ? `Ordena las letras · ${contexto.tituloTema}` : 'Ordena las letras y escribe la palabra',
    consigna: items.every((it) => it.dibujoRuta)
      ? 'Mira cada dibujo, ordena las letras revueltas y escribe la palabra.'
      : 'Ordena las letras revueltas y escribe la palabra.',
    materia: contexto.materia,
    gradoNombre: contexto.gradoNombre,
    tituloTema: contexto.tituloTema,
    personajeRuta: PERSONAJES_ENCABEZADO[contexto.materia],
    ahorrarTinta: op.ahorrarTinta,
    conRespuestas: op.conRespuestas,
    renglonLibre: false,
    items,
    pistaPrimeraLetra: dens.ordenarPrimeraPista,
  };
}

/** Genera la ficha completa lista para previsualizar, imprimir o descargar en PDF carta. */
export function generarFicha(contexto: ContextoTema, tipo: TipoFichaId, opciones: OpcionesFicha): FichaGenerada {
  const base = ((): FichaGenerada => {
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
      case 'monedas-billetes':
        return generarMonedasBilletes(contexto, opciones, PERSONAJES_ENCABEZADO[contexto.materia]);
      case 'relojes':
        return generarRelojes(contexto, opciones, PERSONAJES_ENCABEZADO[contexto.materia]);
      case 'recta-numerica':
        return generarRectaNumerica(contexto, opciones, PERSONAJES_ENCABEZADO[contexto.materia]);
      case 'ordenar-oracion':
        return generarOrdenarOracion(contexto, opciones, PERSONAJES_ENCABEZADO[contexto.materia]);
    }
  })();
  return {
    ...base,
    grado: contexto.grado,
    conAutoevaluacion: opciones.conAutoevaluacion,
  };
}
