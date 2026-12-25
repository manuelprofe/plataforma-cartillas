"""Recorta las escenas de una hoja capturada (2 columnas × 2 filas, o 1 × 2 si son muy anchas).

python -X utf8 herramientas/fichas/escenas.py <captura.png> <columnas> <filas> <nombres,con,comas ("-" salta)> <carpeta> [color] [margen=N]

La línea sale en gris, limpia y con el papel blanco; el color, tal cual. margen=N quita N puntos por lado, para dejar
por fuera el recuadro negro que traiga la escena: la hoja de trabajo o la tarjeta ponen el suyo.
"""
import sys

import numpy as np
from PIL import Image, ImageFilter

ruta, cols, filas, nombres, salida = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4].split(","), sys.argv[5]
color = "color" in sys.argv[6:]
margen = next((int(q[7:]) for q in sys.argv[6:] if q.startswith("margen=")), 0)
im = Image.open(ruta).convert("RGB")
a = np.asarray(im).astype(int)
blanco = a.min(2) > 244
# La hoja: el borde blanco de arriba y de los lados, aunque la escena llegue casi hasta la orilla
ys = np.where(blanco[:, 300:900].mean(1) > .97)[0]
xs = np.where(blanco[ys[0] + 2:ys[0] + 12].mean(0) > .97)[0]
hoja = im.crop((xs[0] + 3, ys[0] + 3, xs[-1] - 2, ys[-1] - 2))
W, H = hoja.size
g = np.asarray(hoja.convert("L"))
print("hoja", W, H)


def tramos(tinta, k, largo):
    """Los k tramos con dibujo, separados por las franjas blancas más anchas."""
    v = np.where(tinta)[0]
    ini, fin = v[0], v[-1]
    huecos = sorted(((b - a, a, b) for a, b in zip(v[:-1], v[1:]) if b - a > 4), reverse=True)[: k - 1]
    cortes = sorted((a, b) for _, a, b in huecos)
    pts = [ini, *[q for c in cortes for q in c], fin]
    return [(pts[2 * i], pts[2 * i + 1]) for i in range(k)]


tinta = g < (235 if color else 190)
i = 0
for y0, y1 in tramos(tinta.sum(1) > 1, filas, H):
    for x0, x1 in tramos(tinta[y0:y1 + 1].sum(0) > 1, cols, W):
        nombre = nombres[i]
        i += 1
        if nombre == "-":
            continue
        s = hoja.crop((x0 + margen, y0 + margen, x1 + 1 - margen, y1 + 1 - margen))
        if color:
            s.resize((s.width * 2, s.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 70, 2)).save(f"{salida}/{nombre}.webp", quality=86, method=6)
        else:
            G = s.convert("L").resize((s.width * 6, s.height * 6), Image.LANCZOS).filter(ImageFilter.GaussianBlur(3))
            v = np.clip((np.asarray(G).astype(float) - 118) / 72, 0, 1) * 255
            Image.fromarray(v.astype("uint8")).resize((s.width * 2, s.height * 2), Image.LANCZOS).save(f"{salida}/{nombre}.webp", quality=80, method=6)
        print(nombre, s.size)
