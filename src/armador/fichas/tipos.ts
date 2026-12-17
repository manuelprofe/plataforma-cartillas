// Tipos del armador de fichas imprimibles (tanda 1 y tanda 2a: 14 tipos en las cuatro materias).
// El contenido sale siempre de pensum.json y de los paquetes de cada cartilla.

export type MateriaFicha = 'Matemáticas' | 'Español' | 'Inglés' | 'Artística';

export type TipoFichaId =
  | 'trazar-numeros'
  | 'contar-escribir'
  | 'sumas-restas'
  | 'trazar-letras'
  | 'silaba-inicial'
  | 'vocabulario-ingles'
  | 'dibujar-guia'
  | 'colorear'
  // Tanda 2a
  | 'relacionar'
  | 'secuencia-numerica'
  | 'unir-puntos'
  | 'completar-palabra'
  | 'colorear-clave'
  | 'texto-punteado'
  // Pasatiempos
  | 'sopa-letras'
  | 'laberinto'
  | 'ordenar-letras'
  // Ejercicios de texto (un solo dibujo para todos)
  | 'comparar-numeros'
  | 'descomponer'
  | 'incognita'
  | 'doble-mitad'
  | 'contar-silabas'
  | 'separar-silabas'
  | 'mayusculas'
  | 'traducir';

export type Dificultad = 'basica' | 'media' | 'alta';
export type OperacionMate = 'suma' | 'resta' | 'mixta' | 'multiplicacion' | 'division';
export type FormatoOperacion = 'horizontal' | 'columna';
export type ModoLetras = 'vocales' | 'tema' | 'abecedario';
export type ModoIngles = 'trazar-unir' | 'trazar' | 'unir';
export type ModoGuia = 'cuadricula' | 'simetria' | 'puntos';
export type ModoColorear = 'lamina' | 'objetos';

// Opciones de formato de impresión (tanda 2a)
export type HojasPorPagina = 1 | 2;
export type Papel = 'carta' | 'oficio' | 'a4';
export type Orientacion = 'vertical' | 'horizontal';
export interface FormatoHoja {
  papel: Papel;
  orientacion: Orientacion;
  hojasPorPagina: HojasPorPagina;
}
export type ModoNombreNino = 'blanco' | 'unico' | 'lista' | 'grupo';

export interface EncabezadoInstitucional {
  institucion: string;
  gradoGrupo: string;
  periodo: string;
  /** Data URL opcional del logo subido desde el equipo del docente (solo localStorage). */
  logoDataUrl?: string;
}

// Modos de los 6 tipos nuevos (tanda 2a)
export type ModoRelacionar =
  | 'imagen-palabra'
  | 'numero-cantidad'
  | 'operacion-resultado'
  | 'palabra-definicion';

export type ModoSecuencia = 'fila' | 'tren' | 'camino' | 'anterior-siguiente';
export type SiluetaPuntosId = 'casa' | 'arbol' | 'pez' | 'barco' | 'cohete' | 'mariposa';
export type ModoClave = 'figuras' | 'silabas' | 'numeros' | 'palabras';
export type EstiloPunteado = 'puntos' | 'fantasma';

export interface DefinicionTipoFicha {
  id: TipoFichaId;
  materia: MateriaFicha;
  /** Materias donde aparece el tipo; si se omite, aparece solo en `materia`. */
  materias?: MateriaFicha[];
  nombre: string;
  descripcion: string;
}

export interface DibujoObjeto {
  id: string;
  ruta: string;
  es: string;
  silaba: string;
  letra: string;
  clavesEn: string[];
}

export interface DibujoVocal {
  id: string;
  vocal: string;
  es: string;
  ruta: string;
  clavesEn: string[];
}

export interface LaminaColorear {
  id: string;
  titulo: string;
  ruta: string;
}

export interface PalabraFuente {
  en: string;
  es: string;
  suena?: string;
  /** Ruta relativa dentro del paquete de la cartilla, si existe. */
  imagenCartilla?: string;
}

/** Datos vivos del tema seleccionado, cargados desde pensum.json y los paquetes de la cartilla. */
export interface ContextoTema {
  cartillaId: string;
  materia: MateriaFicha;
  grado: number;
  gradoNombre: string;
  tituloTema: string;
  unidadId: string;
  temasPensum: string[];
  palabras: PalabraFuente[];
  /** Ids de los temas con materiales (clave de public/biblioteca/videos.json: «cartilla/id»). */
  idsTema?: string[];
}

