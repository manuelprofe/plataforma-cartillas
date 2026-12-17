#!/usr/bin/env python3
"""Genera la voz de una cartilla como archivos de audio, una sola vez.

Lee `cartilla.json`, reúne todo lo que la app dice en voz alta y lo convierte a MP3 con
Kokoro (voz neuronal que corre en este computador; no envía nada a internet). Deja los
archivos en `voz/` junto a la cartilla y anota en `cartilla.json` el índice `voz`
(idioma -> texto -> archivo). La app busca cada frase ahí; si no está, usa la voz del navegador.
Correrlo después de `construir_bosque.py` cada vez que cambien los textos.

Uso (desde la raíz del proyecto):
    pip install kokoro-onnx soundfile        # y tener ffmpeg instalado
    python3 herramientas/generar_voz.py public/cartillas/ingles-3 --voces <carpeta del modelo>

La carpeta del modelo debe tener `kokoro-v1.0.onnx` y `voices-v1.0.bin`, de
https://github.com/thewh1teagle/kokoro-onnx/releases (modelo Kokoro-82M, licencia Apache 2.0).
Solo se generan las frases nuevas o cambiadas; las que ya no se usan se borran.
Para cambiar de voz basta editar VOCES: el nombre del archivo depende de la voz.

Voces de personajes con ElevenLabs: las frases en español de Goma (y las ayudas sin personaje,
que dice Goma) se generan con ElevenLabs
si existe la variable ELEVENLABS_API_KEY (en las sesiones en la nube basta un valor cualquiera:
el proxy pone la clave). El vocabulario en inglés usa una voz nativa (Emma). Goma, Postal, los vecinos y el saludo de cada héroe
usan ElevenLabs; las demás frases del héroe siguen con Kokoro. Con ElevenLabs no hace falta --voces mientras no
haya frases nuevas de Kokoro.
"""
import argparse, hashlib, json, os, shutil, subprocess, sys, tempfile, urllib.request
from pathlib import Path

# idioma -> (voz de Kokoro, código de idioma, velocidad). Un poco más despacio que lo normal:
# quien escucha tiene 7 u 8 años y, en inglés, está oyendo la palabra por primera vez.
VOCES = {'es': ('ef_dora', 'es', 0.82), 'en': ('af_heart', 'en-us', 0.85)}

# Personaje -> voz de ElevenLabs (voice_id de la biblioteca). None = frase sin personaje (ayudas).
MODELO_EL = 'eleven_v4'
VOCES_EL = {
    'goma': 'iV6xDQ4wcM3ZcXDx30GB',    # Betty: latina, de caricatura (la misma de los videos, 24 nov)
    None: 'iV6xDQ4wcM3ZcXDx30GB',      # ayudas sin personaje: las dice Goma
    'postal': 'XgzC6sja29Hfrswp9tbu',  # Winki: caricatura animada
    'tito': 'WOY6pnQ1WCg0mrOZ54lM',    # Thorthugo
    'pua': 'iFhPOZcajR7W3sDL39qJ',     # Blackie
    'abu': 'Yb8JGzcZyW5YYzenhRCm',     # El Abuelo Charlie
    'nuez': 'U9tZtg3uJtVgXPkvosWR',    # Kate 7
    'caro': 'zJtOCbdQjTZt7YZtkRDP',    # Natalia
    'rayo': 'JIfdwGbJNfJKbPNRYqP2',    # Isaak
}
# El saludo de cada héroe Garabato con su propia voz (aprobadas por Manuel el 24 nov).
SALUDO_HEROE = {
    '¡Hola! Soy Coco.': '2CGcaXd1E04jesxY7nfq',  # Fruna
    '¡Hola! Soy Nube.': 'CPv3Zr3CQCqE4ZzuCgBP',  # Lulu
    '¡Hola! Soy Rulo.': 'ihKwLOjVUMG4lgUI6meZ',  # Leo
}
# Vocabulario y frases en inglés: voz nativa estadounidense, clara y algo más lenta, para escuchar
# y pronunciar (Emma, Bright Kids Educator).
VOZ_EL_INGLES = 'oClOrzqamOXmtcB8iqTj'
VELOCIDAD_EL = {'es': 1.0, 'en': 0.9}
# Frases sin personaje que dice el niño o su héroe: siguen con Kokoro.
DEL_NINO = ('¡Hola! Soy ', '¡Sí, vamos!', '¿Cómo me muevo?', 'I can do it!', 'I try again!')


