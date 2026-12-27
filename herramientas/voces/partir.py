"""Parte una grabación larga en sus frases y comprueba que cada una diga lo que debe.

    cd Documentos/voces-libres
    .venv/Scripts/python -X utf8 ../wt-auditoria/herramientas/voces/partir.py <audio.mp3> <paquete.json> <carpeta-salida> <es|en>

El paquete es [{"clave": "...", "dicho": "..."}] en el mismo orden en que se grabó. El transcriptor corre en este PC
(faster-whisper, dentro de voces-libres/.venv). Se corta solo en silencios: se escoge el reparto en que cada pedazo se parece más
a su frase por lo que se oye y por lo que dura. Prueba varias pausas mínimas, porque en tandas largas la voz pega unas palabras
con otras, y se queda con la que mejor separa. Deja un mp3 por clave y `<paquete>-informe.json`.
"""
import ctypes
import difflib
import json
import os
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

if sys.platform == 'win32':     # cede el procesador a los videos y a lo que Manuel tenga abierto
    ctypes.windll.kernel32.SetPriorityClass(ctypes.windll.kernel32.OpenProcess(0x0200, False, os.getpid()), 0x4000)

audio, lista, salida, idioma = sys.argv[1:5]
frases = json.load(open(lista, encoding='utf8'))
salida = Path(salida)
salida.mkdir(parents=True, exist_ok=True)


def palabras(t):
    t = unicodedata.normalize('NFD', t.lower().replace('ñ', '\x01'))
    return re.findall(r'[a-z0-9\x01]+', ''.join(c for c in t if not unicodedata.combining(c)))


onda = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', audio, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                                    capture_output=True, check=True).stdout, np.float32)
total = len(onda) / 16000
paso = 160
fuerza = np.sqrt(np.mean(onda[:len(onda) // paso * paso].reshape(-1, paso) ** 2, axis=1))
suena = fuerza > max(0.004, np.percentile(fuerza, 95) * 0.03)


def pedazos(pausa):
    """Dónde hay voz, separando donde haya `pausa` centésimas de silencio."""
    islas, k = [], 0
    while k < len(suena):
        if suena[k]:
            j = k
            while j < len(suena) and suena[j:j + pausa].any():
                j += 1
            if (j - k) >= 5:
                islas.append((k / 100, j / 100))
            k = j
        k += 1
    return islas


guardado = Path(audio).with_suffix('.oido.json')       # oír tarda; si ya se oyó, se reutiliza
if guardado.exists():
    oidas = json.load(open(guardado, encoding='utf8'))
else:
    w = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4, download_root='modelos')
    segs, _ = w.transcribe(onda, language=idioma, word_timestamps=True, condition_on_previous_text=False)
    oidas = [(p, (x.start + x.end) / 2) for g in segs for x in (g.words or []) for p in palabras(x.word)]
    guardado.write_text(json.dumps(oidas), encoding='utf8')
debe = [''.join(palabras(f['dicho'])) for f in frases]
N, MAX, SALTA = len(frases), 9, 1.4                 # SALTA: una frase que la voz se comió queda sin cortar y se avisa


def repartir(pausa):
    """El mejor reparto de los pedazos entre las frases: costo, pedazos, lo oído en cada uno y el tramo de cada frase."""
    islas = pedazos(pausa)
    M = len(islas)
    junto = [''] * M
    for p, t in oidas:                              # cada palabra va en un solo pedazo: el que la contiene o el más cercano
        junto[min(range(M), key=lambda q: max(islas[q][0] - t, t - islas[q][1], 0))] += p
    ritmo = sum(b - a for a, b in islas) / max(1, sum(map(len, debe)))

    def costo(f, i, j):
        oido = ''.join(junto[i:j])
        dura = sum(b - a for a, b in islas[i:j])
        hueco = max([islas[q + 1][0] - islas[q][1] for q in range(i, j - 1)], default=0)
        parecido = difflib.SequenceMatcher(None, debe[f], oido, autojunk=False).ratio() if oido else 0.35
        return (1 - parecido) + 0.35 * abs(np.log(dura / (ritmo * len(debe[f]) + 0.15))) + 0.5 * hueco

    mejor = np.full((N + 1, M + 1), np.inf)
    de = np.zeros((N + 1, M + 1), int)
    mejor[0, 0] = 0
    for f in range(N):
        for i in range(M + 1):
            if np.isfinite(mejor[f, i]):
                if mejor[f, i] + SALTA < mejor[f + 1, i]:
                    mejor[f + 1, i], de[f + 1, i] = mejor[f, i] + SALTA, i
                for j in range(i + 1, min(M, i + MAX) + 1):
                    c = mejor[f, i] + costo(f, i, j)
                    if c < mejor[f + 1, j]:
                        mejor[f + 1, j], de[f + 1, j] = c, i
    j, tramos = M, []
    for f in range(N, 0, -1):
        tramos.append((de[f, j], j))
        j = de[f, j]
    return mejor[N, M], islas, junto, tramos[::-1]


total_costo, islas, junto, tramos = min((repartir(p) for p in (14, 10, 7, 5)), key=lambda x: x[0])
M = len(islas)
if not np.isfinite(total_costo):
    sys.exit('No hay silencios suficientes para separar todas las frases')
print(f'{N} frases, {M} pedazos con voz, {total:.0f} s', flush=True)
r, faltan = [], []
for f, (i, j) in zip(frases, tramos):
    if i == j:
        faltan.append(f['dicho'])
        continue
    # Un poco de aire a los lados, sin meterse en la palabra vecina
    antes, sigue = (islas[i - 1][1] if i else 0), (islas[j][0] if j < M else total)
    a, b = max((antes + islas[i][0]) / 2 if i else 0, islas[i][0] - 0.06), min((islas[j - 1][1] + sigue) / 2, islas[j - 1][1] + 0.14)
    oido = ''.join(junto[i:j])
    igual = difflib.SequenceMatcher(None, ''.join(palabras(f['dicho'])), oido, autojunk=False).ratio()
    r.append({'clave': f['clave'], 'dicho': f['dicho'], 'oido': oido, 'igual': round(igual, 2), 'a': round(a, 2), 'b': round(b, 2)})
    destino = salida / f"{f['clave']}.mp3"
    if destino.exists():
        destino.unlink()                             # es un corte anterior de este mismo programa
    tasa = ['-ar', '44100', '-b:a', '64k'] if idioma == 'en' else ['-ar', '32000', '-b:a', '40k']
    subprocess.run(['ffmpeg', '-v', 'error', '-n', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', audio, '-af', 'loudnorm=I=-18:TP=-2',
                    '-ac', '1', *tasa, '-c:a', 'libmp3lame', str(destino)], check=True)
(salida / f'{Path(lista).stem}-informe.json').write_text(json.dumps(r, ensure_ascii=False, indent=0), encoding='utf8')
malas = [x for x in r if x['igual'] < 0.75]
print(f'{len(malas)} por oír:', ' / '.join(f"{x['dicho'][:28]} ({x['oido'][:20]}, {x['b'] - x['a']:.1f} s)" for x in malas))
print('sin cortar:', faltan)
