#!/usr/bin/env python3
"""Calendario de trabajo de diciembre: 6 h diarias en tres bloques de 2 h, lunes a viernes.

Genera `docs/plan/calendario-diciembre.md` (legible) y `docs/plan/calendario-diciembre.ics`
(para importar en Google Calendar, con aviso 10 min antes de cada cambio de tema).
Uso: python3 -I herramientas/calendario.py
"""
import sys
from datetime import date, timedelta
from pathlib import Path

from calendario_detalle import detalle, texto_plano

RAIZ = Path(__file__).resolve().parent.parent
BLOQUES = [('08:00', '10:00'), ('10:30', '12:30'), ('14:00', '16:00')]  # hora de Colombia (UTC-5)
# Días con otro horario (23 nov: la mañana no se trabajó; los tres bloques pasan a la tarde).
HORARIO_ESPECIAL = {date(2026, 11, 23): [('14:00', '15:40'), ('15:50', '17:30'), ('17:40', '19:20')]}
LIBRES = {date(2026, 12, 8), date(2026, 12, 24), date(2026, 12, 25)}  # festivos y Nochebuena

# ---------------------------------------------------------------- Fase 1: plataforma (23 nov – 4 dic)
PLATAFORMA = {
    date(2026, 11, 23): ['Multicartilla: catálogo por materia y grado, grupo con su cartilla, registrar_mision idempotente (migración 004)',
                         'Multicartilla: quitar ingles-3 fijo de App.tsx, docente.ts y datos.ts',
                         'Multicartilla en el estudiante: el código del grupo lleva a su cartilla'],
    date(2026, 11, 24): ['Multicartilla en el docente: Planear, Biblioteca y Proyectar según el grupo',
                         'Dueño: crear colegios y publicar cartillas',
                         'Coordinador: docentes y grupos'],
    date(2026, 11, 25): ['Coordinador: uso y avance por grado y grupo',
                         'Plantilla de juego: contar y tocar (matemáticas)',
                         'Plantilla de juego: ordenar (números y secuencias)'],
    date(2026, 11, 26): ['Plantilla de juego: completar la operación',
                         'Plantilla de juego: armar la sílaba o la palabra (español)',
                         'DiBrilla para leer en voz alta en español'],
    date(2026, 11, 27): ['Pruebas de las plantillas en celular de gama baja', 'Tanda 5: plan por grupo', None],
    date(2026, 11, 30): ['Tanda 6: avance y prueba del tema',
                         'Pantalla de canciones con letra sincronizada (estudiante)',
                         'Registro del piloto (docente)'],
    date(2026, 12, 1): ['Nada se borra: migración 019, archivar, desactivar y Excel en los tableros',
                        'Ordenar la casa: pendientes, memoria del proyecto y orden de diciembre',
                        'Rehacer el calendario de diciembre con el orden nuevo'],
    date(2026, 12, 2): ['Deudas: regla 1, tecla Espacio, solo:"docente", correos en español, carrera de docente.mjs',
                        'Pruebas rotas: calendario.mjs y supabase/prueba_local.sql al día',
                        'Formato de cartilla documentado y generador de paquetes (nueva_cartilla.py)'],
    date(2026, 12, 3): ['Revisor: revisión de todo lo nuevo', 'Correcciones del revisor',
                        'Auditor: peso, sin conexión, accesibilidad, seguridad por filas y datos de menores'],
    date(2026, 12, 4): ['Correcciones de la auditoría',
                        'Unir la rama con main (con permiso), publicar y probar en Android real',
                        'Cierre de la plataforma: revisión semanal, CONTINUAR.md y guía docente al día'],
}
REVISION = 'Revisión semanal: probar en celular a 390 px, actualizar CONTINUAR.md y publicar (con permiso)'