IDIOMA_FRASE = ['en']  # idioma de las "frase" de la cartilla que se está reuniendo


def reunir(cartilla):
    """Devuelve {'es': set(textos), 'en': set(textos)} con lo que la app dice en voz alta."""
    IDIOMA_FRASE[0] = 'en' if str(cartilla.get('idiomaVoz', '')).startswith('en') else 'es'
    textos = {'es': set(), 'en': set()}
    quien = {}

    def ver(o, clave=''):
        if isinstance(o, dict):
            es, en = o.get('es'), o.get('en')
            if isinstance(es, str) and isinstance(en, str):
                if 'icono' in o or 'pronuncia' in o:
                    textos['en'].add(en)          # el vocabulario siempre suena en inglés
                else:
                    textos['es'].add(es)          # la historia y las ayudas, en español
                    quien.setdefault(es.strip(), o.get('quien'))
            if isinstance(o.get('frase'), str):
                textos[IDIOMA_FRASE[0]].add(o['frase'])
            for k, v in o.items():
                # El índice de voz no se lee a sí mismo; los nombres de accesorios no se dicen.
                if k not in ('voz', 'accesorios'):
                    ver(v, k)
        elif isinstance(o, list):
            for v in o:
                ver(v, clave)

    ver(cartilla)
    return {k: {t.strip() for t in v if t.strip()} for k, v in textos.items()}, quien


# Variedad para el salón de clase (pedido de Manuel, 17 dic): ninguna voz se repite frase tras frase.
# La voz de cada frase sale de su propio texto (siempre la misma para la misma frase), repartida entre varias.
POOL_ES = [
    'iV6xDQ4wcM3ZcXDx30GB',  # Betty (Goma)
    'tM3tZzTqto62uc7KyCkB',  # La Profe Karen (colombiana)
    'fSdfFSsuhxAbMOq35MJx',  # Hellen (colombiana, suave)
    'cQIBhnciTWugZAxX52uW',  # Charlee (juguetón)
    'MXbNlTMQcU6GZQlRkXHB',  # Jorge
    'B3n50MWEiQYRmAiqw6mg',  # Alejandra (colombiana)
    'EDitztUwd7lban76PAZs',  # Jhenny (cuentos infantiles)
]
POOL_EN = [
    'oClOrzqamOXmtcB8iqTj',  # Emma, Bright Kids Educator
    'v8k6SLWEkG5MBLwGuscW',  # Zoe
    'xJRXl2nYduTd7GdX8s7Q',  # Clover
    'HGlQacnTZ5o2egPASo3I',  # Kyle, a teacher's voice
    'cdnpdcqt2HW1XtKv2f3V',  # Clamon
    'rLl4PSDTzX3VHL4wjSFI',  # Jesse
    'oQLHEm9vpoAmo5ogYfr6',  # Lisa
    'bw7U2BkuPkNT7YOsif4t',  # Wren
]
POOL_NINO = ['ihKwLOjVUMG4lgUI6meZ', '2CGcaXd1E04jesxY7nfq']  # Leo y Fruna: voces de niño


