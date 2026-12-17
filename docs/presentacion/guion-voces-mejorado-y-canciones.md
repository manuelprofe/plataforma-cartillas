# Guion de voces mejorado, prompts de producción y cancionero de Transición (Matemáticas 0, Español 0 e Inglés 0)

Revisión integral de `guion-de-voces-para-notebooklm.md` (667 frases) orientada a **no desperdiciar créditos de síntesis de voz**, mejorar la naturalidad para niños de 5 a 7 años en Colombia, optimizar la entonación TTS y dotar a cada tema de Transición de su propia canción corta para el aula.

---

## 1. Los 5 problemas críticos detectados (revisar antes de grabar)

1. **239 frases en español asignadas a voces en inglés (riesgo alto de pérdida de créditos):**
   - En `matematicas-0` (78 líneas) y `espanol-0` (161 líneas), las subsecciones tituladas *«Vocabulario y frases en inglés»* contienen **texto 100 % en español** (*«Cinco mangos.»*, *«Arroz con leche, me quiero casar.»*, *«El gato está debajo de la silla.»*), pero están asignadas a voces estadounidenses (`Clover`, `Kyle`, `Emma`, `Wren`, `Clamon`, `Jesse`, `Zoe`, `Lisa`).
   - **Acción:** Reasignarlas a las 7 voces en español (`Betty`, `La Profe Karen`, `Hellen`, `Charlee`, `Jorge`, `Alejandra`, `Jhenny`) antes de sintetizar.
2. **Frases de sistema duplicadas en las 3 cartillas:**
   - Al menos una docena de frases idénticas se repiten en `matematicas-0`, `espanol-0` e `ingles-0` (ej. *«Goma necesita un descanso...»*, *«Goma sumó tu avance»*, *«Esas no son, pero prueba otra vez con calma»*, *«¡Hola! Soy Coco.»*, *«¡Hola! Vamos al cuaderno»*, *«¿Te equivocaste? ¡No pasa nada!...»*).
   - **Acción:** Generarlas **una sola vez** como audios compartidos y enlazarlos por ID.
3. **Mezcla de inglés dentro de frases en español en `ingles-0`:**
   - Hay frases asignadas a voces en español (`Kate 7`, `Blackie`, `El Abuelo Charlie`, `Natalia`, `Thorthugo`, `Winki`) que mezclan palabras en inglés: *«Ball, ball... ¿jugamos?»*, *«Con mi nose huelo las frutas...»*, *«¡Five!, cinco garzas: One, two, three, four, five...»*, *«¡Tired!, sí, tired...»*.
   - **Acción:** Si el motor de voz es monolingüe, pronunciará las palabras en inglés como se leen en español (*«bal»*, *«nose»*, *«fibe»*). Se debe usar voz multilingüe con etiqueta de idioma, o dividir el clip (la palabra en inglés con voz US + la frase en español con voz CO).
4. **Trampas de síntesis TTS y un error de tono infantil:**
   - **Placeholder sin resolver:** `matematicas-0 #61` dice *«Todavía no, así que busca el {n}.»* (una voz TTS leería *«llave ene»*).
   - **Tono inadecuado:** `ingles-0 #138` dice *«y ahora la dejo descansar en paz»* (expresión fúnebre para niños de 5 años; cambiar a *«descansar tranquila»*).
   - **Onomatopeyas y dígitos:** *«Hooola...»* (4 veces) suele ser mal pronunciado por TTS; `página 2` / `página 3` / `Page 3` conviene escribirlos en letras (`página dos`, `página tres`, `Page three`); `¡Pua, pua, pua!, soy Pua` carece de tilde (`Púa`); y 31 frases carecen de punto final o tienen signos mal cerrados (*«¡La página está llena!, y...»*).
5. **Inconsistencia en el inventario de voces:**
   - Aparece `Lulu (Nube)` en los 3 cuadernos (*«¡Hola! Soy Nube.»*), pero Nube no figura en la sección inicial *«Voces (cómo se reparten)»*.
   - `¡Hola! Soy Cuadrito...` usa `La Profe Karen` y `¡Hola!, soy Renglón...` usa `Alejandra`: conviene documentarlo explícitamente en la cabecera de voces para evitar confusiones en futuras grabaciones.

---

## 2. Prompts mejorados (listos para usar)

### 2.1 Prompt mejorado para revisión editorial de guiones (para próximas cartillas: 1.° a 5.°)