# ---------------------------------------------------------------- Fase 2: juegos del periodo 1 (7 – 30 dic)
# Orden de Manuel (1 dic): 1.° a 5.°, grado por grado; dentro del grado, matemáticas, español e inglés.
# Los materiales del docente de los 4 periodos ya existen (29 nov); falta lo jugable del periodo 1.
GRADOS = ['1.°', '2.°', '3.°', '4.°', '5.°']
MATERIAS = ['matemáticas', 'español', 'inglés']
cartillas = []
for g in GRADOS:
    if g == '3.°':  # el juego de transición a 2.° no alcanza para 3.° a 5.°: uno más exigente por materia
        cartillas += ['Ficha y juego de matemáticas para 3.° a 5.° (plataformas más exigentes)',
                      'Ficha y juego de español para 3.° a 5.° (Detective Renglón)']
    for m in MATERIAS:
        if (m, g) == ('inglés', '3.°'):
            continue  # ya existe
        cartillas += [f'{m.capitalize()} {g}: misiones del periodo 1 (juegos y banco de ítems)',
                      f'{m.capitalize()} {g}: mapa del periodo 1, prueba a 390 px y publicar']
    if g in ('2.°', '3.°', '5.°'):
        cartillas.append(f'Audio de {"1.° y 2.°" if g == "2.°" else "4.° y 5.°" if g == "5.°" else "3.°"} (voces de Goma y los guías)')


def dias(desde, hasta):
    d = desde
    while d <= hasta:
        if d.weekday() < 5 and d not in LIBRES:
            yield d
        d += timedelta(days=1)


def plan():
    """Fase 1 fija; los huecos libres de la fase 1 y toda la fase 2 se llenan con las cartillas en orden.
    Los viernes por la tarde son de revisión; el último bloque es el cierre."""
    pendientes = list(cartillas)
    filas = []
    todos = list(dias(date(2026, 11, 23), date(2026, 12, 30)))
    for d in todos:
        temas = []
        for k in range(3):
            fijo = PLATAFORMA.get(d, [None] * 3)[k] if d in PLATAFORMA else None
            if fijo:
                temas.append(fijo)
            elif d == todos[-1] and k == 2:
                temas.append('Cierre de diciembre: prueba en celular de 1.° a 5.°, publicar, CONTINUAR.md y plan de enero')
            elif k == 2 and d.weekday() == 4:
                temas.append(REVISION)
            else:
                temas.append(pendientes.pop(0) if pendientes else 'Colchón: terminar lo atrasado')
        filas.append((d, temas))
    assert not pendientes, f'No caben {len(pendientes)} bloques'
    return filas


