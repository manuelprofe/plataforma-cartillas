"""Cómo se le pasa un texto a la voz para que lo lea bien. La pantalla sigue mostrando el original.

La voz se equivoca con «3.450 − 1.200», «3/4», «0,5», «2 L» o «ca-sa». Aquí se escriben con palabras.
Correr `python -X utf8 herramientas/voces/leer.py` comprueba los casos difíciles.
"""
import re

UNI = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece',
       'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós',
       'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve']
DEC = [None, None, 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']
CEN = [None, 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos']
PARTES = {2: ('medio', 'medios'), 3: ('tercio', 'tercios'), 4: ('cuarto', 'cuartos'), 5: ('quinto', 'quintos'), 6: ('sexto', 'sextos'),
          7: ('séptimo', 'séptimos'), 8: ('octavo', 'octavos'), 9: ('noveno', 'novenos'), 10: ('décimo', 'décimos'),
          12: ('doceavo', 'doceavos'), 100: ('centésimo', 'centésimos'), 1000: ('milésimo', 'milésimos')}
UNIDADES = {'cm²': ('centímetro cuadrado', 'centímetros cuadrados'), 'm²': ('metro cuadrado', 'metros cuadrados'),
            'cm³': ('centímetro cúbico', 'centímetros cúbicos'), 'm³': ('metro cúbico', 'metros cúbicos'),
            'cm': ('centímetro', 'centímetros'), 'mm': ('milímetro', 'milímetros'), 'km': ('kilómetro', 'kilómetros'), 'm': ('metro', 'metros'),
            'kg': ('kilogramo', 'kilogramos'), 'g': ('gramo', 'gramos'), 'ml': ('mililitro', 'mililitros'), 'mL': ('mililitro', 'mililitros'),
            'L': ('litro', 'litros'), 'l': ('litro', 'litros'), 'min': ('minuto', 'minutos'), 'h': ('hora', 'horas')}
# Palabras que terminan en «a» y son masculinas, o al revés: el número concuerda con ellas.
MASC = {'día', 'días', 'mapa', 'mapas', 'problema', 'problemas', 'planeta', 'planetas', 'gramo', 'gramos'}
FEM = {'mano', 'manos', 'veces', 'flor', 'flores', 'luz', 'luces', 'nubes', 'partes', 'clases', 'llaves', 'noches', 'tardes', 'fracciones', 'canciones', 'unidades', 'mitades'}


def entero(n, fem=False, corto=False):
    """El número con palabras. fem: «doscientas»; corto: «un», «veintiún» antes de un sustantivo masculino."""
    if n < 30:
        if n == 1 or n == 21:
            base = '' if n == 1 else 'veinti'
            return base + ('una' if fem else (('ún' if n == 21 else 'un') if corto else 'uno'))
        return UNI[n]
    if n < 100:
        d, u = divmod(n, 10)
        return DEC[d] + (f' y {entero(u, fem, corto)}' if u else '')
    if n == 100:
        return 'cien'
    if n < 1000:
        c, r = divmod(n, 100)
        nombre = CEN[c][:-2] + 'as' if fem and c > 1 else CEN[c]
        return nombre + (f' {entero(r, fem, corto)}' if r else '')
    if n < 1_000_000:
        m, r = divmod(n, 1000)
        return ('mil' if m == 1 else f'{entero(m, fem, True)} mil') + (f' {entero(r, fem, corto)}' if r else '')
    m, r = divmod(n, 1_000_000)
    return ('un millón' if m == 1 else f'{entero(m, False, True)} millones') + (f' {entero(r, fem, corto)}' if r else '')


def _genero(sigue):
    """(femenino, hay sustantivo) según la palabra que viene después del número."""
    m = re.match(r'\s+([a-záéíóúüñ]+)', sigue)
    if not m:
        return False, False
    w = m.group(1)
    if w in {'y', 'o', 'a', 'de', 'más', 'menos', 'por', 'entre', 'es', 'son', 'da', 'en', 'con', 'está', 'va', 'no', 'para', 'tiene', 'cambia', 'contra', 'mil', 'millones', 'al', 'dos', 'tres', 'cuatro'}:
        return False, False
    if w in MASC:
        return False, True
    return (w in FEM or w.endswith(('a', 'as', 'ción', 'ciones', 'dad', 'dades'))), True


def _numeros(t):
    def fraccion(m):
        a, b = int(m.group(1)), int(m.group(2))
        if b not in PARTES:
            return f'{entero(a)} sobre {entero(b)}'
        return f'{entero(a, corto=True)} {PARTES[b][a != 1]}'

    def unidad(m):
        n, u = m.group(1), m.group(2)
        solo = n == '1'
        return f'{_uno(n, u in ("h",), True)} {UNIDADES[u][0 if solo else 1]}'

    def _uno(n, fem=False, corto=False):
        n = n.replace('.', '')
        if ',' in n:
            a, b = n.split(',')
            ceros = 'cero ' * (len(b) - len(b.lstrip('0')))
            return f'{entero(int(a))} coma {ceros}{entero(int(b)) if int(b) else ""}'.strip()
        return entero(int(n), fem, corto)

    num = r'\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+,\d+|\d+'
    t = re.sub(r'\$\s?(' + num + ')', lambda m: f'{_uno(m.group(1), False, True)} pesos', t)
    t = re.sub(r'\b(\d+)/(\d+)\b', fraccion, t)
    t = re.sub(r'(\d+)\s?²', lambda m: f'{m.group(1)} al cuadrado', t)
    t = re.sub(r'(\d+)\s?³', lambda m: f'{m.group(1)} al cubo', t)
    t = re.sub(r'\b(' + num + r')\s?(cm²|m²|cm³|m³|cm|mm|km|kg|mL|ml|min|m|g|L|l|h)\b(?!\w)', unidad, t)
    t = re.sub(r'\b(\d{1,2}):(\d{2})\b', lambda m: entero(int(m.group(1)), True) + ('' if m.group(2) == '00' else ' y ' + entero(int(m.group(2)))), t)

    def suelto(m):
        fem, hay = _genero(t[m.end():])
        return _uno(m.group(0), fem, hay)
    return re.sub(num, suelto, t)


def _signos(t):
    t = re.sub(r'\s*×\s*', ' por ', t)
    t = re.sub(r'\s*÷\s*', ' dividido entre ', t)
    t = re.sub(r'\s*−\s*', ' menos ', t)
    t = re.sub(r'(?<=[\d_])\s*-\s*(?=[\d_])', ' menos ', t)
    t = re.sub(r'\s*\+\s*', ' más ', t)
    t = re.sub(r'\s*=\s*', ' es igual a ', t)
    t = re.sub(r'\s*<\s*', ' es menor que ', t)
    t = re.sub(r'\s*>\s*', ' es mayor que ', t)
    t = re.sub(r'\s*%', ' por ciento', t)
    t = re.sub(r'\s*°', ' grados', t)
    return t


SILABAS = re.compile(r'^[a-záéíóúñ]{1,4}(?:-[a-záéíóúñ]{1,4})+$')


DIBUJOS = {'⭐': 'estrella', '★': 'estrella', '🍌': 'banano', '😢': 'una carita con una lágrima'}


def _guion(t):
    """Lo escrito como libreto, cuadrícula o conteo, dicho como lo diría la profe."""
    nombre = r'\b([A-ZÁÉÍÓÚÑ]{3,}):'
    t = re.sub(nombre + r'\s*\(([^)]*)\)\s*', lambda m: f'{m.group(1).title()}, {m.group(2)}: ', t)    # «LUIS: (susurrando) Ven»
    t = re.sub(nombre, lambda m: f'{m.group(1).title()}:', t)
    t = t.replace('DOÑA ROSA', 'doña Rosa')
    t = re.sub(r'\b([A-Z])(\d)\b', r'\1 \2', t)                                                       # «B3», de una cuadrícula
    t = re.sub(r'\((\d+),\s*(\d+)\)(,?)', lambda m: f'{m.group(1)}, {m.group(2)}' + (';' if m.group(3) else ''), t)
    t = re.sub(r'(rayitas):\s*(?:\|\s*){2,}', r'\1. ', t)
    t = re.sub(r'(?:\|\s*){2,}', 'estas rayitas', t)
    t = re.sub(r',?\s+/\s+(?=[a-záéíóúñ])', ', ', t)                                                    # versos: «la luna, / duerme»
    t = re.sub(r'\s*\(([^)]*)\)', r', \1, ', t)
    return re.sub(r'^\s*,\s*', '', t)


def para_voz(texto, idioma, sigue=False):
    """`sigue`: es un pedazo y después viene otro («¿Cuál es» + «dog»), así que la voz queda en suspenso."""
    t = texto.strip()
    for d, dicho in DIBUJOS.items():
        t = t.replace(d, dicho)
    t = re.sub('[\U0001F000-\U0001FAFF☀-➿️]', '', t)
    if SILABAS.match(t):                                   # «ma-ri-po-sa»: una sílaba a la vez
        t = ', '.join(t.split('-'))
    if idioma == 'es':
        t = re.sub(r'\b3D\b', 'tres de', t)
        t = _guion(t)
        t = re.sub(r'(?<=[a-záéíóúñ])\s*/\s*(?=[a-záéíóúñA-Z])', ' o ', t)
        t = re.sub(r'\s*\|\s*', ', ', t)
        t = _signos(t)
        if re.match(r'\d\.\s', t):                             # solo si es una lista: «3 de cada 5. Razón» no lo es
            t = re.sub(r'(^|[\s(])(\d)\.\s+(?=[A-ZÁÉÍÓÚ])', lambda m: f'{m.group(1)}{UNI[int(m.group(2))]}, ', t)
        t = _numeros(t)
    # «___ mL»: el hueco va antes de la unidad, que se dice completa; «¿___ llegó…?» empieza por el hueco
    t = re.sub(r'((?:_{2,}|□)\s*)(cm²|m²|cm³|m³|cm|mm|km|kg|mL|ml|min|m|g|L|l|h)\b(?!\w)', lambda m: m.group(1) + UNIDADES[m.group(2)][1], t)
    t = re.sub(r'¿\s*(?:_{2,}|□)\s*', '¿Mmm, ', t)
    t = re.sub(r'\s*(_{2,}|□)\s*', ' , mmm, ', t)
    t = re.sub(r'^\s*,\s*', '', t)
    t = re.sub(r',\s*,', ',', re.sub(r'\s+([,.;:?!])', r'\1', t))
    t = re.sub(r'([.:;?!])\s*,\s*', r'\1 ', re.sub(r',\s*([.;:?!])', r'\1', t))
    t = re.sub(r'\s*[—–]\s*', ', ', t)
    t = re.sub(r'[«»“”"]', '', t)
    t = re.sub(r'^(\.{3}|…|[.,;:?!])\s*', '', t)
    t = re.sub(r'([?!…])\.(?!\.)', r'\1', t)                # «¿Cómo es Luis?».
    t = re.sub(r'\s{2,}', ' ', t).strip().rstrip(',')
    if t and t[-1] not in '.!?…':
        t += '...' if sigue else '.'
    k = next((i for i, c in enumerate(t) if c.isalpha()), 0)
    return t[:k] + t[k].upper() + t[k + 1:] if t else t


CASOS = {
    '3.450 − 1.200 = 2.250': 'Tres mil cuatrocientos cincuenta menos mil doscientos es igual a dos mil doscientos cincuenta.',
    'Restar 1/4 de 3/4 deja 2/4.': 'Restar un cuarto de tres cuartos deja dos cuartos.',
    'Sumar 0,5 y 0,25 da 0,75.': 'Sumar cero coma cinco y cero coma veinticinco da cero coma setenta y cinco.',
    '0,05': 'Cero coma cero cinco.',
    'Una llave echa 2 L por minuto': 'Una llave echa dos litros por minuto.',
    'ma-ri-po-sa': 'Ma, ri, po, sa.',
    'Hay 21 manzanas y 1 pera.': 'Hay veintiuna manzanas y una pera.',
    'Tengo 21 libros y 1 lápiz.': 'Tengo veintiún libros y un lápiz.',
    'Hay 200 hojas.': 'Hay doscientas hojas.',
    'De (1, 3) a (5, 3) avanza ___ unidades.': 'De uno, tres a cinco, tres avanza, mmm, unidades.',
    '(1, 1), 2 derecha y 3 arriba: ___.': 'Uno, uno; dos derecha y tres arriba: mmm.',
    '(4 + 1) × 3': 'Cuatro más uno, por tres.',
    'En B3 (columna y fila), la letra B indica la ___.': 'En B tres, columna y fila, la letra B indica la, mmm.',
    'En la tabla hay | | | |: son ___ votos.': 'En la tabla hay estas rayitas: son, mmm, votos.',
    'Cuenta las rayitas: | | | ¿Cuántas hay?': 'Cuenta las rayitas. ¿Cuántas hay?',
    'Brilla la luna, / duerme la cuna.': 'Brilla la luna, duerme la cuna.',
    'LUIS: (susurrando) Esconde el mapa.': 'Luis, susurrando: Esconde el mapa.',
    'ANA: ___ ¡Ganamos!': 'Ana: mmm, ¡Ganamos!',
    'Con gorra: 3 de cada 5. Razón: ___.': 'Con gorra: tres de cada cinco. Razón: mmm.',
    '8 × 6 = ___': 'Ocho por seis es igual a, mmm.',
    'Te quiero mucho. ___: Ana.': 'Te quiero mucho. mmm: Ana.',
    '3 litros son ___ mL.': 'Tres litros son, mmm, mililitros.',
    '¿___ llegó el circo? El domingo.': '¿Mmm, llegó el circo? El domingo.',
    'Ordena: «¿Cómo es Luis?».': 'Ordena: ¿Cómo es Luis?',
    'Cada 🍌 vale 5 votos.': 'Cada banano vale cinco votos.',
    '. ¿Quién es?': '¿Quién es?',
    '___ + 5 = 12': 'Mmm, más cinco es igual a doce.',
    '¿Un ángulo de 90° es…?': '¿Un ángulo de noventa grados es…?',
    '¿Cuánto es 4 ★ 3?': '¿Cuánto es cuatro estrella tres?',
    '1. Arar, 2. Sembrar, 3. Cosechar': 'Uno, Arar, dos, Sembrar, tres, Cosechar.',
    'El volumen es 27 cm³.': 'El volumen es veintisiete centímetros cúbicos.',
    'En 5² el número 5 es la…': 'En cinco al cuadrado el número cinco es la…',
    'La casa 3D': 'La casa tres de.',
    'Cuesta $ 2.500.': 'Cuesta dos mil quinientos pesos.',
    'Son 3 dieces y 1 uno.': 'Son tres dieces y un uno.',
    'El 25 % es la cuarta parte.': 'El veinticinco por ciento es la cuarta parte.',
    'De 2 en 2': 'De dos en dos.',
}

if __name__ == '__main__':
    mal = 0
    for a, b in CASOS.items():
        r = para_voz(a, 'es')
        if r != b:
            mal += 1
            print(f'MAL  {a}\n  dice:   {r}\n  espera: {b}')
    print('Lectura de números y signos:', 'bien' if not mal else f'{mal} por arreglar')
    raise SystemExit(bool(mal))
