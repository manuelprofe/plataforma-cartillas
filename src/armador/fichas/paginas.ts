// Reparto de una ficha en varias hojas. En las fichas de contar, trazar y operar con dibujos es preferible usar
// otra hoja antes que encoger los dibujos: el niño tiene que poder verlos, contarlos y colorearlos.
import { cuerpoDeCelda, type CeldaHoja } from './hoja';
import type { FichaGenerada } from './tipos';

/** Alto mínimo de cada ejercicio, en unidades de diseño (unas 6 por milímetro en tamaño carta). */
const ALTO_EN_HOJA = { contar: 250, trazar: 190, unir: 250, operar: 250 };

/** Trozos de tamaño parecido, para que la última hoja no quede con un solo ejercicio. */
function repartir<T>(lista: T[], porHoja: number): T[][] {
  const hojas = Math.max(1, Math.ceil(lista.length / Math.max(1, porHoja)));
  const trozos: T[][] = [];
  let desde = 0;
  for (let i = 0; i < hojas; i++) {
    const cuantos = Math.ceil((lista.length - desde) / (hojas - i));
    trozos.push(lista.slice(desde, desde + cuantos));
    desde += cuantos;
  }
  return trozos;
}

/** La columna derecha de «unir» solo puede llevar las respuestas de su hoja, y sin quedar al frente de su pareja. */
function derechaDeLaHoja(ids: string[], ordenGeneral: string[]): string[] {
  const base = ordenGeneral.filter((id) => ids.includes(id));
  for (let giro = 0; giro < base.length; giro++) {
    const orden = [...base.slice(giro), ...base.slice(0, giro)];
    if (orden.every((id, i) => id !== ids[i])) return orden;
  }
  return base;
}

/** Devuelve una ficha por cada hoja que hay que imprimir (casi siempre una sola). */
export function paginarFicha(ficha: FichaGenerada, celda: CeldaHoja): FichaGenerada[] {
  const { ancho, alto } = cuerpoDeCelda(celda);
  const caben = (altoEjercicio: number, minimo = 1) => Math.max(minimo, Math.floor((alto + 16) / (altoEjercicio + 16)));
  switch (ficha.tipo) {
    case 'contar-escribir':
      return repartir(ficha.items, caben(ALTO_EN_HOJA.contar) * (ancho > 1400 ? 2 : 1)).map((items) => ({ ...ficha, items }));
    case 'trazar-numeros':
      return repartir(ficha.filas, caben(ALTO_EN_HOJA.trazar)).map((filas) => ({ ...ficha, filas }));
    case 'trazar-letras':
      return repartir(ficha.filas, caben(ALTO_EN_HOJA.trazar)).map((filas) => ({ ...ficha, filas }));
    case 'sumas-restas':
      if (!ficha.conDibujos) return [ficha];
      return repartir(ficha.items, caben(ALTO_EN_HOJA.operar, 2)).map((items) => ({ ...ficha, items }));
    case 'relacionar':
      if (ficha.modo !== 'numero-cantidad') return [ficha];
      return repartir(ficha.pares, caben(ALTO_EN_HOJA.unir, 2)).map((pares) => ({
        ...ficha,
        pares,
        ordenDerecha: derechaDeLaHoja(pares.map((p) => p.id), ficha.ordenDerecha),
      }));
    default:
      return [ficha];
  }
}