MESES = ['', 'ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
DIAS = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom']


def ics_texto(s):
    return s.replace('\\', '\\\\').replace(',', '\\,').replace(';', '\\;')


def bloques(d):
    return HORARIO_ESPECIAL.get(d, BLOQUES)


def archivo_dia(d, temas):
    """docs/plan/dias/AAAA-MM-DD.md: lo único que una sesión necesita leer ese día."""
    l = [f'# {DIAS[d.weekday()].capitalize()} {d.day} {MESES[d.month]}: plan del día', '',
         'Se borra este archivo cuando los tres bloques quedan listos (ver la skill `hoy`).', '']
    for (ini, fin), tema in zip(bloques(d), temas):
        prop, pasos, listo = detalle(tema)
        l += [f'## {ini}–{fin} · {tema}', '', f'**Propósito:** {prop}', '']
        l += [f'- [ ] {x}' for x in pasos]
        l += ['', f'**Listo cuando:** {listo}', '']
    return '\n'.join(l)


def plegar(linea):
    """RFC 5545: líneas de máximo 75 octetos; las siguientes empiezan con un espacio."""
    trozos, actual = [], b''
    for c in linea:
        b = c.encode('utf-8')
        if len(actual) + len(b) > (75 if not trozos else 74):
            trozos.append(actual.decode('utf-8')); actual = b''
        actual += b
    trozos.append(actual.decode('utf-8'))
    return '\r\n '.join(trozos)


def main():
    filas = plan()
    md = ['# Calendario de trabajo: noviembre y diciembre de 2026', '',
          'Seis horas diarias, de lunes a viernes, en tres bloques de 2 horas (hora de Colombia):',
          '08:00–10:00, 10:30–12:30 y 14:00–16:00. Son libres los fines de semana, el 8 de diciembre, el 24 y el 25.',
          'Cada bloque es un tema; el aviso llega 10 minutos antes del cambio. Generado con',
          '`herramientas/calendario.py`; el archivo para Google Calendar es `calendario-diciembre.ics`.',
          'Rehecho el 1 dic con el orden nuevo y ya actualizado en el Google Calendar de Manuel (eventos «Cartillas ·», aviso 10 min antes).', '',
          '- **Plataforma:** del 23 de noviembre al 4 de diciembre.',
          '- **Juegos del periodo 1 de 1.° a 5.°:** del 7 al 30 de diciembre, grado por grado (orden de Manuel, 1 dic).',
          '  Los materiales del docente de los 4 periodos ya están (29 nov); transición tiene los periodos 1 y 2 jugables.', '',
          '| Día | 08:00–10:00 | 10:30–12:30 | 14:00–16:00 |', '| --- | --- | --- | --- |']
    for d, t in filas:
        horas = '' if d not in HORARIO_ESPECIAL else ' (tarde: ' + ', '.join(f'{a}–{b}' for a, b in bloques(d)) + ')'
        md.append(f'| {DIAS[d.weekday()]} {d.day} {MESES[d.month]}{horas} | ' + ' | '.join(t) + ' |')
    md += ['', 'El detalle de cada día (propósito, pasos y criterio de terminado) está en `docs/plan/dias/`,',
           'un archivo por día. Al terminar un día su archivo se borra.', '']
    md += ['## Riesgos', '',
           '- **Alcance:** en diciembre va solo el periodo 1 de 1.° a 5.°; los periodos 3 y 4 de transición y los',
           '  periodos 2 a 4 de los demás grados quedan para enero y febrero.',
           '- **Créditos de ElevenLabs:** 40.000 al mes no alcanzan para la voz de 17 cartillas. Los borradores se',
           '  hacen con Kokoro, que es local y gratis, y ElevenLabs se reserva para los guías y las frases clave.',
           '  Otra opción es subir de plan solo en diciembre.',
           '- **Validación pedagógica:** las mallas y los contenidos de español y matemáticas necesitan una',
           '  revisión de Manuel o de un docente de cada área antes del piloto.']
    hoy = date.today()
    carpeta = RAIZ / 'docs/plan/dias'
    carpeta.mkdir(parents=True, exist_ok=True)
    for d, t in filas:
        destino = carpeta / f'{d}.md'
        if d >= hoy and not ('--sin-pisar' in sys.argv and destino.exists()):
            destino.write_text(archivo_dia(d, t), encoding='utf-8')
    (RAIZ / 'docs/plan/calendario-diciembre.md').write_text('\n'.join(md) + '\n', encoding='utf-8')

    ev = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//plataforma-cartillas//calendario//ES', 'CALSCALE:GREGORIAN',
          'X-WR-CALNAME:Plataforma de cartillas', 'X-WR-TIMEZONE:America/Bogota']
    for d, temas in filas:
        for k, (tema, (ini, fin)) in enumerate(zip(temas, bloques(d))):
            def utc(h):
                hh, mm = map(int, h.split(':'))
                return f'{d:%Y%m%d}T{hh + 5:02d}{mm:02d}00Z'
            ev += ['BEGIN:VEVENT', f'UID:cartillas-{d:%Y%m%d}-{k}@plataforma-cartillas', 'DTSTAMP:20261121T120000Z',
                   f'DTSTART:{utc(ini)}', f'DTEND:{utc(fin)}', f'SUMMARY:{ics_texto(tema)}',
                   f'DESCRIPTION:{ics_texto(texto_plano(tema)).replace(chr(10), chr(92) + "n")}',
                   'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT10M', f'DESCRIPTION:{ics_texto("Cambio de tema: " + tema)}',
                   'END:VALARM', 'END:VEVENT']
    ev.append('END:VCALENDAR')
    ev = [plegar(l) for l in ev]
    (RAIZ / 'docs/plan/calendario-diciembre.ics').write_text('\r\n'.join(ev) + '\r\n', encoding='utf-8')
    print(f'{len(filas)} días, {sum(len(t) for _, t in filas)} bloques')


if __name__ == '__main__':
    main()
