#!/usr/bin/env python3
"""Arma la página 1 de Postales (Cuaderno Verde) sobre el mapa dibujado y la escribe en cartilla.json.

El mapa (Canva, "caminos de colores") trae un camino principal azul con ramales de colores hacia
seis lugares. Aquí se calcan esos caminos a mano como líneas, en coordenadas de 0 a 1000 sobre la
imagen; con eso se marca lo caminable (solo los caminos y la explanada de cada lugar, para que el
niño no se pierda dando vueltas), se ponen las misiones en su lugar, los vecinos, las pistas del
piso y los letreros de cada cruce.

Uso: python3 -I herramientas/construir_pagina.py public/cartillas/ingles-3/cartilla.json
Si cambia la imagen del mapa hay que volver a calcar CAMINOS y LUGARES.
"""
import importlib.util
import json
import math
import random
import runpy
import sys
from collections import deque
from pathlib import Path

ruta = sys.argv[1] if len(sys.argv) > 1 else ''
ANCHO_IMG, ALTO_IMG = 1638, 2048      # tamaño de fondos/pagina-1.webp
ESCALA = 1.4                          # el mundo es 1,4 veces la imagen (como el bosque)
MUNDO_ANCHO, MUNDO_ALTO = round(ANCHO_IMG * ESCALA), round(ALTO_IMG * ESCALA)
CELDA = 20
MEDIO_CAMINO = 70                     # medio ancho de lo caminable sobre cada camino, en el mundo


def P(x, y):
    """Punto calcado (0 a 1000 sobre la imagen) a coordenadas del mundo."""
    return (round(x / 1000 * MUNDO_ANCHO), round(y / 1000 * MUNDO_ALTO))


# Caminos dibujados, calcados sobre la imagen. El azul es el principal; cada lugar tiene el suyo.
# Todos se tocan: el verde baja del parque a la torre y el morado sube de la torre al azul.
CAMINOS = {
    'azul-arriba': [(110, 300), (230, 292), (340, 290), (450, 288), (560, 270)],
    'azul-bajada': [(560, 270), (600, 330), (640, 420), (630, 470), (620, 520), (560, 600), (480, 660), (440, 740), (450, 830), (440, 925)],
    'rosado': [(340, 290), (335, 268), (330, 250)],
    'rojo': [(600, 330), (520, 345), (430, 348)],
    'amarillo': [(560, 600), (470, 572), (380, 550), (300, 542)],
    'naranja': [(560, 270), (620, 262), (690, 265), (760, 292)],
    'verde': [(640, 420), (700, 470), (750, 520), (775, 560)],
    'morado': [(480, 660), (420, 690), (365, 705)],
    'morado-puerta': [(560, 600), (660, 615), (760, 640), (850, 680), (900, 705)],
    'pozo': [(630, 470), (560, 472)],
}
# Atajos: se ven a lápiz y se abren (se colorean y se pueden caminar) al terminar una misión.
ATAJOS = {
    'celeste': {'abre': 'bosque-family-3', 'puntos': [(760, 292), (835, 360), (850, 450), (805, 540)]},
    'cafe': {'abre': 'bosque-body-3', 'puntos': [(365, 705), (305, 795), (350, 872)]},
    'rojo-arriba': {'abre': 'bosque-colors-3', 'puntos': [(110, 300), (85, 390), (120, 545), (300, 542)]},
}
# Nombre que se le dice al niño y color de crayola de cada camino.
COLORES = {
    'azul-arriba': ('azul', (86, 150, 222)), 'azul-bajada': ('azul', (86, 150, 222)), 'pozo': ('azul', (86, 150, 222)),
    'rojo': ('rojo', (226, 92, 84)), 'rojo-arriba': ('rojo', (226, 92, 84)),
    'morado': ('morado', (160, 120, 205)), 'morado-puerta': ('morado', (160, 120, 205)),
    'amarillo': ('amarillo', (246, 199, 68)), 'rosado': ('rosado', (240, 140, 160)),
    'naranja': ('naranja', (245, 160, 80)), 'verde': ('verde', (110, 190, 120)),
    'celeste': ('celeste', (120, 205, 235)), 'cafe': ('café', (176, 122, 76)),
}
# Color del camino propio de cada lugar (el que se nombra en los letreros).
COLOR_LUGAR = {'school': 'rosado', 'colors': 'amarillo', 'numbers': 'rojo', 'body': 'verde', 'family': 'naranja',
               'time': 'morado', 'pozo': 'pozo', 'puente': 'morado-puerta'}
