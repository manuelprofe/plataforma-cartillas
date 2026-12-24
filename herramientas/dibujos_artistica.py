#!/usr/bin/env python3
"""Dibujos propios de Artística: líneas, compases, notas, planos, posturas… para que cada tarjeta muestre lo que dice.

Antes la redonda y la blanca salían como un reloj y la línea gruesa como una crayola. Aquí cada concepto se dibuja
por código (SVG de 36 × 36) y se copia a la carpeta de íconos de las cartillas que lo usan.

Uso:  python -X utf8 herramientas/dibujos_artistica.py            escribe los que piden las seis cartillas de Artística
      python -X utf8 herramientas/dibujos_artistica.py --hoja X   además escribe X (html) con todos, para mirarlos
"""
import re
import sys
from math import cos, pi, sin, sqrt
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
T = "#1f2430"  # contorno
ROJO, NARANJA, AMARILLO, VERDE, AZUL, MORADO = "#e2574c", "#f08a3c", "#ffd45e", "#5aa95f", "#5696de", "#8a64c8"
CAFE, GRIS, CREMA, CIELO, PASTO, NOCHE = "#a9713c", "#d9dee5", "#fff6e0", "#cfeafa", "#a8d59a", "#27325e"
D = {}


def dibujo(nombre, *partes):
    D[nombre] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">{"".join(partes)}</svg>\n'


def n(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def L(d, c=T, w=1.3, f="none", raya="", o=1):
    return (f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{n(w)}" stroke-linecap="round" stroke-linejoin="round"'
            + (f' stroke-dasharray="{raya}"' if raya else "") + (f' opacity="{o}"' if o != 1 else "") + "/>")


def C(x, y, r, f="#fff", c=T, w=1.1, o=1):
    return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{f}"' + (f' stroke="{c}" stroke-width="{n(w)}"' if c else "") + (f' opacity="{o}"' if o != 1 else "") + "/>"


def R(x, y, a, h, f="#fff", rx=0.8, c=T, w=1.1, o=1):
    return (f'<rect x="{n(x)}" y="{n(y)}" width="{n(a)}" height="{n(h)}" rx="{n(rx)}" fill="{f}"'
            + (f' stroke="{c}" stroke-width="{n(w)}"' if c else "") + (f' opacity="{o}"' if o != 1 else "") + "/>")


def P(puntos, f="#fff", c=T, w=1.1, o=1):
    return (f'<polygon points="{" ".join(f"{n(x)},{n(y)}" for x, y in puntos)}" fill="{f}" stroke-linejoin="round"'
            + (f' stroke="{c}" stroke-width="{n(w)}"' if c else "") + (f' opacity="{o}"' if o != 1 else "") + "/>")


def tx(x, y, t, s=8, f=T, w=700):
    return f'<text x="{n(x)}" y="{n(y)}" font-family="Didact Gothic,Arial,sans-serif" font-weight="{w}" font-size="{n(s)}" text-anchor="middle" fill="{f}">{t}</text>'


def G(t, *p):
    return f'<g transform="{t}">{"".join(p)}</g>'


def tri(x, y, r, f, ang=0, **k):
    return P([(x + r * sin(ang + i * 2 * pi / 3), y - r * cos(ang + i * 2 * pi / 3)) for i in range(3)], f, **k)


def estrella(x, y, r, f=AMARILLO, puntas=5, dentro=0.45, **k):
    return P([(x + (r if i % 2 == 0 else r * dentro) * sin(i * pi / puntas), y - (r if i % 2 == 0 else r * dentro) * cos(i * pi / puntas)) for i in range(2 * puntas)], f, **k)


def flecha(x1, y1, x2, y2, c=T, w=1.6, p=3):
    a = sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2) or 1
    ux, uy = (x2 - x1) / a, (y2 - y1) / a
    return L(f"M{n(x1)} {n(y1)}L{n(x2)} {n(y2)}M{n(x2 - p * ux + p * .7 * uy)} {n(y2 - p * uy - p * .7 * ux)}L{n(x2)} {n(y2)}L{n(x2 - p * ux - p * .7 * uy)} {n(y2 - p * uy + p * .7 * ux)}", c, w)


def flor(x, y, r, f=ROJO, centro=AMARILLO, w=0.7):
    return "".join(C(x + r * .62 * sin(i * 2 * pi / 5), y - r * .62 * cos(i * 2 * pi / 5), r * .42, f, T, w) for i in range(5)) + C(x, y, r * .34, centro, T, w)


def casa(x, y, s=1, muro="#fff1cf", techo=ROJO, w=1.1):
    return R(x - 5 * s, y - 8 * s, 10 * s, 8 * s, muro, .3, w=w) + P([(x - 6.4 * s, y - 8 * s), (x, y - 13.5 * s), (x + 6.4 * s, y - 8 * s)], techo, w=w) + R(x - 1.4 * s, y - 4.6 * s, 2.8 * s, 4.6 * s, CAFE, .2, w=w)


def arbol(x, y, s=1, w=1):
    return R(x - .9 * s, y - 5 * s, 1.8 * s, 5 * s, CAFE, .3, w=w) + C(x, y - 8 * s, 4.2 * s, VERDE, w=w)


# ---- Un niño de articulaciones: cada postura es una lista de puntos, con los pies en (0, 0)
POSES = {
    "pie": dict(h=(0, -23), cad=(0, -10), m=[(-4.6, -13.5, -5.6, -9.5), (4.6, -13.5, 5.6, -9.5)], p=[(-2, -5, -2.4, 0), (2, -5, 2.4, 0)]),
    "alto": dict(h=(0, -23), cad=(0, -10), m=[(-4, -21, -5.6, -30), (4, -21, 5.6, -30)], p=[(-1.4, -5, -1.4, 0), (1.4, -5, 1.4, 0)]),
    "medio": dict(h=(0, -18), cad=(-1, -6.5), m=[(-5, -10.5, -8, -13.5), (5, -10.5, 8, -13.5)], p=[(-5.6, -4.8, -3.6, 0), (4.4, -4.8, 3.2, 0)]),
    "bajo": dict(h=(9, -9.5), cad=(-6, -7), cue=(4.5, -7.2), m=[(4.6, -4, 4.4, 0), (6.8, -4, 7.4, 0)], p=[(-5, -1, -10, -.4), (-7.6, -1, -12, -.4)]),
    "equilibrio": dict(h=(0, -23), cad=(0, -10), m=[(-5, -17.6, -9.6, -18.6), (5, -17.6, 9.6, -18.6)], p=[(.4, -5, .4, 0), (5.4, -8, 2.2, -4)]),
    "angulo": dict(h=(0, -23), cad=(0, -10), m=[(-7, -17, -7, -24), (7, -17, 7, -24)], p=[(-2, -5, -2.4, 0), (2, -5, 2.4, 0)]),
    "cruz": dict(h=(0, -23), cad=(0, -10), m=[(-5, -17, -10, -17), (5, -17, 10, -17)], p=[(-2, -5, -2.4, 0), (2, -5, 2.4, 0)]),
    "triangulo": dict(h=(0, -22), cad=(0, -11), m=[(-4.6, -14, -3.6, -10), (4.6, -14, 3.6, -10)], p=[(-4.4, -5.6, -8.6, 0), (4.4, -5.6, 8.6, 0)]),
    "paso": dict(h=(0, -23), cad=(0, -10), m=[(-4.6, -13, -6.6, -9.6), (4.4, -13, 7, -11.6)], p=[(-2.4, -4.8, -5.6, -.6), (3.2, -5.6, 5.4, 0)]),
    "salta": dict(h=(0, -26), cad=(0, -13), m=[(-5, -21, -7.4, -28), (5, -21, 7.4, -28)], p=[(-4, -9.4, -4.6, -5), (4, -9.4, 4.6, -5)]),
    "habla": dict(h=(0, -23), cad=(0, -10), m=[(-4.6, -13.5, -5.6, -9.5), (5.6, -15, 9.4, -19)], p=[(-2, -5, -2.4, 0), (2, -5, 2.4, 0)]),
    "guia": dict(h=(0, -23), cad=(0, -10), m=[(-5.6, -16, -10, -20), (4.6, -13.5, 5.6, -9.5)], p=[(-2, -5, -2.4, 0), (2, -5, 2.4, 0)]),
}


def nino(x, y, pose="pie", s=1.0, camisa=VERDE, pantalon="#3f5fa8", pelo="#3a2317", piel="#c98a5a", espejo=False, nina=False, cara=True):
    j = POSES[pose]
    hx, hy = j["h"]
    cx, cy = j["cad"]
    ux, uy = j.get("cue", (hx * .5, hy + 5.8))
    partes = []

    def miembro(ini, m, color, g=2.4):
        d = f"M{n(ini[0])} {n(ini[1])}L{n(m[0])} {n(m[1])}L{n(m[2])} {n(m[3])}"
        partes.append(L(d, T, g + 1.5) + L(d, color, g))
    for i, q in enumerate(j["p"]):
        miembro((cx + (-1.4 if i == 0 else 1.4), cy), q, pantalon, 2.6)
        partes.append(C(q[2] + (.5 if pose in ("paso",) else 0), q[3], 1.35, "#e9e4da", T, .7))
    for i, q in enumerate(j["m"]):
        miembro((ux + (-1.6 if i == 0 else 1.6), uy + 1), q, piel, 1.9)
    torso = f"M{n(ux)} {n(uy + 1.2)}L{n(cx)} {n(cy - .4)}"
    partes.append(L(torso, T, 7.4) + L(torso, camisa, 5.8))
    if nina:
        partes.append(P([(cx - 3, cy - 2), (cx + 3, cy - 2), (cx + 5, cy + 2.4), (cx - 5, cy + 2.4)], camisa, w=.8))
        partes.append(C(hx - 4.8, hy + .8, 1.9, pelo, T, .7) + C(hx + 4.8, hy + .8, 1.9, pelo, T, .7))
    partes.append(C(hx, hy, 4.9, piel, T, .9))
    partes.append(L(f"M{n(hx - 4.9)} {n(hy - .2)}A4.9 4.9 0 0 1 {n(hx + 4.9)} {n(hy - .2)}Q{n(hx + 2)} {n(hy - 3.4)} {n(hx)} {n(hy - 2.4)}Q{n(hx - 2.6)} {n(hy - 1.6)} {n(hx - 4.9)} {n(hy - .2)}z", T, .7, pelo))
    if cara:
        partes.append(C(hx - 1.7, hy + .7, .62, T, None) + C(hx + 1.7, hy + .7, .62, T, None) + L(f"M{n(hx - 1.3)} {n(hy + 2.4)}q1.3 1.2 2.6 0", T, .7))
    return G(f"translate({n(x)} {n(y)}) scale({n(-s if espejo else s)} {n(s)})", *partes)


def lapiz(x, y, ang=40, s=1.0):
    return G(f"translate({n(x)} {n(y)}) rotate({ang}) scale({n(s)})", P([(0, 0), (-2.2, -4.4), (2.2, -4.4)], "#f1d3a8", w=.9), P([(0, 0), (-.8, -1.6), (.8, -1.6)], T, w=.5),
             R(-2.2, -15, 4.4, 10.6, AMARILLO, .3, w=.9), R(-2.2, -17.6, 4.4, 2.6, "#f39a9a", .8, w=.9))


