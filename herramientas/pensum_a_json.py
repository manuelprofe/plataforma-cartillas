#!/usr/bin/env python3
"""Pasa las mallas de docs/pedagogia/pensum/*.md al pensum de cada cartilla.

Escribe public/cartillas/<materia>-<grado>/pensum.json (grado 0 = transición) y el catálogo
public/cartillas/catalogo.json, que el docente usa para elegir materia y grado en el armador y en
la Biblioteca. La malla en Markdown es la fuente: se corrige allí y se vuelve a correr esto.

    python3 herramientas/pensum_a_json.py                # escribe
    python3 herramientas/pensum_a_json.py --revisar      # solo cuenta y avisa, no escribe
    python3 herramientas/pensum_a_json.py --comprobar    # falla si los JSON no salen de las mallas o si cambió una cita
    python3 herramientas/pensum_a_json.py --sellar-citas # guarda las citas del MEN tal como están en las mallas

Las citas de los DBA y de los Estándares van textuales. Quedan selladas en `citas-oficiales.json` y solo
se vuelven a sellar después de contrastarlas con el PDF del Ministerio.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FUENTES = RAIZ / 'docs' / 'pedagogia' / 'pensum'
SALIDA = RAIZ / 'public' / 'cartillas'

GRADOS = ['Transición', '1.°', '2.°', '3.°', '4.°', '5.°']
MATERIAS = {
    'matematicas': {'materia': 'Matemáticas', 'guia': 'Cuadrito', 'cuaderno': 'El cuaderno de Cuadrito'},
    'espanol': {'materia': 'Español', 'guia': 'Renglón', 'cuaderno': 'El cuaderno de Renglón'},
    'ingles': {'materia': 'Inglés', 'guia': 'Postal', 'cuaderno': 'El cuaderno de Postal'},
    'artistica': {'materia': 'Artística', 'guia': 'Goma', 'cuaderno': 'El cuaderno de Goma'},
}
PENSAMIENTOS = {'N': 'Numérico', 'E': 'Espacial', 'M': 'Métrico', 'A': 'Aleatorio', 'V': 'Variacional'}
JUEGOS_ES = {
    'ET': 'escucha-toca', 'EA': 'escucha-atrapa', 'DB': 'di-brilla', 'ME': 'memoria',
    'CT': 'contar-toca', 'OR': 'ordenar', 'AR': 'armar sílabas o palabras', 'Aula': 'actividad en el aula',
}
# Las mallas nombran los juegos como están en el código; el docente los lee como en la Sala de juegos.
ACTIVIDADES = {
    'escucha-toca': 'escuchar y tocar', 'escucha-atrapa': 'escuchar y escoger', 'di-brilla': 'decir en voz alta',
    'contar-toca': 'contar y tocar', 'memoria': 'unir parejas',
}


def limpiar(t: str) -> str:
    """Quita el Markdown de una línea: negritas, cursivas, enlaces y espacios de sobra."""
    t = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', t)
    t = t.replace('**', '').replace('‑', '-')
    t = re.sub(r'(?<![\w*])\*([^*]+)\*(?![\w*])', r'\1', t)
    return re.sub(r'\s+', ' ', t).strip()


def lista(t: str) -> list[str]:
    """Separa por punto y coma (desempeños, temas)."""
    return [limpiar(x).rstrip('.') for x in re.split(r';\s*', t) if limpiar(x)]


def actividades(t: str) -> str:
    """Actividades que sugiere la malla, sin nombres internos ni notas de lo que falta por construir."""
    t = limpiar(t)
    t = re.sub(r';?\s*\[plantillas? nuevas?: [^\]]+\]', '', t)
    t = re.sub(r'\s*Para deletrear hace falta una plantilla nueva[^.]*\.', '', t)
    t = re.sub(r'\bmemoria (\w+)-(\w+)', r'memoria de \1 y \2', t)
    for interno, claro in ACTIVIDADES.items():
        t = re.sub(rf'\b{interno}\b', claro, t)
    t = t.replace('"atrapa ', '"escoge ').strip()
    return t[:1].upper() + t[1:]


def saberes(t: str) -> str:
    """«saber hacer dice qué puede hacer» queda como «Saber hacer: dice qué puede hacer»."""
    return re.sub(r'^(saber(?: hacer| ser)?):?\s+', lambda m: f'{m.group(1).capitalize()}: ', limpiar(t).rstrip('.'))


def ids_dba(t: str) -> list[str]:
    t = limpiar(t)
    return re.findall(r'T-3[abc]|\d+', t)


def secciones(texto: str, nivel: str) -> list[tuple[str, str]]:
    """(título, cuerpo) de cada encabezado del nivel dado (`##` o `###`)."""
    patron = re.compile(rf'^{re.escape(nivel)} (.+)$', re.M)
    marcas = list(patron.finditer(texto))
    fin_de = lambda i: marcas[i + 1].start() if i + 1 < len(marcas) else len(texto)
    return [(m.group(1).strip(), texto[m.end():fin_de(i)]) for i, m in enumerate(marcas)]


def grado_de(titulo: str) -> int | None:
    t = titulo.lower()
    if 'transici' in t:
        return 0
    for g, palabra in enumerate(['', 'primer', 'segundo', 'tercer', 'cuarto', 'quinto']):
        if g and palabra in t:
            return g
    n = re.search(r'grado (\d)\.', t)
    return int(n.group(1)) if n else None


def corte(cuerpo: str) -> str:
    """El cuerpo de una sección ## sin las secciones ## siguientes."""
    return re.split(r'^---\s*$', cuerpo, flags=re.M)[0] if False else cuerpo