```text
Eres un editor experto en español colombiano, inglés como lengua extranjera (US) y producción de audio TTS para educación primaria (niños de [EDAD] años, grado [GRADO]).

Revisa la tabla completa de frases (# | Texto | Voz) y entrega únicamente las filas que requieran ajuste en una tabla con: «#», «Texto original», «Texto corregido», «Voz sugerida» y «Motivo».

CRITERIOS OBLIGATORIOS:
1. Coherencia idioma-voz: Verifica que TODA frase en español tenga asignada una voz en español y TODA frase en inglés una voz estadounidense. Marca de inmediato cualquier cruce.
2. Preparación para síntesis TTS:
   - Convierte dígitos, abreviaturas y símbolos a palabras escritas (ej. "página 2" -> "página dos").
   - Elimina variables sin resolver (ej. "{n}") o propón líneas fijas por valor.
   - Corrige alargamientos artificiales ("Hooola") por pausas naturales con comas o puntos ("Hola, soy...").
   - Asegura apertura y cierre de signos (¿?, ¡!) y punto final en toda oración para garantizar entonación descendente limpia.
3. Mezcla bilingüe: Señala cualquier palabra en inglés incrustada en una frase en español y propón separarla en dos clips o marcarla con etiqueta de idioma.
4. Naturalidad y edad: Sustituye giros rígidos o de texto escrito ("el cual está", "de modo que", "pues") por expresiones orales cálidas y cotidianas en Colombia.
5. Variedad y no repetición: Marca frases duplicadas idénticas entre módulos para grabarlas una sola vez, y propón 2 o 3 variantes para consignas repetitivas ("Escucha y toca...", "Gira dos cartas...").
6. Seguridad y tono: Elimina expresiones ambiguas o inadecuadas para la infancia (ej. "descansar en paz").

Al final, resume los 5 problemas principales y lista las frases duplicadas que se pueden reutilizar.
```

### 2.2 Prompt de dirección de síntesis TTS (para configurar la voz antes de generar)

```text
Contexto: Audios educativos para la plataforma colombiana "El Cuaderno de Goma" (niños de 5 a 7 años en salón de clase, reproducidos en parlantes pequeños o celulares Android sencillos).

Reglas globales de locución:
- Acento: español colombiano neutro y cálido (para voces en español) o inglés estadounidense estándar claro y pausado (para voces en inglés).
- Ritmo: 125–135 palabras por minuto. Dejar 300 ms de silencio limpio al inicio y al final de cada clip para evitar cortes en dispositivos de gama baja.
- Articulación: pronunciar con claridad las consonantes finales (-s, -r, -l, -d) sin exagerar ni sonar robótico.
- Tono por rol:
  * Personajes (Goma, Postal, Tito, Púa, Abu, Nuez, Caro, Rayo, Nube): expresivos, cercanos y coherentes con su personalidad, sin voces chillonas.
  * Consignas y ayudas (Profe Karen, Alejandra, Hellen, Jhenny, Charlee, Jorge): voz serena, firme y amable de docente en el aula.
  * Vocabulario en inglés (Emma, Zoe, Clover, Kyle, Clamon, Jesse, Lisa, Wren): pronunciación nítida para principiantes, dejando énfasis claro en la palabra clave.
  * Niños (Leo, Fruna): entusiasmo natural, sin gritos.
```

---

## 3. Diálogos mejorados y correcciones específicas

### 3.1 Correcciones urgentes (puntuación, TTS, tono y variables)