def golpes(y, radios, colores=None, x0=5, x1=31, hueco=False):
    paso = (x1 - x0) / max(1, len(radios) - 1) if len(radios) > 1 else 0
    return "".join(C(x0 + i * paso, y, r, (colores[i % len(colores)] if colores else ROJO if r > 2.6 else AMARILLO), T, .9) for i, r in enumerate(radios))


def suelo(y=32):
    return L(f"M3 {y}h30", "#b9c2cc", 1.2)


# ------------------------------------------------------------------ Líneas, trazos y huellas
dibujo("linea-gruesa", L("M6 18h24", T, 7))
dibujo("linea-delgada", L("M4 18h28", T, .9))
dibujo("linea-recta", L("M4 29L32 7", T, 2.2))
dibujo("linea-curva", L("M4 27C8 5 28 5 32 27", T, 2.2))
dibujo("linea-ondulada", L("M3 18q3.75-10 7.5 0t7.5 0 7.5 0 7.5 0", T, 2.2))
dibujo("linea-zigzag", L("M3 25l5-14 5 14 5-14 5 14 5-14 5 14", T, 2.2))
dibujo("linea-puntos", L("M4 18h28", T, 2.8, raya="0.1 4.6"))
dibujo("trazo-libre", L("M4 25c2-13 8-15 9-7s-6 9-4 1 10-13 12-4-6 10-4 2 8-10 11-3 1 9 5 5", AZUL, 2.4))
dibujo("trama-puntos", R(3, 3, 30, 30, "#fff", 2), *[C(6.4 + 3.9 * c + (1.95 if f % 2 else 0), 6.2 + 3.4 * f, .55 + .1 * f, T, None) for f in range(8) for c in range(7 if f % 2 == 0 else 6)])
dibujo("trama-rayas", R(3, 3, 30, 30, "#fff", 2), L("".join(f"M{x} 6v24" for x in range(7, 32, 4)), T, 1.2))
dibujo("huella-lapiz", L("M4 30q4-7 8 0t8-2", AZUL, 2.2), lapiz(21, 27.4, 42, 1.15))
dibujo("huella-mano", *[G(f"translate({x} {y}) rotate({a})", R(-1.9, -h, 3.8, h, ROJO, 1.9, None)) for x, y, a, h in ((9.5, 22, -48, 9), (12.6, 17, -14, 12), (17, 15.6, -3, 13), (21.4, 16.4, 9, 12), (25.2, 19, 24, 9.5))], C(17.6, 23.4, 8, ROJO, None))
dibujo("huella-dedo", C(18, 18, 0.1, "none", None), *[f'<ellipse cx="18" cy="18" rx="{a}" ry="{b}" fill="none" stroke="{AZUL}" stroke-width="1.5" stroke-dasharray="{r}"/>' for a, b, r in ((2, 3, "9 2"), (4.6, 6.4, "26 2.4"), (7.2, 9.8, "38 2.6"), (9.8, 13.2, "52 3"))])
dibujo("mezcla-verde", C(13, 18, 9.6, "#ffd23c"), C(23, 18, 9.6, "#3f8ae0"), L("M18 9.8a9.6 9.6 0 0 1 0 16.4a9.6 9.6 0 0 1 0-16.4z", T, 1.1, "#43a657"))
dibujo("mezcla-naranja", C(13, 18, 9.6, "#ffd23c"), C(23, 18, 9.6, "#e0463c"), L("M18 9.8a9.6 9.6 0 0 1 0 16.4a9.6 9.6 0 0 1 0-16.4z", T, 1.1, "#f08a3c"))
dibujo("mezcla-morado", C(13, 18, 9.6, "#e0463c"), C(23, 18, 9.6, "#3f8ae0"), L("M18 9.8a9.6 9.6 0 0 1 0 16.4a9.6 9.6 0 0 1 0-16.4z", T, 1.1, "#8a55b8"))

# ------------------------------------------------------------------ Texturas y sellos
LISO = R(4, 4, 28, 28, "#bfe0f5", 3) + L("M9 13l5-5M9 19l11-11", "#fff", 1.8)
RUGOSO = R(4, 4, 28, 28, "#c79a66", 3) + "".join(L(f"M{n(7.4 + 5.4 * c + (2.4 if f % 2 else 0))} {n(9.6 + 4.6 * f)}q1.7-3 3.4 0", T, 1.1) for f in range(5) for c in range(4 if f % 2 else 5) if 7.4 + 5.4 * c + (2.4 if f % 2 else 0) < 28)
dibujo("textura-lisa", LISO)
dibujo("textura-rugosa", RUGOSO)
dibujo("liso-rugoso", G("translate(0 7.6) scale(.56)", LISO), G("translate(15.8 7.6) scale(.56)", RUGOSO))
SELLO = L("M18 4a3.8 3.8 0 0 1 2.6 6.6L20 17h-4l-.6-6.4A3.8 3.8 0 0 1 18 4z", T, 1.1, CAFE) + R(9, 17, 18, 4.6, "#c9574c", 1)
dibujo("sello", SELLO, L("M7 33h22", "#c9ced6", 1), flor(18, 27.6, 5, ROJO))
dibujo("estampado", R(3, 3, 30, 30, CREMA, 1.5), *[flor(9 + 9 * c, 9 + 9 * f, 3.9, (ROJO, AZUL)[(f + c) % 2]) for f in range(3) for c in range(3)])

# ------------------------------------------------------------------ Rondas, pasos y formaciones
EQUIPO = [(VERDE, "#3a2317", "#c98a5a", False), (ROJO, "#241812", "#8d5a3a", True), (AMARILLO, "#6b4226", "#e3b48c", False), (AZUL, "#241812", "#c98a5a", True), (NARANJA, "#3a2317", "#8d5a3a", False), (MORADO, "#6b4226", "#e3b48c", True)]


def grupo(puestos, s=.44, pose="cruz"):
    orden = sorted(enumerate(puestos), key=lambda q: q[1][1])
    return "".join(nino(x, y, pose, s, EQUIPO[i % 6][0], pelo=EQUIPO[i % 6][1], piel=EQUIPO[i % 6][2], nina=EQUIPO[i % 6][3]) for i, (x, y) in orden)


RUEDA = [(18 + 11 * sin(i * pi / 3 + pi / 6), 22.4 - 8.4 * cos(i * pi / 3 + pi / 6)) for i in range(6)]
dibujo("ronda", f'<ellipse cx="18" cy="22" rx="11" ry="8" fill="none" stroke="#c98a5a" stroke-width="1.2" stroke-dasharray="2 1.6"/>', grupo(RUEDA))
dibujo("fila-ninos", suelo(27), grupo([(5.4, 26.6), (13.8, 26.6), (22.2, 26.6), (30.6, 26.6)], .5, "pie"))
dibujo("uno-solo", suelo(33), nino(18, 32.6, "pie", 1.12))
dibujo("formacion-bloque", R(2.5, 2.5, 31, 31, CREMA, 1.5), *[C(9 + 9 * c, 9 + 9 * f, 2.9, AZUL) for f in range(3) for c in range(3)])
dibujo("formacion-fila", R(2.5, 2.5, 31, 31, CREMA, 1.5), *[C(6.6 + 5.7 * c, 18, 2.4, AZUL) for c in range(5)])
dibujo("formacion-circulo", R(2.5, 2.5, 31, 31, CREMA, 1.5), *[C(18 + 10 * sin(i * pi / 4), 18 - 10 * cos(i * pi / 4), 2.4, AZUL) for i in range(8)])
dibujo("rotacion-bloque", G("translate(18 19) rotate(24) scale(.78) translate(-18 -18)", *[C(9 + 9 * c, 9 + 9 * f, 2.9, AZUL) for f in range(3) for c in range(3)]), L("M5 12A15.6 15.6 0 0 1 28 6.4", NARANJA, 1.8), L("M24.6 3.4l3.8 3-3.4 3.4", NARANJA, 1.8))
dibujo("transicion", *[C(8.4 + 5.6 * sin(i * pi / 3), 18 - 5.6 * cos(i * pi / 3), 1.8, AZUL, w=.9) for i in range(6)], flecha(16, 18, 21.4, 18, NARANJA, 1.8), *[C(25 + 4.6 * c, 13.4 + 4.6 * f, 1.8, AZUL, w=.9) for f in range(3) for c in range(2)])
dibujo("posiciones", R(3, 3, 30, 30, CREMA, 1), L("M13 3v30M23 3v30M3 13h30M3 23h30", "#c9b98d", .8), C(8, 8, 2.6, ROJO), C(18, 18, 2.6, AZUL), C(28, 8, 2.6, VERDE), C(8, 28, 2.6, AMARILLO), C(28, 28, 2.6, MORADO))
PIE = L("M0 0c-2.2 0-2.8-3-2.2-5.4s1.4-4.6 3-4.2 1.4 2.6 1 4.8.4 4.8-1.8 4.8z", T, .8, CAFE)


def pie(x, y, ang=0, s=1.0, otro=False):
    return G(f"translate({n(x)} {n(y)}) rotate({ang}) scale({n(-s if otro else s)} {n(s)})", PIE)


dibujo("adelante-atras", flecha(10, 30, 10, 6, VERDE, 2.6, 4.4), flecha(26, 6, 26, 30, NARANJA, 2.6, 4.4), pie(16, 17, 0, .72), pie(20, 13, 0, .72, True), pie(20, 24, 180, .72), pie(16, 28, 180, .72, True))
dibujo("paso-adelante", flecha(27, 31, 27, 5, VERDE, 2.6, 4.4), pie(9, 32, 0, 1), pie(16, 23, 0, 1, True), pie(9, 14, 0, 1))
dibujo("paso-atras", flecha(27, 5, 27, 31, NARANJA, 2.6, 4.4), pie(9, 32, 0, 1), pie(16, 23, 0, 1, True), pie(9, 14, 0, 1))
dibujo("cuatro-pasos", *[pie(6 + 8 * i, 20 if i % 2 else 28, 0, 1, bool(i % 2)) + tx(6 + 8 * i, 8.4 if i % 2 else 16.4, i + 1, 6) for i in range(4)])
dibujo("cambio-direccion", L("M8 32V16q0-5 5-5h16", AZUL, 3), L("M24 5.4l6 5.6-6 5.6", AZUL, 3), pie(15.6, 29, 0, .7), pie(21, 24, 90, .7))
dibujo("giro", L("M6.5 27A13.4 5.4 0 1 0 9 22.6", NARANJA, 1.7), L("M12 20.4l-3.6 2.2 2 3.6", NARANJA, 1.7), nino(18, 27, "cruz", .84))
dibujo("secuencia", nino(6.6, 28, "alto", .5), nino(18, 28, "medio", .56, AZUL), nino(29.4, 28, "alto", .5), L("M10.8 32h3M22.4 32h3", NARANJA, 1.4), suelo(29))
dibujo("salto", nino(18, 32, "salta", 1.0), L("M11 33.6h14M13 30.4v1.4M23 30.4v1.4", "#8a93a0", 1.1))
dibujo("camino-redondo", C(18, 18, 13, "none", CAFE, 3.4), C(18, 18, 13, "none", "#f4dcae", 1.6), C(18, 5, 2.4, ROJO))
S_ = "M18 33C2 31 2 23 12 21.4S34 17 28 11 10 12 12 3"
dibujo("camino-serpentina", L(S_, CAFE, 3.6), L(S_, "#f4dcae", 1.8))
dibujo("camino-cruce", L("M6 30L30 6M6 6l24 24", CAFE, 3.6), L("M6 30L30 6M6 6l24 24", "#f4dcae", 1.8), C(6, 6, 2.6, ROJO), C(30, 6, 2.6, AZUL))
dibujo("camino-recto", L("M18 32V4", CAFE, 3.6), L("M18 32V4", "#f4dcae", 1.8))
dibujo("planimetria", R(2.5, 2.5, 31, 31, CREMA, 1.5), C(18, 18, 11, "none", AZUL, 1.4), L("M10 26L26 10M10 10l16 16", NARANJA, 1.4, raya="2.4 1.8"), C(18, 7, 2, ROJO, w=.8), C(18, 29, 2, VERDE, w=.8), C(7, 18, 2, AMARILLO, w=.8), C(29, 18, 2, MORADO, w=.8))
dibujo("cuadricula-pasos", R(3, 3, 30, 30, CREMA, .6), L("M10.5 3v30M18 3v30M25.5 3v30M3 10.5h30M3 18h30M3 25.5h30", "#b7a572", .8), pie(6.8, 32, 0, .62), pie(6.8, 24.4, 0, .62, True), pie(6.8, 16.8, 0, .62), pie(11.4, 14.4, 90, .62, True), pie(19, 14.4, 90, .62), L("M29.4 14.2h.1", NARANJA, 3))
dibujo("trayectoria-recta", nino(8, 31, "paso", .66), flecha(15, 30, 32, 30, NARANJA, 2, 3.4))

