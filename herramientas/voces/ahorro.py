"""Mide cuánto se ahorra al reutilizar audios antes de grabar (idea de Manuel, 26 dic 2026). No gasta nada."""
import collections, glob, json, re, unicodedata
from pathlib import Path
R = Path(__file__).parent.parent.parent
B = R.parent / 'wt-consola'
def norma(t):
    t = re.sub(r'[^\w\s/%+×÷=<>−-]', ' ', re.sub(r'(?<=\d)\.(?=\d{3})', '', t.lower()))
    return re.sub(r'\s+', ' ', t).strip()
hechas = {}
for f in glob.glob(str(R / 'public/cartillas/*/cartilla.json')):
    v = json.load(open(f, encoding='utf8')).get('voz') or {}
    for i, d in v.items():
        for t, a in d.items(): hechas.setdefault((i, norma(t)), a)
for i, d in json.load(open(R / 'public/voz-ui/indice.json', encoding='utf8')).items():
    for t, a in d.items(): hechas.setdefault((i, norma(t)), a)
print('frases ya grabadas que se pueden buscar:', len(hechas))
L = json.load(open(R / 'herramientas/cache-voz/lista.json', encoding='utf8'))
S = collections.OrderedDict()
def poner(g, i, t):
    n = norma(t)
    if re.search(r'\w', n): S.setdefault((i, n), [g, t])
for x in sorted(L, key=lambda x: x['grupo']): poner(x['grupo'], x['idioma'], x['texto'])
antes = sum(len(x['texto']) for x in L)
extra = collections.Counter()
for f in glob.glob(str(B / 'src/data/banco/*.json')):
    if 'unidades' in f: continue
    for u, E in json.load(open(f, encoding='utf8')).items():
        for e in E:
            i = 'en' if u.startswith('ingles') else 'es'
            for k, g in (('explica', 'porque3d'), ('pista', 'pista3d'), ('pista2', 'pista3d'), ('pregunta', 'preg3d'), ('frase', 'frase3d')):
                if e.get(k): extra[g] += len(e[k]); poner(g, 'es' if k != 'frase' else i, e[k])
            for o in e.get('opciones') or []:
                t = o.get('voz') or o.get('texto') or ''; extra['opc3d'] += len(t); poner('opc3d', i, t)
print('letras pedidas (plataforma, 3D):', antes, sum(extra.values()))
tot = collections.Counter(); ya = collections.Counter(); n = collections.Counter()
for (i, k), (g, t) in S.items():
    if (i, k) in hechas or ('en' if i == 'es' else 'es', k) in hechas and len(k) < 3: ya[g] += len(t); continue
    tot[g] += len(t); n[g] += 1
for g in sorted(tot, key=str): print(f'{str(g):10}{n[g]:6} frases {tot[g]:8} letras   (ya grabado: {ya[g]})')
print('TOTAL sin repetir', sum(tot.values()), '| ya grabado', sum(ya.values()))
# Una sola grabación para dos usos: la frase completa sirve también para la frase con el espacio en blanco.
hueco = 0; expl = 0
for f in glob.glob(str(R / 'public/cartillas/*/repasos/*.json')):
    for e in json.load(open(f, encoding='utf8')).get('ejercicios', []):
        if e.get('tipo') == 'completar' and e.get('frase') and '___' in e['frase'] and not e.get('mudo'): hueco += len(e['frase'])
print('frases con espacio en blanco que salen de la completa:', hueco)
nums = [t for (i, k), (g, t) in S.items() if re.fullmatch(r'[\d\s.,/%+×÷=<>$−-]+', t)]
print('solo números u operaciones:', len(nums), sum(map(len, nums)))
