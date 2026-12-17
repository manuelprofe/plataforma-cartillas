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