# ------------------------------------------------------------------ El cuerpo: niveles, ángulos y simetrías
dibujo("nivel-alto", suelo(34), nino(18, 33, "alto", 1.0))
dibujo("nivel-medio", suelo(34), nino(18, 33, "medio", 1.16, AZUL))
dibujo("nivel-bajo", suelo(30), nino(18.4, 29.4, "bajo", 1.18, NARANJA))
dibujo("estatua", R(9, 30.4, 18, 3.4, GRIS, .6), nino(17, 30, "equilibrio", .98, "#aab4c0", "#8b96a4", "#77828f", "#ccd4dd"))
dibujo("equilibrio", suelo(34), nino(17, 33, "equilibrio", 1.08))
dibujo("angulo-corporal", suelo(34), nino(18, 33, "angulo", 1.1), L("M7.8 12.4v4.2h4.2M28.2 12.4v4.2H24", NARANJA, 1.4))
dibujo("triangulo-cuerpo", nino(18, 32, "triangulo", 1.08), L("M18 18.6L6 34h24z", NARANJA, 1.3, raya="2.4 1.8"))
dibujo("perimetro-grupo", grupo([(11, 27), (18, 27), (25, 27)], .56, "pie"), L("M4 31h28V10q0-3-3-3H7q-3 0-3 3z", NARANJA, 1.5, raya="2.4 1.8"))
dibujo("espejo-corporal", L("M18 3v30", "#8a93a0", 1.2, raya="2.6 2"), nino(9.4, 32, "guia", .84), nino(26.6, 32, "guia", .84, espejo=True))
dibujo("sin-espejo", L("M18 3v30", "#8a93a0", 1.2, raya="2.6 2"), nino(9.4, 32, "guia", .84), nino(26.6, 32, "medio", .9))
dibujo("tension", suelo(34), nino(18, 33, "cruz", 1.08, ROJO), L("M4.6 11.6l1.6 1.6M3.6 14.6h2.2M31.4 11.6l-1.6 1.6M32.4 14.6h-2.2", NARANJA, 1.3))

# ------------------------------------------------------------------ Pulso, compases y ritmos (grande: golpe fuerte)
dibujo("pulso", golpes(18, [2.8, 2.8, 2.8, 2.8, 2.8], [ROJO]))
dibujo("sin-pulso", *[C(x, 18, 2.6, ROJO) for x in (4, 9.6, 21, 24.8, 32.2)])
dibujo("acento", golpes(19, [4.8, 2, 2, 2], x0=8, x1=31), L("M8 10.4V7.6M2.8 13l-1.8-2M13.2 13l1.8-2", NARANJA, 1.4))
dibujo("compas-2", golpes(18, [3.8, 2], x0=6.4, x1=13), L("M18 10v16", T, 1.2), golpes(18, [3.8, 2], x0=23, x1=30))
dibujo("compas-3", golpes(18, [3.4, 1.7, 1.7], x0=5, x1=14.4), L("M18 10v16", T, 1.2), golpes(18, [3.4, 1.7, 1.7], x0=22, x1=31.6))
dibujo("compas-4", L("M3 8v20M33 8v20", T, 1.3), golpes(18, [4, 2.2, 2.2, 2.2], x0=9, x1=29.4))
dibujo("suma-repetida", *[R(2.4 + 11 * i, 11, 9.2, 14, CREMA, 4.4, w=.9) + C(7 + 11 * i, 15, 2.1, ROJO, w=.8) + C(7 + 11 * i, 21, 2.1, AMARILLO, w=.8) for i in range(3)])
dibujo("suma-ritmica", R(2.4, 9, 11, 18, CREMA, 4.4, w=.9), C(7.9, 14.4, 2.1, ROJO, w=.8), C(7.9, 21.4, 2.1, ROJO, w=.8), L("M16.6 18h3.6M18.4 16.2v3.6", T, 1.4), R(22.6, 6, 11, 24, CREMA, 4.4, w=.9), *[C(28.1, 11.4 + 6.6 * i, 2.1, AMARILLO, w=.8) for i in range(3)])
dibujo("eco", C(6, 18, 3, ROJO), C(13.4, 18, 3, ROJO), L("M18.4 13.6q2.6 4.4 0 8.8", NARANJA, 1.3), L("M20.8 11.8q3.6 6.2 0 12.4", NARANJA, 1.1), C(26.4, 18, 2.6, "#fff", ROJO, 1.3), C(32.4, 18, 2.6, "#fff", ROJO, 1.3))
dibujo("metronomo", P([(13, 5), (23, 5), (28.6, 32), (7.4, 32)], CAFE), P([(15, 8.4), (21, 8.4), (23.6, 23), (12.4, 23)], CREMA, w=.8), L("M18 24.6L25.4 6", T, 1.4), R(21.2, 10.6, 4.6, 3.4, ROJO, .6, w=.8), R(9.4, 25.6, 17.2, 3.2, "#8a5a2b", .6, w=.8))
dibujo("sonido-largo", R(3, 15, 30, 6, AZUL, 3))
dibujo("sonido-corto", R(3, 15, 7, 6, AZUL, 3))
dibujo("largo-corto", R(3, 9, 30, 6, AZUL, 3), R(3, 21, 7, 6, NARANJA, 3))
dibujo("patron-creciente", *[C(5 + 8.6 * c, 30 - 7 * f, 2.6, (ROJO, NARANJA, AMARILLO, VERDE)[c], w=.9) for c in range(4) for f in range(c + 1)])
dibujo("patron-decreciente", *[C(5 + 8.6 * c, 30 - 7 * f, 2.6, (VERDE, AMARILLO, NARANJA, ROJO)[c], w=.9) for c in range(4) for f in range(4 - c)])
dibujo("patron-ritmico", golpes(18, [3.2, 1.7, 1.7, 3.2, 1.7, 1.7], x0=4.6, x1=31.6))
dibujo("acelerando", *[C(x, 18, 2, ROJO, w=.9) for x in (3.4, 12.6, 20, 25.4, 29.4, 33)], flecha(4, 27, 31, 27, NARANJA, 1.4, 2.6))
dibujo("ritardando", *[C(x, 18, 2, ROJO, w=.9) for x in (3, 6.6, 10.6, 16, 23.4, 32.6)], flecha(4, 27, 31, 27, AZUL, 1.4, 2.6))
dibujo("polirritmia", L("M4 6v24M33 6v24", "#b9c2cc", 1.2), *[C(7.4 + 7 * i, 12, 2.7, ROJO) for i in range(4)], *[R(4.9 + 9.33 * i, 21.5, 5, 5, AZUL, .6) for i in range(3)])
dibujo("dos-contra-tres", L("M4 12h28M4 24h28", "#b9c2cc", 1), C(5, 12, 2.8, ROJO), C(18.6, 12, 2.8, ROJO), *[R(2.4 + 9.1 * i, 21.4, 5.2, 5.2, AZUL, .6) for i in range(3)], tx(33, 14.6, 2, 7), tx(33, 26.8, 3, 7))
dibujo("coincidencia", L("M3 12h30M3 24h30", "#b9c2cc", 1), *[C(3.6 + 4.8 * k, 12, 1.9, ROJO if k in (0, 6) else AMARILLO, w=.9) for k in (0, 2, 4, 6)], *[R(1.7 + 4.8 * k, 22.1, 3.8, 3.8, ROJO if k in (0, 6) else AZUL, .4, w=.9) for k in (0, 3, 6)], L("M3.6 6v24M32.4 6v24", NARANJA, 1.2, raya="2 1.6"))
dibujo("capas-sonoras", R(3, 5, 30, 7, ROJO, 1.6), R(3, 14.5, 18, 7, AZUL, 1.6), R(23, 14.5, 10, 7, AZUL, 1.6), *[R(3 + 10.5 * i, 24, 7, 7, VERDE, 1.6) for i in range(3)])
dibujo("partitura-grafica", R(2.5, 4, 31, 28, "#fff", 1.4), L("M5 12q3-6 6 0t6 0 6 0 6 0", ROJO, 1.8), *[C(7 + 5.4 * i, 20, 1.5, AZUL, None) for i in range(5)], R(5.4, 25, 9, 3, VERDE, 1.4, None), R(19, 25, 9, 3, VERDE, 1.4, None))


# ------------------------------------------------------------------ Notas musicales
def cabeza(x, y, llena=True, s=1.0):
    return f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(4.4 * s)}" ry="{n(3.2 * s)}" transform="rotate(-20 {n(x)} {n(y)})" fill="{T if llena else "#fff"}" stroke="{T}" stroke-width="{n(1.9 * s)}"/>'


def nota(x, y, tipo="negra", s=1.0):
    r = cabeza(x, y, tipo != "blanca" and tipo != "redonda", s)
    return r + ("" if tipo == "redonda" else L(f"M{n(x + 4.6 * s)} {n(y - 1.4 * s)}V{n(y - 20 * s)}", T, 1.7 * s))


