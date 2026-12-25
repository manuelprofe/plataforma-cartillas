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
from functools import cache
from math import cos, pi, sin
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

import dibujos_artistica as da
from fichas.fondo import fondo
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
        a = np.asarray(im.crop(im.point(lambda v: 255 if v < 231 else 0).getbbox()))
        fuera = fondo(np.pad(a > 150, 1, constant_values=True))[1:-1, 1:-1]
        alfa = np.where(fuera, 255 - a, 255).astype("uint8")  # el borde suave de la línea se conserva
        _DIBUJOS[nombre] = Image.merge("LA", (Image.fromarray(a), Image.fromarray(alfa)))
    return _DIBUJOS[nombre]


@cache
def _imagen(nombre, lado, espejo, sombra=False):
    """El dibujo a su tamaño de impresión, listo para ir dentro del SVG. sombra: solo su silueta, en negro."""
    im = ImageOps.mirror(recorte(nombre)) if espejo else recorte(nombre).copy()
    if sombra:
        im = Image.merge("LA", (Image.new("L", im.size, 20), im.getchannel("A")))
    im.thumbnail((lado, lado), Image.LANCZOS)
    b = io.BytesIO()
    im.convert("RGBA").save(b, "WEBP", quality=72, method=4)
    return base64.b64encode(b.getvalue()).decode()


def O(nombre, x, y, s=36, espejo=False, alto=None, sombra=False):
    """Un dibujo de línea de public/fichas/dibujos centrado en un cuadro de lado s; con alto=h mide h y se apoya en y."""
    im = recorte(nombre)
    k = alto / im.height if alto else s / max(im.size)
    a, h = im.width * k, im.height * k
    px, py = (x - a / 2, y - h) if alto else (x + (s - a) / 2, y + (s - h) / 2)
    return f'<image x="{n(px)}" y="{n(py)}" width="{n(a)}" height="{n(h)}" href="data:image/webp;base64,{_imagen(nombre, min(560, round(max(a, h) * 7)), espejo, sombra)}"/>'


def escena(nombre, x, y, a, h, parte=(0, 0, 1, 1), marco=True):
    """Una escena de Gemini (herramientas/fichas/escenas) en un cuadro de a × h. parte: el pedazo que se usa, de 0 a 1."""
    im = Image.open(RAIZ / f"herramientas/fichas/escenas/{nombre}.webp").convert("L")
    im = im.crop(tuple(round(v * m) for v, m in zip(parte, im.size * 2)))
    im = ImageOps.fit(im, (min(im.width, round(a * 7)), round(min(im.width, round(a * 7)) * h / a)), Image.LANCZOS)
    b = io.BytesIO()
    im.save(b, "WEBP", quality=72, method=4)
    return f'<image x="{n(x)}" y="{n(y)}" width="{n(a)}" height="{n(h)}" href="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"/>' + (R(x, y, a, h, "none", 1.5, w=1.3) if marco else "")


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


def marca(x, y, r=2.4):
    """Punto para unir, con un borde blanco que lo separa del dibujo."""
    return C(x, y, r + 1.3, "#fff", None) + punto(x, y, r)


def guia(d, w=1.4):
    return L(d, GUIA, w, raya="3 2.8")


def corte(d):
    return L(d, T, 1, "#fff", raya="3 2")


