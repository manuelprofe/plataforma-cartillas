// Motor puro del juego "Saltar a la respuesta" (matemáticas, transición a 2.°).
// No importa React ni toca el DOM: maneja el estado de las preguntas, los aciertos, los intentos
// sin castigo y la curva parabólica del salto de la pelota para animarla con requestAnimationFrame.
import type { OperacionSaltar, PreguntaSaltar } from '../../tipos';

export type FaseSaltar = 'espera' | 'saltando' | 'acierto' | 'rebote' | 'cierre';
export type TipoMensajeSaltar = 'pregunta' | 'pista' | 'bien';

export interface EstadoSaltar {
  preguntas: readonly PreguntaSaltar[];
  indice: number;
  fase: FaseSaltar;
  /** Índice (0, 1 o 2) de la piedra tocada en el salto actual. */
  elegida: number | null;
  /** Índice de la piedra que se hunde suavemente tras una respuesta que no era. */
  hundida: number | null;
  /** Índices de piedras ya probadas en la pregunta actual (solo para dar señal suave). */
  intentadas: number[];
  /** Total de intentos errados en toda la misión (para registrar mejora al repetirla). */
  errores: number;
  /** Texto visible y leído por Goma en este instante. */
  mensaje: string;
  tipoMensaje: TipoMensajeSaltar;
  /** Piedra en la que está apoyada la pelota, o null cuando espera en el prado inicial. */
  plataformaPelota: number | null;
}

export interface PuntoPlano {
  x: number;
  y: number;
}

export interface CuadroSalto {
  x: number;
  y: number;
  escalaX: number;
  escalaY: number;
}

/** Estado inicial a partir de la lista de preguntas que llega del contenido de la misión. */
export function crearEstado(preguntas: readonly PreguntaSaltar[]): EstadoSaltar {
  const primera = preguntas[0];
  return {
    preguntas,
    indice: 0,
    fase: primera ? 'espera' : 'cierre',
    elegida: null,
    hundida: null,
    intentadas: [],
    errores: 0,
    mensaje: primera?.texto ?? '',
    tipoMensaje: 'pregunta',
    plataformaPelota: null,
  };
}

export function preguntaActual(estado: EstadoSaltar): PreguntaSaltar | null {
  return estado.preguntas[estado.indice] ?? null;
}

export function puedeElegir(estado: EstadoSaltar): boolean {
  return estado.fase === 'espera';
}

/** Comienza el salto hacia la piedra `indiceOpcion` (0, 1 o 2). */
export function iniciarSalto(estado: EstadoSaltar, indiceOpcion: number): EstadoSaltar {
  const actual = preguntaActual(estado);
  if (!actual || !puedeElegir(estado)) return estado;
  if (indiceOpcion < 0 || indiceOpcion >= actual.opciones.length) return estado;
  return {
    ...estado,
    fase: 'saltando',
    elegida: indiceOpcion,
    hundida: null,
  };
}

/** Evalúa la llegada de la pelota a la piedra elegida: acierto con celebración o hundimiento suave sin castigo. */
export function resolverAterrizaje(estado: EstadoSaltar): { estado: EstadoSaltar; acierto: boolean } {
  const actual = preguntaActual(estado);
  if (!actual || estado.elegida === null) return { estado, acierto: false };
  const indiceOpcion = estado.elegida;
  const valor = actual.opciones[indiceOpcion];
  if (valor === actual.respuesta) {
    return {
      acierto: true,
      estado: {
        ...estado,
        fase: 'acierto',
        hundida: null,
        plataformaPelota: indiceOpcion,
        mensaje: actual.felicitacion,
        tipoMensaje: 'bien',
      },
    };
  }
  const intentadas = estado.intentadas.includes(indiceOpcion) ? estado.intentadas : [...estado.intentadas, indiceOpcion];
  return {
    acierto: false,
    estado: {
      ...estado,
      fase: 'rebote',
      hundida: indiceOpcion,
      intentadas,
      errores: estado.errores + 1,
      mensaje: actual.pista,
      tipoMensaje: 'pista',
      plataformaPelota: indiceOpcion,
    },
  };
}

/** La pelota vuelve a su prado inicial después de un intento errado; la pista sigue visible para el niño. */
export function terminarRebote(estado: EstadoSaltar): EstadoSaltar {
  if (estado.fase !== 'rebote') return estado;
  return {
    ...estado,
    fase: 'espera',
    elegida: null,
    hundida: null,
    plataformaPelota: null,
  };
}

/** Pasa a la siguiente pregunta o cierra la misión al terminar la última. */
export function avanzarPregunta(estado: EstadoSaltar): EstadoSaltar {
  const siguiente = estado.indice + 1;
  if (siguiente >= estado.preguntas.length) {
    return {
      ...estado,
      fase: 'cierre',
      elegida: null,
      hundida: null,
    };
  }
  const pregunta = estado.preguntas[siguiente];
  return {
    ...estado,
    indice: siguiente,
    fase: 'espera',
    elegida: null,
    hundida: null,
    intentadas: [],
    mensaje: pregunta.texto,
    tipoMensaje: 'pregunta',
    plataformaPelota: null,
  };
}

export function simboloOperacion(operacion: OperacionSaltar): '+' | '−' {
  return operacion === 'suma' ? '+' : '−';
}

export function ecuacionTexto(pregunta: PreguntaSaltar, resuelta: boolean): string {
  return `${pregunta.a} ${simboloOperacion(pregunta.operacion)} ${pregunta.b} = ${resuelta ? pregunta.respuesta : '?'}`;
}

/**
 * Calcula la posición y el leve estiramiento/aplastamiento de la pelota a lo largo de un salto
 * parabólico entre `origen` y `destino`, para aplicarlo con `transform: translate3d(...) scale(...)`.
 */
export function calcularArcoSalto(origen: PuntoPlano, destino: PuntoPlano, progreso: number, alturaArco: number): CuadroSalto {
  const t = Math.max(0, Math.min(1, progreso));
  // Avance horizontal suave en los extremos para que el impulso se sienta elástico.
  const suave = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const x = origen.x + (destino.x - origen.x) * suave;
  const yBase = origen.y + (destino.y - origen.y) * t;
  const arco = 4 * alturaArco * t * (1 - t);
  const y = yBase - arco;

  let escalaX = 1;
  let escalaY = 1;
  if (t < 0.18) {
    const k = t / 0.18;
    escalaX = 1 - 0.1 * k;
    escalaY = 1 + 0.12 * k;
  } else if (t > 0.84) {
    const k = (t - 0.84) / 0.16;
    const rebote = Math.sin(k * Math.PI);
    escalaX = 1 + 0.14 * rebote;
    escalaY = 1 - 0.12 * rebote;
  }

  return { x, y, escalaX, escalaY };
}