dibujo("nota-redonda", cabeza(18, 18, False, 1.6))
dibujo("nota-blanca", nota(15, 27, "blanca", 1.1))
dibujo("nota-negra", nota(15, 27, "negra", 1.1))
CORCHEAS = nota(9, 27, "negra") + nota(23, 27, "negra") + L("M13.6 8.6h14", T, 3.6)
dibujo("nota-corcheas", CORCHEAS)
dibujo("nota-silencio", L("M14.6 5.6l6.4 8-4.4 5.2 6 8.2c-5.6-2.6-8.6-.4-5.2 4.2-6.6-3.2-7.2-9-1.4-9.6l-5.2-6.2 5-5.2z", T, 1, T))
dibujo("dos-negras", nota(7, 26, "negra", .84), nota(22, 26, "negra", .84))
dibujo("fraccion-sonora", R(3, 5, 30, 6.4, ROJO, 1), R(3, 14.8, 14.4, 6.4, NARANJA, 1), R(18.6, 14.8, 14.4, 6.4, NARANJA, 1), *[R(3 + 7.7 * i, 24.6, 6.9, 6.4, AMARILLO, 1) for i in range(4)])
dibujo("suma-duraciones", nota(6, 24, "negra", .62), nota(14.6, 24, "negra", .62), L("M20.4 20h3.6M22.2 18.2v3.6", T, 1.2), nota(28, 24, "blanca", .62))
PENTA = L("M3 10h30M3 14h30M3 18h30M3 22h30M3 26h30", "#7c8794", .7)
dibujo("escala-notas", PENTA, *[cabeza(6 + 4.6 * i, 27 - 2.6 * i, True, .5) for i in range(6)], flecha(6, 14, 17, 6.4, NARANJA, 1.3, 2.4))
dibujo("composicion-ritmica", L("M3 26h30M3 8v18M18 8v18M33 8v18", T, 1), nota(5.8, 24, "negra", .4), nota(10, 24, "negra", .4), nota(14, 24, "blanca", .4), *[nota(20.3 + 3.5 * i, 24, "negra", .36) for i in range(4)])
dibujo("forma-ab", R(2.4, 9, 14.8, 18, "#ffd9d3", 1.4), R(18.8, 9, 14.8, 18, "#d5e6fa", 1.4), tx(9.8, 22.4, "A", 13), tx(26.2, 22.4, "B", 13))
dibujo("altura-sonido", PENTA, cabeza(9, 26, True, .72), cabeza(26, 9.4, True, .72), flecha(17.6, 26, 17.6, 9.6, NARANJA, 1.5, 2.8))
ONDA = lambda y, a, c: L(f"M3 {y}q1.9-{a} 3.75 0t3.75 0 3.75 0 3.75 0 3.75 0 3.75 0 3.75 0 3.75 0", c, 1.6)  # noqa: E731
dibujo("intensidad", ONDA(9, 4, AZUL), ONDA(24, 17, ROJO))
dibujo("sonido-suave", ONDA(18, 5, AZUL))
dibujo("sonido-fuerte", ONDA(18, 26, ROJO))
dibujo("matiz", L("M4 18L32 8M4 18l28 10", T, 1.8), *[C(9 + 6 * i, 18, .8 + .6 * i, ROJO, None) for i in range(4)])
dibujo("vibracion", L("M4 18Q18 6 32 18", "#9fb4cc", 1), L("M4 18Q18 30 32 18", "#9fb4cc", 1), L("M4 18Q18 11 32 18", AZUL, 1.3), L("M4 18Q18 25 32 18", AZUL, 1.3), R(1.8, 13, 2.6, 10, CAFE, .6), R(31.6, 13, 2.6, 10, CAFE, .6))
dibujo("ondas-sonido", P([(4, 14), (9, 14), (15, 8.4), (15, 27.6), (9, 22), (4, 22)], ROJO), L("M19.4 13q3 5 0 10M23.6 9.8q5 8.2 0 16.4M27.8 6.6q7 11.4 0 22.8", AZUL, 1.8))
VASO = lambda x, h: P([(x - 4.4, 8), (x + 4.4, 8), (x + 3.4, 30), (x - 3.4, 30)], "#f4fbff") + P([(x - 3.4 - (h - 2) * .045, 30 - h), (x + 3.4 + (h - 2) * .045, 30 - h), (x + 3.3, 29.6), (x - 3.3, 29.6)], "#6db6ea", None)  # noqa: E731
dibujo("vasos-agua", VASO(6.6, 5), VASO(18, 11), VASO(29.4, 18))
dibujo("vaso-poca-agua", G("translate(18 0) scale(1.2 1) translate(-18 0)", VASO(18, 4)))
dibujo("vaso-mucha-agua", G("translate(18 0) scale(1.2 1) translate(-18 0)", VASO(18, 19)))

# ------------------------------------------------------------------ Teatro, títeres e historias
MURO = R(3, 4, 30, 28, "#ffe9b8", 1)
dibujo("teatrino", MURO, R(3, 28, 30, 5, CAFE, .6), L("M3 5c3 8 6 14 1.6 23H3zM33 5c-3 8-6 14-1.6 23H33z", T, 1, ROJO), L("M3 4h30v3.4q-3.75 4.6-7.5 0-3.75 4.6-7.5 0-3.75 4.6-7.5 0Q6.75 12 3 7.4z", T, 1, ROJO), estrella(18, 19.4, 5))
dibujo("titere", L("M18 34V22", CAFE, 2.4), L("M12.6 9.4q-3-8 .4-8t3.4 7.4M23.4 9.4q3-8-.4-8t-3.4 7.4", T, 1, "#f3f0ea"), C(18, 13.6, 7.2, "#f3f0ea"), C(15.4, 12.8, .9, T, None), C(20.6, 12.8, .9, T, None), C(18, 15.4, .9, "#f08aa0", None), L("M16 17.4q2 1.6 4 0", T, .8), P([(13, 20), (23, 20), (25.4, 28), (10.6, 28)], AZUL))
ESCENAS = [C(5, 6, 1.7, AMARILLO, None) + L("M2 13q2.6-3 5.6 0", VERDE, 1.6), L("M2.4 5.4q2-2 4 0t3 0M2.4 8.6q2-2 4 0t3 0", AZUL, 1.1), casa(5.6, 13, .5, w=.6)]


def tira(resaltar=None, escenas=ESCENAS):
    s = []
    for i in range(3):
        claro = resaltar is not None and i != resaltar
        s.append(G(f"translate({n(1.6 + 11.2 * i)} 10)", R(0, 0, 10.4, 15, "#fff" if not claro else "#f3f4f6", .8, NARANJA if resaltar == i else ("#b9c2cc" if claro else T), 2.2 if resaltar == i else 1), G("", escenas[i]) if not claro else f'<g opacity=".35">{escenas[i]}</g>'))
    return "".join(s)


dibujo("storyboard", tira())
dibujo("vineta-inicial", tira(0))
dibujo("vineta-final", tira(2))
dibujo("causa-efecto", L("M4 12a3.6 3.6 0 0 1 .4-7.2A5 5 0 0 1 13.6 5a3.6 3.6 0 0 1 .4 7z", T, 1, GRIS), L("M5.4 15.6l-1 3M9.4 15.6l-1 3M13.4 15.6l-1 3", AZUL, 1.4), flecha(16.4, 18, 21, 18, NARANJA, 1.8, 2.8), L("M21.6 20a6.6 6.6 0 0 1 13.2 0z", T, 1, ROJO), L("M28.2 20v9.4q0 2.6-2.6 2.2", T, 1.3))
dibujo("kamishibai", R(8, 7, 20, 21, CAFE, .8), R(10.6, 10, 14.8, 15, CIELO, .4, w=.8), L("M10.6 21q4-6 7.4-1t7.4-2v7H10.6z", T, .8, VERDE), C(21.6, 13.6, 1.8, AMARILLO, w=.6), P([(8, 7), (2, 4), (2, 31), (8, 28)], "#c68a4e"), P([(28, 7), (34, 4), (34, 31), (28, 28)], "#c68a4e"))
dibujo("encuadre", R(3, 5, 30, 26, CIELO, 1, "#b9c2cc"), L("M3 24q8-8 15-2t15-2v11H3z", "#b9c2cc", .8, PASTO), casa(20, 26, .9), L("M9.6 15V9.6h5M31 15V9.6h-5M9.6 23v5.4h5M31 23v5.4h-5", ROJO, 2))
dibujo("relampago-catatumbo", R(2.5, 2.5, 31, 31, NOCHE, 1.5), L("M8 8.6a3 3 0 0 1 .4-6h15a3.4 3.4 0 0 1 .6 6.4z", None or "#8f9cc9", .8, "#6f7db0"), L("M17 9.4l-4.4 8h4l-3 7.6 8-10h-4.4l3.4-5.6z", "#ffe27a", .8, "#fff3b0"), L("M25.6 9.4l-2 4h2.2l-2 4.4", "#ffe27a", 1.2), R(2.9, 26, 30.2, 7.1, "#31548f", 0, None), casa(27, 26.6, .5, w=.7), L("M25 26.6v3M29 26.6v3", CAFE, 1), L("M5 29.4q2-1.2 4 0t4 0", "#8fb4e8", .9))
dibujo("libreto", R(6, 2.6, 24, 31, "#fff", 1.2), *[L(f"M9.4 {y}h4.6", ROJO, 1.7) + L(f"M16.4 {y}h{a}M9.4 {y + 3.2}h{b}", "#7c8794", 1.1) for y, a, b in ((8, 10, 14), (16, 8, 16), (24, 10, 11))])
dibujo("acotacion", R(3, 6, 30, 24, "#fff", 1.2), L("M6.4 11h4.6", ROJO, 1.8), tx(10, 22.4, "(", 14, NARANJA), tx(26, 22.4, ")", 14, NARANJA), L("M13.6 18.4h9", NARANJA, 1.8), L("M6.4 26h20", "#7c8794", 1.1))
BOCA = lambda x, y, f, lado: L(f"M{x} {y}h10a2.4 2.4 0 0 1 2.4 2.4v3.2a2.4 2.4 0 0 1-2.4 2.4h-{4 if lado else 7}l-{2.4 if not lado else 0} 3.4-{0 if not lado else -2.4}-3.4H{x}a2.4 2.4 0 0 1-2.4-2.4v-3.2A2.4 2.4 0 0 1 {x} {y}z", T, 1, f)  # noqa: E731
dibujo("dialogo", nino(8, 34, "pie", .62), nino(28, 34, "pie", .62, ROJO, nina=True), R(2, 3, 14, 8, "#fff", 2.6), P([(6, 10.6), (10.4, 10.6), (8, 14.4)], "#fff", None), L("M6 11l2 3.4 2.4-3.4", T, 1), R(20, 3, 14, 8, "#ffe9b8", 2.6), P([(26, 10.6), (30.4, 10.6), (28, 14.4)], "#ffe9b8", None), L("M26 11l2 3.4 2.4-3.4", T, 1), L("M5 6h8M5 8.4h5M23 6h8M23 8.4h5", "#7c8794", 1))
dibujo("pausa-comica", R(4, 4, 28, 13, "#fff", 4), P([(12, 16.4), (17, 16.4), (13, 22)], "#fff", None), L("M12 17l1 5 4-5", T, 1.1), *[C(11 + 7 * i, 10.5, 1.8, T, None) for i in range(3)], C(26, 27, 6.4, AMARILLO), L("M22.8 25.8l1.6-1.2 1.6 1.2M26.8 25.8l1.4-1.2 1.6 1.2", T, .9), L("M22.6 28h7q-.8 3.4-3.5 3.4T22.6 28z", T, .8, "#8c2f2a"))
dibujo("dilema", L("M18 34V22L7 8M18 22L29 8", CAFE, 5.4), L("M18 34V22L7 8M18 22L29 8", "#f4dcae", 3), L("M3.4 11.4L6.2 6l5.4 2.4M32.6 11.4L29.8 6l-5.4 2.4", T, 1.6), tx(18, 13, "?", 13, ROJO))
dibujo("improvisacion", suelo(34), nino(15, 33, "habla", .96, NARANJA), P([(27, 3), (22.6, 11.4), (26, 11.4), (24, 18.4), (31.4, 9.4), (27.6, 9.4), (30.4, 3)], AMARILLO))
dibujo("mascara-geometrica", R(6, 4, 24, 28, NARANJA, 3), C(12.6, 13.6, 3.8, "#fff"), C(23.4, 13.6, 3.8, "#fff"), C(12.6, 13.6, 1.4, T, None), C(23.4, 13.6, 1.4, T, None), P([(18, 15), (21.4, 22), (14.6, 22)], AZUL), R(11.6, 25, 12.8, 3.6, ROJO, .6))
dibujo("mascara-ojos", C(18, 18, 14, "#fbe3c0"), C(12.4, 15.6, 4.6, "#fff", ROJO, 1.8), C(23.6, 15.6, 4.6, "#fff", ROJO, 1.8), C(12.4, 15.6, 1.6, T, None), C(23.6, 15.6, 1.6, T, None), L("M13 26q5 3 10 0", T, 1.2))
dibujo("mimica", suelo(34), nino(18, 33, "angulo", 1.08, GRIS, T, piel="#fff"), L("M4.4 7l2.6 1.4M31.6 7L29 8.4M4 12.6h2.6M32 12.6h-2.6", NARANJA, 1.3))

