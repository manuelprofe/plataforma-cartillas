# Ficha: repaso tipo cuaderno (elegir, completar, ordenar y unir)

**Estado:** muestra para que Manuel la pruebe (22 dic 2026). Sin publicar. Rama local `repaso-proyectar`.

**Pedido de Manuel:** juegos 2D entretenidos y muy fáciles, al estilo de las aplicaciones de idiomas, que sirvan para proyectar, para que el niño repase solo y, después, para dejar de tarea y medir. Refuerzan lo que se estudia en los juegos 3D. La meta es cubrir todos los grados, de Transición a 5.°, y todas las materias.

**Muestra:** Español 3.°, tema «La oración», 10 ejercicios.

| Puerta | Dirección |
| --- | --- |
| Proyectar | `/proyectar/oracion`, tarjeta «Repaso» |
| Niño | `/repasar/espanol-3/oracion` (todavía sin botón que lleve a ella) |

## Cómo funciona
- Una pregunta corta por pantalla, con voz del aparato, dibujos y respuestas grandes en Didact Gothic.
- Cuatro tipos: elegir (máximo 4 tarjetas), completar la frase, ordenar palabras o sílabas y unir parejas.
- Cada tarjeta tiene color y dibujo fijos (sol, hoja, gota y flor), y así el grupo puede responder «la del sol».
- Si se equivoca, puede seguir intentando. Lo que costó vuelve a salir una vez al final.
- Sin reloj, sin puntaje y sin puestos. Al proyectar, el cierre dice qué conviene volver a ver con el grupo.

## Contenido aparte del motor
Cada tema es un archivo en `public/cartillas/<cartilla>/repasos/<tema>.json`, y `public/cartillas/repasos.json` dice cuáles existen. Una opción puede ser solo dibujo con voz, para quien todavía no lee.

## Tareas y medición (siguiente paso, no incluido)
Al terminar, el repaso entrega por ejercicio: habilidad, si salió a la primera, fallos y si pidió pista. También entrega aciertos y total, que es lo que ya guarda `tareas_resultados`. Falta permitir este tipo de tarea en la base (migración que aplica Manuel), el botón del docente y la pantalla de resultados. Guardar el detalle por habilidad es un dato nuevo de menores, así que se revisa contra la política aprobada antes de hacerlo.

## Prueba
`npm run build` y `node scripts/pruebas/repaso.mjs`.

El contenido es un borrador y necesita revisión docente.
