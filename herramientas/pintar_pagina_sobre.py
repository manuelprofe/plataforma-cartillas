#!/usr/bin/env python3
"""Pinta los caminos de la página 1 sobre un fondo ilustrado (Canva) en vez del papel con pasto.

Mismo trazado que pintar_pagina.py (CAMINOS y ATAJOS de construir_pagina.py), así lo que se ve
coincide con lo que se camina. Saca dos versiones, como siempre: a color (fondo pintado, caminos y
atajos en crayola) y a lápiz (el mismo fondo en gris claro, como boceto, y los atajos trazados).

Uso: python3 -I herramientas/pintar_pagina_sobre.py fondo.png color.webp lapiz.webp [herramientas/paginas/valle.py]
"""
import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

sys.path.insert(0, str(Path(__file__).resolve().parent))
from construir_pagina import ATAJOS, CAMINOS, COLORES  # noqa: E402
from pintar_pagina import ANCHO_CAMINO, H, W, lapiz, p, suave  # noqa: E402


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


def marcador(capa, puntos, color, ancho):
    """Camino de marcador: borde oscuro suave, color parejo y brillo, como en los mapas 2 a 4."""
    d = ImageDraw.Draw(capa, 'RGBA')
    borde = tuple(int(c * 0.62) for c in color)
    d.line(puntos, fill=borde + (170,), width=int(ancho * 0.78), joint='curve')
    d.line(puntos, fill=color + (240,), width=int(ancho * 0.62), joint='curve')
    claro = tuple(min(255, int(c * 1.12 + 30)) for c in color)
    d.line([(x - ancho * 0.1, y - ancho * 0.1) for x, y in puntos], fill=claro + (110,), width=max(2, int(ancho * 0.14)), joint='curve')


def puntos_blancos(capa, puntos, ancho):
    """Línea punteada blanca por el centro, como costura."""
    d = ImageDraw.Draw(capa, 'RGBA')
    paso, acum, ultimo = ancho * 0.55, 0.0, puntos[0]
    for x, y in puntos[1:]:
        acum += ((x - ultimo[0]) ** 2 + (y - ultimo[1]) ** 2) ** 0.5
        ultimo = (x, y)
        if acum >= paso:
            acum = 0.0
            r = ancho * 0.08
            d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, 235))


def nodo(capa, xy, ancho):
    """Punto blanco con borde gris en las puntas y cruces de los caminos."""
    d = ImageDraw.Draw(capa, 'RGBA')
    x, y = xy
    r = ancho * 0.42
    d.ellipse([x - r - 3, y - r - 3, x + r + 3, y + r + 3], fill=(90, 90, 90, 150))
    d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, 250))


def pintar(base, version):
    random.seed(11)
    base = base.convert('RGBA')
    dr = ImageDraw.Draw(base, 'RGBA')
    lineas = {n: suave([p(*q) for q in l], 24) for n, l in CAMINOS.items()}
    for nombre, linea in lineas.items():
        marcador(base, linea, COLORES[nombre][1], ANCHO_CAMINO * (0.8 if nombre == 'pozo' else 1))
    for nombre, atajo in ATAJOS.items():
        linea = suave([p(*q) for q in atajo['puntos']], 24)
        if version == 'color':
            marcador(base, linea, COLORES[nombre][1], ANCHO_CAMINO * 0.9)
            puntos_blancos(base, linea, ANCHO_CAMINO)
        else:
            lapiz(dr, linea, ANCHO_CAMINO * 0.9)
    for linea in lineas.values():
        puntos_blancos(base, linea, ANCHO_CAMINO)
    for l in CAMINOS.values():
        for q in (l[0], l[-1]):
            nodo(base, p(*q), ANCHO_CAMINO)
    return base.convert('RGB')


def main():
    fondo, salida_color, salida_lapiz = sys.argv[1:4]
    # Otra página: sus caminos salen de herramientas/paginas/<nombre>.py (4.º argumento).
    if len(sys.argv) > 4:
        from construir_pagina import cargar
        pagina = cargar(sys.argv[4])
        globals().update(CAMINOS=pagina.CAMINOS, ATAJOS=pagina.ATAJOS, COLORES=pagina.COLORES)
    im = encajar(fondo)
    # El juego estira la imagen al tamaño del mundo: al 87,5 % el fondo pintado pesa lo mismo que el
    # papel de antes (unos 450 KB las dos versiones) y en el celular no se nota la diferencia.
    chica = (round(W * 0.875), round(H * 0.875))
    pintar(im, 'color').resize(chica, Image.LANCZOS).save(salida_color, quality=60, method=6)
    pintar(a_lapiz(im), 'lapiz').resize(chica, Image.LANCZOS).save(salida_lapiz, quality=50, method=6)
    print('listo', salida_color, salida_lapiz)


if __name__ == '__main__':
    main()
