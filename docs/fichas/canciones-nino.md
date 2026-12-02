# Ficha: canciones del niño con la letra sincronizada

**Qué hace:** el niño escucha las canciones de su cartilla con la letra en pantalla. La línea que
suena se enciende y las palabras en inglés van destacadas (decisión de Manuel: el audio tiene algo
de eco, así que nunca suena sin letra).

**Para quién:** niño (en clase o en casa). El docente ya tiene las mismas canciones en Planear y
en Proyectar.

**Cómo se usa:**
1. En el mapa, un botón redondo con una nota musical (debajo del de cambiar de jugador y de los
   de materias o tarea, si los hay). Solo aparece si la cartilla trae canciones.
2. Lista de canciones: una tarjeta grande por canción, con su dibujo y su nombre. Si la cartilla
   trae una sola, se abre directo.
3. Reproductor: la letra completa, un botón grande de cantar o pausar, "desde el inicio" y
   "despacio" (la tortuga). Tocar una línea lleva la canción a ese punto. "Volver" regresa a la
   lista y luego al mapa.

**Qué no hace:** no graba la voz del niño, no da calcomanías, no guarda nada del niño, no cuenta
cuántas veces escuchó.

**Contenido (regla 1):** `cartilla.canciones` en el `cartilla.json` de cada cartilla: `id`,
`titulo`, `icono`, `audio` y `letra` (el `canciones/<tema>.letra.json` que ya usan los materiales).
Inglés 3 trae tres: colores, números y el cuerpo. Una cartilla sin canciones no muestra el botón.

**Sin conexión (aprobado por Manuel el 1 dic):** el audio y la letra se nombran en `cartilla.json`, así que el trabajador sin
conexión los guarda con la cartilla (en inglés 3, unos 1,8 MB más, que se bajan en segundo plano
después de la primera carga; la primera carga sigue igual).

**Código:** `src/canciones/Canciones.tsx` (se carga aparte), botón en
`src/entrada/BotonesMapa.tsx`, ruta `/canciones` en `src/App.tsx`. Reusa `useCancion` y
`resaltar` de `src/materiales/Cancion.tsx`.

**Cómo sabemos que quedó bien:** `node scripts/pruebas/canciones.mjs` a 390 px: botón en el
mapa, 3 canciones, la línea se enciende al cantar, tocar una línea salta a ella, botones de 72 px
o más, sin desborde y sin errores.