# ------------------------------------------------------------------ Dibujar por pasos: figuras de la naturaleza
FRAILEJON = L("M15.4 34q1-8 0-15h5.2q-1 7 0 15z", T, 1, "#9a7a50") + L("M15.6 24q2.4 1.6 4.8 0M15.4 28.6q2.6 1.6 5.2 0", T, .7) + "".join(G(f"translate(18 17.4) rotate({a})", L("M0 0q-2.8-6.4 0-13q2.8 6.6 0 13z", T, .8, c)) for a, c in ((-105, "#7fae7a"), (105, "#7fae7a"), (-78, "#93c08c"), (78, "#93c08c"), (-50, "#7fae7a"), (50, "#7fae7a"), (-24, "#a9cfa0"), (24, "#a9cfa0"), (0, "#c3dfb8"))) + C(11.6, 5.4, 1.8, AMARILLO, w=.7) + C(24.4, 5.4, 1.8, AMARILLO, w=.7)
dibujo("frailejon", FRAILEJON)
dibujo("frailejon-figuras", R(15, 18, 6, 15.6, CAFE, .2), *[P([(18 + 14 * sin(a), 17.6 - 14 * cos(a)), (18 + 3.2 * cos(a), 17.6 + 3.2 * sin(a)), (18 - 3.2 * cos(a), 17.6 - 3.2 * sin(a))], VERDE, w=.9) for a in (-1.7, -1.13, -.57, 0, .57, 1.13, 1.7)])
PLUMAS = L("M16 13C12 8.6 7 6.6 2 5.4L4 8 1 8.4 3.4 10.6 .8 11.6 3.6 13.2 1.6 14.8 5.2 15.6C9.6 16.4 13 18.6 15 22z", T, 1, "#2f3440") + L("M6.6 10.4c3.4.8 6.4 2.6 8.6 5.2", "#f4f4f4", 2)
CONDOR = PLUMAS + G("translate(36 0) scale(-1 1)", PLUMAS) + P([(16, 24), (20, 24), (23, 33), (18, 31.6), (13, 33)], "#2f3440", w=1) + f'<ellipse cx="18" cy="19" rx="4" ry="7.4" fill="#2f3440" stroke="{T}" stroke-width="1"/>' + f'<ellipse cx="18" cy="12.2" rx="4" ry="2" fill="#fff" stroke="{T}" stroke-width=".9"/>' + C(18, 8.4, 3, "#d98f86", w=.9) + P([(17, 8.6), (19, 8.6), (18, 12)], "#f0e2b8", w=.6) + C(16.8, 7.4, .5, T, None) + C(19.2, 7.4, .5, T, None)
dibujo("condor", CONDOR)
dibujo("condor-figuras", P([(18, 14), (2, 8), (12, 24)], "#5a6272"), P([(18, 14), (34, 8), (24, 24)], "#5a6272"), P([(18, 31), (13, 14), (23, 14)], "#3c4250"), C(18, 10, 4, "#e8b4a0"))
dibujo("pasos-casa", R(2, 18, 7, 7, AMARILLO, .3), R(13.6, 18, 7, 7, AMARILLO, .3), P([(12.6, 18), (17.1, 12), (21.6, 18)], ROJO), R(26, 18, 7, 7, AMARILLO, .3), P([(25, 18), (29.5, 12), (34, 18)], ROJO), R(28.2, 21, 2.6, 4, CAFE, .2, w=.8), *[tx(x, 9, i, 6) for i, x in ((1, 5.5), (2, 17.1), (3, 29.5))])
dibujo("paso-cuadrado", R(9, 14, 18, 18, "#fff", .4, T, 1.6))
dibujo("proporcion-figura", nino(10, 33, "pie", .92), G("translate(27 33)", nino(0, 0, "pie", .92, cara=False), C(0, -21, 8.4, "#c98a5a"), L("M-8.4-21A8.4 8.4 0 0 1 8.4-21Q3-26 0-25T-8.4-21z", T, .8, "#3a2317"), C(-3, -20, 1, T, None), C(3, -20, 1, T, None)), L("M4 3.4l3 3.4 5.4-5.8", VERDE, 1.8))
dibujo("proporcion-casa", suelo(33), R(3, 14, 18, 18.6, "#fff1cf", .4), P([(1, 14), (12, 4), (23, 14)], ROJO), R(8.6, 20, 7, 12.6, CAFE, .4), nino(28, 32.6, "pie", .5))
dibujo("sin-proporcion-casa", suelo(33), R(3, 24, 9, 8.6, "#fff1cf", .4), P([(2, 24), (7.5, 18.4), (13, 24)], ROJO), R(6.2, 27.6, 2.8, 5, CAFE, .2, w=.8), nino(24, 32.6, "pie", 1.04))
dibujo("sembrar-pasos", G("translate(1.4 8)", R(0, 0, 10, 20, CREMA, 1.2, w=.9), L("M1.6 14h6.8", CAFE, 2), C(5, 12, 1.4, "#8a5a2b", w=.7)), G("translate(13 8)", R(0, 0, 10, 20, CREMA, 1.2, w=.9), L("M1.6 14h6.8", CAFE, 2), L("M3 4v2.4M5 6v2.4M7 4v2.4", AZUL, 1.2)), G("translate(24.6 8)", R(0, 0, 10, 20, CREMA, 1.2, w=.9), L("M1.6 14h6.8", CAFE, 2), L("M5 13V6M5 9q-3 0-3-3 3 0 3 3zM5 8q3 0 3-3-3 0-3 3z", VERDE, 1, "#8fd08a")), *[tx(6.4 + 11.6 * i, 26.6, i + 1, 5) for i in range(3)])

# ------------------------------------------------------------------ Capas, planos y volumen
dibujo("collage", P([(4, 6), (22, 3.6), (24, 21), (6, 23.6)], AZUL), P([(13, 13), (32, 11), (33, 29), (15, 32)], AMARILLO), C(19, 18, 6, ROJO), tri(12, 26.6, 5, VERDE))
dibujo("capas", R(3, 3, 19, 19, AZUL, 1), R(8.5, 8.5, 19, 19, AMARILLO, 1), R(14, 14, 19, 19, ROJO, 1))
dibujo("sin-capas", R(2.4, 13, 9.4, 9.4, AZUL, .8), R(13.4, 13, 9.4, 9.4, AMARILLO, .8), R(24.4, 13, 9.4, 9.4, ROJO, .8))
dibujo("conserva-forma", tri(9, 20, 8, AMARILLO), flecha(17, 18, 21, 18, NARANJA, 1.6, 2.6), tri(28, 18, 8, AMARILLO, pi))
dibujo("orden-planos", R(5, 5, 20, 20, AZUL, 1), C(23, 23, 9, ROJO))
dibujo("orden-planos-atras", C(23, 23, 9, ROJO), R(5, 5, 20, 20, AZUL, 1))
dibujo("circulo-plano", C(18, 18, 13, "#6fb1ea"))
DEG = f'<defs><radialGradient id="e" cx=".66" cy=".3" r=".85"><stop offset="0" stop-color="#eaf6ff"/><stop offset=".45" stop-color="#6fb1ea"/><stop offset="1" stop-color="#1e4b7d"/></radialGradient></defs>'
ESFERA = lambda x, y, r: C(x, y, r, "url(#e)")  # noqa: E731
dibujo("esfera", DEG, '<ellipse cx="15" cy="30.6" rx="11" ry="2.6" fill="#1f2430" opacity=".28"/>', ESFERA(18, 17, 12.6))
dibujo("luz-sombra", DEG, C(30, 6, 3.6, AMARILLO, w=.9), L("M25.4 8.4l-2.6 1.4M27 11.4l-1.6 2.4", AMARILLO, 1.5), '<ellipse cx="9.6" cy="30.4" rx="8.6" ry="2.6" fill="#1f2430" opacity=".5"/>', ESFERA(17, 21, 9))


def paisaje(resalta=None):
    g = lambda i, *p: "".join(p) if resalta in (None, i) else f'<g opacity=".22">{"".join(p)}</g>'  # noqa: E731
    return (R(2, 3, 32, 30, "#fff", 1.2) + g(0, R(2, 3, 32, 17, CIELO, 1.2, None), P([(2.6, 22), (11, 9), (18, 18), (24, 11), (33.4, 22)], "#8fa7c4", w=.9))
            + g(1, L("M2.6 32.4V24q8-5 15-2.4t15.8-1.6v12.4z", T, .8, PASTO), casa(20, 26, .72, w=.8)) + g(2, arbol(8.4, 32.4, 1.24, .9), nino(28, 32.4, "pie", .46)) + R(2, 3, 32, 30, "none", 1.2))


