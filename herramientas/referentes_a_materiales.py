#!/usr/bin/env python3
"""Pone en cada planeador y en cada guía los referentes del MEN que dice el pensum.

Los planeadores guardaban su propia copia de los DBA, los estándares y los desempeños, y con el tiempo unas copias se
apartaban de otras. Ahora salen siempre del pensum: se corrige la malla en docs/pedagogia/pensum/, se corre
`pensum_a_json.py` y después esto. No toca ninguna otra parte de los materiales.

    python -X utf8 herramientas/referentes_a_materiales.py              # escribe
    python -X utf8 herramientas/referentes_a_materiales.py --comprobar  # falla si alguno no coincide con el pensum
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from pensum_a_json import FUENTES, SALIDA, formacion_integral, leer_estandares, secciones  # noqa: E402

SIN_ESTANDARES = ('Transición no tiene Estándares Básicos de Competencias: se guía por los DBA de transición y las '
                  'Bases curriculares de la educación inicial (MEN, 2017).')
TITULO = 'Referentes del MEN'
TITULO_RUTINA = 'Rutina para empezar'


def oracion(t: str) -> str:
    t = t.strip().rstrip('.')
    return f'{t[:1].upper()}{t[1:]}.'


def referentes_de(p: dict, u: dict) -> dict:
    """Los referentes de una unidad. Dice lo mismo que `referentesDe` en src/pensum/datos.ts: si cambia uno, cambia el otro."""
    textos = {d['id']: d['texto'] for d in p['dba']}
    arte = p['materia'] == 'Artística'
    if arte:
        lenguajes = ', '.join(x if i == 0 else x[:1].lower() + x[1:] for i, x in enumerate(u.get('lenguajes', [])))
        ebc = [oracion(f'{k}: {v}') for k, v in (('Lenguajes', lenguajes), ('Competencias', u.get('competencias', ''))) if v]
        fuente = 'Orientaciones del MEN para la educación artística.'
    elif p['grado'] == 0:
        ebc = [SIN_ESTANDARES]
        fuente = 'DBA de transición (MEN, 2016).'
    else:
        ebc = [f'{f["nombre"]}: {f["texto"]}' for f in u['factores']]
        fuente = 'DBA (MEN, 2016) y Estándares Básicos de Competencias (MEN, 2006).'
    r = {
        'area': p['materia'],
        'grado': p['gradoNombre'],
        'dba': [textos[i] if arte else f'DBA {i}. {textos[i]}' for i in u['dba']],
        'ebc': ebc,
        'desempenos': [oracion(d) for d in u['desempenos']],
        'integral': f'{u["integral"]["competencia"]}. Se nota cuando {u["integral"]["seNota"]}.',
        'fuente': f'{p["fuente"]}. {fuente}',
    }
    if u.get('rutina'):
        r['rutina'] = u['rutina']['frase']
    return r


def items_guia(r: dict) -> list[str]:
    """La lista «Referentes del MEN» de la guía: los mismos referentes del planeador, uno por renglón."""
    arte = r['area'] == 'Artística'
    return [
        *([f'**Orientaciones:** {t}' for t in r['dba']] if arte else r['dba']),
        *(r['ebc'] if arte else [] if r['ebc'] == [SIN_ESTANDARES] else [f'**Estándar.** {t}' for t in r['ebc']]),
        *[f'**Desempeño.** {t}' for t in r['desempenos']],
        f'**Formación integral.** {r["integral"]}',
    ]


def temas_de_entrada(pensums: dict[str, dict]) -> dict[tuple[str, str], dict]:
    """Temas de inglés 3.° que no son de un periodo: retoman el DBA de transición o de 1.° (ver estandares.md)."""
    texto = (FUENTES / 'estandares.md').read_text(encoding='utf-8')
    _, catalogos = leer_estandares(texto)
    competencias = {m.group(1): m.group(2).strip() for m in re.finditer(
        r'^\| ([A-Z]{2}) \| ([^|]+) \| [^|]+ \| [^|]+ \|$', dict(secciones((FUENTES / 'formacion-integral.md').read_text(encoding='utf-8'), '##'))['Competencias'], re.M)}
    out = {}
    for m in re.finditer(r'^\| (\w+) \| (ingles-\d) (\d) \| ([^|]+) \| ([^|]+) \| ([A-Z]{2}), ([^|]+) \|$', texto, re.M):
        tema, cartilla, dba, est, des, comp, nota = (x.strip() for x in m.groups())
        p = pensums[cartilla]
        u = {'dba': [dba], 'factores': [catalogos['ingles-3'][c.strip()] for c in est.split(',')], 'desempenos': des.split(';'),
             'integral': {'competencia': competencias[comp], 'seNota': nota}}
        r = referentes_de({**p, 'grado': 3, 'gradoNombre': '3.°', 'fuente': pensums['ingles-3']['fuente']}, u)
        texto_dba = r['dba'][0].split('. ', 1)[1]
        r['dba'] = [f'DBA {dba} de {p["gradoNombre"].lower()} (se retoma en 3.°). {texto_dba}']
        out[('ingles-3', tema)] = r
    return out


def al_dia(doc: dict, r: dict, rutina: dict | None = None) -> None:
    """Cambia en el documento del tema los referentes de sus planeadores y de su guía (en inglés, también la rutina)."""
    for m in doc['materiales']:
        if m['tipo'] == 'planeador':
            if 'referentes' in m:
                m['referentes'] = r
            else:
                # Queda antes de los bloques, como en los demás planeadores.
                bloques = m.pop('bloques')
                m['referentes'] = r
                m['bloques'] = bloques
        elif m['tipo'] == 'guia':
            b = m['bloques']
            i = next((i for i, x in enumerate(b) if x['tipo'] == 'titulo' and x['texto'] == TITULO), None)
            lista = {'tipo': 'lista', 'items': items_guia(r)}
            if i is not None:
                b[i + 1] = lista
            else:
                j = next(i for i, x in enumerate(b) if x['tipo'] == 'parrafo' and x['texto'].startswith('**Estándar del MEN'))
                b[j:j + 1] = [{'tipo': 'titulo', 'texto': TITULO, 'nivel': 2}, lista]
            k = next((i for i, x in enumerate(b) if x['tipo'] == 'titulo' and x['texto'] == TITULO_RUTINA), None)
            if k is not None:
                del b[k:k + 2]
            if rutina:
                i = next(i for i, x in enumerate(b) if x['tipo'] == 'titulo' and x['texto'] == TITULO)
                b[i:i] = [{'tipo': 'titulo', 'texto': TITULO_RUTINA, 'nivel': 2},
                          {'tipo': 'lista', 'items': [f'**{rutina["frase"]}** Suena «{rutina["suena"]}» y quiere decir «{rutina["es"]}»', rutina['como'], f'**Palabras:** {", ".join(rutina["palabras"])}.']}]


def main() -> int:
    comprobar = '--comprobar' in sys.argv
    pensums = {f.parent.name: json.loads(f.read_text(encoding='utf-8')) for f in sorted(SALIDA.glob('*/pensum.json'))}
    entrada = temas_de_entrada(pensums)
    fallas, temas, cambiados = [], 0, 0
    for indice in sorted(SALIDA.glob('*/materiales/indice.json')):
        cid = indice.parent.parent.name
        unidades = {u['id']: u for u in pensums[cid]['unidades']}
        for t in json.loads(indice.read_text(encoding='utf-8'))['temas']:
            ruta = SALIDA / cid / t['archivo']
            antes = ruta.read_text(encoding='utf-8')
            doc = json.loads(antes)
            r = entrada.get((cid, t['id'])) or (referentes_de(pensums[cid], unidades[t['unidad']]) if t.get('unidad') in unidades else None)
            if not r:
                fallas.append(f'{cid}/{t["id"]}: no dice de qué unidad es')
                continue
            temas += 1
            al_dia(doc, r, None if (cid, t['id']) in entrada else unidades[t['unidad']].get('rutina'))
            despues = json.dumps(doc, ensure_ascii=False, **sangria(antes)) + ('\n' if antes.endswith('\n') else '')
            if json.loads(antes) == doc:
                continue
            cambiados += 1
            if comprobar:
                fallas.append(f'{cid}/{t["id"]}: sus referentes no son los del pensum; corra herramientas/referentes_a_materiales.py')
            else:
                ruta.write_text(despues, encoding='utf-8', newline='')
    for f in fallas:
        print('FALLA', f)
    print(f'{temas} temas con los referentes del pensum' + ('' if comprobar else f', {cambiados} puestos al día'))
    return 1 if fallas else 0


def sangria(texto: str) -> dict:
    """Conserva cómo venía escrito cada archivo (en una línea o con sangría)."""
    m = re.match(r'\{\r?\n( +)', texto)
    if m:
        return {'indent': len(m.group(1))}
    return {'separators': (',', ':')} if re.match(r'\{"\w+":\S', texto) else {}


if __name__ == '__main__':
    sys.exit(main())
