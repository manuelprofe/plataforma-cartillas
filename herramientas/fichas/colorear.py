"""Colorea por código los dibujos propios (sin IA): color por zona según colores.jsonl (un dibujo por línea), líneas intactas y fondo transparente.
En colores.jsonl: "hex": "zonas o puntos x,y", "-" = transparente, "*" = color de lo demás, "cierra" = líneas invisibles que cierran una forma abierta.
Uso: python herramientas/fichas/colorear.py [muestra.png] [hojas...]  -> public/fichas/dibujos/color/<id>.webp"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from zonas import zonas

PALETA = dict(x.split(':') for x in """rojo:e5383b vino:b02a2e azul:2f9be6 marino:2f4b8f cielo:a9dcf5 verde:3bb273 hoja:5cb85c selva:3f8f46 amarillo:ffd23f sol:ffe27a naranja:ff8c2b
 morado:7b4fc9 lila:a98be6 rosa:f27c8d rosado:f27fb2 fucsia:d94f8a mejilla:f7a1a1 boca:b03a48 cafe:8a5a33 madera:b5713c arena:d9a066 crema:fff3d6 papel:fffdf5 hueso:f1e6cc blanco:ffffff
 gris:b8bcc4 claro:e3e8ee oscuro:4a4a52 teja:d8593b pared:ffe3a3 piel1:f0b98d piel2:c98a5e piel3:8d5a3b negro:2a1a12 castano:6b3f22 canas:d5d8de""".split())

def rgb(c):
    c = PALETA.get(c.strip(), c.strip()); return [int(c[k:k + 2], 16) for k in (0, 2, 4)]

def cerca(z, x, y):
    """La zona del punto, o la más cercana si el punto cayó en una línea."""
    for r in range(0, 14):
        v = z[max(0, y - r):y + r + 1, max(0, x - r):x + r + 1]; v = v[v > 0]
        if v.size: return int(np.bincount(v).argmax())
    return 0

def colorear(ruta, spec):
    """Números = zonas; "+1", "+2" = zonas nuevas al cerrar; "x,y" = un punto; "a-b" = varias seguidas."""
    g, z, base = zonas(ruta, spec.get('cierra', ()), spec.get('corta', ()))
    n = z.max(); pal = np.zeros((n + 2, 3)); ver = np.ones(n + 2, bool); ver[-1] = False; puesto = set()
    if spec.get('*') == '-': ver[1:n + 1] = False; puesto = set(range(1, n + 1))
    elif '*' in spec: pal[1:n + 1] = rgb(spec['*']); puesto = set(range(1, n + 1))
    for c, l in spec.items():
        if c in ('*', 'cierra', 'corta'): continue
        for t in l.split():
            if ',' in t: ii = [cerca(z, *map(int, t.split(',')))]
            elif t[0] == '+': ii = [base + int(t[1:])]
            elif '-' in t: u, v = map(int, t.split('-')); ii = range(u, v + 1)
            else: ii = [int(t)]
            for i in ii:
                if not 0 < i <= n: print('AVISO', os.path.basename(ruta), c, t, 'no es zona (hay', n, ')'); continue
                puesto.add(i); ver[i] = c != '-'
                if c != '-': pal[i] = rgb(c)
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
    color = np.where(vis[..., None], np.clip(pal[zz] * luz[..., None], 0, 255) * tinta[..., None], 0)
    alfa = np.where(vis, 255, 255 * (1 - tinta))
    return Image.fromarray(np.dstack([color, alfa]).astype(np.uint8), 'RGBA')

def una(t):
    r, e = t; i = colorear(r, e).resize((480, 480), Image.LANCZOS)
    i.save('public/fichas/dibujos/color/' + os.path.basename(r), quality=88, method=6); return i

if __name__ == '__main__':
    from multiprocessing import Pool
    aqui = os.path.dirname(os.path.abspath(__file__)); spec = {}
    for l in open(aqui + '/colores.jsonl', encoding='utf-8'):
        if l.strip(): spec.update(json.loads(l))
    hojas = json.load(open(aqui + '/hojas_color.json')); quiero = sys.argv[2:] or list(hojas)
    rutas = [r for h in quiero for r in hojas[h] if os.path.basename(r)[:-5] in spec]; os.makedirs('public/fichas/dibujos/color', exist_ok=True)
    with Pool(4) as p: ims = p.map(una, [(r, spec[os.path.basename(r)[:-5]]) for r in rutas])
    if len(sys.argv) > 1:
        t = 360; m = Image.new('RGB', (6 * t, -(-len(ims) // 6) * t), '#fff7e6')
        for k, i in enumerate(ims): i = i.resize((t, t)); m.paste(i, (k % 6 * t, k // 6 * t), i)
        m.save(sys.argv[1])
