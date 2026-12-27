"""Pone en la plataforma las palabras en inglés grabadas despacio: las usa el botón de la tortuga.

    ../voces-libres/.venv/Scripts/python -X utf8 herramientas/voces/instalar_lentas.py [carpeta-de-tomas]
Toma los cortes de `Documentos/voces-libres/tomas/en-despacio-*/` (con su informe), los copia a `public/voz-lenta/en/<clave>.mp3` y
escribe `src/materiales/vozLenta.json`: por cada clave, cuándo empieza y termina cada palabra (en milisegundos, para marcarla en la
pantalla mientras suena) y, para las rutas con grabación propia, qué dicen.
"""
import glob
import json
import re
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from clave import clave  # noqa: E402

RAIZ = Path(__file__).parent.parent.parent
TOMAS = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ.parent / 'voces-libres' / 'tomas'
SALIDA = RAIZ / 'public' / 'voz-lenta' / 'en'


def pedazos(audio):
    """Dónde hay voz, en segundos; los silencios de menos de 0,1 s no separan."""
    onda = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-threads', '1', '-i', str(audio), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                                        capture_output=True, check=True).stdout, np.float32)
    fuerza = np.sqrt(np.mean(onda[:len(onda) // 160 * 160].reshape(-1, 160) ** 2, axis=1))
    suena = np.nonzero(fuerza > max(0.004, np.percentile(fuerza, 95) * 0.04))[0]
    cortes = np.nonzero(np.diff(suena) > 10)[0]
    ini, fin = np.r_[suena[0], suena[cortes + 1]], np.r_[suena[cortes], suena[-1]] + 1
    voz = [[a / 100, b / 100] for a, b in zip(ini, fin)]
    return [v for v in voz if v[1] - v[0] >= 0.07] or voz    # un chasquido o el aire del final no es una palabra


def tiempos(audio, dicho):
    """Reparte las palabras entre los pedazos con voz según su largo: varias pueden ir en un pedazo (se separan según sus letras) y una puede
    ocupar varios («back-pack»)."""
    largos = [len(re.sub(r'\W', '', p)) + 1 for p in dicho.split()]
    voz = pedazos(audio)
    N, M = len(largos), len(voz)
    ritmo = sum(b - a for a, b in voz) / sum(largos)
    mejor = {(0, 0): (0, [])}
    for i in range(N):
        for j in range(M):
            if (i, j) not in mejor:
                continue
            costo, va = mejor[i, j]
            grupos = [(i + 1, q) for q in range(j + 1, M + 1)] + [(p, j + 1) for p in range(i + 2, N + 1)]
            for p, q in grupos:
                suena = sum(b - a for a, b in voz[j:q])
                adentro = voz[q - 1][1] - voz[j][0] - suena
                c = costo + abs(suena - ritmo * sum(largos[i:p])) + adentro
                if (p, q) not in mejor or c < mejor[p, q][0]:
                    mejor[p, q] = (c, [*va, (i, p, voz[j][0], voz[q - 1][1])])
    salida = []
    for i, p, a, b in mejor[N, M][1]:
        va = a
        for n in largos[i:p]:
            sigue = va + (b - a) * n / sum(largos[i:p])
            salida.append([round(va * 1000), round(sigue * 1000)])
            va = sigue
    return salida


def main():
    SALIDA.mkdir(parents=True, exist_ok=True)
    claves = {}
    for informe in sorted(TOMAS.glob('en-despacio-*/*-informe.json')):
        for x in json.load(open(informe, encoding='utf8')):
            if x['clave'] != clave(x['dicho'], 'en'):
                sys.exit(f"La clave de «{x['dicho']}» no coincide: {informe}")
            shutil.copyfile(informe.parent / f"{x['clave']}.mp3", SALIDA / f"{x['clave']}.mp3")
            claves[x['clave']] = x['dicho']
    rutas = {}
    for c in sorted(glob.glob(str(RAIZ / 'public/cartillas/ingles-*/cartilla.json'))):
        for texto, ruta in ((json.load(open(c, encoding='utf8')).get('voz') or {}).get('en') or {}).items():
            if clave(texto, 'en') in claves:
                rutas[ruta] = texto
    destino = RAIZ / 'src' / 'materiales' / 'vozLenta.json'
    orden = sorted(claves)
    with ThreadPoolExecutor(4) as hilos:
        medidos = dict(zip(orden, hilos.map(lambda k: tiempos(SALIDA / f'{k}.mp3', claves[k]), orden)))
    destino.write_text(json.dumps({'tiempos': medidos, 'rutas': rutas}, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf8')
    peso = sum(f.stat().st_size for f in SALIDA.glob('*.mp3'))
    print(f'{len(claves)} grabaciones, {peso / 1e6:.1f} MB; {len(rutas)} rutas con grabación propia')


if __name__ == '__main__':
    main()
