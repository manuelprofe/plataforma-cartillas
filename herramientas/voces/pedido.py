"""Arma el pedido de grabación: una sola vez cada frase, en el orden en que conviene grabarlas.

    python -X utf8 herramientas/voces/pedido.py [--tope 130000]

ElevenLabs (idea de Manuel, 26 dic 2026): primero lo que se proyecta y lo que oye el estudiante; las ayudas, empezando por
los que todavía no leen. Lo que no cabe en el tope queda para la voz libre o para cuando se renueven los créditos.
Lee `lista.json` (textos.py) y `frases-3d.json` (wt-consola/scripts/frases-voz.ts) y deja `cache-voz/pedido.json`.
"""
import collections
import glob
import hashlib
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
sys.path.insert(0, str(Path(__file__).parent.parent))
from clave import clave, norma  # noqa: E402
from generar_voz import POOL_EN, POOL_ES, reunir as de_cartilla  # noqa: E402
from leer import para_voz  # noqa: E402
from textos import reunir  # noqa: E402

RAIZ = Path(__file__).parent.parent.parent
CACHE = RAIZ / 'herramientas' / 'cache-voz'
CREDITO_POR_LETRA = 0.5
# (prioridad, nombre). Dentro de cada una va primero el grado más pequeño.
NOMBRES = {1: 'Palabras de las láminas', 2: 'Consignas que se proyectan', 3: 'Repaso: preguntas y frases', 4: 'Repaso: respuestas',
           5: 'Evaluaciones que se proyectan', 6: 'Ayudas de transición y 1.°', 7: 'Cuentos y juegos de las cartillas',
           8: 'Ayudas de 2.° a 5.°', 9: 'Qué es y ejemplo de cada lámina', 10: 'Solo juegos 3D', 11: 'El porqué de cada respuesta (3D)'}
DE_GRUPO = {1: 1, 3: 2, 5: 3, 6: 4, 4: 5, 2: 9}


def por_idiomas(texto, ingles):
    """Igual que `porIdiomas` de src/repaso/datos.ts: en inglés, lo que va entre «» lo dice la voz inglesa."""
    if not ingles or '«' not in texto or re.match(r'(Arma|Ordena|Completa:)', texto):
        return [(texto, 'es', False)]
    trozos = [(t.strip(), 'en' if k % 2 else 'es') for k, t in enumerate(re.split('[«»]', texto)) if re.search(r'[^\W_]', t)]
    return [(t, i, k < len(trozos) - 1) for k, (t, i) in enumerate(trozos)]


def main():
    tope = int(sys.argv[sys.argv.index('--tope') + 1]) if '--tope' in sys.argv else 130000
    hay = set()                                     # lo que ya está grabado con voces buenas no se vuelve a pagar
    for f in glob.glob(str(RAIZ / 'public/cartillas/*/cartilla.json')):
        for i, d in (json.load(open(f, encoding='utf8')).get('voz') or {}).items():
            hay |= {clave(t, i) for t in d}
    for i, d in json.load(open(RAIZ / 'public/voz-ui/indice.json', encoding='utf8')).items():
        hay |= {clave(t, i) for t in d}
    todo = collections.OrderedDict()

    def poner(texto, idioma, prioridad, grado, semilla, paquete, leer=None, sigue=False):
        texto = (texto or '').strip()
        if not re.search(r'[^\W_]', norma(texto)):
            return
        k = clave(texto, idioma)
        x = todo.get(k)
        if x is None:
            pool = POOL_EN if idioma == 'en' else POOL_ES
            voz = pool[int(hashlib.sha1(semilla.encode()).hexdigest(), 16) % len(pool)]
            x = todo[k] = {'clave': k, 'idioma': idioma, 'texto': texto, 'dicho': para_voz(leer or texto, idioma, sigue), 'voz': voz,
                           'prioridad': prioridad, 'grado': grado, 'paquetes': []}
        if (prioridad, grado) < (x['prioridad'], x['grado']):
            x['prioridad'], x['grado'] = prioridad, grado
        if paquete not in x['paquetes'] and len(x['paquetes']) < 12:
            x['paquetes'].append(paquete)

    for x in reunir():
        grado = min(int(p.split('/')[0][-1]) for p in x['paquetes'])
        pr = DE_GRUPO.get(x['grupo']) or (6 if grado < 2 else 8)
        partido = x['grupo'] in (5, 9) and x['idioma'] == 'es'     # las frases en inglés ya las dice la voz inglesa
        for t, i, sigue in por_idiomas(x['texto'], x['mixto']) if partido else [(x['texto'], x['idioma'], False)]:
            poner(t, i, pr, grado, x['voz'] + x['paquetes'][0] if x['grupo'] > 2 else x['voz'], x['paquetes'][0], x.get('leer'), sigue)
    for f in sorted(glob.glob(str(RAIZ / 'public/cartillas/*/cartilla.json'))):
        c = json.load(open(f, encoding='utf8'))
        if c.get('voz'):
            continue
        n = Path(f).parent.name
        for i, textos in de_cartilla(c)[0].items():
            for t in textos:
                poner(t, i, 7, int(n[-1]), t, f'{n}/cartilla')
    for x in json.load(open(CACHE / 'frases-3d.json', encoding='utf8')):
        poner(x['texto'], x['idioma'], 11 if x['clase'] == 'porque' else 10, x['grado'], x['texto'], f"3d-{x['grado']}")
    lista = sorted((x for x in todo.values() if x['clave'] not in hay), key=lambda x: (x['prioridad'], x['grado']))
    gasto = 0
    for x in lista:                                 # Manuel: los créditos son para el español; en inglés la voz del aparato suena bien
        if x['idioma'] == 'en':
            x['motor'] = 'ingles'
            continue
        gasto += len(x['dicho']) * CREDITO_POR_LETRA
        x['motor'] = 'eleven' if gasto <= tope else 'libre'
    (CACHE / 'pedido.json').write_text(json.dumps(lista, ensure_ascii=False, indent=0), encoding='utf8')
    print(f'Ya grabadas y reutilizadas: {len(todo) - len(lista)}. Por grabar: {len(lista)}, de ellas en inglés {sum(x["idioma"] == "en" for x in lista)}')
    va = 0
    for p, n in NOMBRES.items():
        de = [x for x in lista if x['prioridad'] == p and x['idioma'] == 'es']
        cr = sum(len(x['dicho']) for x in de) * CREDITO_POR_LETRA
        va += cr
        en = sum(x['motor'] == 'eleven' for x in de)
        print(f'{p:2} {n:42}{len(de):6} frases {cr:9.0f} créditos  van {va:8.0f}   con ElevenLabs {en}')


if __name__ == '__main__':
    main()