# Explanada de cada lugar: centro calcado y radio en el mundo.
# Fondo pintado (29 nov 2026): la escuela, la cancha, la huerta y las casas ya vienen dibujadas.
LUGARES = {
    'escuela': ((335, 262), 150), 'colores': ((320, 548), 160), 'numeros': ((420, 345), 160),
    'cuerpo': ((785, 575), 170), 'familia': ((690, 262), 160), 'hora': ((365, 712), 140),
    'pozo': ((548, 478), 120), 'buzon': ((380, 880), 150), 'esquina': ((890, 705), 140),
}

MISIONES = {  # id -> punto calcado
    'bosque-school': (270, 272), 'bosque-school-2': (335, 258), 'bosque-school-3': (400, 270),
    'bosque-colors': (230, 545), 'bosque-colors-2': (320, 555), 'bosque-colors-3': (405, 565),
    'bosque-numbers': (340, 345), 'bosque-numbers-2': (430, 352), 'bosque-numbers-3': (510, 345),
    'bosque-body': (720, 585), 'bosque-body-2': (790, 610), 'bosque-body-3': (850, 580),
    'bosque-family': (615, 255), 'bosque-family-2': (690, 258), 'bosque-family-3': (765, 290),
    'bosque-time': (330, 725), 'bosque-time-2': (405, 718),
    'bosque-pozo': (548, 490),
}
HABITANTES = {  # id -> (punto, punto del encargo o None)
    'goma': ((400, 905), None), 'postal': ((600, 455), None),
    'caro': ((140, 310), (330, 292)), 'tito': ((470, 300), (575, 330)), 'abu': ((790, 305), (700, 270)),
    'pua': ((840, 600), (680, 455)), 'nuez': ((250, 560), (370, 700)), 'rayo': ((470, 770), None),
}
# Piezas con volumen encima del suelo: (imagen en pagina/, ancho en el mundo, punto de apoyo, choque).
# El punto es la base de la pieza: el guía pasa por delante si está más abajo y por detrás si está arriba.
# Con el fondo pintado solo van las piezas que el dibujo no trae (parque, torre, pozo, buzón, puente).
OBJETOS = [
    ('parque', 280, (790, 548), 80), ('torre', 150, (360, 690), 50), ('pozo', 150, (545, 465), 45),
    ('buzon', 90, (345, 870), 20), ('puente', 200, (935, 712), 0), ('banca', 110, (520, 905), 30),
]
PUERTA = (905, 705)
INICIO = (445, 920)
# Edificio de cada lugar: se colorea con la primera misión de ese lugar.
EDIFICIO = {'parque': 'bosque-body', 'torre': 'bosque-time', 'pozo': 'bosque-pozo', 'puente': 'bosque-body-3'}
# Cosas que aparecen dibujadas al terminar una misión (sin choque, para no cerrar caminos).
APARECEN = [
    ('bosque-school-2', 'tulipanes', 80, (455, 262)), ('bosque-colors-2', 'tulipanes', 80, (450, 535)),
    ('bosque-numbers-2', 'tulipanes', 80, (560, 385)), ('bosque-body-2', 'banca', 100, (700, 625)),
    ('bosque-family-2', 'tulipanes', 80, (740, 330)), ('bosque-family-3', 'banca', 100, (640, 300)),
    ('bosque-time-2', 'tulipanes', 80, (420, 760)), ('bosque-pozo', 'tulipanes', 80, (500, 445)),
]
FONDO_PINTADO = True  # el fondo ya trae árboles: no se siembran bosquecitos
MAPA, MAPA_LAPIZ = 'fondos/pagina-1.webp', 'fondos/pagina-1-lapiz.webp'
PREFIJO = 'bosque-'   # los ids de misión son PREFIJO + lugar (+ -2, -3)
# Primera misión de cada lugar: sus pistas van en el piso de su ramal (RECORTE: puntos del ramal que se usan).
PISTAS = ('bosque-school', 'bosque-colors', 'bosque-numbers', 'bosque-body', 'bosque-family', 'bosque-time')
RECORTE = {'verde': 4}
# Dónde aparecen los dos primeros animales (los demás llegan con cada misión).
ANIMALES_INICIO = [(500, 950), (560, 880)]
PASO_MANCHA = 300    # separación (y radio) de las manchas de color que cubren la página