def campos(cuerpo: str) -> dict[str, str]:
    """Las viñetas `- **Nombre:** texto` de una unidad (una viñeta puede seguir en otra línea)."""
    out: dict[str, str] = {}
    actual = None
    for linea in cuerpo.splitlines():
        m = re.match(r'^- \*\*([^*]+?):?\*\*:?\s*(.*)$', linea)
        if m:
            actual = m.group(1).strip().rstrip(':')
            out[actual] = m.group(2)
        elif actual and linea.startswith('  ') and linea.strip():
            out[actual] += ' ' + linea.strip()
        elif not linea.strip():
            actual = None
    return out


def periodo_de_unidad(n: int, total: int, periodos: int) -> int:
    """Periodo de la unidad n (1..total) cuando el año se reparte en `periodos` partes."""
    if total == 8 and periodos == 3:
        return 1 if n <= 3 else 2 if n <= 6 else 3
    return (n - 1) * periodos // total + 1


# ---------------------------------------------------------------- Matemáticas

def matematicas(texto: str) -> dict[int, dict]:
    anexo = texto[texto.index('## Anexo A'):]
    dba: dict[int, list[dict]] = {}
    for titulo, cuerpo in secciones(anexo, '###'):
        g = grado_de(titulo)
        if g is None:
            continue
        if g == 0:
            dba[0] = [{'id': m.group(1).replace('DBA ', ''), 'texto': limpiar(m.group(2))}
                      for m in re.finditer(r'^- \*\*((?:DBA )?[\dT][\w-]*)\.\*\* (.+)$', cuerpo, re.M)]
        else:
            dba[g] = [{'id': m.group(1), 'texto': limpiar(m.group(2))}
                      for m in re.finditer(r'^(\d+)\. (.+)$', cuerpo, re.M)]
    grados: dict[int, dict] = {}
    for titulo, cuerpo in secciones(texto[:texto.index('## Anexo A')], '##'):
        g = grado_de(titulo)
        if g is None or not re.search(r'### U\d', cuerpo):
            continue
        prop = re.search(r'\*\*Propósito:\*\*\s*(.+?)(?:\n\*\*|\n\n|$)', cuerpo, re.S)
        unidades = []
        for t, c in secciones(cuerpo, '###'):
            m = re.match(r'U(\d+) · (.+)', t)
            if not m:
                continue
            n = int(m.group(1))
            meta = re.search(r'^\*(?:4 periodos|4P): P(\d) · (?:3 periodos|3P): P(\d) · (?:Pensamientos? )?([^*]+)\*', c, re.M)
            f = campos(c)
            pens = [PENSAMIENTOS[x] for x in re.findall(r'[NEMAV]', meta.group(3))] if meta else []
            unidades.append({
                'id': f'u{n}',
                'numero': n,
                'titulo': limpiar(m.group(2)),
                'periodo': {'4': int(meta.group(1)), '3': int(meta.group(2))} if meta else
                           {'4': periodo_de_unidad(n, 8, 4), '3': periodo_de_unidad(n, 8, 3)},
                'temas': lista(f.get('Temas', '')),
                'dba': ids_dba(f.get('DBA', '')),
                'pensamientos': pens,
                'desempenos': lista(f.get('Desempeños', '')),
                'actividades': actividades(f.get('Juegos', '')),
                'analogo': limpiar(f.get('Análogo', '')),
                **({'nota': limpiar(f['Nota'])} if 'Nota' in f else {}),
            })
        grados[g] = {
            'proposito': limpiar(prop.group(1)) if prop else '',
            'dba': dba.get(g, []),
            'ebc': 'Estándares Básicos de Competencias en Matemáticas (MEN, 2006), por pensamiento.' if g else '',
            'unidades': unidades,
        }
    return grados


