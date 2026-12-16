# Ficha: Generador de videos

Estado: **borrador** (16 dic 2026, coordinación). No se programa hasta que Manuel la apruebe. El código vive en `Documents/fabrica-videos/fabrica/`, no en este repo.

## Qué hace

Convierte un tema de una cartilla (el mismo dato que ya usan las guías) en un capítulo de video corto: guion, voces, escenas con los títeres, subtítulos, Short vertical y revisión en la Mesa de montaje antes de salir. Hoy esto existe solo para nueve capítulos de matemáticas de transición escritos a mano.

## Para quién

El docente, que proyecta el video como apertura de clase; el niño y su familia, que lo ven en el canal; y Manuel, que aprueba cada video en la Mesa.

## Cómo se usa

1. Manuel elige el tema (cartilla y unidad) y la fórmula aprobada (intro animada que plantea el problema más desarrollo en 2D).
2. El generador arma el guion a partir de los datos del tema (vocabulario, objetivo, el «viene de» y «prepara para»), sin inventar contenido pedagógico: lo propone Gemini y lo valida un docente.
3. `fabricar.py <cap> --costo` dice cuántos créditos de voz gastará; solo con permiso de Manuel se piden las voces.
4. La Mesa de montaje muestra el capítulo; **ningún video sale sin la aprobación de Manuel**.

## Qué no hace

- No gasta créditos de ElevenLabs por su cuenta ni repite voces ya pagadas.
- No publica en YouTube; deja el archivo en `para-subir/`.
- No usa los nombres prohibidos ni voces que imiten personajes famosos.

## Datos y base

Lee `public/cartillas/<cartilla>/materiales/` y el pensum; no toca la base de datos ni la plataforma.

## Cómo sabemos que quedó bien

1. Un capítulo de otra materia y otro grado se genera de punta a punta, además de los de números.
2. Cada capítulo pasa la revisión automática (−14 LUFS, subtítulos sincronizados, BIEN o REVISAR) y la aprobación de Manuel en la Mesa.
3. El peso y la duración sirven para proyectar con mala conexión (descarga previa).

## Decisiones que necesita Manuel

- ¿Se aprueba la fórmula de intro animada más desarrollo en 2D, y el capítulo 2 (versión calmada v3) como patrón?
- ¿Con qué tema y grado se prueba el segundo capítulo del generador?
- ¿Cuántos créditos de ElevenLabs al mes se destinan a videos?
