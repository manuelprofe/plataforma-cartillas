"""Incrusta la firma de El Cuaderno de Goma en las láminas de public/biblioteca/laminas.

Es repetible: los originales sin firma viven en herramientas/marca/originales/laminas/ (fuera de public/) y
siempre se firma desde ellos, de modo que nunca se firma dos veces ni se recomprime una imagen ya firmada.
Si una lámina ya está firmada y nada cambió (el original, la firma y los ajustes), se deja tal cual.

Uso:
  python herramientas/marca/firmar_laminas.py            # firma lo que haga falta
  python herramientas/marca/firmar_laminas.py --forzar   # rehace todas
  python herramientas/marca/firmar_laminas.py --revisar  # solo informa, no escribe

Dónde pone la firma: busca en el pie un hueco liso (sin dibujos, letras ni líneas para escribir) donde quepa; si no
lo hay, amplía la hoja con una franja del color del fondo. Algunas láminas ya llevan el nombre en una banda
oscura; ahí va solo el sello redondo de Goma, para no repetir el nombre.
"""
import hashlib, json, shutil, sys
from pathlib import Path
import numpy as np
from PIL import Image

RAIZ = Path(__file__).resolve().parents[2]
LAMINAS = RAIZ / 'public/biblioteca/laminas'
ORIG = Path(__file__).resolve().parent / 'originales/laminas'
FIRMA = RAIZ / 'public/marca/firma/firma-color.png'
MANIFIESTO = ORIG / 'manifiesto.json'

ANCHO_FIRMA = 165        # px sobre 1000 de ancho: unos 34 mm en carta, como pide la ficha
ANCHO_SELLO = 56         # el sello redondo solo
MARGEN_X, MARGEN_Y = 30, 22
FRANJA = 74              # alto de la franja cuando hay que ampliar
CALIDAD = 90
# Ajustes por lámina: 'sello' = solo el círculo de Goma (ya trae su nombre en una banda), 'franja' = ampliar siempre.
AJUSTES = {
    'abecedario': {'modo': 'sello'},
    'body-parts': {'modo': 'sello'},
    'match-the-words': {'modo': 'sello'},
}


def sha(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()[:16]


def firma_a(ancho, sello):
    f = Image.open(FIRMA).convert('RGBA')
    if sello:
        f = f.crop((0, 0, 176, f.height))
    h = round(f.height * ancho / f.width)
    return f.resize((ancho, h), Image.LANCZOS)


def hueco_liso(a, x, y, w, h):
    """True si el rectángulo es un fondo claro y liso, sin trazos."""
    ven = a[y:y + h, x:x + w].reshape(-1, 3).astype(int)
    med = np.median(ven, axis=0)
    if med.mean() < 170:
        return False
    cerca = (np.abs(ven - med).max(axis=1) <= 14).mean()
    return cerca >= 0.995


def color_pie(a):
    """Color de fondo del borde inferior; crema si el borde es oscuro."""
    fila = a[-3:].reshape(-1, 3)
    vals, cuentas = np.unique(fila, axis=0, return_counts=True)
    c = vals[cuentas.argmax()]
    return tuple(int(v) for v in c) if c.mean() > 170 else (255, 250, 240)


def buscar(a, f, modo):
    H, W = a.shape[:2]
    w, h = f.size
    relleno = 10
    if modo == 'sello':
        return None  # se decide mirando la imagen (ver AJUSTES con 'pos')
    derecha = [(W - MARGEN_X - w, y) for y in range(H - MARGEN_Y - h, H - 160, -6)]
    izquierda = [(MARGEN_X, y) for y in range(H - MARGEN_Y - h, H - 160, -6)]
    for x, y in derecha + izquierda:
        if hueco_liso(a, x - relleno, y - relleno, w + 2 * relleno, h + 2 * relleno):
            return x, y
    return None


def firmar(nombre, forzar, revisar):
    orig = ORIG / nombre
    aj = AJUSTES.get(nombre[:-5], {})
    modo = aj.get('modo', 'auto')
    img = Image.open(orig).convert('RGB')
    a = np.asarray(img)
    sello = modo == 'sello'
    f = firma_a(ANCHO_SELLO if sello else ANCHO_FIRMA, sello)
    H, W = a.shape[:2]
    if sello:
        pos = aj.get('pos')
        if pos is None:
            # esquina inferior derecha, sobre lo que haya: el sello trae su propio fondo crema y borde
            pos = (W - MARGEN_X - f.width, H - MARGEN_Y - f.height)
        lienzo, donde = img, 'sello'
        lienzo = lienzo.copy()
        lienzo.paste(f, pos, f)
    else:
        pos = None if modo == 'franja' else buscar(a, f, modo)
        if pos is not None:
            lienzo = img.copy()
            lienzo.paste(f, pos, f)
            donde = 'hueco'
        else:
            col = color_pie(a)
            lienzo = Image.new('RGB', (W, H + FRANJA), col)
            lienzo.paste(img, (0, 0))
            lienzo.paste(f, (W - MARGEN_X - f.width, H + (FRANJA - f.height) // 2), f)
            donde = 'franja'
    return lienzo, donde


def main():
    forzar, revisar = '--forzar' in sys.argv, '--revisar' in sys.argv
    ORIG.mkdir(parents=True, exist_ok=True)
    man = json.loads(MANIFIESTO.read_text(encoding='utf-8')) if MANIFIESTO.exists() else {}
    # Primer uso: lo que hay en public es el original sin firma; se guarda aparte.
    for p in sorted(LAMINAS.glob('*.webp')):
        if not (ORIG / p.name).exists():
            if p.name in man:
                raise SystemExit(f'Falta el original de {p.name} pero ya figura firmada; recupérala de git antes de seguir.')
            if not revisar:
                shutil.copy2(p, ORIG / p.name)
    ajustes_sha = hashlib.sha256(json.dumps([AJUSTES, ANCHO_FIRMA, ANCHO_SELLO, FRANJA, CALIDAD], sort_keys=True).encode()).hexdigest()[:8]
    firma_sha = sha(FIRMA)
    for orig in sorted(ORIG.glob('*.webp')):
        n = orig.name
        clave = f'{sha(orig)}-{firma_sha}-{ajustes_sha}'
        dst = LAMINAS / n
        if not forzar and man.get(n, {}).get('clave') == clave and dst.exists() and sha(dst) == man[n].get('salida'):
            print(f'= {n}: ya firmada')
            continue
        lienzo, donde = firmar(n, forzar, revisar)
        if revisar:
            print(f'? {n}: se firmaría en {donde}')
            continue
        lienzo.save(dst, 'WEBP', quality=CALIDAD, method=6)
        man[n] = {'clave': clave, 'salida': sha(dst), 'donde': donde, 'tam': list(lienzo.size)}
        print(f'+ {n}: {donde}, {lienzo.size[0]}x{lienzo.size[1]}, {dst.stat().st_size // 1024} KB (original {orig.stat().st_size // 1024} KB)')
    if not revisar:
        MANIFIESTO.write_text(json.dumps(man, ensure_ascii=False, indent=1, sort_keys=True), encoding='utf-8')


main()
