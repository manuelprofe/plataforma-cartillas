"""Arma public/biblioteca/videos-ninos.json: los videos de recursos ordenados por tema (no por grado)
para que cualquier niño repase. Se vuelve a correr si cambian videos.json o los temas."""
import json, re, glob, os
videos = json.load(open('public/biblioteca/videos.json', encoding='utf8'))
MAT = {'matematicas': 'Matemáticas', 'espanol': 'Español', 'ingles': 'Inglés', 'artistica': 'Artística'}
temas = {}
for f in glob.glob('public/cartillas/*/materiales/indice.json'):
    cid = f.replace('\\', '/').split('/')[2]
    for t in json.load(open(f, encoding='utf8'))['temas']:
        temas[f"{cid}/{t['id']}"] = (t['nombre'], t.get('titulo', ''))
salida = {}
for clave, lista in videos.items():
    cid = clave.split('/')[0]
    nombre, desc = temas.get(clave, (clave.split('/')[1], ''))
    materia = MAT[cid.split('-')[0]]
    grado = int(cid.split('-')[1])
    for v in (lista if isinstance(lista, list) else [lista]):
        url = v if isinstance(v, str) else v['url']
        m = re.search(r'(?:v=|youtu\.be/)([\w-]{11})', url)
        if not m:
            continue
        titulo_video = '' if isinstance(v, str) else v.get('titulo', '')
        k = (materia, nombre.strip().lower())
        e = salida.setdefault(k, {'materia': materia, 'tema': nombre.strip(), 'dice': desc, 'grados': [], 'videos': []})
        if grado not in e['grados']:
            e['grados'].append(grado)
        if not any(x['id'] == m.group(1) for x in e['videos']):
            e['videos'].append({'id': m.group(1), 'titulo': titulo_video, 'canal': '' if isinstance(v, str) else v.get('canal', '')})
res = sorted(salida.values(), key=lambda e: (e['materia'], min(e['grados']), e['tema']))
for e in res:
    e['grados'].sort()
json.dump(res, open('public/biblioteca/videos-ninos.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(len(res), 'temas', sum(len(e['videos']) for e in res), 'videos')
