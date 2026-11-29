#!/usr/bin/env python3
"""Trae a public/cartillas/<cartilla>/iconos/ los Twemoji que pide docs/pedagogia/materiales/<cartilla>.py y faltan.

Busca primero en herramientas/twemoji/; si no está, lo baja de jsdelivr (Twemoji 15.1) y lo guarda ahí.
Para grados 1 a 5 copia también la imagen del guía desde la cartilla de transición de la misma materia.
Uso: python3 herramientas/iconos_faltantes.py matematicas-1
"""
import pathlib
import re
import shutil
import subprocess
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
TW = RAIZ / "herramientas/twemoji"
URL = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/{}.svg"

cart = sys.argv[1]
paq = RAIZ / "public/cartillas" / cart
fuente = (RAIZ / f"docs/pedagogia/materiales/{cart}.py").read_text()
for extra in (RAIZ / "docs/pedagogia/materiales").glob(f"{cart}-*.py"):
    fuente += extra.read_text()
(paq / "iconos").mkdir(parents=True, exist_ok=True)
pedidos = set(re.findall(r"iconos/([0-9a-f]{2,6}(?:[-_][0-9a-f]{2,6})*)\.svg", fuente))
pedidos |= set(re.findall(r"I\(\"([0-9a-f]{2,6}(?:[-_][0-9a-f]{2,6})*)\"\)", fuente))
malos = []
for c in sorted(pedidos):
    dest = paq / "iconos" / f"{c}.svg"
    if dest.exists():
        continue
    src = TW / f"{c}.svg"
    if not src.exists():
        r = subprocess.run(["curl", "-sfL", "-o", str(src), URL.format(c)])
        if r.returncode or not src.exists() or src.stat().st_size < 50:
            src.unlink(missing_ok=True)
            malos.append(c)
            continue
    shutil.copy(src, dest)
# Caritas (las pone el generador) y numerales 1-10 (ayudante N(n)): se copian de matemáticas de transición.
for f in ["1f600", "1f610", "1f641", "1f51f"] + [f"003{n}_20e3" for n in range(1, 10)]:
    if not (paq / f"iconos/{f}.svg").exists():
        shutil.copy(RAIZ / f"public/cartillas/matematicas-0/iconos/{f}.svg", paq / f"iconos/{f}.svg")
# Imagen del guía
m = re.search(r'IMAGEN_GUIA\s*=\s*"([^"]+)"', fuente)
if m and not (paq / m.group(1)).exists():
    base = re.sub(r"-\d$", "-0", cart)
    s = RAIZ / "public/cartillas" / base / m.group(1)
    if s.exists():
        (paq / m.group(1)).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy(s, paq / m.group(1))
# Figuras geométricas dibujadas (no son Twemoji)
for f in re.findall(r"iconos/([a-z][a-z-]+)\.svg", fuente):
    if not (paq / f"iconos/{f}.svg").exists():
        for otra in ["matematicas-0", "espanol-0", "ingles-0"]:
            s = RAIZ / f"public/cartillas/{otra}/iconos/{f}.svg"
            if s.exists():
                shutil.copy(s, paq / f"iconos/{f}.svg")
                break
print(cart, "iconos pedidos:", len(pedidos), "no existen en Twemoji:", malos)