# ---------------------------------------------------------------- Español

FACTORES = {
    'F1': 'Producción textual', 'F2': 'Comprensión e interpretación textual', 'F3': 'Literatura',
    'F4': 'Medios de comunicación y otros sistemas simbólicos', 'F5': 'Ética de la comunicación',
}


def factores_es(texto: str) -> dict[str, dict[str, str]]:
    """Texto de cada factor de los Estándares: al terminar 3.° y al terminar 5.°."""
    out: dict[str, dict[str, str]] = {}
    for m in re.finditer(r'^\| \*\*(F\d) [^|]+\*\* \| ([^|]+) \| ([^|]+) \|$', texto, re.M):
        out[m.group(1)] = {'3': limpiar(m.group(2)), '5': limpiar(m.group(3))}
    return out


def juegos_es(t: str) -> str:
    t = re.sub(r'\b(ET|EA|DB|ME|CT|OR|AR|Aula)\b', lambda m: JUEGOS_ES[m.group(1)], limpiar(t))
    return actividades(t)


def espanol(texto: str) -> dict[int, dict]:
    fact = factores_es(texto)
    grados: dict[int, dict] = {}
    for titulo, cuerpo in secciones(texto, '##'):
        g = grado_de(titulo)
        if g is None or '| U1 |' not in cuerpo:
            continue
        prop = re.search(r'\*\*Propósito del año\.\*\*\s*(.+?)\n\n', cuerpo, re.S)
        if g == 0:
            dba = [{'id': m.group(1), 'texto': limpiar(m.group(2))}
                   for m in re.finditer(r'^- \*\*DBA (\d+)\.\*\* (.+)$', cuerpo, re.M)]
        else:
            bloque = cuerpo[cuerpo.index('**DBA de'):]
            bloque = bloque[:bloque.index('\n\n', bloque.index('\n1. '))]
            dba = [{'id': m.group(1), 'texto': limpiar(m.group(2))} for m in re.finditer(r'^(\d+)\. (.+)$', bloque, re.M)]
        unidades = []
        periodo_actual = 0
        titulos_periodo: dict[int, str] = {}
        for linea in cuerpo.splitlines():
            mp = re.match(r'^\| \*\*Periodo (\d): ([^*]+)\*\*', linea)
            if mp:
                periodo_actual = int(mp.group(1))
                titulos_periodo[periodo_actual] = limpiar(mp.group(2))
                continue
            mu = re.match(r'^\| U(\d+) \| (.+) \|\s*$', linea)
            if not mu:
                continue
            n = int(mu.group(1))
            celdas = [c.strip() for c in mu.group(2).split(' | ')]
            tema = celdas[0]
            mt = re.match(r'\*\*(.+?)\*\*\s*(.*)', tema)
            nombre = limpiar(mt.group(1)).rstrip('.') if mt else limpiar(tema)
            contenidos = mt.group(2) if mt else ''
            if g == 0:
                dba_u, fac, des, jue = celdas[1], '', celdas[2], celdas[3]
            else:
                dba_u, fac, des, jue = celdas[1], celdas[2], celdas[3], celdas[4]
            facs = re.findall(r'F\d', fac)
            unidades.append({
                'id': f'u{n}',
                'numero': n,
                'titulo': nombre,
                'periodo': {'4': periodo_actual or periodo_de_unidad(n, 12, 4), '3': periodo_de_unidad(n, 12, 3)},
                'temas': lista(contenidos),
                'dba': ids_dba(dba_u),
                'factores': [{'id': f, 'nombre': FACTORES[f], 'texto': fact.get(f, {}).get('3' if g <= 3 else '5', '')} for f in facs],
                'desempenos': [limpiar(x) for x in re.split(r'(?<=\.)\s+', des) if limpiar(x)],
                'actividades': juegos_es(jue),
            })
        grados[g] = {
            'proposito': limpiar(prop.group(1)) if prop else '',
            'dba': dba,
            'ebc': '' if g == 0 else f'Estándares Básicos de Competencias del Lenguaje (MEN, 2006), metas al terminar {"3.°" if g <= 3 else "5.°"}.',
            'periodos': titulos_periodo,
            'unidades': unidades,
        }
    return grados