export interface OpcionesFicha {
  rangoMin: number;
  rangoMax: number;
  cantidad: number;
  dificultad: Dificultad;
  operacion: OperacionMate;
  formatoOperacion: FormatoOperacion;
  conDibujos: boolean;
  renglonLibre: boolean;
  modoLetras: ModoLetras;
  modoIngles: ModoIngles;
  modoGuia: ModoGuia;
  modoColorear: ModoColorear;
  laminaId: string;
  // Tanda 2a
  hojasPorPagina: HojasPorPagina;
  papel: Papel;
  orientacion: Orientacion;
  /** true cuando el docente fijó la cantidad con los botones; si no, se ajusta sola para llenar la hoja. */
  cantidadManual: boolean;
  /** Alto del cuerpo de la ficha dividido por su ancho (según papel y orientación); lo usan los mosaicos. */
  aspectoCuerpo: number;
  modoRelacionar: ModoRelacionar;
  modoSecuencia: ModoSecuencia;
  siluetaPuntosId: SiluetaPuntosId;
  modoClave: ModoClave;
  textoPunteado: string;
  estiloPunteado: EstiloPunteado;
  usarNombreEnPunteado: boolean;
  // Comunes
  ahorrarTinta: boolean;
  conRespuestas: boolean;
  semilla: number;
}

// ---------------------------------------------------------------- Modelos generados

export interface FichaBase {
  tipo: TipoFichaId;
  titulo: string;
  consigna: string;
  materia: MateriaFicha;
  gradoNombre: string;
  tituloTema: string;
  personajeRuta: string;
  ahorrarTinta: boolean;
  conRespuestas: boolean;
  renglonLibre: boolean;
}

export interface FilaTrazoNumero {
  valor: string;
  cantidadVisual: number;
  dibujoRuta?: string;
  dibujoAlt?: string;
}

export interface FichaTrazarNumeros extends FichaBase {
  tipo: 'trazar-numeros';
  filas: FilaTrazoNumero[];
  repeticiones: number;
  conDibujos: boolean;
}

export interface ItemContar {
  cantidad: number;
  dibujoRuta?: string;
  dibujoNombre: string;
}

export interface FichaContarEscribir extends FichaBase {
  tipo: 'contar-escribir';
  items: ItemContar[];
  conDibujos: boolean;
}

export interface ItemOperacion {
  a: number;
  b: number;
  signo: '+' | '-' | '×' | '÷';
  resultado: number;
  dibujoRuta?: string;
  dibujoNombre?: string;
}

export interface FichaSumasRestas extends FichaBase {
  tipo: 'sumas-restas';
  formato: FormatoOperacion;
  conDibujos: boolean;
  items: ItemOperacion[];
}

export interface FilaTrazoLetra {
  mayuscula: string;
  minuscula: string;
  dibujoRuta?: string;
  palabraApoyo?: string;
}

export interface FichaTrazarLetras extends FichaBase {
  tipo: 'trazar-letras';
  filas: FilaTrazoLetra[];
  conDibujos: boolean;
  soloMinuscula: boolean;
}

export interface ParSilaba {
  id: string;
  dibujoRuta: string;
  palabra: string;
  silaba: string;
  restoPalabra: string;
}

export interface FichaSilabaInicial extends FichaBase {
  tipo: 'silaba-inicial';
  pares: ParSilaba[];
  silabasOrdenadas: { id: string; silaba: string }[];
  conCompletar: boolean;
}

export interface ItemVocabularioIngles {
  id: string;
  en: string;
  es: string;
  suena?: string;
  dibujoRuta?: string;
  /** true si viene de public/fichas/dibujos/; false si es respaldo del paquete de cartilla. */
  esDibujoNegro?: boolean;
}

export interface FichaVocabularioIngles extends FichaBase {
  tipo: 'vocabulario-ingles';
  modo: ModoIngles;
  items: ItemVocabularioIngles[];
  ordenDerecha: string[];
  sinDibujosFaltantes: string[];
}

export interface PuntoGuia {
  n: number;
  x: number;
  y: number;
}

export interface FichaDibujarGuia extends FichaBase {
  tipo: 'dibujar-guia';
  modo: ModoGuia;
  nombreFigura: string;
  /** Tamaño de la cuadrícula (4, 5 o 6) para cuadrícula y simetría. */
  tamCuadricula: number;
  /** Celdas pintadas (fila, col) o segmentos (x1,y1,x2,y2 en coordenadas de cuadrícula). */
  segmentos: [number, number, number, number][];
  /** Puntos numerados (0..100) para el modo punto a punto. */
  puntos: PuntoGuia[];
}

export interface FichaColorear extends FichaBase {
  tipo: 'colorear';
  modo: ModoColorear;
  lamina?: LaminaColorear;
  objetos: DibujoObjeto[];
}

// ---------------------------------------------------------------- Modelos tanda 2a

export interface ParRelacionar {
  id: string;
  izqTexto?: string;
  izqDibujoRuta?: string;
  izqCantidad?: number;
  derTexto: string;
}

export interface FichaRelacionar extends FichaBase {
  tipo: 'relacionar';
  modo: ModoRelacionar;
  pares: ParRelacionar[];
  ordenDerecha: string[];
}

