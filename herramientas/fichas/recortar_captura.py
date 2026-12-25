"""Saca cada dibujo de una hoja capturada de Gemini (varias columnas × filas sobre papel blanco).

python -X utf8 herramientas/fichas/recortar_captura.py <hoja.png> <columnas> <filas> <nombres,con,comas ("-" salta)> <carpeta> [color]

Línea: 640 × 640, negra y limpia sobre blanco (public/fichas/dibujos/materiales).
Color: 480 × 480 con el fondo transparente (public/fichas/dibujos/color).
"""
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ruta, cols, filas, nombres, salida = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4].split(","), sys.argv[5]
color = "color" in sys.argv[6:]
CLAROS = {"postura-reflejada"}  # la imagen del espejo va en gris claro
HUECOS = {"ronda": [(.5, .55)]}  # blanco encerrado que también es fondo: punto dentro del dibujo, de 0 a 1

im = Image.open(ruta).convert("RGB")
a = np.asarray(im).astype(int)
blanco = a.min(2) > 244
ys = np.where(blanco.mean(1) > .35)[0]
xs = np.where(blanco[ys[0]:ys[-1]].mean(0) > .35)[0]
im = im.crop((xs[0] + 3, ys[0] + 3, xs[-1] - 2, ys[-1] - 2))
W, H = im.size
arr = np.asarray(im)
tinta = arr.min(2) < 225 if color else np.asarray(im.convert("L")) < 200

# Une los trazos cercanos y asigna cada mancha a la casilla de su centro. Se cuenta en cuadros de 3 puntos: es más rápido.
Q = 3
h, w = -(-H // Q), -(-W // Q)
m = np.asarray(Image.fromarray((tinta * 255).astype("uint8")).filter(ImageFilter.MaxFilter(9))) > 0
m = np.pad(m, ((0, h * Q - H), (0, w * Q - W))).reshape(h, Q, w, Q).any((1, 3))
et = np.zeros((h, w), int)
n, cajas = 0, {}
for y0, x0 in zip(*np.where(m)):
    if et[y0, x0]:
        continue
    n += 1
    cola = deque([(y0, x0)])
    et[y0, x0] = n
    r = [x0, y0, x0, y0]
    while cola:
        y, x = cola.popleft()
        r = [min(r[0], x), min(r[1], y), max(r[2], x), max(r[3], y)]
        for yy, xx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= yy < h and 0 <= xx < w and m[yy, xx] and not et[yy, xx]:
                et[yy, xx] = n
                cola.append((yy, xx))
    cx, cy = (r[0] + r[2] + 1) / 2, (r[1] + r[3] + 1) / 2
    k = min(filas - 1, int(cy / h * filas)) * cols + min(cols - 1, int(cx / w * cols))
    c = cajas.setdefault(k, [r[:], set()])
    c[0] = [min(c[0][0], r[0]), min(c[0][1], r[1]), max(c[0][2], r[2]), max(c[0][3], r[3])]
    c[1].add(n)
et = np.repeat(np.repeat(et, Q, 0), Q, 1)[:H, :W]
print("hoja", W, H, "casillas", len(cajas))

for k, nombre in enumerate(nombres):
    if nombre == "-":
        continue
    (x0, y0, x1, y1), ids = cajas[k]
    x0, y0, x1, y1 = x0 * Q, y0 * Q, min(W, (x1 + 1) * Q), min(H, (y1 + 1) * Q)
    sub = arr[y0:y1, x0:x1].copy()
    sub[~np.isin(et[y0:y1, x0:x1], [0, *ids])] = 255
    L = max(sub.shape[:2]) + 8
    lienzo = Image.new("RGB", (L, L), "white")
    lienzo.paste(Image.fromarray(sub), ((L - sub.shape[1]) // 2, (L - sub.shape[0]) // 2))
    G = lienzo.resize((1920, 1920), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1920 / L * .55))
    if color:
        s = G.resize((960, 960), Image.LANCZOS)
        f = s.copy()
        marca = (255, 0, 254)
        for e in ((0, 0), (959, 0), (0, 959), (959, 959), *[(int(p * 959), int(q * 959)) for p, q in HUECOS.get(nombre, [])]):
            if f.getpixel(e) != marca:
                ImageDraw.floodfill(f, e, marca, thresh=46)
        fuera = (np.asarray(f) == marca).all(2)
        s.putalpha(Image.fromarray(((~fuera) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1)))
        s.resize((480, 480), Image.LANCZOS).save(f"{salida}/{nombre}.webp", quality=88, method=6)
    else:
        v = np.asarray(G.convert("L")).astype(float)
        lo, hi = (165, 222) if nombre in CLAROS else (105, 165)
        v = np.clip((v - lo) / (hi - lo), 0, 1) * 255
        Image.fromarray(v.astype("uint8")).resize((640, 640), Image.LANCZOS).convert("RGB").save(f"{salida}/{nombre}.webp", quality=85, method=6)
    print(nombre, x1 - x0, y1 - y0)
