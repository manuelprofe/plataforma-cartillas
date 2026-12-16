# Pensum completo de preescolar a 5.°, por periodos (16 dic 2026)

Pedido de Manuel: terminar los pensum y todo lo que cuelga de ellos para todos los grados, de transición a 5.°, dividido por periodos. Medido sobre `public/cartillas/` con el pensum en 4 periodos (cada unidad también trae su posición en un calendario de 3 periodos).

## Lo que ya está completo

| Materia | Unidades por periodo | Temas con material por periodo | Estado |
| --- | --- | --- | --- |
| Matemáticas, transición a 5.° (6 cartillas) | 2, 2, 2 y 2 | 2 a 4 en cada periodo | Completo |
| Español, transición a 5.° (6 cartillas) | 3, 3, 3 y 3 | 3 en cada periodo | Completo |
| Inglés, transición a 5.° (6 cartillas) | 1, 1, 1 y 1 | 2 en cada periodo (6 en el periodo 1 de transición) | Completo, salvo inglés 3.° periodo 1 |

## Lo que falta de verdad

| # | Qué | Estado actual | Encargo |
| --- | --- | --- | --- |
| 1 | **Artística, 6 grados** (malla aprobada por Manuel el 16 dic) | Existe solo como texto (`docs/pedagogia/pensum/artistica.md`, 8 unidades por grado = 2 por periodo); no hay `pensum.json`, ni catálogo, ni materiales | E11 (pensum a datos), luego E13 (materiales) |
| 2 | **Inglés 3.°, periodo 1** (salud) | Borrador aprobado en `docs/pedagogia/materiales/borradores/ingles-3-p1.md`; las cartillas publicadas siguen con útiles, colores y números | E12 |
| 3 | **Juegos y misiones por periodo** | Solo transición tiene juegos, y solo en los periodos 1 y 2 (matemáticas 9 y 9, español 19 y 15, inglés 18 y 19); inglés 3.° tiene 18 en el periodo 1; las otras 14 cartillas tienen 0 | Después de 1 y 2; se reparte por materia |
| 4 | Contenido por revisar con docentes | Textos inventados y claves dudosas (matemáticas 4.°), 534 juegos de aula sin hoja y Biblioteca de estrategias vacía | Con el armador de fichas (E07) |

## Orden

1. **E11** Artística a datos: el código que convierte la malla en `pensum.json` de los 6 grados y la deja en el catálogo; el coordinador corre la herramienta y revisa 390 px.
2. **E12** Inglés 3.° periodo 1: pasar el borrador a `ingles-3.py` y regenerar sus materiales.
3. **E13** Materiales de Artística: un lote por grado, escritos por Gemini con `REGLAS-AGENTES.md` y verificados por NotebookLM.
4. **E07** Armador de fichas (generador de guías para los niños).
5. **Juegos y misiones** de los periodos 3 y 4 de transición y de 1.° a 5.°, por materia.

## Lo que necesita Manuel
- **Migración nueva** (la 027) que dé de alta las 6 cartillas de Artística en la base, como la 009 hizo con las otras 17; la escribe un encargo y Manuel la aplica.
