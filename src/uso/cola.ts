// Cola local de conteos sumados. Guarda solo «clave → cuántas veces», nunca fechas, horas ni identificadores,
// con tope de tamaño: si se llena, lo nuevo se descarta (contar es lo de menos frente a la clase).
import type { ConteoUso, EventoUso } from './tipos';

const LLAVE = 'pc_uso_cola_v1';
/** Tope de claves distintas y de veces por clave: unos pocos KB como máximo. */
export const MAX_CLAVES = 100;
export const MAX_POR_CLAVE = 500;
const SEP = '|';

export type Cola = Record<string, number>;

export const claveDe = (c: ConteoUso) => [c.evento, c.cartilla, c.tema, c.opcion].join(SEP);
export function conteoDe(clave: string): ConteoUso | null {
  const [evento, cartilla = '', tema = '', opcion = '', sobra] = clave.split(SEP);
  if (sobra !== undefined || !evento) return null;
  return { evento: evento as EventoUso, cartilla, tema, opcion };
}

export function leerCola(): Cola {
  try {
    const crudo = JSON.parse(localStorage.getItem(LLAVE) ?? '{}') as unknown;
    if (typeof crudo !== 'object' || crudo === null || Array.isArray(crudo)) return {};
    const limpia: Cola = {};
    for (const [k, v] of Object.entries(crudo)) if (typeof v === 'number' && Number.isInteger(v) && v > 0) limpia[k] = Math.min(v, MAX_POR_CLAVE);
    return limpia;
  } catch {
    return {};
  }
}

function guardar(cola: Cola) {
  try {
    if (Object.keys(cola).length) localStorage.setItem(LLAVE, JSON.stringify(cola));
    else localStorage.removeItem(LLAVE);
  } catch {
    /* sin espacio o sin permiso: no pasa nada */
  }
}

export function sumar(c: ConteoUso) {
  const cola = leerCola();
  const k = claveDe(c);
  if (!(k in cola) && Object.keys(cola).length >= MAX_CLAVES) return;
  cola[k] = Math.min((cola[k] ?? 0) + 1, MAX_POR_CLAVE);
  guardar(cola);
}

/** Resta lo ya enviado (o descartado) sin perder lo que se haya sumado mientras tanto. */
export function restar(enviado: Cola) {
  const cola = leerCola();
  for (const [k, n] of Object.entries(enviado)) {
    const resto = (cola[k] ?? 0) - n;
    if (resto > 0) cola[k] = resto;
    else delete cola[k];
  }
  guardar(cola);
}
