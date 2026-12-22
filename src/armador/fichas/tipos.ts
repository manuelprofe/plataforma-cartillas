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
  | 'traducir'
  // Parte 5
  | 'monedas-billetes'
  | 'relojes'
  | 'recta-numerica'
  | 'ordenar-oracion';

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

// Modos de los 4 tipos nuevos (Parte 5)
export type ModoMonedas = 'reconocer' | 'contar' | 'pagar' | 'vueltas';
export type ModoRelojes = 'encerrar' | 'leer' | 'dibujar' | 'transcurrido';
export type ModoRecta = 'completar' | 'saltos' | 'fracciones-decimales';
export type DenominacionCol = 50 | 100 | 200 | 500 | 1000 | 2000 | 5000 | 10000 | 20000 | 50000 | 100000;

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
  /** Qué se hace con la lámina cuando no es solo colorear (laberinto, origami, recortar…). */
  encabezado?: string;
  consigna?: string;
}

export interface PalabraFuente {
  en: string;
  es: string;
  suena?: string;
  // Sin imagen de la cartilla a propósito. Regla de Manuel: lo que se nombra se ve. Las fichas solo usan el dibujo de
  // línea negra que corresponde a la palabra (dibujos.json), nunca el ícono suelto de la cartilla.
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
  /** Ids de los temas con materiales (clave de public/biblioteca/videos.json: «cartilla/id»). */
  idsTema?: string[];
  palabras: PalabraFuente[];
  /** Oraciones reales extraídas de materiales/*.json o cartilla.json (nunca generadas en código). */
  oraciones?: string[];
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
  // Parte 5
  modoMonedas?: ModoMonedas;
  modoRelojes?: ModoRelojes;
  modoRecta?: ModoRecta;
  /** Oraciones escritas por el docente para «Ordenar la oración» (una por línea, solo en localStorage). */
  oracionesPropias?: string;
  // Comunes
  ahorrarTinta: boolean;
  conRespuestas: boolean;
  conAutoevaluacion: boolean;
  semilla: number;
}

// ---------------------------------------------------------------- Modelos generados

