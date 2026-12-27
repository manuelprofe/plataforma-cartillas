"""Busca frases que se puedan unificar o armar por piezas para grabar menos. Solo mide: no cambia textos."""
import collections, json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
L = json.load(open(Path(__file__).parent.parent / 'cache-voz/lista.json', encoding='utf8'))
def norma(t): return re.sub(r'\s+', ' ', re.sub(r'[^\w\s]', ' ', re.sub(r'(?<=\d)\.(?=\d{3})', '', t.lower()))).strip()
def molde(t):
    t = re.sub(r'«[^»]*»', '«X»', t)
    t = re.sub(r'\d[\d.,/]*(\s*[+−×÷=-]\s*\d[\d.,/]*)*', 'N', t)
    return norma(t)
for g, n in ((5, 'preguntas'), (9, 'pistas'), (3, 'consignas'), (4, 'evaluaciones'), (2, 'qué es')):
    U = {norma(x['texto']): x['texto'] for x in L if x['grupo'] == g and x['idioma'] == 'es'}
    M = collections.defaultdict(list)
    for t in U.values(): M[molde(t)].append(t)
    rep = {m: v for m, v in M.items() if len(v) > 1}
    print(f'\n== {n}: {len(U)} frases, {sum(map(len, U.values()))} letras. Moldes repetidos: {len(rep)} con {sum(map(len, rep.values()))} frases y {sum(len(t) for v in rep.values() for t in v)} letras')
    for m, v in sorted(rep.items(), key=lambda x: -sum(map(len, x[1])))[:7]: print(f'   {len(v):4} {m[:70]}')
    W = {t: frozenset(w for w in norma(t).split() if len(w) > 3) for t in U.values()}
    por = collections.defaultdict(set)
    for t, w in W.items():
        for x in w: por[x].add(t)
    padre = {t: t for t in W}
    def raiz(t):
        while padre[t] != t: t = padre[t]
        return t
    for t, w in W.items():
        c = collections.Counter(o for x in w if len(por[x]) < 400 for o in por[x])
        for o, k in c.items():
            if o > t and k / max(1, len(w | W[o])) >= .6 and re.findall(r'\d+|«[^»]*»', t) == re.findall(r'\d+|«[^»]*»', o): padre[raiz(o)] = raiz(t)
    G = collections.defaultdict(list)
    for t in W: G[raiz(t)].append(t)
    G = [v for v in G.values() if len(v) > 1]
    print(f'   casi iguales: {len(G)} grupos, {sum(map(len, G))} frases; si cada grupo queda en una se ahorran {sum(sum(map(len, v)) - min(map(len, v)) for v in G)} letras')
    for v in sorted(G, key=len, reverse=True)[:4]: print('     ', len(v), ' | '.join(x[:62] for x in v[:4]))
    c = collections.Counter(' '.join(norma(t).split()[:3]) for t in U.values()); print('   comienzos:', '; '.join(f'{a} {b}' for a, b in c.most_common(12)))
