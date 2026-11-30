"""Página 2 (periodo 2): el valle del río, mapa pintado en Canva (MAHcVSd_IsY), sin caminos.

Mismas claves que construir_pagina.py; se cargan con construir_pagina.cargar(). Puntos calcados de
0 a 1000 sobre la imagen. El río solo se cruza por los dos puentes de madera del dibujo: el camino
azul da la vuelta al valle por la orilla de la vaca, el puente de arriba, el maizal y el puente de
abajo. Los ids de misión son de molde (valle-<lugar>, -2, -3); el armador los cambia por los del
contenido.
"""
MAPA, MAPA_LAPIZ = 'fondos/pagina-2.webp', 'fondos/pagina-2-lapiz.webp'
PREFIJO = 'valle-'

CAMINOS = {
    'azul-sur': [(700, 925), (680, 840), (645, 770), (610, 700), (560, 655)],
    'azul-puente-bajo': [(560, 655), (465, 640), (370, 645)],
    'azul-oeste': [(370, 645), (300, 600), (265, 520), (280, 430), (330, 370), (400, 330), (460, 315)],
    'azul-puente-alto': [(460, 315), (545, 305), (635, 318)],
    'azul-este': [(635, 318), (700, 380), (735, 460), (725, 500), (710, 560), (650, 640), (610, 700)],
    'amarillo': [(680, 840), (750, 852), (815, 868)],
    'naranja': [(725, 500), (800, 530), (860, 565)],
    'rojo': [(700, 380), (780, 345), (860, 322)],
    'verde': [(330, 370), (255, 348), (180, 332)],
    'rosado': [(268, 500), (195, 485), (125, 472)],
    'morado': [(645, 770), (575, 850), (500, 910), (430, 940)],
    'pozo': [(610, 700), (690, 692)],
    'celeste': [(780, 345), (800, 260), (800, 185)],
}
ATAJOS = {}
COLORES = {
    'azul-sur': ('azul', (86, 150, 222)), 'azul-puente-bajo': ('azul', (86, 150, 222)), 'azul-oeste': ('azul', (86, 150, 222)),
    'azul-puente-alto': ('azul', (86, 150, 222)), 'azul-este': ('azul', (86, 150, 222)), 'pozo': ('azul', (86, 150, 222)),
    'amarillo': ('amarillo', (246, 199, 68)), 'naranja': ('naranja', (245, 160, 80)), 'rojo': ('rojo', (226, 92, 84)),
    'verde': ('verde', (110, 190, 120)), 'rosado': ('rosado', (240, 140, 160)), 'morado': ('morado', (160, 120, 205)),
    'celeste': ('celeste', (120, 205, 235)),
}
COLOR_LUGAR = {'kiosco': 'amarillo', 'mango': 'naranja', 'vaca': 'rojo', 'maizal': 'verde', 'platanal': 'rosado',
               'orilla': 'morado', 'pozo': 'pozo', 'puente': 'celeste'}
LUGARES = {
    'kiosco': ((845, 875), 150), 'mango': ((875, 580), 150), 'vaca': ((890, 320), 150),
    'maizal': ((170, 332), 150), 'platanal': ((120, 478), 140), 'orilla': ((415, 948), 140),
    'pozo': ((705, 690), 110), 'puerta': ((800, 175), 120),
}
MISIONES = {
    'valle-kiosco': (775, 872), 'valle-kiosco-2': (845, 890), 'valle-kiosco-3': (912, 862),
    'valle-mango': (812, 560), 'valle-mango-2': (875, 605), 'valle-mango-3': (935, 565),
    'valle-vaca': (832, 300), 'valle-vaca-2': (895, 340), 'valle-vaca-3': (950, 300),
    'valle-maizal': (110, 318), 'valle-maizal-2': (175, 352), 'valle-maizal-3': (240, 318),
    'valle-platanal': (70, 470), 'valle-platanal-2': (128, 502), 'valle-platanal-3': (195, 462),
    'valle-orilla': (360, 950), 'valle-orilla-2': (420, 968), 'valle-orilla-3': (482, 935),
    'valle-pozo': (712, 700),
}
HABITANTES = {
    'goma': ((745, 935), None), 'postal': ((560, 625), None),
    'caro': ((805, 830), (640, 625)), 'tito': ((860, 520), (733, 455)), 'abu': ((905, 365), (550, 306)),
    'pua': ((150, 380), (300, 598)), 'nuez': ((150, 520), (335, 372)), 'rayo': ((470, 895), None),
}
OBJETOS = [('pozo', 150, (705, 678), 45), ('puente', 200, (805, 160), 0), ('banca', 110, (620, 885), 30)]
PUERTA = (800, 175)
INICIO = (700, 930)
EDIFICIO = {'pozo': 'valle-pozo', 'puente': 'valle-vaca-3'}
APARECEN = [
    ('valle-kiosco-2', 'tulipanes', 80, (900, 800)), ('valle-mango-2', 'tulipanes', 80, (820, 640)),
    ('valle-vaca-2', 'banca', 100, (840, 390)), ('valle-maizal-2', 'tulipanes', 80, (230, 400)),
    ('valle-platanal-2', 'tulipanes', 80, (200, 430)), ('valle-orilla-2', 'tulipanes', 80, (545, 960)),
]
LETREROS = [
    {'en': (690, 880), 'lleva': ['valle-kiosco', 'valle-orilla', 'valle-mango']},
    {'en': (625, 715), 'lleva': ['valle-pozo', 'valle-platanal', 'valle-mango']},
    {'en': (718, 420), 'lleva': ['valle-vaca', 'puente', 'valle-maizal']},
    {'en': (310, 400), 'lleva': ['valle-maizal', 'valle-platanal']},
]
PISTAS = ('valle-kiosco', 'valle-mango', 'valle-vaca', 'valle-maizal', 'valle-platanal', 'valle-orilla')
RECORTE = {}
ANIMALES_INICIO = [(735, 965), (640, 905)]
