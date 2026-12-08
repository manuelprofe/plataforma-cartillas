# Prompts para bocetos de juegos en Google AI Studio

Cada prompt ya trae al principio un párrafo con el contexto del proyecto, para que Google haga el juego más cercano a lo que queremos.

Cómo se usa: abra AI Studio (aistudio.google.com, en la parte de crear aplicaciones), copie un prompt completo,
péguelo y juegue el boceto en el celular. Si algo no le gusta, pídale el cambio ahí mismo con sus palabras. Cuando
quede bien, mándeme el enlace para compartir o el código descargado, y Antigravity lo pasa a la plataforma con Goma,
la pelota real, el audio y el guardado del avance. Los bocetos no tienen que quedar perfectos, porque solo sirven
para decidir si la mecánica divierte y enseña.

Van en el orden del plan: primero los juegos de rebote para transición a 2.°, luego los juegos de pensar de
matemáticas para 3.° a 5.° y al final el Detective Renglón de español para 3.° a 5.°.

**Ideas de pantalla (8 dic, Manuel en Gemini):** en `docs/fichas/ideas-juegos/` está una imagen por juego, en el
mismo orden de esta lista (`1-saltar`, `2-recta-numerica`, `3-contar-rebotes`, `4-silabas`, `5-balsa` y
`6-detective-renglon`), y sirven de guía de aspecto tanto para pedir cambios en AI Studio como para que Antigravity
pase cada juego a la plataforma con ese look: hoja de cuaderno arriba con la pregunta y el parlante, paisajes del
campo colombiano con café, mangos y bambú, la pelota con cara que rebota y dice "¡bum!", y botones grandes abajo.

---

## 1. Saltar a la respuesta (transición a 2.°, matemáticas)

```
Contexto: este juego es un boceto para El Cuaderno de Goma, una plataforma escolar colombiana de cartillas digitales de preescolar a quinto que une clases, guías, juegos y el seguimiento del avance de cada niño, pensada para colegios públicos de Norte de Santander. Los niños juegan en celulares Android de gama baja, muchas veces sin internet, así que el juego debe ser liviano, funcionar sin conexión, cargar rápido y no depender de librerías pesadas ni de imágenes externas (dibuja con SVG o CSS). El mundo es un cuaderno escolar que cobra vida, con guías amables: Goma (un borrador), Cuadrito (un cuadro de papel cuadriculado), Renglón (un gusanito hecho de un renglón) y Postal; el niño avanza con su propia pelota con cara, que rebota. Los paisajes son de Colombia: valle, río, bosque y páramo de Santurbán, con objetos de aquí como sacos de café, panela, arepas, canastas de frutas y balsas de guadua. Nunca hay castigos, vidas, cronómetros que presionen, publicidad ni compras; el error se trata con calma y una pista. Todo lo que se dice en voz alta se ve en pantalla, y todo texto va en español de Colombia con frases que se unen con conectores, sin frases cortas sueltas. Escribe el código simple y ordenado, con el contenido (preguntas, palabras, números) separado en una lista al principio, porque después se pasará a la plataforma real con los dibujos definitivos hechos en Blender.

Crea un juego web para celular en vertical (390 px de ancho), solo con toques, en español de Colombia, para niños de 5 a 7 años que todavía no leen bien.

El niño mueve una pelota con cara (ojos grandes, mejillas, boca sonriente) que rebota: al tocar el piso se aplasta un poco, al subir se estira y siempre tiene una sombra debajo. Cada rebote suena "bum", un golpe grave y corto hecho con Web Audio, sin archivos de sonido.

Mecánica: arriba aparece una pregunta con dibujos y una voz la lee (usa la síntesis de voz del navegador en español), por ejemplo tres mangos más dos mangos. Abajo hay tres plataformas con números grandes. El niño toca la plataforma que cree correcta y la pelota salta rebotando hasta ella. Si acierta, suelta una estela de estrellas y pasa a la siguiente pregunta; si se equivoca, la plataforma se hunde suavemente, la pelota vuelve y una voz amable le dice que lo intente otra vez, sin castigo ni vidas. Diez preguntas de sumas y restas hasta 10, que se ponen un poco más difíciles.

Estilo: colores cálidos, paisaje de valle colombiano con montañas verdes y cielo claro, letras grandes y redondas, botones de al menos 56 px. Nada de textos largos. Al final, una pantalla de premio con la pelota rebotando contenta.
```

