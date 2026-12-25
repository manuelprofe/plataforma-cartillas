# Materiales del docente de Educación Artística · Transición · Periodos 3 y 4 (El cuaderno de Goma).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3 o 4], número de la respuesta).
# Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 1"
HORA_TIPO = ("Clase de 45 minutos para transición: 5 saludo y juego sensorial · 10 exploración corporal y creación (hacer) · "
             "10 láminas o muestra visual (mirar) · 10 creación en parejas o ficha en papel · 5 decir · 5 cierre con caritas. "
             "El arte en preescolar nace de la vivencia corporal, el juego simbólico y la manipulación libre de materiales sencillos. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 5. Movimientos y rondas
    {
        "id": "rondas", "unidad": "u5", "territorio": "Goma, periodo 3 · Las rondas de mi tierra", "nombre": "Movimientos y rondas", "titulo": "Rondas tradicionales, saltos y secuencias en círculo",
        "objetivo": "que el niño coordine desplazamientos e imitaciones motrices en grupo al ritmo de rondas tradicionales de la región, reconociendo movimientos en círculo, fila y patrones adelante-atrás.",
        "palabras": [
            ("ronda", "iconos/ronda.svg", "Juego en grupo donde bailamos y cantamos en círculo"),
            ("círculo", "iconos/circulo.svg", "Forma redonda que tomamos al darnos las manos"),
            ("paso", "iconos/1f6b6.svg", "Movimiento de los pies al ritmo de la canción"),
            ("adelante y atrás", "iconos/adelante-atras.svg", "Desplazarse hacia el frente o hacia la espalda"),
            ("secuencia", "iconos/secuencia.svg", "Serie de movimientos que se repiten con el ritmo"),
        ],
        "frases": [
            "\"Tomados de las manos formamos un gran círculo que gira como una rueda sobre el piso del salón.\"",
            "\"Damos dos pasos adelante para saludar a Goma y dos pasos atrás para abrir la ronda.\"",
            "\"Sigue la secuencia: un salto alto, una palmada suave y una vuelta completa.\"",
            "\"Bailamos al ritmo de la ronda tradicional de Norte de Santander, moviendo los pies con alegría.\"",
        ],
        "errores": [
            ("Se rompe el círculo al desplazarse", "Aún cuesta mantener la distancia en grupo", "Usar una cinta o tiza en el piso para señalar el camino de la ronda."),
            ("Confunde la dirección adelante y atrás durante el baile", "Ubicación espacial en movimiento", "Hacer el gesto con todo el cuerpo señalando con el brazo hacia dónde vamos."),
            ("Pierde la secuencia de movimientos", "Saturación de instrucciones consecutivas", "Reducir la secuencia a dos pasos simples (salto y aplauso) antes de agregar giros."),
        ],
        "entorno": [
            "El patio o parque escolar en Los Patios: bailar rondas en el espacio abierto.",
            "El salón de clases: despejar las mesas y sillas para formar el círculo de la ronda.",
            "La casa: cantar y bailar la ronda tradicional con hermanitos y adultos.",
            "El parque de Pamplona: observar rondas infantiles y juegos de integración.",
        ],
        "viene": "\"Sombras y personajes\" del periodo 2 (movimientos de personajes e imitación gestual).",
        "prepara": "\"El cuerpo se expresa\" de primero (niveles espaciales, equilibrio y desplazamientos).",
        "misiones": {},
        "juegosAula": [
            "**La rueda gigante:** todos tomados de las manos avanzan hacia el centro y se alejan al ritmo del tambor.",
            "**Sigue al líder de la ronda:** un niño propone un movimiento (aplauso, salto, giro) y el grupo lo imita.",
            "**El caminito del baile:** recorrer una línea dibujada en el piso dando pasos hacia adelante y atrás."
        ],
        "laminas": "Una lámina con niños tomados de las manos formando una ronda y flechas que indican giros y desplazamientos.",
        "clases": {
            1: {"titulo": "Clase 1: mi cuerpo en la ronda", "momentos": [
                (5, "**Saludo rítmico.** Cantar una ronda corta dándose la mano en parejas", "hacer", "Su voz", "Disposición y coordinación motriz inicial", "Igual"),
                (10, "**La ronda en el salón.** Formar un círculo en el piso y caminar al ritmo de la voz del docente", "hacer", "El grupo y el espacio libre", "Mantener la forma del círculo sin soltarse", "Igual: juego de aula", ["guia"]),
                (10, "**Láminas de rondas.** Observación visual de desplazamientos en grupo", "mirar", "Láminas de rondas", "Identificación de secuencias de baile", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"El camino de la ronda\"** en parejas", "hacer", "Ficha 1, colores", "Seguimiento de trayectorias en el papel", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En la ronda me muevo hacia...\"", "decir", "Expresión verbal", "Uso de nociones de dirección (adelante, atrás)", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas de autoevaluación", "autoevaluar", "Hoja de caritas", "Disfrute de la actividad corporal colectiva", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: secuencias y baile final", "momentos": [
                (5, "**Calentamiento motriz.** Dar dos pasos adelante, dos atrás y una palmada", "hacer", "Cuerpo y espacio", "Coordinación de la secuencia corta", "Igual"),
                (10, "**Bailar la ronda con secuencias.** Ejecutar la secuencia aprendida con música de la región", "hacer", "Música o tamboril docente", "Seguimiento colectivo del ritmo y los pasos", "Igual: taller práctico"),
                (10, "**Ficha 2 \"Completa el patrón de la ronda\"** en parejas", "hacer", "Ficha 2, crayolas", "Reconocimiento de secuencias de movimiento", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de danza y movimiento)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura de ítems y muestras en el tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida a cada niño dar dos pasos adelante y girar en círculo sobre su eje", "decir", "Pauta de cotejo", "Control del equilibrio y la dirección", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "El camino de la ronda", "consigna": "Empieza en la estrella y sigue el camino de la ronda hasta volver a ella", "iconos": ["iconos/270f.svg", "iconos/1f440.svg"],
             "lienzo": "Unos niños que hacen una ronda, rodeados por un camino punteado que empieza en una estrella con una flecha.",
             "guion": "Primero hagan la ronda de verdad, tomados de la mano. Después, en la hoja, pongan el dedo en la estrella y recorran el camino hacia donde muestra la flecha. Cuando lo hayan hecho con el dedo, lo repasan con crayola sin levantarla.",
             "clave": "La línea sale de la estrella, da la vuelta completa y vuelve a la estrella. Es normal que se salga un poco del camino punteado."},
            {"titulo": "Completa el patrón de la ronda", "consigna": "Mira cómo se mueven los niños y dibuja lo que sigue", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Seis cuadros en fila con un paso cada uno: derecha, izquierda, vuelta, derecha, izquierda y el último con un signo de pregunta.",
             "guion": "Hagan el patrón con el cuerpo mientras lo dicen: \"derecha, izquierda, vuelta, derecha, izquierda…\". Pare ahí y pregunte: \"¿Qué sigue?\" Repitan hasta que la mayoría lo haga sin ayuda y luego lo dibujan en el último cuadro.",
             "clave": "Sigue la vuelta. Basta con la flecha redonda o con un niño que gira, porque lo importante es que descubran que el patrón se repite de tres en tres."},
        ],
        "decir": {"titulo": "Mi baile en la ronda", "consigna": "Muestra a tu compañero una secuencia de dos pasos y dile hacia dónde te mueves.", "iconos": ["iconos/ronda.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Doy dos pasos adelante y un salto.\"", "\"En la ronda giramos como un círculo gigante.\"", "\"Me muevo atrás al ritmo del sonido.\""],
                  "turnos": "Un niño hace dos pasos (adelante y atrás); su compañero dice en voz alta los nombres de los movimientos y los repite.",
                  "docente": "Valore la fluidez motriz, el sentido del espacio y el compañerismo durante el juego."},
        "prueba": {"intro": "Goma nos invita a bailar y mover el cuerpo, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("¿En cuál dibujo los niños están en ronda?", [("iconos/fila-ninos.svg", "en fila"), ("iconos/uno-solo.svg", "uno solo"), ("iconos/ronda.svg", "en ronda")], 3),
                       ("¿Qué forma hacemos al darnos todos la mano en la ronda?", [("iconos/circulo.svg", "círculo"), ("iconos/triangulo.svg", "triángulo"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("¿Quién da una vuelta completa?", [("iconos/salto.svg", "saltar"), ("iconos/giro.svg", "dar la vuelta"), ("iconos/nivel-bajo.svg", "gatear")], 2),
                       ("¿Cuál dibujo dice que demos pasos hacia adelante?", [("iconos/paso-adelante.svg", "adelante"), ("iconos/paso-atras.svg", "atrás"), ("iconos/giro.svg", "dar la vuelta")], 1),
                       ("¿Quién está saltando?", [("iconos/1f6b6.svg", "caminar"), ("iconos/nivel-medio.svg", "agacharse"), ("iconos/salto.svg", "saltar")], 3),
                       ("Hacemos palmada, salto, palmada, salto, ¿qué sigue?", [("iconos/1f634.svg", "dormir"), ("iconos/1f44f.svg", "palmada"), ("iconos/1f622.svg", "llorar")], 2),
                   ],
                   "hacer": "Pida al estudiante que se ponga de pie, dé dos pasos hacia adelante y luego un salto hacia atrás manteniendo el equilibrio.",
                   "observar": ["1 · Ejecuta los dos pasos hacia adelante con soltura", "2 · Realiza el desplazamiento hacia atrás adecuadamente", "3 · Demuestra control espacial y kinestésico"],
                   "sinProyector": "Utilice tiza para marcar el círculo en el piso o láminas impresas ilustradas."},
        "caritas": [("¿Me gustó bailar la ronda con mis compañeros?", "iconos/ronda.svg"), ("¿Pude ir adelante y atrás siguiendo el ritmo?", "iconos/adelante-atras.svg"), ("¿Cuidé el espacio de los demás?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Bailamos la ronda tradicional en círculo, aprendimos a movernos hacia adelante y atrás al ritmo de la música y seguimos secuencias.",
                 "palabras": [("ronda", "iconos/ronda.svg"), ("círculo", "iconos/circulo.svg"), ("paso", "iconos/1f6b6.svg")],
                 "invitacion": "Enseñen a la familia la ronda aprendida en clase y bailen juntos en círculo en la sala o el patio de la casa."},
    },
    # ------------------------------------------------------------------ 6. Manos a la pintura
    {
        "id": "texturas", "unidad": "u6", "territorio": "Goma, periodo 3 · El taller de estampados", "nombre": "Manos a la pintura", "titulo": "Texturas visuales, sellos y estampados de mi tierra",
        "objetivo": "que el niño experimente con texturas visuales y estampados, utilizando sellos y huellas para crear composiciones plásticas y reconocer la correspondencia uno a uno.",
        "palabras": [
            ("textura", "iconos/textura-rugosa.svg", "La sensación de cómo se siente o se ve una superficie"),
            ("sello", "iconos/sello.svg", "Objeto que dejamos estampado sobre el papel"),
            ("estampado", "iconos/estampado.svg", "Dibujo que se repite al presionar una forma"),
            ("liso y rugoso", "iconos/liso-rugoso.svg", "Superficie suave sin grumos o con relieve al tocar"),
            ("mezcla cromática", "iconos/mezcla-morado.svg", "Unión libre de tonos sobre el lienzo"),
        ],
        "frases": [
            "\"Toca la hoja seca y siente su superficie rugosa antes de usarla como sello.\"",
            "\"Estampa una huella por cada fruto de la planta, contando uno a uno mientras pintas.\"",
            "\"Combina sellos de formas de flores y hojas para llenar de color el lienzo de Goma.\"",
            "\"Descubre cómo la pintura se desliza sobre la superficie lisa del papel.\"",
        ],
        "errores": [
            ("Satura el papel con demasiada pintura al estampar", "Carga excesiva en el sello", "Demostrar cómo retirar el exceso de pintura en una esponja o bandeja antes de sellar."),
            ("Arrastra el sello en lugar de presionarlo verticalmente", "Confunde estampar con trazar", "Modelar el gesto vertical: apoyar, presionar suavemente y levantar de una vez."),
            ("No asocia la marca del sello con la correspondencia uno a uno", "Estampa sin conteo intencionado", "Pedir al niño que diga el número en voz alta cada vez que apoya el sello."),
        ],
        "entorno": [
            "El patio escolar: recolectar hojas secas rugosas y suaves para estampar.",
            "El rincón de arte: usar tapones de corcho o esponjas como sellos.",
            "La cocina de casa: explorar la textura de cáscaras de frutas y vegetales.",
            "El parque de Cúcuta: observar la textura rugosa de la corteza de los árboles.",
        ],
        "viene": "\"El color de mi entorno\" del periodo 1 (mezclas y colores en la naturaleza).",
        "prepara": "\"Puntos, líneas y huellas\" de primero (textura visual y tramas).",
        "misiones": {},
        "juegosAula": [
            "**Toca y adivina la textura:** con los ojos cerrados, los niños reconocen si un objeto es liso o rugoso.",
            "**Estampatón en parejas:** un niño elige la forma del sello y su compañero decide el lugar y color.",
            "**La huella viajera:** crear un camino en una tira de papel imprimiendo sellos a distancia regular."
        ],
        "laminas": "Una lámina con ejemplos de superficies lisas y rugosas, y muestras de estampados variados.",
        "clases": {
            1: {"titulo": "Clase 1: explorando texturas y sellos", "momentos": [
                (5, "**Saludo sensorial.** Pasar objetos lisos y rugosos por las manos de los niños", "hacer", "Hojas, cartón corrugado, papel liso", "Identificación de sensaciones táctiles", "Igual"),
                (10, "**Estampado inicial.** Estampar con tapones o verduras cortadas en hojas de papel", "hacer", "Pintura/témpera, sellos", "Gesto preciso de presión y levantado vertical", "Igual: taller de pintura", ["guia"]),
                (10, "**Láminas de texturas de la naturaleza.** Visualización de tramas en plantas y piedras", "mirar", "Láminas de estampados", "Reconocimiento visual de texturas", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Liso y rugoso\"** en parejas", "hacer", "Ficha 1, colores y texturas", "Clasificación de superficies", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi sello dejó una huella que se siente...\"", "decir", "Expresión verbal", "Uso de términos como liso, rugoso, suave", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas de autoevaluación", "autoevaluar", "Hoja de caritas", "Satisfacción con la exploración plástica", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: el mural de estampados", "momentos": [
                (5, "**Repaso del gesto.** Hacer el movimiento de sellar en el aire conteniendo la fuerza", "hacer", "Manos", "Control de la presión manual", "Igual"),
                (10, "**Creación con sellos repetidos.** Estampar una flor por cada círculo dibujado en el lienzo", "hacer", "Sellos de esponja, témperas", "Correspondencia uno a uno en la producción", "Igual: actividad física"),
                (10, "**Ficha 2 \"Jardín de estampados\"** en parejas", "hacer", "Ficha 2, crayolas", "Composición visual con sellos e imágenes", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de texturas y estampados)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura de ítems y opciones en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida al estudiante estampar 3 sellos en fila contando uno a uno", "decir", "Lista de cotejo", "Correspondencia uno a uno y técnica de estampado", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Liso y rugoso", "consigna": "Pinta de azul lo que es liso y de verde lo que es rugoso", "iconos": ["iconos/270b.svg", "iconos/1f58d.svg"],
             "lienzo": "Seis objetos para colorear: un huevo, una piña, un globo, unos leños, un espejo y unos ladrillos.",
             "guion": "Pase por las mesas un objeto liso y uno rugoso, como un vaso y una piedra, para que los toquen con los ojos cerrados. Después miren cada dibujo y pregunte: \"Si lo tocaran, ¿la mano resbalaría o sentiría bolitas y rayas?\"",
             "clave": "Lisos, en azul: huevo, globo y espejo. Rugosos, en verde: piña, leña y ladrillos."},
            {"titulo": "Jardín de estampados", "consigna": "Pon un sello en cada tallo y cuenta cuántas flores salieron", "iconos": ["iconos/270b.svg", "iconos/1f440.svg"],
             "lienzo": "Cinco tallos con hojas y, encima de cada uno, un círculo de puntos donde va el sello.",
             "guion": "Sirve como sello una tapa, medio limón o la yema del dedo con témpera. Diga: \"En cada tallo va una sola flor, encima del círculo de puntos.\" Al final cuenten todos juntos, tocando cada flor.",
             "clave": "Quedan 5 flores, una en cada tallo. Si alguien pone dos en el mismo tallo, cuenten otra vez los tallos y las flores, y pregunte si hay la misma cantidad."},
        ],
        "decir": {"titulo": "Texturas en mi pintura", "consigna": "Muestra tu hoja estampada a tu compañero y explícale qué formas creaste.", "iconos": ["iconos/estampado.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi sello dejó una huella de flor muy bonita.\"", "\"Esta parte de la hoja se siente rugosa.\"", "\"Conté uno, dos y tres estampados.\""],
                  "turnos": "Un niño señala un estampado en su trabajo y cuenta cuántos hizo; su compañero dice si la forma es grande o pequeña.",
                  "docente": "Estimule el uso de vocabulario plástico y el reconocimiento de patrones de sellado."},
        "prueba": {"intro": "Goma nos invita al taller de pintura y texturas, así que escucha atentamente cada ítem que leerá el docente.",
                   "items": [
                       ("¿Cuál se siente áspero al tocarlo?", [("iconos/1f95a.svg", "huevo"), ("iconos/1fab5.svg", "leña"), ("iconos/1fa9f.svg", "ventana")], 2),
                       ("¿Cuál se siente liso al tocarlo?", [("iconos/1f34d.svg", "piña"), ("iconos/1f422.svg", "tortuga"), ("iconos/1f388.svg", "globo")], 3),
                       ("¿Con cuál estampamos la misma figura muchas veces?", [("iconos/sello.svg", "sello"), ("iconos/2702.svg", "tijeras"), ("iconos/1f4cf.svg", "regla")], 1),
                       ("¿En cuál papel se repite el mismo dibujo?", [("iconos/trazo-libre.svg", "trazo libre"), ("iconos/estampado.svg", "estampado"), ("iconos/hoja-lisa.svg", "hoja en blanco")], 2),
                       ("¿Cuál se siente suave, como una cobija?", [("iconos/1f9f6.svg", "lana"), ("iconos/1f34d.svg", "piña"), ("iconos/1f9f1.svg", "ladrillos")], 1),
                       ("Hay tres flores y a cada una le ponemos un sello, ¿cuántos sellos usamos?", [("iconos/uno.svg", "uno"), ("iconos/dos.svg", "dos"), ("iconos/tres.svg", "tres")], 3),
                   ],
                   "hacer": "Proporcione un sello de esponja y pídale al niño estampar dos huellas sobre la hoja respetando el espacio libre.",
                   "observar": ["1 · Carga adecuadamente la pintura sin exceso", "2 · Estampa mediante presión vertical limpia", "3 · Realiza exactamente las dos huellas solicitadas"],
                   "sinProyector": "Utilice esponjas con témpera o sellos de papita sobre papel periódico."},
        "caritas": [("¿Me gustó estampar con sellos?", "iconos/sello.svg"), ("¿Sé cuándo algo es rugoso y cuándo es liso?", "iconos/liso-rugoso.svg"), ("¿Ayudé a limpiar la mesa?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Experimentamos con sellos y estampados de colores, exploramos texturas lisas y rugosas y contamos sellos uno a uno.",
                 "palabras": [("textura", "iconos/textura-rugosa.svg"), ("sello", "iconos/sello.svg"), ("estampado", "iconos/estampado.svg")],
                 "invitacion": "Busquen en el patio una hoja de árbol con venas resaltadas y usen crayolas sobre una hoja blanca colocada encima para descubrir la textura de la naturaleza."},
    },
    # ------------------------------------------------------------------ 7. Historias teatrales
    {
        "id": "historias", "unidad": "u7", "territorio": "Goma, periodo 4 · Historias del Catatumbo", "nombre": "Historias teatrales", "titulo": "Relatos cortos, títeres de papel y el escenario de Goma",
        "objetivo": "que el niño escenifique relatos cortos inspirados en la narrativa oral de la región, manipulando personajes sencillos e identificando el inicio, nudo y desenlace.",
        "palabras": [
            ("historia", "iconos/1f4d6.svg", "Relato con personajes que viven una aventura"),
            ("títere", "iconos/titere.svg", "Personaje de papel que movemos con los dedos"),
            ("escenario", "iconos/teatrino.svg", "Lugar donde los personajes actúan la historia"),
            ("inicio", "iconos/vineta-inicial.svg", "Cómo empieza el cuento y dónde ocurre"),
            ("final", "iconos/vineta-final.svg", "Cómo termina la aventura de los personajes"),
        ],
        "frases": [
            "\"Mueve tu títere de dedo en el escenario de bahareque y saluda a los espectadores.\"",
            "\"En el inicio del cuento, el conejito caminaba feliz por el monte del Catatumbo.\"",
            "\"Escucha atento lo que dice el personaje de tu compañero para responderle a tiempo.\"",
            "\"¡Y así termina nuestra historia, con una gran sonrisa y todos juntos!\"",
        ],
        "errores": [
            ("Habla tan bajo que el público no escucha al personaje", "Timidez al proyectar la voz", "Usar un embudo o cono de papel como altavoz divertido para darle volumen al títere."),
            ("Mezcla el orden temporal del relato", "Desorganización en inicio y final", "Utilizar tres tarjetas de apoyo: una manzana (inicio), un camino (medio) y una estrella (final)."),
            ("Superpone su títere tapando la cara del personaje del compañero", "Ubicación espacial en el teatrino", "Delimitar con cinta el espacio que ocupa cada niño en el escenario."),
        ],
        "entorno": [
            "El teatrino del salón: actuar cuentos breves con títeres de dedo.",
            "La casa: pedir a los abuelos que cuenten una leyenda sencilla de la región.",
            "El parque: usar ramitas y hojas como personajes imaginarios de un drama.",
            "Los Patios: representar historias de campesinos y animales de la comarca.",
        ],
        "viene": "\"Sombras y personajes\" del periodo 2 (expresión vocal y juego de roles).",
        "prepara": "\"Máscaras e historias\" de primero (dramatización y diseño de personajes).",
        "misiones": {},
        "juegosAula": [
            "**El títere indiscreto:** el docente maneja un títere que saluda a cada niño y les hace preguntas divertidas.",
            "**Érase una vez...:** en ronda, cada niño agrega una frase corta para construir una historia colectiva.",
            "**El teatrino de cartón:** representaciones cortas en parejas utilizando títeres de dedo de papel."
        ],
        "laminas": "Una lámina con un escenario de bahareque y personajes tradicionales de cuento infantil.",
        "clases": {
            1: {"titulo": "Clase 1: mis títeres de dedo", "momentos": [
                (5, "**Saludo con títeres.** El docente saluda al grupo con un títere parlanchín", "hacer", "Títere de dedo", "Atención e interés por el juego dramático", "Igual"),
                (10, "**Armado del títere.** Cada niño decora y recorta un títere de papel sencillo para su dedo", "hacer", "Plantillas de títeres, crayolas", "Recorte o decorado con autonomía", "Igual: taller manual", ["guia"]),
                (10, "**Láminas de historias teatrales.** Muestra de escenarios locales y personajes", "mirar", "Láminas de escenografía", "Identificación del escenario", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Los personajes de mi cuento\"** en parejas", "hacer", "Ficha 1, colores", "Caracterización gráfica de personajes", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi personaje se llama... y vive en...\"", "decir", "Expresión verbal", "Presentación oral del personaje", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas de autoevaluación", "autoevaluar", "Hoja de caritas", "Entusiasmo por contar cuentos", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: función de títeres en el escenario", "momentos": [
                (5, "**Prueba de voces.** Hacer voz aguda de pajarito y voz grave de oso con el títere", "hacer", "Voz y títeres", "Inflexión y modulación vocal", "Igual"),
                (10, "**Representación en parejas.** Actuar una historia corta de 3 momentos (inicio, aventura, final)", "hacer", "Teatrino de caja o mesa libre", "Secuencia temporal lógica del relato", "Igual: teatro de aula"),
                (10, "**Ficha 2 \"Inicio y final de la historia\"** en parejas", "hacer", "Ficha 2, crayolas", "Ordenamiento secuencial temporal", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de teatro e historias)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura de ítems y muestras en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida al estudiante presentar su títere diciendo su nombre con voz de personaje", "decir", "Lista de cotejo", "Manipulación del títere y proyección vocal", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Los personajes de mi cuento", "consigna": "Pinta los títeres y encierra al que va a contar el cuento", "iconos": ["iconos/1f58d.svg", "iconos/1f5e3.svg"],
             "lienzo": "Tres títeres de dedo sin colorear: un conejo, un pájaro y una niña.",
             "guion": "Lea o invente un cuento corto con los tres títeres. Luego pregunte: \"¿Quién quieren que cuente la historia?\", y deje que cada pareja escoja el suyo. Cuando terminen, cada niño habla un momento con la voz de su personaje.",
             "clave": "Los títeres están pintados y hay uno solo encerrado, que puede ser cualquiera. Escuche si el niño es capaz de decir por qué lo escogió."},
            {"titulo": "Inicio y final de la historia", "consigna": "Une el sol con lo que pasa de día y la luna con lo que pasa de noche", "iconos": ["iconos/1f5e3.svg", "iconos/270f.svg"],
             "lienzo": "A la izquierda la luna y el sol; a la derecha un niño que sale de la casa y un niño dormido.",
             "guion": "Cuente la historia con los dibujos: \"Por la mañana el niño sale de la casa… y por la noche…\". Pregunte cuál pasa primero y cuál al final del día, y pídales que cuenten lo que ellos hacen a cada hora.",
             "clave": "El sol va con el niño que sale de la casa, que es el inicio. La luna va con el niño dormido, que es el final."},
        ],
        "decir": {"titulo": "Un cuento corto", "consigna": "Presenta tu títere a tu compañero y dile qué hace al inicio y al final de la historia.", "iconos": ["iconos/titere.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi títere es un conejito que vive en la montaña.\"", "\"Al inicio sale a pasear y al final se va a descansar.\"", "\"Hago una voz divertida para actuar.\""],
                  "turnos": "Un niño mueve su títere y dice su frase; su compañero hace actuar al suyo respondiendo el saludo.",
                  "docente": "Observe el respeto de los turnos de habla y la creatividad en la expresión oral de la historia."},
        "prueba": {"intro": "Goma nos invita a disfrutar del teatro de títeres, así que escucha atentamente cada consigna que leerá el docente.",
                   "items": [
                       ("¿A cuál movemos con la mano para que hable en el teatro?", [("iconos/1f4d6.svg", "libro"), ("iconos/titere.svg", "títere"), ("iconos/1f3a9.svg", "sombrero")], 2),
                       ("¿En dónde actúan los títeres?", [("iconos/1f6cf.svg", "cama"), ("iconos/1f697.svg", "carro"), ("iconos/teatrino.svg", "escenario")], 3),
                       ("¿En dónde están escritos los cuentos?", [("iconos/1f4d6.svg", "libro"), ("iconos/1f941.svg", "tambora"), ("iconos/1f45f.svg", "zapato")], 1),
                       ("¿Cuál cuadro cuenta el comienzo de la historia?", [("iconos/vineta-media.svg", "la mitad"), ("iconos/vineta-final.svg", "el final"), ("iconos/vineta-inicial.svg", "el inicio")], 3),
                       ("El conejito encontró a sus amigos y todos se alegraron, ¿qué cara tiene al final?", [("iconos/1f600.svg", "alegría"), ("iconos/1f622.svg", "tristeza"), ("iconos/1f620.svg", "rabia")], 1),
                       ("¿Qué hacemos mientras los compañeros actúan?", [("iconos/gritar.svg", "gritar"), ("iconos/1f92b.svg", "escuchar callados"), ("iconos/1f634.svg", "dormir")], 2),
                   ],
                   "hacer": "Pida al estudiante que se ponga su títere de dedo y salude a la clase usando una voz modulada diferente a la suya.",
                   "observar": ["1 · Mantiene el títere erguido en el dedo", "2 · Modula el tono de voz para personificar", "3 · Realiza una frase de saludo comprensible"],
                   "sinProyector": "Utilice títeres de dedo elaborados en papel o sobrecitos recortados."},
        "caritas": [("¿Me divertí con mi títere?", "iconos/titere.svg"), ("¿Puedo contar cómo empieza y cómo termina un cuento?", "iconos/1f4d6.svg"), ("¿Escuché los cuentos de mis compañeros?", "iconos/1f442.svg")],
        "casa": {"vimos": "Escenificamos historias cortas con títeres de dedo, identificamos cómo empieza y termina un cuento y practicamos voces divertidas.",
                 "palabras": [("historia", "iconos/1f4d6.svg"), ("títere", "iconos/titere.svg"), ("escenario", "iconos/teatrino.svg")],
                 "invitacion": "Con un calcetín viejo o un sobre de papel, ayuden al niño a armar un títere casero para que represente su cuento preferido antes de dormir."},
    },
    # ------------------------------------------------------------------ 8. El gran lienzo del aula
    {
        "id": "lienzo", "unidad": "u8", "territorio": "Goma, periodo 4 · El gran lienzo del aula", "nombre": "El gran lienzo del aula", "titulo": "Composición colectiva, figuras geométricas e integración artística",
        "objetivo": "que el niño consolide sus aprendizajes integrando trazos, sellos y figuras geométricas en un gran lienzo colectivo y organizando su portafolio artístico.",
        "palabras": [
            ("lienzo", "iconos/1f5bc.svg", "Gran espacio o papel donde creamos la obra colectiva"),
            ("composición", "iconos/collage.svg", "Organización de formas, trazos y colores en el cuadro"),
            ("galería", "iconos/galeria.svg", "Exposición donde mostramos nuestras creaciones del año"),
            ("figuras geométricas", "iconos/figuras-geometricas.svg", "Círculos, triángulos y rectángulos ensamblados"),
            ("portafolio", "iconos/1f4c1.svg", "Colección de los trabajos artísticos creados con Goma"),
        ],
        "frases": [
            "\"Agrega tu trazo libre y tu sello de color en el gran mural del salón.\"",
            "\"Arma un árbol combinando un rectángulo para el tronco y un círculo para la copa.\"",
            "\"Mira con orgullo todos los trabajos que guardaste en tu portafolio durante el año.\"",
            "\"Explicamos a nuestros compañeros qué sentiste al pintar este lienzo con Goma.\"",
        ],
        "errores": [
            ("Pinta encima del trabajo de otro compañero sin consultar", "Dificultad en el trabajo colaborativo en espacio compartido", "Delimitar zonas iniciales en el gran lienzo y promover la idea de construir juntos."),
            ("No identifica las figuras geométricas dentro de la obra", "Falta de abstracción visual de formas simples", "Señalar en el mural: 'mira cómo este techo es un triángulo y la puerta un rectángulo'."),
            ("Se desanima si su obra no queda exactamente como la de otros", "Comparación destructiva de la producción artística", "Reafirmar que en arte cada dibujo es único y valioso como reflejo del autor."),
        ],
        "entorno": [
            "El salón de clases: montar el mural colectivo en el espacio de la pared.",
            "La feria escolar: exponer la galería de portafolios a la comunidad.",
            "La casa: guardar la carpeta de arte con las producciones de todo el año.",
            "Norte de Santander: observar murales coloridos en las calles de Cúcuta y Pamplona.",
        ],
        "viene": "\"Trazos libres y mi cuerpo\" del periodo 1 (garabateo y expresión libre).",
        "prepara": "\"Formas y volumen digital\" de primero (composición por capas, figuras y relieve).",
        "misiones": {},
        "juegosAula": [
            "**El mural transparente:** pegar un gran papel mural en la pared donde todos dibujan a la vez.",
            "**Constructores de formas:** armar paisajes pegando triángulos, círculos y rectángulos de papel.",
            "**La exposición del grupo:** los niños organizan su espacio de galería y muestran su carpeta de obras."
        ],
        "laminas": "Una lámina con un gran mural lleno de color, sellos y figuras geométricas integradas.",
        "clases": {
            1: {"titulo": "Clase 1: nuestro gran lienzo colectivo", "momentos": [
                (5, "**Saludo de pintores.** Cargar pinceles imaginarios en el aire con alegría", "hacer", "Manos", "Entusiasmo e integración grupal", "Igual"),
                (10, "**Pintura colectiva en el gran papel.** Cada niño agrega un trazo, huella o figura geométrica en el mural", "hacer", "Papel mural continuo, colores, crayolas", "Respeto del espacio compartido y colaboración", "Igual: creación colectiva", ["guia"]),
                (10, "**Láminas de grandes murales de Colombia.** Apreciación estética visual", "mirar", "Láminas de murales", "Reconocimiento de elementos integrados", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Figuras en el gran lienzo\"** en parejas", "hacer", "Ficha 1, colores", "Identificación de formas geométricas en el cuadro", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En nuestro lienzo yo aporté...\"", "decir", "Expresión verbal", "Valoración del propio trabajo en el colectivo", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas de autoevaluación", "autoevaluar", "Hoja de caritas", "Orgullo por la creación compartida", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: mi portafolio de arte y la galería", "momentos": [
                (5, "**Recorrido por la galería del salón.** Observar el gran mural terminado con respeto", "hacer", "Pared del salón", "Apreciación estética de la obra grupal", "Igual"),
                (10, "**Organización del portafolio.** Revisar y ordenar los trabajos creados durante el año con Goma", "hacer", "Carpeta personal, fichas del año", "Reconocimiento del propio progreso", "Igual: muestra final"),
                (10, "**Ficha 2 \"La portada de mi portafolio\"** en parejas", "hacer", "Ficha 2, crayolas", "Creación de portada representativa personal", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de síntesis de arte del año)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura de ítems y muestras en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida a cada niño mostrar su dibujo preferido y nombrar las formas geométricas usadas", "decir", "Lista de cotejo", "Identificación de círculos/rectángulos y expresión", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar final", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Figuras en el gran lienzo", "consigna": "Pinta los círculos de amarillo y los triángulos de azul", "iconos": ["iconos/1f440.svg", "iconos/1f58d.svg"],
             "lienzo": "Un paisaje hecho con figuras: sol, árboles, montañas, casas y un carro.",
             "guion": "Busquen primero las figuras con el dedo: \"¿Dónde ven un círculo? ¿Y un triángulo?\" Cuando ya las hayan encontrado, las pintan. Al final cuenten cuántas hay de cada una, y si queda tiempo, pinten lo demás como quieran.",
             "clave": "Hay 5 círculos y 4 triángulos. Si se les pasa alguno, dígales cuántos faltan por encontrar y no dónde están."},
            {"titulo": "La portada de mi portafolio", "consigna": "Dibújate en el centro y decora el borde con trazos y sellos", "iconos": ["iconos/270f.svg", "iconos/1f58d.svg"],
             "lienzo": "Una portada con un marco decorado, un espacio vacío en el centro y el letrero «Mi portafolio».",
             "guion": "Explique que esta hoja será la portada de la carpeta donde guardan sus trabajos del año. Cada niño se dibuja en el centro y decora el borde como quiera. Escriba usted el nombre de quien todavía no lo hace solo, o deje que lo copie de su letrero.",
             "clave": "Aparece un dibujo propio en el centro y el borde está decorado. No hay una manera correcta, así que celebre las diferencias."},
        ],
        "decir": {"titulo": "Nuestra galería de arte", "consigna": "Muestra tu portafolio a tu compañero y cuéntale cuál fue tu trabajo favorito del año.", "iconos": ["iconos/1f4c1.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi trabajo favorito fue el de los sellos de flores.\"", "\"En el mural hice un árbol con un rectángulo y un círculo.\"", "\"Guardé todas mis pinturas en el portafolio.\""],
                  "turnos": "Un niño abre su carpeta y muestra su obra preferida explicando por qué le gusta; su compañero le da un aplauso y luego muestra el suyo.",
                  "docente": "Promueva el orgullo por el trabajo propio y el respeto por el arte de los demás compañeros."},
        "prueba": {"intro": "Goma felicita a los pequeños artistas, así que escucha atentamente la última evaluación que leerá el docente.",
                   "items": [
                       ("¿Cuál figura tiene tres puntas, como el techo de una casa?", [("iconos/circulo.svg", "círculo"), ("iconos/triangulo.svg", "triángulo"), ("iconos/cuadrado.svg", "cuadrado")], 2),
                       ("Vamos a dibujar un árbol con figuras, ¿cuál sirve para la copa redonda?", [("iconos/circulo.svg", "círculo"), ("iconos/rectangulo.svg", "rectángulo"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("¿En dónde guardamos los trabajos del año?", [("iconos/1f5d1.svg", "caneca"), ("iconos/1f3a9.svg", "sombrero"), ("iconos/1f4c1.svg", "portafolio")], 3),
                       ("¿Cuál dibujo está hecho con figuras geométricas?", [("iconos/figura-casa.svg", "casa de figuras"), ("iconos/trazo-libre.svg", "trazo libre"), ("iconos/huella-mano.svg", "huella de la mano")], 1),
                       ("¿En dónde colgamos los cuadros para que todos los vean?", [("iconos/1f4e6.svg", "caja"), ("iconos/galeria.svg", "galería"), ("iconos/1f4c1.svg", "portafolio")], 2),
                       ("El gran lienzo lo pintamos entre todos, ¿cuál dibujo lo muestra?", [("iconos/uno-solo.svg", "uno solo"), ("iconos/1f634.svg", "dormido"), ("iconos/fila-ninos.svg", "todos juntos")], 3),
                   ],
                   "hacer": "Pida al estudiante que seleccione una figura geométrica de papel (círculo o rectángulo) y la ubique sobre el mural del aula explicando qué representa.",
                   "observar": ["1 · Nombra correctamente la figura geométrica elegida", "2 · Ubica la figura con sentido dentro del mural", "3 · Expresa verbalmente una idea sobre su creación"],
                   "sinProyector": "Exponer los portafolios en mesas y el mural en papel continuo sobre el tablero."},
        "caritas": [("¿Me gustó pintar el gran lienzo con mis amigos?", "iconos/1f5bc.svg"), ("¿Encuentro círculos, triángulos y rectángulos?", "iconos/figuras-geometricas.svg"), ("¿Cuidé los trabajos de mi portafolio?", "iconos/1f4c1.svg")],
        "casa": {"vimos": "Creamos un gran lienzo colectivo con trazos, sellos y figuras geométricas, y organizamos nuestro portafolio de arte del año.",
                 "palabras": [("lienzo", "iconos/1f5bc.svg"), ("composición", "iconos/collage.svg"), ("portafolio", "iconos/1f4c1.svg")],
                 "invitacion": "Compartan en familia la carpeta de trabajos del niño, celebrando cada logro, pintura y figura creada durante su año escolar."},
    },
]

# Temas creados (Periodos 3 y 4 de Transición):
# Periodo 3: rondas (unidad 5), texturas (unidad 6)
# Periodo 4: historias (unidad 7), lienzo (unidad 8)
# Codepoints Twemoji 15.1 e íconos utilizados:
# 1f466, 1f483, 1f3b6, 1f3a8, 1f58d, 270f, 1f5bc, 1f3aa, 1f4d6, 1f34e, 1f33b, 1f33c, 1f33f, 1f91d, 1f440, 1f442, 1f449, 1f941, 1f311, 1f3a9, 1f426, circulo, cuadrado, triangulo, rectangulo