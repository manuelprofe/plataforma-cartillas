"""La misma cuenta de `src/claveVoz.ts`: dos frases que suenan igual comparten una sola grabación."""
import re

FRACCION = {'1/2': 'un medio', '1/3': 'un tercio', '1/4': 'un cuarto', '1/5': 'un quinto', '1/6': 'un sexto'}
UNIDAD = {'km': 'kilómetros', 'cm': 'centímetros', 'mm': 'milímetros', 'ml': 'mililitros', 'm': 'metros'}


def norma(t):
    t = t.lower()
    t = re.sub(r'_{2,}|□|…|\.{3}|(?<![A-Za-z0-9_])mmm(?![A-Za-z0-9_])', ' _ ', t)
    t = re.sub(r'\$\s?([0-9.]+)', lambda m: m.group(1).replace('.', '') + ' pesos', t)
    t = re.sub(r'([0-9])\.(?=[0-9]{3})', r'\1', t)
    t = re.sub(r'([0-9]),(?=[0-9])', r'\1¸', t)
    t = re.sub(r'[−–](?=\s*[0-9])', ' menos ', t)
    t = re.sub(r'(^|[^0-9/])(1/[2-6])(?![0-9/])', lambda m: m.group(1) + FRACCION[m.group(2)], t)
    t = t.replace(' km²', ' kilómetros cuadrados').replace(' cm²', ' centímetros cuadrados')
    t = re.sub(r' (km|cm|mm|ml|m)(?![^\W_]|[²³])', lambda m: ' ' + UNIDAD[m.group(1)], t)
    t = re.sub(r'\s*%', ' por ciento', t)
    t = t.replace('a. m.', 'de la mañana').replace('p. m.', 'de la tarde')
    return re.sub(r'(?:[^\w¸+×÷=<>/°²³-])+', ' ', t).strip()


def _imul(a, b):
    return (a * b) & 0xFFFFFFFF


def clave(texto, idioma):
    s = f'{idioma[:2]}|{norma(texto)}'
    a, b = 0xDEADBEEF, 0x41C6CE57
    d = s.encode('utf-16-le')
    for i in range(0, len(d), 2):
        c = d[i] | d[i + 1] << 8
        a, b = _imul(a ^ c, 2654435761), _imul(b ^ c, 1597334677)
    a = _imul(a ^ (a >> 16), 2246822507) ^ _imul(b ^ (b >> 13), 3266489909)
    b = _imul(b ^ (b >> 16), 2246822507) ^ _imul(a ^ (a >> 13), 3266489909)
    n, r = 4294967296 * (2097151 & b) + a, ''
    while n:
        n, k = divmod(n, 36)
        r = '0123456789abcdefghijklmnopqrstuvwxyz'[k] + r
    return r or '0'
