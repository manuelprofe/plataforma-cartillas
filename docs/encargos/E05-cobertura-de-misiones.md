# Encargo E05 · Cobertura de las misiones frente al pensum

Para: Antigravity, **solo lectura**, con `--add-dir` a los dos repos. El informe va a `docs/revision/2026-12-cobertura-de-misiones.md` en `plataforma-cartillas`.

## Qué se compara

- Misiones del juego 3D: `Documents/juegos-cuaderno-de-goma/src/data/misiones/*.ts` (25 archivos, por grado y materia).
- Misiones y juegos de la plataforma: `public/cartillas/<cartilla>/cartilla.json` y `public/cartillas/juegos.json`.
- Malla: `public/cartillas/<cartilla>/pensum.json` (unidades, periodos, DBA).

## Qué entregas

1. Una tabla por grado (transición a 5.°) y materia (matemáticas, español, inglés, artística) con: número de misiones 3D, número de misiones de la plataforma, misiones por periodo, y unidades del pensum **sin ninguna misión**.
2. Las misiones que no se pueden ligar a ninguna unidad ni DBA del pensum (candidatas a revisar).
3. Las misiones que incumplen las pautas: dan la respuesta correcta, no se pueden acelerar, no hay spanglish en inglés, o tienen un texto largo para un grado que no lee (transición y primero).
4. Para cada cartilla de la plataforma, si sus misiones ya están en la tabla `misiones` (revisa `supabase/migraciones/` y `herramientas/misiones_sql.py`).

## Criterio de aceptación

- Los números salen de leer los archivos (se puede escribir un script desechable en la carpeta temporal, nunca dentro del repo), no de estimaciones.
- Las brechas quedan ordenadas por prioridad: primero las unidades del periodo 1 de cada grado, que es lo que se usa primero en el aula.
- Sin cambios en ningún repo; sin commit.