export interface CasillaSecuencia {
  valor: string;
  oculto: boolean;
}

export interface SerieSecuencia {
  etiqueta: string;
  casillas: CasillaSecuencia[];
}

export interface ItemAnteriorSiguiente {
  anterior: string;
  centro: string;
  siguiente: string;
}

export interface FichaSecuenciaNumerica extends FichaBase {
  tipo: 'secuencia-numerica';
  modo: ModoSecuencia;
  series: SerieSecuencia[];
  anteriorSiguiente: ItemAnteriorSiguiente[];
}

export interface FichaUnirPuntos extends FichaBase {
  tipo: 'unir-puntos';
  siluetaId: SiluetaPuntosId;
  nombreFigura: string;
  cerrada: boolean;
  paso: number;
  puntos: PuntoGuia[];
}

export interface ItemCompletarPalabra {
  id: string;
  dibujoRuta?: string;
  palabraCompleta: string;
  antes: string;
  faltante: string;
  despues: string;
  pista?: string;
}

export interface FichaCompletarPalabra extends FichaBase {
  tipo: 'completar-palabra';
  esIngles: boolean;
  items: ItemCompletarPalabra[];
  banco: { texto: string; colorIdx: number }[];
}

export type FormaClave = 'circulo' | 'cuadrado' | 'triangulo' | 'rombo' | 'hexagono';

export interface EntradaClaveColor {
  etiqueta: string;
  colorNombre: string;
  colorHex: string;
  forma?: FormaClave;
}

export interface FichaColorearClave extends FichaBase {
  tipo: 'colorear-clave';
  modo: ModoClave;
  columnas: number;
  filas: number;
  clave: EntradaClaveColor[];
  celdas: number[];
  /** Qué figura aparece al pintar el mosaico (solo se muestra en la hoja de respuestas). */
  figura?: string;
}

export interface FilaTextoPunteado {
  texto: string;
  tamano: 'grande' | 'mediano' | 'pequeno';
  tipo: 'modelo' | 'repaso' | 'libre';
}

export interface FichaTextoPunteado extends FichaBase {
  tipo: 'texto-punteado';
  textoBase: string;
  estilo: EstiloPunteado;
  usarNombreNino: boolean;
  filas: FilaTextoPunteado[];
}

// ---------------------------------------------------------------- Pasatiempos

export interface PalabraSopa {
  /** Palabra tal como se muestra en la lista. */
  texto: string;
  /** Fila y columna de la primera letra y dirección (dr, dc) en la cuadrícula. */
  r: number;
  c: number;
  dr: number;
  dc: number;
}

export interface FichaSopaLetras extends FichaBase {
  tipo: 'sopa-letras';
  tam: number;
  /** Letras de la cuadrícula en mayúscula, fila por fila. */
  grilla: string[][];
  palabras: PalabraSopa[];
}

export interface FichaLaberinto extends FichaBase {
  tipo: 'laberinto';
  columnas: number;
  filas: number;
  /** Muros de cada casilla (N=1, E=2, S=4, O=8), en orden de fila. */
  muros: number[];
  /** Casillas del camino correcto, de la entrada a la salida (se ve en la hoja de respuestas). */
  camino: number[];
  metaRuta?: string;
}

export interface ItemOrdenarLetras {
  id: string;
  dibujoRuta?: string;
  palabra: string;
  revueltas: string[];
}

export interface FichaOrdenarLetras extends FichaBase {
  tipo: 'ordenar-letras';
  items: ItemOrdenarLetras[];
}

/** Un ejercicio de texto: partes de texto y huecos (null) para escribir; `respuestas` va en el mismo orden que los huecos. */
export interface ItemEjercicio {
  partes: (string | null)[];
  respuestas: string[];
  hueco: 'caja' | 'linea';
}

export interface FichaEjercicios extends FichaBase {
  tipo: 'comparar-numeros' | 'descomponer' | 'incognita' | 'doble-mitad' | 'contar-silabas' | 'separar-silabas' | 'mayusculas' | 'traducir';
  ejercicios: ItemEjercicio[];
  columnas: 1 | 2;
  /** Recordatorio breve bajo la consigna (por ejemplo, el significado de < y >). */
  pista?: string;
}

export type FichaGenerada =
  | FichaEjercicios
  | FichaSopaLetras
  | FichaLaberinto
  | FichaOrdenarLetras
  | FichaTrazarNumeros
  | FichaContarEscribir
  | FichaSumasRestas
  | FichaTrazarLetras
  | FichaSilabaInicial
  | FichaVocabularioIngles
  | FichaDibujarGuia
  | FichaColorear
  | FichaRelacionar
  | FichaSecuenciaNumerica
  | FichaUnirPuntos
  | FichaCompletarPalabra
  | FichaColorearClave
  | FichaTextoPunteado;