## 2. Recta numérica (1.° y 2.°, matemáticas)

```
Contexto: este juego es un boceto para El Cuaderno de Goma, una plataforma escolar colombiana de cartillas digitales de preescolar a quinto que une clases, guías, juegos y el seguimiento del avance de cada niño, pensada para colegios públicos de Norte de Santander. Los niños juegan en celulares Android de gama baja, muchas veces sin internet, así que el juego debe ser liviano, funcionar sin conexión, cargar rápido y no depender de librerías pesadas ni de imágenes externas (dibuja con SVG o CSS). El mundo es un cuaderno escolar que cobra vida, con guías amables: Goma (un borrador), Cuadrito (un cuadro de papel cuadriculado), Renglón (un gusanito hecho de un renglón) y Postal; el niño avanza con su propia pelota con cara, que rebota. Los paisajes son de Colombia: valle, río, bosque y páramo de Santurbán, con objetos de aquí como sacos de café, panela, arepas, canastas de frutas y balsas de guadua. Nunca hay castigos, vidas, cronómetros que presionen, publicidad ni compras; el error se trata con calma y una pista. Todo lo que se dice en voz alta se ve en pantalla, y todo texto va en español de Colombia con frases que se unen con conectores, sin frases cortas sueltas. Escribe el código simple y ordenado, con el contenido (preguntas, palabras, números) separado en una lista al principio, porque después se pasará a la plataforma real con los dibujos definitivos hechos en Blender.

Crea un juego web para celular en vertical (390 px de ancho), solo con toques, en español de Colombia, para niños de 6 a 8 años.

Hay una recta numérica dibujada como un camino de piedras del 0 al 20, en un paisaje de río colombiano. Una pelota con cara (ojos grandes, mejillas, sonrisa) está parada en una piedra y rebota con aplastado, estirado y sombra; cada rebote suena "bum" con Web Audio.

Mecánica: una voz (síntesis de voz del navegador en español) dice un reto como "estás en el 7, salta 5 hacia adelante". El niño toca la piedra donde cree que va a caer y la pelota avanza rebotando piedra por piedra mientras se cuentan en voz alta los saltos. Si cae donde el niño tocó, gana una estela de números; si no, la pelota muestra dónde cayó de verdad y repite el reto sin castigo. Mezcla saltos hacia adelante (suma) y hacia atrás (resta). Diez retos.

Estilo: colores cálidos, números grandes sobre las piedras, botones de al menos 56 px, sin textos largos. Pantalla final de premio.
```

## 3. Contar rebotes (transición y 1.°, matemáticas)

```
Contexto: este juego es un boceto para El Cuaderno de Goma, una plataforma escolar colombiana de cartillas digitales de preescolar a quinto que une clases, guías, juegos y el seguimiento del avance de cada niño, pensada para colegios públicos de Norte de Santander. Los niños juegan en celulares Android de gama baja, muchas veces sin internet, así que el juego debe ser liviano, funcionar sin conexión, cargar rápido y no depender de librerías pesadas ni de imágenes externas (dibuja con SVG o CSS). El mundo es un cuaderno escolar que cobra vida, con guías amables: Goma (un borrador), Cuadrito (un cuadro de papel cuadriculado), Renglón (un gusanito hecho de un renglón) y Postal; el niño avanza con su propia pelota con cara, que rebota. Los paisajes son de Colombia: valle, río, bosque y páramo de Santurbán, con objetos de aquí como sacos de café, panela, arepas, canastas de frutas y balsas de guadua. Nunca hay castigos, vidas, cronómetros que presionen, publicidad ni compras; el error se trata con calma y una pista. Todo lo que se dice en voz alta se ve en pantalla, y todo texto va en español de Colombia con frases que se unen con conectores, sin frases cortas sueltas. Escribe el código simple y ordenado, con el contenido (preguntas, palabras, números) separado en una lista al principio, porque después se pasará a la plataforma real con los dibujos definitivos hechos en Blender.

Crea un juego web para celular en vertical (390 px de ancho), solo con toques, en español de Colombia, para niños de 5 y 6 años.

Una pelota con cara (ojos grandes, mejillas, sonrisa) rebota en el centro de la pantalla con aplastado, estirado y sombra; cada rebote suena "bum" con Web Audio y se ve un destello en el piso.

Mecánica: la pelota rebota una cantidad de veces entre 1 y 10, despacio, y luego se queda quieta. Abajo aparecen tres botones grandes con números y con puntos dibujados como en un dado. El niño toca cuántas veces rebotó. Si acierta, la pelota celebra y suelta estrellas; si no, vuelve a rebotar despacio mientras una voz (síntesis de voz del navegador en español) cuenta en voz alta cada rebote, y luego le deja elegir otra vez. Variante en algunos turnos: el niño toca la pantalla para hacerla rebotar exactamente el número que pide la voz. Diez rondas.

Estilo: cálido, de cuaderno escolar con renglones suaves en el fondo, botones de al menos 56 px, sin textos largos. Pantalla final de premio.
```

