# Ficha corta: Taller de Cuadrito, Banda de Goma y Artística (8 dic, aprobada por Manuel)

Tres ideas que Manuel aprobó hoy como rumbo, para que las matemáticas se crucen con el arte y la música y para que Artística sea una materia digital de verdad, no un listado de manualidades sueltas. Se empieza por transición, se prueba el boceto en Google AI Studio desde el celular y, si divierte y enseña, Antigravity lo pasa a la plataforma con Goma, la pelota, el audio y el avance, mientras Blender rehace los dibujos con las referencias de Gemini.

## Qué es cada una y cómo sube por grado

| Grado | Taller de Cuadrito (mate con arte) | Banda de Goma (mate con música) | Artística (lienzo y fichas) |
| --- | --- | --- | --- |
| Transición | Completar el patrón de colores y figuras, y pintar la mitad que falta de una mariposa en espejo | Seguir el pulso con la pelota y repetir secuencias cortas de 2 a 3 golpes, al estilo "Goma dice" | Lienzo libre con colores grandes y sellos de los personajes, más fichas para colorear y un origami de dos pliegues |
| 1.° | Patrones de dos reglas (color y tamaño) y simetría en una cuadrícula pequeña | Contar golpes hasta 10 y sumar dos grupos de golpes | Dibujo guiado por pasos con figuras básicas, y fichas para recortar y armar |
| 2.° | Mosaicos con figuras planas y primeras ideas de mitad y cuarto | Compases de 2 y 3 tiempos como sumas repetidas | Pintar por números (sumas sencillas que dan el color) y origami de animales |
| 3.° | Fracciones con mosaicos (colorear 3/4 de la baldosa) y simetría de dos ejes | Compás como fracción: blancas, negras y corcheas que llenan el tiempo | Mandala simétrico en el lienzo y fichas de mandalas para imprimir |
| 4.° | Área y perímetro armando un jardín con baldosas en la cuadrícula | Secuencias que crecen (patrones numéricos en ritmo) y equivalencias de figuras musicales | Paisajes de Norte de Santander con perspectiva sencilla y origami de varias piezas |
| 5.° | Escala y planos: ampliar un dibujo al doble en cuadrícula, área de figuras compuestas | Componer un ritmo propio que cumpla una regla (suma 4 tiempos por compás) y repetirlo | Obra propia con capas y una galería del grupo que el profe proyecta, sin votos ni puntajes |

## Reglas que se cumplen

- El contenido (patrones, secuencias, fichas) va en datos, nunca dentro del código del juego, y todo se usa sin saber leer, con voz y dibujos.
- Nada de perder, vidas ni cronómetro, y en Artística ninguna obra se califica ni se compara: la obra queda guardada en el avance del niño como dibujo pequeño (sin fotos ni datos personales) y el profe solo ve que la hizo.
- Las fichas de colorear, dibujar y origami salen en PDF de una hoja carta para imprimir (alternativa análoga), y el lienzo funciona sin internet en celular y computador.
- Lo que gana el niño son estelas y sellos nuevos para su pelota y su lienzo, de modo que la recompensa invita a volver sin presionar.

## Qué falta decidir (Manuel)

1. Decidido por Manuel (8 dic): Artística es una materia propia, con sus cartillas de transición a 5.° y su puerta en "Soy estudiante", que sigue las orientaciones del MEN para educación artística y además refuerza las matemáticas (simetría, patrones, fracciones, medidas y escala).
2. Decidido por Manuel (8 dic): mostrar las obras al grupo en Proyectar es una opción que viene apagada y que el profe solo puede encender cuando la familia dio su consentimiento (se registra en la plataforma, Ley 1581 de 2012), y aun así cada obra se muestra solo si el profe la elige, sin votos ni puntajes.
3. Decidido por Manuel (8 dic): se construye desde preescolar, empezando por el lienzo de Artística de transición, y todo sale de la malla de Artística alineada con el MEN (Documento 21 de educación inicial y Orientaciones pedagógicas para la educación artística en básica) y con el pensum de la plataforma.

---

## Prompt 1 · Taller de Cuadrito (transición, matemáticas con arte)

