# Ficha: repaso tipo cuaderno (elegir, completar, ordenar y unir)

**Estado:** formato aprobado por Manuel (22 dic 2026) para todos los grados y materias. Los 232 temas de las 24 cartillas ya tienen su repaso, sin publicar, en la rama local `repaso-proyectar`.

**Pedido de Manuel:** juegos 2D entretenidos y muy fáciles, al estilo de las aplicaciones de idiomas, que sirvan para proyectar, para que el niño repase solo y para dejar de tarea y medir. Refuerzan lo que se estudia en los juegos 3D. La meta es cubrir todos los grados, de Transición a 5.°, y todas las materias.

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

## Tareas y medición
**Estado:** construido el 22 dic 2026 en la rama local, sin publicar.

| Quién | Qué hace |
| --- | --- |
| Docente | En su grupo, Tareas, «Dejar una tarea»: elige materia, tema y fecha, y puede dejarla en varios grupos del mismo grado. |
| Niño | La ve en su casa como cualquier tarea, responde y al terminar toca «Tarea lista». |
| Docente | En la misma pantalla ve quién la hizo y cuántas acertó a la primera en su mejor intento, por ejemplo «Ana (7 de 8)». |

- **No necesita migración:** usa `asignar_tarea_juego`, `mis_tareas_juego` y `guardar_resultado_tarea`, de la 024, con el contenido `{"motor":"repaso","items":["matematicas-3/fracciones"]}`.
- **No guarda ningún dato nuevo del niño:** solo aciertos, total y veces, como las demás tareas. El detalle por habilidad no se guarda y, si algún día se quiere, primero se revisa contra la política aprobada.
- **Sin internet:** el resultado queda en la cola del aparato y sube cuando vuelve la señal.
- El repaso no sale en «Tareas para imprimir», porque se hace en pantalla.

## Prueba
`npm run build` y `node scripts/pruebas/repaso.mjs`. Las tareas se prueban de punta a punta con `node scripts/pruebas/tareas-repaso.mjs`. Para medir todos los temas en un tamaño de pantalla: `node scripts/pruebas/repaso-todos.mjs 390 844 1/3` (el último número reparte los temas en partes).

El contenido es un borrador y necesita revisión docente.