## 4. Sílabas que rebotan (transición a 2.°, español)

```
Contexto: este juego es un boceto para El Cuaderno de Goma, una plataforma escolar colombiana de cartillas digitales de preescolar a quinto que une clases, guías, juegos y el seguimiento del avance de cada niño, pensada para colegios públicos de Norte de Santander. Los niños juegan en celulares Android de gama baja, muchas veces sin internet, así que el juego debe ser liviano, funcionar sin conexión, cargar rápido y no depender de librerías pesadas ni de imágenes externas (dibuja con SVG o CSS). El mundo es un cuaderno escolar que cobra vida, con guías amables: Goma (un borrador), Cuadrito (un cuadro de papel cuadriculado), Renglón (un gusanito hecho de un renglón) y Postal; el niño avanza con su propia pelota con cara, que rebota. Los paisajes son de Colombia: valle, río, bosque y páramo de Santurbán, con objetos de aquí como sacos de café, panela, arepas, canastas de frutas y balsas de guadua. Nunca hay castigos, vidas, cronómetros que presionen, publicidad ni compras; el error se trata con calma y una pista. Todo lo que se dice en voz alta se ve en pantalla, y todo texto va en español de Colombia con frases que se unen con conectores, sin frases cortas sueltas. Escribe el código simple y ordenado, con el contenido (preguntas, palabras, números) separado en una lista al principio, porque después se pasará a la plataforma real con los dibujos definitivos hechos en Blender.

Crea un juego web para celular en vertical (390 px de ancho), solo con toques, en español de Colombia, para niños de 5 a 7 años que están aprendiendo a leer.

Una pelota con cara (ojos grandes, mejillas, sonrisa) rebota con aplastado, estirado y sombra; cada rebote suena "bum" con Web Audio.

Mecánica: aparece el dibujo de una palabra conocida (mesa, gato, pelota, mariposa, casa, luna) y una voz (síntesis de voz del navegador en español) la dice despacio. Abajo hay bloques con sílabas desordenadas, incluida una que sobra. El niño toca las sílabas en orden y la pelota rebota sobre cada bloque, que suena con su sílaba en voz alta y sube a formar la palabra. Al completarla, la voz lee la palabra entera y la pelota celebra con una estela de letras. Si toca una sílaba equivocada, el bloque se sacude, se oye la sílaba y la pelota espera sin castigo. Diez palabras de 2, 3 y 4 sílabas.

Estilo: cálido, de cuaderno escolar, letras grandes en minúscula de imprenta, botones de al menos 56 px. Pantalla final de premio.
```

## 5. Juegos de pensar: la balsa de carga exacta (3.°, matemáticas)