```
Contexto: este juego es un boceto para El Cuaderno de Goma, una plataforma escolar colombiana de cartillas digitales de preescolar a quinto que une clases, guías, juegos y el seguimiento del avance de cada niño, pensada para colegios públicos de Norte de Santander. Los niños juegan en celulares Android de gama baja, muchas veces sin internet, así que el juego debe ser liviano, funcionar sin conexión, cargar rápido y no depender de librerías pesadas ni de imágenes externas (dibuja con SVG o CSS). El mundo es un cuaderno escolar que cobra vida, con guías amables: Goma (un borrador), Cuadrito (un cuadro de papel cuadriculado), Renglón (un gusanito hecho de un renglón) y Postal; el niño avanza con su propia pelota con cara, que rebota. Los paisajes son de Colombia: valle, río, bosque y páramo de Santurbán, con objetos de aquí como sacos de café, panela, arepas, canastas de frutas y balsas de guadua. Nunca hay castigos, vidas, cronómetros que presionen, publicidad ni compras; el error se trata con calma y una pista. Todo lo que se dice en voz alta se ve en pantalla, y todo texto va en español de Colombia con frases que se unen con conectores, sin frases cortas sueltas. Escribe el código simple y ordenado, con el contenido (preguntas, palabras, números) separado en una lista al principio, porque después se pasará a la plataforma real con los dibujos definitivos hechos en Blender.

Crea un juego web para celular en vertical (390 px de ancho), solo con toques, en español de Colombia, para niños de 5 y 6 años que todavía no leen. Se llama "El taller de Cuadrito": Cuadrito, un cuadro de papel cuadriculado azul con lentes redondos y corbata, es pintor y tiene un taller en una casa de bahareque con tejas de barro, rodeada de cafetales.

Tiene dos actividades que se alternan, con 8 retos en total que suben de dificultad suavemente.
1. Patrones: arriba se ve una tira de baldosas de colores y figuras (por ejemplo rojo, azul, rojo, azul, ?) y Cuadrito la lee en voz alta nombrando colores y figuras. Abajo hay tres botes de pintura grandes (mínimo 64 px) con la opción correcta y dos más; al tocar uno, el pincel pinta la baldosa que falta. Empieza con patrones AB, luego ABB y luego AABB con figuras (círculo, triángulo, cuadrado).
2. Espejo: se ve una mariposa, una flor o una hoja partida por la mitad con una línea punteada, la mitad izquierda ya pintada en una cuadrícula de 4x4 a 6x6. El niño toca casillas de la mitad derecha para pintarlas con el color elegido, y cuando la mitad derecha refleja bien la izquierda, la figura completa brilla y aletea.
Si se equivoca, la baldosa o la casilla se aclara suave y Cuadrito dice una pista con calma, por ejemplo "fíjate en el color que viene después del rojo", sin quitar nada. Al terminar cada reto el niño gana un sello (una estrella de pintura, una huella, una hoja de café) que se pega en una tira de sellos abajo, y al final Cuadrito celebra y muestra la galería de lo que pintó. Botón grande de parlante para repetir la voz, voz con speechSynthesis en es-CO, todo el texto visible acompañado de dibujo. Colores cálidos sobre fondo crema de hoja de cuaderno, dibujos en SVG.
```

## Prompt 2 · Banda de Goma (transición, matemáticas con música)

```
Contexto: este juego es un boceto para El Cuaderno de Goma, una plataforma escolar colombiana de cartillas digitales de preescolar a quinto que une clases, guías, juegos y el seguimiento del avance de cada niño, pensada para colegios públicos de Norte de Santander. Los niños juegan en celulares Android de gama baja, muchas veces sin internet, así que el juego debe ser liviano, funcionar sin conexión, cargar rápido y no depender de librerías pesadas ni de imágenes externas (dibuja con SVG o CSS). El mundo es un cuaderno escolar que cobra vida, con guías amables: Goma (un borrador), Cuadrito (un cuadro de papel cuadriculado), Renglón (un gusanito hecho de un renglón) y Postal; el niño avanza con su propia pelota con cara, que rebota. Los paisajes son de Colombia: valle, río, bosque y páramo de Santurbán, con objetos de aquí como sacos de café, panela, arepas, canastas de frutas y balsas de guadua. Nunca hay castigos, vidas, cronómetros que presionen, publicidad ni compras; el error se trata con calma y una pista. Todo lo que se dice en voz alta se ve en pantalla, y todo texto va en español de Colombia con frases que se unen con conectores, sin frases cortas sueltas. Escribe el código simple y ordenado, con el contenido (preguntas, palabras, números) separado en una lista al principio, porque después se pasará a la plataforma real con los dibujos definitivos hechos en Blender.

Crea un juego web para celular en vertical (390 px de ancho), solo con toques, en español de Colombia, para niños de 5 y 6 años que todavía no leen. Se llama "La banda de Goma": Goma, un borrador rosado con bata blanca de profe, dirige una banda en la plaza de un pueblo, y los instrumentos son de aquí: tambor (tambora), maracas, guacharaca y un tiple. El niño toca con su pelota con cara, que rebota y suena "bum" en cada golpe, hecha con Web Audio sin archivos de sonido.

Tiene tres momentos, 9 retos en total.
1. El pulso: suena un ritmo lento y estable y la pelota rebota con él; el niño toca la pantalla al mismo tiempo que el rebote. Se celebra el intento aunque no sea exacto, y se cuenta en voz alta "uno, dos, tres, cuatro".
2. Goma dice: Goma toca una secuencia de 2 golpes, después de 3 (por ejemplo tambor, tambor, maraca), con cada instrumento iluminado y nombrado; el niño la repite tocando los instrumentos, que son botones grandes de al menos 72 px con dibujo y color propio.
3. ¿Cuántos golpes?: suena una cantidad de golpes de 1 a 5 y el niño elige el número entre tres tarjetas con puntos y numeral; al acertar, la pelota rebota esa cantidad de veces sobre las tarjetas contando en voz alta.
Si se equivoca, Goma repite la secuencia más despacio y con calma, sin vidas ni puntaje. Al terminar, el niño ve a la banda completa tocar su ritmo y gana una estela nueva de notas musicales para su pelota. Botón grande de parlante para repetir, voz con speechSynthesis en es-CO, todo lo que se dice se ve escrito con dibujo. Movimiento suave y respeto a prefers-reduced-motion.
```

