#!/usr/bin/env python3
"""Reglas comunes de las evaluaciones («El reto»): dónde cae la respuesta y cómo se escribe la clave.

La respuesta correcta se reparte entre los tres puestos, dos veces en cada uno y nunca tres seguidas en el mismo:
si siempre es la primera, el niño acierta sin leer. Lo usan materiales_unidad.py y las correcciones a mano.
"""
import re
import zlib

PATRONES = [(2, 1, 3, 1, 3, 2), (3, 1, 2, 3, 2, 1), (1, 3, 2, 2, 1, 3), (2, 3, 1, 3, 1, 2), (3, 2, 1, 1, 2, 3), (1, 2, 3, 2, 3, 1)]


def repartida(respuestas):
    """Verdadero si ningún puesto pasa de la mitad de las respuestas."""
    return max(respuestas.count(r) for r in respuestas) <= len(respuestas) // 2


def repartir(items, llave):
    """Mueve la opción correcta de cada pregunta al puesto que le toca. Deja quietas las que ya están repartidas."""
    if len(items) != 6 or any(len(i["opciones"]) != 3 for i in items) or repartida([i["respuesta"] for i in items]):
        return items
    for it, puesto in zip(items, PATRONES[zlib.crc32(llave.encode("utf8")) % len(PATRONES)]):
        o, r = it["opciones"], it["respuesta"] - 1
        o[r], o[puesto - 1] = o[puesto - 1], o[r]
        it["respuesta"] = puesto
    return items


def clave(items, texto):
    """La clave del docente con los puestos al día y el resto del texto como estaba."""
    return re.sub(r"^[\d, ]+(?=\.)", ", ".join(str(i["respuesta"]) for i in items), texto)
