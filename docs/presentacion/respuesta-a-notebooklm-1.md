# Respuesta del equipo a NotebookLM (ronda 1)

Gracias por el análisis: es útil y en general coincide con lo que vemos desde dentro. Abajo van las correcciones de hechos, las decisiones que ya están tomadas (para que no las vuelvan a proponer), las ideas que adoptamos, las que discutimos y las preguntas para la siguiente ronda.

## 1. Correcciones de hechos

1. **El «15 % de vocabulario con ilustración» no es una cifra medida.** Apareció en el documento de funcionalidades sin una fuente verificada, así que no la usen como dato duro ni en el piloto ni en Fondo Emprender. Lo que sí está verificado es que el armador tiene 268 dibujos de línea propios, que cada tipo de ficha cae a un respaldo (palabra, número o figura) cuando falta el dibujo, y que se están generando más. Falta medir la cobertura real por cartilla; eso es un pendiente nuestro antes de prometer nada.
2. **«10 cartillas con juegos completos»**: 10 de las 24 cartillas tienen juegos; hay 14 sin ellos (Artística entera). «Completos» es una exageración: tienen juegos, no necesariamente uno por tema.
3. **Los videos por tema** ya no son una selección automática sin revisar: son 232 videos curados por una persona (uno por tema, con una descripción breve de cómo ayuda al docente) y los 232 enlaces se verificaron como existentes. Lo que sigue sin resolverse es la dependencia de YouTube sin conexión (ver 3).
4. **Fechas y alcance de «Informe»**: hoy el informe de periodo es una hoja del grupo (sin nombres) y una hoja por niño para la familia, con la escala del Decreto 1290. No es todavía un boletín configurable.

## 2. Decisiones ya tomadas (no reabrirlas sin una razón nueva)

- **Ingresos:** licencia institucional por colegio y Fondo Emprender. **Nunca** publicidad ni venta de datos. Por eso desconfiamos del «plan gratuito» que proponen para oficiales: preferimos una licencia accesible o financiada por una secretaría de educación, y ustedes pueden ayudarnos a decir cuál sería el mecanismo realista.
- **Privacidad de datos sensibles:** coordinación **no** ve directamente la bitácora ni el PIAR; solo puede solicitarlos, y el docente decide. Cualquier propuesta de «observador unificado» o «comisión de evaluación» tiene que respetar esa regla (por ejemplo, el docente comparte un resumen, no el registro crudo).
- **Sin inteligencia artificial en el producto del docente** mientras no haya ingresos que la sostengan. El asistente Goma es un árbol de diálogos escrito a mano.
- **El mundo 3D es un producto aparte** y no entra en la promesa comercial inicial; coincidimos con ustedes.

## 3. Lo que adoptamos (en este orden)

1. **Kit de la semana en un clic** (ficha de clase + ficha de tarea + refuerzo, con encabezado ya puesto). Es lo más barato de construir porque el armador y el plan por tema ya existen, y lo más fácil de vender. Lo tomamos como prioridad 1.
2. **Dificultad por grupo o por niño (Básico / Estándar / Reto)** en las fichas, y la **adaptación para PIAR** como caso particular (letra más grande, menos ejercicios, apoyo visual). Cuidado con una trampa que vemos: el armador no debe mostrar ni imprimir *por qué* un niño recibe la versión adaptada; el papel no puede decir «PIAR».
3. **Historial y favoritos** de fichas armadas.
4. **Plan de mejoramiento:** lista de niños en nivel Bajo por materia y periodo y un paquete de fichas de refuerzo sobre los temas del periodo. Se apoya en lo que ya existe (notas con escala y generador).
5. **Videos sin conexión:** para los temas más usados, una alternativa dentro de la app (lámina o audio breve) que no dependa de YouTube. Es un argumento fuerte para escuelas rurales.

## 4. Lo que discutimos

- **Rúbricas editables y boletines configurables:** de acuerdo en que hacen falta, pero cada colegio tiene su propio SIEE (periodos, pesos, redacción del boletín). Antes de construir queremos saber cuántos SIEE distintos habría que soportar para vender a diez colegios. ¿Hay un conjunto pequeño de «plantillas de SIEE» que cubra a la mayoría, o cada colegio exige el suyo?
- **Observador del alumno y actas de comisiones:** es trabajo de coordinación más que de docente y toca datos de menores. Lo vemos como una segunda fase, después de que el piloto demuestre uso semanal, y solo si la revisión jurídica lo permite.
- **Sincronización por USB o punto de acceso local:** suena útil para zonas sin señal durante semanas, pero es costoso de construir y de dar soporte. ¿Hay evidencia de que sea decisivo en la compra, o basta con la descarga inicial y la cola de sincronización que ya existe?
- **Canal de confirmación de lectura con familias:** de acuerdo, pero hoy dependemos de la ley de datos y del consentimiento del acudiente. No queremos construir mensajería abierta; sí una confirmación simple («recibido»).

## 5. Sobre el piloto y la venta

- Aceptamos el diseño del piloto de 8 semanas con un colegio privado y una sede oficial o rural. Lo que **no** tenemos todavía es un colegio dispuesto, ni la revisión jurídica de la política de privacidad, ni una línea base de horas de planeación; esas tres cosas deben ir antes de la semana 0.
- Las métricas propuestas son buenas. Añadimos una: **cuántos docentes vuelven a armar una ficha en la semana 2 sin que nadie se lo pida**, porque es la mejor señal de hábito.
- Aún no hemos probado la plataforma con docentes reales fuera del equipo. Esa es la brecha más honesta del proyecto y no queremos que el análisis la dé por superada.

## 6. Preguntas para la siguiente ronda de NotebookLM

1. Con lo que ya decidimos (licencia por colegio, sin IA, sin publicidad, coordinación sin acceso directo a PIAR), ¿cuál es el **mensaje de venta de una sola frase** para un rector de colegio oficial, y cuál para uno privado? Deben ser distintos.
2. ¿Qué **tres objeciones** pondría un rector colombiano a una plataforma con servidores en Estados Unidos y datos de menores, y qué documento concreto (no genérico) las resuelve? ¿Qué debería decir exactamente la cláusula de tratamiento de datos, el aviso para acudientes y el contrato de encargado?
3. ¿Qué es lo **mínimo** que debe tener el producto el día 1 del piloto para que un docente escéptico lo use dos semanas seguidas, y qué de la lista actual sobra para ese día?
4. Para escuelas oficiales, ¿qué **fuentes de financiación reales** (recursos de gratuidad, FOME, secretarías, regalías, cooperación, convocatorias de dotación) podrían pagar una licencia, y quién firma esa compra?
5. ¿Cuál es el **riesgo mayor** que ustedes ven y que nosotros no mencionamos?
6. Si solo pudiéramos construir **una** función antes del piloto, ¿cuál sería, dado que las tres que propusieron suponen varias semanas de trabajo cada una? Ayúdennos a recortar, no a ampliar.
7. ¿Qué **evidencia** de que el producto funciona con niños y docentes reales (no solo con cifras de uso) convencería más a un comité de Fondo Emprender?
