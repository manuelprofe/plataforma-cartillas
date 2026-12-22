# Ficha: repaso tipo cuaderno (elegir, completar, ordenar y unir)

**Estado:** formato aprobado por Manuel (22 dic 2026) para todos los grados y materias. Los 232 temas de las 24 cartillas ya tienen su repaso, sin publicar, en la rama local `repaso-proyectar`.

**Pedido de Manuel:** juegos 2D entretenidos y muy fáciles, al estilo de las aplicaciones de idiomas, que sirvan para proyectar, para que el niño repase solo y, después, para dejar de tarea y medir. Refuerzan lo que se estudia en los juegos 3D. La meta es cubrir todos los grados, de Transición a 5.°, y todas las materias.

| Puerta | Dirección |
| --- | --- |
| Proyectar | `/proyectar/<tema>`, tarjeta «Repaso» |
| Niño | «Lo que aprendo», botón «Repasar» de cada tema, que abre `/repasar/<cartilla>/<tema>` |

## Cómo funciona
- Una pregunta corta por pantalla, con voz del aparato, dibujos y respuestas grandes en Didact Gothic.
- Cuatro tipos: elegir (máximo 4 tarjetas), completar la frase, ordenar palabras o sílabas y unir parejas.
- Cada tarjeta tiene color y dibujo fijos (sol, hoja, gota y flor), y así el grupo puede responder «la del sol».
- Si se equivoca, puede seguir intentando. Lo que costó vuelve a salir una vez al final.
- Sin reloj, sin puntaje y sin puestos. Al proyectar, el cierre dice qué conviene volver a ver con el grupo.

## Láminas que explican
Al proyectar las láminas, cada palabra dice qué es y trae un ejemplo dibujado con la parte que la muestra resaltada. Ese texto sale del mismo archivo del repaso, y si un tema no lo tiene se ve la lámina de siempre.

## Contenido aparte del motor
Cada tema es un archivo en `public/cartillas/<cartilla>/repasos/<tema>.json`, y `public/cartillas/repasos.json` dice cuáles existen. Una opción puede ser solo dibujo con voz, para quien todavía no lee.

Esos archivos se generan: lo que se edita está en `docs/pedagogia/repasos/<cartilla>/<tema>.json`, y `python -X utf8 herramientas/repasos_a_json.py` lo revisa y lo pasa a la página. El revisor quita un ejercicio con dibujo inexistente, respuesta fuera de lugar, texto demasiado largo o pista que dice la respuesta, y explica por qué.

## Tareas y medición (siguiente paso, no incluido)
Al terminar, el repaso entrega por ejercicio: habilidad, si salió a la primera, fallos y si pidió pista. También entrega aciertos y total, que es lo que ya guarda `tareas_resultados`. Falta permitir este tipo de tarea en la base (migración que aplica Manuel), el botón del docente y la pantalla de resultados. Guardar el detalle por habilidad es un dato nuevo de menores, así que se revisa contra la política aprobada antes de hacerlo.

## Prueba
`npm run build` y `node scripts/pruebas/repaso.mjs`. Para medir todos los temas en un tamaño de pantalla: `node scripts/pruebas/repaso-todos.mjs 390 844 1/3` (el último número reparte los temas en partes).

El contenido es un borrador y necesita revisión docente.
