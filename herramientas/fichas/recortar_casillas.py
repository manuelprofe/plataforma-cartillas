"""Saca los dibujos de una hoja de Gemini con casillas (o con cajas dadas a mano) y guarda dos versiones de cada uno.

python -X utf8 herramientas/fichas/recortar_casillas.py <hoja.png> <columnas>x<filas> <nombres,con,comas ("-" salta)> <carpeta>
python -X utf8 herramientas/fichas/recortar_casillas.py <hoja.png> cajas "nombre=x0:y0:x1:y1,…" <carpeta>

<carpeta>/color/<nombre>.webp: 480 × 480 con el fondo transparente, para proyector, juegos y repaso.
<carpeta>/papel/<nombre>.webp: 640 × 640 sobre blanco, para imprimir y fotocopiar. Por defecto queda solo el contorno negro.
Marcas al final del nombre:
  *  el relleno va en grises suaves y lo rojo, que es lo que se resalta, en gris oscuro;
  #  todo lo que no es blanco va en negro (líneas y ondas de color sin contorno);
  !  conserva el tamaño que tiene en su casilla, para los que se comparan entre sí (sonido largo y corto).
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ruta, forma, nombres, salida = sys.argv[1:5]
im = Image.open(ruta).convert("RGB")
a = np.asarray(im).astype(int)
H, W = a.shape[:2]
oscuro = a.max(2) < 130


def lineas(m, eje, n):
    """Posiciones de las n líneas largas que separan las casillas; si no están todas, reparte la hoja en partes iguales."""
    largo = m.shape[1 - eje]
    f = m.sum(1 - eje) / largo
    p, r = np.where(f > .7)[0], []
    for i in p:
        if r and i - r[-1][-1] <= 3:
            r[-1].append(i)
        else:
            r.append([i])
    return [(g[0], g[-1]) for g in r] if len(r) == n else None


def fondo(claro):
    """Lo blanco que se toca con el borde de la imagen. Avanza por tramos enteros de fila y de columna: es muy rápido."""
    s = np.zeros_like(claro)
    s[[0, -1]], s[:, [0, -1]] = claro[[0, -1]], claro[:, [0, -1]]
    n = -1
    while n != (n := int(s.sum())):
        for _ in range(2):
            t = np.cumsum(~claro, axis=1) + np.arange(claro.shape[0])[:, None] * (claro.shape[1] + 1)
            s = claro & (np.bincount(t.ravel(), s.ravel(), t.max() + 1) > 0)[t]
            s, claro = s.T, claro.T
    return s


cajas = []
if forma == "cajas":
    for parte in nombres.split(","):
        n, c = parte.split("=")
        cajas.append((n, tuple(int(v) for v in c.split(":"))))
else:
    cols, filas = (int(v) for v in forma.split("x"))
    lx, ly = lineas(oscuro, 1, cols + 1), lineas(oscuro, 0, filas + 1)
    if not (lx and ly):
        print("sin líneas de casilla: reparto en partes iguales")
        lx = [(round(W * k / cols),) * 2 for k in range(cols + 1)]
        ly = [(round(H * k / filas),) * 2 for k in range(filas + 1)]
    for k, n in enumerate(nombres.split(",")):
        c, f = k % cols, k // cols
        cajas.append((n, (lx[c][1] + 3, ly[f][1] + 3, lx[c + 1][0] - 2, ly[f + 1][0] - 2)))

for c in ("color", "papel"):
    Path(salida, c).mkdir(parents=True, exist_ok=True)
for nombre, (x0, y0, x1, y1) in cajas:
    if nombre == "-":
        continue
    limpio = nombre.rstrip("*#!")
    marcas, nombre = nombre[len(limpio):], limpio
    sub = im.crop((x0, y0, x1, y1))
    s = np.asarray(sub).astype(int)
    tinta = s.min(2) < 232
    # Las manchas sueltas de un solo punto (ruido del papel) no cuentan para encontrar el borde del dibujo.
    tinta &= np.asarray(Image.fromarray((tinta * 255).astype("uint8")).filter(ImageFilter.MedianFilter(3))) > 0
    ys, xs = np.where(tinta)
    if not len(ys):
        print("VACÍA", nombre)
        continue
    b = (max(0, xs.min() - 2), max(0, ys.min() - 2), min(sub.width, xs.max() + 3), min(sub.height, ys.max() + 3))
    sub = sub.crop(b)
    L = int(x1 - x0 if "!" in marcas else max(sub.size)) + 8
    lienzo = Image.new("RGB", (L, L), "white")
    lienzo.paste(sub, ((L - sub.width) // 2, (L - sub.height) // 2))
    G = lienzo.resize((1920, 1920), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1920 / L * .5))
    c = G.resize((960, 960), Image.LANCZOS).filter(ImageFilter.UnsharpMask(5, 90, 2))
    fuera = fondo(np.asarray(c).min(2) > 209)
    c.putalpha(Image.fromarray(((~fuera) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1)))
    c.resize((480, 480), Image.LANCZOS).save(Path(salida, "color", nombre + ".webp"), quality=90, method=4)
    g = np.asarray(G).astype(float)
    negro = 1 - np.clip((g.max(2) - 95) / 75, 0, 1)
    v = 255 * (1 - negro)
    if "*" in marcas:
        # Lo que ya es gris queda igual; lo de color se aclara, sin bajar de un gris que la fotocopiadora alcance a ver.
        luz = 255 - g @ np.array([.3, .59, .11])
        rojo = np.clip((g[..., 0] - g[..., 1:].max(2) - 60) / 60, 0, 1)
        color = np.clip((g.max(2) - g.min(2) - 18) / 30, 0, 1)
        v = np.minimum(v, 255 - np.where(luz < 6, 0, luz) * (1 - color) - np.maximum(38, luz * (.5 + .75 * rojo)) * color)
    elif "#" in marcas:
        v = np.clip((g.min(2) - 150) / 70, 0, 1) * 255
    Image.fromarray(np.clip(v, 0, 255).astype("uint8")).resize((640, 640), Image.LANCZOS).convert("RGB").save(Path(salida, "papel", nombre + ".webp"), quality=86, method=4)
    print(nombre, f"{x1 - x0}×{y1 - y0}", "→", f"{b[2] - b[0]}×{b[3] - b[1]}", marcas)
