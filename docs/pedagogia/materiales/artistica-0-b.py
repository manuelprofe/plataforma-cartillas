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
            ("ronda", "iconos/1f483.svg", "Juego en grupo donde bailamos y cantamos en círculo"),
            ("círculo", "iconos/circulo.svg", "Forma redonda que tomamos al darnos las manos"),
            ("paso", "iconos/1f466.svg", "Movimiento de los pies al ritmo de la canción"),
            ("adelante y atrás", "iconos/1f449.svg", "Desplazarse hacia el frente o hacia la espalda"),
            ("secuencia", "iconos/1f3b6.svg", "Serie de movimientos que se repiten con el ritmo"),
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
                (10, "**Láminas de rondas y rondines.** Observación visual de desplazamientos en grupo", "mirar", "Láminas de rondas", "Identificación de secuencias de baile", "Láminas impresas", ["laminas"]),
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
            {"titulo": "El camino de la ronda", "consigna": "Traza con crayola el camino en círculo que hacen los niños al bailar", "iconos": ["iconos/1f483.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f483.svg", "niños en ronda"), ("iconos/circulo.svg", "círculo del baile")]}],
             "guion": "\"Miren a los niños tomados de las manos y, con una crayola roja, sigan la línea punteada para cerrar el círculo completo de la ronda mientras su compañero revisa que no se rompa el caminito.\"",
             "clave": "Trazado continuo del círculo sin salirse de la línea orientadora."},
            {"titulo": "Completa el patrón de la ronda", "consigna": "Une los pasos en el orden correcto: adelante, atrás y vuelta", "iconos": ["iconos/1f3b6.svg", "iconos/1f449.svg"],
             "imagenes": [{"columnas": 3, "items": [("iconos/1f449.svg", "paso adelante"), ("iconos/1f466.svg", "paso atrás"), ("iconos/1f483.svg", "vuelta")]}],
             "guion": "\"Unan con una línea el niño que va adelante con la flecha que indica avanzar y luego marquen el niño que da una vuelta alegre.\"",
             "clave": "Identificación de la secuencia correcta de los tres movimientos."},
        ],
        "decir": {"titulo": "Mi baile en la ronda", "consigna": "Muestra a tu compañero una secuencia de dos pasos y dile hacia dónde te mueves.", "iconos": ["iconos/1f483.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Doy dos pasos adelante y un salto.\"", "\"En la ronda giramos como un círculo gigante.\"", "\"Me muevo atrás al ritmo del sonido.\""],
                  "turnos": "Un niño hace dos pasos (adelante y atrás); su compañero dice en voz alta los nombres de los movimientos y los repite.",
                  "docente": "Valore la fluidez motriz, el sentido del espacio y el compañerismo durante el juego."},
        "prueba": {"intro": "Goma nos invita a bailar y mover el cuerpo, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra el dibujo donde los niños están bailando en círculo", [("iconos/circulo.svg", "círculo"), ("iconos/rectangulo.svg", "línea"), ("iconos/1f58d.svg", "crayola")], 1),
                       ("Encierra la imagen que representa un paso hacia adelante", [("iconos/1f449.svg", "adelante"), ("iconos/1f311.svg", "sombra"), ("iconos/1f34e.svg", "manzana")], 1),
                       ("Encierra a los niños tomados de las manos para la ronda", [("iconos/1f483.svg", "ronda de niños"), ("iconos/1f941.svg", "tambor"), ("iconos/270f.svg", "lápiz")], 1),
                       ("Encierra el instrumento musical que marca el ritmo del baile", [("iconos/1f3b6.svg", "notas/ritmo"), ("iconos/1f5bc.svg", "cuadro"), ("iconos/1f33f.svg", "hoja")], 1),
                       ("Encierra el dibujo que muestra dar una vuelta completa", [("iconos/1f483.svg", "vuelta/baile"), ("iconos/cuadrado.svg", "cuadrado"), ("iconos/1f442.svg", "oreja")], 1),
                       ("Encierra el camino redondo del piso para recorrer", [("iconos/circulo.svg", "camino redondo"), ("iconos/triangulo.svg", "triángulo"), ("iconos/1f3a9.svg", "máscara")], 1),
                   ],
                   "hacer": "Pida al estudiante que se ponga de pie, dé dos pasos hacia adelante y luego un salto hacia atrás manteniendo el equilibrio.",
                   "observar": ["1 · Ejecuta los dos pasos hacia adelante con soltura", "2 · Realiza el desplazamiento hacia atrás adecuadamente", "3 · Demuestra control espacial y kinestésico"],
                   "sinProyector": "Utilice tiza para marcar el círculo en el piso o láminas impresas ilustradas."},
        "caritas": [("¿Disfruté bailar la ronda en círculo con mis compañeros?", "iconos/1f483.svg"), ("¿Pude moverme adelante y atrás con el ritmo?", "iconos/1f449.svg"), ("¿Respeté el espacio de mi grupo en el baile?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Bailamos la ronda tradicional en círculo, aprendimos a movernos hacia adelante y atrás al ritmo de la música y seguimos secuencias.",
                 "palabras": [("ronda", "iconos/1f483.svg"), ("círculo", "iconos/circulo.svg"), ("paso", "iconos/1f466.svg")],
                 "invitacion": "Enseñen a la familia la ronda aprendida en clase y bailen juntos en círculo en la sala o el patio de la casa."},
    },
    # ------------------------------------------------------------------ 6. Manos a la pintura
    {
        "id": "texturas", "unidad": "u6", "territorio": "Goma, periodo 3 · El taller de estampados", "nombre": "Manos a la pintura", "titulo": "Texturas visuales, sellos y estampados de mi tierra",
        "objetivo": "que el niño experimente con texturas visuales y estampados, utilizando sellos y huellas para crear composiciones plásticas y reconocer la correspondencia uno a uno.",
        "palabras": [
            ("textura", "iconos/1f3a8.svg", "La sensación de cómo se siente o se ve una superficie"),
            ("sello", "iconos/1f58d.svg", "Objeto que dejamos estampado sobre el papel"),
            ("estampado", "iconos/1f33f.svg", "Dibujo que se repite al presionar una forma"),
            ("liso y rugoso", "iconos/1f5bc.svg", "Superficie suave sin grumos o con relieve al tocar"),
            ("mezcla cromática", "iconos/1f3a8.svg", "Unión libre de tonos sobre el lienzo"),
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
            {"titulo": "Liso y rugoso", "consigna": "Colorea de verde las hojas rugosas y de azul la piedra lisa", "iconos": ["iconos/1f3a8.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f33f.svg", "hoja rugosa"), ("iconos/1f5bc.svg", "superficie lisa")]}],
             "guion": "\"Miren los dibujos de la ficha para tocar los bordes rugosos de la hoja y pintarla de verde, y luego pinten la piedra suave de azul con ayuda de su compañero.\"",
             "clave": "Diferenciación de color según la característica sensorial asignada."},
            {"titulo": "Jardín de estampados", "consigna": "Estampa o dibuja un sello de flor en cada tallo contando uno a uno", "iconos": ["iconos/1f33b.svg", "iconos/1f58d.svg"],
             "imagenes": [{"columnas": 3, "items": [("iconos/1f33b.svg", "flor estampada"), ("iconos/1f33c.svg", "flor pequeña"), ("iconos/1f33f.svg", "tallo")]}],
             "guion": "\"Cuenten cuántos tallos hay en la hoja y presionen un sello en la parte superior de cada tallo para que florezca el jardín.\"",
             "clave": "Ubicación de exactamente un estampado por cada tallo (correspondencia uno a uno)."},
        ],
        "decir": {"titulo": "Texturas en mi pintura", "consigna": "Muestra tu hoja estampada a tu compañero y explícale qué formas creaste.", "iconos": ["iconos/1f3a8.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi sello dejó una huella de flor muy bonita.\"", "\"Esta parte de la hoja se siente rugosa.\"", "\"Conté uno, dos y tres estampados.\""],
                  "turnos": "Un niño señala un estampado en su trabajo y cuenta cuántos hizo; su compañero dice si la forma es grande o pequeña.",
                  "docente": "Estimule el uso de vocabulario plástico y el reconocimiento de patrones de sellado."},
        "prueba": {"intro": "Goma nos invita al taller de pintura y texturas, así que escucha atentamente cada ítem que leerá el docente.",
                   "items": [
                       ("Encierra el objeto que se usa para estampar sellos en la hoja", [("iconos/1f58d.svg", "sello/crayola"), ("iconos/1f3b6.svg", "notas"), ("iconos/1f442.svg", "oreja")], 1),
                       ("Encierra la hoja rugosa de la naturaleza", [("iconos/1f33f.svg", "hoja rugosa"), ("iconos/circulo.svg", "círculo"), ("iconos/1f3a9.svg", "máscara")], 1),
                       ("Encierra la paleta con mezclas de colores vivos", [("iconos/1f3a8.svg", "paleta de pintura"), ("iconos/270f.svg", "lápiz"), ("iconos/1f941.svg", "tambor")], 1),
                       ("Encierra el dibujo donde hay tres sellos alineados uno a uno", [("iconos/1f33b.svg", "tres flores selladas"), ("iconos/1f311.svg", "sombra"), ("iconos/1f34e.svg", "manzana")], 1),
                       ("Encierra el cuadro que muestra una textura suave y lisa", [("iconos/1f5bc.svg", "superficie lisa"), ("iconos/triangulo.svg", "triángulo"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra la flor que resulté de presionar el sello de pintura", [("iconos/1f33c.svg", "flor estampada"), ("iconos/rectangulo.svg", "rectángulo"), ("iconos/1f449.svg", "dedo")], 1),
                   ],
                   "hacer": "Proporcione un sello de esponja y pídale al niño estampar dos huellas sobre la hoja respetando el espacio libre.",
                   "observar": ["1 · Carga adecuadamente la pintura sin exceso", "2 · Estampa mediante presión vertical limpia", "3 · Realiza exactamente las dos huellas solicitadas"],
                   "sinProyector": "Utilice esponjas con témpera o sellos de papita sobre papel periódico."},
        "caritas": [("¿Disfruté estampar sellos de colores en el papel?", "iconos/1f3a8.svg"), ("¿Sé cuál es una superficie rugosa y una lisa?", "iconos/1f33f.svg"), ("¿Ayudé a limpiar la mesa con mi grupo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Experimentamos con sellos y estampados de colores, exploramos texturas lisas y rugosas y contamos sellos uno a uno.",
                 "palabras": [("textura", "iconos/1f3a8.svg"), ("sello", "iconos/1f58d.svg"), ("estampado", "iconos/1f33f.svg")],
                 "invitacion": "Busquen en el patio una hoja de árbol con venas resaltadas y usen crayolas sobre una hoja blanca colocada encima para descubrir la textura de la naturaleza."},
    },
    # ------------------------------------------------------------------ 7. Historias teatrales
    {
        "id": "historias", "unidad": "u7", "territorio": "Goma, periodo 4 · Historias del Catatumbo", "nombre": "Historias teatrales", "titulo": "Relatos cortos, títeres de papel y el escenario de Goma",
        "objetivo": "que el niño escenifique relatos cortos inspirados en la narrativa oral de la región, manipulando personajes sencillos e identificando el inicio, nudo y desenlace.",
        "palabras": [
            ("historia", "iconos/1f4d6.svg", "Relato con personajes que viven una aventura"),
            ("títere", "iconos/1f3a9.svg", "Personaje de papel que movemos con los dedos"),
            ("escenario", "iconos/1f3aa.svg", "Lugar donde los personajes actúan la historia"),
            ("inicio", "iconos/1f34e.svg", "Cómo empieza el cuento y dónde ocurre"),
            ("final", "iconos/1f33b.svg", "Cómo termina la aventura de los personajes"),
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
            {"titulo": "Los personajes de mi cuento", "consigna": "Colorea los títeres de dedo y encierra al personaje principal de la historia", "iconos": ["iconos/1f3a9.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3a9.svg", "títere personaje"), ("iconos/1f426.svg", "pajarito cantor")]}],
             "guion": "\"Decoren sus títeres de dedo con crayolas alegres y encierren con un círculo rojo el personaje del pajarito que comienza la historia.\"",
             "clave": "Coloreado de figuras y selección del personaje indicado en la consigna."},
            {"titulo": "Inicio y final de la historia", "consigna": "Une la manzana con el inicio del relato y la estrella con el final feliz", "iconos": ["iconos/1f4d6.svg", "iconos/1f34e.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f34e.svg", "inicio del cuento"), ("iconos/1f33b.svg", "final del cuento")]}],
             "guion": "\"Miren el cuento ilustrado y unan la manzana verde con la primera escena donde el títere despierta, y la flor con la escena final donde se despedían.\"",
             "clave": "Comprensión del orden cronológico (inicio y final) en la secuencia."},
        ],
        "decir": {"titulo": "Un cuento corto", "consigna": "Presenta tu títere a tu compañero y dile qué hace al inicio y al final de la historia.", "iconos": ["iconos/1f4d6.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi títere es un conejito que vive en la montaña.\"", "\"Al inicio sale a pasear y al final se va a descansar.\"", "\"Hago una voz divertida para actuar.\""],
                  "turnos": "Un niño mueve su títere y dice su frase; su compañero hace actuar al suyo respondiendo el saludo.",
                  "docente": "Observe el respeto de los turnos de habla y la creatividad en la expresión oral de la historia."},
        "prueba": {"intro": "Goma nos invita a disfrutar del teatro de títeres, así que escucha atentamente cada consigna que leerá el docente.",
                   "items": [
                       ("Encierra el títere de dedo listo para actuar", [("iconos/1f3a9.svg", "títere de dedo"), ("iconos/1f941.svg", "tambor"), ("iconos/1f58d.svg", "crayola")], 1),
                       ("Encierra el libro de cuentos donde viven las historias", [("iconos/1f4d6.svg", "libro de historias"), ("iconos/circulo.svg", "círculo"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra el escenario de teatrino con su cortina", [("iconos/1f3aa.svg", "escenario teatrino"), ("iconos/270f.svg", "lápiz"), ("iconos/1f33f.svg", "hoja")], 1),
                       ("Encierra la manzana que señala el inicio del cuento", [("iconos/1f34e.svg", "manzana inicio"), ("iconos/1f311.svg", "sombra"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la flor que muestra el final feliz de la historia", [("iconos/1f33b.svg", "flor final"), ("iconos/triangulo.svg", "triángulo"), ("iconos/1f442.svg", "oreja")], 1),
                       ("Encierra la carita que escucha atenta la función de teatro", [("iconos/1f440.svg", "espectador atento"), ("iconos/1f3a8.svg", "paleta"), ("iconos/1f449.svg", "dedo")], 1),
                   ],
                   "hacer": "Pida al estudiante que se ponga su títere de dedo y salude a la clase usando una voz modulada diferente a la suya.",
                   "observar": ["1 · Mantiene el títere erguido en el dedo", "2 · Modula el tono de voz para personificar", "3 · Realiza una frase de saludo comprensible"],
                   "sinProyector": "Utilice títeres de dedo elaborados en papel o sobrecitos recortados."},
        "caritas": [("¿Me divertí creando y actuando con mi títere de dedo?", "iconos/1f3a9.svg"), ("¿Sé cómo empieza y termina una historia corta?", "iconos/1f4d6.svg"), ("¿Escuché con respeto las historias de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Escenificamos historias cortas con títeres de dedo, identificamos cómo empieza y termina un cuento y practicamos voces divertidas.",
                 "palabras": [("historia", "iconos/1f4d6.svg"), ("títere", "iconos/1f3a9.svg"), ("escenario", "iconos/1f3aa.svg")],
                 "invitacion": "Con un calcetín viejo o un sobre de papel, ayuden al niño a armar un títere casero para que represente su cuento preferido antes de dormir."},
    },
    # ------------------------------------------------------------------ 8. El gran lienzo del aula
    {
        "id": "lienzo", "unidad": "u8", "territorio": "Goma, periodo 4 · El gran lienzo del aula", "nombre": "El gran lienzo del aula", "titulo": "Composición colectiva, figuras geométricas e integración artística",
        "objetivo": "que el niño consolide sus aprendizajes integrando trazos, sellos y figuras geométricas en un gran lienzo colectivo y organizando su portafolio artístico.",
        "palabras": [
            ("lienzo", "iconos/1f5bc.svg", "Gran espacio o papel donde creamos la obra colectiva"),
            ("composición", "iconos/1f3a8.svg", "Organización de formas, trazos y colores en el cuadro"),
            ("galería", "iconos/1f5bc.svg", "Exposición donde mostramos nuestras creaciones del año"),
            ("figuras geométricas", "iconos/circulo.svg", "Círculos, triángulos y rectángulos ensamblados"),
            ("portafolio", "iconos/1f4d6.svg", "Colección de los trabajos artísticos creados con Goma"),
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
            {"titulo": "Figuras en el gran lienzo", "consigna": "Encuentra y colorea de amarillo los círculos y de azul los triángulos en el mural", "iconos": ["iconos/1f5bc.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 3, "items": [("iconos/circulo.svg", "círculo amarillo"), ("iconos/triangulo.svg", "triángulo azul"), ("iconos/rectangulo.svg", "rectángulo verde")]}],
             "guion": "\"Miren el mural de la ficha para buscar las figuras geométricas ocultas, pinten los círculos de amarillo y los triángulos de azul, y pidan a su compañero que los ayude a contar cuántos encontraron.\"",
             "clave": "Correcta discriminación visual y coloreado de círculos y triángulos."},
            {"titulo": "La portada de mi portafolio", "consigna": "Dibuja a Goma y decora el marco de tu carpeta con sellos y trazos de colores", "iconos": ["iconos/1f4d6.svg", "iconos/1f3a8.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f5bc.svg", "portafolio de arte"), ("iconos/1f3a8.svg", "paleta decorada")]}],
             "guion": "\"Esta es la portada de tu carpeta de arte, así que dibuja en el centro tu cara o a Goma sonriendo y decora los bordes con trazos libres y sellos de todos los colores.\"",
             "clave": "Creación libre con uso expresivo del color, trazos y figuras decorativas."},
        ],
        "decir": {"titulo": "Nuestra galería de arte", "consigna": "Muestra tu portafolio a tu compañero y cuéntale cuál fue tu trabajo favorito del año.", "iconos": ["iconos/1f5bc.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi trabajo favorito fue el de los sellos de flores.\"", "\"En el mural hice un árbol con un rectángulo y un círculo.\"", "\"Guardé todas mis pinturas en el portafolio.\""],
                  "turnos": "Un niño abre su carpeta y muestra su obra preferida explicando por qué le gusta; su compañero le da un aplauso y luego muestra el suyo.",
                  "docente": "Promueva el orgullo por el trabajo propio y el respeto por el arte de los demás compañeros."},
        "prueba": {"intro": "Goma felicita a los pequeños artistas, así que escucha atentamente la última evaluación que leerá el docente.",
                   "items": [
                       ("Encierra el gran lienzo de pintura donde todos creamos juntos", [("iconos/1f5bc.svg", "lienzo mural"), ("iconos/1f941.svg", "tambor"), ("iconos/1f442.svg", "oreja")], 1),
                       ("Encierra el portafolio de trabajos que guardamos durante el año", [("iconos/1f4d6.svg", "portafolio"), ("iconos/1f311.svg", "sombra"), ("iconos/270f.svg", "lápiz")], 1),
                       ("Encierra la figura de un círculo que usamos para armar sol o flores", [("iconos/circulo.svg", "círculo"), ("iconos/rectangulo.svg", "rectángulo"), ("iconos/1f3a9.svg", "máscara")], 1),
                       ("Encierra la paleta con todos los colores para pintar el mural", [("iconos/1f3a8.svg", "paleta cromática"), ("iconos/1f34e.svg", "manzana"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra el triángulo que sirve como techo de las casas en la obra", [("iconos/triangulo.svg", "triángulo"), ("iconos/cuadrado.svg", "cuadrado"), ("iconos/1f449.svg", "dedo")], 1),
                       ("Encierra la galería expuesta con todas las obras del salón", [("iconos/1f5bc.svg", "galería expuesta"), ("iconos/1f33f.svg", "hoja"), ("iconos/1f3b6.svg", "notas")], 1),
                   ],
                   "hacer": "Pida al estudiante que seleccione una figura geométrica de papel (círculo o rectángulo) y la ubique sobre el mural del aula explicando qué representa.",
                   "observar": ["1 · Nombra correctamente la figura geométrica elegida", "2 · Ubica la figura con sentido dentro del mural", "3 · Expresa verbalmente una idea sobre su creación"],
                   "sinProyector": "Exponer los portafolios en mesas y el mural en papel continuo sobre el tablero."},
        "caritas": [("¿Me sentí feliz al pintar el gran lienzo con mis amigos?", "iconos/1f5bc.svg"), ("¿Sé reconocer círculos, triángulos y rectángulos?", "iconos/circulo.svg"), ("¿Disfruté todo el año de arte con Goma?", "iconos/1f3a8.svg")],
        "casa": {"vimos": "Creamos un gran lienzo colectivo con trazos, sellos y figuras geométricas, y organizamos nuestro portafolio de arte del año.",
                 "palabras": [("lienzo", "iconos/1f5bc.svg"), ("composición", "iconos/1f3a8.svg"), ("portafolio", "iconos/1f4d6.svg")],
                 "invitacion": "Compartan en familia la carpeta de trabajos del niño, celebrando cada logro, pintura y figura creada durante su año escolar."},
    },
]

# Temas creados (Periodos 3 y 4 de Transición):
# Periodo 3: rondas (u5), texturas (u6)
# Periodo 4: historias (u7), lienzo (u8)
# Codepoints Twemoji 15.1 e íconos utilizados:
# 1f466, 1f483, 1f3b6, 1f3a8, 1f58d, 270f, 1f5bc, 1f3aa, 1f4d6, 1f34e, 1f33b, 1f33c, 1f33f, 1f91d, 1f440, 1f442, 1f449, 1f941, 1f311, 1f3a9, 1f426, circulo, cuadrado, triangulo, rectangulo