# ---- Texto que se manda a la voz (la pantalla sigue mostrando el original). Revisión de NotebookLM, 17 dic. ----
CAMBIOS = {
    'Todavía no, así que busca el {n}.': 'Todavía no. Mira bien y busca el número que te pedí.',
    '¡La página está llena!, y la página 2 se abre muy pronto, ¡te esperamos!': '¡La página está llena! La página dos se abre muy pronto, ¡te esperamos!',
    'Hooola... Soy Caro, voy despacito, despacito... y se me perdió un dibujo de mi cuaderno.': 'Hola, soy Caro. Voy despacito, despacito... y se me perdió un dibujo de mi cuaderno.',
    '¡Hey, soy Tito! Estoy sembrando matas junto al maizal y quiero pintar el letrero.': '¡Hola, soy Tito! Estoy sembrando matas junto al maizal y quiero pintar el letrero.',
    '¡Tired!, sí, tired, y ahora la dejo descansar en paz.': '¡Tired! Sí, tired, y ahora la dejo descansar tranquila.',
    '¡El puente se abrió! Pero la página 3 todavía no está lista: pronto.': '¡El puente se abrió! Pero la página tres todavía no está lista. ¡Espérala pronto!',
}
NUMEROS = {'1': 'uno', '2': 'dos', '3': 'tres', '4': 'cuatro', '5': 'cinco', '6': 'seis', '7': 'siete', '8': 'ocho', '9': 'nueve', '10': 'diez'}
NUMEROS_EN = {'1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten'}


def para_voz(texto, idioma):
    import re
    t = CAMBIOS.get(texto, texto).strip()
    t = re.sub(r'^(\.{3}|…)\s*', '', t)                              # sin silencio inicial
    t = re.sub(r'\bH(o{2,})la\b(\.{3}|…)?', 'Hola,', t)                         # «Hooola» se lee mal
    t = t.replace('Hola,,', 'Hola,')
    t = re.sub(r'Hola, ([A-ZÁÉÍÓÚ])(?=[a-záéíóú])', lambda m: 'Hola, ' + m.group(1).lower(), t)
    t = re.sub(r'(?i)\bp[aá]gina (\d+)\b', lambda m: 'página ' + NUMEROS.get(m.group(1), m.group(1)), t)
    t = re.sub(r'(?i)\bpage (\d+)\b', lambda m: 'Page ' + NUMEROS_EN.get(m.group(1), m.group(1)), t)
    t = re.sub(r'\b([Pp])ua\b', lambda m: m.group(1) + 'úa', t)
    t = t.replace('descansar en paz', 'descansar tranquila')
    t = re.sub(r'([!?]),', r'\1', t)                                  # «¡...!, y» -> «¡...! y»
    t = t.replace(', de modo que ', '. ').replace(', el cual está', '. Está')
    if t and t[-1] not in '.!?…»"':
        t += '.'                                                      # cierra la entonación
    return t[:1].upper() + t[1:] if t[:1].islower() else t


def elegir(pool, texto):
    return pool[int(hashlib.sha1(texto.encode()).hexdigest(), 16) % len(pool)]


def voz_el(idioma, texto, quien):
    """voice_id de ElevenLabs para esta frase."""
    if idioma == 'en':
        return elegir(POOL_EN, texto)
    if texto in SALUDO_HEROE:
        return SALUDO_HEROE[texto]
    q = quien.get(texto)
    if q is None and texto.startswith(DEL_NINO):
        return elegir(POOL_NINO, texto)
    if q in VOCES_EL and q is not None:
        return VOCES_EL[q]
    return elegir(POOL_ES, texto)  # ayudas y frases sin personaje


