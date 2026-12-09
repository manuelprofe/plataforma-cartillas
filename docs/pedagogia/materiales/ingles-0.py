# Materiales del docente de Inglés · Transición · periodo 1 (El cuaderno de Postal).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Palabra: (inglés, imagen, descripción de la imagen, en español, cómo suena para un hispanohablante).
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3], número de la respuesta).
# Canciones y juegos: solo de dominio público (tradicionales). Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Postal"
IMAGEN_GUIA = "personajes/postal-saludar.webp"
TERRITORIO = "Postales · Página 1"
VOZ_PALABRAS = "en-US"
HORA_TIPO = ("Clase de 45 minutos para transición: 5 saludo en inglés y ronda · 10 con el cuerpo (TPR: el niño hace lo que oye) · 10 láminas o juego proyectado (mirar y escuchar) · "
             "10 ficha en parejas · 5 decir, solo si el niño quiere (coro, susurro o títere) · 5 cierre con caritas. "
             "El niño oye y entiende antes de hablar: señalar, tocar o moverse ya es responder (Krashen). Nadie habla solo frente al grupo. "
             "Las calcomanías del docente (participar y trabajar con otros) se marcan en la lista impresa del grupo. Nunca se quitan.")

# Imágenes con nombre, repetidas en varios temas (imagen, nombre).
HELLO = ("iconos/1f44b.svg", "Hello")
MORNING = ("iconos/good-morning.svg", "Good morning")
BYE = ("iconos/goodbye.svg", "Goodbye")
NAME = ("iconos/1f4db.svg", "My name is")
FACE = ("iconos/1f642.svg", "face")
EYES = ("iconos/1f440.svg", "eyes")
MOUTH = ("iconos/1f444.svg", "mouth")
NOSE = ("iconos/1f443.svg", "nose")
HEAD = ("iconos/head.webp", "head")
SHOULDERS = ("iconos/1f937.svg", "shoulders")
KNEES = ("iconos/1f9b5.svg", "knees")
TOES = ("iconos/1f9b6.svg", "toes")
RED = ("iconos/1f534.svg", "red")
YELLOW = ("iconos/1f7e1.svg", "yellow")
BLUE = ("iconos/1f535.svg", "blue")
ONE = ("iconos/one.svg", "one")
TWO = ("iconos/two.svg", "two")
THREE = ("iconos/three.svg", "three")
BALL = ("iconos/ball.svg", "ball")
DOLL = ("iconos/1fa86.svg", "doll")
BIKE = ("iconos/1f6b2.svg", "bike")
CAR = ("iconos/1f697.svg", "car")
JUMP = ("iconos/1f938.svg", "jump")
RUN = ("iconos/1f3c3.svg", "run")
PLAY = ("iconos/1fa81.svg", "play")
CIRCLE = ("iconos/circle.svg", "circle")
TRIANGLE = ("iconos/triangle.svg", "triangle")
SQUARE = ("iconos/square.svg", "square")
BIG = ("iconos/big.svg", "big")
SMALL = ("iconos/small.svg", "small")
ROUND = ("iconos/ball.svg", "round")
STAR = ("iconos/2b50.svg", "star")