export interface FichaBase {
  tipo: TipoFichaId;
  titulo: string;
  consigna: string;
  materia: MateriaFicha;
  grado?: number;
  gradoNombre: string;
  tituloTema: string;
  personajeRuta: string;
  ahorrarTinta: boolean;
  conRespuestas: boolean;
  conAutoevaluacion?: boolean;
  omitirFirma?: boolean;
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

export interface FiguraCuadriculaGuia {
  nombre: string;
  tamCuadricula: number;
  segmentos: [number, number, number, number][];
}

export interface FichaDibujarGuia extends FichaBase {
  tipo: 'dibujar-guia';
  modo: ModoGuia;
  nombreFigura: string;
  /** Tamaño de la cuadrícula (4, 5 o 6) para cuadrícula y simetría. */
  tamCuadricula: number;
  /** Celdas pintadas (fila, col) o segmentos (x1,y1,x2,y2 en coordenadas de cuadrícula). */
  segmentos: [number, number, number, number][];
  /** Segunda figura distinta del banco para llenar hojas verticales cuando sobra más de un tercio. */
  segundaFigura?: FiguraCuadriculaGuia;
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
  /** Código corto opcional (ej. "1", "2") para mostrar en las casillas del mosaico cuando la etiqueta es larga. */
  codigo?: string;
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
  /** Pista breve en español (en fichas de inglés) cuando no hay dibujo disponible. */
  pista?: string;
}

export interface FichaOrdenarLetras extends FichaBase {
  tipo: 'ordenar-letras';
  items: ItemOrdenarLetras[];
  /** En Transición y 1.°, muestra la primera letra como pista en la casilla inicial. */
  pistaPrimeraLetra?: boolean;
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
  /** Banco de palabras opcional en la parte superior (ej. traducir en 1.° y 2.°). */
  banco?: string[];
  /** Recuadro limpio a la derecha de cada ejercicio para dibujar la palabra (ej. traducir con pocos ítems). */
  conRecuadroDibujo?: boolean;
}

export interface PiezaDinero {
  valor: DenominacionCol;
  tipo: 'moneda' | 'billete';
}

export interface ItemMonedasBilletes {
  id: string;
  /** En Transición (reconocer): etiqueta de fila para dictado oral (Fila 1, Fila 2…). */
  filaIcono?: string;
  /** En Transición (reconocer): 3 opciones de monedas para encerrar; índice correcto en 0..2. */
  opcionesReconocer?: { piezas: PiezaDinero[]; valorObjetivo: DenominacionCol }[];
  indiceCorrecto?: number;
  /** En contar / pagar / vueltas: piezas mostradas en la fila. */
  piezas: PiezaDinero[];
  /** Total real en contar, precio del artículo en pagar/vueltas, o valor pedido en reconocer. */
  valorObjetivo: number;
  /** En pagar / vueltas: nombre y dibujo del producto escolar (R2). */
  articuloNombre?: string;
  dibujoRuta?: string;
  /** En pagar: índices exactos dentro de `piezas` que suman el precio (para hoja de respuestas). */
  indicesSolucion?: number[];
  /** En vueltas: monto pagado y vueltas exactas. */
  pagoCon?: number;
  vueltas?: number;
  /** Frase literal para el docente en Transición (dictado oral). */
  guionDocente?: string;
}

export interface FichaMonedasBilletes extends FichaBase {
  tipo: 'monedas-billetes';
  modo: ModoMonedas;
  items: ItemMonedasBilletes[];
}

export interface HoraReloj {
  horas: number;
  minutos: number;
}

export interface ItemReloj {
  id: string;
  /** En Transición (encerrar): etiqueta de fila (Fila 1, Fila 2…) y 3 relojes para encerrar según dictado oral. */
  filaIcono?: string;
  opcionesHoras?: HoraReloj[];
  indiceCorrecto?: number;
  guionDocente?: string;
  /** En leer / dibujar / transcurrido: hora principal. */
  hora: HoraReloj;
  /** En transcurrido: segunda hora y minutos transcurridos. */
  horaFin?: HoraReloj;
  minutosPasados?: number;
  /** true en transcurrido cuando el niño dibuja las manecillas del reloj final; false cuando escribe minutos. */
  pedirDibujarFin?: boolean;
}

export interface FichaRelojes extends FichaBase {
  tipo: 'relojes';
  modo: ModoRelojes;
  /** true en Transición y 1.°: solo las 12 marcas de hora para no saturar visualmente. */
  marcasSimples: boolean;
  items: ItemReloj[];
}

export interface MarcaRecta {
  valor: number;
  etiqueta: string;
  oculto: boolean;
  /** Letra opcional (A, B, C) en modo fracciones/decimales. */
  letra?: string;
}

export interface ItemRectaNumerica {
  id: string;
  marcas: MarcaRecta[];
  /** En modo saltos: inicio (índice de marca), cantidad de saltos, paso real y dirección. */
  salto?: {
    inicioIdx: number;
    finIdx: number;
    pasos: number;
    direccion: 1 | -1;
    /** Texto de la operación (ej. "7 + 5 = ___"); omitido en Transición visual. */
    operacionTexto?: string;
    resultadoEtiqueta: string;
    /** true en Transición: arcos dibujados y todos los números visibles para encerrar la llegada. */
    soloEncerrar?: boolean;
  };
}

export interface FichaRectaNumerica extends FichaBase {
  tipo: 'recta-numerica';
  modo: ModoRecta;
  items: ItemRectaNumerica[];
}

export interface ItemOrdenarOracion {
  id: string;
  /** Oración final correcta con mayúscula inicial y signo de puntuación. */
  oracion: string;
  /** Tarjetas revueltas ya preparadas (nunca en el orden original; "I" siempre en mayúscula en inglés). */
  tarjetas: { texto: string; esPrimera: boolean }[];
  /** Dibujo de apoyo opcional (especialmente en 1.°). */
  dibujoRuta?: string;
}

export interface FichaOrdenarOracion extends FichaBase {
  tipo: 'ordenar-oracion';
  items: ItemOrdenarOracion[];
  /** true en 1.° y 2.°: marca la primera tarjeta con un pequeño distintivo ① (nunca depende de mayúsculas en inglés). */
  mostrarPistaPrimera: boolean;
  /** true en 1.° y 2.°: pauta de 3 líneas; false en 3.°–5.°: renglón base limpio. */
  pautaTresLineas: boolean;
  /** true en 1.°: incluye nota en la hoja de respuestas para que el docente lea en voz alta las oraciones. */
  lecturaOralDocente: boolean;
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
  | FichaTextoPunteado
  | FichaMonedasBilletes
  | FichaRelojes
  | FichaRectaNumerica
  | FichaOrdenarOracion;

// ---------------------------------------------------------------- Guía de trabajo por tema (Parte 3)

export type ExtensionGuia = 'completa' | 'compacta';

export interface OpcionesGuiaTema {
  extension: ExtensionGuia;
  papel: Papel;
  ahorrarTinta: boolean;
  incluirAutoevaluacion: boolean;
  incluirNotaCasa: boolean;
  incluirRespuestas: boolean;
  /** Metas de «Lo que vas a aprender» editables por el docente (1 por elemento). */
  metasEditables: string[];
  /** Texto opcional del reto final editado por el docente (si vacío, usa el generado para el tema). */
  retoEditable?: string;
  /** Texto opcional de la nota para la casa editado por el docente (si vacío, usa la del tema). */
  notaCasaEditable?: string;
  /** Tipos de ejercicio elegidos para cada bloque de práctica (calentamiento + bloques progresivos). */
  tiposBloques: TipoFichaId[];
  semilla: number;
}

export interface EjemploGuia {
  textoExplicacion: string;
  /** Modo visual del ejemplo resuelto en Página 1. */
  modo: 'conteo' | 'operacion' | 'vocabulario' | 'silabas' | 'frases';
  /** Datos según el modo visual elegido. */
  conteo?: { cantidad: number; dibujoRuta?: string; etiqueta: string };
  operacion?: { a: number; b: number; signo: '+' | '-' | '×' | '÷'; resultado: number; dibujoRuta?: string };
  vocabulario?: { en: string; es: string; dibujoRuta?: string }[];
  silabas?: { palabra: string; partes: string[] }[];
  frases?: string[];
}

export interface BloquePracticaGuia {
  numero: number;
  etiquetaNivel: 'Fácil' | 'Medio' | 'Reto';
  tituloSeccion: string;
  /** true cuando el tipo necesita la página entera (sopa, laberinto, mosaico, unir puntos o colorear — R1). */
  paginaCompleta: boolean;
  ficha: FichaGenerada;
  /** Bloque alternativo (por ejemplo completar-palabra) por si un `relacionar` llega sin dibujos disponibles al renderizar. */
  fichaRespaldoSinDibujo?: FichaGenerada;
}

export interface RetoFinalGuia {
  consigna: string;
  modo: 'dibujar' | 'escribir';
  respuestaEsperada: string;
}

export interface NotaCasaGuia {
  resumen: string;
  invitacion: string;
  palabrasRepaso: PalabraFuente[];
}

export interface GuiaTemaGenerada {
  cartillaId: string;
  materia: MateriaFicha;
  grado: number;
  gradoNombre: string;
  tituloTema: string;
  tituloGuia: string;
  personajeRuta: string;
  extension: ExtensionGuia;
  ahorrarTinta: boolean;
  metas: string[];
  ejemplo: EjemploGuia;
  calentamiento: BloquePracticaGuia;
  /** Bloques repartidos en las páginas intermedias (2 págs. en completa, 1 bloque superior en compacta). */
  paginasPractica: BloquePracticaGuia[][];
  reto: RetoFinalGuia;
  preguntasCaritas: string[];
  incluirAutoevaluacion: boolean;
  notaCasa: NotaCasaGuia;
  incluirNotaCasa: boolean;
  incluirRespuestas: boolean;
  /** Número total de páginas del cuadernillo del estudiante (sin contar la hoja final de respuestas). */
  totalPaginasEstudiante: number;
}

// ---------------------------------------------------------------- Evaluaciones del tema con versiones A y B (Parte 4)

export type TipoPreguntaEval =
  | 'opcion-multiple'
  | 'unir'
  | 'completar'
  | 'verdadero-falso'
  | 'respuesta-corta';

export type ExtensionEvaluacion = 'quiz' | 'completa';
export type EscalaPuntajeEval = '5' | '10' | '100' | 'libre';
export type VersionEvalId = 'A' | 'B';
export type ModoSalidaEval = 'ambas' | 'solo-a' | 'solo-b';

export interface PreguntaEvalBase {
  id: string;
  /** Clave estable compartida entre versión A y versión B para la tabla de equivalencias. */
  idBase: string;
  numero: number;
  tipo: TipoPreguntaEval;
  consigna: string;
  /** 0 cuando el puntaje está oculto o en Transición. */
  puntos: number;
  /** Resumen claro de la respuesta correcta para la hoja del docente. */
  respuestaTexto: string;
  /** Etiqueta de fila (Fila 1, Fila 2…) para dictado oral en Transición y 1.°. */
  filaIcono?: string;
  /** Instrucción literal que el docente lee en voz alta (tomada de item-prueba.objetivo o redactada para el grado). */
  guionDocente?: string;
}

export interface OpcionMultipleEval {
  id: string;
  etiqueta: string;
  imagen?: string;
}

export interface PreguntaEvalOpcionMultiple extends PreguntaEvalBase {
  tipo: 'opcion-multiple';
  enunciado?: string;
  /** Enunciado alterno sin revelar la respuesta si alguna imagen externa de opción no carga. */
  enunciadoSinDibujo?: string;
  /** true en filas visuales dictadas por el docente (Transición y 1.°): no imprime el enunciado en la hoja del niño. */
  esVisualOral?: boolean;
  /** true desde 2.° cuando las opciones se muestran como tarjetas de dibujo (sin repetir la palabra respuesta). */
  esOpcionesConDibujo?: boolean;
  opciones: OpcionMultipleEval[];
  /** Índice basado en 0 de la opción correcta dentro de `opciones`. */
  indiceCorrecto: number;
}

export interface ParUnirEval {
  id: string;
  izq: string;
  izqImagen?: string;
  der: string;
}

export interface PreguntaEvalUnir extends PreguntaEvalBase {
  tipo: 'unir';
  pares: ParUnirEval[];
  ordenDerecha: string[];
}

export interface ItemCompletarEval {
  antes: string;
  faltante: string;
  despues: string;
  dibujoRuta?: string;
}

export interface PreguntaEvalCompletar extends PreguntaEvalBase {
  tipo: 'completar';
  items: ItemCompletarEval[];
  banco?: string[];
}

export interface PreguntaEvalVerdaderoFalso extends PreguntaEvalBase {
  tipo: 'verdadero-falso';
  afirmacion: string;
  esVerdadero: boolean;
  dibujoRuta?: string;
  etiquetaSi: string;
  etiquetaNo: string;
}

export interface PreguntaEvalRespuestaCorta extends PreguntaEvalBase {
  tipo: 'respuesta-corta';
  enunciado: string;
  modo: 'escribir' | 'dibujar';
  lineas: number;
  criterioDocente: string;
}

export type PreguntaEvaluacion =
  | PreguntaEvalOpcionMultiple
  | PreguntaEvalUnir
  | PreguntaEvalCompletar
  | PreguntaEvalVerdaderoFalso
  | PreguntaEvalRespuestaCorta;

export interface GuionLecturaItem {
  numero: number;
  fila?: string;
  instruccion: string;
}

export interface ReglaCaritasEval {
  totalPreguntas: number;
  logroMin: number;
  procesoMin: number;
  procesoMax: number;
  apoyoMax: number;
}

export interface OpcionesEvaluacion {
  extension: ExtensionEvaluacion;
  papel: Papel;
  ahorrarTinta: boolean;
  tiposActivos: TipoPreguntaEval[];
  versionesAB: boolean;
  modoSalida: ModoSalidaEval;
  /** Apagada por defecto en 1.° a 5.°; forzada a false en Transición. */
  mostrarPuntaje: boolean;
  escalaPuntaje: EscalaPuntajeEval;
  /** Total numérico opcional cuando `escalaPuntaje === 'libre'` (si vacío, asigna 1 pt c/u). */
  puntajeLibre?: number;
  /** Exclusiva de Transición: muestra arriba 3 caritas ilustradas para que el docente encierre el logro (apagada por defecto). */
  mostrarValoracionCaritas?: boolean;
  /** En 2.°+, solo se incluye el guion de lectura en la hoja del docente si el docente la activa (apagada por defecto). */
  lecturaGuiada?: boolean;
  incluirRespuestas: boolean;
  semilla: number;
}

export interface VersionEvaluacion {
  version: VersionEvalId;
  codigo: string;
  preguntas: PreguntaEvaluacion[];
  totalPaginas: number;
  paginacion: PreguntaEvaluacion[][];
  /** Para versión B: mapa de número en B → número equivalente en A. */
  equivalenciaConA?: Record<number, number>;
}

export interface EvaluacionGenerada {
  cartillaId: string;
  materia: MateriaFicha;
  grado: number;
  gradoNombre: string;
  tituloTema: string;
  tituloEvaluacion: string;
  personajeRuta: string;
  extension: ExtensionEvaluacion;
  ahorrarTinta: boolean;
  mostrarPuntaje: boolean;
  puntajeTotal: number;
  escalaEtiqueta: string;
  /** true en Transición cuando el docente activa la valoración con 3 caritas ilustradas (sin números). */
  mostrarValoracionCaritas: boolean;
  reglaCaritas?: ReglaCaritasEval;
  versionesAB: boolean;
  versionA: VersionEvaluacion;
  versionB?: VersionEvaluacion;
  /** Guion de lectura en voz alta que va en la hoja del docente antes de las respuestas (Transición y 1.°). */
  guionLectura: GuionLecturaItem[];
  casillasObservacion: { columnas: string[]; filas: string[] } | null;
  incluirRespuestas: boolean;
  /** true en Transición: sin puntaje numérico; valoración opcional con caritas. */
  esTransicion: boolean;
  /** true en Transición y 1.°: evaluación oral/visual con íconos de fila, orden compartido A/B y guion del docente. */
  esOralInicial: boolean;
}

