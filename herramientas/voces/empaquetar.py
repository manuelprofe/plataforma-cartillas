"""Empaqueta las grabaciones en español en paquetes binarios de hasta 90 KB para servirlas con pocos archivos.

    ../voces-libres/.venv/Scripts/python -X utf8 herramientas/voces/empaquetar.py [carpeta-de-tomas]
Lee los cortes de `../voces-libres/tomas/es-*/<carpeta>-informe.json`, los agrupa por cartilla y tema según
`herramientas/cache-voz/pedido.json` y escribe `public/voz-es/p/<huella>.bin` y `public/voz-es/indice.json`.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).parent.parent.parent
TOMAS = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ.parent / 'voces-libres' / 'tomas'
PEDIDO = RAIZ / 'herramientas' / 'cache-voz' / 'pedido.json'
SALIDA = RAIZ / 'public' / 'voz-es'
# Aparte del índice: llevan la huella en el nombre y el aparato los guarda para siempre (public/_headers).
PAQUETES = SALIDA / 'p'
# Tope por paquete para que una frase baje rápido incluso con señal floja.
TOPE_PAQUETE = 90_000


def llano(t):
    """Solo las palabras: un cambio de coma no obliga a grabar otra vez."""
    return re.sub(r'[\W_]+', ' ', t.lower()).strip()


def leer_grabaciones(pedido):
    """Recoge las grabaciones de `es-*` en orden; si una clave se repite, vale la última. La clave sale del texto escrito
    («de 2 en 2»), no de lo que se dice («De dos en dos»), así que cada corte se compara con su pedido."""
    debe = {x['clave']: x['dicho'] for x in pedido}
    grabaciones = {}
    for carpeta in sorted(p for p in TOMAS.glob('es-*') if p.is_dir()):
        informe = carpeta / f'{carpeta.name}-informe.json'
        if not informe.is_file():
            continue
        with open(informe, encoding='utf8') as f:
            entradas = json.load(f)
        for x in entradas:
            if llano(debe.get(x['clave'], '')) != llano(x['dicho']):
                sys.exit(f"«{x['dicho']}» no es lo que pide su clave: {informe}")
            corte = carpeta / f"{x['clave']}.mp3"
            if not corte.is_file():
                sys.exit(f'Falta el corte {corte}')
            grabaciones[x['clave']] = corte
    return grabaciones


def agrupar_por_cartilla(grabaciones, pedido):
    """Ordena las claves por cartilla y tema según el pedido, para bajar juntas las del mismo tema sin mezclar cartillas."""
    grupos = {}
    vistas = set()
    for x in pedido:
        k = x['clave']
        if k not in grabaciones or k in vistas:
            continue
        vistas.add(k)
        tema = x['paquetes'][0]
        grupos.setdefault(tema.split('/', 1)[0], {}).setdefault(tema, []).append(k)
    return grupos


def main():
    pedido = [x for x in json.loads(PEDIDO.read_text(encoding='utf8')) if x['idioma'] == 'es']
    grabaciones = leer_grabaciones(pedido)
    grupos = agrupar_por_cartilla(grabaciones, pedido)
    PAQUETES.mkdir(parents=True, exist_ok=True)

    paquetes = []
    indice_huella = {}
    cortes = {}

    def cerrar(bloques):
        contenido = b''.join(datos for _, datos in bloques)
        # 10 caracteres del SHA-1 bastan para distinguir paquetes y darles un nombre inmutable para la caché.
        huella = hashlib.sha1(contenido).hexdigest()[:10]
        if huella in indice_huella:
            num = indice_huella[huella]
        else:
            num = len(paquetes)
            indice_huella[huella] = num
            paquetes.append(huella)
            destino = PAQUETES / f'{huella}.bin'
            if not destino.is_file() or destino.read_bytes() != contenido:
                destino.write_bytes(contenido)
        inicio = 0
        for k, datos in bloques:
            largo = len(datos)
            cortes[k] = [num, inicio, largo]
            inicio += largo

    for temas in grupos.values():
        bloques = []
        peso = 0
        for claves_tema in temas.values():
            for k in claves_tema:
                datos = grabaciones[k].read_bytes()
                # Se cierra antes de pasarse del tope, pero un mp3 nunca se parte aunque supere el límite solo.
                if bloques and peso + len(datos) > TOPE_PAQUETE:
                    cerrar(bloques)
                    bloques = []
                    peso = 0
                bloques.append((k, datos))
                peso += len(datos)
        if bloques:
            cerrar(bloques)

    indice_ruta = SALIDA / 'indice.json'
    indice_ruta.write_text(
        json.dumps({'p': paquetes, 'c': cortes}, ensure_ascii=False, separators=(',', ':')),
        encoding='utf8',
    )

    vigentes = {f'{h}.bin' for h in paquetes}
    for archivo in PAQUETES.glob('*.bin'):
        if archivo.name not in vigentes:
            archivo.unlink()

    peso_paquetes = sum((PAQUETES / f'{h}.bin').stat().st_size for h in paquetes)
    peso_indice = indice_ruta.stat().st_size
    print(
        f'{len(cortes)} grabaciones, {len(paquetes)} paquetes '
        f'({peso_paquetes / 1e6:.2f} MB), índice {peso_indice / 1e3:.1f} KB'
    )


if __name__ == '__main__':
    main()
