#!/usr/bin/env python3
"""Hojas de trabajo de Artística: el dibujo grande sobre el que el niño traza, completa, cuenta o recorta.

Antes las fichas pedían «traza el camino en la cuadrícula» y la hoja solo traía dos íconos. Aquí cada ficha tiene su
dibujo (SVG de 240 × 104, media hoja carta), en línea negra para que se pinte y se fotocopie bien. Los letreros van en
trazos de Didact Gothic (letra-trazos.json), así salen iguales en cualquier aparato. La consigna, el guion y la clave
de cada ficha están en docs/pedagogia/materiales/artistica-<grado>.py.

Uso:  python -X utf8 herramientas/fichas_artistica.py            escribe public/cartillas/artistica-<g>/fichas/
      python -X utf8 herramientas/fichas_artistica.py --hoja X   además escribe X (html) con todas, para mirarlas
"""
import base64
import io
import json
import re
import sys
from math import cos, pi, sin
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageOps

import dibujos_artistica as da
from dibujos_artistica import D, POSES, RAIZ, T, C, G, L, P, R, estrella, flecha, n, nino

LETRA = json.loads((Path(__file__).parent / "letra-trazos.json").read_text(encoding="utf8"))
GUIA = "#9aa3ad"  # línea para repasar
SUAVE = "#c9ced6"
F = {}
POSES["venia"] = dict(h=(8.6, -15), cad=(-1.6, -10), cue=(4.4, -13.6), m=[(6.4, -9, 5.8, -4.6), (7.6, -9, 8.2, -4.8)], p=[(-2.2, -5, -2.4, 0), (1, -5, 1.6, 0)])
POSES["equis"] = dict(h=(0, -23), cad=(0, -10), m=[(-5, -20.5, -10, -27), (5, -20.5, 10, -27)], p=[(-4.6, -5, -9.4, 0), (4.6, -5, 9.4, 0)])


def ficha(clave, *partes):
    F[clave] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 104">{"".join(partes)}</svg>\n'


# ------------------------------------------------------------------ Ayudantes
def W(*f):
    """A línea negra: sin rellenos ni colores, para que los ponga el niño."""
    s = re.sub(r'fill="#(?!1f2430)[0-9a-fA-F]{3,6}"', 'fill="#fff"', "".join(f))
    return re.sub(r'stroke="#(?!1f2430|9aa3ad|c9ced6|fff\b)[0-9a-fA-F]{3,6}"', f'stroke="{T}"', s)


def I(nombre, x, y, s=36, blanco=True):
    """Un dibujo de dibujos_artistica.py, con la esquina en (x, y) y de lado s."""
    f = D[nombre].split('36 36">')[1].split("</svg>")[0]
    return G(f"translate({n(x)} {n(y)}) scale({n(s / 36)})", W(f) if blanco else f)


_DIBUJOS = {}


def recorte(nombre):
    """El dibujo de línea, recortado y con lo de afuera transparente: por dentro queda blanco y tapa lo que tenga detrás."""
    if nombre not in _DIBUJOS:
        r = next(p for p in (RAIZ / f"public/fichas/dibujos/{c}/{nombre}.webp" for c in ("objetos", "materiales")) if p.exists())
        im = ImageOps.expand(Image.open(r).convert("L"), 6, 255)
        im = im.crop(ImageChops.invert(im).point(lambda v: 255 if v > 24 else 0).getbbox())
        borde = ImageOps.expand(im.point(lambda v: 255 if v > 150 else 0), 1, 255)
        ImageDraw.floodfill(borde, (0, 0), 128)
        fuera = borde.crop((1, 1, borde.width - 1, borde.height - 1)).point(lambda v: 255 if v == 128 else 0)
        alfa = ImageChops.lighter(ImageChops.invert(fuera), ImageChops.invert(im))  # el borde suave de la línea se conserva
        _DIBUJOS[nombre] = Image.merge("LA", (im, alfa))
    return _DIBUJOS[nombre]


def O(nombre, x, y, s=36, espejo=False, alto=None):
    """Un dibujo de línea de public/fichas/dibujos centrado en un cuadro de lado s; con alto=h mide h y se apoya en y."""
    im = recorte(nombre)
    if espejo:
        im = ImageOps.mirror(im)
    k = alto / im.height if alto else s / max(im.size)
    a, h = im.width * k, im.height * k
    px, py = (x - a / 2, y - h) if alto else (x + (s - a) / 2, y + (s - h) / 2)
    im = im.copy()
    im.thumbnail((min(480, round(max(a, h) * 7)),) * 2, Image.LANCZOS)
    b = io.BytesIO()
    im.convert("RGBA").save(b, "WEBP", quality=72, method=6)
    return f'<image x="{n(px)}" y="{n(py)}" width="{n(a)}" height="{n(h)}" href="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"/>'


def t(x, y, texto, s=7, ancla="m", c=T):
    """Texto en trazos. ancla: m centrado, i desde la izquierda, d hasta la derecha."""
    ancho = sum(LETRA[k][0] for k in texto) * s
    x -= {"m": ancho / 2, "i": 0, "d": ancho}[ancla]
    r = []
    for k in texto:
        if LETRA[k][1]:
            r.append(f'<path transform="matrix({n(s)} 0 0 {n(-s)} {n(x)} {n(y)})" d="{LETRA[k][1]}"/>')
        x += LETRA[k][0] * s
    return f'<g fill="{c}">{"".join(r)}</g>'


def E(x, y, a, b, f="#fff", w=1.2, c=T):
    return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(a)}" ry="{n(b)}" fill="{f}" stroke="{c}" stroke-width="{n(w)}"/>'


def caja(x, y, a, h, rx=3, w=1.2):
    return R(x, y, a, h, "#fff", rx, w=w)


def casilla(x, y, a=14):
    return R(x, y, a, a, "#fff", 2, w=1.1)


def raya(x, y, a):
    return L(f"M{n(x)} {n(y)}h{n(a)}", GUIA, .9)


def punto(x, y, r=1.5):
    return C(x, y, r, T, None)


def guia(d, w=1.4):
    return L(d, GUIA, w, raya="3 2.8")


def corte(d):
    return L(d, T, 1, "#fff", raya="3 2")


def N(x, y, pose="pie", s=1.0, **k):
    return nino(x, y, pose, s, "#fff", "#fff", "#fff", "#fff", **k)