dibujo("paisaje", paisaje())
dibujo("capa-fondo", paisaje(0))
dibujo("capa-medio", paisaje(1))
dibujo("capa-frente", paisaje(2))
dibujo("horizonte", R(2, 3, 32, 30, CIELO, 1.2), R(2.5, 19, 31, 13.5, PASTO, .8, None), C(26, 10, 3, AMARILLO, w=.8), R(2, 3, 32, 30, "none", 1.2), L("M2.6 19h30.8", ROJO, 2.2))
CAMINO = R(2, 3, 32, 30, CIELO, 1.2) + R(2.5, 15, 31, 17.5, PASTO, .8, None) + P([(18, 15), (29, 32.4), (7, 32.4)], "#c9b08a", w=.9) + L("M18 18.4v1.6M18 22.6v2.4M18 28v3.4", "#fff", 1.1)
dibujo("camino-perspectiva", CAMINO, R(2, 3, 32, 30, "none", 1.2))
dibujo("punto-fuga", CAMINO, L("M2.6 32L18 15 33.4 32M2.6 5L18 15 33.4 5", "#7c8794", .8, raya="1.8 1.4"), C(18, 15, 2.5, ROJO), R(2, 3, 32, 30, "none", 1.2))
dibujo("lineas-fuga", R(2, 3, 32, 30, "#fff", 1.2), L("M3 32L18 15 33 32M3 4L18 15 33 4M3 22L18 15l15 7", ROJO, 1.6), C(18, 15, 1.4, T, None))
dibujo("lineas-paralelas", R(2, 3, 32, 30, "#fff", 1.2), L("M7 8h22M7 14.6h22M7 21.2h22M7 27.8h22", ROJO, 1.6))
dibujo("postes", R(2, 3, 32, 30, CIELO, 1.2), R(2.5, 19, 31, 13.5, PASTO, .8, None), *[arbol(x, y, s, .8) for x, y, s in ((29, 20.6, .34), (24, 22, .56), (17, 25, .9), (8, 31, 1.6))], R(2, 3, 32, 30, "none", 1.2))
dibujo("opacidad", R(4, 4, 18, 18, AZUL, 1), C(23, 23, 10, AMARILLO, T, 1.1, .5))
dibujo("opaco", R(4, 4, 18, 18, AZUL, 1), C(23, 23, 10, AMARILLO))
dibujo("codigo-numerico", R(3, 3, 30, 30, "#fff", 1.4), L("M3 20q9-9 15-3t15-3", T, 1.1), C(25, 9.6, 4, "#fff"), tx(25, 11.8, 1, 6), tx(10, 12, 2, 6), tx(18, 28, 3, 6))
dibujo("campo-color", R(3, 3, 30, 30, "#fff", 1.4), L("M3 20q9-9 15-3t15-3v17.6q0 1.4-1.4 1.4H4.4Q3 33 3 31.6z", T, 1.1, VERDE), C(25, 9.6, 4, "#fff"))
dibujo("paleta-colores", L("M18 4C8.6 4 3 10.6 3 18s5.4 13.6 12.6 13.6c3.6 0 3.6-2.6 2.6-4.6s.4-4 3-4h5.4C31 23 33 20 33 16.4 33 9.4 26.6 4 18 4z", T, 1.1, "#e9c794"), *[C(x, y, 2.3, c, w=.8) for x, y, c in ((9, 14, ROJO), (13.4, 9.2, NARANJA), (19.4, 8, AMARILLO), (25, 10.6, VERDE), (28, 16, AZUL), (8.6, 20.6, MORADO), (12.6, 26, "#8a5a2b"))])
dibujo("delimitar", estrella(18, 19, 14.4, AMARILLO, w=2.6))
dibujo("fuera-del-borde", L("M8 9l22 4-6 18-18-4zM12 5l14 24M6 20l26 2", AMARILLO, 4.4, AMARILLO, o=.9), estrella(18, 19, 12, "none", w=1.6))

# ------------------------------------------------------------------ Mosaicos, simetrías y patrones
MOSAICO = [(f, c) for f in range(4) for c in range(4)]
dibujo("mosaico", *[(R(3 + 7.5 * c, 3 + 7.5 * f, 7.5, 7.5, AZUL, 0, w=.9) if (f + c) % 2 == 0 else P([(3 + 7.5 * c, 3 + 7.5 * f), (10.5 + 7.5 * c, 3 + 7.5 * f), (3 + 7.5 * c, 10.5 + 7.5 * f)], AMARILLO, w=.9) + P([(10.5 + 7.5 * c, 3 + 7.5 * f), (10.5 + 7.5 * c, 10.5 + 7.5 * f), (3 + 7.5 * c, 10.5 + 7.5 * f)], NARANJA, w=.9)) for f, c in MOSAICO])
dibujo("teselacion", *[P([(3 + 6 * c + 3 * k, 29.6 if k == 0 else 29.6, )][:0] + [(3 + 10 * c + 5 * (f % 2), 31.5 - 9 * f), (13 + 10 * c + 5 * (f % 2), 31.5 - 9 * f), (8 + 10 * c + 5 * (f % 2), 22.5 - 9 * f)], (AZUL, VERDE)[f % 2], w=.9) for k in (0,) for f in range(3) for c in range(3 - (f % 2))], *[P([(8 + 10 * c + 5 * (f % 2), 22.5 - 9 * f), (18 + 10 * c + 5 * (f % 2), 22.5 - 9 * f), (13 + 10 * c + 5 * (f % 2), 31.5 - 9 * f)], AMARILLO, w=.9) for f in range(3) for c in range(2 - (f % 2))], *[P([(3, 31.5 - 9 * f), (8, 22.5 - 9 * f), (3, 22.5 - 9 * f)], AMARILLO, w=.9) + P([(33, 31.5 - 9 * f), (28, 22.5 - 9 * f), (33, 22.5 - 9 * f)], AMARILLO, w=.9) for f in (0, 2)], P([(3, 22.5), (8, 22.5), (3, 13.5)], VERDE, w=.9), P([(3, 13.5), (8, 22.5), (13, 13.5)], AMARILLO, w=.9), P([(33, 22.5), (28, 22.5), (33, 13.5)], VERDE, w=.9), P([(33, 13.5), (28, 22.5), (23, 13.5)], AMARILLO, w=.9))
dibujo("con-huecos", R(3, 3, 30, 30, "#fff", .5), *[C(8 + 10 * c, 8 + 10 * f, 5, AZUL, w=.9) for f in range(3) for c in range(3)])
dibujo("colores-calidos", C(18, 11, 7.4, ROJO), C(11, 23.6, 7.4, NARANJA), C(25, 23.6, 7.4, AMARILLO))
dibujo("colores-frios", C(18, 11, 7.4, AZUL), C(11, 23.6, 7.4, VERDE), C(25, 23.6, 7.4, MORADO))
dibujo("patron-color", *[R(2 + 5.4 * i, 14, 5, 8, (ROJO, AMARILLO, AZUL)[i % 3], .8, w=.9) for i in range(6)])
dibujo("sin-patron", *[R(2 + 5.4 * i, 14, 5, 8, (ROJO, ROJO, AZUL, AMARILLO, AZUL, ROJO)[i], .8, w=.9) for i in range(6)])
dibujo("patron-geometrico", *[(R(1.8 + 5.6 * i, 15.4, 5, 5, AZUL, .4, w=.9) if i % 2 == 0 else tri(4.3 + 5.6 * i, 18.8, 3.3, NARANJA, w=.9)) for i in range(6)])


def rosa(k, r, f, w=.9, ang=0.0, ancho=.34):
    return "".join(L(f"M18 18Q{n(18 + r * .6 * sin(a - ancho))} {n(18 - r * .6 * cos(a - ancho))} {n(18 + r * sin(a))} {n(18 - r * cos(a))}Q{n(18 + r * .6 * sin(a + ancho))} {n(18 - r * .6 * cos(a + ancho))} 18 18z", T, w, f) for a in (ang + i * 2 * pi / k for i in range(k)))


dibujo("mandala", C(18, 18, 15.4, CREMA), rosa(8, 14.6, AZUL, ang=pi / 8), rosa(8, 11, NARANJA), *[C(18 + 13 * sin(i * pi / 4), 18 - 13 * cos(i * pi / 4), 1.5, ROJO, w=.7) for i in range(8)], C(18, 18, 3.2, AMARILLO))
dibujo("simetria-radial", C(18, 18, 15.4, "#fff"), L("".join(f"M18 18L{n(18 + 15.4 * sin(i * pi / 3))} {n(18 - 15.4 * cos(i * pi / 3))}" for i in range(6)), "#8a93a0", 1, raya="2 1.6"), *[tri(18 + 9.6 * sin(i * pi / 3 + pi / 6), 18 - 9.6 * cos(i * pi / 3 + pi / 6), 3.6, ROJO, i * pi / 3 + pi / 6, w=.9) for i in range(6)], C(18, 18, 2.4, AMARILLO))
ALA = L("M18 12C12 2 3 4 4 12s7 8 14 6z", T, 1, NARANJA) + L("M18 18C10 18 5 22 8 27s8 2 10-6z", T, 1, AMARILLO) + C(9, 10.6, 2, "#fff", w=.7)
dibujo("eje-simetria", ALA, G("translate(36 0) scale(-1 1)", ALA), R(16.9, 9, 2.2, 16, "#4a3524", 1.1, w=.8), L("M18 2v32", ROJO, 1.3, raya="2.4 1.8"))
dibujo("sin-simetria", ALA, L("M18 12q8-5 9 2t-9 5z", T, 1, AZUL), R(16.9, 9, 2.2, 16, "#4a3524", 1.1, w=.8), L("M18 2v32", ROJO, 1.3, raya="2.4 1.8"))
dibujo("circulo-cuartos", C(18, 18, 14.6, "#fff"), L("M18 18V3.4A14.6 14.6 0 0 1 32.6 18z", T, 1.1, AMARILLO), L("M18 3.4v29.2M3.4 18h29.2", T, 1.2))
dibujo("patron-radial", C(18, 18, 15.4, "#fff"), *[C(18 + 11 * sin(i * pi / 4), 18 - 11 * cos(i * pi / 4), 3, (ROJO, AZUL)[i % 2], w=.9) for i in range(8)], C(18, 18, 3.4, AMARILLO))
dibujo("baldosa", R(3, 3, 30, 30, CREMA, .4), L("M3 18L18 3l15 15-15 15z", T, 1, AZUL), C(18, 18, 5.4, AMARILLO), *[L(d, T, 1, ROJO) for d in ("M3 3h7a7 7 0 0 1-7 7z", "M33 3h-7a7 7 0 0 0 7 7z", "M3 33h7a7 7 0 0 0-7-7z", "M33 33h-7a7 7 0 0 1 7-7z")])
CUAD = L("M3 9h30M3 15h30M3 21h30M3 27h30M9 3v30M15 3v30M21 3v30M27 3v30", "#aeb7c2", .7) + R(3, 3, 30, 30, "none", .3, "#aeb7c2", .9)
dibujo("cuadricula", R(3, 3, 30, 30, "#fff", .3), L("M9 3v30M15 3v30M21 3v30M27 3v30M3 9h30M3 15h30M3 21h30M3 27h30", T, .9), R(3, 3, 30, 30, "none", .3))
dibujo("area-cuadricula", CUAD, *[R(9 + 6 * c, 9 + 6 * f, 6, 6, AMARILLO, 0, w=.9) for f in range(3) for c in range(3)])
dibujo("perimetro", CUAD, R(9, 9, 18, 18, "none", .2, ROJO, 2.6))
dibujo("jardin-modular", *[R(3 + 15 * c, 3 + 15 * f, 15, 15, PASTO, 0) + flor(10.5 + 15 * c, 10.5 + 15 * f, 5.4, ROJO) for f in range(2) for c in range(2)])
dibujo("mosaico-cuatro", *[G(f"translate({15 * (i % 2)} {15 * (i // 2)}) translate(3 3) scale(.5) translate(-3 -3)", D["baldosa"].split('36 36">')[1].split("</svg>")[0]) for i in range(4)])
CASITA = casa(0, 5, .8)
dibujo("traslacion", G("translate(8.4 19)", CASITA), flecha(15, 20, 21, 20, NARANJA, 1.8, 2.8), G("translate(27.6 19)", CASITA))
dibujo("rotacion", G("translate(9.4 21)", CASITA), G("translate(26.6 19) rotate(90)", CASITA), L("M12 9.4A10 10 0 0 1 24 8.4", NARANJA, 1.7), L("M20.6 5.6l3.6 2.8-3 3.4", NARANJA, 1.7))
dibujo("reflexion", G("translate(9 20)", P([(-6, 6), (5, 6), (5, -8)], AZUL)), L("M18 4v28", ROJO, 1.3, raya="2.4 1.8"), G("translate(27 20) scale(-1 1)", P([(-6, 6), (5, 6), (5, -8)], AZUL)))
dibujo("simetria-rotacional", *[G(f"rotate({90 * i} 18 18)", P([(18, 18), (18, 4), (30, 4)], c)) for i, c in enumerate((ROJO, AMARILLO, AZUL, VERDE))], C(18, 18, 1.8, "#fff"))