# ---------------------------------------------------------------- Inglés

CLASE_GRATIS = {'flashcards': 'Tarjetas', 'songs': 'Canción', 'worksheets': 'Ficha'}


def apoyo_ingles(f: dict[str, str]) -> dict:
    """Rutina de entrada, palabras que solo se reconocen y recursos gratuitos del British Council (solo el enlace)."""
    out: dict = {}
    m = re.match(r'(.+?) · (.+?) · (.+?) · Suena: (.+?) · Quiere decir: (.+)$', limpiar(f.get('Rutina de entrada', '')))
    if m:
        frase, palabras, como, suena, es = m.groups()
        out['rutina'] = {'frase': frase, 'suena': suena, 'es': es, 'palabras': [x.strip() for x in palabras.split(',')], 'como': como}
    rec = limpiar(f.get('Para reconocer', '')).rstrip('.')
    if rec:
        out['reconocer'] = [x.strip() for x in rec.split(';' if ';' in rec else ',')]
    gratis = re.findall(r'\[([^\]]+)\]\((https://learnenglishkids\.britishcouncil\.org/[a-z-]+/([a-z]+)/[a-z0-9-]+)\)', f.get('Gratis para el docente', ''))
    if gratis:
        out['gratis'] = [{'nombre': n, 'ruta': r, 'clase': CLASE_GRATIS[c]} for n, r, c in gratis]
    return out


def ingles(texto: str) -> dict[int, dict]:
    # Regla para pasar a 3 periodos (sección 12): P1 y P2 enteros, P3 recoge los periodos 3 y 4.
    grados: dict[int, dict] = {}
    for titulo, cuerpo in secciones(texto, '##'):
        g = grado_de(titulo)
        if g is None or 'periodo 1.' not in cuerpo:
            continue
        mb = re.search(r'\*\*DBA de [^*]+\*\*[^\n]*\n\n((?:\d+\. .+\n?)+)', cuerpo)
        dba = [{'id': m.group(1), 'texto': limpiar(m.group(2))} for m in re.finditer(r'^(\d+)\. (.+)$', mb.group(1), re.M)] if mb else []
        nivel = re.search(r'\*\*Nivel:\*\*\s*([^*]+?)\s*\*\*', cuerpo)
        unidades = []
        for t, c in secciones(cuerpo, '###'):
            m = re.match(r'.+periodo (\d)\. (.+?) \(([^)]+)\)$', t)
            if not m:
                continue
            n = int(m.group(1))
            f = campos(c)
            voc = limpiar(f.get('Vocabulario', f.get('Vocabulario y expresiones', '')))
            unidades.append({
                'id': f'p{n}',
                'numero': n,
                'titulo': limpiar(m.group(2)),
                'eje': limpiar(m.group(3)),
                'periodo': {'4': n, '3': min(n, 3)},
                'meta': limpiar(f.get('Meta (MEN)', f.get('Meta', ''))),
                'funciones': lista(f.get('Funciones', '')),
                'temas': [x.strip() for x in voc.split(' · ') if x.strip()],
                'gramatica': limpiar(f.get('Gramática en uso', f.get('Expresiones y gramática en uso', ''))),
                'dba': ids_dba(f.get('DBA', '')),
                'desempenos': [saberes(x) for x in re.split(r';\s*(?=saber)', limpiar(f.get('Desempeños', ''))) if x],
                'actividades': actividades(f.get('Juegos', '')),
                'analogo': limpiar(f.get('En el aula', f.get('Proyecto (MEN)', f.get('Proyecto', '')))),
                'fuente': limpiar(f.get('Fuente', '')),
                **apoyo_ingles(f),
            })
        grados[g] = {
            'proposito': f'Nivel {limpiar(nivel.group(1)).rstrip(".")}.' if nivel else '',
            'dba': dba,
            'ebc': '' if g == 0 else 'Estándares Básicos de Competencias en Lenguas Extranjeras: Inglés (MEN, 2006).',
            'unidades': unidades,
        }
    return grados