# Letreros: en cada cruce, hacia dónde queda cada lugar y el color del camino que hay que buscar.
# 'puente' es la puerta a la página siguiente. El juego dibuja el ícono y una flecha de ese color.
LETREROS = [
    {'en': (470, 850), 'lleva': ['bosque-time', 'bosque-colors', 'puente']},
    {'en': (530, 640), 'lleva': ['bosque-colors', 'puente', 'bosque-time']},
    {'en': (665, 430), 'lleva': ['bosque-pozo', 'bosque-body', 'bosque-numbers']},
    {'en': (625, 300), 'lleva': ['bosque-numbers', 'bosque-school', 'bosque-family']},
    {'en': (370, 315), 'lleva': ['bosque-school']},
]


def distancia_segmento(px, py, a, b):
    ax, ay = a
    bx, by = b
    dx, dy = bx - ax, by - ay
    t = 0 if dx == dy == 0 else max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - ax - t * dx, py - ay - t * dy)


def lineas_mundo(caminos):
    return [[P(*p) for p in linea] for linea in caminos]


def fuera_de_lo_base(x, y):
    """Cuánto le falta a un punto del mundo para tocar lo caminable de base (negativo: está dentro)."""
    d = min(math.hypot(x - c[0], y - c[1]) - r for c, r in ((P(*c), r) for c, r in LUGARES.values()))
    for l in lineas_mundo(CAMINOS.values()):
        for k in range(len(l) - 1):
            d = min(d, distancia_segmento(x, y, l[k], l[k + 1]) - MEDIO_CAMINO)
    return d


def libres(con_atajos):
    """Matriz de celdas caminables: los caminos, los atajos (si se piden) y la explanada de cada lugar."""
    columnas, filas = math.ceil(MUNDO_ANCHO / CELDA), math.ceil(MUNDO_ALTO / CELDA)
    caminos = list(CAMINOS.values()) + ([a['puntos'] for a in ATAJOS.values()] if con_atajos else [])
    tramos_mundo = lineas_mundo(caminos)
    lugares = [(P(*c), r) for c, r in LUGARES.values()]
    matriz = []
    for j in range(filas):
        y = j * CELDA + CELDA / 2
        matriz.append([any(math.hypot(i * CELDA + CELDA / 2 - c[0], y - c[1]) < r for c, r in lugares) or any(
            distancia_segmento(i * CELDA + CELDA / 2, y, l[k], l[k + 1]) < MEDIO_CAMINO for l in tramos_mundo for k in range(len(l) - 1))
            for i in range(columnas)])
    return matriz


def rejilla(matriz):
    salida = []
    for fila in matriz:
        # Mismo formato que el bosque: tramos alternos empezando por "no se camina".
        tramos, actual, largo = [], False, 0
        for c in fila:
            if c == actual:
                largo += 1
            else:
                tramos.append(largo)
                actual, largo = c, 1
        tramos.append(largo)
        salida.append(','.join(map(str, tramos)))
    return {'celda': CELDA, 'ancho': len(matriz[0]), 'alto': len(matriz), 'filas': salida}


