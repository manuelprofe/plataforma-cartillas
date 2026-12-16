# Ficha: Puente entre la plataforma y el juego 3D

Estado: **borrador en pausa** (16 dic 2026). Manuel dejó los juegos fuera de las prioridades inmediatas (docente, misiones, generador de guías y generador de videos), así que no se programa ni se pide su aprobación hasta cerrar esas cuatro.

## Qué hace

Deja que el niño abra el juego 3D desde la plataforma, que reciba la tarea que le asignó su profe y que sus misiones terminadas lleguen al avance del docente y del coordinador, tal como hoy llegan las de los juegos planos.

## Para quién

El profe asigna, el niño juega, el docente y el coordinador ven el avance; la familia no cambia nada.

## Cómo se usa

1. El profe deja una tarea (hoy ya existe «Dejar de tarea») y, si la misión es del juego 3D, el niño la ve en su casa con el botón de jugar.
2. El botón abre `/juego3d/` con la misión pedida; el juego entra directo a esa misión o a su edificio, con la pelota y el armario del niño.
3. Al terminar, el juego **no habla con Supabase**: escribe la misión terminada en una cola local (`pc_juego3d_cola_v1`, en el mismo origen porque se publica dentro de la plataforma), con el identificador de la misión, los errores y la autoevaluación.
4. La plataforma, al volver a abrirse o al recuperar la señal, sube esa cola con `registrar_mision` usando su cola de envíos que ya existe (`nube.ts` y `AvisoColaRegistro`), así que sin conexión también funciona.

## Qué no hace

- El juego 3D no lleva claves ni librería de base de datos, para que AI Studio siga programándolo sin tocar privacidad.
- No guarda voz ni datos del niño más allá del apodo y el progreso (regla 7).
- No cambia las calcomanías ni quita ninguna.

## Datos y base

- Hace falta una **migración 027** (la aplica Manuel) que dé de alta en `misiones` las misiones del juego 3D, generadas con un script a partir de `src/data/misiones/*.ts` del repo del juego, porque `registrar_mision` solo acepta misiones registradas.
- La cola local tiene un formato fijo y versionado (`v1`) que se documenta en el repo del juego (`CONTEXTO.md`) y en la plataforma.
- `URL_JUEGO_3D` en `src/familia/puenteJuegos.ts` pasa de `null` a `/juego3d/` cuando el build del juego se copie a `public/juego3d/`.

## Cómo sabemos que quedó bien

1. Prueba de punta a punta con Playwright: el profe asigna una misión 3D, el niño la abre a 390 px, la termina y el avance aparece en el panel del grupo y en Uso y avance del coordinador.
2. La misma prueba sin conexión: la misión se termina, queda en cola y sube al volver la señal, sin duplicarse.
3. Primera carga de la plataforma sigue bajo 2 MB (el juego 3D carga aparte).
4. `gama-baja.mjs` y la prueba de Manuel en el Android barato.

## Decisiones que necesita Manuel

- ¿Se publica el juego 3D como `/juego3d/` dentro del mismo sitio (recomendado, porque comparte origen, sesión y cola) o aparte en otro dominio?
- ¿El niño sin tarjeta (invitado) puede jugar el 3D sin que se guarde, como pasa hoy con los juegos planos?
