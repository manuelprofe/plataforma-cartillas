#!/usr/bin/env python3
"""Revisa que el paquete de una cartilla esté completo antes de publicarla (docs/diseno/formato-cartilla.md).

    python -I herramientas/validar_cartilla.py matematicas-1 [otra-cartilla ...]

Errores (la cartilla no abre o le falta algo que la app pide): cartilla.json con sus campos,
misiones con ids únicos y una plantilla que el motor conoce, y cada archivo que nombra
(imágenes, audio, letras) presente en el paquete. Avisos (abre, pero el docente o el niño echarán
algo de menos): sin materiales del docente, sin pensum, sin biblioteca o sin canciones.
Sale con código 1 si hay algún error.
"""
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CARTILLAS = RAIZ / 'public' / 'cartillas'
# La misma regla que vite.config.ts: una cadena que nombra un medio (sin espacios ni ":").
MEDIO = re.compile(r'\.(webp|avif|png|jpe?g|svg|gif|mp3|ogg|m4a|wav|vtt)$|\.letra\.json$', re.I)
CAMPOS = ['id', 'titulo', 'materia', 'grado', 'idiomaVoz', 'idiomaHistoria', 'heroes', 'estelas', 'territorios']


def plantillas() -> set[str]:
    """Las plantillas que el motor sabe jugar (las llaves de JUEGOS en src/App.tsx)."""
    app = (RAIZ / 'src' / 'App.tsx').read_text(encoding='utf-8')
    bloque = app[app.index('export const JUEGOS'):]
    bloque = bloque[:bloque.index('};')]
    return set(re.findall(r"^\s*'?([a-z-]+)'?\s*:", bloque, re.M))


def medios(nodo, campo='', salida=None):
    salida = {} if salida is None else salida
    if isinstance(nodo, str):
        if MEDIO.search(nodo) and not re.search(r'[\s:]', nodo) and not nodo.startswith('/'):
            salida.setdefault(nodo, campo)
    elif isinstance(nodo, list):
        for i, n in enumerate(nodo):
            medios(n, f'{campo}[{i}]', salida)
    elif isinstance(nodo, dict):
        for k, n in nodo.items():
            medios(n, f'{campo}.{k}' if campo else k, salida)
    return salida


def validar(cid: str) -> tuple[list[str], list[str]]:
    errores, avisos = [], []
    paquete = CARTILLAS / cid
    archivo = paquete / 'cartilla.json'
    if not archivo.exists():
        return [f'no existe {archivo.relative_to(RAIZ)}'], avisos
    try:
        c = json.loads(archivo.read_text(encoding='utf-8'))
    except json.JSONDecodeError as e:
        return [f'cartilla.json no es JSON válido: {e}'], avisos

    for campo in CAMPOS:
        if campo not in c or c[campo] in (None, '', []):
            errores.append(f'cartilla.json sin "{campo}"')
    if c.get('id') not in (None, cid):
        errores.append(f'el id de cartilla.json ("{c.get("id")}") no es el de la carpeta ("{cid}")')

    conocidas = plantillas()
    vistos = set()
    for t, territorio in enumerate(c.get('territorios') or []):
        misiones = territorio.get('misiones') or []
        if not misiones:
            errores.append(f'el territorio {t + 1} no tiene misiones')
        for m in misiones:
            mid = m.get('id')
            if not mid:
                errores.append(f'una misión del territorio {t + 1} no tiene id')
            elif mid in vistos:
                errores.append(f'misión repetida: {mid}')
            vistos.add(mid)
            if m.get('plantilla') not in conocidas:
                errores.append(f'{mid}: plantilla "{m.get("plantilla")}" desconocida (el motor sabe: {", ".join(sorted(conocidas))})')
            if not m.get('titulo'):
                errores.append(f'{mid}: sin título')

    for ruta, campo in medios(c).items():
        if not (paquete / ruta).exists():
            errores.append(f'falta {ruta} (lo nombra {campo})')

    indice = paquete / 'materiales' / 'indice.json'
    if not indice.exists():
        avisos.append('sin materiales del docente (materiales/indice.json): Planear y Proyectar quedan vacíos')
    else:
        try:
            ind = json.loads(indice.read_text(encoding='utf-8'))
            for tema in ind.get('temas', []):
                for a in [tema.get('archivo')] + [m.get('archivo') for m in tema.get('materiales', [])]:
                    if a and not (paquete / a).exists():
                        errores.append(f'materiales: falta {a} (tema {tema.get("id")})')
        except json.JSONDecodeError as e:
            errores.append(f'materiales/indice.json no es JSON válido: {e}')
    if not (paquete / 'pensum.json').exists():
        avisos.append('sin pensum.json: el armador y la Biblioteca no muestran DBA ni desempeños')
    if not (paquete / 'biblioteca' / 'recursos.json').exists():
        avisos.append('sin biblioteca/recursos.json: la Biblioteca del docente queda vacía')
    if not c.get('canciones'):
        avisos.append('sin canciones: el niño no ve el botón de canciones')
    return errores, avisos


def main() -> int:
    ids = sys.argv[1:]
    if not ids:
        print(__doc__)
        return 2
    malas = 0
    for cid in ids:
        errores, avisos = validar(cid)
        print(f'{cid}: {"bien" if not errores else f"{len(errores)} error(es)"}{f", {len(avisos)} aviso(s)" if avisos else ""}')
        for e in errores:
            print(f'  ERROR  {e}')
        for a in avisos:
            print(f'  aviso  {a}')
        malas += bool(errores)
    if not malas:
        print('Recuerde: para que el niño con cuenta guarde avance, las misiones van a la base (herramientas/misiones_sql.py y una migración que aplica Manuel).')
    return 1 if malas else 0


if __name__ == '__main__':
    sys.exit(main())
