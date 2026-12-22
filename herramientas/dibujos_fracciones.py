"""Dibuja las fracciones de pizza de los repasos (la parte tomada a color y el resto pálido), para que
medio, tercio, cuarto y octavo se distingan a la vista. Uso: python -X utf8 herramientas/dibujos_fracciones.py"""
from math import cos, pi, sin
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent / "public" / "cartillas"
C, R = 18, 16


def punto(ang, r=R):
    return f"{C + r * sin(ang):.2f} {C - r * cos(ang):.2f}"


def pizza(tomadas, partes):
    paso = 2 * pi / partes
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">']
    for i in range(partes):
        si = i < tomadas
        masa, queso = ("#d58a3a", "#ffd45e") if si else ("#e6dfd2", "#f7f3ea")
        a, b = i * paso, (i + 1) * paso
        if partes == 1:
            s.append(f'<circle cx="18" cy="18" r="16" fill="{masa}"/><circle cx="18" cy="18" r="13.2" fill="{queso}"/>')
        else:
            g = 1 if b - a > pi else 0
            for r, color in ((R, masa), (13.2, queso)):
                s.append(f'<path d="M18 18L{punto(a, r)}A{r} {r} 0 {g} 1 {punto(b, r)}z" fill="{color}"/>')
        if si:
            n = {1: 6, 2: 3, 3: 2}.get(partes, 1)
            for k in range(n):
                x, y = punto(a + (k + .5) * paso / n, 8.6).split()
                s.append(f'<circle cx="{x}" cy="{y}" r="{1.7 if partes > 6 else 2.2}" fill="#d63b2f"/>')
    if partes > 1:
        rayas = "".join(f"M18 18L{punto(i * paso)}" for i in range(partes))
        s.append(f'<path d="{rayas}" stroke="#6b3a12" stroke-width="1.1" stroke-linecap="round"/>')
    s.append('<circle cx="18" cy="18" r="16" fill="none" stroke="#6b3a12" stroke-width="1.1"/></svg>')
    return "".join(s)


USOS = {"matematicas-3": ["1-2", "1-3", "1-4", "1-8", "4-4"],
        "matematicas-4": ["1-1", "1-2", "1-4", "3-8", "4-4"],
        "matematicas-5": ["1-2", "1-4", "2-4", "3-4"]}
for cartilla, fracciones in USOS.items():
    for f in fracciones:
        destino = RAIZ / cartilla / "iconos" / f"fraccion-{f}.svg"
        destino.parent.mkdir(exist_ok=True)
        destino.write_text(pizza(*map(int, f.split("-"))), encoding="utf-8", newline="\n")
        print(destino.relative_to(RAIZ))
