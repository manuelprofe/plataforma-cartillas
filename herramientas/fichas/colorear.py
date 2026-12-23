"""Colorea por código los dibujos propios (sin IA): color por zona según colores.json, líneas intactas y fondo transparente.
En colores.json: "hex": "zonas o puntos x,y", "-" = transparente, "*" = color de lo demás, "cierra" = líneas invisibles que cierran una forma abierta.
Uso: python herramientas/fichas/colorear.py [muestra.png]  -> public/fichas/dibujos/color/<id>.webp"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from zonas import zonas

def colorear(ruta, spec):
    g, z = zonas(ruta, spec.get('cierra', ()))
    n = z.max(); pal = np.zeros((n + 2, 3)); ver = np.ones(n + 2, bool); ver[-1] = False; puesto = set()
    if '*' in spec: pal[1:n + 1] = [int(spec['*'][k:k + 2], 16) for k in (0, 2, 4)]; puesto = set(range(1, n + 1))
    for c, l in spec.items():
        if c in ('*', 'cierra'): continue
        for t in l.split():
            if ',' in t: x, y = map(int, t.split(',')); i = z[y, x]
            else: i = int(t)
            assert 0 < i <= n, (ruta, c, t, i)
            puesto.add(i)
            if c == '-': ver[i] = False
            else: pal[i] = [int(c[k:k + 2], 16) for k in (0, 2, 4)]
    if len(puesto) < n: print(os.path.basename(ruta), 'zonas sin color:', sorted(set(range(1, n + 1)) - puesto))
    # sombra suave dentro de cada zona: más clara arriba a la izquierda, más oscura abajo a la derecha
    yy, xx = np.mgrid[:640, :640]; diag = (xx + yy).astype(float); luz = np.ones((640, 640))
    for i in range(1, n + 1):
        m = z == i; d = diag[m]
        if m.sum() > 1500: luz[m] = 1.05 - .15 * (d - d.min()) / max(np.ptp(d), 1)
    # el color y la zona se extienden por debajo de la línea
    zz = z.copy()
    for _ in range(14):
        for eje, p in ((0, 1), (0, -1), (1, 1), (1, -1)):
            v = np.roll(zz, p, eje); l2 = np.roll(luz, p, eje); h = (zz == 0) & (v != 0); zz[h] = v[h]; luz[h] = l2[h]
    vis = ver[zz] & (zz != 0); tinta = np.clip(g / 235., 0, 1)
    rgb = np.where(vis[..., None], np.clip(pal[zz] * luz[..., None], 0, 255) * tinta[..., None], 0)
    alfa = np.where(vis, 255, 255 * (1 - tinta))
    return Image.fromarray(np.dstack([rgb, alfa]).astype(np.uint8), 'RGBA')

if __name__ == '__main__':
    aqui = os.path.dirname(os.path.abspath(__file__)); spec = json.load(open(aqui + '/colores.json'))
    rutas = [r for h in json.load(open(aqui + '/hojas_color.json')).values() for r in h]
    rutas = [r for r in rutas if os.path.basename(r)[:-5] in spec]; os.makedirs('public/fichas/dibujos/color', exist_ok=True)
    ims = []
    for r in rutas:
        i = colorear(r, spec[os.path.basename(r)[:-5]]).resize((480, 480), Image.LANCZOS); i.save('public/fichas/dibujos/color/' + os.path.basename(r), quality=88, method=6); ims.append(i)
    if len(sys.argv) > 1:
        m = Image.new('RGB', (4 * 480, -(-len(ims) // 4) * 480), '#fff7e6')
        for k, i in enumerate(ims): m.paste(i, (k % 4 * 480, k // 4 * 480), i)
        m.save(sys.argv[1])
