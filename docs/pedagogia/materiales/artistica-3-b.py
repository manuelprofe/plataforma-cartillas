# Materiales del docente de Educación Artística · Grado 3.º · Periodos 3 y 4 (El cuaderno de Goma).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3 o 4], número de la respuesta).
# Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 2"
HORA_TIPO = ("Clase de 45 minutos para tercer grado: 5 saludo y activación sensorial · 10 vivencia práctica o exploración del lenguaje (hacer) · "
             "10 observación analítica o láminas (mirar) · 10 creación en parejas o ficha en papel · 5 decir (sustentación verbal) · "
             "5 cierre con caritas de autoevaluación. En la segunda mitad del año, tercero profundiza en la perspectiva del paisaje, "
             "las cualidades del sonido, la geometría corporal y el volumen digital para el portafolio. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 5. Paisaje y perspectiva
    {
        "id": "paisaje", "unidad": "u5", "territorio": "Goma, periodo 3 · El paisaje de Norte de Santander", "nombre": "Paisaje y perspectiva", "titulo": "Línea de horizonte, planos y profundidad en el paisaje",
        "objetivo": "que el niño aplique nociones intuitivas de línea de horizonte, plano cercano, medio y lejano, y cambio de tamaño por distancia en el Lienzo Digital o en papel para representar paisajes del entorno regional.",
        "palabras": [
            ("línea de horizonte", "iconos/1f304.svg", "Línea donde el cielo se encuentra visualmente con las montañas"),
            ("primer plano", "iconos/1f333.svg", "Elementos cercanos, grandes y detallados en la composición"),
            ("plano medio", "iconos/1f3e0.svg", "Elementos a distancia intermedia como casas y caminos"),
            ("fondo", "iconos/1f3d4.svg", "Montañas lejanas y cielo, representados más pequeños y suaves"),
            ("perspectiva visual", "iconos/1f5fa.svg", "Sensación de profundidad y espacio en una superficie plana"),
        ],
        "frases": [
            "\"Traza una línea horizontal baja para dar más espacio a los cielos del páramo de Santurbán.\"",
            "\"Los árboles del primer plano son más grandes y detallados; las montañas del fondo se ven más pequeñas e inclinadas.\"",
            "\"La superposición de una casa sobre la montaña crea profundidad y distancia en el paisaje.\"",
            "\"Mezcla tonos azules y violetas para que las montañas lejanas parezcan envueltas en la niebla.\"",
        ],
        "errores": [
            ("Dibuja todos los elementos del mismo tamaño sin importar la distancia", "Falta de aplicación de la escala por distancia", "Muestre un lápiz cerca del ojo y otro al fondo del salón para comparar su tamaño visual."),
            ("Ubica las casas flotando en el cielo sin tocar la línea de tierra", "Incomprensión del plano base de sustentación", "Haga trazar primero la línea de horizonte e indique en qué plano se apoya cada construcción."),
            ("Pinta el fondo con colores muy oscuros tapando el primer plano", "Desconocimiento de la gradación de profundidad", "Explique que los objetos lejanos pierden intensidad cromática por efecto del aire y la distancia."),
        ],
        "entorno": [
            "Las montañas y valles del páramo de Santurbán con la niebla matutina.",
            "Las vistas panorámicas del río Pamplonita y las lomas de Cúcuta y Los Patios.",
            "Los caminos de bahareque y cultivos escalonados en las zonas rurales de Pamplona.",
            "Las puestas de sol observables desde los miradores turísticos de la región.",
        ],
        "viene": "el tema \"Teatro de papel\" de tercer grado (encuadre visual de la imagen en láminas).",
        "prepara": "el tema \"Dibujo en perspectiva\" de cuarto grado (punto de fuga y líneas de fuga en arquitectura).",
        "misiones": {},
        "juegosAula": [
            "**Cerca y lejos con las manos:** los niños encuadran con los dedos la ventana del salón y observan cómo las cosas lejanas se ven pequeñas.",
            "**Paisaje en 3 capas:** en parejas recortan tiras de papel (montañas atrás, casas al centro, árboles adelante) y las superponen.",
            "**La ventana panorámica:** un estudiante describe los tres planos de una lámina y su pareja los señala en el marco visual."
        ],
        "laminas": "Una lámina ilustrada con la gradación de planos (primer plano, medio y fondo), línea de horizonte en paisajes andinos y esquemas de escala.",
        "clases": {
            1: {"titulo": "Clase 1: descubriendo los tres planos", "momentos": [
                (5, "**Saludo de la montaña.** Extender los brazos hacia arriba imitando picos lejanos y bajarlos al frente como árboles cercanos", "hacer", "Cuerpo y espacio", "Reconocimiento kinestésico de la distancia", "Igual"),
                (10, "**Superposición de planos.** Organizar piezas de papel sobre una mesa en tres capas (fondo, medio y frente)", "hacer", "Papeles de colores, tijeras de punta roma", "Comprensión de la profundidad por capas", "Igual: taller plástico", ["guia"]),
                (10, "**Láminas de paisajes regional.** Observación guiada de vistas del páramo de Santurbán y valles de Cúcuta", "mirar", "Láminas de paisajes", "Identificación de la línea de horizonte y tamaños", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Profundidad en el paisaje\"** en parejas", "hacer", "Ficha 1, colores", "Ubicación correcta de elementos en los tres planos", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En mi paisaje ubiqué en el primer plano un... y al fondo las...\"", "decir", "Ficha terminada", "Expresión verbal de planos y línea de horizonte", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración del orden espacial y detalle visual", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: escala, color y el reto", "momentos": [
                (5, "**Juego del visor.** Mirar objetos del salón a través del puño cerrado comparando distancias", "hacer", "Manos", "Asociación visual del tamaño relativo", "Igual"),
                (10, "**Composición de paisaje.** Pintar un paisaje andino ajustando los colores (fuertes adelante, suaves al fondo)", "hacer", "Pinceles, temperas o crayolas", "Gradación cromática de la profundidad", "Igual: taller cromático"),
                (10, "**Ficha 2 \"La línea del horizonte\"** en parejas", "hacer", "Ficha 2, crayolas", "Trazo de la horizonte y escala de elementos", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre paisaje y perspectiva)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración gráfica", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que ubique un árbol grande adelante y uno pequeño al fondo", "decir", "Dibujo en tablero, lista de cotejo", "Aplicación de la proporción por distancia", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Profundidad en el paisaje", "consigna": "Dibuja un árbol grande en el primer plano, una casa en el plano medio y montañas pequeñas en el fondo", "iconos": ["iconos/1f304.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f333.svg", "árbol grande adelante"), ("iconos/1f3d4.svg", "montañas fondo")]}],
             "guion": "\"Tracen la línea de horizonte y dibujen el árbol bien grande a un lado adelante y las montañas bien suavecitas y pequeñas atrás.\"",
             "clave": "Representación proporcional y clara de los tres planos del paisaje."},
            {"titulo": "La línea del horizonte", "consigna": "Colorea los elementos lejanos con tonos claros y los elementos cercanos con colores intensos", "iconos": ["iconos/1f3a8.svg", "iconos/1f304.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3e0.svg", "casa plano medio"), ("iconos/1f304.svg", "horizonte iluminado")]}],
             "guion": "\"Pinten las montañas del fondo de azul clarito y el árbol del primer plano de verde oscuro para notar la diferencia de profundidad.\"",
             "clave": "Uso de la gradación de color para generar ilusión de profundidad visual."},
        ],
        "decir": {"titulo": "Los planos de mi paisaje", "consigna": "Muestra tu obra a tu compañero y señálale la línea de horizonte y los elementos lejanos y cercanos.", "iconos": ["iconos/1f304.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi paisaje tiene la línea de horizonte en el centro.\"", "\"Dibujé un frailejón grande en el primer plano para mostrar cercanía.\"", "\"Las montañas del fondo se ven más pequeñas por la perspectiva.\""],
                  "turnos": "Un niño explica la distribución de su paisaje mientras su compañero verifica que los elementos del fondo sean más pequeños que los del frente, y luego cambian.",
                  "docente": "Promueva los términos: primer plano, plano medio, fondo, línea de horizonte y perspectiva visual."},
        "prueba": {"intro": "Goma nos invita a contemplar el paisaje y la profundidad visual, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra el paisaje que muestra claramente la línea de horizonte y tres planos de profundidad", [("iconos/1f304.svg", "paisaje con planos"), ("iconos/1f58d.svg", "trazos desordenados"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra el árbol del primer plano que se dibuja más grande por estar cerca", [("iconos/1f333.svg", "árbol grande plano 1"), ("iconos/1f3d4.svg", "montaña"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra las montañas del fondo que se representan más pequeñas y claras", [("iconos/1f3d4.svg", "montañas fondo"), ("iconos/1f941.svg", "tambor"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la casa ubicada en el plano medio de la composición", [("iconos/1f3e0.svg", "casa plano medio"), ("iconos/1f3a8.svg", "paleta"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la paleta de colores suaves usados para pintar la niebla y la distancia", [("iconos/1f3a8.svg", "tonos suaves"), ("iconos/1f550.svg", "reloj"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra el mapa de Norte de Santander que inspira nuestros paisajes andinos", [("iconos/1f5fa.svg", "mapa regional"), ("iconos/1f33b.svg", "girasol"), ("iconos/270f.svg", "lápiz")], 1),
                   ],
                   "hacer": "Pida al estudiante que trace la línea de horizonte en una hoja y ubique una figura cercana y otra lejana en su posición correcta.",
                   "observar": ["1 · Ubica correctamente la línea de horizonte", "2 · Diferencia el tamaño por efecto de la distancia", "3 · Utiliza adecuadamente el espacio bidimensional"],
                   "sinProyector": "Utilice láminas de paisajes impresas o dibuje guías en el tablero con tizas de colores."},
        "caritas": [("¿Identifico la línea de horizonte y los tres planos en un paisaje?", "iconos/1f304.svg"), ("¿Apliqué cambios de tamaño y color para dar profundidad?", "iconos/1f333.svg"), ("¿Valoré la belleza del paisaje de mi región con mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Representamos paisajes aplicando la línea de horizonte, primer plano, plano medio y fondo para dar sensación de profundidad.",
                 "palabras": [("horizonte", "iconos/1f304.svg"), ("paisaje", "iconos/1f3d4.svg"), ("profundidad", "iconos/1f5fa.svg")],
                 "invitacion": "Observen por la ventana o en la calle las montañas lejanas y pídanle al niño que muestre qué cosas están cerca y cuáles al fondo."}
    },
    # ------------------------------------------------------------------ 6. Cualidades del sonido
    {
        "id": "cualidades", "unidad": "u6", "territorio": "Goma, periodo 3 · El laboratorio sonoro", "nombre": "Cualidades del sonido", "titulo": "Altura, intensidad, timbre y duración en el sonido",
        "objetivo": "que el niño clasifique e identifique los sonidos según su altura (agudo/grave), intensidad (fuerte/suave), timbre (instrumentos/fuentes) y duración (largo/corto), registrándolos en tablas y composiciones auditivas.",
        "palabras": [
            ("altura", "iconos/1f3b9.svg", "Cualidad que diferencia sonidos agudos (altos) de graves (bajos)"),
            ("intensidad", "iconos/1f4e1.svg", "Volumen del sonido entre fuerte y suave"),
            ("timbre", "iconos/1f941.svg", "Color único de la voz o instrumento que permite identificarlo"),
            ("duración", "iconos/1f550.svg", "Tiempo sostenido del sonido entre largo y corto"),
            ("matiz", "iconos/1f3b6.svg", "Variación progresiva de la intensidad o altura en una melodía"),
        ],
        "frases": [
            "\"El canto de un pajarito del páramo es agudo; el mugido de una vaca es grave.\"",
            "\"El timbre nos permite saber si está sonando un tiple, una tambora o la voz de Goma sin mirarlos.\"",
            "\"Aumentamos la intensidad percutiendo la tambora con más fuerza para hacer un sonido fuerte.\"",
            "\"Registramos en la tabla si el sonido fue agudo, fuerte y de larga duración.\"",
        ],
        "errores": [
            ("Confunde altura (agudo/grave) con intensidad (fuerte/suave)", "Mezcla de conceptos acústicos primarios", "Haga sonar un silbato suave (agudo-suave) y una pisada fuerte (grave-fuerte) para contrastar ambas cualidades."),
            ("No reconoce el timbre de instrumentos tradicionales sin ver la imagen", "Falta de entrenamiento en discriminación auditiva", "Realice juegos a ciegas haciendo sonar tiple, maracas y guacharaca detrás de un biombo."),
            ("Interpreta la duración solo como rapidez del ritmo", "Confusión entre pulso rápido y sonido sostenido largo", "Compare el sonido de un plato sostenido (largo) con un golpe de clave (corto)."),
        ],
        "entorno": [
            "Los sonidos de la naturaleza en el Catatumbo y el páramo (viento, trueno, ríos).",
            "Los instrumentos musicales de las bandas tradicionales y papayeras de Norte de Santander.",
            "El ruido del tráfico urbano en Cúcuta frente al silencio del campo en Pamplona.",
            "Las voces de diferentes tonos (graves de adultos, agudas de niños) en el entorno escolar.",
        ],
        "viene": "el tema \"Fracciones sonoras\" de tercer grado (duraciones de blanca, negra y corchea).",
        "prepara": "el tema \"Polirritmia y lectura\" de cuarto grado (superposición de capas sonoras y timbres).",
        "misiones": {},
        "juegosAula": [
            "**Lotto auditivo:** los niños escuchan un sonido a ciegas y levantan la tarjeta del instrumento o fuente que lo emitió (timbre).",
            "**Eco de cualidades:** el docente canta una nota aguda y suave; los estudiantes responden repitiendo la misma altura e intensidad.",
            "**Clasificadores en acción:** en parejas escuchan sonidos cotidianos y marcan en una ficha si fueron agudos/graves o largos/cortos."
        ],
        "laminas": "Una lámina ilustrada con el cuadro de las 4 cualidades del sonido (altura, intensidad, timbre, duración) con íconos de instrumentos y fuentes.",
        "clases": {
            1: {"titulo": "Clase 1: explorando altura e intensidad", "momentos": [
                (5, "**Saludo de tonos.** Saludar con voz aguda elevando las manos y con voz grave agachándose", "hacer", "Voz y cuerpo", "Asociación corporal de la altura sonora", "Igual"),
                (10, "**Laboratorio de altura y fuerza.** Producir sonidos agudos/graves y fuertes/suaves usando objetos del salón", "hacer", "Reglas, flautas, tambores, papel", "Discriminación práctica de cualidades acústicas", "Igual: laboratorio de sonido", ["guia"]),
                (10, "**Láminas de cualidades sonoras.** Análisis visual de las cuatro características de la onda de sonido", "mirar", "Láminas de sonido", "Comprensión teórica de altura, intensidad, timbre y duración", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Tabla del sonido\"** en parejas", "hacer", "Ficha 1, colores", "Registro adecuado de cualidades en tablas clasificatorias", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"El sonido del silbato es agudo, fuerte y...\"", "decir", "Ficha completada", "Expresión verbal con vocabulario acústico formal", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la concentración auditiva", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: timbre, duración y el reto", "momentos": [
                (5, "**Adivina el timbre.** Escuchar el sonido de 3 instrumentos a ciegas y nombrar cuál sonó", "hacer", "Instrumentos del aula", "Discriminación del timbre instrumental", "Igual"),
                (10, "**Composición con matices.** Crear una secuencia musical corta que comience suave y grave y termine fuerte y aguda", "hacer", "Percusión, voces", "Integración compositiva de cualidades", "Igual: creación musical"),
                (10, "**Ficha 2 \"Los timbres de mi tierra\"** en parejas", "hacer", "Ficha 2, crayolas", "Identificación de instrumentos por su timbre característico", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de cualidades del sonido)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y pruebas auditivas", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que emita un sonido grave-largo y uno agudo-corto", "decir", "Voz o instrumento, lista de cotejo", "Control vocal o instrumental de las cualidades", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Tabla del sonido", "consigna": "Escucha los sonidos que hace el docente y marca con una X en la tabla sus cualidades", "iconos": ["iconos/1f3b9.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3b9.svg", "tabla de cualidad altura"), ("iconos/1f4e1.svg", "tabla de cualidad intensidad")]}],
             "guion": "\"Escuchen con atención para marcar arriba si el sonido es agudo o abajo si es grave, y luego verifiquen en parejas.\"",
             "clave": "Clasificación auditiva correcta en la tabla de registro."},
            {"titulo": "Los timbres de mi tierra", "consigna": "Une cada instrumento folclórico con el dibujo de la fuente o voz que emite su mismo timbre", "iconos": ["iconos/1f941.svg", "iconos/1f3b6.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f941.svg", "tambora grave"), ("iconos/1f3b6.svg", "tiple agudo")]}],
             "guion": "\"Unan la tambora con el sonido profundo del trueno y el tiple con el trino del pajarito, y comprueben con su compañero.\"",
             "clave": "Asociación adecuada del timbre instrumental con su cualidad sonora."},
        ],
        "decir": {"titulo": "Mi mapa de sonidos", "consigna": "Explica a tu compañero las diferencias entre un sonido agudo y uno grave usando instrumentos o tu voz.", "iconos": ["iconos/1f3b9.svg", "iconos/1f91d.svg"],
                  "frases": ["\"El timbre de la tambora es grave y resonante.\"", "\"Un sonido puede ser agudo pero al mismo tiempo tener intensidad suave.\"", "\"La duración del platillo es larga porque el sonido se mantiene resonando.\""],
                  "turnos": "Un niño produce un sonido con un objeto mientras su compañero dice cuáles son sus 4 cualidades (altura, intensidad, timbre y duración), y luego cambian.",
                  "docente": "Evalúe la precisión en el uso de los términos técnicos de la acústica musical."},
        "prueba": {"intro": "Goma nos invita a afinar el oído en el laboratorio sonoro, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra el instrumento de teclado que usamos para comparar la altura de notas agudas y graves", [("iconos/1f3b9.svg", "teclado altura"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra el altavoz que representa la intensidad o volumen fuerte de un sonido", [("iconos/1f4e1.svg", "altavoz intensidad"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la tambora cuya cualidad de timbre nos da un sonido profundo y grave", [("iconos/1f941.svg", "tambora timbre"), ("iconos/1f304.svg", "horizonte"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el reloj que mide la duración sostenida de un sonido largo", [("iconos/1f550.svg", "reloj duración"), ("iconos/1f3a8.svg", "paleta"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la nota musical que representa la variación de matiz en una frase sonora", [("iconos/1f3b6.svg", "nota matiz"), ("iconos/1f333.svg", "árbol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra el audífono o escucha atenta usada durante la práctica del laboratorio sonoro", [("iconos/1f3b9.svg", "escucha activa"), ("iconos/1f33b.svg", "girasol"), ("iconos/270f.svg", "lápiz")], 1),
                   ],
                   "hacer": "Pida al estudiante que emita un sonido suave y corto con la voz y luego un aplauso fuerte y único.",
                   "observar": ["1 · Controla la intensidad (suave vs fuerte)", "2 · Controla la duración del sonido producido", "3 · Identifica verbalmente las cualidades de su producción"],
                   "sinProyector": "Utilice instrumentos de percusión menor (claves, maracas, tambor) para realizar las pruebas sonoras."},
        "caritas": [("¿Reconozco y clasifico la altura, intensidad, timbre y duración?", "iconos/1f3b9.svg"), ("¿Identifico los timbres de los instrumentos de mi región?", "iconos/1f941.svg"), ("¿Escuché en silencio las producciones sonoras del grupo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Exploramos las cualidades del sonido (altura, intensidad, timbre y duración) clasificando voces, instrumentos y ruidos.",
                 "palabras": [("timbre", "iconos/1f941.svg"), ("altura", "iconos/1f3b9.svg"), ("intensidad", "iconos/1f4e1.svg")],
                 "invitacion": "Jueguen en casa a cerrar los ojos y adivinar qué objeto de la cocina o sala produce un sonido y si es agudo o grave."}
    },
    # ------------------------------------------------------------------ 7. Geometría corporal
    {
        "id": "geometriacorporal", "unidad": "u7", "territorio": "Goma, periodo 4 · El cuerpo en movimiento", "nombre": "Geometría corporal", "titulo": "Formas, ángulos y simetrías con el cuerpo",
        "objetivo": "que el niño componga figuras geométricas (triángulos, rectángulos, círculos) y simetrías estáticas y dinámicas utilizando su propio cuerpo y en trabajo colaborativo con sus pares.",
        "palabras": [
            ("postura geométrica", "iconos/1f9d8.svg", "Alineación del cuerpo para representar líneas y formas visuales"),
            ("ángulo corporal", "iconos/1f574.svg", "Abertura formada por las articulaciones de brazos y piernas"),
            ("perímetro del cuerpo", "iconos/1f938.svg", "Línea exterior que delimita el grupo alineado en el espacio"),
            ("tensión y relajación", "iconos/1f4aa.svg", "Control muscular para sostener posturas estáticas sin tambalear"),
            ("simetría viva", "iconos/1f91d.svg", "Equilibrio visual reflejado entre dos o más cuerpos en movimiento"),
        ],
        "frases": [
            "\"Doblamos los codos a noventa grados para formar las esquinas rectangulares con los brazos.\"",
            "\"Entre tres compañeros unimos las manos y nos inclinamos hacia afuera para formar un triángulo equilátero.\"",
            "\"Mantengan la tensión muscular en las piernas para sostener la escultura viva de forma simétrica.\"",
            "\"Observamos la forma que creamos con nuestro cuerpo en la pantalla interactiva o en la sombra projected.\"",
        ],
        "errores": [
            ("Pierde el equilibrio al intentar sostener una postura geométrica inclinada", "Falta de control del centro de gravedad y tensión muscular", "Indique separar levemente los pies y apretar el abdomen para fijar el punto de apoyo."),
            ("No coordina la forma con el compañero dejando la figura abierta", "Dificultad en la percepción espacial compartida", "Haga marcar los vértices de la figura con cintas de colores en el suelo que deben ser pisadas."),
            ("Confunde la simetría reflejada (espejo) con la repetición paralela", "Desorientación en la lateralidad en parejas", "Pida que se miren de frente y toquen la mano opuesta para asegurar el efecto espejo."),
        ],
        "entorno": [
            "Las esculturas y monumentos públicos presentes en los parques de Cúcuta y Pamplona.",
            "Las formas de los puentes y estructuras de arquitectura moderna y colonial de la región.",
            "Los juegos tradicionales de rondas y estatuas de marfil jugados en los patios escolares.",
            "Las siluetas de los deportistas y gimnastas en las canchas de Los Patios.",
        ],
        "viene": "el tema \"Bailes de Norte de Santander\" de tercer grado (planimetría y formas en el piso).",
        "prepara": "el tema \"Expresión y simetría\" de cuarto grado (espejo corporal y transformaciones en el plano).",
        "misiones": {},
        "juegosAula": [
            "**Esculturas geométricas:** el docente nombra 'triángulo' o 'cuadrado' y los niños en grupos de 3 o 4 arman la figura con sus cuerpos en 5 segundos.",
            "**Espejo de ángulos:** en parejas, un estudiante coloca sus brazos formando un ángulo recto y su compañero lo refleja exactamente.",
            "**El perímetro humano:** la clase entera forma una figura geométrica gigante en el piso tomada de los tobillos o manos."
        ],
        "laminas": "Una lámina ilustrada con figuras humanas realizando posturas geométricas (triángulos, rectángulos, ángulos rectos) y esquemas de simetría viva.",
        "clases": {
            1: {"titulo": "Clase 1: mi cuerpo como forma geométrica", "momentos": [
                (5, "**Saludo de ángulos.** Abrir los brazos en ángulo plano (180°) y cerrarlos a noventa grados marcando un ángulo recto", "hacer", "Cuerpo y espacio", "Reconocimiento kinestésico de ángulos", "Igual"),
                (10, "**Formas individuales.** Explorar posturas individuales para formar círculos, rectángulos y triángulos con brazos y piernas", "hacer", "Cuerpo, colchonetas", "Exploración de la geometría corporal", "Igual: taller expresivo", ["guia"]),
                (10, "**Láminas de geometría viva.** Análisis gráfico de esculturas corporales y alineaciones geométricas", "mirar", "Láminas de postura corporal", "Comprensión del perímetro y simetría en el cuerpo", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Dibuja la postura\"** en parejas", "hacer", "Ficha 1, colores", "Asociación de trazados geométricos con el esquema corporal", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Con mis brazos formé un ángulo recto y mi compañero completó el...\"", "decir", "Ficha terminada", "Expresión verbal de la geometría corporal", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la flexibilidad y equilibrio", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: esculturas grupales y el reto", "momentos": [
                (5, "**Estatuas simétricas.** Formar parejas de frente y congelarse en una postura simétrica equilibrada", "hacer", "Cuerpo", "Control del centro de gravedad y espejo", "Igual"),
                (10, "**Creación de escultura colectiva.** Construir en equipos de 4 una figura geométrica tridimensional utilizando tensión muscular sostenida", "hacer", "Cuerpo y espacio", "Coordinación y trabajo colaborativo kinestésico", "Igual: ensamble corporal"),
                (10, "**Ficha 2 \"Geometría en equipo\"** en parejas", "hacer", "Ficha 2, crayolas", "Identificación visual de formas compuestas por grupos", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de geometría corporal)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y estatuas demostrativas", ["prueba"]),
                (5, "**Observación de hacer.** Pedir a la pareja que sostenga un triángulo corporal durante 5 segundos sin perder el equilibrio", "decir", "Lista de cotejo corporal", "Sostén muscular y fidelidad a la forma geométrica", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Dibuja la postura", "consigna": "Observa el esquema del cuerpo y traza con rojo la figura geométrica (triángulo, cuadrado) que forman sus extremidades", "iconos": ["iconos/1f9d8.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f9d8.svg", "postura triángulo"), ("iconos/1f574.svg", "postura ángulo recto")]}],
             "guion": "\"Unan los codos y pies del dibujo con una línea recta roja para descubrir qué figura geométrica queda marcada por la postura.\"",
             "clave": "Identificación y trazado preciso de las formas geométricas corporales."},
            {"titulo": "Geometría en equipo", "consigna": "Encierra con azul las parejas que muestran una simetría viva en espejo y con verde las que forman una línea diagonal", "iconos": ["iconos/1f938.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f91d.svg", "pareja espejo simétrico"), ("iconos/1f938.svg", "pareja postura diagonal")]}],
             "guion": "\"Comparen los dos cuerpos para marcar con azul si hacen lo mismo como un espejo y con verde si forman una línea inclinada.\"",
             "clave": "Discriminación visual de simetría especular y alineaciones diagonales."},
        ],
        "decir": {"titulo": "Nuestra escultura corporal", "consigna": "Muestra la postura que creaste a otra pareja y explícales qué ángulos y formas representaron.", "iconos": ["iconos/1f9d8.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Con nuestras piernas abiertas y manos unidas formamos un triángulo perfecto.\"", "\"Usamos la tensión muscular para mantener la simetría viva durante la figura.\"", "\"Mis brazos forman un ángulo recto a noventa grados con el torso.\""],
                  "turnos": "Una pareja realiza la postura congelada mientras la pareja observadora menciona qué figuras geométricas encuentra en el cuerpo, y luego cambian.",
                  "docente": "Evalúe el uso de términos: postura geométrica, ángulo corporal, simetría viva y perímetro."},
        "prueba": {"intro": "Goma nos invita a explorar la forma y el equilibrio de nuestro cuerpo, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra la postura que muestra un cuerpo formando una forma geométrica clara", [("iconos/1f9d8.svg", "postura geométrica"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra los brazos flexionados formando un ángulo corporal recto", [("iconos/1f574.svg", "ángulo recto brazos"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la pareja que realiza una escultura gimnástica con perímetro definido", [("iconos/1f938.svg", "perímetro corporal"), ("iconos/1f941.svg", "tambor"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la fuerza muscular que ayuda a mantener la tensión sin tambalearse", [("iconos/1f4aa.svg", "tensión muscular"), ("iconos/1f3a8.svg", "paleta"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra el apretón de manos que sostiene la simetría viva entre dos bailarines", [("iconos/1f91d.svg", "simetría viva apoyo"), ("iconos/1f550.svg", "reloj"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra el silbato que señala el inicio y cierre de nuestra figura congelada", [("iconos/1f4e1.svg", "señal estatuas"), ("iconos/1f33b.svg", "girasol"), ("iconos/270f.svg", "lápiz")], 1),
                   ],
                   "hacer": "Pida al estudiante que sostenga una postura de estatua en un solo pie con los brazos abiertos en línea recta durante 5 segundos.",
                   "observar": ["1 · Mantiene el equilibrio utilizando el centro de gravedad", "2 · Mantiene la forma recta de los brazos", "3 · Demuestra control muscular en la tensión y relajación"],
                   "sinProyector": "Realice la actividad en el centro del salón formando un gran círculo de observación."},
        "caritas": [("¿Compuse formas geométricas y ángulos con mi propio cuerpo?", "iconos/1f9d8.svg"), ("¿Logré coordinar estatuas simétricas con mis compañeros?", "iconos/1f91d.svg"), ("¿Respeté el espacio físico y el esfuerzo de mi equipo?", "iconos/1f4aa.svg")],
        "casa": {"vimos": "Creamos figuras geométricas, ángulos y simetrías dinámicas utilizando nuestro cuerpo y trabajando en esculturas colectivas.",
                 "palabras": [("postura", "iconos/1f9d8.svg"), ("ángulo", "iconos/1f574.svg"), ("simetría", "iconos/1f91d.svg")],
                 "invitacion": "Jueguen en familia al juego de las estatuas geométricas: uno dice una figura (triángulo, cuadrado) y los demás la arman con el cuerpo."}
    },
    # ------------------------------------------------------------------ 8. Volumen digital y portafolio
    {
        "id": "volumen", "unidad": "u8", "territorio": "Goma, periodo 4 · Galería y portafolio de 3.º", "nombre": "Volumen digital y portafolio", "titulo": "Luz, sombra, capas y mi galería artística",
        "objetivo": "que el niño cree sensación de volumen en sus dibujos usando luces, sombras y capas en el Lienzo Digital o en papel, y seleccione y organice sus producciones en el portafolio artístico anual.",
        "palabras": [
            ("volumen visual", "iconos/1f4e6.svg", "Sensación de tres dimensiones (cuerpo) en una superficie plana"),
            ("luz y sombra", "iconos/1f311.svg", "Degradado de claroscuro que genera relieve y tridimensionalidad"),
            ("capas digitales", "iconos/1f5c3.svg", "Niveles superpuestos independientes para organizar la obra"),
            ("portafolio", "iconos/1f4c1.svg", "Colección organizada que muestra el proceso creativo del año"),
            ("curaduría", "iconos/1f3a8.svg", "Selección y presentación reflexiva de las mejores obras personales"),
        ],
        "frases": [
            "\"Aplicamos una sombra oscura en la parte inferior del círculo para convertirlo en una esfera con volumen.\"",
            "\"Organizamos nuestro portafolio digital seleccionando las obras más queridas de los cuatro periodos.\"",
            "\"La luz viene desde la esquina superior derecha, por eso la sombra proyectada cae hacia la izquierda.\"",
            "\"Escribimos la ficha técnica de autor con nuestro nombre, título de la obra y técnica utilizada.\"",
        ],
        "errores": [
            ("Rellena la sombra con un negro plano tapando las líneas de la figura", "Falta de control de la gradación de claroscuro", "Enseñe a aplicar el lápiz de lado con presión suave para lograr un sombreado difuminado gradual."),
            ("Ubica la sombra en el mismo lado por donde entra la luz", "Incomprensión de la dirección de la fuente luminosa", "Dibuje un sol pequeño en una esquina y trace flechas para mostrar hacia dónde se proyecta la sombra opuesta."),
            ("Selecciona todas las hojas del año sin criterio para el portafolio", "Falta de síntesis en el proceso de curaduría", "Pida escoger solo una obra por cada lenguaje trabajado (plástica, música, danza, teatro)."),
        ],
        "entorno": [
            "Las galerías de arte y museos coloniales de Pamplona y Cúcuta.",
            "La luz solar de la tarde y las sombras proyectadas por las casas y árboles de Los Patios.",
            "Los recipientes, jarrones de arcilla y artesanías tridimensionales de Norte de Santander.",
            "La carpeta personal de trabajos impresos y la galería virtual de la plataforma Goma.",
        ],
        "viene": "el tema \"Mandalas simétricos\" de tercer grado (división circular y equilibrio visual).",
        "prepara": "el tema \"Dibujo a escala\" o \"Arquitectura espacial\" de cuarto grado (escalas y planos proyectados).",
        "misiones": {},
        "juegosAula": [
            "**La linterna mágica:** iluminan una manzana con una linterna en la oscuridad del salón y observan cómo cambia la sombra proyectada.",
            "**Difuminado con el dedo:** en parejas practican el sombreado a lápiz difuminando con el yema del dedo de lo oscuro a lo claro.",
            "**Curadores de la exposición:** los niños organizan en la pared del salón sus mejores 4 trabajos del año con fichas de autor."
        ],
        "laminas": "Una lámina ilustrada con la esfera sombreada (luz, tono medio, sombra propia y proyectada), capas digitales y carpeta de portafolio.",
        "clases": {
            1: {"titulo": "Clase 1: dando volumen con luz y sombra", "momentos": [
                (5, "**Saludo de claroscuro.** Tapar la cara con las manos simulando sombra y abrir las palmas a la luz", "hacer", "Manos y rostro", "Sensibilidad hacia el contraste de luz", "Igual"),
                (10, "**Sombreado de la esfera.** Pintar un círculo plano y convertirlo en esfera aplicando degradado de sombra a lápiz", "hacer", "Lápices 2B/HB, papel", "Técnica de difuminado y degradado", "Igual: taller de dibujo", ["guia"]),
                (10, "**Láminas de volumen visual.** Análisis de la luz de la mañana sobre objetos tridimensionales y capas digitales", "mirar", "Láminas de luz y sombra", "Comprensión de la tridimensionalidad en el plano", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Del círculo a la esfera\"** en parejas", "hacer", "Ficha 1, lápiz", "Aplicación de sombreado y dirección de luz", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Al aplicar sombra en la parte opuesta a la luz mi dibujo ganó...\"", "decir", "Ficha terminada", "Expresión verbal de los conceptos de volumen y sombra", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la delicadeza en el sombreado", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: curaduría del portafolio y el reto", "momentos": [
                (5, "**Galería en marcha.** Caminar en silencio por el salón observando las creaciones expuestas en las mesas", "mirar", "Trabajos del año", "Apreciación estética del trabajo de los pares", "Igual"),
                (10, "**Montaje del portafolio.** Seleccionar las 4 mejores obras del año, redactar sus fichas técnicas y organizarlas en la carpeta", "hacer", "Carpeta, fichas de papel, pegante", "Curaduría reflexiva y organización del portafolio", "Igual: curaduría escolar"),
                (10, "**Ficha 2 \"Mi ficha de autor\"** en parejas", "hacer", "Ficha 2, colores", "Redacción de ficha técnica y reflexión del proceso", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre volumen y portafolio)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y exhibición de portafolios", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que presente una obra de su portafolio explicando por qué la seleccionó", "decir", "Portafolio escolar, lista de cotejo", "Capacidad de sustentación y valoración de su proceso", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Del círculo a la esfera", "consigna": "Dibuja el sol en el lado derecho y aplica sombras suaves en el lado izquierdo del objeto para darle volumen", "iconos": ["iconos/1f4e6.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f311.svg", "círculo con sombra"), ("iconos/1f4e6.svg", "caja con luz")]}],
             "guion": "\"Sombreen suavemente con el lápiz en el lado opuesto al sol para notar cómo el dibujo deja de verse plano y gana volumen.\"",
             "clave": "Gradación correcta del sombreado según la fuente de luz indicada."},
            {"titulo": "Mi ficha de autor", "consigna": "Completa la ficha técnica para tu obra favorita: Título, Autor, Lenguaje (Plástica, Música, Danza, Teatro) y Fecha", "iconos": ["iconos/1f4c1.svg", "iconos/1f3a8.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f4c1.svg", "carpeta de portafolio"), ("iconos/1f3a8.svg", "paleta de autor")]}],
             "guion": "\"Escriban su nombre con letra bonita y el título de su obra elegida, ya que esta ficha acompañará su trabajo en la galería final.\"",
             "clave": "Diligenciamiento completo y correcto de la ficha técnica de autor."},
        ],
        "decir": {"titulo": "Mi portafolio artístico", "consigna": "Muestra tu carpeta de portafolio a tu compañero y explícale por qué elegiste esas obras.", "iconos": ["iconos/1f4c1.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi obra favorita es la del paisaje porque logré dar volumen con las sombras.\"", "\"Organicé mi portafolio con trabajos de plástica, música, danza y teatro.\"", "\"Aprendí que la luz proyecta la sombra en el lado opuesto del cuerpo.\""],
                  "turnos": "Un niño expone sus 4 obras del portafolio mientras su compañero realiza un comentario positivo sobre el uso del volumen o color, y luego cambian.",
                  "docente": "Evalúe la apropiación del vocabulario: volumen visual, luz y sombra, capas digitales, portafolio y curaduría."},
        "prueba": {"intro": "Goma nos invita a celebrar nuestro recorrido artístico del año, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra el objeto 3D que muestra volumen visual mediante el uso de luz y sombra", [("iconos/1f4e6.svg", "objeto con volumen"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra el círculo sombreado que representa la luna iluminada con degradado", [("iconos/1f311.svg", "esfera sombreada"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra las capas digitales usadas para organizar los planos independientes del dibujo", [("iconos/1f5c3.svg", "capas digitales"), ("iconos/1f941.svg", "tambor"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la carpeta del portafolio donde guardamos nuestras mejores producciones del año", [("iconos/1f4c1.svg", "portafolio escolar"), ("iconos/1f550.svg", "reloj"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la paleta de artista usada en el proceso de curaduría de nuestra galería", [("iconos/1f3a8.svg", "paleta curaduría"), ("iconos/1f333.svg", "árbol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra el lápiz de dibujo empleado para realizar el difuminado de sombras", [("iconos/270f.svg", "lápiz sombreado"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f4d6.svg", "libro")], 1),
                   ],
                   "hacer": "Pida al estudiante que muestre su portafolio ordenado y lea en voz alta la ficha técnica de su obra preferida.",
                   "observar": ["1 · Muestra orden y cuidado en la presentación de sus obras", "2 · Reconoce la técnica y lenguaje artístico de sus trabajos", "3 · Expresa orgullo por su aprendizaje y proceso personal"],
                   "sinProyector": "Utilice las carpetas de papel físicas decoradas por los estudiantes para la muestra del salón."},
        "caritas": [("¿Logré dar sensación de volumen usando luz y sombra en mis dibujos?", "iconos/1f4e6.svg"), ("¿Seleccioné y organicé mis obras con orgullo en mi portafolio?", "iconos/1f4c1.svg"), ("¿Felicité y aprecié el trabajo artístico de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos volumen visual con luces y sombras y realizamos la curaduría final de nuestro portafolio artístico del año.",
                 "palabras": [("volumen", "iconos/1f4e6.svg"), ("portafolio", "iconos/1f4c1.svg"), ("sombra", "iconos/1f311.svg")],
                 "invitacion": "Inviten a la familia a una pequeña exposición en casa donde el niño presente sus obras del portafolio y explique cómo las hizo."}
    },
]

# Temas: u5: paisaje, u6: cualidades, u7: geometriacorporal, u8: volumen
# Codepoints: 1f304, 1f333, 1f3e0, 1f3d4, 1f5fa, 1f3b9, 1f4e1, 1f941, 1f550, 1f3b6, 1f9d8, 1f574, 1f938, 1f4aa, 1f91d, 1f4e6, 1f311, 1f5c3, 1f4c1, 1f3a8, 270f, 1f58d, circulo, cuadrado, triangulo, rectangulo