```
Contexto: este juego es un boceto para El Cuaderno de Goma, una plataforma escolar colombiana de cartillas digitales de preescolar a quinto que une clases, guías, juegos y el seguimiento del avance de cada niño, pensada para colegios públicos de Norte de Santander. Los niños juegan en celulares Android de gama baja, muchas veces sin internet, así que el juego debe ser liviano, funcionar sin conexión, cargar rápido y no depender de librerías pesadas ni de imágenes externas (dibuja con SVG o CSS). El mundo es un cuaderno escolar que cobra vida, con guías amables: Goma (un borrador), Cuadrito (un cuadro de papel cuadriculado), Renglón (un gusanito hecho de un renglón) y Postal; el niño avanza con su propia pelota con cara, que rebota. Los paisajes son de Colombia: valle, río, bosque y páramo de Santurbán, con objetos de aquí como sacos de café, panela, arepas, canastas de frutas y balsas de guadua. Nunca hay castigos, vidas, cronómetros que presionen, publicidad ni compras; el error se trata con calma y una pista. Todo lo que se dice en voz alta se ve en pantalla, y todo texto va en español de Colombia con frases que se unen con conectores, sin frases cortas sueltas. Escribe el código simple y ordenado, con el contenido (preguntas, palabras, números) separado en una lista al principio, porque después se pasará a la plataforma real con los dibujos definitivos hechos en Blender.

Crea un juego web de rompecabezas para celular en vertical (390 px de ancho), en español de Colombia, para niños de 8 y 9 años.

Vista isométrica desde arriba de un tablero de casillas en un valle colombiano al atardecer, con estilo de bloques tipo voxel, luz cálida, niebla suave y faroles; nada oscuro ni de miedo. Un personaje cuadrado y simpático (un cuadrito de papel cuadriculado con ojos) se mueve una casilla por toque con flechas grandes en pantalla.

Mecánica: hay sacos de café con números (2, 3, 4, 5, 7) repartidos por el tablero. Para cruzar el río, la balsa necesita una carga exacta que muestra un letrero (por ejemplo 12). El niño empuja sacos hasta la balsa, como en un juego de empujar cajas: si la suma de la balsa llega justo al número, la balsa cruza y pasa de nivel; si se pasa, la balsa se inclina y hay que sacar un saco. Hay más sacos de los necesarios y algunos tapan el paso, así que hay que pensar cuáles usar y en qué orden. Botón de deshacer y botón de reiniciar, sin castigo. Después de 3 intentos fallidos aparece una pista. Cinco niveles que se ponen más difíciles.

Botones de al menos 56 px, textos cortos y grandes. Pantalla final de premio.
```

## 6. Detective Renglón (3.° a 5.°, español)

```
Contexto: este juego es un boceto para El Cuaderno de Goma, una plataforma escolar colombiana de cartillas digitales de preescolar a quinto que une clases, guías, juegos y el seguimiento del avance de cada niño, pensada para colegios públicos de Norte de Santander. Los niños juegan en celulares Android de gama baja, muchas veces sin internet, así que el juego debe ser liviano, funcionar sin conexión, cargar rápido y no depender de librerías pesadas ni de imágenes externas (dibuja con SVG o CSS). El mundo es un cuaderno escolar que cobra vida, con guías amables: Goma (un borrador), Cuadrito (un cuadro de papel cuadriculado), Renglón (un gusanito hecho de un renglón) y Postal; el niño avanza con su propia pelota con cara, que rebota. Los paisajes son de Colombia: valle, río, bosque y páramo de Santurbán, con objetos de aquí como sacos de café, panela, arepas, canastas de frutas y balsas de guadua. Nunca hay castigos, vidas, cronómetros que presionen, publicidad ni compras; el error se trata con calma y una pista. Todo lo que se dice en voz alta se ve en pantalla, y todo texto va en español de Colombia con frases que se unen con conectores, sin frases cortas sueltas. Escribe el código simple y ordenado, con el contenido (preguntas, palabras, números) separado en una lista al principio, porque después se pasará a la plataforma real con los dibujos definitivos hechos en Blender.

Crea un juego web para celular en vertical (390 px de ancho), solo con toques, en español de Colombia, para niños de 8 a 11 años.

El protagonista es un detective: un gusanito simpático hecho de un renglón de cuaderno, con lupa y sombrero de detective, en un pueblo colombiano cálido y colorido.

Mecánica: cada caso es un texto corto (de 4 a 6 oraciones) sobre un misterio sencillo del pueblo, por ejemplo quién se llevó las arepas de la tienda. El niño lee el texto (con botón para escucharlo con la síntesis de voz del navegador en español) y luego responde tres preguntas tocando opciones: una literal (qué pasó), una de inferencia (por qué crees que…) y una de vocabulario (qué quiere decir una palabra en ese texto). Para responder, debe tocar en el texto la frase que es la pista y esa frase se subraya con la lupa; así se aprende a buscar la evidencia. Si acierta, gana una huella para su libreta de detective; si no, la lupa le señala el párrafo donde está la pista y le deja intentar otra vez. Cinco casos que se ponen más largos y difíciles, y al final se resuelve el misterio grande del pueblo.

Estilo: cálido, de cuaderno con renglones, letra grande y clara (mínimo 18 px), botones de al menos 56 px. Pantalla final con la libreta llena de huellas.
```
