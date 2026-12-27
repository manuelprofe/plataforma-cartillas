"""La cuenta antes de grabar: qué frases en español del primer periodo no tienen grabación y cuánto costarían.

    python -X utf8 herramientas/voces/cuenta_periodo1.py [salida.json]

No graba ni gasta. Una frase cuenta una sola vez, en el primer grupo en que sale; lo ya grabado no se cobra.
"""
import glob
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
sys.path.insert(0, str(Path(__file__).parent.parent))
from clave import clave, norma  # noqa: E402
from leer import para_voz  # noqa: E402
from textos import reunir  # noqa: E402

RAIZ = Path(__file__).parent.parent.parent
GRUPOS = ['Interfaz y bienvenida', 'Láminas y consignas', 'Evaluaciones', 'Preguntas del repaso', 'Respuestas del repaso']
DE = {1: 1, 3: 1, 4: 2, 5: 3, 6: 4}    # los grupos de textos.py; sin pistas ni «qué es»


def abre(r):
    return json.load(open(RAIZ / r, encoding='utf8'))


def grabadas():
    hay = set()
    for i, d in abre('public/voz-ui/indice.json').items():
        hay |= {clave(t, i) for t in d}
    for f in glob.glob(str(RAIZ / 'public/cartillas/*/cartilla.json')):
        for i, d in (json.load(open(f, encoding='utf8')).get('voz') or {}).items():
            hay |= {clave(t, i) for t in d}
    return hay | set(abre('public/voz-es/indice.json')['c'])


def primer_periodo():
    return {f'{c}/{t["id"]}' for c, l in abre('public/cartillas/ruta.json').items() for t in l if t.get('periodo') == 1}


def main():
    hay, p1, filas = grabadas(), primer_periodo(), {}
    resto = sys.argv[1:]
    frases_ui = [t for t, _ in leer_ui()]
    for t in frases_ui:
        k = clave(t, 'es')
        if k not in hay:
            filas.setdefault(k, (0, 0, t, para_voz(t, 'es')))
    for x in reunir():
        temas = [p for p in x['paquetes'] if re.sub(r'-(clase|repaso)$', '', p) in p1]
        g = DE.get(x['grupo'])
        if x['idioma'] != 'es' or g is None or not temas or not re.search(r'[^\W_]', norma(x['texto'])):
            continue
        k = clave(x['texto'], 'es')
        grado = min(int(p.split('/')[0][-1]) for p in temas)
        if k not in hay and (k not in filas or (g, grado) < filas[k][:2]):
            filas[k] = (g, grado, x['texto'], para_voz(x.get('leer') or x['texto'], 'es'))
    print(f'Temas del primer periodo: {len(p1)}. Ya grabadas en total: {len(hay)}')
    va = 0
    for g, n in enumerate(GRUPOS):
        de = [f for f in filas.values() if f[0] == g]
        letras = sum(len(f[3]) for f in de)
        va += letras * .5
        print(f'{n:24}{len(de):6} frases {letras:8} letras {letras * .5:8.0f} créditos   van {va:8.0f}')
    if resto:
        Path(resto[0]).write_text(json.dumps([{'clave': k, 'grupo': f[0], 'grado': f[1], 'texto': f[2], 'dicho': f[3]} for k, f in sorted(filas.items(), key=lambda q: q[1][:2])], ensure_ascii=False, indent=0), encoding='utf8')


def leer_ui():
    """Las frases fijas de la interfaz, sin correr la parte que graba."""
    f = RAIZ / 'herramientas/generar_voz_interfaz.py'
    espacio = {'__file__': str(f), '__name__': 'lista'}
    exec(f.read_text(encoding='utf8').split("if '--contar'")[0], espacio)
    return espacio['unico']


if __name__ == '__main__':
    main()
