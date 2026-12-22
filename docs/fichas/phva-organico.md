# Ficha: PHVA orgánico, avisos, juegos para proyectar e indicadores

**Origen:** documento de Manuel `phva-organico-y-juegos-proyectables.md` (17 dic 2026). Se construye por partes, en la rama `phva-organico`, y cada parte se prueba antes de seguir con la otra.

## Parte 1: cierre de un toque en Hoy (hecha, sin publicar)

**Qué hace:** cuando la última clase de un tema ya pasó, Hoy pregunta «¿Cómo quedó este tema?» con Listo, A medias y No se dio. Con las dos últimas ofrece mover la clase al siguiente día libre, y todo se puede deshacer.

**Reglas:**

- Pregunta por un solo tema a la vez, el más reciente, y nunca por clases de hace más de 21 días.
- Si la clase es hoy, espera a que termine el bloque del horario; sin horario, espera al mediodía.
- Los días de clase salen del horario del docente, si no hay, de las fechas que ya tiene el plan, y si tampoco hay, de lunes a viernes. Se saltan los festivos y los días que ya tienen clase de ese grupo.
- «A medias» con una sola clase suma la segunda; en los demás casos cambia de día la última clase.
- Si responde «Ahora no», queda anotado y no se vuelve a preguntar por esa fecha.

**Datos:** el cierre va en `planes_tema.ajustes.cierre` (`como` y `fecha`), una columna que existe desde la migración 002, así que no necesita migración. Sin señal, el cambio queda en `pc_cola_planes_v1` y sube solo.

**Qué no hace:** no muestra datos de estudiantes, no corre en cadena las clases siguientes y no conoce las vacaciones del colegio.

**Cómo se prueba:** `npm run build` y `node scripts/pruebas/cierre-tema.mjs`.

## Partes que siguen

1. Avisos en Armar ficha: máximo uno por pantalla, textos de 10 palabras o menos, descanso de 7 días si se ignoran dos veces y nada sobre estudiantes mientras se proyecta.
2. Juegos para proyectar: primero Ruleta, Bingo y Memoria. Semáforo y El Intruso necesitan contenido revisado.
3. Nivelación entre periodos y cruce multigrado.
4. Indicadores del administrador, después de confirmar que la política de privacidad aprobada los cubre.

## Juegos para proyectar (hechos el 22 de diciembre, sin publicar)

**Qué hacen:** en el menú de cada tema de Proyectar aparecen hasta tres juegos para el salón completo, que se arman solos con las palabras de la cartilla. La Ruleta de retos pone a todos a actuar, decir o dibujar en el aire una palabra. El Bingo saca bolas con dibujo y voz, y trae cartones para imprimir. La Memoria gigante numera las cartas para que el salón diga dos números.

**Reglas:** si un tema no tiene palabras suficientes, el juego usa las del periodo o no se ofrece. Una vez abierto, el juego sigue sin internet. No hay puestos ni perdedores, y el tiempo de los retos es opcional.

**Cómo se prueba:** `npm run build` y `node scripts/pruebas/juegos-proyectables.mjs`.

## Estado al 17 de diciembre (por dónde seguir)

Todo vive en la rama local `phva-organico` (carpeta `Documentos\plataforma-phva`), sin subir ni publicar.

**Hecho y probado**
- Cierre de un toque. Al mover una clase se corren las siguientes hasta el primer día libre (esto reemplaza la regla anterior de no correrlas). Prueba: `cierre-tema.mjs`.
- Avisos con descansos en Armar ficha, Juegos y Mi mes, y láminas cuando el video no tiene internet. Prueba: `avisos.mjs` (cubre Armar ficha y Mi mes; faltan por probar el de Juegos, el de pocos dibujos y el del video).

**A medias: mejora visual de los juegos (pedido de Manuel, 17 dic)**
- Listo: 17 portadas hechas en Blender (`herramientas/blender/portadas_juegos.py`) en `public/marca/juegos/portadas/`, con el nombre de cada plantilla. Falta revisarlas a la vista y ninguna pantalla las usa todavía.
- Falta cambiar los emojis de los botones de `src/juegos` (bocina, micrófono, teclado, flechas, cerrar, reiniciar) por íconos Phosphor, iguales en todos los juegos.
- Falta una barra en `src/sala/Jugar.tsx`: Salir, Repetir y Pantalla completa. Plataformas ya trae su propio botón de repetir.
- Falta la botonera de Proyectar: botones con relieve y, en celular, las flechas en una sola fila. Además, a 390 px se cortan las palabras de las láminas (`.deck__palabra`) y los títulos (`.deck__titulo`).
- Falta Armar un juego: portada en cada tipo y barra fija abajo con Guardar y la cuenta de palabras.
- Saltar se ve vacío en pantalla ancha (fondo verde plano).
- Para ver todo de una vez: `scripts/pruebas/capturas-juegos.mjs`.

**Después**
1. Juegos proyectables que faltan: Secuencia y Carrera; El Intruso y Semáforo con contenido revisado.
2. Palabras que más costaron en un juego, para practicarlas en Armar ficha.
3. Cruce multigrado y refuerzo desde Grupo.
4. Indicadores del administrador, solo si la política de privacidad aprobada los cubre.