| Cuaderno / Sección | # | Texto original | Texto mejorado | Voz | Motivo |
|---|---|---|---|---|---|
| `matematicas-0` (Esp) | 61 | Todavía no, así que busca el {n}. | Todavía no. Mira bien y busca el número que te pedí. | Jorge | Variable `{n}` sin resolver rompería el audio TTS; si se usa número específico, generar 10 clips (`uno` al `diez`). |
| `matematicas-0` (Esp) | 24 | Esas no son, pero prueba otra vez con calma | Esas no son, pero prueba otra vez con calma. | Alejandra | Falta punto final (cierra la entonación en TTS). *(Igual en `espanol-0 #20` e `ingles-0 #23`).* |
| `matematicas-0` (Esp) | 33 | Goma necesita un descanso, así que busca tu tarjeta o pídele ayuda a un adulto | Goma necesita un descanso. Busca tu tarjeta o pídele ayuda a un adulto. | Charlee | Falta punto final y mejora fluidez oral. *(Igual en `espanol-0 #49` e `ingles-0 #52`).* |
| `matematicas-0` (Esp) | 34 | Goma necesita un descanso, por eso pídele ayuda a tu profe | Goma necesita un descanso, por eso pídele ayuda a tu profe. | Betty (Goma) | Falta punto final. *(Igual en `espanol-0 #50` e `ingles-0 #53`).* |
| `matematicas-0` (Esp) | 35 | Goma sumó tu avance | Goma sumó tu avance. | La Profe Karen | Falta punto final. *(Igual en `espanol-0 #51` e `ingles-0 #54`).* |
| `matematicas-0` (Esp) | 60 | Toca tus tres dibujos | Toca tus tres dibujos. | Jhenny | Falta punto final. *(Igual en `espanol-0 #78` e `ingles-0 #96`).* |
| `matematicas-0` (Esp) | 77 | ¡Hola! Vamos al cuaderno | ¡Hola! Vamos al cuaderno. | Betty (Goma) | Falta punto final. *(Igual en `espanol-0 #87` e `ingles-0 #116`).* |
| `matematicas-0` (Esp) | 84 | ¡La página está llena!, y la página 2 se abre muy pronto, ¡te esperamos! | ¡La página está llena! La página dos se abre muy pronto, ¡te esperamos! | Betty (Goma) | Quitar coma tras `¡...!` y pasar dígito `2` a `dos`. *(Igual en `espanol-0 #96`).* |
| `matematicas-0` (Esp) | 38 | Hooola... Soy Caro, voy despacito, despacito... y se me perdió un dibujo de mi cuaderno. | Hola, soy Caro. Voy despacito, despacito... y se me perdió un dibujo de mi cuaderno. | Natalia (Caro) | `Hooola` suele leerse mal en TTS; se reemplaza por pausa natural. *(Aplicar igual a `espanol-0 #57`, `ingles-0 #60` y `#61`).* |
| `matematicas-0` (Esp) | 1–4 | ...pero siempre llego tarde... / ...y hoy se me perdió... | Pero siempre llego tarde: ¡nunca sé si voy cerca o lejos! | Isaak / Abu / Nuez / Púa | Quitar `...` al inicio de las 11 frases que empiezan así; el silencio inicial confunde a algunos TTS. |
| `ingles-0` (Esp) | 89 | See you soon! Page 3 is coming. | See you soon! Page three is coming. | Winki (Postal) | Pasar `3` a `three` y mover esta línea a la tabla de **inglés**. |
| `ingles-0` (Esp) | 107 | ¡El puente se abrió! Pero la página 3 todavía no está lista: pronto. | ¡El puente se abrió! Pero la página tres todavía no está lista. ¡Espérala pronto! | Betty (Goma) | Pasar `3` a `tres` y cerrar la idea con tono natural para niños. |
| `ingles-0` (Esp) | 112 | ¡Hey, soy Tito! Estoy sembrando matas junto al maizal y quiero pintar el letrero. | ¡Hola, soy Tito! Estoy sembrando matas junto al maizal y quiero pintar el letrero. | Thorthugo (Tito) | Evitar anglicismo *Hey* en voz en español. |
| `ingles-0` (Esp) | 123 | ¡La página está llena! Postal voltea la hoja y aparece la página 2. | ¡La página está llena! Postal voltea la hoja y aparece la página dos. | Betty (Goma) | Pasar `2` a `dos`. |
| `ingles-0` (Esp) | 132 | ¡Pua, pua, pua!, soy Pua, la artista del platanal... | ¡Púa, púa, púa! Soy Púa, la artista del platanal... | Blackie (Púa) | Corregir tildes faltantes (`Púa`) para evitar pronunciación errónea. |
| `ingles-0` (Esp) | 138 | ¡Tired!, sí, tired, y ahora la dejo descansar en paz. | ¡Tired! Sí, tired, y ahora la dejo descansar tranquila. | Natalia (Caro) | **Crítico de tono:** *«descansar en paz»* suena fúnebre para niños de 5 años. |

### 3.2 Naturalidad oral (reemplazar conectores rígidos por español colombiano cotidiano)

