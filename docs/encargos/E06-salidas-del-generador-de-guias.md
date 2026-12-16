# Encargo E06 · Salidas del generador de guías

Para: Antigravity, **solo lectura**. Informe en `docs/revision/2026-12-salidas-del-generador-de-guias.md`.

## Contexto

Las guías, planeadores, láminas, fichas y demás documentos de cada tema se generan con `herramientas/materiales_unidad.py` desde `docs/pedagogia/materiales/<cartilla>.py`, se ven con `src/materiales/` y se arman en clase con `src/armador/`. El planeador sale en pantalla, impreso y en Word (`src/materiales/word.ts`).

## Preguntas

1. Para cada tipo de documento (guía, planeador 1 y 2, láminas, ficha, decir, prueba, caritas, nota para la casa), ¿qué salidas existen hoy: pantalla, impresión, Word, PDF y proyección? Tabla con archivo y línea.
2. Elige **tres temas de grados distintos** (uno de transición, uno de 3.° y uno de 5.°, de materias distintas) y revisa que la guía generada sea coherente: DBA citado, tiempos que suman, materiales que existen, consignas con el vocabulario del tema y nada de los nombres prohibidos (English Adventure Quest, Englishland, Lumi, Pixie, Cosmo, Nova, Astro, Nebu, Mission Stars).
3. ¿Qué pasa al generar una cartilla nueva (por ejemplo Artística) con el generador tal como está? Lista de los pasos manuales que hoy exige.
4. ¿Cuántos documentos tienen texto marcado como dudoso o «hueco»?

## Criterio de aceptación

- Respuestas con evidencia (archivo y línea o ruta del documento revisado), sin suposiciones.
- Una lista de mejoras ordenada por beneficio para el docente en el aula.
- Sin cambios en el repo; sin commit.
