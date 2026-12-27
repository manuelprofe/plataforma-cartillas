"""Lista de todo lo que la plataforma dice en voz alta, en el orden en que conviene grabarlo.

    python -X utf8 herramientas/voces/textos.py            cuenta letras y créditos por grupo
    python -X utf8 herramientas/voces/textos.py --ver 40   además muestra ejemplos de cómo se leerá

Deja la lista en `herramientas/cache-voz/lista.json` (fuera de git). La leen grabar.py y empaquetar.py.
Orden pedido por Manuel el 24 de diciembre de 2026: primero las tarjetas y lo que se proyecta.
"""
import collections
import hashlib
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
sys.path.insert(0, str(Path(__file__).parent.parent))
from generar_voz import POOL_EN, POOL_ES  # noqa: E402
from leer import para_voz  # noqa: E402

RAIZ = Path(__file__).parent.parent.parent
CARTILLAS = RAIZ / 'public' / 'cartillas'
CACHE = RAIZ / 'herramientas' / 'cache-voz'
MODELO = 'eleven_v4'

# prioridad -> qué es. Las pistas quedan de últimas: se están reescribiendo y no se pagan dos veces.
GRUPOS = {
    1: 'Palabras de las tarjetas',
    2: 'Qué es y ejemplo de cada tarjeta',
    3: 'Consignas que se proyectan',
    4: 'Evaluaciones que se proyectan',
    5: 'Repaso: preguntas y frases',
    6: 'Repaso: respuestas completas',
    9: 'Pistas (esperan la revisión de los textos)',
}


def elegir(pool, semilla):
    return pool[int(hashlib.sha1(semilla.encode()).hexdigest(), 16) % len(pool)]


def nombre(idioma, dicho, voz):
    return f"{idioma}-{hashlib.sha1(f'{MODELO}:{voz}|{dicho}'.encode()).hexdigest()[:14]}"


class Lista:
    def __init__(self):
        self.todo = collections.OrderedDict()

    def poner(self, grupo, texto, idioma, paquete, semilla=None, mixto=False, leer=None):
        """`leer`: cómo se dice, si no es tal cual está escrito."""
        texto = (texto or '').strip()
        if not re.search(r'\w', texto):
            return
        idioma = idioma[:2]
        k = (idioma, texto)
        x = self.todo.get(k)
        if x is None:
            voz = elegir(POOL_EN if idioma == 'en' else POOL_ES, semilla or texto)
            x = self.todo[k] = {'grupo': grupo, 'idioma': idioma, 'texto': texto, 'dicho': para_voz(leer or texto, idioma),
                                'voz': voz, 'mixto': mixto, 'leer': leer, 'paquetes': []}
        x['grupo'] = min(x['grupo'], grupo)
        if paquete not in x['paquetes']:
            x['paquetes'].append(paquete)


def completa(e):
    if e.get('mudo'):
        return ''
    if e['tipo'] == 'completar':
        return e['frase'].replace('___', e['opciones'][e['correcta']].get('texto') or '')
    if e['tipo'] == 'ordenar':
        return ('' if e.get('junto') else ' ').join(e['piezas'])
    if e['tipo'] == 'escoger':
        o = e['opciones'][e['correcta']]
        return o.get('texto') or o.get('voz') or ''
    return ''


def reunir():
    li = Lista()
    for f in sorted(CARTILLAS.glob('*/materiales/*.json')):
        j = json.load(open(f, encoding='utf8'))
        if 'materiales' not in j:
            continue
        c = f.parts[-3]
        paq = f'{c}/{f.stem}-clase'
        ingles = c.startswith('ingles')
        rep = CARTILLAS / c / 'repasos' / f.name
        r = json.load(open(rep, encoding='utf8')) if rep.exists() else {'palabras': {}, 'ejercicios': []}
        propio = r.get('idioma', 'es')
        for m in j['materiales']:
            for b in m['bloques']:
                a = b.get('audio')
                if b.get('solo') == 'docente' or not isinstance(a, str) or not a.startswith('tts:'):
                    continue
                _, idioma, *resto = a.split(':')
                texto = ':'.join(resto)
                grupo = {'palabra': 1, 'item-prueba': 4}.get(b['tipo'], 3)
                li.poner(grupo, texto, idioma, paq, semilla=texto.lower(), mixto=ingles and idioma.startswith('es'))
        for w, x in r['palabras'].items():
            # La palabra, qué es y el ejemplo los dice la misma persona; de una tarjeta a otra cambia la voz.
            li.poner(2, x['que'], 'es', paq, semilla=w.lower(), mixto=ingles)
            li.poner(2, re.sub(r'[\[\]]', '', x['ejemplo']), propio, paq, semilla=w.lower())
        rp = f'{c}/{f.stem}-repaso'
        for e in r['ejercicios']:
            quien = f'{c}/{f.stem}/{e["id"]}'
            li.poner(5, e['pregunta'], 'es', rp, quien, mixto=ingles)
            frase = e.get('oye') or (e['frase'] if e.get('frase') and not e.get('mudaFrase') else '')
            li.poner(5, frase, propio, rp, quien)
            li.poner(6, completa(e), propio, rp, quien)
            if e['tipo'] == 'unir':
                for p in e['parejas']:
                    if propio.startswith('es') and not e.get('oir'):
                        li.poner(6, f"{p['a']} {p['b']}", propio, rp, quien, leer=f"{p['a']}, {p['b']}")
                    else:
                        li.poner(6, p['a'], propio, rp, quien)
                    if all(q.get('dibujo') and q.get('dibujoB') for q in e['parejas']):
                        li.poner(6, p['a'], propio, rp, quien)
                        li.poner(6, p['b'], propio, rp, quien)
            for k in ('pista', 'pista2'):
                li.poner(9, e.get(k), 'es', rp, quien, mixto=ingles)
    for x in li.todo.values():
        x['archivo'] = nombre(x['idioma'], x['dicho'], x['voz'])
    return sorted(li.todo.values(), key=lambda x: x['grupo'])


def main():
    lista = reunir()
    CACHE.mkdir(exist_ok=True)
    (CACHE / 'lista.json').write_text(json.dumps(lista, ensure_ascii=False, indent=0), encoding='utf8')
    hechos = {f.stem for f in CACHE.glob('*.mp3')}
    print(f'{"Grupo":46}{"frases":>8}{"letras":>9}{"van":>9}{"faltan por grabar":>19}')
    acumulado = 0
    for g, n in GRUPOS.items():
        de = {x['archivo']: x for x in lista if x['grupo'] == g}
        letras = sum(len(x['dicho']) for x in de.values())
        falta = sum(len(x['dicho']) for a, x in de.items() if a not in hechos)
        acumulado += letras
        print(f'{g} {n:44}{len(de):8}{letras:9}{acumulado:9}{falta:19}')
    if '--ver' in sys.argv:
        import random
        random.seed(7)
        raros = [x for x in lista if re.search(r'[\d_★⭐=+×÷/%°-]', x['texto'])]
        for x in random.sample(raros, min(int(sys.argv[sys.argv.index('--ver') + 1]), len(raros))):
            print(f"  {x['texto'][:95]}\n     → {x['dicho'][:130]}")


if __name__ == '__main__':
    main()
