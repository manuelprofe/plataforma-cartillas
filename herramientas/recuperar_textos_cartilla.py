#!/usr/bin/env python3
"""Recupera en las fuentes de una cartilla los textos redactados en una versión git de cartilla.json.

Empareja por id de misión y por campo de texto entre `git show <ref>:public/cartillas/<id>/cartilla.json`
y las fuentes `docs/pedagogia/cartillas/<id>.json` junto con sus archivos `.pN.json`. Cuando un texto
difiere respecto a esa versión, copia el texto bueno a la fuente y conserva el resto intacto.

    python3 -I herramientas/recuperar_textos_cartilla.py matematicas-0
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FUENTES = RAIZ / 'docs' / 'pedagogia' / 'cartillas'
CARTILLAS = RAIZ / 'public' / 'cartillas'

CLAVES_TEXTO = frozenset({'dice', 'pide', 'bien', 'texto', 'pista', 'felicitacion', 'pregunta', 'es'})
CAMPOS_JUEGO = ('contar', 'ordenar', 'operacion', 'silabas', 'plataformas', 'cuento', 'saltar')


def leer_git_json(ref: str, ruta_relativa: str) -> dict:
    salida = subprocess.check_output(
        ['git', '-C', str(RAIZ), 'show', f'{ref}:{ruta_relativa}'],
        stderr=subprocess.PIPE,
    )
    return json.loads(salida.decode('utf-8'))


def detectar_sangria(ruta: Path) -> int:
    lineas = ruta.read_text(encoding='utf-8').splitlines()
    for linea in lineas[1:]:
        if linea.strip():
            espacios = len(linea) - len(linea.lstrip(' '))
            return 2 if espacios >= 2 else 1
    return 1


def texto_es(valor) -> str | None:
    if isinstance(valor, str):
        return valor
    if isinstance(valor, dict) and isinstance(valor.get('es'), str):
        return valor['es']
    return None


def sincronizar_textos(src, head) -> int:
    """Copia recursivamente los campos de texto que difieran entre `head` y `src`."""
    cambios = 0
    if isinstance(src, dict) and isinstance(head, dict):
        for clave in list(src.keys()):
            if clave not in head:
                continue
            v_src = src[clave]
            v_head = head[clave]
            if isinstance(v_src, str) and isinstance(v_head, str):
                if clave in CLAVES_TEXTO and v_src != v_head:
                    src[clave] = v_head
                    cambios += 1
            else:
                cambios += sincronizar_textos(v_src, v_head)
    elif isinstance(src, list) and isinstance(head, list) and len(src) == len(head):
        for item_src, item_head in zip(src, head):
            cambios += sincronizar_textos(item_src, item_head)
    return cambios


def sincronizar_mision(m_src: dict, m_head: dict, zona: dict | None = None) -> int:
    """Empareja y actualiza los textos de una misión y, si aplica, la ficha de familia de su zona."""
    cambios = 0
    if isinstance(m_src.get('titulo'), str) and isinstance(m_head.get('titulo'), str):
        if m_src['titulo'] != m_head['titulo']:
            m_src['titulo'] = m_head['titulo']
            cambios += 1

    antes_head_lista = m_head.get('antes')
    if isinstance(antes_head_lista, list) and antes_head_lista:
        antes_head = texto_es(antes_head_lista[0])
        if antes_head is not None and 'antes' in m_src:
            if isinstance(m_src['antes'], str):
                if m_src['antes'] != antes_head:
                    m_src['antes'] = antes_head
                    cambios += 1
            elif isinstance(m_src['antes'], list) and m_src['antes'] and isinstance(m_src['antes'][0], str):
                if m_src['antes'][0] != antes_head:
                    m_src['antes'][0] = antes_head
                    cambios += 1

    contenedor_familia = zona if zona is not None and isinstance(zona.get('familia'), dict) else m_src
    if isinstance(contenedor_familia.get('familia'), dict) and isinstance(m_head.get('familia'), dict):
        for campo in ('tema', 'idea'):
            v_src = contenedor_familia['familia'].get(campo)
            v_head = m_head['familia'].get(campo)
            if isinstance(v_src, str) and isinstance(v_head, str) and v_src != v_head:
                contenedor_familia['familia'][campo] = v_head
                cambios += 1

    for campo in CAMPOS_JUEGO:
        if campo in m_src and campo in m_head:
            cambios += sincronizar_textos(m_src[campo], m_head[campo])

    return cambios


def sincronizar_escenas(escenas_src: dict, escenas_head: dict) -> int:
    cambios = 0
    for clave, valor_src in escenas_src.items():
        escena_head = escenas_head.get(clave)
        if not isinstance(escena_head, dict):
            continue
        lineas_head = escena_head.get('lineas')
        if not isinstance(lineas_head, list):
            continue
        lineas_src = valor_src.get('lineas') if isinstance(valor_src, dict) else valor_src
        if not isinstance(lineas_src, list):
            continue
        for linea_src, linea_head in zip(lineas_src, lineas_head):
            if not isinstance(linea_src, list) or len(linea_src) < 2 or not isinstance(linea_head, dict):
                continue
            es_head = linea_head.get('es')
            if isinstance(linea_src[1], str) and isinstance(es_head, str) and linea_src[1] != es_head:
                linea_src[1] = es_head
                cambios += 1
            opciones_src = next((r for r in linea_src[2:] if isinstance(r, list)), None)
            opciones_head = linea_head.get('opciones')
            if isinstance(opciones_src, list) and isinstance(opciones_head, list):
                for op_src, op_head in zip(opciones_src, opciones_head):
                    if (
                        isinstance(op_src, list)
                        and op_src
                        and isinstance(op_src[0], str)
                        and isinstance(op_head, dict)
                        and isinstance(op_head.get('es'), str)
                        and op_src[0] != op_head['es']
                    ):
                        op_src[0] = op_head['es']
                        cambios += 1
    return cambios


def sincronizar_pozo(pozo_src: dict, misiones_head: dict[str, dict]) -> int:
    cambios = 0
    m_head = misiones_head.get(pozo_src.get('id', ''))
    if not m_head:
        return 0
    if isinstance(pozo_src.get('titulo'), str) and isinstance(m_head.get('titulo'), str):
        if pozo_src['titulo'] != m_head['titulo']:
            pozo_src['titulo'] = m_head['titulo']
            cambios += 1
    antes_head_lista = m_head.get('antes')
    if isinstance(antes_head_lista, list) and antes_head_lista:
        antes_head = texto_es(antes_head_lista[0])
        if isinstance(pozo_src.get('antes'), str) and antes_head is not None and pozo_src['antes'] != antes_head:
            pozo_src['antes'] = antes_head
            cambios += 1
    return cambios


def sincronizar_ayudas(fuente: dict, cartilla_head: dict, molde: dict | None) -> int:
    cambios = 0
    ayudas_head = cartilla_head.get('ayudas')
    if not isinstance(ayudas_head, dict):
        return 0
    ayudas_src = fuente.setdefault('ayudas', {})
    ayudas_molde = molde.get('ayudas', {}) if isinstance(molde, dict) else {}
    for clave, valor_head in ayudas_head.items():
        es_head = texto_es(valor_head)
        if es_head is None:
            continue
        if clave in ayudas_src:
            if isinstance(ayudas_src[clave], str) and ayudas_src[clave] != es_head:
                ayudas_src[clave] = es_head
                cambios += 1
        elif clave in ayudas_molde:
            es_molde = texto_es(ayudas_molde[clave])
            if es_molde != es_head:
                ayudas_src[clave] = es_head
                cambios += 1
    return cambios


def recuperar(cid: str, ref: str) -> int:
    cartilla_head = leer_git_json(ref, f'public/cartillas/{cid}/cartilla.json')
    territorios_head = cartilla_head.get('territorios', [])
    misiones_head = {
        m['id']: m
        for t in territorios_head
        for m in t.get('misiones', [])
        if isinstance(m, dict) and 'id' in m
    }

    ruta_base = FUENTES / f'{cid}.json'
    if not ruta_base.exists():
        raise SystemExit(f'No existe la fuente principal: {ruta_base}')

    fuente_base = json.loads(ruta_base.read_text(encoding='utf-8'))
    molde = None
    if fuente_base.get('molde'):
        ruta_molde = CARTILLAS / fuente_base['molde'] / 'cartilla.json'
        if ruta_molde.exists():
            molde = json.loads(ruta_molde.read_text(encoding='utf-8'))

    total = 0
    cambios_base = 0
    cambios_base += sincronizar_ayudas(fuente_base, cartilla_head, molde)
    if territorios_head:
        cambios_base += sincronizar_escenas(fuente_base.get('escenas', {}), territorios_head[0].get('escenas', {}))
    if isinstance(fuente_base.get('pozo'), dict):
        cambios_base += sincronizar_pozo(fuente_base['pozo'], misiones_head)

    for zona in fuente_base.get('zonas', {}).values():
        for i, m_src in enumerate(zona.get('misiones', [])):
            mid = zona['id'] if i == 0 else f'{zona["id"]}-{i + 1}'
            if mid in misiones_head:
                cambios_base += sincronizar_mision(m_src, misiones_head[mid], zona=zona)

    for m_extra in fuente_base.get('extras', []):
        mid = m_extra.get('id')
        if mid in misiones_head:
            cambios_base += sincronizar_mision(m_extra, misiones_head[mid])

    if cambios_base:
        sangria = detectar_sangria(ruta_base)
        ruta_base.write_text(json.dumps(fuente_base, ensure_ascii=False, indent=sangria) + '\n', encoding='utf-8')
    print(f'{ruta_base.relative_to(RAIZ)}: {cambios_base} textos recuperados')
    total += cambios_base

    territorios_por_id = {t.get('id'): t for t in territorios_head if isinstance(t, dict)}
    for archivo in sorted(FUENTES.glob(f'{cid}.p[2-4].json')):
        periodo = int(archivo.stem.rsplit('.p', 1)[1])
        fuente_p = json.loads(archivo.read_text(encoding='utf-8'))
        t_head = territorios_por_id.get(f'periodo-{periodo}') or territorios_por_id.get(f'pagina-{periodo}')
        if t_head is None and periodo - 1 < len(territorios_head):
            t_head = territorios_head[periodo - 1]

        cambios_p = 0
        if isinstance(t_head, dict):
            if isinstance(fuente_p.get('bienvenida'), str) and isinstance(t_head.get('bienvenida'), str):
                if fuente_p['bienvenida'] != t_head['bienvenida']:
                    fuente_p['bienvenida'] = t_head['bienvenida']
                    cambios_p += 1
            if isinstance(fuente_p.get('escenas'), dict):
                cambios_p += sincronizar_escenas(fuente_p['escenas'], t_head.get('escenas', {}))

        if isinstance(fuente_p.get('pozo'), dict):
            cambios_p += sincronizar_pozo(fuente_p['pozo'], misiones_head)

        for zona in fuente_p.get('zonas', {}).values():
            for i, m_src in enumerate(zona.get('misiones', [])):
                mid = zona['id'] if i == 0 else f'{zona["id"]}-{i + 1}'
                if mid in misiones_head:
                    cambios_p += sincronizar_mision(m_src, misiones_head[mid], zona=zona)

        if cambios_p:
            sangria = detectar_sangria(archivo)
            archivo.write_text(json.dumps(fuente_p, ensure_ascii=False, indent=sangria) + '\n', encoding='utf-8')
        print(f'{archivo.relative_to(RAIZ)}: {cambios_p} textos recuperados')
        total += cambios_p

    print(f'Total ({cid}): {total} textos recuperados')
    return total


def main() -> int:
    parser = argparse.ArgumentParser(description='Recupera en las fuentes los textos de cartilla.json desde una versión git.')
    parser.add_argument('cartilla', nargs='?', default='matematicas-0', help='Id de la cartilla (por defecto: matematicas-0)')
    parser.add_argument('--ref', default='HEAD', help='Referencia git origen (por defecto: HEAD)')
    args = parser.parse_args()
    recuperar(args.cartilla, args.ref)
    return 0


if __name__ == '__main__':
    sys.exit(main())
