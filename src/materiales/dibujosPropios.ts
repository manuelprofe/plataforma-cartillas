// Dibujos propios en lugar de emojis (pedido de Manuel, 23 dic 2026: imágenes, no íconos).
// La equivalencia vive en dibujosPropios.json: nombre del ícono -> dibujo de public/fichas/dibujos. Solo entra un
// ícono si el dibujo muestra lo mismo; los que faltan siguen con su ícono hasta tener dibujo.
import equivalencias from './dibujosPropios.json';

const DIBUJOS: Partial<Record<string, string>> = equivalencias;

/** Dirección completa del dibujo propio que reemplaza a `iconos/<nombre>.svg`, si existe. */
export function dibujoPropio(src: string): string | undefined {
  const nombre = /^iconos\/(.+)\.svg$/.exec(src)?.[1];
  const ruta = nombre ? DIBUJOS[nombre] : undefined;
  return ruta && import.meta.env.BASE_URL + ruta;
}
