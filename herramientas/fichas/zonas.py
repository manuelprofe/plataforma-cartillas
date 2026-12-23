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

def zonas(ruta, cierra=()):
    g = np.asarray(Image.open('public/' + ruta).convert('L').resize((640, 640))).astype(np.uint8)
    m = Image.fromarray((g > 150).astype(np.uint8)); d = ImageDraw.Draw(m)
    for l in cierra: d.line(l, fill=0, width=3)
    et = etiquetar(np.asarray(m) > 0)
    areas = np.bincount(et.ravel())[1:]
    orden = [i + 1 for i in np.argsort(-areas, kind='stable') if areas[i] >= 60]
    fondo = et[0, 0]
    z = np.zeros_like(et)
    for k, i in enumerate([i for i in orden if i != fondo], 1): z[et == i] = k
    z[et == fondo] = -1
    return g, z  # -1 = fondo; 0 = línea; 1.. = zonas de mayor a menor

if __name__ == '__main__':
    hoja = json.load(open('herramientas/fichas/hojas_color.json'))[sys.argv[1]]
    r = Image.new('RGB', (4 * 640, 3 * 640), 'white'); f = ImageFont.truetype('arialbd.ttf', 17)
    rng = np.random.default_rng(3)
    for k, ruta in enumerate(hoja):
        g, z = zonas(ruta); n = z.max(); pal = rng.integers(170, 250, (n + 2, 3)); pal[0] = 0; pal[-1] = 255
        im = Image.fromarray((pal[z] * (g[..., None] / 255)).astype(np.uint8)); d = ImageDraw.Draw(im)
        for i in range(1, n + 1):
            y, x = centro(z == i)
            d.text((x, y), str(i), fill='red', font=f, anchor='mm')
        d.text((8, 8), os.path.basename(ruta)[:-5], fill='blue', font=f); r.paste(im, (k % 4 * 640, k // 4 * 640))
    r.save(sys.argv[2])
