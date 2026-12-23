"""Zonas cerradas de un dibujo de línea, para colorearlo por código (sin IA ni gasto).
Uso: python herramientas/fichas/zonas.py <hoja 01..12> <salida.png>  -> mapa con el número de cada zona."""
import json, sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont

def etiquetar(m):
    """Componentes conexas (4 vecinos) por tramos de fila, solo con numpy."""
    et = np.zeros(m.shape, np.int32); padre = [0]
    def raiz(a):
        while padre[a] != a: padre[a] = padre[padre[a]]; a = padre[a]
        return a
    for y in range(m.shape[0]):
        b = np.flatnonzero(np.diff(np.r_[0, m[y].astype(np.int8), 0]))
        for a, c in zip(b[::2], b[1::2]):
            v = np.unique(et[y - 1, a:c]) if y else []
            v = [raiz(i) for i in v if i]
            if v: e = min(v); [padre.__setitem__(i, e) for i in v]
            else: e = len(padre); padre.append(e)
            et[y, a:c] = e
    r = np.array([raiz(i) for i in range(len(padre))]); u, inv = np.unique(r[et], return_inverse=True)
    return inv.reshape(m.shape)  # 0 = línea

def centro(m):
    """Un punto bien adentro de la zona, para escribir su número."""
    while True:
        s = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
        if not s.any(): ys, xs = np.nonzero(m); k = len(ys) // 2; return ys[k], xs[k]
        m = s

def zonas(ruta, cierra=(), corta=()):
    """-1 = fondo; 0 = línea; 1.. = zonas de mayor a menor. Las que aparecen al cerrar formas abiertas se numeran al final."""
    g = np.asarray(Image.open('public/' + ruta).convert('L').resize((640, 640))).astype(np.uint8)
    et = etiquetar(g > 150); areas = np.bincount(et.ravel()); fondo = et[0, 0]; z = np.zeros_like(et); k = 0
    for i in np.argsort(-areas, kind='stable'):
        if i and i != fondo and areas[i] >= 60: k += 1; z[et == i] = k
    z[et == fondo] = -1; base = k
    if cierra:
        m = Image.fromarray((z == -1).astype(np.uint8)); d = ImageDraw.Draw(m)
        for l in cierra: d.line(l, fill=0, width=3)
        e2 = etiquetar(np.asarray(m) > 0); ar = np.bincount(e2.ravel()); f2 = e2[0, 0]
        z[(z == -1) & (e2 != f2)] = 0
        for i in np.argsort(-ar, kind='stable'):
            if i and i != f2 and ar[i] >= 60: k += 1; z[e2 == i] = k
    for l in corta:   # parte en dos una zona ya cerrada (una cinta que se pierde detrás de una cara)
        m = Image.new('L', (640, 640)); ImageDraw.Draw(m).line(l, fill=1, width=2); m = np.asarray(m) > 0
        toca = [i for i in np.unique(z[m]) if i > 0]; z[m & (z > 0)] = 0
        for i in toca:
            e3 = etiquetar(z == i); ar = np.bincount(e3.ravel()); ar[0] = 0
            for j in np.argsort(-ar, kind='stable')[1:]:
                if j and ar[j] >= 60: k += 1; z[e3 == j] = k
    return g, z, base

if __name__ == '__main__':
    hoja = json.load(open('herramientas/fichas/hojas_color.json'))[sys.argv[1]]
    r = Image.new('RGB', (4 * 640, 3 * 640), 'white'); f = ImageFont.truetype('arialbd.ttf', 17)
    rng = np.random.default_rng(3)
    for k, ruta in enumerate(hoja):
        g, z, _ = zonas(ruta); n = z.max(); pal = rng.integers(170, 250, (n + 2, 3)); pal[0] = 0; pal[-1] = 255
        im = Image.fromarray((pal[z] * (g[..., None] / 255)).astype(np.uint8)); d = ImageDraw.Draw(im)
        for i in range(1, n + 1):
            y, x = centro(z == i)
            d.text((x, y), str(i), fill='red', font=f, anchor='mm')
        d.text((8, 8), os.path.basename(ruta)[:-5], fill='blue', font=f); r.paste(im, (k % 4 * 640, k // 4 * 640))
    r.save(sys.argv[2])