# ------------------------------------------------------------------ Cuerpos y papel plegado
F, S, Q = [(6, 13), (22, 13), (22, 31), (6, 31)], [(6, 13), (13, 5), (29, 5), (22, 13)], [(22, 13), (29, 5), (29, 23), (22, 31)]


def cubo(f="#fff", s="#fff", q="#fff"):
    return P(F, f) + P(S, s) + P(Q, q)


dibujo("cubo", cubo("#a9cdf2", "#cfe4fa", "#7fb0e4"))
dibujo("cubo-cara", cubo(AMARILLO))
dibujo("cubo-arista", cubo(), L("M22 13v18", ROJO, 3))
dibujo("cubo-vertice", cubo(), C(22, 13, 2.8, ROJO))
dibujo("prisma", P([(3, 15), (25, 15), (25, 29), (3, 29)], "#a9cdf2"), P([(3, 15), (10, 8), (32, 8), (25, 15)], "#cfe4fa"), P([(25, 15), (32, 8), (32, 22), (25, 29)], "#7fb0e4"))
RED = [(11, 1.6), (11, 9.6), (11, 17.6), (11, 25.6), (3, 9.6), (19, 9.6)]
dibujo("desarrollo-plano", G("translate(3 1)", *[R(x, y * .98, 8, 7.84, "#fdf3d8", .1, w=1) for x, y in RED], L("M11 9.4h8M11 17.2h8M11 25.1h8M11 9.4v7.8M19 9.4v7.8", AZUL, 1, raya="1.6 1.2")))
dibujo("area-superficial", G("translate(3 1)", *[R(x, y * .98, 8, 7.84, c, .1, w=1) + tx(x + 4, y * .98 + 6, i + 1, 5.4) for i, ((x, y), c) in enumerate(zip(RED, (ROJO, AMARILLO, VERDE, AZUL, NARANJA, "#c3a5e6")))]))
dibujo("hoja-lisa", R(7, 4, 22, 28, "#fff", .4))
dibujo("pliegue", P([(5, 8), (18, 5), (18, 29), (5, 32)], "#fff"), P([(18, 5), (31, 8), (31, 32), (18, 29)], "#dfe7f0"), L("M18 5v24", ROJO, 1.8, raya="2.4 1.8"))
dibujo("origami", P([(18, 20), (3, 6), (13, 21)], "#cfe0f3"), P([(18, 20), (33, 6), (23, 21)], "#a9c8ea"), P([(13, 21), (18, 16), (23, 21), (18, 30)], "#7fb0e4"), P([(13, 21), (4, 27), (15, 25)], "#eaf2fb"), P([(23, 21), (32, 17), (34, 21), (31, 19.6), (21, 25)], "#eaf2fb"))
MODULO = P([(18, 18), (18, 5), (24, 5), (30, 12), (24, 18)], "#fff")
dibujo("modulo-pliegue", G("translate(-13.6 -.6) scale(1.36)", P([(14, 20), (14, 8), (20, 5), (26, 11), (26, 20), (20, 23)], AZUL), P([(14, 20), (20, 14), (26, 20), (20, 23)], "#8fbcee"), L("M14 8l6 6 6-3M20 14v9", T, .8)))
dibujo("origami-modular", *[G(f"rotate({60 * i} 18 18)", P([(18, 18), (12.6, 9), (18, 2.6), (23.4, 9)], c)) for i, c in enumerate((ROJO, AMARILLO, AZUL, VERDE, NARANJA, MORADO))])
dibujo("estrella-3d", *[P([(18, 18), (18 + 6 * sin(a - pi / 5), 18 - 6 * cos(a - pi / 5)), (18 + 15.6 * sin(a), 18 - 15.6 * cos(a))], "#ffe08a", w=.9) + P([(18, 18), (18 + 6 * sin(a + pi / 5), 18 - 6 * cos(a + pi / 5)), (18 + 15.6 * sin(a), 18 - 15.6 * cos(a))], "#e3a02f", w=.9) for a in (i * 2 * pi / 5 for i in range(5))])
dibujo("angulo-plegado", P([(4, 29), (32, 29), (22, 5)], "#dfe7f0"), L("M4 29h28M4 29L22 5", T, 2), L("M13 29A9 9 0 0 0 9.4 21.8", ROJO, 1.8))
dibujo("bahareque", P([(2, 14), (18, 4), (34, 14)], "#c8583c"), L("M7.4 13.4l2-3.6M12.6 13.4l1.4-5.4M18 13.4V6M23.4 13.4L22 8M28.6 13.4l-2-3.6", "#8c3a26", 1), R(4.4, 14, 27.2, 18.6, "#ecd3a2", .3), L("M8 14v18.6M12 14v5M16 14v3.4M20 14v3.4M24 14v5M28 14v18.6M4.4 19h7.6M4.4 24h7.6M4.4 29h7.6M24 19h7.6M24 24h7.6M24 29h7.6", CAFE, 1.1), R(14, 20, 8, 12.6, CAFE, .3))
dibujo("fachada-escala", CUAD, R(6, 15, 24, 15, "#ecd3a2", .2), P([(3, 15), (18, 6), (33, 15)], "#c8583c"), R(15, 21, 6, 9, CAFE, .2), R(8.4, 19, 4.4, 4.4, CIELO, .2, w=.9), R(23.2, 19, 4.4, 4.4, CIELO, .2, w=.9))

# ------------------------------------------------------------------ Escala, coordenadas y escenario
MINI = lambda s: L(f"M{n(1 * s)} {n(6 * s)}V{n(3 * s)}L{n(3 * s)} {n(1 * s)}L{n(5 * s)} {n(3 * s)}V{n(6 * s)}z", T, 1.1, AMARILLO)  # noqa: E731
REJA = lambda s: L("".join(f"M{n(i * s)} 0v{n(6 * s)}M0 {n(i * s)}h{n(6 * s)}" for i in range(7)), "#aeb7c2", .6)  # noqa: E731
dibujo("dibujo-escala", G("translate(2 19)", REJA(1.7), MINI(1.7)), G("translate(14.4 5)", REJA(3.3), MINI(3.3)))
dibujo("factor-escala", R(3, 21, 7, 7, AMARILLO, .3), flecha(12, 24, 16.4, 24, NARANJA, 1.7, 2.6), R(19, 14, 14, 14, AMARILLO, .3), tx(11.6, 17.6, "× 2", 6.4))
dibujo("mal-escala", G("translate(1.6 19)", REJA(1.7), MINI(1.7)), G("translate(13.6 13)", G("scale(1.9 1)", MINI(1.9)), ""))
dibujo("casilla-b3", R(8, 8, 25, 25, "#fff", .2), R(18, 13, 5, 5, AMARILLO, 0, None), L("M13 8v25M18 8v25M23 8v25M28 8v25M8 13h25M8 18h25M8 23h25M8 28h25", "#7c8794", .8), R(8, 8, 25, 25, "none", .2), *[tx(10.5 + 5 * i, 6.4, i + 1, 4.6) for i in range(5)], *[tx(4.6, 12.2 + 5 * i, x, 4.6) for i, x in enumerate("ABCDE")])
EJES = flecha(5, 31, 34, 31, T, 1.4, 2.6) + flecha(5, 31, 5, 2, T, 1.4, 2.6)
dibujo("ejes", EJES, tx(32, 27.6, "X", 7, ROJO), tx(10.4, 7, "Y", 7, AZUL))
dibujo("coordenadas", L("M10 6v25M15 6v25M20 6v25M25 6v25M30 6v25M5 26h26M5 21h26M5 16h26M5 11h26", "#c3cbd4", .7), EJES, L("M25 31V21H5", ROJO, 1.3, raya="2 1.5"), C(25, 21, 2.3, ROJO), tx(25, 36, 4, 5), tx(2, 23, 2, 5))
dibujo("primer-cuadrante", R(18, 2, 16, 16, AMARILLO, 0, None), L("M18 2v32M2 18h32", T, 1.5), *[C(x, y, 1, T, None) for x, y in ((23, 13), (28, 8))])
dibujo("plano-escenario", R(2.5, 4, 31, 28, CREMA, .8), L("M10.2 4v28M18 4v28M25.8 4v28M2.5 11h31M2.5 18h31M2.5 25h31", "#d9c79a", .7), R(12, 7, 12, 5.6, CAFE, .6), C(9, 21, 2.4, ROJO), C(27, 21, 2.4, ROJO), R(4.4, 27, 27.2, 3, AZUL, .6))
dibujo("utileria", L("M7 5v28M7 19h13v14M20 19v0", T, 4.4), L("M7 5v28M7 19h13v14", CAFE, 2.6), R(24, 22, 9, 11, "#fff1cf", .6), L("M24 27h9M28 30h1.4", T, .9))

# ------------------------------------------------------------------ La muestra
CUADROS = [L("M1 8q3-5 5-1t4-1", VERDE, 1.4), C(5.4, 5, 2.6, ROJO, None), tri(5.4, 5.6, 3, AZUL, c=None)]
dibujo("galeria", R(1.6, 4, 32.8, 28, "#fbeed3", 1), *[G(f"translate({n(3.4 + 10.2 * i)} 11)", R(0, 0, 9, 11, "#fff", .4, CAFE, 1.5), G("translate(-.8 .4)", CUADROS[i])) for i in range(3)], L("M7.9 11V7.4M18.1 11V7.4M28.3 11V7.4", T, .8))
dibujo("curaduria", *[G(f"translate({n(2 + 11.2 * i)} {n(8 if i == 1 else 11)})", R(0, 0, 9.6, 12, "#fff", .4, ROJO if i == 1 else "#b9c2cc", 2 if i == 1 else 1.1), G("translate(-.4 1)" + ("" if i == 1 else ""), CUADROS[i])) for i in range(3)], L("M13.6 26l3.4 3.8 6-7", VERDE, 2.4))
dibujo("ficha-tecnica", R(8, 2.6, 20, 16, "#fff", .5, CAFE, 1.8), L("M10 16q5-8 8-3t8-3", VERDE, 1.6), C(22.6, 7.4, 1.9, AMARILLO, None), R(6, 21.4, 24, 12, CREMA, .8), L("M9 25h13M9 28h17M9 31h9", T, 1.1))
dibujo("tabla-lenguajes", R(3, 4, 30, 28, "#fff", .8), L("M3 13.4h30M3 22.6h30M15 4v28", T, 1), C(9, 8.8, 2.4, ROJO, w=.8), nota(8, 20.6, "negra", .3), L("M6.4 26q2.6 4 5.2 0", T, 1.2), L("M18.4 6.4v4.8M21 6.4v4.8M23.6 6.4v4.8M26.2 6.4v4.8M18.4 15.6v4.8M21 15.6v4.8M18.4 24.8v4.8", T, 1.2))


