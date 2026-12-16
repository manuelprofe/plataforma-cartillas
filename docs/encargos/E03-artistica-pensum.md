# Encargo E03 · Artística: verificar la malla existente (corregido el 16 dic)

Para: Gemini (lista de comprobaciones), luego NotebookLM y un licenciado en artística. **No se reescribe la malla**: `docs/pedagogia/pensum/artistica.md` ya existe (versión 1 del 8 dic, 6 grados, 8 unidades por grado). La auditoría automática del 14 dic se equivocó al decir que Artística no tenía pensum.

## Qué falta de verdad (sección 11 de la malla)

1. Citas del MEN marcadas `[verificar]` (números de página del Documento 16, 2010, y del Documento 21, 2014, que es *El arte en la educación inicial*).
2. Lectura de un docente licenciado en educación artística.
3. Convertir la malla a datos (`pensum.json`, `catalogo.json`, `src/pensum/datos.ts`): lo hace un encargo de código aparte, después de 1 y 2.
4. Materiales por tema y misiones de Artística, que dependen de lo anterior.

## Qué hace Gemini

Leer la malla y entregar `docs/pedagogia/pensum/artistica-verificacion.md` con: (a) la lista numerada de cada cita `[verificar]` con grado, unidad y la afirmación que respalda; (b) las afirmaciones pedagógicas sin ninguna fuente; (c) las unidades cuyo desempeño no es observable en el aula; (d) las preguntas concretas para NotebookLM y para el licenciado. No inventa páginas ni fuentes.

## Qué hace Manuel

Cargar en NotebookLM los PDF del Documento 16, del Documento 21 y de las Bases Curriculares, y pasarle esa lista.

## Criterio de aceptación

La lista cubre todas las marcas `[verificar]` del archivo, sin añadir ni cambiar texto de la malla.