TEMAS = [
    # ------------------------------------------------------------------ 1. Saludos
    {
        "id": "saludo", "unidad": "p1", "nombre": "Hello!", "titulo": "Hello, Good morning, Goodbye y My name is…",
        "objetivo": "que el niño reconozca de oído Hello, Good morning y Goodbye y responda con un gesto o una palabra, y que se anime a decir My name is… con su nombre o apodo, sin presión.",
        "palabras": [
            ("Hello", "iconos/1f44b.svg", "Una mano que saluda", "hola", "jelóu"),
            ("Good morning", "iconos/good-morning.svg", "Un sol que sale por la mañana", "buenos días", "gud mórnin"),
            ("Goodbye", "iconos/goodbye.svg", "Una mano que dice adiós", "adiós", "gud-bái"),
            ("My name is…", "iconos/1f4db.svg", "Una escarapela con el nombre", "me llamo…", "mái néim is"),
        ],
        "frases": [
            "\"**Hello**, friends!\" con la mano en alto; los niños responden con la mano o con \"hello\".",
            "\"**Good morning**, class.\" Cada día, en la puerta, con el mismo gesto.",
            "\"**My name is** (su nombre).\" El docente la dice primero y deja que el niño la repita si quiere.",
            "\"**Goodbye**, see you tomorrow.\" Cierra la clase con la misma seña de adiós.",
        ],
        "errores": [
            ("Responde \"hola\" en español", "Entiende, pero aún no usa la palabra nueva", "Acepte y diga: \"sí, hola: **hello**\". Es comprensión, no error."),
            ("Dice \"jelo\" o \"gudmorning\"", "Pronuncia con los sonidos del español", "No corrija: repita usted la palabra bien, despacio, frente a todos."),
            ("Se queda callado al decir su nombre", "Le da pena o no entiende la pregunta", "Muestre la escarapela y deje que la señale o que la diga en coro con otros."),
            ("Mezcla Good morning con Goodbye", "Ambas empiezan con \"good\"", "Asocie cada una con su gesto: sol que sale, mano que se despide."),
            ("Dice \"my name is\" sin su nombre", "Repite la frase como una sola palabra", "Hágalo con el títere: el títere dice la frase y el niño completa con su nombre."),
        ],
        "entorno": [
            "La entrada del colegio: saludar en la puerta cada mañana.",
            "La casa: saludar a la abuela y a los vecinos al salir.",
            "La calle de Los Patios: el saludo con el tendero, el conductor del bus, el vecino.",
            "La escarapela o el nombre del cuaderno: el nombre que ya usan todos los días.",
        ],
        "viene": "los saludos y el nombre que el niño ya usa en español en casa y en las rondas del colegio (\"Los pollitos dicen\", la ronda de saludo).",
        "prepara": "el periodo 2 de transición: preguntar y decir cómo se siente (How are you? I am happy), y en primero de inglés presentarse con nombre, edad y una frase más (I am six).",
        "misiones": {"postal-hello": "Escucha y toca el saludo que oye.", "postal-hello-2": "Dice hello con Postal; el intento siempre suma.", "postal-hello-3": "Busca las parejas de saludos."},
        "juegosAula": ["**Saludo con títere:** el títere de bolsa de papel saluda a cada niño en inglés y espera su gesto.", "**Simon says** (juego tradicional) con \"Wave hello\", \"Wave goodbye\".", "**Mi escarapela:** cada niño decora su nombre; el docente lo nombra con \"My name is…\"."],
        "laminas": "Una lámina por saludo. Muéstrela, haga el gesto, diga la palabra en inglés y deje que el grupo la imite con el cuerpo antes de hablar.",
        "clases": {
            1: {"titulo": "Clase 1: oír y saludar con el cuerpo", "momentos": [
                (5, "**Saludo y ronda.** En la puerta: \"Hello!\" con la mano a cada niño. Todos hacen el gesto de saludar", "hacer", "Su voz y el títere", "Quién responde con gesto o palabra", "Igual"),
                (10, "**Simon says con saludos.** \"Simon says: wave hello\", \"wave goodbye\". Luego un paseo por el salón dando la mano y diciendo \"Hello\"", "hacer", "Un títere de bolsa", "Quién entiende sin mirar al vecino", "Igual: no usa proyector", ["guia"]),
                (10, "**Láminas.** Muestre Hello, Good morning y Goodbye con su gesto. Los niños imitan; no se pide hablar", "mirar", "Láminas", "Qué saludo reconocen primero", "Láminas impresas en el tablero", ["laminas"]),
                (10, "**Ficha 1 \"Hello o Goodbye\"** en parejas", "hacer", "Ficha 1", "Quién ayuda al compañero (colaborar)", "Igual: es papel", ["ficha-1"]),
                (5, "**Decir.** Solo quien quiere: en coro o con el títere", "decir", "Títere", "Quién se anima a decir una palabra", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas y \"Goodbye\"", "autoevaluar", "Hoja de caritas", "Cómo se sienten", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: mi nombre y el reto", "momentos": [
                (5, "**Repaso con el cuerpo.** \"Good morning\" con el gesto del sol; \"Goodbye\" con la mano", "hacer", "Su voz", "Quién ya no necesita mirar al docente", "Igual"),
                (10, "**Juego proyectado.** \"Hello!\" o \"Hello pairs\" para todo el grupo: los niños señalan lo que oyen", "mirar", "Juego de la Sala", "Quién anticipa la respuesta", "Tarjetas de saludos en el piso: el grupo salta a la que oye"),
                (10, "**Ficha 2 \"Mi escarapela\"** en parejas", "hacer", "Ficha 2, colores", "Quién ayuda con el nombre", "Igual", ["ficha-2"]),
                (10, "**El reto de Postal** (6 ítems). Cada ítem se dice dos veces", "mirar", "Pantallas del reto; hojas", "Se registra en la clave", "Diga el ítem y muestre las tres opciones dibujadas en el tablero", ["prueba"]),
                (5, "**Observación de hacer.** Mientras tanto, pida a algunos niños tres respuestas con el cuerpo y marque", "decir", "Lista de cotejo del reto", "Lo hizo o todavía no", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota para la casa", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Hello o Goodbye", "consigna": "Escucha y señala con tu compañero", "iconos": ["iconos/1f442.svg", "iconos/1f449.svg"],
             "imagenes": [{"columnas": 3, "items": [BYE, HELLO, MORNING, MORNING, BYE, HELLO]}],
             "guion": "\"Voy a decir un saludo en inglés. Entre los dos ponen el dedo en el dibujo. Uno señala y el otro mira; luego cambian.\" Dicte: **Hello** · **Good morning** · **Goodbye** · **Hello** · **Goodbye** · **Good morning**. Cada palabra dos veces.",
             "clave": "Hello (fila 1, columna 2) · Good morning (fila 1, columna 3) · Goodbye (fila 1, columna 1) · Hello (fila 2, columna 3) · Goodbye (fila 2, columna 2) · Good morning (fila 2, columna 1). No se califica."},
            {"titulo": "Mi escarapela", "consigna": "Dibuja tu cara y pon tu nombre en la escarapela", "iconos": ["iconos/1f442.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [NAME, HELLO], "etiquetas": False}],
             "guion": "\"Aquí hay una escarapela. Dibujen su cara y pongan su nombre o su apodo; si no escriben, pueden dibujar algo que los represente.\" Diga \"My name is…\" con su nombre y el del compañero; el niño repite solo si quiere.",
             "clave": "Vale cualquier dibujo y el nombre en letras, en copia o dibujado. Si el niño dice \"my name is…\", marque pronunciar en la lista; si no, no pasa nada."},
        ],
        "decir": {"titulo": "Hello, my name is…", "consigna": "Saluda a tu compañero y dile cómo te llamas, o muestra tu escarapela.", "iconos": ["iconos/1f44b.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Hello!\"", "\"My name is Ana.\"", "\"Goodbye!\""],
                  "turnos": "A saluda con la mano y dice \"Hello\". B responde con la mano o con \"hello\". Luego A muestra su escarapela y dice (si quiere) \"My name is…\". Cambian. Se puede hacer con el títere.",
                  "docente": "Escuche sin interrumpir. Si el niño dice \"hola\", responda \"hello\" y siga. Marca participar, pronunciar y colaborar en la lista. Nadie habla solo frente al grupo."},
        "prueba": {"intro": "Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la frase en español y la palabra en inglés dos veces; el niño encierra el dibujo.",
                   "items": [
                       ("Encierra el **Hello**", [BYE, HELLO, MORNING], 2),
                       ("Encierra el **Goodbye**", [BYE, NAME, HELLO], 1),
                       ("Encierra el **Good morning**", [HELLO, NAME, MORNING], 3),
                       ("Encierra el **My name is**", [MORNING, NAME, BYE], 2),
                       ("Encierra el **Good morning**", [MORNING, BYE, HELLO], 1),
                       ("Encierra el **Goodbye**", [HELLO, MORNING, BYE], 3),
                   ],
                   "hacer": "Con su cuerpo, el niño responde tres órdenes que usted dice: wave hello, wave goodbye y señalar su escarapela cuando oye \"my name is\".",
                   "observar": ["1 · wave hello", "2 · wave goodbye", "3 · señala su escarapela"],
                   "sinProyector": "dibuje las tres opciones de cada fila en el tablero o use las láminas impresas; diga el ítem dos veces."},
        "caritas": [("¿Entendí Hello y Goodbye?", "iconos/1f44b.svg"), ("¿Me animé a decir mi nombre?", "iconos/1f4db.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos Hello, Good morning y Goodbye, y a presentarnos con My name is… Lo hicimos con gestos, un títere y juegos. No necesitan hablar inglés: basta saludar con el niño.",
                 "palabras": [("Hello", "iconos/1f44b.svg", "hola", "jelóu"), ("Good morning", "iconos/good-morning.svg", "buenos días", "gud mórnin"), ("Goodbye", "iconos/goodbye.svg", "adiós", "gud-bái")],
                 "invitacion": "al despertar diga \"Good morning\" con el niño y al salir \"Goodbye\"; pídale que salude así a un familiar. Si no quiere, basta con el gesto."},
    },
    # ------------------------------------------------------------------ 2. La cara y el cuerpo
    {
        "id": "cara", "unidad": "p1", "nombre": "My face", "titulo": "Face, eyes, mouth, nose; head, shoulders, knees and toes",
        "objetivo": "que el niño reconozca de oído las partes de la cara y del cuerpo, las toque o señale al oírlas y siga la canción \"Head, shoulders, knees and toes\" con el cuerpo.",
        "palabras": [
            ("face", "iconos/1f642.svg", "Una cara sonriente", "cara", "feis"), ("eyes", "iconos/1f440.svg", "Dos ojos", "ojos", "áis"),
            ("mouth", "iconos/1f444.svg", "Una boca", "boca", "máuz"), ("nose", "iconos/1f443.svg", "Una nariz", "nariz", "nóus"),
            ("head", "iconos/head.webp", "Una cabeza", "cabeza", "jed"), ("shoulders", "iconos/1f937.svg", "Una persona que sube los hombros", "hombros", "shóul-ders"),
            ("knees", "iconos/1f9b5.svg", "Una pierna con la rodilla", "rodillas", "niis"), ("toes", "iconos/1f9b6.svg", "Un pie con los dedos", "dedos del pie", "tóus"),
        ],
        "frases": [
            "\"**Touch your nose.**\" con el gesto; el niño toca su propia nariz.",
            "\"**Show me your eyes.**\" Se acepta señalar o cerrar los ojos.",
            "Canción tradicional (dominio público): \"Head, shoulders, knees and toes, knees and toes\", tocando cada parte.",
            "\"Where is your **mouth**?\" y el niño la señala; no se pide la respuesta hablada.",
        ],
        "errores": [
            ("Toca la parte equivocada", "Aún asocia lento el sonido con la parte", "Hágalo con él: toque su propia parte y diga la palabra despacio. No lo señale al grupo."),
            ("Confunde knees y toes", "Suenan parecido y están cerca en la canción", "Cante lento tocando una por una; luego más rápido."),
            ("Dice \"nariz\" en vez de nose", "Responde en español porque entiende", "Acepte y repita \"sí, **nose**\". Entendió: eso cuenta."),
            ("Se ríe o no sigue el ritmo", "Es juego y se emociona", "Acepte: el ritmo mejora con la repetición; baje la velocidad."),
            ("Dice \"shoulders\" como \"chulders\"", "Sonidos del español", "No corrija: repita usted la palabra bien y siga."),
        ],
        "entorno": [
            "El patio y la cancha: calentar tocando la cabeza, los hombros y las rodillas antes de jugar.",
            "La casa: el aseo de la mañana: lavar la cara, los ojos, la boca, la nariz.",
            "El espejo del baño: mirar las partes de la cara.",
            "Las rondas del colegio: \"Cabeza, hombros, rodillas y pies\" en español.",
        ],
        "viene": "\"Hello\": el niño ya sabe seguir una orden corta del docente con el cuerpo; ahora las órdenes nombran el cuerpo. También las rondas en español de partes del cuerpo.",
        "prepara": "el periodo 2: \"How are you?\" y las emociones se muestran con la cara (happy, sad); y en primero, decir lo que le duele o lo que ve con partes del cuerpo (I have two eyes).",
        "misiones": {"postal-face": "Escucha y toca la parte de la cara que oye.", "postal-face-2": "Atrapa la parte de la cara que dice Postal.", "postal-face-3": "Dice la parte de la cara; el intento suma."},
        "juegosAula": ["**Simon says del cuerpo:** \"Simon says: touch your nose\"; si el docente no dice Simon, nadie se mueve (sin eliminar a nadie: los que se equivocan hacen una vuelta).", "**Head, shoulders, knees and toes** cantada cada vez más rápido (dominio público).", "**Cara para completar:** cada niño pega ojos, nariz y boca en una cara en blanco (imprimible)."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, el docente toca la parte en su propia cara; los niños la tocan en la suya y luego miran la lámina.",
        "clases": {
            1: {"titulo": "Clase 1: tocar y cantar", "momentos": [
                (5, "**Saludo y ronda.** \"Hello!\" y un estiramiento: \"touch your head, touch your shoulders\" mientras todos imitan", "hacer", "Su voz", "Quién sigue el gesto", "Igual"),
                (10, "**Simon says con la cara.** \"Touch your nose\", \"eyes\", \"mouth\". Luego la canción despacio con las manos", "hacer", "Su cuerpo", "Quién toca sin mirar al vecino", "Igual: no necesita proyector", ["guia"]),
                (10, "**Láminas.** Muestre de a dos (eyes y nose, mouth y face...). Los niños tocan su cara y luego miran", "mirar", "Láminas", "Qué partes cuestan", "Láminas impresas en el tablero", ["laminas"]),
                (10, "**Ficha 1 \"Touch and point\"** en parejas", "hacer", "Ficha 1", "Quién ayuda al compañero (colaborar)", "Igual: es papel", ["ficha-1"]),
                (5, "**Decir.** En coro cantan una vez la canción; quien quiere dice la parte que toca", "decir", "Su cuerpo", "Quién se anima a cantar o decir una palabra", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Cómo se sienten", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: armar la cara y el reto", "momentos": [
                (5, "**Repaso con el cuerpo.** \"Touch your head... knees\" cada vez más rápido", "hacer", "Su voz", "Quién ya no necesita mirar", "Igual"),
                (10, "**Juego proyectado.** \"My face\" o \"Catch my face\" para todo el grupo: los niños señalan lo que oyen", "mirar", "Juego de la Sala", "Quién anticipa la parte", "Un niño toca la parte que el docente dice y el grupo lo sigue"),
                (10, "**Ficha 2 \"Arma la cara\"** en parejas", "hacer", "Ficha 2, tijeras, pegante", "Quién coloca bien cada parte", "Igual", ["ficha-2"]),
                (10, "**El reto de Postal** (6 ítems). Cada ítem se dice dos veces", "mirar", "Pantallas del reto; hojas", "Se registra en la clave", "Diga el ítem y muestre las tres opciones dibujadas en el tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida a algunos niños tres partes con el cuerpo y marque", "decir", "Lista de cotejo del reto", "Lo hizo o todavía no", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota para la casa", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Touch and point", "consigna": "Escucha y señala con tu compañero", "iconos": ["iconos/1f442.svg", "iconos/1f449.svg"],
             "imagenes": [{"columnas": 3, "items": [EYES, NOSE, MOUTH, HEAD, KNEES, TOES]}],
             "guion": "\"Voy a decir una parte en inglés. Entre los dos ponen el dedo en el dibujo. Uno señala y el otro mira; luego cambian.\" Dicte: **nose** · **toes** · **eyes** · **head** · **mouth** · **knees**. Cada palabra dos veces; pídales que se toquen esa parte.",
             "clave": "nose (fila 1, columna 2) · toes (fila 2, columna 3) · eyes (fila 1, columna 1) · head (fila 2, columna 1) · mouth (fila 1, columna 3) · knees (fila 2, columna 2). No se califica."},
            {"titulo": "Arma la cara", "consigna": "Recorta y pega los ojos, la nariz y la boca en la cara", "iconos": ["iconos/2702.svg", "iconos/1f91d.svg"],
             "imagenes": [{"titulo": "Recorta", "columnas": 3, "items": [EYES, NOSE, MOUTH], "recortable": True}, {"columnas": 1, "items": [FACE], "etiquetas": False}],
             "guion": "\"Recorten y pongan cada parte en su lugar. Mientras pegan, digan en voz baja: eyes, nose, mouth.\" Uno recorta y el otro pega; luego cambian. Pase por las mesas diciendo la palabra cuando el niño pega la parte.",
             "clave": "Ojos arriba, nariz en el centro, boca abajo. Vale cualquier cara con las tres partes, aunque no quede exacta."},
        ],
        "decir": {"titulo": "Touch your…", "consigna": "Dile una parte a tu compañero y míralo tocarla. Luego cambian.", "iconos": ["iconos/1f444.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Touch your nose.\"", "\"Head, shoulders, knees and toes.\"", "\"This is my mouth.\""],
                  "turnos": "A dice (o susurra) una parte en inglés. B la toca. Luego cambian. Si A no quiere hablar, señala la parte en el dibujo y B la toca.",
                  "docente": "Escuche sin interrumpir. Si oye \"nariz\", repita \"sí, nose\" y siga. Marca participar, pronunciar y colaborar. La canción se canta en coro; nadie solo."},
        "prueba": {"intro": "Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la frase en español y la palabra en inglés dos veces; el niño encierra el dibujo.",
                   "items": [
                       ("Encierra la **nose**", [EYES, MOUTH, NOSE], 3),
                       ("Encierra los **eyes**", [EYES, FACE, NOSE], 1),
                       ("Encierra la **mouth**", [NOSE, MOUTH, HEAD], 2),
                       ("Encierra la **head**", [SHOULDERS, HEAD, KNEES], 2),
                       ("Encierra las **knees**", [KNEES, TOES, SHOULDERS], 1),
                       ("Encierra los **toes**", [KNEES, SHOULDERS, TOES], 3),
                   ],
                   "hacer": "Con su cuerpo, el niño toca tres partes que usted dice en inglés (por ejemplo: touch your nose, touch your knees, touch your head).",
                   "observar": ["1 · nose", "2 · knees", "3 · head"],
                   "sinProyector": "dibuje las tres opciones de cada fila en el tablero o use las láminas impresas; diga la palabra dos veces."},
        "caritas": [("¿Toqué la parte que oí?", "iconos/1f443.svg"), ("¿Canté con mi cuerpo?", "iconos/1f937.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos las partes de la cara y del cuerpo en inglés: face, eyes, mouth, nose, head, shoulders, knees y toes. Cantamos Head, shoulders, knees and toes con el cuerpo.",
                 "palabras": [("nose", "iconos/1f443.svg", "nariz", "nóus"), ("eyes", "iconos/1f440.svg", "ojos", "áis"), ("mouth", "iconos/1f444.svg", "boca", "máuz")],
                 "invitacion": "al lavarse la cara o al vestirse, pida: \"touch your nose\", \"touch your eyes\". Cante con él Head, shoulders, knees and toes; si no lo saben, basta con tocarse las partes."},
    },
    # ------------------------------------------------------------------ 3. Colores
    {
        "id": "colores", "unidad": "p1", "nombre": "Colors", "titulo": "Red, yellow y blue",
        "objetivo": "que el niño reconozca de oído red, yellow y blue, los señale en objetos del salón y diga el color si quiere, sin presión.",
        "palabras": [
            ("red", "iconos/1f534.svg", "Un círculo rojo", "rojo", "red"), ("yellow", "iconos/1f7e1.svg", "Un círculo amarillo", "amarillo", "yé-lou"),
            ("blue", "iconos/1f535.svg", "Un círculo azul", "azul", "blu"),
        ],
        "frases": [
            "\"**Show me red.**\" El niño señala algo rojo del salón.",
            "\"What color is it? It's **yellow**.\" El docente responde, el niño señala o repite.",
            "\"**Touch** something **blue**.\" Todos buscan y tocan algo azul.",
            "\"Pick up a **red** crayon.\" El niño entrega el color pedido.",
        ],
        "errores": [
            ("Confunde red y blue", "Ambas son cortas y suenan parecido", "Muestre los colores uno al lado del otro y diga la palabra con un objeto real."),
            ("Dice \"amarillo\" y no yellow", "Entiende pero aún no usa la palabra", "Acepte y complete: \"sí, **yellow**\"."),
            ("Pronuncia \"yelo\" para yellow", "Sonidos del español", "No corrija: repita usted despacio, y siga."),
            ("Nombra el color por el objeto (\"de banano\")", "Relaciona el color con algo conocido", "Acepte: \"sí, color de banano: **yellow**\"."),
            ("No distingue los tonos", "Los matices se mezclan", "Use objetos de color puro (tapa roja, tiza amarilla) y evite matices."),
        ],
        "entorno": [
            "La bandera de Colombia: amarillo, azul y rojo, que los niños ven todos los días.",
            "La ropa del uniforme y los cuadernos, con sus colores.",
            "El mercado de Los Patios: el tomate (red), el banano (yellow), el cielo (blue).",
            "Las tizas, los colores y los crayones del salón.",
        ],
        "viene": "los colores que el niño ya conoce en español (rojo, amarillo, azul) y la bandera de Colombia que ya vio en las izadas de bandera del colegio.",
        "prepara": "el periodo 2: colores nuevos (green, orange, purple) con el repaso de red, yellow y blue; y en primero, describir objetos con color y tamaño (a big red ball).",
        "misiones": {"postal-colors": "Escucha y toca el color que oye.", "postal-colors-2": "Atrapa el color que dice Postal.", "postal-colors-3": "Dice el color; el intento suma."},
        "juegosAula": ["**Color hunt:** \"Find something red\": cada niño busca y señala algo de ese color sin salir de su puesto.", "**Simon says de colores:** \"Simon says: touch something blue\".", "**Colorear la bandera** de Colombia diciendo red, yellow, blue."],
        "laminas": "Una lámina por color. Antes de mostrarla, muestre un objeto real de ese color; todos lo señalan y luego miran la lámina.",
        "clases": {
            1: {"titulo": "Clase 1: buscar colores", "momentos": [
                (5, "**Saludo y ronda.** \"Hello!\" y \"Who has red?\": quien tenga algo rojo lo levanta", "hacer", "Su voz y objetos del salón", "Quién responde sin mirar al vecino", "Igual"),
                (10, "**Color hunt.** \"Show me red / yellow / blue.\" Cada niño señala un objeto del salón; luego tocan uno de cada color", "hacer", "El salón, tapas de colores", "Quién encuentra el color pedido", "Igual: no necesita proyector", ["guia"]),
                (10, "**Láminas.** Muestre red, yellow y blue. Los niños nombran con el dedo y luego, si quieren, con la voz", "mirar", "Láminas", "Qué color cuesta", "Láminas impresas o tapas de colores", ["laminas"]),
                (10, "**Ficha 1 \"Show me the color\"** en parejas", "hacer", "Ficha 1", "Quién ayuda al compañero (colaborar)", "Igual: es papel", ["ficha-1"]),
                (5, "**Decir.** Solo quien quiere: señalar y decir el color en parejas", "decir", "Tapas de colores", "Quién se anima a decir el color", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Cómo se sienten", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: colorear la bandera y el reto", "momentos": [
                (5, "**Repaso con el cuerpo.** \"Touch something red\", \"touch something blue\"", "hacer", "El salón", "Quién ya no necesita mirar", "Igual"),
                (10, "**Juego proyectado.** \"Colors\" o \"Catch the color\" para todo el grupo: los niños señalan el color que oyen", "mirar", "Juego de la Sala", "Quién anticipa el color", "Tarjetas de colores en el piso: el grupo salta al color que oye"),
                (10, "**Ficha 2 \"Colorea la bandera\"** en parejas", "hacer", "Ficha 2, crayones red, yellow y blue", "Quién usa el color pedido", "Igual", ["ficha-2"]),
                (10, "**El reto de Postal** (6 ítems). Cada ítem se dice dos veces", "mirar", "Pantallas del reto; hojas", "Se registra en la clave", "Diga el ítem y muestre las tres opciones dibujadas en el tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida a algunos niños tres colores con objetos y marque", "decir", "Lista de cotejo del reto", "Lo hizo o todavía no", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota para la casa", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Show me the color", "consigna": "Escucha y señala el color con tu compañero", "iconos": ["iconos/1f442.svg", "iconos/1f449.svg"],
             "imagenes": [{"columnas": 3, "items": [YELLOW, BLUE, RED, RED, YELLOW, BLUE]}],
             "guion": "\"Voy a decir un color en inglés. Entre los dos ponen el dedo en el círculo. Uno señala y el otro mira; luego cambian.\" Dicte: **red** · **yellow** · **blue** · **blue** · **red** · **yellow**. Cada palabra dos veces.",
             "clave": "red (fila 1, columna 3) · yellow (fila 1, columna 1) · blue (fila 1, columna 2) · blue (fila 2, columna 3) · red (fila 2, columna 1) · yellow (fila 2, columna 2). No se califica."},
            {"titulo": "Colorea la bandera", "consigna": "Colorea la bandera con yellow, blue y red", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 4, "items": [("iconos/1f1e8-1f1f4.svg", "bandera"), YELLOW, BLUE, RED], "etiquetas": False}],
             "guion": "\"Miren la bandera de Colombia: yellow arriba, blue en el medio, red abajo. Coloreen con esos colores. Uno colorea y el otro dice el color en voz baja; luego cambian.\" Muestre cada color con el crayón.",
             "clave": "Franja de arriba amarilla, la del medio azul y la de abajo roja. Vale cualquier coloreado; se busca que el niño use el color pedido."},
        ],
        "decir": {"titulo": "What color?", "consigna": "Muéstrale un color a tu compañero y dile cuál es, o señálalo.", "iconos": ["iconos/1f440.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Red.\"", "\"It's yellow.\"", "\"Blue!\""],
                  "turnos": "A levanta un objeto de color (tapa, crayón). B dice o señala el color. Cambian. Si B no quiere hablar, A dice el color y B lo señala.",
                  "docente": "Escuche sin interrumpir. Si oye el color en español, responda \"yes, **red**\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": {"intro": "Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la frase en español y el color en inglés dos veces; el niño encierra el dibujo.",
                   "items": [
                       ("Encierra el **red**", [RED, BLUE, YELLOW], 1),
                       ("Encierra el **yellow**", [BLUE, YELLOW, RED], 2),
                       ("Encierra el **blue**", [YELLOW, RED, BLUE], 3),
                       ("Encierra el **blue**", [BLUE, YELLOW, RED], 1),
                       ("Encierra el **red**", [YELLOW, RED, BLUE], 2),
                       ("Encierra el **yellow**", [RED, BLUE, YELLOW], 3),
                   ],
                   "hacer": "Con objetos del salón, el niño señala tres colores que usted dice (por ejemplo: show me red, show me blue, show me yellow).",
                   "observar": ["1 · red", "2 · blue", "3 · yellow"],
                   "sinProyector": "muestre los tres colores con tapas o crayones y diga el color dos veces."},
        "caritas": [("¿Encuentro el color que oigo?", "iconos/1f534.svg"), ("¿Conozco la bandera de mi país?", "iconos/1f1e8-1f1f4.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos tres colores en inglés: red, yellow y blue. Los buscamos en el salón y coloreamos la bandera de Colombia.",
                 "palabras": [("red", "iconos/1f534.svg", "rojo", "red"), ("yellow", "iconos/1f7e1.svg", "amarillo", "yé-lou"), ("blue", "iconos/1f535.svg", "azul", "blu")],
                 "invitacion": "al vestirse o al ir al mercado, pregúntele: \"¿Dónde está algo **red**?\", \"muéstrame algo **blue**\". Si responde en español, repita el color en inglés y siga."},
    },
    # ------------------------------------------------------------------ 4. Números 1 a 3
    {
        "id": "numeros", "unidad": "p1", "nombre": "One, two, three", "titulo": "Contar uno, dos y tres en inglés",
        "objetivo": "que el niño reconozca de oído one, two y three, cuente hasta tres tocando cada objeto una vez y muestre la cantidad con los dedos o con objetos.",
        "palabras": [
            ("one", "iconos/one.svg", "El uno", "uno", "uán"), ("two", "iconos/two.svg", "El dos", "dos", "tu"), ("three", "iconos/three.svg", "El tres", "tres", "zrí"),
        ],
        "frases": [
            "\"**One, two, three**\" tocando cada objeto, uno a la vez.",
            "\"Show me **two**.\" El niño muestra dos dedos.",
            "\"Give me **three** crayons.\" El niño entrega tres.",
            "Canción tradicional (dominio público): \"One, two, buckle my shoe, three, four, shut the door\" (solo hasta tres en este periodo).",
        ],
        "errores": [
            ("Cuenta en español", "Aún no usa los números en inglés", "Acepte: cuente con él en inglés, señalando cada objeto."),
            ("Cuenta un objeto dos veces o salta uno", "No coordina tocar y decir", "Mueva cada objeto a un lado al contarlo."),
            ("Dice \"tri\" por three", "El sonido th no existe en español", "No corrija: repita usted despacio con la lengua entre los dientes, sin exigir."),
            ("Muestra el número sin contar", "Ya lo ve de un vistazo", "Excelente: pídale que lo diga con la mano y con la palabra."),
            ("Confunde two y three", "Ambas empiezan con t", "Muestre los dedos al decir cada una."),
        ],
        "entorno": [
            "Los dedos de la mano: contar hasta tres.",
            "Las arepas, los panes y las empanadas de la mesa.",
            "Las ruedas de la bicicleta (two) y de un triciclo (three).",
            "Los escalones de la entrada del colegio y de la casa.",
        ],
        "viene": "contar y ver cantidades pequeñas en español en la casa y en las rondas (\"Los pollitos dicen\", \"Un elefante se balanceaba\"); y \"Colors\": ya mira y señala por el nombre oído.",
        "prepara": "el periodo 2: los números 4 y 5 (four, five) y, en primero, contar hasta 10 y decir cuántos hay (I see three dogs).",
        "misiones": {"postal-numbers": "Toca y cuenta uno, dos y tres.", "postal-numbers-2": "Escucha y toca cuántos hay.", "postal-numbers-3": "Dice el número; el intento suma."},
        "juegosAula": ["**Saltos contados:** el grupo salta one, two, three veces según el número que usted muestre con los dedos.", "**Dame crayones:** \"Give me two\" y el niño entrega esa cantidad.", "**One, two, buckle my shoe** (dominio público), tocando una parte del cuerpo en cada número."],
        "laminas": "Una lámina por número. Al mostrarla, todos muestran esa cantidad de dedos y, si quieren, la dicen en inglés.",
        "clases": {
            1: {"titulo": "Clase 1: contar con el cuerpo", "momentos": [
                (5, "**Saludo contando.** \"Hello!\" y cuenten juntos con los dedos: one, two, three", "hacer", "Sus manos", "Quién sigue la secuencia", "Igual"),
                (10, "**Contar con material.** Cada pareja recibe tapas: \"show me one, two, three\". Cuentan tocando cada tapa", "hacer", "Tapas, crayones", "Quién toca cada tapa una vez", "Igual: no necesita proyector", ["guia"]),
                (10, "**Láminas** de one, two y three con los dedos", "mirar", "Láminas", "Qué número cuesta", "Tarjetas con puntos dibujadas", ["laminas"]),
                (10, "**Ficha 1 \"Count the stars\"** en parejas", "hacer", "Ficha 1", "Quién cuenta y quién ve la cantidad de un vistazo", "Igual: es papel", ["ficha-1"]),
                (5, "**Decir.** Solo quien quiere: decir el número que muestra el compañero", "decir", "Tapas", "Quién se anima a decir el número", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Cómo se sienten", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: dibujar estrellas y el reto", "momentos": [
                (5, "**Saltos contados.** \"Jump one, two, three times\" con los dedos", "hacer", "Su cuerpo", "Quién salta la cantidad que oye", "Igual"),
                (10, "**Juego proyectado.** \"Touch and count\" o \"How many?\" para todo el grupo", "mirar", "Juego de la Sala", "Quién anticipa la cantidad", "Con tapas: el grupo arma la cantidad que oye"),
                (10, "**Ficha 2 \"Draw the stars\"** en parejas", "hacer", "Ficha 2, lápiz", "Quién dibuja la cantidad pedida", "Igual", ["ficha-2"]),
                (10, "**El reto de Postal** (6 ítems). Cada ítem se dice dos veces", "mirar", "Pantallas del reto; hojas", "Se registra en la clave", "Diga el ítem y muestre las tres opciones dibujadas en el tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida a algunos niños one, two y three tapas y marque", "decir", "Tapas; lista de cotejo", "Lo hizo o todavía no", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota para la casa", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Count the stars", "consigna": "Cuenta las estrellas y muestra el número con los dedos", "iconos": ["iconos/1f449.svg", "iconos/270b.svg"],
             "imagenes": [{"titulo": "Fila 1", "columnas": 2, "items": [STAR] * 2}, {"titulo": "Fila 2", "columnas": 3, "items": [STAR] * 3}, {"titulo": "Fila 3", "columnas": 1, "items": [STAR]}],
             "guion": "\"Uno cuenta tocando cada estrella y el otro muestra el número con los dedos. Luego cambian.\" Diga el número en inglés cuando termine: **two**, **three**, **one**. Que lo repitan solo quienes quieran.",
             "clave": "Fila 1: two · Fila 2: three · Fila 3: one. No se califica."},
            {"titulo": "Draw the stars", "consigna": "Dibuja las estrellas que dice el número", "iconos": ["iconos/1f442.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 3, "items": [ONE, TWO, THREE], "etiquetas": False}],
             "guion": "\"Debajo de cada número dibujen las estrellas que dice: one, two, three.\" Uno dibuja y el otro cuenta para revisar; luego cambian. Diga cada número en inglés dos veces.",
             "clave": "Una estrella · dos estrellas · tres estrellas. Vale cualquier forma de dibujar."},
        ],
        "decir": {"titulo": "How many?", "consigna": "Muestra con los dedos un número y dile a tu compañero cuál es.", "iconos": ["iconos/270b.svg", "iconos/1f91d.svg"],
                  "frases": ["\"One.\"", "\"Two, please.\"", "\"Three!\""],
                  "turnos": "A muestra uno, dos o tres dedos. B dice (o susurra) el número en inglés. Si B no quiere hablar, muestra los dedos del mismo número. Cambian.",
                  "docente": "Escuche sin interrumpir. Si oye \"dos\", responda \"yes, **two**\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": {"intro": "Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la frase en español y el número en inglés dos veces; el niño encierra el dibujo.",
                   "items": [
                       ("Encierra el **one**", [ONE, THREE, TWO], 1),
                       ("Encierra el **three**", [TWO, THREE, ONE], 2),
                       ("Encierra el **two**", [ONE, THREE, TWO], 3),
                       ("Encierra el **two**", [TWO, ONE, THREE], 1),
                       ("Encierra el **one**", [THREE, ONE, TWO], 2),
                       ("Encierra el **three**", [TWO, ONE, THREE], 3),
                   ],
                   "hacer": "El niño entrega one, two y three tapas cuando usted las pide en inglés, en desorden.",
                   "observar": ["1 · entrega two", "2 · entrega three", "3 · entrega one"],
                   "sinProyector": "dibuje las tres tarjetas de puntos en el tablero y diga el número dos veces."},
        "caritas": [("¿Cuento hasta tres?", "iconos/three.svg"), ("¿Puedo mostrar two con los dedos?", "iconos/two.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos one, two y three. Contamos con los dedos, con tapas y con estrellas, y saltamos la cantidad que oímos.",
                 "palabras": [("one", "iconos/one.svg", "uno", "uán"), ("two", "iconos/two.svg", "dos", "tu"), ("three", "iconos/three.svg", "tres", "zrí")],
                 "invitacion": "al poner la mesa, cuenten juntos \"one, two, three\" cucharas. Pídale \"show me two\" con los dedos; si responde en español, repita el número en inglés."},
    },
    # ------------------------------------------------------------------ 5. Juguetes y acciones
    {
        "id": "juguetes", "unidad": "p1", "nombre": "My toys", "titulo": "Ball, doll, bike, car; jump, run, play",
        "objetivo": "que el niño reconozca de oído ball, doll, bike y car, siga las órdenes jump, run y play con el cuerpo y diga, si quiere, cuál es su juguete favorito.",
        "palabras": [
            ("ball", "iconos/ball.svg", "Un balón", "balón o pelota", "bol"), ("doll", "iconos/1fa86.svg", "Una muñeca", "muñeca", "dol"),
            ("bike", "iconos/1f6b2.svg", "Una bicicleta", "bicicleta", "báik"), ("car", "iconos/1f697.svg", "Un carro", "carro", "car"),
            ("jump", "iconos/1f938.svg", "Un niño que salta", "saltar", "yamp"), ("run", "iconos/1f3c3.svg", "Una persona que corre", "correr", "ran"),
            ("play", "iconos/1fa81.svg", "Una cometa para jugar", "jugar", "plei"),
        ],
        "frases": [
            "\"**Jump!** **Run!**\" con el gesto; el niño salta o corre en su lugar.",
            "\"Let's **play**!\" invitando con la mano al grupo.",
            "\"Show me the **ball**.\" El niño señala o levanta un balón.",
            "\"My favorite toy is the **car**.\" El docente lo dice y el niño señala el suyo.",
        ],
        "errores": [
            ("Dice \"pelota\" o \"balón\" y no ball", "Entiende pero usa la palabra de casa", "Acepte y complete: \"sí, balón: **ball**\"."),
            ("Confunde jump y run", "Ambos son movimientos rápidos", "Haga el gesto con él y diga la palabra despacio."),
            ("Pronuncia \"yamp\" o \"ran\" en español", "Sonidos del español", "No corrija: repita usted despacio."),
            ("Sigue al compañero en vez de oír", "Imita lo que ve", "Dé la orden de espaldas o con los ojos cerrados una vez, sin señalar a nadie."),
            ("Se desborda con el juego", "La emoción lo pasa de largo", "Use una señal de calma: \"freeze\" o una palmada; todos paran y siguen."),
        ],
        "entorno": [
            "El patio y la cancha de Los Patios: el balón, la carrera, el salto.",
            "La casa: el carro de juguete, la muñeca, la bicicleta del hermano.",
            "Las tardes de cometa de agosto en el barrio.",
            "El parque del barrio: columpios, correr y jugar.",
        ],
        "viene": "los juguetes y juegos de casa y del parque; la ronda de movimiento y \"Simon says\" del tema \"My face\".",
        "prepara": "el periodo 2: seguir órdenes del salón (stand up, sit down) y emociones; y en primero, decir lo que le gusta (I like my bike).",
        "misiones": {"postal-toys": "Escucha y toca el juguete que oye.", "postal-toys-2": "Busca las parejas de juguetes.", "postal-toys-3": "Dice el juguete; el intento suma."},
        "juegosAula": ["**Simon says de acciones:** \"Simon says: jump\"; \"run in place\"; \"play\" (con una pelota imaginaria).", "**Toy box:** una caja con juguetes reales o dibujados; el docente dice \"show me the car\" y el niño lo saca.", "**Mi juguete favorito:** cada niño dibuja su juguete y lo muestra a su pareja."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, el docente hace el gesto o muestra el juguete real; todos lo imitan y luego miran la lámina.",
        "clases": {
            1: {"titulo": "Clase 1: juguetes y movimientos", "momentos": [
                (5, "**Saludo y ronda.** \"Hello!\" y \"jump, jump\" todos de pie", "hacer", "Su voz", "Quién sigue la orden", "Igual"),
                (10, "**Simon says con acciones.** \"Jump\", \"run in place\", \"play\"; luego \"show me the ball\" con juguetes reales", "hacer", "Pelota, muñeca, carro de juguete", "Quién entiende sin mirar al vecino", "Igual: no necesita proyector", ["guia"]),
                (10, "**Láminas.** Muestre ball, doll, bike y car con el gesto o el juguete real", "mirar", "Láminas", "Qué juguete reconocen primero", "Láminas impresas en el tablero", ["laminas"]),
                (10, "**Ficha 1 \"Which toy?\"** en parejas", "hacer", "Ficha 1", "Quién ayuda al compañero (colaborar)", "Igual: es papel", ["ficha-1"]),
                (5, "**Decir.** Solo quien quiere: mostrar un juguete y decir su nombre", "decir", "Juguetes", "Quién se anima a decir el nombre", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Cómo se sienten", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: mi juguete favorito y el reto", "momentos": [
                (5, "**Repaso con el cuerpo.** \"Jump, run, play\" cada vez más rápido y luego \"freeze\"", "hacer", "Su cuerpo", "Quién ya no necesita mirar", "Igual"),
                (10, "**Juego proyectado.** \"My toys\" o \"Toy pairs\" para todo el grupo: los niños señalan lo que oyen", "mirar", "Juego de la Sala", "Quién anticipa el juguete", "Un niño saca el juguete de la caja que el grupo dice"),
                (10, "**Ficha 2 \"My favorite toy\"** en parejas", "hacer", "Ficha 2, colores", "Quién muestra su dibujo a su pareja", "Igual", ["ficha-2"]),
                (10, "**El reto de Postal** (6 ítems). Cada ítem se dice dos veces", "mirar", "Pantallas del reto; hojas", "Se registra en la clave", "Diga el ítem y muestre las tres opciones dibujadas en el tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida a algunos niños jump, run y un juguete y marque", "decir", "Lista de cotejo del reto", "Lo hizo o todavía no", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota para la casa", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Which toy?", "consigna": "Escucha y señala el juguete con tu compañero", "iconos": ["iconos/1f442.svg", "iconos/1f449.svg"],
             "imagenes": [{"columnas": 4, "items": [CAR, BALL, DOLL, BIKE]}],
             "guion": "\"Voy a decir un juguete en inglés. Entre los dos ponen el dedo en el dibujo. Uno señala y el otro mira; luego cambian.\" Dicte: **doll** · **car** · **bike** · **ball**. Cada palabra dos veces.",
             "clave": "doll (columna 3) · car (columna 1) · bike (columna 4) · ball (columna 2). No se califica."},
            {"titulo": "My favorite toy", "consigna": "Dibuja tu juguete favorito y muéstraselo a tu compañero", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 4, "items": [BALL, DOLL, BIKE, CAR], "etiquetas": False}],
             "guion": "\"Miren los juguetes y dibujen el suyo en la hoja. Luego se lo muestran a su pareja.\" Diga \"My favorite toy is…\" con uno de los juguetes; el niño la repite solo si quiere.",
             "clave": "Vale cualquier dibujo. Si el niño dice el nombre en inglés, marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "My favorite toy", "consigna": "Muestra tu juguete y di cómo se llama, o señálalo.", "iconos": ["iconos/1f9f8.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Ball.\"", "\"My favorite toy is the car.\"", "\"Let's play!\""],
                  "turnos": "A muestra el juguete (o su dibujo) y dice (o susurra) el nombre. B lo repite si quiere. Cambian. Si A no quiere hablar, solo lo muestra.",
                  "docente": "Escuche sin interrumpir. Si oye \"mi carro\", responda \"yes, a **car**\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": {"intro": "Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la frase en español y la palabra en inglés dos veces; el niño encierra el dibujo.",
                   "items": [
                       ("Encierra el **car**", [BALL, CAR, DOLL], 2),
                       ("Encierra la **doll**", [DOLL, BIKE, CAR], 1),
                       ("Encierra la **bike**", [BALL, CAR, BIKE], 3),
                       ("Encierra la **ball**", [BIKE, BALL, DOLL], 2),
                       ("Encierra el **jump**", [PLAY, RUN, JUMP], 3),
                       ("Encierra el **run**", [RUN, CAR, DOLL], 1),
                   ],
                   "hacer": "Con su cuerpo, el niño hace tres órdenes que usted dice en inglés (por ejemplo: jump, run in place, show me the ball).",
                   "observar": ["1 · jump", "2 · run", "3 · show me the ball"],
                   "sinProyector": "dibuje las tres opciones de cada fila en el tablero o use los juguetes reales; diga la palabra dos veces."},
        "caritas": [("¿Conozco mis juguetes en inglés?", "iconos/ball.svg"), ("¿Salté y corrí cuando lo oí?", "iconos/1f3c3.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos los nombres de cuatro juguetes en inglés (ball, doll, bike y car) y tres acciones (jump, run y play). Jugamos con el cuerpo y mostramos el juguete favorito.",
                 "palabras": [("ball", "iconos/ball.svg", "balón o pelota", "bol"), ("bike", "iconos/1f6b2.svg", "bicicleta", "báik"), ("car", "iconos/1f697.svg", "carro", "car")],
                 "invitacion": "al jugar, diga \"jump\" o \"run\" y juegue con él. Pídale \"show me the **ball**\". Si responde en español, repita la palabra en inglés y siga."},
    },
    # ------------------------------------------------------------------ 6. Formas y tamaños
    {
        "id": "formas", "unidad": "p1", "nombre": "Shapes", "titulo": "Circle, triangle, square; big, small, round",
        "objetivo": "que el niño reconozca de oído circle, triangle y square, distinga big y small y round, y señale esas formas y tamaños en objetos de su entorno.",
        "palabras": [
            ("circle", "iconos/circle.svg", "Un círculo", "círculo", "sér-col"), ("triangle", "iconos/triangle.svg", "Un triángulo", "triángulo", "trái-an-gol"),
            ("square", "iconos/square.svg", "Un cuadrado", "cuadrado", "skuér"), ("big", "iconos/big.svg", "Algo grande", "grande", "big"),
            ("small", "iconos/small.svg", "Algo pequeño", "pequeño", "smol"), ("round", "iconos/ball.svg", "Un balón redondo", "redondo", "ráund"),
        ],
        "frases": [
            "\"**Show me** a **circle**.\" El niño señala un círculo.",
            "\"It's **big**. It's **small**.\" Con dos objetos reales en la mano.",
            "\"The ball is **round**.\" Pasando el dedo por el borde.",
            "\"Find a **square**.\" Todos buscan un cuadrado en el salón.",
        ],
        "errores": [
            ("Confunde square y triangle", "Ambos tienen puntas", "Cuente las puntas con él: tres es triangle, cuatro es square."),
            ("Llama \"bolita\" al circle", "Usa la palabra de casa", "Acepte y complete: \"sí, redondo: **circle**\"."),
            ("Dice big para todo", "Compara con un solo objeto", "Muestre siempre dos objetos: big lo es al lado de otro."),
            ("Pronuncia \"escuer\" para square", "Pone una e antes de la s", "No corrija: repita usted sin la e, despacio."),
            ("No relaciona round con el objeto", "La palabra suena nueva", "Muestre la ball y deje que pase el dedo por el borde."),
        ],
        "entorno": [
            "El salón: la ventana (rectángulo), el reloj (círculo), el tablero.",
            "El balón de la cancha y las ruedas de la bicicleta: round y circle.",
            "El mercado de Los Patios: frutas big y small.",
            "La cocina: el plato redondo, la arepa, el pedazo de pizza (triangle).",
        ],
        "viene": "\"Colors\" y \"My toys\": ya señala objetos por su nombre oído, ahora por su forma y tamaño; y las formas que conoce en español de las rondas y del salón.",
        "prepara": "el periodo 2: colores nuevos con formas (a green circle) y, en primero, describir un objeto (a big red ball).",
        "misiones": {"postal-shapes": "Escucha y toca la forma que oye.", "postal-shapes-2": "Dice la forma; el intento suma.", "postal-pozo": "Busca las parejas del pozo con todo lo del periodo (repaso)."},
        "juegosAula": ["**Shape hunt:** \"Find a circle\": en parejas buscan en el salón una de cada forma.", "**Big o small:** el grupo se agranda con los brazos para big y se encoge para small.", "**Simon says de formas:** \"Simon says: draw a circle in the air\"."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, muestre un objeto real con esa forma o tamaño; todos lo señalan y luego miran la lámina.",
        "clases": {
            1: {"titulo": "Clase 1: buscar formas", "momentos": [
                (5, "**Saludo y ronda.** \"Hello!\" y dibujar en el aire un circle, un square y un triangle: todos lo imitan", "hacer", "Su mano", "Quién imita la forma", "Igual"),
                (10, "**Shape hunt.** \"Find a circle\": en parejas buscan y señalan una forma de cada tipo en el salón", "hacer", "El salón; figuras de cartón para comparar", "Quién encuentra cada forma", "Igual: no necesita proyector", ["guia"]),
                (10, "**Láminas.** Muestre circle, triangle y square; luego big y small con dos objetos reales", "mirar", "Láminas", "Qué forma cuesta", "Láminas impresas o figuras de cartón", ["laminas"]),
                (10, "**Ficha 1 \"Match the shapes\"** en parejas", "hacer", "Ficha 1", "Quién ayuda al compañero (colaborar)", "Igual: es papel", ["ficha-1"]),
                (5, "**Decir.** Solo quien quiere: tocar una figura escondida y decir cuál es", "decir", "Figuras en una bolsa", "Quién se anima a decir el nombre", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Cómo se sienten", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: grande, pequeño y el reto", "momentos": [
                (5, "**Repaso con el cuerpo.** \"Big!\" con los brazos abiertos, \"small!\" encogidos", "hacer", "Su cuerpo", "Quién ya no necesita mirar", "Igual"),
                (10, "**Juego proyectado.** \"Shapes\" o \"Say the shape\" y el repaso \"Memory well\" para todo el grupo", "mirar", "Juego de la Sala", "Quién anticipa la forma", "Figuras en el piso: el grupo salta a la que oye"),
                (10, "**Ficha 2 \"Big or small?\"** en parejas", "hacer", "Ficha 2, lápiz", "Quién distingue big y small", "Igual", ["ficha-2"]),
                (10, "**El reto de Postal** (6 ítems). Cada ítem se dice dos veces", "mirar", "Pantallas del reto; hojas", "Se registra en la clave", "Diga el ítem y muestre las tres opciones dibujadas en el tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida a algunos niños tres formas con figuras de cartón y marque", "decir", "Lista de cotejo del reto", "Lo hizo o todavía no", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota para la casa", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Match the shapes", "consigna": "Escucha y señala la forma con tu compañero", "iconos": ["iconos/1f442.svg", "iconos/1f449.svg"],
             "imagenes": [{"columnas": 3, "items": [SQUARE, CIRCLE, TRIANGLE, TRIANGLE, SQUARE, CIRCLE]}],
             "guion": "\"Voy a decir una forma en inglés. Entre los dos ponen el dedo en el dibujo. Uno señala y el otro mira; luego cambian.\" Dicte: **circle** · **triangle** · **square** · **square** · **circle** · **triangle**. Cada palabra dos veces.",
             "clave": "circle (fila 1, columna 2) · triangle (fila 1, columna 3) · square (fila 1, columna 1) · square (fila 2, columna 2) · circle (fila 2, columna 3) · triangle (fila 2, columna 1). No se califica."},
            {"titulo": "Big or small?", "consigna": "Encierra lo grande y tacha lo pequeño", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 4, "items": [BIG, SMALL, SMALL, BIG], "etiquetas": False}],
             "guion": "\"Miren los dibujos. Cuando diga **big**, encierren lo grande; cuando diga **small**, tachen lo pequeño.\" Uno marca y el otro revisa; luego cambian. Muestre con los brazos grande y pequeño.",
             "clave": "big (columnas 1 y 4): encerrar · small (columnas 2 y 3): tachar. Vale cualquier marca clara."},
        ],
        "decir": {"titulo": "What shape?", "consigna": "Toca una figura escondida y di cuál es, o muéstrala.", "iconos": ["iconos/1f91d.svg"],
                  "frases": ["\"Circle.\"", "\"It's a square.\"", "\"Big!\""],
                  "turnos": "A mete la mano en la bolsa sin mirar, toca una figura y la saca. B dice (o susurra) la forma; si no quiere hablar, la señala en un dibujo. Luego cambian.",
                  "docente": "Valore las descripciones aunque no digan el nombre. Si oye \"círculo\", responda \"yes, **circle**\" y siga. Marca participar, pronunciar y colaborar."},
        "prueba": {"intro": "Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la frase en español y la palabra en inglés dos veces; el niño encierra el dibujo.",
                   "items": [
                       ("Encierra el **triangle**", [SQUARE, CIRCLE, TRIANGLE], 3),
                       ("Encierra el **circle**", [CIRCLE, SQUARE, TRIANGLE], 1),
                       ("Encierra el **square**", [TRIANGLE, SQUARE, CIRCLE], 2),
                       ("Encierra lo **big**", [SMALL, BIG, CIRCLE], 2),
                       ("Encierra lo **small**", [SMALL, BIG, TRIANGLE], 1),
                       ("Encierra lo **round**", [TRIANGLE, SQUARE, ROUND], 3),
                   ],
                   "hacer": "El niño muestra con objetos o figuras de cartón tres cosas que usted dice (por ejemplo: show me a circle, show me something big, show me a square).",
                   "observar": ["1 · circle", "2 · big", "3 · square"],
                   "sinProyector": "muestre las tres opciones con figuras de cartón y diga la palabra dos veces."},
        "caritas": [("¿Encuentro un circle?", "iconos/circle.svg"), ("¿Distingo big y small?", "iconos/big.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos circle, triangle y square, y las palabras big, small y round. Buscamos formas en el salón y comparamos tamaños.",
                 "palabras": [("circle", "iconos/circle.svg", "círculo", "sér-col"), ("square", "iconos/square.svg", "cuadrado", "skuér"), ("big", "iconos/big.svg", "grande", "big")],
                 "invitacion": "en la casa o la calle, jueguen a \"find a **circle**\" o \"show me something **big**\". Si responde en español, repita la palabra en inglés y siga."},
    },
]

# Periodos 2 a 4: en su propio archivo.
import pathlib as _pl  # noqa: E402
import runpy as _rp  # noqa: E402

TEMAS += _rp.run_path(str(_pl.Path(__file__).with_name("ingles-0-p234.py")))["TEMAS_P234"]