| Cuaderno | # | Texto original | Texto mejorado (más oral y cercano) |
|---|---|---|---|
| `matematicas-0` | 2 | ...y hoy se me perdió el color rojo, el cual está más adelante, así que búscalo con calma. | Hoy se me perdió el color rojo. Está más adelante, así que búscalo con calma. |
| `matematicas-0` | 14 | Creo que la guardé dentro de la caja, de modo que búscala por este camino, ¿sí? | Creo que la guardé dentro de la caja. Búscala por este camino, ¿sí? |
| `matematicas-0` | 28 | Estamos en el valle del río, de modo que cuenta los mangos con cuidado porque cada puerta te pregunta. | Estamos en el valle del río. Cuenta los mangos con cuidado porque cada puerta te va a preguntar. |
| `matematicas-0` | 51 | Mmm, ese es otro color, pero los sabios también se equivocan, de modo que busca el rojo con calma. | Mmm, ese es otro color, pero los sabios también se equivocan. Busca el rojo con calma. |
| `matematicas-0` | 70 | ¡Ese es, pues el pájaro está arriba! ¡Gracias! | ¡Ese es! El pájaro está arriba. ¡Gracias! |
| `matematicas-0` | 96 | ¡Uy, esa no, pues ahí la pelota no está dentro! Mira otra vez, sin afán. | ¡Uy, esa no! Ahí no está la pelota. Mira otra vez, sin afán. |
| `ingles-0` | 19 | Cuenta las estrellas y dilo en inglés, ¡pues cada intento cuenta! | Cuenta las estrellas y dilo en inglés, ¡que cada intento cuenta! |

### 3.3 Alternativas para romper la monotonía en consignas repetitivas

En `ingles-0` hay 12 frases seguidas con *«Escucha y toca...»* y 4 con *«Gira dos cartas...»* en la misma voz (`Winki / Postal`). Alternar estas variantes mantiene la atención en el salón:

- En lugar de repetir siempre *«Escucha y toca [X]»*:
  - *«Pon mucha atención y toca [X].»*
  - *«¿Cuál escuchaste? Toca [X].»*
  - *«Escucha con calma y señala [X].»*
- En lugar de repetir siempre *«Gira dos cartas: busca [X]»*:
  - *«Voltea dos cartas y encuentra las parejas de [X].»*
  - *«¡A buscar parejas! Gira dos cartas de [X].»*

### 3.4 Tratamiento de frases mixtas (español + inglés) en `ingles-0`

Para los 18+ diálogos de personajes que mezclan inglés y español (ej. `#9 Ball, ball... ¿jugamos?`, `#15 Clay, clay...`, `#17 Con mi nose...`, `#46 Five, five...`, `#55 Good morning...`, `#56 Green, green...`, `#70 It's green`, `#73 I am happy`, `#104 ¡Ball! ¡Mi ball!`, `#109 ¡Five!... One, two, three, four, five...`, `#135 ¡Red! ¡Mi sombrero es red!`):
- **Opción A (recomendada):** Grabar la palabra en inglés con una de las 8 voces estadounidenses y unirla en edición con la parte en español grabada por el personaje.
- **Opción B (si el motor lo soporta):** Usar etiquetas SSML `<lang xml:lang="en-US">...</lang>` dentro del guion antes de enviar a síntesis.

---

## 4. Canciones originales para todos los temas de Transición

Canciones cortas (2 a 3 estrofas), con ritmo claro de ronda infantil, pensadas para cantar con palmas y proyectar en **Proyectar** (máximo 45–60 segundos por canción).

---

### A. Matemáticas 0 — *El cuaderno de Cuadrito* (13 canciones)

#### 1. `matematicas-0/espacio` · Dónde está
> Arriba va el pájaro, abajo el ratón,  
> dentro de la caja guardo mi balón.  
> Fuera de la casa salta el caracol,  
> ¡mira bien los lados y encuentra el color!  
> *(Coro)* Arriba, abajo, dentro y afuera,  
> con Cuadrito aprendo de mil maneras.

#### 2. `matematicas-0/agrupar` · Comparar y agrupar
> Las piedras rojas van en un montón,  
> las azules juntas en otro rincón.  
> Grandes con grandes, pequeñas aquí,  
> si las comparamos, ¡todo es más fácil así!

#### 3. `matematicas-0/numeros` · Los números del 1 al 10
> Uno, dos, tres, cuento con los pies;  
> cuatro, cinco, seis, ¡mira qué bien ves!  
> Siete, ocho, nueve, la lluvia ya llueve;  
> y al llegar al diez, ¡empezamos otra vez!

#### 4. `matematicas-0/cuantos` · Cuántos hay
> Miro la canasta, ¿cuántos mangos ves?  
> Señalo con el dedo: uno, dos y tres.  
> No me paso de largo, cuento despacito,  
> ¡el último número me dice el totalito!