# ---------------------------------------------------------------- Artística

def referentes_artistica(cuerpo: str, grado: int) -> list[dict]:
    """Referentes del MEN por grado (Documento 21 y Bases en transición; Documento 16 en 1.° a 5.°)."""
    m = re.search(r'\*\*Referentes:\*\*\s*(.+?)(?:\n\n|\n###|$)', cuerpo, re.S)
    linea = limpiar(m.group(1)) if m else ''
    if grado == 0:
        refs = []
        m21 = re.search(r'Documento 21 \(MEN, 2014\),\s*(pp\.\s*[\d–-]+)', linea)
        refs.append({
            'id': 'Doc. 21',
            'texto': f'El arte en la educación inicial (MEN, 2014), {m21.group(1)}.' if m21 else 'El arte en la educación inicial (MEN, 2014).',
        })
        if 'Bases Curriculares' in linea:
            refs.append({
                'id': 'Bases 2017',
                'texto': 'Bases Curriculares para la educación inicial y preescolar (MEN, 2017).',
            })
        return refs
    return [{
        'id': 'Doc. 16',
        'texto': linea or 'Documento 16, Orientaciones pedagógicas para la educación artística en básica y media (MEN, 2010).',
    }]


def artistica(texto: str) -> dict[int, dict]:
    grados: dict[int, dict] = {}
    for titulo, cuerpo in secciones(texto, '##'):
        g = grado_de(titulo)
        if g is None or not re.search(r'### U\d', cuerpo):
            continue
        cabecera = cuerpo[:cuerpo.index('### U')]
        prop = re.search(r'\*\*Propósito:\*\*\s*(.+?)(?:\n\*\*|\n\n|$)', cabecera, re.S)
        refs = referentes_artistica(cabecera, g)
        ref_ids = [r['id'] for r in refs]
        unidades = []
        for t, c in secciones(cuerpo, '###'):
            m = re.match(r'U(\d+) · (.+)', t)
            if not m:
                continue
            n = int(m.group(1))
            meta = re.search(r'^\*4P: P(\d) · 3P: P(\d) · Lenguajes?: ([^*]+)\*', c, re.M)
            f = campos(c)
            lenguajes = [limpiar(x) for x in re.split(r'[,/]\s*', meta.group(3)) if limpiar(x)] if meta else []
            unidades.append({
                'id': f'u{n}',
                'numero': n,
                'titulo': limpiar(m.group(2)),
                'periodo': {'4': int(meta.group(1)), '3': int(meta.group(2))} if meta else
                           {'4': periodo_de_unidad(n, 8, 4), '3': periodo_de_unidad(n, 8, 3)},
                'temas': lista(f.get('Temas', '')),
                'dba': ref_ids,
                'desempenos': lista(f.get('Desempeños', '')),
                'analogo': limpiar(f.get('Alternativa análoga', '')),
                **({'proposito': limpiar(f['Propósito'])} if 'Propósito' in f else {}),
                **({'lenguajes': lenguajes} if lenguajes else {}),
                **({'competencias': limpiar(f['Competencias'])} if 'Competencias' in f else {}),
                **({'refuerzaMatematicas': limpiar(f['Refuerza matemáticas'])} if 'Refuerza matemáticas' in f else {}),
            })
        grados[g] = {
            'proposito': limpiar(prop.group(1)) if prop else '',
            'dba': refs,
            'ebc': 'Orientaciones pedagógicas para la educación artística en básica y media (Documento 16, MEN, 2010): sensibilidad, apreciación estética y comunicación.' if g else '',
            'unidades': unidades,
        }
    return grados


