"""Saca los dibujos de una hoja de Gemini con casillas (o con cajas dadas a mano) y guarda dos versiones de cada uno.

python -X utf8 herramientas/fichas/recortar_casillas.py <hoja.png> <columnas>x<filas> <nombres,con,comas ("-" salta)> <carpeta>
python -X utf8 herramientas/fichas/recortar_casillas.py <hoja.png> cajas "nombre=x0:y0:x1:y1,…" <carpeta>

<carpeta>/color/<nombre>.webp: 480 × 480 con el fondo transparente, para proyector, juegos y repaso.
<carpeta>/papel/<nombre>.webp: 640 × 640 sobre blanco, para imprimir y fotocopiar. Por defecto queda solo el contorno negro.
Marcas al final del nombre:
  *  el relleno va en grises suaves y lo rojo, que es lo que se resalta, en gris oscuro;
  #  todo lo que no es blanco va en negro (líneas y ondas de color sin contorno);
  !  conserva el tamaño que tiene en su casilla, para los que se comparan entre sí (sonido largo y corto).
La hoja puede venir dentro de una captura con marco oscuro (Gemini). Si no trae líneas de casilla, cada mancha va con la
casilla donde está su centro, así que un dibujo puede salirse un poco de su espacio sin cortarse ni traer al vecino.
"""
import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

from fondo import fondo

ruta, forma, nombres, salida = sys.argv[1:5]
im = Image.open(ruta).convert("RGB")
a = np.asarray(im).astype(int)
if (a[[0, -1]].min(2) < 200).mean() > .5:  # captura con marco oscuro: queda solo la hoja blanca
    blanco = a.min(2) > 244
    ys = np.where(blanco.mean(1) > .35)[0]
    xs = np.where(blanco[ys[0]:ys[-1]].mean(0) > .35)[0]
    im = im.crop((int(xs[0]) + 3, int(ys[0]) + 3, int(xs[-1]) - 2, int(ys[-1]) - 2))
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


def manchas(cols, filas):
    """Hoja sin líneas: para cada casilla, su caja y la imagen solo con sus manchas (cuadros de 3 puntos, es más rápido)."""
    Q, tinta = 3, a.min(2) < 225
    h, w = -(-H // Q), -(-W // Q)
    m = np.asarray(Image.fromarray((tinta * 255).astype("uint8")).filter(ImageFilter.MaxFilter(9))) > 0
    m = np.pad(m, ((0, h * Q - H), (0, w * Q - W))).reshape(h, Q, w, Q).any((1, 3))
    et, n, r = np.zeros((h, w), int), 0, {}
    for y0, x0 in zip(*np.where(m)):
        if et[y0, x0]:
            continue
        n += 1
        et[y0, x0], cola, pts = n, deque([(y0, x0)]), []
        while cola:
            y, x = cola.popleft()
            pts.append((y, x))
            for yy, xx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= yy < h and 0 <= xx < w and m[yy, xx] and not et[yy, xx]:
                    et[yy, xx] = n
                    cola.append((yy, xx))
        ys, xs = zip(*pts)
        k = min(filas - 1, int((min(ys) + max(ys) + 1) / 2 / h * filas)) * cols + min(cols - 1, int((min(xs) + max(xs) + 1) / 2 / w * cols))
        c = r.setdefault(k, [w, h, 0, 0, set()])
        c[:4] = min(c[0], min(xs)), min(c[1], min(ys)), max(c[2], max(xs) + 1), max(c[3], max(ys) + 1)
        c[4].add(n)
    et = np.repeat(np.repeat(et, Q, 0), Q, 1)[:H, :W]
    fin = {}
    for k, (x0, y0, x1, y1, ids) in r.items():
        x0, y0, x1, y1 = x0 * Q, y0 * Q, min(W, x1 * Q), min(H, y1 * Q)
        s = np.asarray(im)[y0:y1, x0:x1].copy()
        s[~np.isin(et[y0:y1, x0:x1], [0, *ids])] = 255
        fin[k] = (x0, y0, x1, y1), Image.fromarray(s)
    return fin


cajas, sueltas = [], {}
if forma == "cajas":
    for parte in nombres.split(","):
        n, c = parte.split("=")
        cajas.append((n, tuple(int(v) for v in c.split(":"))))
else:
    cols, filas = (int(v) for v in forma.split("x"))
    lx, ly = lineas(oscuro, 1, cols + 1), lineas(oscuro, 0, filas + 1)
    if not (lx and ly):
        sueltas = manchas(cols, filas)
        print("sin líneas de casilla:", len(sueltas), "dibujos")
        lx = [(round(W * k / cols),) * 2 for k in range(cols + 1)]
        ly = [(round(H * k / filas),) * 2 for k in range(filas + 1)]
    for k, n in enumerate(nombres.split(",")):
        c, f = k % cols, k // cols
        cajas.append((n, (lx[c][1] + 3, ly[f][1] + 3, lx[c + 1][0] - 2, ly[f + 1][0] - 2)))

for c in ("color", "papel"):
    Path(salida, c).mkdir(parents=True, exist_ok=True)
for k, (nombre, (x0, y0, x1, y1)) in enumerate(cajas):
    if nombre == "-":
        continue
    limpio = nombre.rstrip("*#!")
    marcas, nombre = nombre[len(limpio):], limpio
    if k in sueltas:
        sub = sueltas[k][1]
    else:  # una caja puede salirse de la hoja: lo que falta queda blanco
        sub = Image.new("RGB", (x1 - x0, y1 - y0), "white")
        sub.paste(im, (-x0, -y0))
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