#### 5. `matematicas-0/comparar` · Más, menos y en fila
> En esta fila hay muchos, en la otra hay poquitos,  
> vamos a ordenarlos de chicos a grandotes.  
> ¿Quién tiene más estrellas? ¿Quién tiene menos hoy?  
> ¡Poniéndolos en fila la respuesta ya la doy!

#### 6. `matematicas-0/formas` · Formas que me rodean
> Redondo es el círculo como el gran sol,  
> cuatro lados iguales tiene el cuadrado hoy.  
> Tres puntas el triángulo, ¡qué divertido es!,  
> busca las figuras que hay bajo tus pies.

#### 7. `matematicas-0/familias` · Las familias del 10 al 100
> Diez es una decena, un grupo especial,  
> veinte, treinta, cuarenta... ¡vamos a contar!  
> Cada familia tiene su propio lugar,  
> hasta llegar al cien sin parar de jugar.

#### 8. `matematicas-0/juntar` · Llegan y se van
> Tenía tres manzanas y llegaron dos,  
> ahora tengo cinco, ¡qué buena canción!  
> Si me como una, me quedan cuatro ya:  
> ¡cuando llegan sumo, y resto si se van!

#### 9. `matematicas-0/repartir` · Repartir en partes iguales
> Cuatro galletitas para dos amigos,  
> una para ti, una para mí, ¡qué divertido!  
> Otra para ti, otra para mí:  
> ¡repartir igual nos hace sonreír!

#### 10. `matematicas-0/medir` · Largo, alto, pesado y lleno
> Largo es el camino, corto el lápiz hoy;  
> alto es el árbol donde sube el sol.  
> Pesada la piedra, liviana la flor;  
> lleno el vaso de agua, ¡vacío se quedó!

#### 11. `matematicas-0/ordenar` · Medir con el cuerpo y ordenar
> Con mis pasos mido el ancho del salón,  
> con mis palmas mido la mesa y el sillón.  
> Del más pequeñito al más alto van,  
> ¡con mi propio cuerpo aprendo a ordenar!

#### 12. `matematicas-0/tiempo` · Antes, ahora y después
> Antes me desperté, me lavé la cara;  
> ahora estoy jugando en esta mañana.  
> Después dormiré cuando caiga el sol:  
> ¡antes, ahora y después, así gira el reloj!

#### 13. `matematicas-0/patrones` · Patrones y datos
> Rojo, azul, rojo, azul... ¿qué sigue después?  
> ¡Rojo otra vez, qué fácil que es!  
> Palma, palma, pie; palma, palma, pie;  
> ¡siguiendo el patrón nunca perderé!

---

### B. Español 0 — *El cuaderno de Renglón* (12 canciones)

#### 1. `espanol-0/nombre` · Mi nombre y yo
> Yo tengo un nombre que suena especial,  
> cuando me llaman, ¡qué gusto me da!  
> Dime tu nombre, te digo el mío hoy:  
> ¡con mis letritas sé muy bien quién soy!

#### 2. `espanol-0/sonidos` · Sonidos de mi mundo
> Escucha en silencio, ¿qué suena por ahí?  
> El viento en las hojas, la lluvia al caer.  
> El perro hace guau, el gato hace miau:  
> ¡el mundo nos habla si sabes escuchar!

#### 3. `espanol-0/rondas` · Rondas y canciones
> A la rueda, rueda, vamos a cantar,  
> dando media vuelta y un paso hacia atrás.  
> Cuando suena el ritmo, todos a aplaudir:  
> ¡las rondas de siempre nos hacen reír!

#### 4. `espanol-0/rimas` · Palabras que riman
> Casa rima con taza, luna rima con cuna,  
> gato rima con pato, ¡mira qué fortuna!  
> Si suenan igual al final de la voz,  
> ¡es una rima que cantamos los dos!

#### 5. `espanol-0/silabas` · Palmas y sílabas
> Ca-sa tiene dos, ¡pla, pla!  
> Pe-lo-ta tiene tres, ¡pla, pla, pla!  
> Cada palmadita es un pedacito,  
> ¡partiendo palabras cantamos bonito!

#### 6. `espanol-0/inicio` · ¿Con qué empieza?
> A de abeja, E de elefante,  
> I de iguana que camina adelante.  
> O de oso, U de uva morada:  
> ¡dime con qué empieza tu palabra amada!

#### 7. `espanol-0/album` · El libro álbum
> Abro mi libro y miro el dibujo,  
> cada página guarda un gran embrujo.  
> Las imágenes cuentan sin decir ni pío,  
> ¡y junto a las letras forman un gran río!