# ---------------------------------------------------------------- Estándares de matemáticas e inglés

def leer_estandares(texto: str) -> tuple[dict[str, dict[str, list[dict]]], dict[str, dict[str, dict]]]:
    """De `estandares.md`: los estándares de cada unidad y los catálogos por materia y ciclo (3 = hasta 3.°, 5 = 4.° y 5.°)."""
    catalogos: dict[str, dict[str, dict]] = {}
    for titulo, cuerpo in secciones(texto, '##'):
        materia = next((k for k, v in MATERIAS.items() if titulo.startswith(f'{v["materia"]},')), None)
        if materia:
            ciclo = '5' if re.search(r'5\.°', titulo) else '3'
            catalogos[f'{materia}-{ciclo}'] = {
                m.group(1): {'id': m.group(1), 'nombre': m.group(2).strip(), 'texto': m.group(3).strip()}
                for m in re.finditer(r'^\| ([A-Z]+\d+) \| ([^|]+) \| ([^|]+) \|$', cuerpo, re.M)}
    unidades: dict[str, dict[str, list[dict]]] = {}
    for m in re.finditer(r'^\| ((matematicas|ingles)-([1-5])) \| ([pu]\d) \| ([A-Z\d, ]+) \|$', texto, re.M):
        cat = catalogos[f'{m.group(2)}-{"3" if int(m.group(3)) <= 3 else "5"}']
        unidades.setdefault(m.group(1), {})[m.group(4)] = [cat[c.strip()] for c in m.group(5).split(',')]
    return unidades, catalogos


# ---------------------------------------------------------------- Formación integral

def formacion_integral(texto: str) -> dict[str, dict[int, dict]]:
    """Por cartilla y unidad, la competencia ciudadana o socioemocional que se trabaja con el tema."""
    partes = dict(secciones(texto, '##'))
    comp = {m.group(1): {'competencia': limpiar(m.group(2)), 'grupo': limpiar(m.group(3)), 'eje': limpiar(m.group(4))}
            for m in re.finditer(r'^\| ([A-Z]{2}) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$', partes['Competencias'], re.M)}
    return {cid: {int(m.group(1)): {**comp[m.group(2)], 'seNota': limpiar(m.group(3))}
                  for m in re.finditer(r'^\| (\d+) \| ([A-Z]{2}) \| ([^|]+) \|$', cuerpo, re.M)}
            for cid, cuerpo in partes.items() if re.fullmatch(r'[a-z]+-[0-5]', cid)}


# ---------------------------------------------------------------- Citas oficiales

SELLO = FUENTES / 'citas-oficiales.json'


def citas_de(pensums: dict[str, dict]) -> dict[str, dict[str, str]]:
    """Los textos copiados del MEN: DBA de cada grado y factores de los Estándares. Artística no cita, resume."""
    out: dict[str, dict[str, str]] = {}
    for cid, p in pensums.items():
        if cid.startswith('artistica'):
            continue
        out[cid] = {f'DBA {d["id"]}': d['texto'] for d in p['dba']}
        for u in p['unidades']:
            for f in u.get('factores', []):
                out[cid][f'Estándar {f["id"]}'] = f['texto']
    return out


def comprobar(pensums: dict[str, dict], salidas: dict[Path, str]) -> int:
    fallas = [f'{ruta.relative_to(RAIZ)}: no sale de las mallas; corrija el .md y vuelva a generar'
              for ruta, texto in salidas.items() if not ruta.exists() or ruta.read_text(encoding='utf-8') != texto]
    sello = json.loads(SELLO.read_text(encoding='utf-8'))['citas']
    actuales = citas_de(pensums)
    for cid in sorted(sello.keys() | actuales.keys()):
        antes, ahora = sello.get(cid, {}), actuales.get(cid, {})
        fallas += [f'{cid} {k}: la cita del MEN cambió; contraste con el PDF y selle de nuevo'
                   for k in sorted(antes.keys() | ahora.keys()) if antes.get(k) != ahora.get(k)]
    for f in fallas:
        print('FALLA', f)
    print(f'{sum(map(len, actuales.values()))} citas oficiales y {len(salidas)} archivos: {"bien" if not fallas else f"{len(fallas)} fallas"}')
    return 1 if fallas else 0


