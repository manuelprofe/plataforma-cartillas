"""Graba con ElevenLabs la voz de la interfaz (bienvenida, casa del niño, videos para repasar...).
Frases fijas, siempre las mismas: salen en public/voz-ui/indice.json y audio.ts las usa antes que la voz del navegador.
Uso: ELEVENLABS_API_KEY=... python herramientas/generar_voz_interfaz.py [--contar]"""
import json, sys, shutil
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import generar_voz as g

RAIZ = Path(__file__).parent.parent
SALIDA = RAIZ / 'public' / 'voz-ui'
BETTY = 'iV6xDQ4wcM3ZcXDx30GB'      # Goma: bienvenida y avisos de la casa
KAREN = 'tM3tZzTqto62uc7KyCkB'      # La Profe Karen: botones y nombres de pantallas

pelotas = [
    '¡Hola, soy tu pelota de fútbol y estoy lista para rebotar contigo!', '¡Hola, soy tu pelota de básquet y vamos a dar grandes saltos!',
    '¡Hola, soy tu pelota de voleibol y juntos llegaremos muy lejos!', '¡Hola, soy tu pelota de tenis y reboto con mucha energía!',
    '¡Hola, soy tu pelota de béisbol y me encanta recorrer el mapa contigo!', '¡Hola, soy tu pelota de colores y traigo mucha alegría para jugar!',
    'Tu pelota volvió a su color clásico.',
]
pantallas = ['Jugar', 'Tareas', 'Mis logros', 'Mi día', 'Lo que aprendo', 'Mi casa']
catalogo = [  # (texto, voz o None para repartir)
    ('¡Hola! Bienvenido a El Cuaderno de Goma', BETTY),
    ('Elija el niño para abrir la zona Para la familia.', KAREN),
    ('Entrar con mi tarjeta del colegio.', KAREN),
    ('Probar sin tarjeta.', KAREN),
    ('Modo sin tarjeta.', KAREN),
    ('Sonido encendido.', BETTY),
    ('Volver a mis tareas', KAREN),
    ('¡Muy bien! Tu tarea quedó hecha y ya tiene su sello.', BETTY),
    ('Videos. Aquí puedes repasar cada tema.', KAREN),
    ('Los juegos se están terminando. Goma y sus amigos están pintando los mapas nuevos y armando los juegos de cada grado, y muy pronto los podrás jugar con tu profe en el colegio.', BETTY),
    ('Busca un tema o toca una palabra para ver su video. Puedes verlo las veces que quieras.', KAREN),
]
catalogo += [(f'{p}. Toca otra vez para entrar.', KAREN) for p in pantallas + ['Videos. Aquí puedes repasar cada tema']]
catalogo += [(f'Periodo {n}', KAREN) for n in range(1, 5)]
catalogo += [(t, g.POOL_NINO[i % 2]) for i, t in enumerate(pelotas)]
catalogo += [(t, KAREN) for t in ['Vocales', 'Mi nombre', 'Sílabas', 'Letras', 'Rimas', 'Cuentos', 'Escribir', 'Números']]
for e in json.load(open(RAIZ / 'public/biblioteca/videos-ninos.json', encoding='utf8')):
    catalogo.append((e['tema'], None))
vistos, unico = set(), []
for t, v in catalogo:
    if t not in vistos:
        vistos.add(t); unico.append((t, v))

if '--contar' in sys.argv:
    print(len(unico), 'frases,', sum(len(g.para_voz(t, 'es')) for t, _ in unico), 'caracteres'); sys.exit()

SALIDA.mkdir(exist_ok=True); g.CACHE.mkdir(exist_ok=True)
indice, usados, gastados = {}, set(), 0
for i, (texto, voz) in enumerate(unico, 1):
    vid = voz or g.elegir(g.POOL_ES, texto)
    archivo = g.nombre('es', texto, vid)
    usados.add(archivo)
    indice[texto] = archivo
    if (SALIDA / archivo).exists():
        continue
    if (g.CACHE / archivo).exists():
        shutil.copy(g.CACHE / archivo, SALIDA / archivo); continue
    hablado = g.para_voz(texto, 'es')
    g.generar_el(vid, hablado, SALIDA / archivo, 'es', False)
    shutil.copy(SALIDA / archivo, g.CACHE / archivo)
    gastados += len(hablado)
    print(f'  [{i}/{len(unico)}] {hablado[:70]}', flush=True)
for viejo in SALIDA.glob('*.mp3'):
    if viejo.name not in usados:
        viejo.unlink()
json.dump({'es': indice}, open(SALIDA / 'indice.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print(f'{len(unico)} frases, {gastados} caracteres nuevos en {SALIDA}')