#### 8. `espanol-0/personajes` · Personajes y lugares de los cuentos
> ¿Quién va por el bosque? ¿Quién cruza el puente?  
> Es un personaje valiente y sonriente.  
> En un castillo o en un platanal,  
> ¡los cuentos nos llevan a un mundo especial!

#### 9. `espanol-0/emociones` · Mis emociones en los cuentos
> Si estoy muy feliz, salto sin parar;  
> si siento tristeza, quiero un abrazo dar.  
> Si me da susto o me enojo un poquito,  
> ¡respiro profundo y me siento tranquilito!

#### 10. `espanol-0/letras` · Letras a mi alrededor
> En la tienda hay letras, en el bus también,  
> en cada letrero las puedo leer.  
> Grandes y pequeñas por todo el lugar:  
> ¡las letras nos ayudan a comunicar!

#### 11. `espanol-0/textos` · Para qué sirve lo escrito
> Una carta viaja para saludar,  
> una receta enseña a cocinar.  
> Un letrero avisa por dónde cruzar:  
> ¡todo lo escrito nos viene a ayudar!

#### 12. `espanol-0/escribo` · Yo escribo a mi manera
> Con mis trazos libres y mi imaginación,  
> escribo una historia desde el corazón.  
> Aunque sean rayitas o letras en fila,  
> ¡mi cuaderno escucha lo que mi mano firma!

---

### C. Inglés 0 — *El cuaderno de Postal* (12 canciones)

*(Letras cortas en inglés sencillo y repetitivo para pronunciación de 5–7 años, con gestos en el aula).*

#### 1. `ingles-0/saludo` · Hello!
> Hello, hello! Good morning to you!  
> How are you today? I am happy too!  
> Wave your hand and smile, say *hello* to a friend,  
> *Goodbye, good night*, when the day comes to an end!

#### 2. `ingles-0/cara` · My face
> Touch your **eyes**, blink, blink, blink!  
> Touch your **nose**, sniff, sniff, sniff!  
> Touch your **ears**, listen to me!  
> Open your **mouth** and sing with glee!

#### 3. `ingles-0/colores` · Colors
> **Red** like an apple, **blue** like the sky,  
> **Yellow** like the sun shining up so high!  
> Look around the room, what color do you see?  
> Point with your finger and sing along with me!

#### 4. `ingles-0/numeros` · One, two, three
> **One, two, three**, jump like a frog!  
> **One, two, three**, bark like a dog!  
> Count your fingers, one, two, three,  
> Clap your hands and count with me!

#### 5. `ingles-0/juguetes` · My toys
> Bounce the **ball**, bounce, bounce, bounce!  
> Ride the **bike**, round and round!  
> Fly the **kite** up in the air,  
> Hug my **teddy bear**, I love to share!

#### 6. `ingles-0/formas` · Shapes
> **Circle** goes round and round,  
> **Square** has four sides on the ground.  
> **Triangle** has one, two, three,  
> Draw the shapes in the air with me!

#### 7. `ingles-0/emociones` · How do I feel?
> When I am **happy**, I clap my hands!  
> When I am **sad**, I need a friend.  
> When I am **scared**, I take a deep breath,  
> When I am **tired**, it's time to rest!

#### 8. `ingles-0/colores2` · More colors and 4, 5
> **Green** is the tree, **orange** is the fruit,  
> **Purple** is a flower, oh, so cute!  
> Count with me: **one, two, three, four, five**,  
> Five little bees buzzing in the hive!

#### 9. `ingles-0/animales` · Animals around me
> Little **frog**, jump, jump, jump!  
> Busy **bee**, buzz, buzz, buzz!  
> Pretty **bird**, fly up high,  
> White **heron** gliding across the sky!

#### 10. `ingles-0/cuidar` · Take care of my world
> **Recycle** the bottle, put it in the bin,  
> Keep the **river** clean and green!  
> Plant a little **tree**, water it today,  
> Take care of our world in every single way!

#### 11. `ingles-0/familia` · My family
> **Mommy** and **Daddy**, I love you so!  
> **Brother** and **Sister**, watch us grow!  
> **Grandma** and **Grandpa**, give a big hug,  
> My family is warm like a cozy rug!

#### 12. `ingles-0/oficios` · People in my community
> The **teacher** helps us read and write,  
> The **doctor** keeps us feeling bright.  
> The **baker** makes the bread so sweet,  
> Thank you to the people on our street!