# ---------------------------------------------------------------- Salida

def version_de(texto: str) -> str:
    m = re.search(r'Versión (\d+)[^\n]*?[·,]\s*(\d+ de \w+ de \d{4})', texto)
    return f'Versión {m.group(1)} · {m.group(2)}' if m else 'Versión 1'


def main() -> int:
    revisar = '--revisar' in sys.argv
    pensums: dict[str, dict] = {}
    salidas: dict[Path, str] = {}
    integral = formacion_integral((FUENTES / 'formacion-integral.md').read_text(encoding='utf-8'))
    estandares, _ = leer_estandares((FUENTES / 'estandares.md').read_text(encoding='utf-8'))
    lectores = {'matematicas': matematicas, 'espanol': espanol, 'ingles': ingles, 'artistica': artistica}
    catalogo = []
    avisos = []
    for clave, leer in lectores.items():
        texto = (FUENTES / f'{clave}.md').read_text(encoding='utf-8')
        grados = leer(texto)
        info = MATERIAS[clave]
        for g in range(6):
            datos = grados.get(g)
            cid = f'{clave}-{g}'
            if not datos or not datos['unidades']:
                avisos.append(f'{cid}: sin unidades')
                continue
            conocidos = {d['id'] for d in datos['dba']}
            for u in datos['unidades']:
                faltan = [d for d in u['dba'] if d not in conocidos]
                if faltan:
                    avisos.append(f'{cid} {u["id"]}: DBA sin texto {faltan}')
                if not u['desempenos']:
                    avisos.append(f'{cid} {u["id"]}: sin desempeños')
                if clave in ('matematicas', 'ingles') and g:
                    u['factores'] = estandares.get(cid, {}).get(u['id'], [])
                if g and clave != 'artistica' and not u.get('factores'):
                    avisos.append(f'{cid} {u["id"]}: sin estándar')
                if u['numero'] in integral.get(cid, {}):
                    u['integral'] = integral[cid][u['numero']]
                else:
                    avisos.append(f'{cid} {u["id"]}: sin formación integral')
            pensum = {
                'cartilla': cid,
                'materia': info['materia'],
                'grado': g,
                'gradoNombre': GRADOS[g],
                'guia': info['guia'],
                'titulo': f'{info["cuaderno"]} · {GRADOS[g]}',
                'fuente': f'Contenidos programáticos de {info["materia"]} · {version_de(texto)}',
                **datos,
            }
            catalogo.append({
                'id': cid, 'materia': info['materia'], 'grado': g, 'gradoNombre': GRADOS[g],
                'guia': info['guia'], 'titulo': pensum['titulo'], 'unidades': len(datos['unidades']),
            })
            pensums[cid] = json.loads(json.dumps(pensum))
            salidas[SALIDA / cid / 'pensum.json'] = json.dumps(pensum, ensure_ascii=False, indent=1) + '\n'
    salidas[SALIDA / 'catalogo.json'] = json.dumps({'cartillas': catalogo}, ensure_ascii=False, indent=1) + '\n'
    if '--comprobar' in sys.argv:
        return comprobar(pensums, salidas)
    if '--sellar-citas' in sys.argv:
        SELLO.write_text(json.dumps({
            'que': 'Citas textuales del MEN: DBA y Estándares. Se sellan solo después de contrastarlas con los documentos oficiales.',
            'citas': citas_de(pensums),
        }, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
        print(f'{sum(map(len, citas_de(pensums).values()))} citas selladas')
        return 0
    if not revisar:
        for destino, contenido in salidas.items():
            destino.parent.mkdir(parents=True, exist_ok=True)
            destino.write_text(contenido, encoding='utf-8')
    for c in catalogo:
        print(f'{c["id"]:14} {c["unidades"]:2} unidades')
    for a in avisos:
        print('AVISO', a)
    return 1 if avisos else 0


if __name__ == '__main__':
    sys.exit(main())
