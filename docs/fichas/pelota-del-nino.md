# Ficha: la pelota del niño (personaje que se mueve por mapas y juegos)

Estado: **aprobada por Manuel** (5 dic 2026, versión 2). Voz: prueba hecha el 6 dic (flujo de ElevenLabs "Voz de la pelota (prueba)"); **Manuel escogió a Blackie** (`iFhPOZcajR7W3sDL39qJ`). Todavía no hay código.
Muestra: `docs/fichas/pelota-del-nino.jpg` (6 diseños en 3 momentos del rebote). Fuentes y GIF en
`fabrica-videos/visuales-ia/pelota/` (`pelota.py` en Blender, `sombra.py`, `estelas.py`; muestras `pelotas-rebotan.gif`, `estelas.mp4` con sonido).

## Qué es

El niño no mueve a un personaje con pies y manos: mueve **su pelota**, que avanza rebotando por los
mapas y los juegos. Al tocar el piso se aplasta, al subir y bajar se estira un poco y siempre lleva su
sombra debajo, así se ve que no flota. Goma, Cuadrito, Postal y Renglón siguen como guías que
hablan, dan pistas y salen en los videos.

## Cara y voz

- La pelota tiene cara como los personajes: ojos grandes con brillo, cejas en relieve del color de la
  pelota, mejillas y boca abierta cálida. La cara mira siempre al frente y la pelota gira debajo.
- **Sin accesorios** (nada de sombrero, bufanda ni ropa): decisión de Manuel.
- Tiene **voz de niño** y hace preguntas en voz alta ("¿Cuántos sacos faltan?", "¿Me ayudas a contar?").
  Propuesta: una voz infantil en ElevenLabs para las frases fijas y Kokoro para borradores. No se
  genera ninguna voz sin el permiso de Manuel.

## Cómo se personaliza

- **Deporte:** fútbol, básquet, voleibol, tenis, béisbol o una pelota de colores.
- **Estelas que se desbloquean** al completar misiones: números, signos (+ − × ÷ =) y útiles del
  salón (lápiz, regla, libros, crayola, estrella, escuadra). Después: letras, figuras geométricas, notas musicales.
- **Sonido:** cada rebote suena "bum" (golpe grave y corto, hecho por código, sin derechos de terceros).
- Se guarda en su perfil y lo usa en todas las cartillas. Todo se elige tocando dibujos, sin leer.

## Tecnología

- Cada diseño se renderiza en Blender a 12 cuadros con fondo transparente (WebP, unos 10 KB cada
  uno); la sombra se dibuja en el juego para que crezca o se achique con el salto.
- Las estelas se dibujan en el juego (texto y emojis del sistema), sin descargar imágenes.
- Sirve igual para el mapa, las plataformas y los juegos de pensar (casilla por casilla, un rebote por paso).

## Lo que Manuel decide

Ya decidido: cara sí, voz de niño sí, sin accesorios, estelas desbloqueables y "bum" al rebotar.

1. ¿Aprueba esta versión (cara, estelas y sonido)?
2. ¿Puedo generar en ElevenLabs 3 frases de prueba con una voz de niño (unos 150 de los 40.000 créditos del mes) para que escoja la voz?

## Prueba de voz (6 dic)

Tres voces infantiles latinoamericanas, una frase cada una (dos tomas por frase, unos 300 créditos):
Fruna (2CGcaXd1E04jesxY7nfq, "¡Hola! Soy tu pelota..."), Charlee (cQIBhnciTWugZAxX52uW, "¿Cuántos sacos de
café faltan...?") y Blackie (iFhPOZcajR7W3sDL39qJ, "¡Bum, bum, bum! ¡Lo logramos!..."). **Elegida: Blackie** (6 dic). Pedir siempre de una toma (generations_count 1).
