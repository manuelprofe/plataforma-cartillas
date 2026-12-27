"""Lo que se dice en inglés en láminas y repasos, en paquetes para grabarlo despacio (pedido de Manuel, 26 dic 2026).

    python -X utf8 herramientas/voces/lista_ingles.py
Deja `cache-voz/packs/en-lento-N.json` (láminas) y `en-repaso.json`, con la clave y el texto en el orden en que se graban.
"""
import collections
import glob
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from clave import clave  # noqa: E402

RAIZ = Path(__file__).parent.parent.parent
PACKS = RAIZ / 'herramientas' / 'cache-voz' / 'packs'
POR_PACK = 115


def recorrer(x, ver):
    if isinstance(x, dict):
        ver(x)
        for v in x.values():
            recorrer(v, ver)
    elif isinstance(x, list):
        for v in x:
            recorrer(v, ver)


def main():
    lamina, repaso, perdidas = collections.OrderedDict(), collections.OrderedDict(), []
    for c in sorted((RAIZ / 'public/cartillas').glob('ingles-*')):
        if not c.is_dir():
            continue
        grabadas = {}
        if (c / 'cartilla.json').exists():
            voz = json.load(open(c / 'cartilla.json', encoding='utf8')).get('voz') or {}
            grabadas = {r: t for t, r in (voz.get('en') or {}).items()}

        def ver(x):
            a = x.get('audio')
            if not isinstance(a, str) or a.startswith(('tts:es', 'canciones')):
                return
            t = a.split(':', 2)[2] if a.startswith('tts:en') else grabadas.get(a) or x.get('palabra')
            if t:
                lamina.setdefault(clave(t, 'en'), t)
            else:
                perdidas.append((c.name, a))

        for f in sorted(c.glob('materiales/**/*.json')) + sorted(c.glob('*.json')):
            recorrer(json.load(open(f, encoding='utf8')), ver)
        for f in sorted(c.glob('repasos/*.json')):
            for e in json.load(open(f, encoding='utf8'))['ejercicios']:
                for t in re.findall('«([^»]+)»', e['pregunta']) + ([e['frase']] if e.get('frase') else []):
                    repaso.setdefault(clave(t, 'en'), t)
    extra = {k: t for k, t in repaso.items() if k not in lamina}
    PACKS.mkdir(parents=True, exist_ok=True)
    todo = [{'clave': k, 'dicho': t} for k, t in lamina.items()]
    for i in range(0, len(todo), POR_PACK):
        p = todo[i:i + POR_PACK]
        (PACKS / f'en-lento-{i // POR_PACK + 1}.json').write_text(json.dumps(p, ensure_ascii=False, indent=0), encoding='utf8')
        print(i // POR_PACK + 1, len(p), p[0]['dicho'], '→', p[-1]['dicho'])
    (PACKS / 'en-repaso.json').write_text(json.dumps([{'clave': k, 'dicho': t} for k, t in extra.items()], ensure_ascii=False, indent=0), encoding='utf8')
    print('láminas', len(lamina), sum(map(len, lamina.values())), '· solo repaso', len(extra), sum(map(len, extra.values())), '· sin texto', perdidas[:5])


if __name__ == '__main__':
    main()
