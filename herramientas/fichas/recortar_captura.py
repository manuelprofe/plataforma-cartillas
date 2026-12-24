"""recorta.py <hoja.png> <columnas> <filas> <nombres,…> <salida> [color]  Saca cada dibujo de una hoja capturada."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ruta, cols, filas, nombres, salida = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4].split(','), sys.argv[5]
color = 'color' in sys.argv[6:]; CLAROS = {'postura-reflejada'}  # la imagen del espejo va en gris claro
im = Image.open(ruta).convert('RGB'); a = np.asarray(im).astype(int)
blanco = (a.min(2) > 244)
ys = np.where(blanco.mean(1) > .35)[0]; xs = np.where(blanco[ys[0]:ys[-1]].mean(0) > .35)[0]
im = im.crop((xs[0] + 3, ys[0] + 3, xs[-1] - 2, ys[-1] - 2)); W, H = im.size
g = np.asarray(im.convert('L')); tinta = (np.asarray(im).min(2) < 225) if color else g < 200
# une los trazos cercanos y asigna cada mancha a la casilla de su centro
m = Image.fromarray((tinta * 255).astype('uint8')).filter(ImageFilter.MaxFilter(9)); m = np.asarray(m) > 0
from collections import deque
et = np.zeros((H, W), int); n = 0; cajas = {}
for y0, x0 in zip(*np.where(m)):
    if et[y0, x0]: continue
    n += 1; q = deque([(y0, x0)]); et[y0, x0] = n; r = [x0, y0, x0, y0]
    while q:
        y, x = q.popleft(); r = [min(r[0], x), min(r[1], y), max(r[2], x), max(r[3], y)]
        for yy, xx in ((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
            if 0 <= yy < H and 0 <= xx < W and m[yy, xx] and not et[yy, xx]: et[yy, xx] = n; q.append((yy, xx))
    cx, cy = (r[0]+r[2])/2, (r[1]+r[3])/2; k = min(filas-1, int(cy/H*filas))*cols + min(cols-1, int(cx/W*cols))
    c = cajas.setdefault(k, [r[:], set()]); c[0] = [min(c[0][0], r[0]), min(c[0][1], r[1]), max(c[0][2], r[2]), max(c[0][3], r[3])]; c[1].add(n)
print('hoja', W, H, 'casillas', len(cajas))
arr = np.asarray(im)
for k, nombre in enumerate(nombres):
    if nombre == '-': continue
    (x0, y0, x1, y1), ids = cajas[k]
    sub = arr[y0:y1+1, x0:x1+1].copy(); otros = ~np.isin(et[y0:y1+1, x0:x1+1], [0, *ids]); sub[otros] = 255
    L = max(sub.shape[:2]) + 8; lienzo = Image.new('RGB', (L, L), 'white'); lienzo.paste(Image.fromarray(sub), ((L - sub.shape[1])//2, (L - sub.shape[0])//2))
    G = lienzo.resize((2560, 2560), Image.LANCZOS).filter(ImageFilter.GaussianBlur(2560 / L * .55))
    if color:
        s = G.resize((1280, 1280), Image.LANCZOS); f = s.copy(); marca = (255, 0, 254)
        for e in ((0, 0), (1279, 0), (0, 1279), (1279, 1279)): ImageDraw.floodfill(f, e, marca, thresh=46)
        fuera = (np.asarray(f) == marca).all(2); al = Image.fromarray(((~fuera) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.4))
        s.putalpha(al); s.resize((480, 480), Image.LANCZOS).save(f'{salida}/{nombre}.webp', quality=88, method=6)
    else:
        v = np.asarray(G.convert('L')).astype(float); lo, hi = (165, 222) if nombre in CLAROS else (105, 165); v = np.clip((v - lo) / (hi - lo), 0, 1) * 255
        Image.fromarray(v.astype('uint8')).resize((640, 640), Image.LANCZOS).convert('RGB').save(f'{salida}/{nombre}.webp', quality=85, method=6)
    print(nombre, x1 - x0, y1 - y0)
