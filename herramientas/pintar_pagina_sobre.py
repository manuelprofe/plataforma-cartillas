#!/usr/bin/env python3
"""Pinta los caminos de la página 1 sobre un fondo ilustrado (Canva) en vez del papel con pasto.

Mismo trazado que pintar_pagina.py (CAMINOS y ATAJOS de construir_pagina.py), así lo que se ve
coincide con lo que se camina. Saca dos versiones, como siempre: a color (fondo pintado, caminos y
atajos en crayola) y a lápiz (el mismo fondo en gris claro, como boceto, y los atajos trazados).

Uso: python3 -I herramientas/pintar_pagina_sobre.py fondo.png color.webp lapiz.webp
"""
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

sys.path.insert(0, str(Path(__file__).resolve().parent))
from construir_pagina import ATAJOS, CAMINOS, COLORES  # noqa: E402
from pintar_pagina import ANCHO_CAMINO, H, W, crayola, lapiz, p, raya_central, suave  # noqa: E402


def encajar(ruta):
    """El fondo, recortado al centro y escalado al tamaño de la página."""
    im = Image.open(ruta).convert('RGB')
    return ImageOps.fit(im, (W, H), Image.LANCZOS)


def a_lapiz(im):
    """Boceto a lápiz del fondo: gris claro sobre papel, con los bordes marcados."""
    gris = ImageOps.grayscale(im)
    bordes = ImageOps.invert(gris.filter(ImageFilter.FIND_EDGES)).point(lambda v: 255 if v > 225 else int(v * 0.85))
    claro = ImageEnhance.Brightness(ImageEnhance.Contrast(gris).enhance(0.35)).enhance(1.45)
    mezcla = Image.blend(claro, bordes, 0.55)
    papel = Image.new('RGB', (W, H), (251, 246, 236))
    return Image.blend(papel, Image.merge('RGB', [mezcla] * 3), 0.55)


def pintar(base, version):
    random.seed(11)
    base = base.convert('RGBA')
    dr = ImageDraw.Draw(base, 'RGBA')
    for nombre, linea in CAMINOS.items():
        crayola(base, suave([p(*q) for q in linea]), COLORES[nombre][1], ANCHO_CAMINO * (0.8 if nombre == 'pozo' else 1))
    for nombre, atajo in ATAJOS.items():
        if version == 'color':
            crayola(base, suave([p(*q) for q in atajo['puntos']]), COLORES[nombre][1], ANCHO_CAMINO * 0.9)
        else:
            lapiz(dr, suave([p(*q) for q in atajo['puntos']], 24), ANCHO_CAMINO * 0.9)
    for linea in CAMINOS.values():
        raya_central(dr, suave([p(*q) for q in linea], 24))
    if version == 'color':
        for atajo in ATAJOS.values():
            raya_central(dr, suave([p(*q) for q in atajo['puntos']], 24))
    return base.convert('RGB')


def main():
    fondo, salida_color, salida_lapiz = sys.argv[1:4]
    im = encajar(fondo)
    pintar(im, 'color').save(salida_color, quality=72)
    pintar(a_lapiz(im), 'lapiz').save(salida_lapiz, quality=72)
    print('listo', salida_color, salida_lapiz)


if __name__ == '__main__':
    main()