def generar_el(voice_id, texto, destino, idioma='es', mixto=False):
    cuerpo = {'text': texto, 'model_id': MODELO_EL, 'voice_settings': {'speed': VELOCIDAD_EL[idioma]}}
    if not mixto:
        cuerpo['language_code'] = idioma  # en frases con inglés dentro se deja que el modelo detecte el idioma
    pedido = urllib.request.Request(
        f'https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128',
        data=json.dumps(cuerpo).encode(),
        headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
    with urllib.request.urlopen(pedido, timeout=120) as r:
        datos = r.read()
    fd, ruta = tempfile.mkstemp(suffix='.mp3')
    try:
        with os.fdopen(fd, 'wb') as f:  # se cierra antes de que ffmpeg lo abra (Windows no deja leerlo abierto)
            f.write(datos)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ruta, '-af',
                        'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-18:TP=-2',
                        '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '32k', str(destino)], check=True)
    finally:
        os.unlink(ruta)


def nombre(idioma, texto, voice_id=None):
    if voice_id:
        vel = f'@{VELOCIDAD_EL[idioma]}' if idioma == 'en' else ''
        return f"{idioma}-{hashlib.sha1(f'el:{MODELO_EL}:{voice_id}{vel}|{para_voz(texto, idioma)}'.encode()).hexdigest()[:12]}.mp3"
    return f"{idioma}-{hashlib.sha1((f'{VOCES[idioma][0]}@{VOCES[idioma][2]}|' + texto).encode()).hexdigest()[:12]}.mp3"


CACHE = Path(__file__).parent / 'cache-voz'
gastados = [0]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('carpeta', type=Path, help='carpeta de la cartilla (donde está cartilla.json)')
    ap.add_argument('--voces', type=Path, help='carpeta con kokoro-v1.0.onnx y voices-v1.0.bin')
    a = ap.parse_args()
    cartilla = json.loads((a.carpeta / 'cartilla.json').read_text(encoding='utf-8'))
    salida = a.carpeta / 'voz'
    salida.mkdir(exist_ok=True)
    indice, usados, nuevos, motor = {}, set(), 0, None
    todos, quien = reunir(cartilla)
    for idioma, textos in todos.items():
        voz, codigo, velocidad = VOCES[idioma]
        indice[idioma] = {}
        for texto in sorted(textos):
            vid = voz_el(idioma, texto, quien)
            archivo = nombre(idioma, texto, vid)
            indice[idioma][texto] = 'voz/' + archivo
            usados.add(archivo)
            if (salida / archivo).exists():
                continue
            if vid:
                CACHE.mkdir(exist_ok=True)
                if (CACHE / archivo).exists():                       # la misma frase en otra cartilla: no se paga dos veces
                    shutil.copy(CACHE / archivo, salida / archivo)
                    continue
                hablado = para_voz(texto, idioma)
                mixto = idioma == 'es' and str(cartilla.get('idiomaVoz', '')).startswith('en')
                generar_el(vid, hablado, salida / archivo, idioma, mixto)
                shutil.copy(salida / archivo, CACHE / archivo)
                nuevos += 1
                gastados[0] += len(hablado)
                print(f'  [{nuevos}] {hablado[:70]}', flush=True)
                continue
            if not a.voces:
                sys.exit(f'Falta --voces (Kokoro) para generar: {texto!r}')
            import soundfile
            from kokoro_onnx import Kokoro
            motor = motor or Kokoro(str(a.voces / 'kokoro-v1.0.onnx'), str(a.voces / 'voices-v1.0.bin'))
            with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
                audio, tasa = motor.create(texto, voice=voz, speed=velocidad, lang=codigo)
                soundfile.write(tmp.name, audio, tasa)
                # Mono, 32 kbps: suficiente para voz y liviano. Se recorta el silencio del final.
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name, '-af',
                                'areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-18:TP=-2',
                                '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '32k', str(salida / archivo)], check=True)
            nuevos += 1
    for viejo in salida.glob('*.mp3'):
        if viejo.name not in usados:
            viejo.unlink()
    cartilla['voz'] = indice
    (a.carpeta / 'cartilla.json').write_text(json.dumps(cartilla, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    peso = sum(f.stat().st_size for f in salida.glob('*.mp3'))
    print(f'{len(usados)} frases ({nuevos} nuevas, {gastados[0]} caracteres), {peso / 1024:.0f} KB en {salida}')


if __name__ == '__main__':
    sys.exit(main())
