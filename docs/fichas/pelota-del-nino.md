# Ficha: la pelota del niño (personaje que se mueve por mapas y juegos)

Estado: **propuesta para que Manuel la apruebe** (5 dic 2026). Todavía no hay código.
Muestra: `docs/fichas/pelota-del-nino.jpg` (6 diseños en 3 momentos del rebote). Fuentes y GIF en
`fabrica-videos/visuales-ia/pelota/` (`pelota.py` en Blender, `sombra.py`, `pelotas-rebotan.gif`).

## Qué es

El niño no mueve a un personaje con pies y manos: mueve **su pelota**, que avanza rebotando por los
mapas y los juegos. Al tocar el piso se aplasta, al subir y bajar se estira un poco y siempre lleva su
sombra debajo, así se ve que no flota. Goma, Cuadrito, Postal y Renglón siguen como guías que
hablan, dan pistas y salen en los videos.

## Cómo se personaliza

- **Deporte:** fútbol, básquet, voleibol, tenis, béisbol o una pelota de colores.
- **Color:** el niño cambia el color principal (por ejemplo, el básquet morado o el fútbol azul).
- Se guarda en su perfil y lo usa en todas las cartillas. Todo se elige tocando dibujos, sin leer.

## Tecnología

- Cada diseño se renderiza en Blender a 12 cuadros con fondo transparente (WebP, unos 10 KB cada
  uno); la sombra se dibuja en el juego para que crezca o se achique con el salto.
- El color propio se aplica en el celular tiñendo el cuadro, sin descargar más dibujos.
- Sirve igual para el mapa, las plataformas y los juegos de pensar (casilla por casilla, un rebote por paso).

## Lo que Manuel decide

1. ¿Aprueba los 6 diseños y el rebote? ¿Agrega o quita algún deporte (microfútbol, tejo, rugby)?
2. ¿La pelota lleva cara (ojos y sonrisa como los personajes) o queda sin cara?
3. ¿Además del color, el niño escoge algo más (calcomanías, estela al saltar, sonido)?