def golpes(x, y, k, r=4.4, paso=12, cols=9, f="#fff"):
    return "".join(C(x + (i % cols) * paso, y + (i // cols) * paso, r, f, w=1.1) for i in range(k))


def casa(x, y, s):
    return W(da.casa(x, y, s, w=1.2 / 1))


def arbol(x, y, s):
    return W(da.arbol(x, y, s, 1.2))


def gira(x, y, r=7, w=1.5):
    """Flecha de vuelta."""
    return L(f"M{n(x - r)} {n(y)}a{n(r)} {n(r)} 0 1 1 {n(r)} {n(r)}", T, w) + L(f"M{n(x + 3)} {n(y + r - 3)}l-3 3 3 3", T, w)


def cabeza(x, y, r, *cara):
    return E(x - r, y + 2, r * .16, r * .2) + E(x + r, y + 2, r * .16, r * .2) + C(x, y, r, w=1.4) + L(f"M{n(x - r * .94)} {n(y - r * .3)}Q{n(x - r * .5)} {n(y - r * .5)} {n(x - r * .3)} {n(y - r * .86)}Q{n(x)} {n(y - r * .4)} {n(x + r * .94)} {n(y - r * .3)}", T, 1.2) + "".join(cara)


def ojos(x, y, d=6, r=1.7):
    return punto(x - d, y, r) + punto(x + d, y, r)


def nube(x, y, s=1.0):
    return G(f"translate({n(x)} {n(y)}) scale({n(s)})", L("M8 14a6 6 0 0 1-1-11.9A8 8 0 0 1 22 0a6.5 6.5 0 0 1 2 14z", T, 1.2, "#fff"))


def sol(x, y, r):
    return "".join(L(f"M{n(x + (r + 2.4) * cos(a))} {n(y + (r + 2.4) * sin(a))}L{n(x + (r + 6) * cos(a))} {n(y + (r + 6) * sin(a))}", T, 1.2) for a in (i * pi / 4 for i in range(8))) + C(x, y, r)


def tabla(x, y, anchos, alto, filas, cab=0):
    """Rejilla de la tabla: anchos de columna, alto de fila y alto del encabezado."""
    a, h = sum(anchos), cab + alto * filas
    v, xs = "", x
    for w in anchos[:-1]:
        xs += w
        v += f"M{n(xs)} {n(y)}v{n(h)}"
    f = "".join(f"M{n(x)} {n(y + cab + alto * i)}h{n(a)}" for i in range(0 if cab else 1, filas))
    return R(x, y, a, h, "#fff", 1.5, w=1.2) + L(v + f, T, .8)


def malla(x, y, k, cols, filas, c=SUAVE, w=.8):
    return L("".join(f"M{n(x + k * i)} {n(y)}v{n(k * filas)}" for i in range(cols + 1)) + "".join(f"M{n(x)} {n(y + k * i)}h{n(k * cols)}" for i in range(filas + 1)), c, w)


def olas(x, y, k, paso=8):
    return L(f"M{n(x)} {n(y)}" + f"q{paso / 4} -2.4 {paso / 2} 0t{paso / 2} 0" * k, T, 1)


# ------------------------------------------------------------------ Transición
arandano = lambda x, y, r: C(x, y, r, w=1.4) + estrella(x, y - r * .4, r * .42, "#fff", w=1)  # noqa: E731
ficha("0/colores/1", O("banano", 6, 12, 74), O("manzana", 88, 14, 68), arandano(188, 70, 18), arandano(217, 64, 17), arandano(203, 40, 17), L("M204 22q6-15 22-13-2 14-22 13z", T, 1.3, "#fff"))
ALA = L("M123 46C130 8 178-4 192 16 202 40 162 60 123 55z", T, 1.5, "#fff") + L("M123 58C152 55 180 68 172 88 158 106 128 94 122 66z", T, 1.5, "#fff") + C(166, 28, 9) + C(142, 38, 5) + C(150, 78, 7)
ficha("0/colores/2", ALA, G("translate(240 0) scale(-1 1)", ALA), L("M118 34C113 20 105 13 97 12M122 34C127 20 135 13 143 12", T, 1.4), E(120, 56, 5.4, 24, w=1.5), C(120, 32, 6, w=1.5), ojos(120, 31, 2.2, 1))


def dedo(x, detras="", *cara):
    return detras + L(f"M{x - 22} 102V52a22 22 0 0 1 44 0V102z", T, 1.5, "#fff") + L(f"M{x - 22} 90h44", T, 1.1) + ojos(x, 50, 7.5, 2) + "".join(cara)


ficha("0/historias/1",
      dedo(44, E(33, 20, 6, 18) + E(55, 20, 6, 18) + E(33, 22, 2.6, 11, w=.9) + E(55, 22, 2.6, 11, w=.9), P([(41, 58), (47, 58), (44, 62)], T), L("M44 62v3m0 0q-4 4-8 1m8-1q4 4 8 1M26 58l-8-2M26 62l-8 2M62 58l8-2M62 62l8 2", T, 1.1)),
      dedo(120, L("M120 32q-3-14-11-18M120 32q0-14 1-22M120 32q4-12 12-16", T, 1.5) + L("M100 62q-20 2-22 28 16 0 24-10z", T, 1.4, "#fff") + L("M140 62q20 2 22 28-16 0-24-10z", T, 1.4, "#fff"), P([(112, 57), (128, 57), (120, 68)])),
      dedo(196, C(168, 52, 9) + C(224, 52, 9), L("M174 50q4-20 22-20t22 20q-10-2-16-12-10 10-28 12z", T, 1.3, "#fff"), L("M190 61q6 6 12 0", T, 1.4)))
ficha("0/historias/2", O("luna", 12, 4, 38), sol(31, 77, 13), punto(62, 24), punto(62, 78), punto(108, 24), punto(108, 78),
      caja(116, 2, 118, 46), casa(146, 44, 2.6), O("caminar", 180, 5, 40), caja(116, 55, 118, 47), O("dormir", 152, 58, 42))
ficha("0/lienzo/1", R(2, 2, 236, 100, "#fff", 2, w=2), L("M2 90h236", T, 1.1), C(26, 22, 11), P([(44, 90), (72, 34), (100, 90)]), P([(92, 90), (112, 52), (132, 90)]),
      R(140, 58, 30, 32, rx=.4), P([(134, 58), (155, 30), (176, 58)]), R(150, 72, 10, 18, rx=.4), R(182, 68, 22, 22, rx=.4), P([(178, 68), (193, 48), (208, 68)]),
      R(10, 62, 5, 28, rx=.4), C(12.5, 54, 11), R(220, 60, 5, 30, rx=.4), C(222.5, 50, 12), R(66, 80, 44, 10, rx=.4), R(74, 70, 24, 10, rx=.4), C(76, 93, 5), C(100, 93, 5))
espiral = lambda x, y: L(f"M{x} {y}q2-3 4 0t-4 4-6-5 7-7 8 6", T, 1.3)  # noqa: E731
ficha("0/lienzo/2", R(2, 2, 236, 100, "#fff", 5, w=2), R(24, 20, 192, 62, "#fff", 4, w=1.4), W(da.flor(13, 12, 8)), estrella(227, 12, 8, "#fff"), W(da.flor(227, 92, 8)), estrella(13, 92, 8, "#fff"), espiral(60, 9), C(100, 11, 4), espiral(150, 9), C(186, 11, 4), t(120, 97, "Mi portafolio", 11))
RUEDA = sorted(((120 + 58 * sin(i * pi / 4 + pi / 8), 66 - 20 * cos(i * pi / 4 + pi / 8)) for i in range(8)), key=lambda q: q[1])
ficha("0/rondas/1", f'<ellipse cx="120" cy="54" rx="112" ry="47" fill="none" stroke="{GUIA}" stroke-width="2.6" stroke-dasharray="4 4"/>', *[N(x, y, "cruz", 1.08, nina=i % 2 == 1) for i, (x, y) in enumerate(RUEDA)], estrella(8, 54, 7, "#fff"), flecha(5, 40, 12, 26, w=1.6))
PASOS = [lambda x: N(x, 60, "paso", 1.6) + flecha(x - 11, 78, x + 11, 78, w=2.4, p=5), lambda x: N(x, 60, "paso", 1.6, espejo=True) + flecha(x + 11, 78, x - 11, 78, w=2.4, p=5), lambda x: N(x, 60, "cruz", 1.5) + gira(x, 77, 7.5, 2.2)]
ficha("0/rondas/2", *[caja(2 + 39.8 * i, 8, 37, 86) + (PASOS[i % 3](20.5 + 39.8 * i) if i < 5 else t(20.5 + 39.8 * i, 60, "?", 26, c=GUIA)) for i in range(6)])
ANIM = ["perro", "pez", "conejo", "mariposa"]
SOMB = ["conejo", "mariposa", "perro", "pez"]
ficha("0/sombras/1", *[O(a, 10 + 61 * i, 0, 40) + punto(30 + 61 * i, 46) for i, a in enumerate(ANIM)], *[I(f"sombra-{a}", 10 + 61 * i, 64, 40, False) + punto(30 + 61 * i, 60) for i, a in enumerate(SOMB)])
ficha("0/sombras/2", O("feliz", 2, 2, 28), O("sorprendido", 122, 2, 28), cabeza(74, 58, 42), cabeza(194, 58, 42))
ficha("0/sonidos/1", *[O(a, 20 + 80 * (i % 3), 2 + 53 * (i // 3), 47) for i, a in enumerate(["tambor", "silencio", "campana", "maraca", "dormir", "guitarra"])])
ficha("0/sonidos/2", O("tambor", 34, 0, 60), O("maraca", 146, 0, 60), t(9, 78, "1", 11), t(9, 98, "2", 11), R(20, 66, 216, 15, rx=7.5), R(20, 86, 216, 15, rx=7.5))
ficha("0/texturas/1", *[O(a, 20 + 80 * (i % 3), 2 + 53 * (i // 3), 47) for i, a in enumerate(["huevo", "pina", "globo", "lena", "espejo", "ladrillos"])])
ficha("0/texturas/2", L("M2 94q14-5 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0", T, 1.4),
      *[L(f"M{x} {y + 13}V93M{x} 78q-12 0-13-11 13 0 13 11zM{x} 70q12 0 13-11-13 0-13 11z", T, 1.4, "none") + f'<circle cx="{x}" cy="{y}" r="13" fill="none" stroke="{GUIA}" stroke-width="1.4" stroke-dasharray="3 2.8"/>' for x, y in ((28, 24), (74, 34), (120, 20), (166, 34), (212, 24))])
ficha("0/trazos/1", R(2, 2, 236, 100, "#fff", 4, w=1.6), O("mano", 206, 6, 28))
ficha("0/trazos/2", O("pie", 2, 4, 34), O("pie", 2, 64, 34), L("M44 24C84-2 116 50 152 26T196 22", "#dde1e7", 11), L("M44 24C84-2 116 50 152 26T196 22", "#fff", 1, raya="4 4"), O("arbol", 200, 2, 40), guia("M44 84C84 58 116 110 152 86T196 82", 1.2), O("flor", 202, 62, 38))

# ------------------------------------------------------------------ Primero
ficha("1/cuerpo/1", L("M2 92L42 40 70 74 108 28 152 80 196 34 238 92z", SUAVE, 1.4), L("M2 101h236", T, 1.2), N(48, 100, "alto", 2.75), N(122, 100, "medio", 2.75, nina=True), N(186, 100, "bajo", 2.75))
ficha("1/cuerpo/2", N(26, 46, "equilibrio", 1.5), punto(50, 28, 2.2), punto(188, 28, 2.2), I("frailejon", 194, 2, 44), N(26, 101, "alto", 1.4), punto(50, 80, 2.2), punto(188, 80, 2.2), E(215, 80, 21, 11), olas(202, 78, 3), olas(206, 84, 2))
ficha("1/ecos/1", *[O("tambor", 4 + 80 * i, 4, 30) + golpes(42 + 80 * i, 13 if k > 3 else 19, k, 3.8, 11, 2 if k > 3 else 3) + caja(4 + 80 * i, 46, 72, 56) + O("oreja", 7 + 80 * i, 49, 13) for i, k in enumerate((3, 2, 4))])
ficha("1/ecos/2", *[caja(4, y, 80, 46) + O("tambor", 8, y + 8, 30) + golpes(48, y + 17, a, 4.4, 13, 3 if a < 4 else 2) + t(95, y + 29, "+", 20) + caja(106, y, 80, 46) + O("tambor", 110, y + 8, 30) + golpes(150, y + 17, b, 4.4, 13, 3) + t(197, y + 29, "=", 20) + casilla(207, y + 8, 30) for y, a, b in ((2, 2, 3), (56, 4, 2))])
TEJA = lambda x, y, k, a: L(f"M{n(x)} {n(y)}" + f"q{n(a / 2)} {n(a * .7)} {n(a)} 0" * k, T, 1.3)  # noqa: E731
ficha("1/lineas/1", R(26, 40, 188, 60, rx=.4, w=1.5), P([(12, 40), (34, 6), (206, 6), (228, 40)], w=1.5), TEJA(12, 40, 18, 12), TEJA(19, 29, 17, 11.9), TEJA(26, 18, 16, 11.75), L("M104 100V74a16 16 0 0 1 32 0V100M120 58v42", T, 1.4), *[R(x, 58, 26, 26, rx=.4, w=1.4) + L(f"M{x + 13} 58v26M{x} 71h26", T, 1.2) for x in (48, 166)], L("M4 100h232", T, 1.4))
ficha("1/lineas/2", R(2, 2, 236, 100, "none", 3, w=1.4), guia("M4 52L24 18 40 44 60 14 78 48", 1.8), punto(78, 48, 2), sol(214, 18, 8), L("M92 101C104 82 78 74 108 58M168 101C172 84 138 74 134 58", T, 1.4), casa(206, 90, 3.2))
ficha("1/mascaras/1", P([(32, 18), (48, 14), (36, 1)]), P([(98, 14), (114, 18), (110, 1)]), L("M30 18Q73 8 116 18 126 66 73 102 20 66 30 18z", T, 1.6, "#fff"), C(55, 38, 10), C(91, 38, 10), C(22, 62, 7), C(124, 62, 7), P([(73, 46), (64, 62), (82, 62)]), R(62.5, 72, 10, 10, rx=.4), R(73.5, 72, 10, 10, rx=.4),
      C(166, 19, 11), P([(166, 42), (155, 62), (177, 62)]), R(156, 77, 20, 20, rx=.4), *[t(191, y, "=", 14) + casilla(206, y - 14, 20) for y in (24, 58, 92)])
CORTINA = L("M2 8H40Q34 60 10 98H2z", T, 1.5, "#fff") + L("M14 14q2 40-6 70M26 14q0 36-14 66", T, 1)
ficha("1/mascaras/2", arbol(70, 86, 3.6), arbol(172, 86, 3.2), arbol(100, 86, 2.2), nube(112, 14, 1.2), nube(146, 24, .9), L("M2 86h236", T, 1.5), CORTINA, G("translate(240 0) scale(-1 1)", CORTINA), TEJA(2, 8, 16, 14.75), R(2, 2, 236, 6, rx=1, w=1.4), R(2, 2, 236, 100, "none", 3, w=1.6))
ficha("1/mimica/1", *[O(a, 18 + 80 * i, 0, 46) + punto(41 + 80 * i, 53, 2) for i, a in enumerate(("feliz", "enojado", "asustado"))], *[punto(41 + 80 * i, 68, 2) + caja(6 + 80 * i, 74, 70, 26, 6) + t(41 + 80 * i, 91, a, 13) for i, a in enumerate(("susto", "alegría", "rabia"))])
ficha("1/mimica/2", *[caja(3 + 80 * i, 2, 74, 78) + casilla(32 + 80 * i, 86, 16) for i in range(3)], I("siembra-2", 9, 6, 62), I("siembra-3", 81, 16, 56), O("mazorca", 124, 12, 30), I("siembra-1", 169, 6, 62))


def frail(x, y, et=3, s=1.0):
    h = "".join(G(f"translate(0 -30) rotate({a})", P([(-3.6, 0), (3.6, 0), (0, -20)], w=1.1)) for a in (-85, 85, -55, 55, -28, 28, 0)) if et > 1 else ""
    f = L("M-5-50l-3-11M5-50l3-11", T, 1.2) + C(-8, -64, 4.6) + C(8, -64, 4.6) if et > 2 else ""
    return G(f"translate({n(x)} {n(y)}) scale({n(s)})", R(-5, -31, 10, 31, rx=.6, w=1.3), f, h)


ficha("1/pasos/1", *[caja(3 + 59.5 * i, 2, 55, 100) + L(f"M{8 + 59.5 * i} 92h45", T, 1.1) for i in range(4)], *[frail(30.5 + 59.5 * i, 92, i + 1, .98) + t(11 + 59.5 * i, 15, str(i + 1), 12) for i in range(3)], O("lapiz", 184, 5, 14))


def condor(x, y, s, alas=True):
    a = P([(5, -8), (40, -26), (9, 8)], w=1.3) + G("scale(-1 1)", P([(5, -8), (40, -26), (9, 8)], w=1.3)) if alas else ""
    return G(f"translate({n(x)} {n(y)}) scale({n(s)})", a, P([(0, 12), (-9, 30), (9, 30)], w=1.3), E(0, 2, 9, 15, w=1.3), C(0, -18, 7, w=1.3), P([(-2.4, -17), (2.4, -17), (0, -10)], w=1), ojos(0, -20, 2.6, .9))


ficha("1/pasos/2", caja(3, 12, 82, 70), condor(44, 44, .84), t(44, 98, "Así", 9), condor(164, 50, 1.4, False), punto(171, 39, 2), punto(177, 61, 2), punto(157, 39, 2), punto(151, 61, 2), L("M92 101h146", SUAVE, 1.2))
ficha("1/pulso/1", guia("M4 52C34 30 34 74 64 52S94 74 124 52 154 74 184 52 214 74 238 52", 1.2), *[(O("pie", 2 + 60 * i, 14, 36) + t(20 + 60 * i, 78, "1", 20) + O("aplaudir", 35 + 60 * i, 26, 22) + t(46 + 60 * i, 76, "2", 13)) for i in range(4)])
ficha("1/pulso/2", O("guitarra", 0, 2, 46), R(56, 10, 180, 30, rx=15), punto(68, 25, 2), punto(224, 25, 2), O("guacharaca", 0, 56, 46), R(56, 64, 180, 30, rx=15), L("M70 74v10M79 74v10", GUIA, 1.8))
ficha("1/volumen/1", corte("M6 30h66v66H6z"), corte("M80 82L122 22 164 82z"), corte("M172 48h20v40h-20z"), O("tijeras", 78, 2, 22), caja(200, 26, 38, 54), casa(219, 72, 2.7), t(219, 94, "Así", 9))
ficha("1/volumen/2", R(2, 2, 148, 100, "#fff", 2, w=1.8), sol(24, 20, 8), L("M2 62L34 28 62 60 96 24 150 66", T, 1.4), L("M2 78q38-12 74-4t74-4", T, 1.3), casa(94, 72, 2.2), corte("M156 34h38v68h-38z"), arbol(175, 98, 4.6), corte("M200 34h38v68h-38z"), arbol(219, 98, 4.6), O("tijeras", 158, 4, 26))

# ------------------------------------------------------------------ Segundo
ficha("2/compases/1", t(2, 18, "2 tiempos", 8, "i"), t(2, 70, "3 tiempos", 8, "i"), L("M2 36h236M2 88h236", T, 1.1), L("".join(f"M{x} 24v24" for x in (2, 61, 120, 179, 238)) + "".join(f"M{x} 76v24" for x in (2, 80.7, 159.3, 238)), T, 1.8),
      *[C(18 + 59 * m + 27 * i, 36, 7) for m in range(4) for i in range(2)], *[C(17 + 78.7 * m + 23 * i, 88, 7) for m in range(3) for i in range(3)])
ficha("2/compases/2", *[caja(3, y, 62, 30) + golpes(20 if a < 3 else 14, y + 15, a, 6, 20) + caja(71, y, 62, 30) + golpes(88 if b < 3 else 82, y + 15, b, 6, 20) + t(170, y + 21, f"{a} + {b} =", 17) + casilla(206, y, 30) for y, a, b in ((1, 2, 2), (37, 3, 3), (73, 2, 3))])
SENAS = [(1, 0), (1, 0), (0, -1), (0, -1), (1, 0), (0, -1)]
ficha("2/danza/1", *[caja(2 + 40 * i, 1, 35, 20) + t(10 + 40 * i, 15, str(i + 1), 10) + flecha(24 + 40 * i - 7 * dx, 11 - 7 * dy, 24 + 40 * i + 7 * dx, 11 + 7 * dy, w=2, p=4.4) for i, (dx, dy) in enumerate(SENAS)], malla(6, 26, 19, 12, 4, T, .9), N(15.5, 101, "pie", .62), O("flor", 65, 27.5, 16), O("estrella", 122, 46.5, 16), O("sol", 27, 27.5, 16), O("luna", 179, 84.5, 16), O("casa", 141, 27.5, 16))
par = lambda x, y, pose, s, **k: N(x - 9 * s, y, pose, s, **k) + N(x + 9 * s, y, pose, s, nina=True, **k)  # noqa: E731
ficha("2/danza/2", t(120, 11, "Primero avanzan, después retroceden,", 10), t(120, 23, "luego giran y al final hacen la venia.", 10), *[caja(3 + 59.5 * i, 30, 55, 54) + casilla(23 + 59.5 * i, 88, 15) for i in range(4)],
      par(30.5, 68, "guia", 1.0), gira(30.5, 74, 6, 1.7), N(82, 78, "venia", 1.35), N(98, 78, "venia", 1.35, espejo=True, nina=True), par(149.5, 66, "paso", 1.0), flecha(138, 76, 161, 76, w=2.2, p=4.6), par(209, 66, "paso", 1.0, espejo=True), flecha(221, 76, 197, 76, w=2.2, p=4.6))
ficha("2/duraciones/1", *[caja(2 + 80 * (i % 3), 2 + 52 * (i // 3), 76, 48) + t(12 + 80 * (i % 3), 16 + 52 * (i // 3), str(i + 1), 12) + L(f"M{14 + 80 * (i % 3)} {38 + 52 * (i // 3)}h52", SUAVE, 1) for i in range(6)])
barra = lambda x, y, k, v=False: "".join(R(x + 26 * i, y, 26, 18, "#fff" if v else "#d9dee5", 1.5, w=1.1) for i in range(k)) if not v else L(f"M{x} {y}h{26 * k}v18h-{26 * k}z", T, 1.1, raya="3 2.4")  # noqa: E731
ficha("2/duraciones/2", I("nota-negra", 14, -1, 36), I("nota-silencio", 14, 34, 36), I("nota-blanca", 14, 69, 36), *[punto(62, y, 2) + punto(112, y, 2) for y in (17, 52, 87)], barra(122, 8, 2), t(180, 21, "2 tiempos", 10, "i"), barra(122, 43, 1, True), t(154, 56, "1 tiempo callado", 10, "i"), barra(122, 78, 1), t(154, 91, "1 tiempo", 10, "i"))
ficha("2/escenarios/1", R(2, 2, 138, 100, "#fff", 2, w=1.8), sol(22, 20, 7), L("M2 58L36 22 64 54 96 20 140 60", T, 1.4), L("M2 72q34-10 68-4t70-4", T, 1.3), corte("M146 38h52v64h-52z"), I("bahareque", 147, 48, 50), corte("M204 38h34v64h-34z"), N(221, 99, "pie", 1.9), O("tijeras", 150, 6, 26))
ficha("2/escenarios/2", R(10, 36, 76, 64, rx=.4, w=1.5), P([(2, 38), (48, 4), (94, 38)], w=1.5), R(36, 58, 24, 42, rx=.4, w=1.4), punto(55, 80), L("M2 101h236", T, 1.3), N(136, 100, "pie", 3.3), N(178, 100, "pie", .46), N(212, 100, "pie", 1.3))
ficha("2/historias/1", *[t(40 + 80 * i, 10, a, 9.5) + caja(3 + 80 * i, 15, 74, 70) + raya(5 + 80 * i, 98, 70) for i, a in enumerate(("Inicio", "Sorpresa", "Final"))])
ficha("2/historias/2", O("lluvia", 12, 0, 33), O("viento", 12, 36, 33), I("siembra-1", 10, 68, 37), *[punto(60, y, 2) + punto(176, y, 2) for y in (17, 52, 87)], O("cometa", 192, 0, 33), I("siembra-3", 190, 33, 37), O("paraguas", 192, 71, 33), t(118, 10, "¿Qué pasa después?", 9))
ficha("2/mosaicos/1", *[R(24 + 24 * c, 4 + 24 * f, 24, 24, rx=0, w=1.3) + ("" if (c + f) % 2 else L(f"M{24 + 24 * c} {(28 if (c // 2 + f) % 2 else 4) + 24 * f}l24 {-24 if (c // 2 + f) % 2 else 24}", T, 1.3)) for f in range(4) for c in range(8)])
ficha("2/mosaicos/2", O("sol", 0, 8, 38), O("copo-de-nieve", 1, 60, 36), *[R(44 + 32 * i, 10 + 52 * f, 32, 32, rx=0, w=1.4) + P([(60 + 32 * i, 10 + 52 * f), (76 + 32 * i, 26 + 52 * f), (60 + 32 * i, 42 + 52 * f), (44 + 32 * i, 26 + 52 * f)], w=1.3) + C(60 + 32 * i, 26 + 52 * f, 7) for f in range(2) for i in range(6)])
clave = lambda x, *q: "".join(C(x + 6, 14 + 25 * i, 6.5) + t(x + 17, 18 + 25 * i, a, 11, "i") for i, a in enumerate(q))  # noqa: E731
ficha("2/pintura/1", R(2, 2, 172, 100, "#fff", 2, w=1.6), t(130, 16, "2 + 3", 10), P([(2, 70), (52, 26), (102, 70)], w=1.4), t(52, 56, "4 + 4", 10), P([(76, 70), (122, 30), (174, 68), (174, 70)], w=1.4), t(126, 58, "6 + 2", 10), C(28, 21, 15, w=1.4), t(28, 25, "7 + 3", 9), L("M2 70h172", T, 1.4), t(34, 92, "5 + 3", 10), E(92, 87, 27, 11, w=1.4), t(92, 91, "1 + 4", 10), L("M150 101V92", T, 1.4), C(150, 82, 14, w=1.4), t(150, 86, "9 + 3", 9), clave(182, "5 azul", "8 verde", "10 amarillo", "12 rojo"))
ALITA = L("M0 0C6-22 32-22 30-6 28 6 12 6 0 2zM0 4C12 6 26 12 20 22 12 30 0 18 0 8z", T, 1.4, "#fff")
ficha("2/pintura/2", R(2, 2, 172, 100, "#fff", 2, w=1.6), L("M54 58V101", T, 1.6), L("M54 94q-34 0-36-18 32-4 36 18zM54 94q34 0 38-18-34-4-38 18z", T, 1.4, "#fff"), t(35, 89, "12 − 5", 7.5), t(74, 89, "10 − 3", 7.5),
      *[C(54 + 23 * sin(i * 2 * pi / 5), 38 - 23 * cos(i * 2 * pi / 5), 13.4, w=1.4) + t(54 + 24 * sin(i * 2 * pi / 5), 41 - 24 * cos(i * 2 * pi / 5), q, 7.5) for i, q in enumerate(("10 − 4", "9 − 3", "8 − 2", "7 − 1", "12 − 6"))], C(54, 38, 11.5, w=1.4), t(54, 41, "9 − 5", 7.5),
      G("translate(134 46) scale(1.15)", ALITA, G("scale(-1 1)", ALITA)), E(134, 52, 2.4, 14), L("M133 38q-3-8-9-10M135 38q3-8 9-10", T, 1.1), t(152, 39, "8 − 5", 7.5), t(116, 39, "7 − 4", 7.5), t(146, 64, "9 − 6", 7), t(122, 64, "5 − 2", 7), clave(182, "3 azul", "4 amarillo", "6 rojo", "7 verde"))
perro_ = lambda x, y, et: G(f"translate({x} {y})", *([P([(0, -24), (24, 0), (0, 24), (-24, 0)], w=1.4), guia("M-24 0h48", 1.2), L("M14-22q10 8 4 18m-3-3l3 4 4-3", T, 1.3)] if et == 1 else [P([(-24, -12), (24, -12), (0, 14)], w=1.4)] + ([] if et == 2 else [P([(-24, -12), (-9, -12), (-20, 9)], w=1.4), P([(24, -12), (9, -12), (20, 9)], w=1.4)]) + ([guia("M-9-12L-15 0M9-12L15 0", 1.2), L("M-20-20q-8 4-8 12m-3-3l3 4 3-4M20-20q8 4 8 12m-3-3l3 4 3-4", T, 1.2)] if et == 2 else []) + ([ojos(0, -4, 5, 1.8), E(0, 6, 3, 2, T)] if et == 4 else [])))  # noqa: E731
ficha("2/pliegues/1", *[caja(3 + 59.5 * i, 4, 55, 72) + casilla(22.5 + 59.5 * i, 82, 16) + perro_(30.5 + 59.5 * i, 41, e) for i, e in enumerate((3, 1, 4, 2))])
ficha("2/pliegues/2", P([(26, 40), (54, 14), (130, 14), (102, 40)], w=1.6), P([(102, 40), (130, 14), (130, 68), (102, 96)], w=1.6), R(26, 40, 76, 56, rx=0, w=1.6), *[I(d, 156, -2 + 35 * i, 34, True) + t(194, 19 + 35 * i, a, 11, "i") for i, (d, a) in enumerate((("cubo-cara", "cara"), ("cubo-arista", "arista"), ("cubo-vertice", "vértice")))])

# ------------------------------------------------------------------ Tercero
tarima = lambda x, y=2, a=74, h=80: caja(x, y, a, h, 4, 1.4)  # noqa: E731
ficha("3/bailes/1", *[tarima(3 + 80 * i) + t(40 + 80 * i, 97, a, 11) for i, a in enumerate(("Círculo", "Serpentina", "Cruce"))], f'<circle cx="40" cy="42" r="28" fill="none" stroke="{GUIA}" stroke-width="2" stroke-dasharray="4 3.4"/>', C(40, 14, 3.6, T), guia("M120 76C86 66 88 54 120 48S154 28 120 12", 2), C(120, 76, 3.6, T), guia("M174 12L226 72M226 12L174 72", 2), C(174, 12, 3.6, T), C(226, 12, 3.6, T))
ficha("3/bailes/2", *[tarima(3 + 80 * i) + raya(8 + 80 * i, 98, 64) for i in range(3)], *[C(40 + 27 * sin(i * pi / 4), 42 - 27 * cos(i * pi / 4), 3.6) for i in range(8)], *[C(92 + 14 * i, 70 - 14 * i, 3.6) for i in range(5)], *[C(200 + 26 * a, 42 + 26 * b, 3.6) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
ficha("3/cualidades/1", tabla(2, 2, [56] + [30] * 6, 20.5, 4, 18), *[t(73 + 30 * i, 14.5, a, 8.5) for i, a in enumerate(("grave", "agudo", "fuerte", "suave", "largo", "corto"))], t(30, 14.5, "¿Cómo suena?", 7.5), *[t(30, 34 + 20.5 * i, f"Sonido {i + 1}", 9) for i in range(4)])
ficha("3/cualidades/2", O("tambor", 24, 0, 33), O("maraca", 24, 36, 33), O("guacharaca", 24, 71, 33), *[punto(72, y, 2) + punto(166, y, 2) for y in (17, 52, 87)], O("grillo", 182, 0, 33), I("relampago-catatumbo", 180, 34, 36), O("lluvia", 182, 71, 33))
cuatro = lambda x, y, k: "".join(R(x + 19 * i, y, 19, 18, "#d9dee5" if i < k else "#fff", 0, w=1.1) for i in range(4))  # noqa: E731
ficha("3/fracciones/1", I("nota-blanca", 12, -1, 36), I("nota-negra", 12, 34, 36), I("nota-redonda", 12, 69, 36), *[punto(58, y, 2) + punto(100, y, 2) for y in (17, 52, 87)], cuatro(110, 8, 1), t(192, 21, "1 tiempo", 10, "i"), cuatro(110, 43, 4), t(192, 56, "4 tiempos", 10, "i"), cuatro(110, 78, 2), t(192, 91, "2 tiempos", 10, "i"))
NOTA = lambda x, y, vacia=False: G(f"translate({n(x)} {n(y)})", f'<ellipse cx="0" cy="0" rx="4.6" ry="3.4" transform="rotate(-22)" fill="{"#fff" if vacia else T}" stroke="{T}" stroke-width="1.5"/>', L("M4.4-1.4V-22", T, 1.5))  # noqa: E731
CORCH = lambda x, y: NOTA(x, y) + NOTA(x + 11, y) + L(f"M{n(x + 4.4)} {n(y - 22)}h11", T, 3)  # noqa: E731
compas = lambda x, a, y=60: L(f"M{x} {y}h{a}", T, 1.1) + L(f"M{x} {y - 14}v28M{x + a} {y - 14}v28", T, 1.8)  # noqa: E731
ficha("3/fracciones/2", *[compas(4 + 79 * i, 74) + t(41 + 79 * i, 24, "4 tiempos", 10) + "".join(R(8 + 79 * i + 16.5 * k, 86, 16.5, 8, rx=0, w=.8) for k in range(4)) for i in range(3)], NOTA(16, 60, True), NOTA(95, 60), NOTA(111, 60), NOTA(174, 60, True), NOTA(207, 60))
ficha("3/geometriacorporal/1", N(44, 88, "triangulo", 3), punto(44, 7, 2.4), punto(18, 88, 2.4), punto(70, 88, 2.4), N(128, 88, "equis", 2.75), *[punto(128 + a, b, 2.4) for a, b in ((-28, 13), (28, 13), (26, 89), (-26, 89))], caja(172, 4, 64, 84), t(204, 16, "Tu postura", 9), raya(12, 102, 64), raya(96, 102, 64), raya(172, 102, 64))
espejo = lambda x: guia(f"M{x} 6v78", 1.4)  # noqa: E731
ficha("3/geometriacorporal/2", *[caja(3 + 59.5 * i, 2, 55, 86) + espejo(30.5 + 59.5 * i) + t(30.5 + 59.5 * i, 101, str(i + 1), 11) for i in range(4)], N(17, 76, "equilibrio", 1.3), N(44, 76, "equilibrio", 1.3, espejo=True), N(76.5, 76, "alto", 1.3), N(103.5, 76, "medio", 1.3), N(136, 76, "guia", 1.3), N(163, 76, "guia", 1.3), N(195.5, 76, "guia", 1.3), N(222.5, 76, "guia", 1.3, espejo=True))
rueda = lambda x: C(x, 52, 48, w=1.6) + guia(f"M{x} 4v96M{x - 48} 52h96", 1.2)  # noqa: E731
ficha("3/mandalas/1", rueda(62), rueda(178), P([(66, 48), (66, 26), (88, 48)]), C(86, 28, 7), L("M65 17q10 0 9-9M97 49q0-10 9-9", T, 1.3), L("M181 49q2-26 26-26 0 24-26 26z", T, 1.4, "#fff"), C(186, 17, 4.6), C(213, 44, 4.6), estrella(204, 18, 5, "#fff", w=1))
an = lambda k, f, d=0: "".join(G(f"translate(120 52) rotate({n(360 / k * i + d)})", f) for i in range(k))  # noqa: E731
ficha("3/mandalas/2", C(120, 52, 50, w=1.6), an(16, C(0, -44.6, 4)), C(120, 52, 39, w=1.3), an(8, P([(-9, -29), (9, -29), (0, -39)], w=1.2), 22.5), an(8, L("M0-9Q12-22 0-37Q-12-22 0-9z", T, 1.3, "#fff")), an(8, C(0, -24, 2.4, w=1)), C(120, 52, 10, w=1.4), C(120, 52, 4.4), t(28, 40, "Primero", 9), t(28, 52, "el centro", 9), flecha(52, 48, 66, 50, GUIA, 1.4), t(212, 40, "Al final", 9), t(212, 52, "el borde", 9), flecha(188, 48, 174, 50, GUIA, 1.4))
ficha("3/paisaje/1", t(16, 22, "fondo", 9), t(16, 56, "mitad", 9), t(16, 90, "cerca", 9), R(36, 2, 202, 100, "#fff", 2, w=1.6), guia("M36 38h202", 1.4), guia("M36 70h202", 1))
ficha("3/paisaje/2", R(2, 2, 236, 100, "#fff", 2, w=1.6), sol(196, 18, 8), L("M2 44L40 20 74 42 112 12 152 42 184 26 238 46", T, 1.4), L("M2 58Q40 34 84 52T170 50 238 56", T, 1.4), L("M116 52Q96 66 126 76T92 102M130 52Q116 64 152 76T146 102", T, 1.3), casa(182, 76, 2.8), R(22, 50, 14, 52, rx=2, w=1.6), L("M29 60C-6 62-2 24 14 22 14 4 48 2 52 18 72 20 72 56 44 56 42 62 34 62 29 60z", T, 1.6, "#fff"), L("M66 102l4-10 4 10M80 102l3-8 4 8M206 102l4-9 4 9M220 102l4-11 4 11", T, 1.3))
canoa = lambda x, y, s=1: G(f"translate({x} {y}) scale({s})", N(0, 3, "habla", .72), L("M-18 0q18 13 36 0-4 13-18 13t-18-13z", T, 1.3, "#fff"), olas(-24, 16, 6))  # noqa: E731
RAYO = L("M0 0l-6 14h6l-5 15 14-19h-7l5-10z", T, 1.2, "#fff")
ficha("3/papel/1", *[caja(3 + 59.5 * i, 2, 55, 58) + casilla(3 + 59.5 * i, 65, 14) + raya(22 + 59.5 * i, 78, 36) + raya(3 + 59.5 * i, 90, 55) + raya(3 + 59.5 * i, 101, 55) for i in range(4)],
      nube(8, 6, .9), G("translate(24 20) scale(.8)", RAYO), G("translate(46 10) scale(.9)", RAYO), canoa(31, 42, .8), O("sol", 68, 5, 16), canoa(90, 42, .9), casa(140, 50, 2.2), N(160, 50, "alto", 1), N(170, 50, "alto", .8, nina=True), R(182, 3, 54, 56, "#8f97a3", 2.6, None), O("luna", 212, 6, 14), canoa(209, 42, .8))
ficha("3/papel/2", *[caja(3 + 59.5 * i, 6, 55, 74) + t(30.5 + 59.5 * i, 96, str(i + 1), 12) for i in range(4)], L("M3 40L18 20 30 36 42 16 58 38M3 56q14-6 28 0t27 0", T, 1.2), canoa(30, 62, .5), arbol(12, 56, 1.4), cabeza(90, 46, 21, ojos(90, 45, 8, 2.4), E(90, 57, 4, 5)),
      L("M122 62h55", T, 1.2), casa(134, 62, 1.5), casa(152, 62, 1.8), arbol(169, 62, 1.7), sol(166, 18, 4), N(143, 72, "pie", .4), cabeza(209, 46, 21, ojos(209, 45, 8, 2.4), L("M200 53q9 9 18 0", T, 1.6)))
ficha("3/volumen/1", L("M2 92h236", T, 1.3), C(46, 60, 32, w=1.6), P([(96, 52), (110, 38), (148, 38), (134, 52)], w=1.5), P([(134, 52), (148, 38), (148, 78), (134, 92)], w=1.5), R(96, 52, 38, 40, rx=0, w=1.5), L("M166 40v46q0 7 17 7t17-7V40", T, 1.5, "#fff"), E(183, 40, 17, 6, w=1.5), f'<circle cx="222" cy="17" r="13" fill="none" stroke="{GUIA}" stroke-width="1.4" stroke-dasharray="3 2.8"/>')
renglones = lambda x, y, a, *q, paso=22, s=11: "".join(t(x, y + paso * i, k, s, "i") + raya(x + sum(LETRA[c][0] for c in k) * s + 4, y + 1 + paso * i, a - sum(LETRA[c][0] for c in k) * s - 4) for i, k in enumerate(q))  # noqa: E731
ficha("3/volumen/2", R(2, 2, 104, 100, "#fff", 2, w=2), R(8, 8, 92, 88, "#fff", 1, w=1), renglones(116, 16, 122, "Título:", "Autor:", "Fecha:"), t(116, 80, "Lenguaje:", 11, "i"), *[R(x, y, 7, 7, rx=1, w=1) + t(x + 10, y + 6.4, a, 9, "i") for x, y, a in ((166, 72, "Plástica"), (206, 72, "Música"), (166, 88, "Danza"), (206, 88, "Teatro"))])

# ------------------------------------------------------------------ Cuarto
ficha("4/arquitectura/1", malla(4, 2, 8, 29, 11), P([(44, 34), (60, 10), (180, 10), (196, 34)], w=1.6), L("M52 34v56h136V34", T, 1.6), L("M4 90h232", T, 1.6), t(120, 102, "1 cuadro = 50 cm", 9))
ficha("4/arquitectura/2", corte("M62 34L58 30V12L62 8H96L100 12V30L96 34H154V68H96L100 72V90L96 94H62L58 90V72L62 68H38V34zM38 34l-7 4v26l7 4z") + L("M38 34v34M62 34h34v34H62zM120 34v34M62 8v26M96 8v26M62 68v26M96 68v26", T, 1.2),
      R(73, 50, 12, 18, rx=.4, w=1.1), R(102, 44, 12, 11, rx=.4, w=1.1), R(44, 44, 12, 11, rx=.4, w=1.1), R(131, 44, 12, 11, rx=.4, w=1.1), O("tijeras", 4, 6, 22), t(166, 26, "Recorta", 9, "i"), L("M206 23h28", T, 1.2, raya="3 2"), t(166, 44, "Dobla", 9, "i"), L("M206 41h28", T, 1.4), P([(172, 72), (190, 60), (228, 60), (210, 72)], w=1.3), P([(210, 72), (228, 60), (228, 86), (210, 98)], w=1.3), R(172, 72, 38, 26, rx=0, w=1.3), R(185, 82, 10, 16, rx=.4, w=1))
ficha("4/baldosas/1", malla(6, 6, 23, 4, 4, T, 1.3), t(114, 26, "Área:", 12, "i"), raya(144, 27, 26), t(174, 26, "cuadritos", 12, "i"), t(114, 56, "¿Cómo organizaste los colores?", 9, "i"), raya(114, 74, 122), raya(114, 92, 122))
ficha("4/baldosas/2", malla(6, 7, 14, 10, 6, SUAVE, 1), *[P([(6 + 14 * c, 21 + 14 * f), (20 + 14 * c, 21 + 14 * f), (6 + 14 * c + (14 if (c + f) % 2 else 0), 7 + 14 * f)], w=1.1) for c, f in ((1, 1), (2, 1), (7, 1), (8, 1), (1, 4), (2, 4), (7, 4), (8, 4), (4, 2), (5, 2), (4, 3), (5, 3))], R(6, 7, 140, 84, "none", 0, w=3), t(158, 32, "Perímetro:", 12, "i"), raya(158, 54, 40), t(202, 53, "lados", 11, "i"), t(158, 82, "Triángulos:", 12, "i"), raya(214, 83, 22))
ficha("4/mitos/1", caja(2, 2, 78, 100), t(41, 15, "El problema", 10), *[raya(8, 34 + 15 * i, 66) for i in range(5)], flecha(83, 40, 95, 28, w=1.8, p=4), flecha(83, 64, 95, 76, w=1.8, p=4), caja(98, 2, 140, 48), t(103, 13, "Camino 1", 9, "i"), caja(98, 54, 140, 48), t(103, 65, "Camino 2", 9, "i"))
ficha("4/mitos/2", t(39, 11, "Así terminaba", 10), caja(2, 17, 74, 58), flecha(80, 46, 94, 46, w=2.2, p=5), t(168, 11, "Así termina ahora", 10), caja(98, 17, 140, 66), t(2, 99, "La idea fue:", 9.5, "i"), raya(56, 100, 182))
SON = {1: lambda: R(-20, -20, 40, 40, rx=0, w=1.4) + guia("M-10-20v40M0-20v40M10-20v40", 1.1), 2: lambda: P([(-20, -8), (-8, -20), (20, -20), (20, 8), (8, 20), (-20, 20)], w=1.4) + L("M-20-8h12v-12M20 8H8v12", T, 1.1) + guia("M-10-6v26M10-20v26", 1.1),
       3: lambda: R(-10, -20, 20, 40, rx=0, w=1.4) + L("M0-20v40", T, 1.1) + guia("M-10 0L10-20M-10 20L10 0", 1.1), 4: lambda: P([(-21, 10), (-1, 10), (21, -12), (1, -12)], w=1.4) + L("M-1 10L1-12M-10-1", T, 1.1)}
ficha("4/origami/1", *[caja(3 + 59.5 * i, 4, 55, 72) + casilla(22.5 + 59.5 * i, 82, 16) + G(f"translate({30.5 + 59.5 * i} 40)", SON[e]()) for i, e in enumerate((2, 4, 1, 3))])
punta = lambda r, a, k: P([(0, 0), (r * a * sin(pi / k), -r * a * cos(pi / k)), (0, -r), (-r * a * sin(pi / k), -r * a * cos(pi / k))], w=1.4) + L(f"M0 0V{-r}", T, .9)  # noqa: E731
ficha("4/origami/2", *[G(f"translate(62 52) rotate({45 * i})", punta(50, .52, 8)) for i in range(8)], *[G(f"translate(180 52) rotate({60 * i})", punta(50, .62, 6)) for i in range(6)])
ficha("4/perspectiva/1", L("M2 46h236", GUIA, 1.2), C(120, 46, 2.4, T), t(120, 38, "punto de fuga", 8), L("M14 6V98M226 6V98", T, 1.8), *[punto(x, y, 2) for x in (14, 226) for y in (6, 24, 72, 98)], punto(78, 101, 2), punto(162, 101, 2), t(20, 18, "techo", 8, "i"), t(20, 92, "andén", 8, "i"), t(220, 18, "techo", 8, "d"), t(220, 92, "andén", 8, "d"))
ficha("4/perspectiva/2", L("M2 40h236", T, 1.2), L("M150 40L92 102M150 40L212 102", T, 1.5), guia("M150 40L150 52M150 60L150 74M150 84L150 101", 2), guia("M150 40L10 2M150 40L10 96", 1.2), *[punto(x, 40 + (150 - x) * .4, 2) for x in (34, 84, 116)], L("M176 40l16-18 14 12 14-16 18 22", T, 1.3))
capa = lambda y, cada: L(f"M14 {y}h220", T, 1.2) + "".join(C(24 + 18 * i, y, 6.4 if i % cada == 0 else 1.4, "#fff" if i % cada == 0 else T, w=1.2) for i in range(12))  # noqa: E731
ficha("4/polirritmia/1", L("M14 12v66M124 12v66M234 12v66", GUIA, 1.4), capa(26, 3), capa(62, 2), *[t(24 + 18 * i, 98, str(i % 6 + 1), 11) for i in range(12)], *[guia(f"M{24 + 18 * i} 34v20M{24 + 18 * i} 70v16", .8) for i in range(12)])
ficha("4/polirritmia/2", tabla(2, 10, [44] + [16] * 12, 28, 2, 24), t(24, 26, "Tiempo", 9), *[t(54 + 16 * i, 26, str(i + 1), 10) for i in range(12)], t(24, 52, "Cada 2", 10), t(24, 80, "Cada 3", 10))
ficha("4/ritmos/1", *[caja(2 + 48 * i, 2 + 38 * f, 44, 30) + (golpes(24 + 48 * i - 5 * (min(k, 4) - 1), 17 + 38 * f - (5 if k > 4 else 0), k, 3.8, 10, 4) if k else "") for f, q in enumerate(((1, 2, 3, 0, 0), (2, 4, 6, 0, 0))) for i, k in enumerate(q)], renglones(2, 94, 236, "La regla es:", s=11))
linea = lambda y, xs: L(f"M4 {y}h150", SUAVE, 1.2) + "".join(C(x, y, 4.2, T, None) for x in xs) + raya(166, y + 4, 70)  # noqa: E731
ficha("4/ritmos/2", linea(12, (10, 44, 72, 94, 110, 121, 129)), linea(38, (10, 18, 29, 45, 67, 95, 129)), linea(64, (10, 30, 50, 70, 90, 110, 130)), t(4, 84, "Dibuja aquí un acelerando:", 9.5, "i"), R(4, 88, 232, 14, rx=7))
ficha("4/simetria/1", malla(64, 4, 8, 14, 12), '<clipPath id="m"><rect x="0" y="0" width="120" height="104"/></clipPath>', f'<g clip-path="url(#m)">{N(120, 98, "cruz", 3.3)}</g>', L("M120 1v102", T, 1.6, raya="4 3"), t(28, 50, "Copia", 10), t(28, 63, "al otro lado", 10))
ficha("4/simetria/2", *[caja(3 + 59.5 * i, 4, 55, 72) + casilla(22.5 + 59.5 * i, 82, 16) for i in range(4)], par(30.5, 48, "paso", 1.15), flecha(14, 62, 47, 62, w=2.2, p=5), par(90, 48, "guia", 1.15), gira(90, 63, 7, 2), N(149.5, 48, "cruz", 1.3), gira(149.5, 63, 7, 2), N(209, 48, "paso", 1.3, espejo=True), flecha(225, 62, 193, 62, w=2.2, p=5))

# ------------------------------------------------------------------ Quinto
agua = lambda x, y, k, s=1.0: G(f"translate({x} {y}) scale({s})", L(f"M{n(-15 + 3 * (1 - k))} {n(-48 * k)}L-12 0h24l{n(3 * k)} {n(-48 * k)}z", None or T, 1, "#d9dee5"), L("M-16-54l4 54h24l4-54", T, 1.6), L(f"M{n(-12 - 3.5 * k)} {n(-48 * k)}h{n(24 + 7 * k)}", T, 1))  # noqa: E731
ficha("5/acustica/1", agua(34, 60, .22), agua(120, 60, 1), agua(206, 60, .6), *[punto(x, 67, 2) + punto(x, 78, 2) for x in (34, 120, 206)], *[caja(x - 32, 83, 64, 19, 6) + t(x, 96.6, a, 11) for x, a in ((34, "más grave"), (120, "más agudo"), (206, "intermedio"))])
ficha("5/acustica/2", *[agua(32 + 58.7 * i, 74, k, 1.22) + casilla(24 + 58.7 * i, 82, 16) for i, k in enumerate((.5, 1, .25, .75))])
ficha("5/capas/1", R(2, 2, 236, 100, "#fff", 2, w=1.6), L("M2 48L44 16 80 46 122 12 166 46 200 24 238 50", T, 1.4), casilla(112, 24, 15), casa(150, 82, 4.4), casilla(174, 48, 15), nube(186, 6, 1), casilla(217, 7, 13), R(26, 48, 13, 54, rx=2, w=1.6), L("M32 58C-2 60 0 26 16 24 18 6 50 6 54 22 74 26 70 56 46 55 42 60 36 60 32 58z", T, 1.6, "#fff"), casilla(27, 28, 15), L("M58 102V76M78 102V74M98 102V76M50 84h58M50 94h58", T, 2.2), casilla(85, 79, 13))
ficha("5/capas/2", R(2, 2, 160, 100, "#fff", 2, w=1.6), L("M2 86L42 24 78 70 114 18 162 84", T, 1.5), guia("M2 54q12-9 26 0t26 0 26 0 26 0 26 0 30-2M2 74q12-9 26 0t26 0 26 0 26 0 26 0 30-2", 1.4), t(202, 13, "Más suave cada vez", 7.6), *[R(172, 19 + 21 * i, 24, 17, rx=1.5, w=1.1) + t(202, 31.5 + 21 * i, a, 10, "i") for i, a in enumerate(("100 %", "75 %", "50 %", "25 %"))])
ficha("5/composicion/1", *[compas(4 + 59 * i, 54, 52) + "".join(R(7 + 59 * i + 12 * k, 78, 12, 8, rx=0, w=.8) for k in range(4)) for i in range(4)], NOTA(14, 52, True), NOTA(73, 52), NOTA(87, 52), NOTA(132, 52, True), NOTA(156, 52), CORCH(191, 52), NOTA(216, 52), t(120, 16, "Cada compás suma 4 tiempos", 11))
ficha("5/composicion/2", *[compas(4 + 59 * i, 54, 56) + "".join(L(f"M{11 + 59 * i + 13 * k} 76v4", GUIA, 1.2) + t(11 + 59 * i + 13 * k, 90, str(k + 1), 8, c=GUIA) for k in range(4)) for i in range(4)], L("M4 30v-6h112v6M122 30v-6h112v6", T, 1.3), t(60, 17, "Parte A", 12), t(178, 17, "Parte B", 12))
CASONA = "M{0} {1}L{2} {3}H{4}L{5} {1}V{6}H{0}z"


def rejilla(x, y, k, cols=6, filas=5):
    return malla(x, y, k, cols, filas, T, .7) + "".join(t(x + k * (i + .5), y - 2.4, str(i + 1), min(8, k * .62)) for i in range(cols)) + "".join(t(x - min(5, k * .4), y + k * (i + .5) + 2.6, "ABCDE"[i], min(8, k * .62)) for i in range(filas))


def casona(x, y, k):
    return L(f"M{x} {y + 2 * k}L{x + k} {y}H{x + 5 * k}L{x + 6 * k} {y + 2 * k}zM{n(x + .5 * k)} {y + 2 * k}V{y + 5 * k}H{n(x + 5.5 * k)}V{y + 2 * k}M{n(x + 2.5 * k)} {y + 5 * k}V{y + 3 * k}H{n(x + 3.5 * k)}V{y + 5 * k}M{x + k} {n(y + 2.6 * k)}h{k}v{k}h{-k}zM{x + 4 * k} {n(y + 2.6 * k)}h{k}v{k}h{-k}z", T, 1.6)


def vasija(x, y, k):
    return L(f"M{x + 2 * k} {y}H{x + 4 * k}L{n(x + 3.7 * k)} {y + k}C{x + 6 * k} {n(y + 1.6 * k)} {x + 6 * k} {n(y + 3.6 * k)} {x + 4 * k} {y + 5 * k}H{x + 2 * k}C{x} {n(y + 3.6 * k)} {x} {n(y + 1.6 * k)} {n(x + 2.3 * k)} {y + k}zM{n(x + .75 * k)} {n(y + 2.4 * k)}l{n(.75 * k)} {n(.8 * k)} {n(.75 * k)} {n(-.8 * k)} {n(.75 * k)} {n(.8 * k)} {n(.75 * k)} {n(-.8 * k)} {n(.75 * k)} {n(.8 * k)} {n(.75 * k)} {n(-.8 * k)}", T, 1.6)


ficha("5/escala/1", rejilla(14, 28, 9), casona(14, 28, 9), flecha(80, 52, 98, 52, w=2, p=5), rejilla(120, 11, 18), t(41, 90, "Escala 2 a 1", 10))
ficha("5/escala/2", rejilla(14, 11, 18), vasija(14, 11, 18), flecha(132, 52, 150, 52, w=2, p=5), rejilla(170, 28, 9), t(197, 90, "Escala 1 a 2", 10))


def plano(x, y, k, cols, filas):
    return malla(x, y, k, cols, filas) + L(f"M{x} {y - 5}V{y + k * filas}H{x + k * cols + 7}", T, 1.6) + "".join(t(x + k * i, y + k * filas + 9, str(i), 8) for i in range(cols + 1)) + "".join(t(x - 6, y + k * filas - k * i + 2.6, str(i), 8) for i in range(1, filas + 1)) + t(x + k * cols + 11, y + k * filas + 3, "X", 9) + t(x, y - 7, "Y", 9)


par_xy = lambda x, y: t(x, y, "(", 14, "i") + raya(x + 7, y + 1, 14) + t(x + 23, y, ",", 14, "i") + raya(x + 29, y + 1, 14) + t(x + 45, y, ")", 14, "i")  # noqa: E731
SILLA = lambda x, y, s=1: G(f"translate({n(x)} {n(y)}) scale({s})", L("M-4 7V-8M-4 0H4V7M-4-5H-4", T, 2.2))  # noqa: E731
MESA = lambda x, y, s=1: G(f"translate({n(x)} {n(y)}) scale({s})", R(-9, -5, 18, 3, rx=.5, w=1.2), L("M-7-2V7M7-2V7", T, 1.8))  # noqa: E731
xy = lambda a, b: (16 + 20 * a, 94 - 20 * b)  # noqa: E731
ficha("5/escenografia/1", plano(16, 14, 20, 6, 4), *[C(*xy(*q), 2, T, None) for q in ((2, 4), (5, 1), (4, 3), (1, 2))], casa(56, 20, .9), MESA(116, 66), arbol(96, 33, 1.3), SILLA(36, 46), casa(172, 24, 1.3), MESA(172, 42, .9), arbol(172, 73, 1.5), SILLA(172, 92, .9), *[par_xy(186, y) for y in (21, 45, 69, 93)])
ficha("5/escenografia/2", plano(16, 14, 20, 6, 4), C(*xy(1, 2), 2, T, None), SILLA(36, 45), t(154, 26, "Estaba en (1, 2)", 11, "i"), t(154, 50, "3 a la derecha", 11, "i"), flecha(154, 60, 200, 60, w=1.8, p=5), t(154, 86, "Ahora:", 11, "i"), par_xy(190, 86))
ficha("5/libretos/1", *[t(4, y, a, 10, "i") + t(64, y, "(", 12, "i") + raya(69, y + 1, 162) + t(233, y, ")", 12, "i") + t(12, y + 15, b, 11, "i") for y, a, b in ((12, "Doña Rosa", "¡Se me quemaron las arepas!"), (47, "Don Luis", "Tranquila, vecina, que yo traje pan."), (82, "Doña Rosa", "¡Entonces ponga el chocolate!"))])
ficha("5/libretos/2", *[t(4, 14 + 27 * i, a, 9.5, "i") for i, a in enumerate(("—Vecina, ¿su perro muerde?", "—No, mi perro no muerde.", "—¡Ay! ¿No dijo que no mordía?", "—Es que ese no es mi perro."))], *[casilla(8, 18.5 + 27 * i, 10) + t(22, 26.5 + 27 * i, "pausa", 8, "i", GUIA) for i in range(3)], caja(142, 2, 96, 86), t(190, 100, "El final cómico", 10))
ficha("5/montaje/1", *[tarima(3 + 120 * i, 2, 114, 76) + "".join(punto(22 + 120 * i + 15.2 * c, 16 + 16 * f, .9) for c in range(6) for f in range(4)) + t(60 + 120 * i, 89, f"Escenario {i + 1}", 10) + t(60 + 120 * i, 101, a, 9) for i, a in enumerate(("6 en línea", "6 en bloque"))])
ficha("5/montaje/2", tarima(3, 6, 92, 82), *[C(25 + 24 * c, 35 + 24 * f, 9, w=1.3) + t(25 + 24 * c, 39 + 24 * f, "ABCDEF"[3 * f + c], 11) for f in range(2) for c in range(3)], L("M104 56a16 16 0 0 1 32 0", T, 2.2), L("M131 51l5 6 5-6", T, 2.2), t(120, 74, "90°", 12), tarima(145, 6, 92, 82), *[punto(167 + 24 * c, 23 + 24 * f, .9) for f in range(3) for c in range(3)], t(49, 101, "Antes", 10), t(191, 101, "Después", 10))
ficha("5/muestra/1", R(2, 2, 104, 100, "#fff", 2, w=2), R(8, 8, 92, 88, "#fff", 1, w=1), renglones(116, 14, 122, "Título:", "Autor:", "Técnica:", "Fecha:", "Quise contar:", paso=21))
ficha("5/muestra/2", malla(52, 2, 21, 8, 4, GUIA, .9), L("M52 2v84h170", T, 1.6), *[t(47, 16 + 21 * i, a, 10, "d") for i, a in enumerate(("Plástica", "Música", "Danza", "Teatro"))], *[t(52 + 21 * i, 96, str(i), 9) for i in range(9)], t(134, 103.5, "cantidad de trabajos", 7.5))


def escribir():
    for clave_, svg in F.items():
        g, tema, k = clave_.split("/")
        carpeta = RAIZ / f"public/cartillas/artistica-{g}/fichas"
        carpeta.mkdir(exist_ok=True)
        (carpeta / f"{tema}-{k}.svg").write_text(svg, encoding="utf8", newline="\n")
    print(len(F), "hojas,", round(sum(len(s) for s in F.values()) / 1e6, 2), "MB")


if __name__ == "__main__":
    escribir()
    if "--hoja" in sys.argv:
        Path(sys.argv[sys.argv.index("--hoja") + 1]).write_text(
            '<meta charset="utf8"><style>body{margin:8px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font:12px Arial}figure{margin:0;border:1px solid #ccc;padding:4px}img{width:100%;display:block}</style>'
            + "".join(f'<figure><img src="data:image/svg+xml;base64,{base64.b64encode(s.encode()).decode()}"><figcaption>{c}</figcaption></figure>' for c, s in F.items()), encoding="utf8")
