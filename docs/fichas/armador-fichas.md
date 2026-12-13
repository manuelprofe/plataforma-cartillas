# Ficha: Armador de fichas imprimibles

**Estado:** aprobada por Manuel el 13 dic 2026. Letra de los trazos: Andika, la misma de la plataforma (Manuel la eligió porque ya tiene bien la forma de la a, la i, la e y las demás).

**Qué hace:** el docente arma una ficha de trabajo para imprimir eligiendo un tema del pensum, un tipo de ficha y
unas pocas opciones, mientras ve la hoja en vivo, y la baja en PDF o la imprime en hoja carta. Es el tercer armador
del profe, junto al de planeaciones y al de juegos (idea de Manuel del 12 dic, inspirada en generadores de fichas).

**Para quién:** docente de transición a 5.° en las cuatro materias, y también la familia más adelante si Manuel lo pide.

**Cómo se usa:**
1. Desde un tema (Cartillas o Biblioteca, "Fichas del tema") o desde Más, "Armar una ficha".
2. Elige el tipo de ficha (lista abajo); el contenido sale del tema (números, sílabas, vocabulario), pero el profe
   puede cambiarlo.
3. Ajusta las opciones del tipo (rango, cantidad de ejercicios, dificultad, orientación, con o sin dibujos, renglón
   libre) y la tinta: "Ahorrar tinta" viene marcado, porque en los colegios públicos casi siempre se imprime en blanco
   y negro.
4. Ve la hoja en vivo (en celular, en una pestaña aparte) y toca Imprimir, Descargar PDF o "Otra igual con números
   nuevos".
5. Opcional: "Una por niño" saca una hoja con el apodo de cada niño del grupo, o "Hoja de respuestas" para el profe.

**Tipos de ficha (por etapas, la primera en negrilla):**
- *Matemáticas:* **trazar números**, **contar y escribir cuántos**, **sumas y restas** (en horizontal, en columna
  con o sin llevar, con dibujos para los pequeños), **secuencias numéricas** (completar la serie, de 2 en 2, de 5 en
  5, de 10 en 10, hacia atrás), multiplicaciones y tablas, divisiones exactas y con residuo, mayor, menor e igual,
  valor posicional (unidades, decenas y centenas), la recta numérica, el reloj, monedas y billetes colombianos,
  problemas cortos con dibujo, figuras y simetría, y patrones de colores y formas.
- *Español:* **trazar letras y vocales**, **unir el dibujo con su sílaba inicial**, completar la palabra, armar
  palabras con sílabas, sopa de letras y crucigrama del tema, ordenar la oración, leer y dibujar, y comprensión de un
  cuento corto con preguntas de dibujo o de marcar.
- *Inglés:* **vocabulario con dibujo** (trazar y unir), colorear según la orden en inglés ("color the apple red"),
  escuchar y marcar con el audio en la pantalla del profe, completar la frase y la tarjeta para recortar (flashcards).
- *Artística:* **dibujar con guía** (cuadrícula para copiar, terminar la otra mitad simétrica, punto a punto),
  **colorear** (por números o libre con los personajes y paisajes de Norte de Santander), recortar y armar (máscaras,
  títeres de dedo y plegados) y mezcla de colores.
- *Pasatiempos para todas las materias:* sopa de letras y crucigrama con las palabras del tema (también en inglés),
  laberinto con los personajes, encontrar las diferencias, mensaje secreto con código de dibujos, sudoku de dibujos
  o números (4×4 para los pequeños), pinta según el resultado, pirámide y cuadro mágico de sumas, adivinanzas con
  dibujo, ordenar la historia en viñetas, une los puntos, bingo y dominó para recortar, tangram y mandalas.
- *Para todas:* autoevaluación con caritas al pie y certificado o diploma del tema.

**Imágenes:** casi todo se dibuja solo (números, letras, cuadrículas, sopas y crucigramas). Las imágenes las genera
Manuel en Gemini en blanco y negro con un mismo estilo (lista de prompts en un .md aparte): objetos del vocabulario
de cada tema, los personajes en pocas poses y láminas para colorear de los paisajes.

**Qué no hace:** no guarda datos nuevos de los niños (el apodo sale del grupo y no se guarda la hoja), no usa
emojis ni imágenes de internet sino nuestros personajes y dibujos, y no pone nota.

**Datos y base:** sin migración. Los tipos de ficha son plantillas en código y el contenido sale de los
`pensum.json` y de los paquetes de cada cartilla, de modo que se cumple la regla de contenido separado del motor.
Más adelante, si Manuel lo pide, "Mis fichas" podría guardarse en la nube de creaciones que ya existe.

**Cómo sabemos que quedó bien:**
- A 390 px se arma una ficha de sumas en menos de cinco toques y la vista previa cabe sin desbordes.
- El PDF sale en una hoja carta y se lee bien impreso en blanco y negro.
- El trazo de números y letras sigue la dirección correcta de escritura, con la letra Andika punteada.
- La página del armador pesa poco y funciona sin internet una vez abierta.
