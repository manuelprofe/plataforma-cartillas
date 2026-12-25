"""Vuelve transparente el blanco encerrado entre dos figuras (el fondo que el recorte no alcanza).
Uso: python abrir_huecos.py <dibujo a color .webp> "x,y x,y …" con las posiciones de 0 a 1 dentro del dibujo."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
f = Path(sys.argv[1]); im = Image.open(f).convert('RGBA'); a = np.array(im); h, w = a.shape[:2]
claro = (a[..., :3].min(2) > 226) & (a[..., 3] > 0); fuera = np.zeros((h, w), bool)
for s in sys.argv[2].split():
    x, y = (float(v) for v in s.split(',')); x0, y0 = int(x * w), int(y * h)
    if not claro[y0, x0]: print('  ahí no hay blanco:', s); continue
    pila = [(y0, x0)]; zona = np.zeros((h, w), bool); zona[y0, x0] = True
    while pila:
        j, i = pila.pop()
        for q, p in ((j + 1, i), (j - 1, i), (j, i + 1), (j, i - 1)):
            if 0 <= q < h and 0 <= p < w and claro[q, p] and not zona[q, p]: zona[q, p] = True; pila.append((q, p))
    parte = zona.mean() * 100
    if parte > 6: print(f'  zona demasiado grande ({parte:.1f} %), parece ropa:', s); continue
    fuera |= zona; print(f'  hueco de {parte:.2f} % en', s)
# Un punto más ancho y con el borde suave, para que no quede un filo blanco junto a la línea.
m = Image.fromarray((fuera * 255).astype('uint8')).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.7))
a[..., 3] = np.minimum(a[..., 3], 255 - np.array(m)); Image.fromarray(a).save(f, quality=86, method=4)
