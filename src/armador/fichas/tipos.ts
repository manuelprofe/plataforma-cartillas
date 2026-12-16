// Tipos del armador de fichas imprimibles (tanda 1: 8 tipos en las cuatro materias).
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
  | 'colorear';

export type Dificultad = 'basica' | 'media' | 'alta';
export type OperacionMate = 'suma' | 'resta' | 'mixta';
export type FormatoOperacion = 'horizontal' | 'columna';
export type ModoLetras = 'vocales' | 'tema' | 'abecedario';
export type ModoIngles = 'trazar-unir' | 'trazar' | 'unir';
export type ModoGuia = 'cuadricula' | 'simetria' | 'puntos';
export type ModoColorear = 'lamina' | 'objetos';

export interface DefinicionTipoFicha {
  id: TipoFichaId;
  materia: MateriaFicha;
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
  signo: '+' | '-';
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

export type FichaGenerada =
  | FichaTrazarNumeros
  | FichaContarEscribir
  | FichaSumasRestas
  | FichaTrazarLetras
  | FichaSilabaInicial
  | FichaVocabularioIngles
  | FichaDibujarGuia
  | FichaColorear;
