# Encargo E01 · Poner al día 8 pruebas de la plataforma

Para: Antigravity (código). Escribe solo en `scripts/pruebas/`. No toques `src/`, ni `supabase/`, ni `public/`.

## Contexto

Las pruebas `docente`, `panel-hoy`, `adultos`, `materiales`, `plan-grupo`, `docente-cartillas`, `inicio-colegio` y `tareas-docente` (todas en `scripts/pruebas/<nombre>.mjs`) fallan desde antes de las últimas tareas porque buscan el diseño anterior al commit e92de9e (botones, textos y pestañas que ya cambiaron). La aplicación está bien; lo desactualizado es la prueba.

## Qué haces

1. **No corras comandos.** El coordinador ya corrió las 8 pruebas el 16 dic a las 13:24 y dejó el resultado de cada una en `docs/encargos/E01-registros/<nombre>.log`; lee esos registros y el diseño actual en `src/` para ver qué esperan y qué hay ahora. Después de tus cambios el coordinador las vuelve a correr.
2. Para cada fallo, decide si lo roto es la prueba o la aplicación. Si es la prueba, actualiza el selector o el texto esperado al diseño actual. **Si la aplicación se comporta mal (no la prueba), no la arregles: anótalo en el informe.**
3. No debilites una comprobación para que pase (nada de quitar `expect` ni subir tiempos sin motivo); cambia a qué busca, no si busca.
4. Mantén las capturas a 390 px.

## Criterio de aceptación

- Las 8 pruebas pasan, o quedan con una nota por cada comprobación que no pudo actualizarse y por qué.
- `git diff --stat` solo muestra archivos de `scripts/pruebas/`.
- `npx tsc --noEmit` sin errores (nunca `tsc -b`).

## Qué respondes al terminar

Un informe corto con una tabla: prueba, comprobaciones antes y después, qué cambió, y los fallos de la aplicación que encontraste sin tocar. Sin commit; el coordinador revisa el diff antes.

## Ronda 2 (16 dic, 13:39)

El coordinador volvió a correr tras tu primera entrega. **Pasan completas:** `docente` (74), `adultos` (35), `plan-grupo` (19) y `docente-cartillas` (14). Quedan cuatro, con sus registros en `docs/encargos/E01-registros/ronda2/`:

1. `panel-hoy.mjs`: 28 bien y luego se cae en la línea 411 esperando `.pie-familia`, que ya no existe en esa pantalla. Busca en `src/` dónde quedó (o si se quitó) y ajusta lo que la prueba espera.
2. `inicio-colegio.mjs`: a 390 y a 1280 px fallan «los avisos detallan grupos y docente sin desplegable» y «el tablero completo vive en /colegio/avance». Mira el HTML real de `src/adultos/InicioColegio.tsx` y escribe la comprobación que describe lo que hay ahora.
3. `tareas-docente.mjs`: 9 bien y se cae en la línea 97 con `.sala-juego`: hay 34 elementos y el primero **no es visible**, así que el selector debe apuntar a uno visible (por ejemplo `.sala-juego:visible` o un `data-` concreto). Comprueba además que el flujo siguiente siga el diseño actual.
4. `materiales.mjs`: queda **solo** la falla de «escuela: el guion de la ficha sale del .md» (diferencia real entre `escuela.json` y `escuela.md`). **No la toques**; el coordinador decide cuál texto manda.

Mismas reglas: solo `scripts/pruebas/`, sin comandos, sin commit, sin debilitar comprobaciones. Si algo de la aplicación está mal, anótalo.
