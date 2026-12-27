"""Reparte el pedido en tandas para grabar: una voz por tanda y las frases en renglones.

    python -X utf8 herramientas/voces/paquetes.py <prioridad> [frases-por-tanda] [letras-por-tanda]
Lee `cache-voz/pedido.json` (pedido.py), salta lo que ya está cortado en `Documentos/voces-libres/tomas/es-*/` y deja en
`cache-voz/packs/` un `es-<prioridad>-<voz>-<n>.json` (para partir.py) y un `.txt` con lo que se le manda a ElevenLabs.
"""
import collections
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))
from generar_voz import POOL_ES  # noqa: E402

RAIZ = Path(__file__).parent.parent.parent
CACHE = RAIZ / 'herramientas' / 'cache-voz'
TOMAS = RAIZ.parent / 'voces-libres' / 'tomas'


def main():
    prioridad = int(sys.argv[1])
    frases, letras = (int(sys.argv[k]) if len(sys.argv) > k else d for k, d in ((2, 90), (3, 2500)))
    hechas = {x['clave'] for f in TOMAS.glob('es-*/*-informe.json') for x in json.load(open(f, encoding='utf8'))}
    de_voz = collections.defaultdict(list)
    for x in json.load(open(CACHE / 'pedido.json', encoding='utf8')):
        if x['motor'] == 'eleven' and x['idioma'] == 'es' and x['prioridad'] == prioridad and x['clave'] not in hechas:
            de_voz[x['voz']].append(x)
    for viejo in (CACHE / 'packs').glob(f'es-{prioridad}-*'):
        viejo.unlink()
    for v, voz in enumerate(POOL_ES, 1):
        if voz not in de_voz:
            continue
        # Sigue la cuenta de lo ya grabado, para no pisar una toma
        ya = [int(m[1]) for f in TOMAS.glob(f'es-{prioridad}-{v}-*') if (m := re.fullmatch(rf'es-{prioridad}-{v}-(\d+)', f.name))]
        tandas = [[]]
        for x in de_voz[voz]:
            if len(tandas[-1]) >= frases or sum(len(y['dicho']) + 2 for y in tandas[-1]) + len(x['dicho']) > letras:
                tandas.append([])
            tandas[-1].append(x)
        for n, t in enumerate(tandas, max(ya, default=0) + 1):
            base = CACHE / 'packs' / f'es-{prioridad}-{v}-{n}'
            base.with_suffix('.json').write_text(json.dumps([{'clave': x['clave'], 'dicho': x['dicho']} for x in t], ensure_ascii=False, indent=0), encoding='utf8')
            base.with_suffix('.txt').write_text('\n\n'.join(x['dicho'] for x in t) + '\n', encoding='utf8')
        print(f"es-{prioridad}-{v}  voz {voz}: {len(tandas)} tandas, {len(de_voz[voz])} frases, {sum(len(x['dicho']) + 2 for x in de_voz[voz])} letras")


if __name__ == '__main__':
    main()
