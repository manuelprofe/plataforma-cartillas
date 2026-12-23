// Envuelve firma-color.png y firma-gris.png en un SVG de tamaño fijo (32 mm de ancho) para que el navegador la dibuje
// en el margen inferior de cada hoja impresa (src/marca/FirmaHoja.tsx, `content: url()` en `@page`). Un PNG suelto
// saldría enorme porque `content` no se puede escalar; el SVG lleva el PNG adentro y conserva su nitidez.
// Uso: node herramientas/marca/firma_pie.mjs (después de firma.mjs, si cambió la firma)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'public/marca/firma');
const ANCHO_MM = 32;
for (const n of ['color', 'gris']) {
  const png = readFileSync(join(raiz, `firma-${n}.png`));
  const ancho = png.readUInt32BE(16), alto = png.readUInt32BE(20);
  const alto_mm = +(ANCHO_MM * alto / ancho).toFixed(2);
  writeFileSync(join(raiz, `firma-${n}-pie.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ANCHO_MM}mm" height="${alto_mm}mm" viewBox="0 0 ${ancho} ${alto}"><image width="${ancho}" height="${alto}" href="data:image/png;base64,${png.toString('base64')}"/></svg>`);
  console.log(`firma-${n}-pie.svg ${ANCHO_MM}x${alto_mm} mm`);
}
