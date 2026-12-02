#!/usr/bin/env python3
"""Crea el paquete jugable de una cartilla nueva a partir del de su materia en transición.

    python -I herramientas/nueva_cartilla.py matematicas-1

Pasos (docs/diseno/formato-cartilla.md):
1. Copia el contenido del periodo 1 de la misma materia en transición
   (docs/pedagogia/cartillas/<materia>-0.json) a docs/pedagogia/cartillas/<id>.json, con el id,
   el título y el grado del catálogo, y una nota de BORRADOR. Ese archivo es el que se llena:
   palabras, zonas (misiones), encargos y escenas del grado. Solo datos, nada de código.
2. Copia los fondos del mundo propio (camino o biblioteca) si la cartilla no los tiene.
3. Arma public/cartillas/<id>/cartilla.json con cartilla_desde_molde.py.
4. Revisa el paquete con validar_cartilla.py.

No pisa nada: si el contenido o el cartilla.json de esa cartilla ya existen, se detiene (use
--pisar solo si quiere empezar de cero). Ojo: con cartilla.json, `npm run build` la pone en
juegos.json y aparece para elegir en "Jugar" (grado y materia): no la suba hasta que tenga su
contenido propio.
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CARTILLAS = RAIZ / 'public' / 'cartillas'
CONTENIDO = RAIZ / 'docs' / 'pedagogia' / 'cartillas'
HERRAMIENTAS = RAIZ / 'herramientas'


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    pisar = '--pisar' in sys.argv
    if len(args) != 1:
        print(__doc__)
        return 2
    cid = args[0]
    catalogo = json.loads((CARTILLAS / 'catalogo.json').read_text(encoding='utf-8'))['cartillas']
    ficha = next((c for c in catalogo if c['id'] == cid), None)
    if not ficha:
        raise SystemExit(f'{cid} no está en public/cartillas/catalogo.json (lo escribe pensum_a_json.py)')
    materia = cid.rsplit('-', 1)[0]
    base_id = f'{materia}-0'
    base = CONTENIDO / f'{base_id}.json'
    if cid == base_id or not base.exists():
        raise SystemExit(f'No hay contenido de transición de {materia} para copiar ({base.relative_to(RAIZ)})')

    destino_contenido = CONTENIDO / f'{cid}.json'
    destino = CARTILLAS / cid
    if not pisar and (destino_contenido.exists() or (destino / 'cartilla.json').exists()):
        raise SystemExit(f'{cid} ya tiene contenido o cartilla.json; no se pisa (use --pisar para empezar de cero)')

    contenido = json.loads(base.read_text(encoding='utf-8'))
    contenido.update({
        '_nota': f'BORRADOR de {ficha["titulo"]}, creado con nueva_cartilla.py a partir de {base_id}. '
                 f'Reemplazar palabras, iconos, zonas (misiones), encargos y escenas por el periodo 1 de {ficha["gradoNombre"]}, '
                 'según su malla (docs/pedagogia/pensum/) y sus materiales. Solo datos: el motor no cambia.',
        'id': cid,
        'titulo': ficha['titulo'],
        'grado': str(ficha['grado']),
    })
    destino_contenido.write_text(json.dumps(contenido, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'Contenido: {destino_contenido.relative_to(RAIZ)}')

    # El mundo propio (camino, biblioteca) usa el paisaje de cada periodo.
    fondos = CARTILLAS / base_id / 'fondos'
    if contenido.get('vista') and fondos.exists():
        (destino / 'fondos').mkdir(parents=True, exist_ok=True)
        for f in fondos.iterdir():
            if f.is_file() and not (destino / 'fondos' / f.name).exists():
                shutil.copy2(f, destino / 'fondos' / f.name)

    py = [sys.executable, '-I']
    r = subprocess.run(py + [str(HERRAMIENTAS / 'cartilla_desde_molde.py'), str(destino_contenido)], cwd=RAIZ)
    if r.returncode:
        return r.returncode
    r = subprocess.run(py + [str(HERRAMIENTAS / 'validar_cartilla.py'), cid], cwd=RAIZ)
    if r.returncode:
        return r.returncode
    print(f'\nListo. Vista previa sin publicar: npm run build y abrir /?cartilla={cid}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