# ------------------------------------------------------------------ Sombras: la silueta de nuestros propios dibujos
def silueta(nombre):
    """Contorno del dibujo a color, en negro. Sigue el borde de la transparencia y quita los puntos que sobran."""
    from PIL import Image
    im = Image.open(RAIZ / f"public/fichas/dibujos/color/{nombre}.webp").convert("RGBA").getchannel("A")
    im = im.crop(im.getbbox())
    k = 170 / max(im.size)
    im = im.resize((round(im.width * k), round(im.height * k)))
    a, h = im.width + 2, im.height + 2
    m = Image.new("L", (a, h))
    m.paste(im, (1, 1))
    px = m.load()
    lleno = lambda x, y: 0 <= x < a and 0 <= y < h and px[x, y] > 110  # noqa: E731
    vistos, ini, mayor = set(), None, 0
    for y in range(h):
        for x in range(a):
            if (x, y) in vistos or not lleno(x, y):
                continue
            cola, junta = [(x, y)], 0
            vistos.add((x, y))
            while cola:
                cx, cy = cola.pop()
                junta += 1
                for q in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if q not in vistos and lleno(*q):
                        vistos.add(q)
                        cola.append(q)
            if junta > mayor:
                ini, mayor = (x, y), junta
    vec = [(1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1), (0, -1), (1, -1)]
    borde, act, dire = [ini], ini, 0
    for _ in range(5000):
        for i in range(8):
            q = (dire + 6 + i) % 8
            sig = (act[0] + vec[q][0], act[1] + vec[q][1])
            if lleno(*sig):
                act, dire = sig, q
                break
        if act == ini:
            break
        borde.append(act)

    def simplifica(p, e=.8):
        if len(p) < 3:
            return p
        (x1, y1), (x2, y2) = p[0], p[-1]
        largo = sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2) or 1e-9
        d, i = max((abs((x2 - x1) * (y1 - y) - (x1 - x) * (y2 - y1)) / largo, i) for i, (x, y) in enumerate(p[1:-1], 1))
        return simplifica(p[:i + 1], e)[:-1] + simplifica(p[i:], e) if d > e else [p[0], p[-1]]
    medio = len(borde) // 2
    pts = simplifica(borde[:medio + 1])[:-1] + simplifica(borde[medio:] + [ini])[:-1]
    f = 32 / max(a, h)
    dx, dy = (36 - a * f) / 2, (36 - h * f) / 2
    return P([(x * f + dx, y * f + dy) for x, y in pts], "#23262e", "#23262e", .5)


for animal in ("perro", "gato", "pajaro", "pez", "mariposa", "conejo", "nino", "jirafa", "elefante"):
    dibujo(f"sombra-{animal}", silueta(animal))
dibujo("linterna", R(3, 14, 17, 8, ROJO, 2), P([(20, 13), (26, 9.6), (26, 26.4), (20, 23)], GRIS), L("M29 18h4.6M28.6 12.4l4-2.4M28.6 23.6l4 2.4", AMARILLO, 2), C(10, 14, 1.4, "#fff", w=.8))


SOMBRA = D["sombra-conejo"].split('36 36">')[1].split("</svg>")[0]
dibujo("cactus", suelo(33), L("M18 32V8M18 24h-7q-3 0-3-3v-5M18 20h7q3 0 3-3v-5", T, 9), L("M18 32V8M18 24h-7q-3 0-3-3v-5M18 20h7q3 0 3-3v-5", VERDE, 6.4), L("M18 11v2M18 17v2M18 23v2M18 29v1M8.2 18v1.6M27.8 14v1.6", "#fff", 1))
dibujo("sombra-pared", R(2, 3, 32, 30, "#8c93a3", 1.4), C(21, 16, 12, "#fff3c4", None), G("translate(12 6.6) scale(.52)", SOMBRA), G("translate(1.6 24) rotate(-28) scale(.42)", R(3, 14, 17, 8, ROJO, 2, w=2), P([(20, 13), (26, 9.6), (26, 26.4), (20, 23)], GRIS, w=2)), R(2, 3, 32, 30, "none", 1.4))
dibujo("vineta-media", tira(1))
dibujo("acento-final", golpes(19, [2, 2, 2, 4.8], x0=5, x1=28), L("M28 10.4V7.6M22.8 13l-1.8-2M33.2 13l1.4-1.8", NARANJA, 1.4))
dibujo("sonido-medio", R(3, 15, 17, 6, AZUL, 3))
dibujo("sonido-mediano", ONDA(18, 14, NARANJA))
CASITA1 = R(8, 16, 20, 16, AMARILLO, .4)
TECHO1 = P([(4.6, 16), (18, 4), (31.4, 16)], ROJO)
dibujo("casa-paso-1", CASITA1)
dibujo("casa-paso-2", CASITA1, TECHO1)
dibujo("casa-paso-3", CASITA1, TECHO1, R(14.6, 22, 6.8, 10, CAFE, .3), C(19.6, 27.4, .6, T, None))
TIERRA = L("M3 25q15-4 30 0v8H3z", T, 1.1, CAFE)
dibujo("siembra-1", TIERRA, C(18, 20, 2.6, "#7a4a22"), flecha(18, 5, 18, 14.6, NARANJA, 1.7, 3))
dibujo("siembra-2", TIERRA, L("M11 5l-1.4 4M18 4l-1.4 4M25 5l-1.4 4M14.4 12L13 16M21.4 12L20 16", AZUL, 1.9), C(18, 25.4, 2, "#7a4a22"))
dibujo("siembra-3", TIERRA, L("M18 24V9M18 17q-7 0-7-7 7 0 7 7zM18 14q6 0 6-7-6 0-6 7z", T, 1.1, VERDE))
dibujo("planos-separados", R(3, 11, 13, 13, AZUL, .8), C(26, 17.5, 7, ROJO))
dibujo("figuras-geometricas", C(10, 10, 6.4, ROJO), tri(26, 11.6, 8, AMARILLO), R(4, 21, 11.6, 11.6, AZUL, .4), R(19.4, 23, 14, 8, VERDE, .4))
SOMBRERO = L("M-6.6-25.6h13.2M-3.6-25.8q0-4.6 3.6-4.6t3.6 4.6z", T, 1.1, "#f2dfae")
dibujo("guabina", suelo(34), nino(10.6, 33, "guia", .9, "#fff", espejo=True), G("translate(10.6 33) scale(.9)", SOMBRERO), nino(25.4, 33, "guia", .9, ROJO, "#1f2430", nina=True))
dibujo("calculo-mental", L("M9 25a6.4 6.4 0 0 1-1-12.6A8.6 8.6 0 0 1 24 8.6a7.4 7.4 0 0 1 3.4 14.6q-2 2-6 1.8z", T, 1.2, "#fff"), C(9, 29, 1.9), C(5.4, 32.6, 1.2), tx(17.4, 19.6, "5 + 3", 7.6))
dibujo("timbre", G("translate(11 17) rotate(24)", R(-1.3, -15, 2.6, 13, CAFE, .5, w=.9), C(0, 0, 4.4, NARANJA), C(0, 6.4, 5.8, NARANJA), C(0, 3, 1.7, T, None)), L("M20.4 19v9.6a6.6 2.6 0 0 0 13.2 0V19z", T, 1.1, ROJO), f'<ellipse cx="27" cy="19" rx="6.6" ry="2.6" fill="{CREMA}" stroke="{T}" stroke-width="1.1"/>', L("M21 21l4 9M29 21.6l-3.6 9M33 20.6l-4.6 9.8", CREMA, 1))
dibujo("simetria-axial", suelo(34), nino(18, 33, "cruz", 1.06), L("M18 1.6v32", ROJO, 1.4, raya="2.6 2"))
dibujo("postura-reflejada", L("M18 3v30", "#8a93a0", 1.2, raya="2.6 2"), nino(8.6, 32, "equilibrio", .8), nino(27.4, 32, "equilibrio", .8, espejo=True))
dibujo("sin-espejo-2", L("M18 3v30", "#8a93a0", 1.2, raya="2.6 2"), nino(9, 32, "pie", .84), nino(27, 32, "salta", .84))
dibujo("medio-pintar", estrella(18, 19, 14.4, "#fff", w=1.6), L("M10 24l12-10M12 28L25 17M9 18.6l8-6", AMARILLO, 2.6))
dibujo("proporcion-puerta", suelo(33), R(3, 14, 18, 18.6, "#fff1cf", .4), P([(1, 14), (12, 4), (23, 14)], ROJO), R(10.2, 27.6, 3.6, 5, CAFE, .3, w=.9), nino(28.4, 32.6, "pie", .72))
dibujo("mal-escala-alto", G("translate(1.6 19)", REJA(1.7), MINI(1.7)), G("translate(17 4) scale(1 2.1)", MINI(1.9)))


def escribir():
    usados = {}
    for g in range(6):
        paq = RAIZ / f"public/cartillas/artistica-{g}"
        texto = "".join(p.read_text(encoding="utf8") for p in [*RAIZ.glob(f"docs/pedagogia/materiales/artistica-{g}*.py"), *RAIZ.glob(f"docs/pedagogia/repasos/artistica-{g}/*.json")])
        for x in sorted(set(re.findall(r"iconos/([a-z0-9-]+)\.svg", texto)) & set(D)):
            (paq / f"iconos/{x}.svg").write_text(D[x], encoding="utf8", newline="")
            usados.setdefault(x, []).append(g)
    print(f"{len(D)} dibujos; en uso {len(usados)}; sin usar: {', '.join(sorted(set(D) - set(usados))) or 'ninguno'}")


if __name__ == "__main__":
    escribir()
    if "--hoja" in sys.argv:
        celdas = "".join(f'<figure>{v.replace("<svg ", "<svg width=108 height=108 ", 1).replace(chr(34) + "e" + chr(34), chr(34) + "e-" + k + chr(34)).replace("url(#e)", f"url(#e-{k})")}<figcaption>{k}</figcaption></figure>' for k, v in D.items())
        Path(sys.argv[sys.argv.index("--hoja") + 1]).write_text(f'<!doctype html><meta charset=utf8><style>body{{margin:8px;display:flex;flex-wrap:wrap;gap:6px;font:12px Arial}}figure{{margin:0;width:124px;text-align:center;border:1px solid #ddd;padding:4px 0}}</style>{celdas}', encoding="utf8")
