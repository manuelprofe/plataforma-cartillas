// En las pantallas a color (juegos, repaso, proyección) van nuestros dibujos coloreados, no emojis.
// La equivalencia vive en dibujosColor.json: nombre del ícono -> public/fichas/dibujos/color/<dibujo>.webp.
// Quedan por fuera los que dependen de su color o forma (corazón amarillo, libro azul, contornos) y los que
// repetirían dibujo en una misma pregunta. Se colorean con herramientas/fichas/colorear.py.
import equivalencias from './dibujosColor.json';

const DIBUJOS: Partial<Record<string, string>> = equivalencias;

/** Dirección de una imagen del paquete: el dibujo propio a color si reemplaza ese ícono, o la imagen misma. */
export function rutaDibujo(base: string, src: string | undefined): string {
  const d = DIBUJOS[/^iconos\/(.+)\.svg$/.exec(src ?? '')?.[1] ?? ''];
  return d ? `${import.meta.env.BASE_URL}fichas/dibujos/color/${d}.webp` : base + src;
}