def golpes(x, y, k, r=4.4, paso=12, cols=9, f="#fff"):
    return "".join(C(x + (i % cols) * paso, y + (i // cols) * paso, r, f, w=1.1) for i in range(k))


def gira(x, y, r=7, w=1.5):
    """Flecha de vuelta."""
    return L(f"M{n(x - r)} {n(y)}a{n(r)} {n(r)} 0 1 1 {n(r)} {n(r)}", T, w) + L(f"M{n(x + 3)} {n(y + r - 3)}l-3 3 3 3", T, w)


def ojos(x, y, d=6, r=1.7):
    return punto(x - d, y, r) + punto(x + d, y, r)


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


# ------------------------------------------------------------------ Transición
ficha("0/colores/1", O("banano", 6, 12, 74), O("manzana", 88, 14, 68), O("arandanos", 164, 13, 73))
ficha("0/colores/2", O("mariposa", 120, 102, alto=100))


ficha("0/historias/1", *[O(f"titere-{a}", 44 + 76 * i, 103, alto=101) for i, a in enumerate(("conejo", "pajaro", "nina"))])
ficha("0/historias/2", O("luna", 10, 4, 42), O("sol", 8, 56, 46), punto(62, 25), punto(62, 79), punto(108, 25), punto(108, 79),
      caja(116, 2, 118, 47), O("casa", 121, 3, 48), O("caminar", 176, 5, 41), caja(116, 55, 118, 47), O("dormir", 150, 56, 46))
ficha("0/lienzo/1", escena("paisaje-figuras", 41, 1.5, 158, 101))
ficha("0/lienzo/2", escena("marco-portafolio", 2, 1, 236, 78.8, marco=False), t(120, 98, "Mi portafolio", 15))
ficha("0/rondas/1", f'<ellipse cx="120" cy="53" rx="111" ry="48" fill="none" stroke="{GUIA}" stroke-width="2.6" stroke-dasharray="4 4"/>', O("ronda", 120, 97, alto=88), C(9, 53, 9, "#fff", None), O("estrella", 0, 44, 18), flecha(10.5, 38, 18, 26, w=2, p=5))
PASOS = [lambda x: O("paso-adelante", x, 70, alto=56) + flecha(x - 11, 82, x + 11, 82, w=2.4, p=5), lambda x: O("paso-adelante", x, 70, alto=56, espejo=True) + flecha(x + 11, 82, x - 11, 82, w=2.4, p=5), lambda x: O("giro", x, 66, alto=48) + gira(x, 80, 7.5, 2.2)]
ficha("0/rondas/2", *[caja(2 + 39.8 * i, 8, 37, 86) + (PASOS[i % 3](20.5 + 39.8 * i) if i < 5 else t(20.5 + 39.8 * i, 60, "?", 26, c=GUIA)) for i in range(6)])
ANIM = ["perro", "pez", "conejo", "mariposa"]
SOMB = ["conejo", "mariposa", "perro", "pez"]
ficha("0/sombras/1", *[O(a, 10 + 61 * i, 0, 40) + punto(30 + 61 * i, 46) for i, a in enumerate(ANIM)], *[O(a, 10 + 61 * i, 64, 40, sombra=True) + punto(30 + 61 * i, 60) for i, a in enumerate(SOMB)])
ficha("0/sombras/2", escena("cabezas", 26, 5, 84, 95, (0, 0, .345, 1), False), escena("cabezas", 136, 5, 103, 95, (.575, 0, 1, 1), False), O("feliz", 0, 1, 26), O("sorprendido", 109, 1, 26))
ficha("0/sonidos/1", *[O(a, 20 + 80 * (i % 3), 2 + 53 * (i // 3), 47) for i, a in enumerate(["tambor", "silencio", "campana", "maraca", "dormir", "guitarra"])])
ficha("0/sonidos/2", O("tambor", 34, 0, 60), O("maraca", 146, 0, 60), t(9, 78, "1", 11), t(9, 98, "2", 11), R(20, 66, 216, 15, rx=7.5), R(20, 86, 216, 15, rx=7.5))
ficha("0/texturas/1", *[O(a, 20 + 80 * (i % 3), 2 + 53 * (i // 3), 47) for i, a in enumerate(["huevo", "pina", "globo", "lena", "espejo", "ladrillos"])])
ficha("0/texturas/2", *[O("tallo", 25 + 47.5 * i, 103, alto=a) + f'<circle cx="{n(25 + 47.5 * i + a * .08)}" cy="{n(103 - a - 16)}" r="16" fill="none" stroke="{GUIA}" stroke-width="1.4" stroke-dasharray="3 2.8"/>' for i, a in enumerate((50, 42, 50, 42, 50))])
ficha("0/trazos/1", R(2, 2, 236, 100, "#fff", 4, w=1.6), O("mano", 206, 6, 28))
ficha("0/trazos/2", O("pie", 2, 4, 34), O("pie", 2, 64, 34), L("M42 24C68 0 96 2 120 24S172 48 198 22", "#dde1e7", 11), L("M42 24C68 0 96 2 120 24S172 48 198 22", "#fff", 1, raya="4 4"), O("arbol", 200, 2, 40), guia("M42 82C68 58 96 60 120 82S172 106 198 82", 1.2), O("flor", 202, 62, 38))

# ------------------------------------------------------------------ Primero
ficha("1/cuerpo/1", L("M2 101h236", T, 1.2), O("nivel-alto", 44, 101.5, alto=99), O("nivel-medio", 122, 101.5, alto=72), O("nivel-bajo", 201, 101.5, alto=56))
ficha("1/cuerpo/2", O("equilibrio", 2, 1, 48), punto(56, 26, 2.2), punto(178, 26, 2.2), O("frailejon", 188, 1, 48), O("nivel-alto", 2, 54, 49), punto(56, 79, 2.2), punto(178, 79, 2.2), O("laguna", 184, 53, 54))
ficha("1/ecos/1", *[O("tambor", 4 + 80 * i, 4, 30) + golpes(42 + 80 * i, 13 if k > 3 else 19, k, 3.8, 11, 2 if k > 3 else 3) + caja(4 + 80 * i, 46, 72, 56) + O("oreja", 7 + 80 * i, 49, 13) for i, k in enumerate((3, 2, 4))])
ficha("1/ecos/2", *[caja(4, y, 80, 46) + O("tambor", 8, y + 8, 30) + golpes(48, y + 17, a, 4.4, 13, 3 if a < 4 else 2) + t(95, y + 29, "+", 20) + caja(106, y, 80, 46) + O("tambor", 110, y + 8, 30) + golpes(150, y + 17, b, 4.4, 13, 3) + t(197, y + 29, "=", 20) + casilla(207, y + 8, 30) for y, a, b in ((2, 2, 3), (56, 4, 2))])
ficha("1/lineas/1", escena("fachada-casona", 1.5, 10, 237, 83.4, marco=False))
ficha("1/lineas/2", escena("camino-casa", 2, 2, 236, 100, (.17, 0, 1, 1)), guia("M6 52L26 18 42 44 62 14 80 48", 1.8), punto(80, 48, 2))
ficha("1/mascaras/1", P([(32, 18), (48, 14), (36, 1)]), P([(98, 14), (114, 18), (110, 1)]), L("M30 18Q73 8 116 18 126 66 73 102 20 66 30 18z", T, 1.6, "#fff"), C(55, 38, 10), C(91, 38, 10), C(22, 62, 7), C(124, 62, 7), P([(73, 46), (64, 62), (82, 62)]), R(62.5, 72, 10, 10, rx=.4), R(73.5, 72, 10, 10, rx=.4),
      C(166, 19, 11), P([(166, 42), (155, 62), (177, 62)]), R(156, 77, 20, 20, rx=.4), *[t(191, y, "=", 14) + casilla(206, y - 14, 20) for y in (24, 58, 92)])
ficha("1/mascaras/2", escena("escenario-bosque", 2, 9.5, 236, 84.8))
ficha("1/mimica/1", *[O(a, 18 + 80 * i, 0, 46) + punto(41 + 80 * i, 53, 2) for i, a in enumerate(("feliz", "enojado", "asustado"))], *[punto(41 + 80 * i, 68, 2) + caja(6 + 80 * i, 74, 70, 26, 6) + t(41 + 80 * i, 91, a, 13) for i, a in enumerate(("susto", "alegría", "rabia"))])
ficha("1/mimica/2", *[caja(3 + 80 * i, 2, 74, 80) + casilla(32 + 80 * i, 86, 16) for i in range(3)], O("siembra-2", 40, 78, alto=70), O("cosecha", 120, 79, alto=73), O("siembra-1", 200, 78, alto=66))


ficha("1/pasos/1", *[caja(3 + 59.5 * i, 2, 55, 100) for i in range(4)], *[O(f"frailejon-{i + 1}", 30.5 + 59.5 * i, 97, alto=recorte(f"frailejon-{i + 1}").height * 50 / recorte("frailejon-3").width) + t(11 + 59.5 * i, 15, str(i + 1), 12) for i in range(3)], L("M186 92h45", T, 1.1), O("lapiz", 184, 5, 14))


def condor(x, y, s, alas=True):
    a = P([(5, -8), (40, -26), (9, 8)], w=1.3) + G("scale(-1 1)", P([(5, -8), (40, -26), (9, 8)], w=1.3)) if alas else ""
    return G(f"translate({n(x)} {n(y)}) scale({n(s)})", a, P([(0, 12), (-9, 30), (9, 30)], w=1.3), E(0, 2, 9, 15, w=1.3), C(0, -18, 7, w=1.3), P([(-2.4, -17), (2.4, -17), (0, -10)], w=1), ojos(0, -20, 2.6, .9))


ficha("1/pasos/2", caja(3, 12, 82, 70), condor(44, 44, .84), t(44, 98, "Así", 9), condor(164, 50, 1.4, False), punto(171, 39, 2), punto(177, 61, 2), punto(157, 39, 2), punto(151, 61, 2), L("M92 101h146", SUAVE, 1.2))
ficha("1/pulso/1", guia("M4 101" + "q15-28 30 0q13-14 26 0q2 0 4 0" * 4, 1.4), *[(O("pie", 1 + 60 * i, 4, 33) + t(19 + 60 * i, 66, "1", 24) + O("aplaudir", 35 + 60 * i, 12, 25) + t(47 + 60 * i, 64, "2", 15)) for i in range(4)])
ficha("1/pulso/2", O("guitarra", 0, 2, 46), R(56, 10, 180, 30, rx=15), punto(68, 25, 2), punto(224, 25, 2), O("guacharaca", 0, 56, 46), R(56, 64, 180, 30, rx=15), L("M70 74v10M79 74v10", GUIA, 1.8))
ficha("1/volumen/1", corte("M6 30h66v66H6z"), corte("M80 82L122 22 164 82z"), corte("M172 48h20v40h-20z"), O("tijeras", 78, 2, 22), caja(198, 26, 41, 54), O("casa-modelo", 202, 32, 33), t(218.5, 75, "Así", 9))
ficha("1/volumen/2", escena("paisaje-casa", 2, 2, 148, 100, (.17, 0, .676, 1)), corte("M156 34h38v68h-38z"), O("arbol", 157, 50, 36), corte("M200 34h38v68h-38z"), O("arbol", 201, 50, 36), O("tijeras", 158, 4, 26))

# ------------------------------------------------------------------ Segundo
ficha("2/compases/1", t(2, 18, "2 tiempos", 8, "i"), t(2, 70, "3 tiempos", 8, "i"), L("M2 36h236M2 88h236", T, 1.1), L("".join(f"M{x} 24v24" for x in (2, 61, 120, 179, 238)) + "".join(f"M{x} 76v24" for x in (2, 80.7, 159.3, 238)), T, 1.8),
      *[C(18 + 59 * m + 27 * i, 36, 7) for m in range(4) for i in range(2)], *[C(17 + 78.7 * m + 23 * i, 88, 7) for m in range(3) for i in range(3)])
ficha("2/compases/2", *[caja(3, y, 62, 30) + golpes(20 if a < 3 else 14, y + 15, a, 6, 20) + caja(71, y, 62, 30) + golpes(88 if b < 3 else 82, y + 15, b, 6, 20) + t(170, y + 21, f"{a} + {b} =", 17) + casilla(206, y, 30) for y, a, b in ((1, 2, 2), (37, 3, 3), (73, 2, 3))])
SENAS = [(1, 0), (1, 0), (0, -1), (0, -1), (1, 0), (0, -1)]
ficha("2/danza/1", *[caja(2 + 40 * i, 1, 35, 20) + t(10 + 40 * i, 15, str(i + 1), 10) + flecha(24 + 40 * i - 7 * dx, 11 - 7 * dy, 24 + 40 * i + 7 * dx, 11 + 7 * dy, w=2, p=4.4) for i, (dx, dy) in enumerate(SENAS)], malla(6, 26, 19, 12, 4, T, .9), O("nino", 7, 84, 17.5), O("flor", 65, 27.5, 16), O("estrella", 122, 46.5, 16), O("sol", 27, 27.5, 16), O("luna", 179, 84.5, 16), O("casa", 141, 27.5, 16))
ficha("2/danza/2", t(120, 11, "Primero avanzan, después retroceden,", 10), t(120, 23, "luego giran y al final hacen la venia.", 10), *[caja(2 + 59.7 * i, 28, 57, 59) + casilla(23 + 59.7 * i, 89, 14) for i in range(4)],
      O("guabina-gira", 30.5, 70, alto=40), gira(30.5, 76, 5, 1.8), O("guabina-venia", 90.2, 84, alto=53), O("guabina-avanza", 149.9, 74, alto=43), flecha(137, 80.5, 163, 80.5, w=2.2, p=4.6), O("guabina-avanza", 209.6, 74, alto=43), flecha(222, 80.5, 196, 80.5, w=2.2, p=4.6))
ficha("2/duraciones/1", *[caja(2 + 80 * (i % 3), 2 + 52 * (i // 3), 76, 48) + t(12 + 80 * (i % 3), 16 + 52 * (i // 3), str(i + 1), 12) + L(f"M{14 + 80 * (i % 3)} {38 + 52 * (i // 3)}h52", SUAVE, 1) for i in range(6)])
barra = lambda x, y, k, v=False: "".join(R(x + 26 * i, y, 26, 18, "#fff" if v else "#d9dee5", 1.5, w=1.1) for i in range(k)) if not v else L(f"M{x} {y}h{26 * k}v18h-{26 * k}z", T, 1.1, raya="3 2.4")  # noqa: E731
ficha("2/duraciones/2", O("nota-negra", 14, 1, 31), O("silencio-negra", 14, 36, 32), O("nota-blanca", 14, 71, 31), *[punto(62, y, 2) + punto(112, y, 2) for y in (17, 52, 87)], barra(122, 8, 2), t(180, 21, "2 tiempos", 10, "i"), barra(122, 43, 1, True), t(154, 56, "1 tiempo callado", 10, "i"), barra(122, 78, 1), t(154, 91, "1 tiempo", 10, "i"))
ficha("2/escenarios/1", escena("paisaje-vacio", 2, 2, 138, 100, (.2, 0, .672, 1)), corte("M146 38h52v64h-52z"), O("casa-bahareque", 147, 45, 50), corte("M204 38h34v64h-34z"), O("campesino", 221, 100, alto=58), O("tijeras", 150, 6, 26))
ficha("2/escenarios/2", L("M2 101h236", T, 1.3), O("casa", 60, 101.5, alto=100), O("campesino", 144, 101, alto=96), O("campesino", 186, 101, alto=11), O("campesino", 216, 101, alto=44))
ficha("2/historias/1", *[t(40 + 80 * i, 10, a, 9.5) + caja(3 + 80 * i, 15, 74, 70) + raya(5 + 80 * i, 98, 70) for i, a in enumerate(("Inicio", "Sorpresa", "Final"))])
ficha("2/historias/2", O("lluvia", 12, 0, 33), O("viento", 12, 36, 33), O("semilla", 11, 70, 33), *[punto(60, y, 2) + punto(176, y, 2) for y in (17, 52, 87)], O("cometa", 192, 0, 33), O("brote", 192, 36, 33), O("paraguas", 192, 71, 33), t(118, 10, "¿Qué pasa después?", 9))
ficha("2/mosaicos/1", *[R(24 + 24 * c, 4 + 24 * f, 24, 24, rx=0, w=1.3) + ("" if (c + f) % 2 else L(f"M{24 + 24 * c} {(28 if (c // 2 + f) % 2 else 4) + 24 * f}l24 {-24 if (c // 2 + f) % 2 else 24}", T, 1.3)) for f in range(4) for c in range(8)])
ficha("2/mosaicos/2", O("sol", 0, 7, 38), O("copo-de-nieve", 1, 60, 36), *[O("baldosa-linea", 44 + 49 * i, 1 + 53 * f, 48) for f in range(2) for i in range(4)])
def clave(y, *q):
    """La lista de colores en una sola fila, debajo del dibujo: el círculo se pinta con el color que dice al lado."""
    x, r = 4, []
    for a in q:
        r += [C(x + 6, y - 3.4, 6, w=1.3), t(x + 15, y, a, 10, "i")]
        x += 22 + sum(LETRA[k][0] for k in a) * 10
    return r


# Las restas van en la mitad de cada pétalo, hoja y ala: (x, y, resta).
PETALOS = ((52, 38.5, "9−5"), (54, 22, "10−4"), (32, 33, "9−3"), (72, 34, "8−2"), (38, 56, "7−1"), (64, 56.5, "12−6"), (25, 79, "12−5"), (70, 79, "10−3"))
ALAS = ((170, 27, "8−5"), (115, 53, "7−4"), (171, 65, "9−6"), (133, 76, "5−2"))


def sobre_blanco(x, y, a, h):
    """Un fondo blanco para que un número no se cruce con una línea del dibujo."""
    return f'<rect x="{n(x - a / 2)}" y="{n(y - h + 1)}" width="{a}" height="{h}" rx="2" fill="#fff"/>'


ficha("2/pintura/1", escena("paramo-zonas", 2, 1, 236, 84), *[t(x, y, a, 9) for x, y, a in ((140, 14, "2 + 3"), (89, 24.6, "7 + 3"), (46, 50, "4 + 4"), (140, 53, "6 + 2"), (146, 80, "5 + 3"), (66, 79, "1 + 4"), (199, 33, "9 + 3"))], *clave(99.2, "5 azul", "8 verde", "10 amarillo", "12 rojo"))
ficha("2/pintura/2", escena("flor-mariposa", 2, 1, 91.6, 101, (.08, 0, .41, 1), False), *[(sobre_blanco(x, y, 17, 8) if y > 70 else "") + t(x, y, a, 7.6) for x, y, a in PETALOS], escena("flor-mariposa", 93, 1, 97, 101, (.525, 0, .875, 1), False), *[t(x, y, a, 8.4) for x, y, a in ALAS], *[C(200, 14 + 24 * i, 8, w=1.3) + t(200, 17.2 + 24 * i, a, 9) + t(211, 17 + 24 * i, b, 8, "i") for i, (a, b) in enumerate((("3", "azul"), ("4", "amarillo"), ("6", "rojo"), ("7", "verde")))])
ficha("2/pliegues/1", *[caja(3 + 59.5 * i, 4, 55, 72) + casilla(22.5 + 59.5 * i, 82, 16) + O(f"perro-papel-{e}", 5.5 + 59.5 * i, 15, 50) for i, e in enumerate((3, 1, 4, 2))])
ficha("2/pliegues/2", O("cubo", 16, 3, 98), *[O(d, 152, 1 + 35 * i, 32) + t(192, 21 + 35 * i, a, 12, "i") for i, (d, a) in enumerate((("cubo-cara", "cara"), ("cubo-arista", "arista"), ("cubo-vertice", "vértice")))])
# ------------------------------------------------------------------ Tercero
tarima = lambda x, y=2, a=74, h=80: caja(x, y, a, h, 4, 1.4)  # noqa: E731
ficha("3/bailes/1", *[tarima(3 + 80 * i) + t(40 + 80 * i, 97, a, 11) for i, a in enumerate(("Círculo", "Serpentina", "Cruce"))], f'<circle cx="40" cy="42" r="28" fill="none" stroke="{GUIA}" stroke-width="2" stroke-dasharray="4 3.4"/>', C(40, 14, 3.6, T), guia("M120 76C86 66 88 54 120 48S154 28 120 12", 2), C(120, 76, 3.6, T), guia("M174 12L226 72M226 12L174 72", 2), C(174, 12, 3.6, T), C(226, 12, 3.6, T))
ficha("3/bailes/2", *[tarima(3 + 80 * i) + raya(8 + 80 * i, 98, 64) for i in range(3)], *[C(40 + 27 * sin(i * pi / 4), 42 - 27 * cos(i * pi / 4), 3.6) for i in range(8)], *[C(92 + 14 * i, 70 - 14 * i, 3.6) for i in range(5)], *[C(200 + 26 * a, 42 + 26 * b, 3.6) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
ficha("3/cualidades/1", tabla(2, 2, [56] + [30] * 6, 20.5, 4, 18), *[t(73 + 30 * i, 14.5, a, 8.5) for i, a in enumerate(("grave", "agudo", "fuerte", "suave", "largo", "corto"))], t(30, 14.5, "¿Cómo suena?", 7.5), *[t(30, 34 + 20.5 * i, f"Sonido {i + 1}", 9) for i in range(4)])
ficha("3/cualidades/2", O("tambor", 24, 0, 33), O("maraca", 24, 36, 33), O("guacharaca", 24, 71, 33), *[punto(72, y, 2) + punto(166, y, 2) for y in (17, 52, 87)], O("grillo", 182, 0, 33), I("relampago-catatumbo", 180, 34, 36), O("lluvia", 182, 71, 33))
cuatro = lambda x, y, k: "".join(R(x + 19 * i, y, 19, 18, "#d9dee5" if i < k else "#fff", 0, w=1.1) for i in range(4))  # noqa: E731
ficha("3/fracciones/1", O("nota-blanca", 14, 1, 31), O("nota-negra", 14, 36, 31), O("nota-redonda", 18, 75, 24), *[punto(58, y, 2) + punto(100, y, 2) for y in (17, 52, 87)], cuatro(110, 8, 1), t(192, 21, "1 tiempo", 10, "i"), cuatro(110, 43, 4), t(192, 56, "4 tiempos", 10, "i"), cuatro(110, 78, 2), t(192, 91, "2 tiempos", 10, "i"))
NOTA = lambda x, y, vacia=False: O("nota-blanca" if vacia else "nota-negra", x, y + 5, alto=31)  # noqa: E731
CORCH = lambda x, y: O("nota-corcheas", x + 6, y + 5, alto=29)  # noqa: E731
compas = lambda x, a, y=60: L(f"M{x} {y}h{a}", T, 1.1) + L(f"M{x} {y - 14}v28M{x + a} {y - 14}v28", T, 1.8)  # noqa: E731
ficha("3/fracciones/2", *[compas(4 + 79 * i, 74) + t(41 + 79 * i, 24, "4 tiempos", 10) + "".join(R(8 + 79 * i + 16.5 * k, 86, 16.5, 8, rx=0, w=.8) for k in range(4)) for i in range(3)], NOTA(16, 60, True), NOTA(95, 60), NOTA(111, 60), NOTA(174, 60, True), NOTA(207, 60))
ficha("3/geometriacorporal/1", O("triangulo-cuerpo", 44, 90, alto=86), marca(44, 4.6), marca(17, 88), marca(71, 88), O("postura-equis", 128, 90, alto=86), *[marca(128 + a, b) for a, b in ((-28.5, 20), (28.5, 20), (21.5, 86), (-21.5, 86))],
      caja(172, 4, 64, 84), t(204, 16, "Tu postura", 9), raya(12, 102, 64), raya(96, 102, 64), raya(172, 102, 64))
PAREJAS = [("equilibrio", "equilibrio", 1), ("nivel-alto", "nivel-medio", 0), ("levantar-la-mano", "levantar-la-mano", 0), ("levantar-la-mano", "levantar-la-mano", 1)]
ficha("3/geometriacorporal/2", *[caja(2 + 120 * (i % 2), 2 + 51 * (i // 2), 116, 49) + t(10 + 120 * (i % 2), 14 + 51 * (i // 2), str(i + 1), 12) + O(a, 38 + 120 * (i % 2), 49 + 51 * (i // 2), alto=44 if b != "nivel-medio" else 45) + O(b, 82 + 120 * (i % 2), 49 + 51 * (i // 2), alto=44 if b != "nivel-medio" else 33, espejo=bool(e))
      + guia(f"M{60 + 120 * (i % 2)} {5 + 51 * (i // 2)}v43", 1.4) for i, (a, b, e) in enumerate(PAREJAS)])
ficha("3/mandalas/1", O("cuarto-mandala-1", 10, 1, 102), O("cuarto-mandala-2", 128, 1, 102))
ficha("3/mandalas/2", O("mandala-linea", 69, 1, 102), t(28, 40, "Primero", 9), t(28, 52, "el centro", 9), flecha(52, 48, 66, 50, GUIA, 1.4), t(212, 40, "Al final", 9), t(212, 52, "el borde", 9), flecha(188, 48, 174, 50, GUIA, 1.4))
ficha("3/paisaje/1", t(16, 22, "fondo", 9), t(16, 56, "mitad", 9), t(16, 90, "cerca", 9), R(36, 2, 202, 100, "#fff", 2, w=1.6), guia("M36 38h202", 1.4), guia("M36 70h202", 1))
ficha("3/paisaje/2", escena("paisaje-planos", 2, 2, 236, 100, (0, 0, .765, 1)))
ficha("3/papel/1", *[escena(f"canoa-{a}", 1.5 + 59.7 * i, 1, 57.5, 41.4) + casilla(1.5 + 59.7 * i, 46, 14) + raya(19 + 59.7 * i, 60, 40) + raya(1.5 + 59.7 * i, 79, 57.5) + raya(1.5 + 59.7 * i, 98, 57.5) for i, a in enumerate(("tormenta", "amanecer", "llegada", "noche"))])
ficha("3/papel/2", *[t(20 + 122 * (i % 2), 32 + 52 * (i // 2), str(i + 1), 17) + escena(f"plano-{a}", 32 + 122 * (i % 2), 1.5 + 52 * (i // 2), 69, 49.3) for i, a in enumerate(("rio", "asombro", "pueblo", "alegria"))])
ficha("3/volumen/1", L("M2 95h236", T, 1.3), O("esfera-linea", 42, 95, alto=68), O("cubo-linea", 113, 95.4, alto=62), O("cilindro-linea", 178, 95.4, alto=60), f'<circle cx="222" cy="17" r="14" fill="none" stroke="{GUIA}" stroke-width="1.4" stroke-dasharray="3 2.8"/>')
renglones = lambda x, y, a, *q, paso=22, s=11: "".join(t(x, y + paso * i, k, s, "i") + raya(x + sum(LETRA[c][0] for c in k) * s + 4, y + 1 + paso * i, a - sum(LETRA[c][0] for c in k) * s - 4) for i, k in enumerate(q))  # noqa: E731
ficha("3/volumen/2", R(2, 2, 104, 100, "#fff", 2, w=2), R(8, 8, 92, 88, "#fff", 1, w=1), renglones(116, 13, 122, "Título:", "Autor:", "Fecha:", paso=20), t(116, 73, "Lenguaje:", 11, "i"), *[R(x, y, 9, 9, rx=1, w=1.1) + t(x + 13, y + 7.8, a, 10, "i") for x, y, a in ((116, 79, "Plástica"), (180, 79, "Música"), (116, 93, "Danza"), (180, 93, "Teatro"))])

# ------------------------------------------------------------------ Cuarto
ficha("4/arquitectura/1", malla(4, 2, 8, 29, 11), P([(44, 34), (60, 10), (180, 10), (196, 34)], w=1.6), L("M52 34v56h136V34", T, 1.6), L("M4 90h232", T, 1.6), t(120, 102, "1 cuadro = 50 cm", 9))
ficha("4/arquitectura/2", corte("M62 34L58 30V12L62 8H96L100 12V30L96 34H154V68H96L100 72V90L96 94H62L58 90V72L62 68H38V34zM38 34l-7 4v26l7 4z") + L("M38 34v34M62 34h34v34H62zM120 34v34M62 8v26M96 8v26M62 68v26M96 68v26", T, 1.2),
      R(73, 50, 12, 18, rx=.4, w=1.1), R(102, 44, 12, 11, rx=.4, w=1.1), R(44, 44, 12, 11, rx=.4, w=1.1), R(131, 44, 12, 11, rx=.4, w=1.1), O("tijeras", 4, 6, 22), t(166, 26, "Recorta", 9, "i"), L("M206 23h28", T, 1.2, raya="3 2"), t(166, 44, "Dobla", 9, "i"), L("M206 41h28", T, 1.4), P([(172, 72), (190, 60), (228, 60), (210, 72)], w=1.3), P([(210, 72), (228, 60), (228, 86), (210, 98)], w=1.3), R(172, 72, 38, 26, rx=0, w=1.3), R(185, 82, 10, 16, rx=.4, w=1))
ficha("4/baldosas/1", malla(6, 6, 23, 4, 4, T, 1.3), t(114, 26, "Área:", 12, "i"), raya(144, 27, 26), t(174, 26, "cuadritos", 12, "i"), t(114, 56, "¿Cómo organizaste los colores?", 9, "i"), raya(114, 74, 122), raya(114, 92, 122))
ficha("4/baldosas/2", malla(6, 7, 14, 10, 6, SUAVE, 1), *[P([(6 + 14 * c, 21 + 14 * f), (20 + 14 * c, 21 + 14 * f), (6 + 14 * c + (14 if (c + f) % 2 else 0), 7 + 14 * f)], w=1.1) for c, f in ((1, 1), (2, 1), (7, 1), (8, 1), (1, 4), (2, 4), (7, 4), (8, 4), (4, 2), (5, 2), (4, 3), (5, 3))], R(6, 7, 140, 84, "none", 0, w=3), t(154, 32, "Perímetro:", 11, "i"), raya(154, 54, 44), t(202, 53, "lados", 11, "i"), t(154, 82, "Triángulos:", 11, "i"), raya(211, 83, 27))
ficha("4/mitos/1", caja(2, 2, 78, 100), t(41, 15, "El problema", 10), *[raya(8, 34 + 15 * i, 66) for i in range(5)], flecha(83, 40, 95, 28, w=1.8, p=4), flecha(83, 64, 95, 76, w=1.8, p=4), caja(98, 2, 140, 48), t(103, 13, "Camino 1", 9, "i"), caja(98, 54, 140, 48), t(103, 65, "Camino 2", 9, "i"))
ficha("4/mitos/2", t(39, 11, "Así terminaba", 10), caja(2, 17, 74, 58), flecha(80, 46, 94, 46, w=2.2, p=5), t(168, 11, "Así termina ahora", 10), caja(98, 17, 140, 66), t(2, 99, "La idea fue:", 9.5, "i"), raya(56, 100, 182))
ficha("4/origami/1", *[caja(3 + 59.5 * i, 4, 55, 72) + casilla(22.5 + 59.5 * i, 82, 16) + O(f"modulo-{e}", 6.5 + 59.5 * i, 16, 48) for i, e in enumerate((2, 4, 1, 3))])
punta = lambda r, a, k: P([(0, 0), (r * a * sin(pi / k), -r * a * cos(pi / k)), (0, -r), (-r * a * sin(pi / k), -r * a * cos(pi / k))], w=1.4) + L(f"M0 0V{-r}", T, .9)  # noqa: E731
ficha("4/origami/2", *[G(f"translate(62 52) rotate({45 * i})", punta(50, .52, 8)) for i in range(8)], *[G(f"translate(180 52) rotate({60 * i})", punta(50, .62, 6)) for i in range(6)])
ficha("4/perspectiva/1", L("M2 46h236", GUIA, 1.2), C(120, 46, 2.4, T), t(120, 38, "punto de fuga", 8), L("M14 6V98M226 6V98", T, 1.8), *[punto(x, y, 2) for x in (14, 226) for y in (6, 24, 72, 98)], punto(78, 101, 2), punto(162, 101, 2), t(20, 18, "techo", 8, "i"), t(20, 92, "andén", 8, "i"), t(220, 18, "techo", 8, "d"), t(220, 92, "andén", 8, "d"))
ficha("4/perspectiva/2", escena("montanas-lisas", 156, 14, 82, 26, (.04, .05, .96, .92), False), L("M2 40h236", T, 1.2), L("M150 40L92 102M150 40L212 102", T, 1.5), guia("M150 40L150 52M150 60L150 74M150 84L150 101", 2), guia("M150 40L10 2M150 40L10 96", 1.2), *[punto(x, 40 + (150 - x) * .4, 2) for x in (34, 84, 116)])
capa = lambda y, cada: L(f"M14 {y}h220", T, 1.2) + "".join(C(24 + 18 * i, y, 6.4 if i % cada == 0 else 1.4, "#fff" if i % cada == 0 else T, w=1.2) for i in range(12))  # noqa: E731
ficha("4/polirritmia/1", L("M14 12v66M124 12v66M234 12v66", GUIA, 1.4), capa(26, 3), capa(62, 2), *[t(24 + 18 * i, 98, str(i % 6 + 1), 11) for i in range(12)], *[guia(f"M{24 + 18 * i} 34v20M{24 + 18 * i} 70v16", .8) for i in range(12)])
ficha("4/polirritmia/2", tabla(2, 10, [44] + [16] * 12, 28, 2, 24), t(24, 26, "Tiempo", 9), *[t(54 + 16 * i, 26, str(i + 1), 10) for i in range(12)], t(24, 52, "Cada 2", 10), t(24, 80, "Cada 3", 10))
ficha("4/ritmos/1", *[caja(2 + 48 * i, 2 + 38 * f, 44, 30) + (golpes(24 + 48 * i - 5 * (min(k, 4) - 1), 17 + 38 * f - (5 if k > 4 else 0), k, 3.8, 10, 4) if k else "") for f, q in enumerate(((1, 2, 3, 0, 0), (2, 4, 6, 0, 0))) for i, k in enumerate(q)], renglones(2, 94, 236, "La regla es:", s=11))
linea = lambda y, xs: L(f"M4 {y}h150", SUAVE, 1.2) + "".join(C(x, y, 4.2, T, None) for x in xs) + raya(166, y + 4, 70)  # noqa: E731
ficha("4/ritmos/2", linea(12, (10, 44, 72, 94, 110, 121, 129)), linea(38, (10, 18, 29, 45, 67, 95, 129)), linea(64, (10, 30, 50, 70, 90, 110, 130)), t(4, 84, "Dibuja aquí un acelerando:", 9.5, "i"), R(4, 88, 232, 14, rx=7))
ficha("4/simetria/1", malla(64, 4, 8, 14, 12), '<clipPath id="m"><rect x="0" y="0" width="120" height="104"/></clipPath>', f'<g clip-path="url(#m)">{O("postura-equis", 120, 100, alto=96)}</g>', L("M120 1v102", T, 1.6, raya="4 3"), t(28, 50, "Copia", 10), t(28, 63, "al otro lado", 10))
ficha("4/simetria/2", *[caja(2 + 59.7 * i, 2, 57, 78) + casilla(22.5 + 59.7 * i, 85, 16) for i in range(4)], O("guabina-avanza", 30.5, 58, alto=53), flecha(15, 69, 46, 69, w=2.4, p=5.4), O("guabina-gira", 90.2, 56, alto=51), gira(90.2, 67, 6.6, 2.2),
      O("giro", 149.9, 56, alto=51), gira(149.9, 67, 6.6, 2.2), O("paso-adelante", 209.6, 58, alto=53, espejo=True), flecha(225, 69, 194, 69, w=2.4, p=5.4))
# ------------------------------------------------------------------ Quinto
ficha("5/acustica/1", *[O(f"vaso-{a}-agua", x, 62, alto=60) + punto(x, 68, 2) + punto(x, 78, 2) for x, a in ((34, "poca"), (120, "mucha"), (206, "media"))], *[caja(x - 32, 83, 64, 19, 6) + t(x, 96.6, a, 11) for x, a in ((34, "más grave"), (120, "más agudo"), (206, "intermedio"))])
ficha("5/acustica/2", *[O(f"vaso-{a}", 32 + 58.7 * i, 77, alto=75) + casilla(24 + 58.7 * i, 83, 16) for i, a in enumerate(("media-agua", "mucha-agua", "cuarto", "tres-cuartos"))])
ficha("5/capas/1", escena("paisaje-planos", 2, 1, 236, 76.6), casilla(126, 14, 15), casilla(203, 5, 13), casilla(76, 34, 15), casilla(22, 40, 15), casilla(199, 58, 15), t(120, 97, "1 al fondo      2 en la mitad      3 cerca", 12))
ficha("5/capas/2", R(2, 2, 160, 100, "#fff", 2, w=1.6), escena("montanas-lisas", 3, 34, 158, 50, (.05, 0, .95, 1), False), guia("M2 62q12-9 26 0t26 0 26 0 26 0 26 0 30-2M2 80q12-9 26 0t26 0 26 0 26 0 26 0 30-2", 1.4), t(202, 13, "Más suave cada vez", 7.6), *[R(172, 19 + 21 * i, 24, 17, rx=1.5, w=1.1) + t(202, 31.5 + 21 * i, a, 10, "i") for i, a in enumerate(("100 %", "75 %", "50 %", "25 %"))])
ficha("5/composicion/1", *[compas(4 + 59 * i, 54, 52) + "".join(R(7 + 59 * i + 12 * k, 78, 12, 8, rx=0, w=.8) for k in range(4)) for i in range(4)], NOTA(14, 52, True), NOTA(73, 52), NOTA(87, 52), NOTA(132, 52, True), NOTA(156, 52), CORCH(193, 52), NOTA(223, 52), t(120, 16, "Cada compás suma 4 tiempos", 11))
ficha("5/composicion/2", *[compas(4 + 59 * i, 54, 56) + "".join(L(f"M{11 + 59 * i + 13 * k} 76v4", GUIA, 1.2) + t(11 + 59 * i + 13 * k, 90, str(k + 1), 8, c=GUIA) for k in range(4)) for i in range(4)], L("M4 30v-6h112v6M122 30v-6h112v6", T, 1.3), t(60, 17, "Parte A", 12), t(178, 17, "Parte B", 12))


def rejilla(x, y, k, cols=6, filas=5):
    return malla(x, y, k, cols, filas, GUIA, .7) + "".join(t(x + k * (i + .5), y - 2.4, str(i + 1), min(8, k * .62)) for i in range(cols)) + "".join(t(x - min(5, k * .4), y + k * (i + .5) + 2.6, "ABCDE"[i], min(8, k * .62)) for i in range(filas))


ficha("5/escala/1", O("casona-simple", 41, 73, alto=54 * recorte("casona-simple").height / recorte("casona-simple").width), rejilla(14, 28, 9), flecha(80, 52, 98, 52, w=2, p=5), rejilla(120, 11, 18), t(41, 90, "Escala 2 a 1", 10))
ficha("5/escala/2", O("vasija-simple", 14 + 9, 11, 90), rejilla(14, 11, 18), flecha(132, 52, 150, 52, w=2, p=5), rejilla(170, 28, 9), t(197, 90, "Escala 1 a 2", 10))


def plano(x, y, k, cols, filas):
    return malla(x, y, k, cols, filas) + L(f"M{x} {y - 5}V{y + k * filas}H{x + k * cols + 7}", T, 1.6) + "".join(t(x + k * i, y + k * filas + 9, str(i), 8) for i in range(cols + 1)) + "".join(t(x - 6, y + k * filas - k * i + 2.6, str(i), 8) for i in range(1, filas + 1)) + t(x + k * cols + 11, y + k * filas + 3, "X", 9) + t(x, y - 7, "Y", 9)


par_xy = lambda x, y: t(x, y, "(", 14, "i") + raya(x + 7, y + 1, 14) + t(x + 23, y, ",", 14, "i") + raya(x + 29, y + 1, 14) + t(x + 45, y, ")", 14, "i")  # noqa: E731
xy = lambda a, b: (17 + 17.5 * a, 94 - 17.5 * b)  # noqa: E731
puesto = lambda d, a, b, h=16: O(d, xy(a, b)[0], xy(a, b)[1] - 2, alto=h) + marca(*xy(a, b), 1.8)  # noqa: E731
ficha("5/escenografia/1", plano(17, 24, 17.5, 6, 4), puesto("casa", 2, 4, 18), puesto("mesa", 5, 1, 14), puesto("arbol", 4, 3, 19), puesto("silla", 1, 2), *[O(d, 152, -1 + 26 * i, 25) + par_xy(182, 17 + 26 * i) for i, d in enumerate(("casa", "mesa", "arbol", "silla"))])
ficha("5/escenografia/2", plano(17, 24, 17.5, 6, 4), puesto("silla", 1, 2, 18), t(152, 26, "Estaba en (1, 2)", 11, "i"), t(152, 50, "3 a la derecha", 11, "i"), flecha(154, 60, 204, 60, w=2, p=5), t(152, 86, "Ahora:", 11, "i"), par_xy(190, 86))
ficha("5/libretos/1", *[t(4, y, a, 10, "i") + t(64, y, "(", 12, "i") + raya(69, y + 1, 162) + t(233, y, ")", 12, "i") + t(12, y + 15, b, 11, "i") for y, a, b in ((12, "Doña Rosa", "¡Se me quemaron las arepas!"), (47, "Don Luis", "Tranquila, vecina, que yo traje pan."), (82, "Doña Rosa", "¡Entonces ponga el chocolate!"))])
ficha("5/libretos/2", *[t(4, 14 + 27 * i, a, 9.5, "i") for i, a in enumerate(("—Vecina, ¿su perro muerde?", "—No, mi perro no muerde.", "—¡Ay! ¿No dijo que no mordía?", "—Es que ese no es mi perro."))], *[casilla(8, 18.5 + 27 * i, 10) + t(22, 26.5 + 27 * i, "pausa", 8, "i", GUIA) for i in range(3)], caja(142, 2, 96, 86), t(190, 100, "El final cómico", 10))
ficha("5/montaje/1", *[tarima(3 + 120 * i, 2, 114, 76) + "".join(punto(22 + 120 * i + 15.2 * c, 16 + 16 * f, .9) for c in range(6) for f in range(4)) + t(60 + 120 * i, 89, f"Escenario {i + 1}", 10) + t(60 + 120 * i, 101, a, 9) for i, a in enumerate(("6 en línea", "6 en bloque"))])
ficha("5/montaje/2", tarima(3, 6, 92, 82), *[C(25 + 24 * c, 35 + 24 * f, 9, w=1.3) + t(25 + 24 * c, 39 + 24 * f, "ABCDEF"[3 * f + c], 11) for f in range(2) for c in range(3)], L("M104 56a16 16 0 0 1 32 0", T, 2.2), L("M131 51l5 6 5-6", T, 2.2), t(120, 74, "90°", 12), tarima(145, 6, 92, 82), *[punto(167 + 24 * c, 23 + 24 * f, .9) for f in range(3) for c in range(3)], t(49, 101, "Antes", 10), t(191, 101, "Después", 10))
ficha("5/muestra/1", R(2, 2, 104, 100, "#fff", 2, w=2), R(8, 8, 92, 88, "#fff", 1, w=1), renglones(116, 14, 122, "Título:", "Autor:", "Técnica:", "Fecha:", "Quise contar:", paso=21))
ficha("5/muestra/2", malla(52, 2, 19.5, 9, 4, GUIA, .9), L("M52 2v78h180", T, 1.6), *[t(47, 15 + 19.5 * i, a, 10, "d") for i, a in enumerate(("Plástica", "Música", "Danza", "Teatro"))], *[t(52 + 19.5 * i, 90, str(i), 9) for i in range(10)], t(140, 101, "Cantidad de trabajos", 9))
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