## Prompt 3 · Mi lienzo (transición, Artística)

```
Contexto: este juego es un boceto para El Cuaderno de Goma, una plataforma escolar colombiana de cartillas digitales de preescolar a quinto que une clases, guías, juegos y el seguimiento del avance de cada niño, pensada para colegios públicos de Norte de Santander. Los niños juegan en celulares Android de gama baja, muchas veces sin internet, así que el juego debe ser liviano, funcionar sin conexión, cargar rápido y no depender de librerías pesadas ni de imágenes externas (dibuja con SVG o CSS). El mundo es un cuaderno escolar que cobra vida, con guías amables: Goma (un borrador), Cuadrito (un cuadro de papel cuadriculado), Renglón (un gusanito hecho de un renglón) y Postal; el niño avanza con su propia pelota con cara, que rebota. Los paisajes son de Colombia: valle, río, bosque y páramo de Santurbán, con objetos de aquí como sacos de café, panela, arepas, canastas de frutas y balsas de guadua. Nunca hay castigos, vidas, cronómetros que presionen, publicidad ni compras; el error se trata con calma y una pista. Todo lo que se dice en voz alta se ve en pantalla, y todo texto va en español de Colombia con frases que se unen con conectores, sin frases cortas sueltas. Escribe el código simple y ordenado, con el contenido (preguntas, palabras, números) separado en una lista al principio, porque después se pasará a la plataforma real con los dibujos definitivos hechos en Blender.

Crea una aplicación web de dibujo para celular en vertical (390 px de ancho) que también se vea bien en computador, solo con toques o ratón, en español de Colombia, para niños de 5 y 6 años que todavía no leen. Se llama "Mi lienzo" y la acompaña Postal, una tarjeta postal amarilla con lentes y saco de lana.

1. Lienzo: una hoja blanca grande con un canvas, pincel con tres grosores (dibujos de pincel delgado, mediano y grueso, sin palabras), 12 colores en botones redondos grandes de al menos 56 px, borrador con forma de Goma, botón de deshacer y un balde para rellenar áreas cerradas.
2. Sellos: una bandeja con sellos de los personajes (un borrador rosado, un cuadrito azul, un gusanito verde, una postal amarilla, una pelota con cara) y de cosas de aquí (hoja de café, mango, arepa, sol, nube, casa de tejas, río); el niño toca un sello y luego el lienzo para ponerlo, y puede agrandarlo con dos dedos.
3. Fichas para colorear: tres dibujos de contorno en SVG (una mariposa, una casa con montañas y un sapo en el río) que se abren en el lienzo para colorear con el balde, y un botón "Imprimir" que abre la ficha en una hoja carta en blanco y negro para colorear con crayolas.
4. Origami: una guía de un perrito de dos pliegues, con cada paso en un dibujo grande, Postal que lo explica en voz alta y botones de anterior y siguiente, más la opción de imprimir la guía en una hoja.
5. Guardar: el botón con un dibujo de marco guarda la obra en el aparato (localStorage, como imagen pequeña de máximo 600 px en WebP) y la muestra en "Mi galería"; no se piden nombres ni datos, y nada se sube a internet. Nunca se califica ni se compara una obra: Postal siempre dice algo amable y concreto sobre lo que ve, por ejemplo "usaste muchos colores".
Voz con speechSynthesis en es-CO en cada botón al mantenerlo presionado, botón grande de parlante, colores cálidos y fondo crema de hoja de cuaderno. Que el trazo sea fluido en un Android barato: usa requestAnimationFrame y no redibujes todo el canvas en cada movimiento.
```