def bloqueos_de(puntos):
    """Dos tapones por atajo, justo donde deja lo caminable de base: lo del medio queda aislado."""
    linea = lineas_mundo([puntos])[0]
    muestras = []
    for a, b in zip(linea, linea[1:]):
        n = max(1, int(math.dist(a, b) // 20))
        muestras += [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(n)]
    muestras.append(linea[-1])
    radio = MEDIO_CAMINO + 15
    tapones = []
    for orden in (muestras, muestras[::-1]):
        q = next(q for q in orden if fuera_de_lo_base(*q) > radio + 10)
        tapones.append({'x': round(q[0]), 'y': round(q[1]), 'r': radio})
    return tapones


def celda_libre_cercana(matriz, x, y):
    i0, j0 = int(x // CELDA), int(y // CELDA)
    mejor = None
    for j in range(max(0, j0 - 15), min(len(matriz), j0 + 16)):
        for i in range(max(0, i0 - 15), min(len(matriz[0]), i0 + 16)):
            if matriz[j][i]:
                d = (i - i0) ** 2 + (j - j0) ** 2
                if mejor is None or d < mejor[0]:
                    mejor = (d, (i, j))
    return mejor[1]


def ruta_en_rejilla(matriz, desde, hasta):
    """Camino más corto en celdas (BFS en 8 direcciones) entre dos puntos del mundo."""
    a, b = celda_libre_cercana(matriz, *desde), celda_libre_cercana(matriz, *hasta)
    padre = {a: None}
    cola = deque([a])
    while cola:
        c = cola.popleft()
        if c == b:
            break
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                n = (c[0] + di, c[1] + dj)
                if 0 <= n[1] < len(matriz) and 0 <= n[0] < len(matriz[0]) and matriz[n[1]][n[0]] and n not in padre:
                    padre[n] = c
                    cola.append(n)
    ruta, c = [], b
    while c is not None:
        ruta.append(((c[0] + 0.5) * CELDA, (c[1] + 0.5) * CELDA))
        c = padre[c]
    return ruta[::-1]


def lugar_de(id_cosa):
    return 'puente' if id_cosa == 'puente' else id_cosa.removeprefix(PREFIJO).split('-')[0]


def pistas(t):
    """Tres pistas en el piso del ramal de cada lugar, con el ícono de su primera misión."""
    iconos = {m['id']: m['icono'] for m in t['misiones']}
    salida = []
    for mision in PISTAS:
        camino = COLOR_LUGAR[lugar_de(mision)]
        linea = CAMINOS[camino]
        if camino in RECORTE:
            linea = linea[:RECORTE[camino]]
        for f in (0.3, 0.55, 0.8):
            k = min(int(f * (len(linea) - 1)), len(linea) - 2)
            a, b = linea[k], linea[k + 1]
            x, y = P(a[0] + (b[0] - a[0]) * 0.5, a[1] + (b[1] - a[1]) * 0.5)
            salida.append({'x': x, 'y': y, 'icono': iconos[mision], 'mision': mision})
    return salida


def hex_de(rgb):
    return '#%02x%02x%02x' % rgb


def cargar(config):
    """Este armador con las constantes de otra página (herramientas/paginas/<nombre>.py)."""
    spec = importlib.util.spec_from_file_location(f'pagina_{Path(config).stem}', __file__)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    mod.__dict__.update({k: v for k, v in runpy.run_path(str(config)).items() if k.isupper()})
    mod.MUNDO_ANCHO, mod.MUNDO_ALTO = round(mod.ANCHO_IMG * mod.ESCALA), round(mod.ALTO_IMG * mod.ESCALA)
    return mod


def main():
    d = json.load(open(ruta, encoding='utf-8'))
    armar(d['territorios'][0])
    json.dump(d, open(ruta, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    open(ruta, 'a').write('\n')


def armar(t):
    """Pone la geometría de esta página en el territorio t (sus misiones llevan los ids de MISIONES)."""
    mundo = t['mundo']
    for m in t['misiones']:
        m['x'], m['y'] = P(*MISIONES[m['id']])
    puntos_mision = {m['id']: (m['x'], m['y']) for m in t['misiones']}
    habitantes = {h['id']: h for h in mundo['habitantes']}
    for hid, (punto, encargo) in HABITANTES.items():
        h = habitantes[hid]
        h['x'], h['y'] = P(*punto)
        if encargo and h.get('encargo'):
            h['encargo']['x'], h['encargo']['y'] = P(*encargo)
    t['puerta']['x'], t['puerta']['y'] = P(*PUERTA)

    def mision_cercana(x, y):
        return min(puntos_mision, key=lambda i: math.hypot(puntos_mision[i][0] - x, puntos_mision[i][1] - y))

    # Cada pieza se colorea con la misión más cercana (o la de su lugar); al final todo queda a color.
    objetos = []
    for n, a, q, c in OBJETOS:
        x, y = P(*q)
        objetos.append({'imagen': f'pagina/{n}.webp', 'ancho': a, 'x': x, 'y': y, 'choque': c, 'zona': EDIFICIO.get(n) or mision_cercana(x, y)})
    # Bosquecitos en lo blanco entre caminos: grupos de árboles donde no estorban ni tapan nada.
    azar = random.Random(5)
    ocupados = [(o['x'], o['y']) for o in objetos]
    atajos_mundo = lineas_mundo([a['puntos'] for a in ATAJOS.values()])
    for j in range(40, 1000, 62) if not FONDO_PINTADO else ():
        for i in range(30, 1000, 55):
            x, y = P(i + azar.uniform(-18, 18), j + azar.uniform(-18, 18))
            if azar.random() > 0.62 or not (60 < x < MUNDO_ANCHO - 60 and 140 < y < MUNDO_ALTO - 30):
                continue
            if fuera_de_lo_base(x, y) < 70 or any(distancia_segmento(x, y, l[k], l[k + 1]) < MEDIO_CAMINO + 70 for l in atajos_mundo for k in range(len(l) - 1)):
                continue
            if any(math.hypot(x - ox, y - oy) < 115 for ox, oy in ocupados):
                continue
            n = azar.choice(['arbol-1', 'arbol-2', 'arbol-3', 'arbol-1', 'arbol-2', 'arbusto'])
            ancho = {'arbol-1': 140, 'arbol-2': 105, 'arbol-3': 140, 'arbusto': 95}[n]
            ocupados.append((x, y))
            objetos.append({'imagen': f'pagina/{n}.webp', 'ancho': round(ancho * azar.uniform(0.85, 1.1)), 'x': round(x), 'y': round(y), 'choque': 0, 'zona': mision_cercana(x, y)})
    for mision, n, a, q in APARECEN:
        x, y = P(*q)
        objetos.append({'imagen': f'pagina/{n}.webp', 'ancho': a, 'x': x, 'y': y, 'choque': 0, 'aparece': mision})

    # Animales: dos desde el principio y uno nuevo por cada misión, que llega cuando se termina.
    criaturas = mundo['criaturas']
    orden = [m['id'] for m in t['misiones']]
    while len(criaturas) < len(orden) + 2:
        criaturas.append(dict(criaturas[len(criaturas) % 9]))
    del criaturas[len(orden) + 2:]
    for i, c in enumerate(criaturas):
        c.pop('aparece', None)
        if i < 2:
            c['x'], c['y'] = P(*ANIMALES_INICIO[i])
            continue
        mision = orden[i - 2]
        mx, my = puntos_mision[mision]
        c['x'], c['y'] = mx + (60 if i % 2 else -60), my - 90
        c['aparece'] = mision

    # Manchas de color: cada misión colorea alrededor de su punto; cada atajo, a lo largo de su línea.
    # Manchas de color: una rejilla que cubre toda la página. Cada una es de la misión más cercana
    # (o del atajo, si lo toca), y se destapa con un retraso según la distancia: el color se riega.
    def zona_de(x, y):
        for a in ATAJOS.values():
            l = lineas_mundo([a['puntos']])[0]
            if any(distancia_segmento(x, y, l[k], l[k + 1]) < PASO_MANCHA * 0.75 for k in range(len(l) - 1)):
                return a['abre'], 0.4
        m = mision_cercana(x, y)
        return m, round(math.hypot(puntos_mision[m][0] - x, puntos_mision[m][1] - y) / 1400, 2)
    manchas = []
    for j in range(math.ceil(MUNDO_ALTO / PASO_MANCHA) + 1):
        for i in range(math.ceil(MUNDO_ANCHO / PASO_MANCHA) + 1):
            x, y = i * PASO_MANCHA, j * PASO_MANCHA
            zona, retraso = zona_de(x, y)
            manchas.append({'x': x, 'y': y, 'r': PASO_MANCHA, 'zona': zona, 'retraso': retraso})

    # Caminos con su color, para que el juego diga "sigue el camino amarillo" según la ruta.
    tramos = [{'nombre': COLORES[k][0], 'color': hex_de(COLORES[k][1]), 'puntos': [list(P(*q)) for q in v]} for k, v in CAMINOS.items()]
    tramos += [{'nombre': COLORES[k][0], 'color': hex_de(COLORES[k][1]), 'puntos': [list(P(*q)) for q in a['puntos']], 'zona': a['abre']} for k, a in ATAJOS.items()]
    atajos = [{'zona': a['abre'], 'bloqueos': bloqueos_de(a['puntos'])} for a in ATAJOS.values()]

    # Flecha de cada letrero: hacia dónde sale la ruta más corta (sin atajos) a ese lugar.
    matriz_base = libres(False)
    destinos = dict(puntos_mision, puente=P(*PUERTA))
    letreros = []
    for l in LETREROS:
        x, y = P(*l['en'])
        lleva = []
        for id_cosa in l['lleva']:
            r = ruta_en_rejilla(matriz_base, (x, y), destinos[id_cosa])
            q = r[min(len(r) - 1, 12)]
            giro = round(math.degrees(math.atan2(q[1] - r[0][1], q[0] - r[0][0])))
            nombre, rgb = COLORES[COLOR_LUGAR[lugar_de(id_cosa)]]
            lleva.append({'mision': id_cosa, 'color': hex_de(rgb), 'nombre': nombre, 'giro': giro})
        letreros.append({'x': x, 'y': y, 'lleva': lleva})

    mundo.update({
        'mapa': MAPA,
        'mapaLapiz': MAPA_LAPIZ,
        'ancho': MUNDO_ANCHO, 'alto': MUNDO_ALTO,
        'inicio': dict(zip('xy', P(*INICIO))),
        'arboles': [], 'tiposArbol': [], 'frente': [], 'agua': [], 'luciernagas': [],
        'objetos': objetos,
        'criaturas': criaturas,
        'luces': [{'x': MUNDO_ANCHO // 2, 'y': MUNDO_ALTO // 2, 'radio': MUNDO_ANCHO + MUNDO_ALTO}],
        'colorPenumbra': 'rgb(0 0 0 / 0)',
        'celda': CELDA,
        'caminable': rejilla(libres(True)),
        'atajos': atajos,
        'manchas': manchas,
        'tramos': tramos,
        'huellas': pistas(t),
        'letreros': letreros,
    })
    mundo.pop('ambiente', None)
    print(f'Mundo {MUNDO_ANCHO} x {MUNDO_ALTO}, {len(t["misiones"])} misiones, {len(letreros)} letreros, {len(manchas)} manchas')
    for l in letreros:
        print(' letrero', l['x'], l['y'], [(e['mision'], e['nombre'], e['giro']) for e in l['lleva']])
    print(' atajos', atajos)


if __name__ == '__main__':
    main()
