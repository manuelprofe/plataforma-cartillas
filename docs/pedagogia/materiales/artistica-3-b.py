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
        "objetivo": "que el niño aplique nociones intuitivas de línea de horizonte, plano cercano, medio y lejano, y cambio de tamaño por distancia en papel para representar paisajes del entorno regional.",
        "palabras": [
            ("línea de horizonte", "iconos/horizonte.svg", "Línea donde el cielo se encuentra visualmente con las montañas"),
            ("primer plano", "iconos/capa-frente.svg", "Elementos cercanos, grandes y detallados en la composición"),
            ("plano medio", "iconos/capa-medio.svg", "Elementos a distancia intermedia como casas y caminos"),
            ("fondo", "iconos/capa-fondo.svg", "Montañas lejanas y cielo, representados más pequeños y suaves"),
            ("perspectiva visual", "iconos/camino-perspectiva.svg", "Sensación de profundidad y espacio en una superficie plana"),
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
            {"titulo": "Profundidad en el paisaje", "consigna": "Dibuja montañas al fondo, una casa en la mitad y un árbol grande cerca", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Un marco vacío dividido en tres franjas con los nombres fondo, mitad y cerca.",
             "guion": "Miren por la ventana o en el patio y pregunte: \"¿Qué se ve más grande, el árbol que está aquí o la montaña que está allá?\" Explique que la montaña es mucho más grande, pero se ve pequeña porque está lejos. Dibujan en ese orden: fondo, mitad y cerca.",
             "clave": "Las montañas van en la franja de arriba, la casa en la del medio y el árbol en la de abajo, y es el dibujo más grande de los tres."},
            {"titulo": "La línea del horizonte", "consigna": "Pinta suave lo que está lejos y con colores fuertes lo que está cerca", "iconos": ["iconos/1f440.svg", "iconos/1f58d.svg"],
             "lienzo": "Un paisaje para colorear con un árbol grande cerca, una casa en la mitad y montañas al fondo.",
             "guion": "Muestre cómo cambia un mismo lápiz de color al apretar mucho o poco. Pregunte: \"¿Qué está más lejos en este paisaje?\" Empiezan por las montañas, con la mano liviana, y terminan con el árbol, apretando más.",
             "clave": "Las montañas quedan claras, la casa con un tono medio y el árbol con el color más fuerte."},
        ],
        "decir": {"titulo": "Los planos de mi paisaje", "consigna": "Muestra tu obra a tu compañero y señálale la línea de horizonte y los elementos lejanos y cercanos.", "iconos": ["iconos/horizonte.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi paisaje tiene la línea de horizonte en el centro.\"", "\"Dibujé un frailejón grande en el primer plano para mostrar cercanía.\"", "\"Las montañas del fondo se ven más pequeñas por la perspectiva.\""],
                  "turnos": "Un niño explica la distribución de su paisaje mientras su compañero verifica que los elementos del fondo sean más pequeños que los del frente, y luego cambian.",
                  "docente": "Promueva los términos: primer plano, plano medio, fondo, línea de horizonte y perspectiva visual."},
        "prueba": {"intro": "Goma nos invita a contemplar el paisaje y la profundidad visual, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("¿Qué separa la línea de horizonte?", ["la casa y el árbol", "el cielo y la tierra", "el sol y la nube"], 2, "texto"),
                       ("¿Cómo se dibuja lo que está lejos?", ["más pequeño", "más grande", "siempre en el centro"], 1, "texto"),
                       ("¿En cuál dibujo está marcada la línea de horizonte?", [("iconos/lineas-fuga.svg", "líneas que se juntan"), ("iconos/eje-simetria.svg", "eje de simetría"), ("iconos/horizonte.svg", "línea de horizonte")], 3, "dibujo"),
                       ("En un paisaje, ¿qué va en el primer plano?", ["la montaña lejana", "el árbol que está cerca", "las nubes"], 2, "texto"),
                       ("Una casa tapa parte de la montaña. ¿Qué está más cerca?", ["la montaña", "las dos están a la misma distancia", "la casa"], 3, "texto"),
                       ("¿Qué colores hacen que la montaña se vea lejos?", ["azules y violetas suaves", "rojos muy fuertes", "negro en toda la hoja"], 1, "texto"),
                   ],
                   "hacer": "Pida al estudiante que trace la línea de horizonte en una hoja y ubique una figura cercana y otra lejana en su posición correcta.",
                   "observar": ["1 · Ubica correctamente la línea de horizonte", "2 · Diferencia el tamaño por efecto de la distancia", "3 · Utiliza adecuadamente el espacio bidimensional"],
                   "sinProyector": "Utilice láminas de paisajes impresas o dibuje guías en el tablero con tizas de colores."},
        "caritas": [("¿Sé dónde va la línea del horizonte?", "iconos/horizonte.svg"), ("¿Dibujé pequeño lo que está lejos y grande lo que está cerca?", "iconos/camino-perspectiva.svg"), ("¿Valoré el trabajo de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Representamos paisajes aplicando la línea de horizonte, primer plano, plano medio y fondo para dar sensación de profundidad.",
                 "palabras": [("horizonte", "iconos/horizonte.svg"), ("paisaje", "iconos/1f3d4.svg"), ("profundidad", "iconos/camino-perspectiva.svg")],
                 "invitacion": "Observen por la ventana o en la calle las montañas lejanas y pídanle al niño que muestre qué cosas están cerca y cuáles al fondo."}
    },
    # ------------------------------------------------------------------ 6. Cualidades del sonido
    {
        "id": "cualidades", "unidad": "u6", "territorio": "Goma, periodo 3 · El laboratorio sonoro", "nombre": "Cualidades del sonido", "titulo": "Altura, intensidad, timbre y duración en el sonido",
        "objetivo": "que el niño clasifique e identifique los sonidos según su altura (agudo/grave), intensidad (fuerte/suave), timbre (instrumentos/fuentes) y duración (largo/corto), registrándolos en tablas y composiciones auditivas.",
        "palabras": [
            ("altura", "iconos/altura-sonido.svg", "Cualidad que diferencia sonidos agudos (altos) de graves (bajos)"),
            ("intensidad", "iconos/intensidad.svg", "Volumen del sonido entre fuerte y suave"),
            ("timbre", "iconos/timbre.svg", "Color único de la voz o instrumento que permite identificarlo"),
            ("duración", "iconos/largo-corto.svg", "Tiempo sostenido del sonido entre largo y corto"),
            ("matiz", "iconos/matiz.svg", "Variación progresiva de la intensidad o altura en una melodía"),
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
            {"titulo": "Tabla del sonido", "consigna": "Escucha cada sonido y marca con una equis cómo es", "iconos": ["iconos/1f442.svg", "iconos/270f.svg"],
             "lienzo": "Una tabla con cuatro sonidos y seis columnas: grave, agudo, fuerte, suave, largo y corto.",
             "guion": "Haga estos cuatro sonidos, dos veces cada uno: 1) una palmada fuerte sobre la mesa; 2) un silbido suave y largo; 3) una \"oooo\" con voz gruesa, fuerte y larga; 4) un golpecito de cuchara en un vaso. En cada fila se marcan tres casillas: la altura, la fuerza y la duración.",
             "clave": "Sonido 1: grave, fuerte y corto. Sonido 2: agudo, suave y largo. Sonido 3: grave, fuerte y largo. Sonido 4: agudo, suave y corto."},
            {"titulo": "Los timbres de mi tierra", "consigna": "Une cada instrumento con algo de la naturaleza que suena parecido", "iconos": ["iconos/1f442.svg", "iconos/270f.svg"],
             "lienzo": "A la izquierda un tambor, una maraca y una guacharaca; a la derecha un grillo, un rayo y la lluvia.",
             "guion": "Imiten los sonidos con la boca y con las manos antes de unir. Pregunte: \"¿Cuál retumba? ¿Cuál suena como muchas gotas? ¿Cuál raspa?\" Hay niños que pueden oírlo distinto, así que pida siempre la razón.",
             "clave": "El tambor va con el trueno, la maraca con la lluvia y la guacharaca con el grillo. El grillo suena porque raspa un ala con la otra, igual que la guacharaca se raspa con el trinche."},
        ],
        "decir": {"titulo": "Mi mapa de sonidos", "consigna": "Explica a tu compañero las diferencias entre un sonido agudo y uno grave usando instrumentos o tu voz.", "iconos": ["iconos/altura-sonido.svg", "iconos/1f91d.svg"],
                  "frases": ["\"El timbre de la tambora es grave y resonante.\"", "\"Un sonido puede ser agudo pero al mismo tiempo tener intensidad suave.\"", "\"La duración del platillo es larga porque el sonido se mantiene resonando.\""],
                  "turnos": "Un niño produce un sonido con un objeto mientras su compañero dice cuáles son sus 4 cualidades (altura, intensidad, timbre y duración), y luego cambian.",
                  "docente": "Evalúe la precisión en el uso de los términos técnicos de la acústica musical."},
        "prueba": {"intro": "Goma nos invita a afinar el oído en el laboratorio sonoro, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("¿Cuál sonido es agudo?", ["el mugido de una vaca", "el canto de un pajarito", "un trueno"], 2, "texto"),
                       ("¿Cuál sonido es grave?", ["el golpe de una tambora", "un silbato", "el canto de un pollito"], 1, "texto"),
                       ("Reconoces la voz de un amigo sin verlo. ¿Qué cualidad del sonido te ayuda?", ["la duración", "la intensidad", "el timbre"], 3, "texto"),
                       ("Tocas la tambora con más fuerza. ¿Qué cualidad cambia?", ["la intensidad", "la duración", "ninguna"], 1, "texto"),
                       ("¿Cuál dibujo muestra el sonido más fuerte?", [("iconos/sonido-suave.svg", "suave"), ("iconos/sonido-mediano.svg", "medio"), ("iconos/sonido-fuerte.svg", "fuerte")], 3, "dibujo"),
                       ("Una nota dura cuatro tiempos y otra dura uno. ¿En qué se diferencian?", ["en el timbre", "en la duración", "en la intensidad"], 2, "texto"),
                   ],
                   "hacer": "Pida al estudiante que emita un sonido suave y corto con la voz y luego un aplauso fuerte y único.",
                   "observar": ["1 · Controla la intensidad (suave vs fuerte)", "2 · Controla la duración del sonido producido", "3 · Identifica verbalmente las cualidades de su producción"],
                   "sinProyector": "Utilice instrumentos de percusión menor (claves, maracas, tambor) para realizar las pruebas sonoras."},
        "caritas": [("¿Distingo un sonido grave de uno agudo?", "iconos/altura-sonido.svg"), ("¿Reconozco un instrumento con solo oírlo?", "iconos/timbre.svg"), ("¿Escuché en silencio cuando otros tocaron?", "iconos/1f442.svg")],
        "casa": {"vimos": "Exploramos las cualidades del sonido (altura, intensidad, timbre y duración) clasificando voces, instrumentos y ruidos.",
                 "palabras": [("timbre", "iconos/timbre.svg"), ("altura", "iconos/altura-sonido.svg"), ("intensidad", "iconos/intensidad.svg")],
                 "invitacion": "Jueguen en casa a cerrar los ojos y adivinar qué objeto de la cocina o sala produce un sonido y si es agudo o grave."}
    },
    # ------------------------------------------------------------------ 7. Geometría corporal
    {
        "id": "geometriacorporal", "unidad": "u7", "territorio": "Goma, periodo 4 · El cuerpo en movimiento", "nombre": "Geometría corporal", "titulo": "Formas, ángulos y simetrías con el cuerpo",
        "objetivo": "que el niño componga figuras geométricas (triángulos, rectángulos, círculos) y simetrías estáticas y dinámicas utilizando su propio cuerpo y en trabajo colaborativo con sus pares.",
        "palabras": [
            ("postura geométrica", "iconos/triangulo-cuerpo.svg", "Alineación del cuerpo para representar líneas y formas visuales"),
            ("ángulo corporal", "iconos/angulo-corporal.svg", "Abertura formada por las articulaciones de brazos y piernas"),
            ("perímetro del cuerpo", "iconos/perimetro-grupo.svg", "Línea exterior que delimita el grupo alineado en el espacio"),
            ("tensión y relajación", "iconos/tension.svg", "Control muscular para sostener posturas estáticas sin tambalear"),
            ("simetría viva", "iconos/espejo-corporal.svg", "Equilibrio visual reflejado entre dos o más cuerpos en movimiento"),
        ],
        "frases": [
            "\"Doblamos los codos a noventa grados para formar las esquinas rectangulares con los brazos.\"",
            "\"Entre tres compañeros unimos las manos y nos inclinamos hacia afuera para formar un triángulo equilátero.\"",
            "\"Mantengan la tensión muscular en las piernas para sostener la escultura viva de forma simétrica.\"",
            "\"Observamos la forma que creamos con nuestro cuerpo en un espejo o en la sombra que proyecta la luz.\"",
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
            {"titulo": "Dibuja la postura", "consigna": "Une los puntos de cada cuerpo, escribe qué figura aparece y dibuja tu propia postura", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Dos niños con puntos en el cuerpo, uno con las piernas abiertas y otro con brazos y piernas abiertos, y un cuadro vacío que dice «Tu postura».",
             "guion": "Hagan las dos posturas frente a su pareja. En la primera unen la cabeza con los dos pies y los pies entre sí. En la segunda unen cada mano con el pie del lado contrario. Después inventan una postura y buscan qué figura forma.",
             "clave": "La primera es un triángulo y la segunda una equis. Si en la segunda unen los puntos por el borde sale una figura de cuatro lados, que también está bien."},
            {"titulo": "Geometría en equipo", "consigna": "Encierra las parejas que se ven como en un espejo", "iconos": ["iconos/1f440.svg", "iconos/1f58d.svg"],
             "lienzo": "Cuatro parejas numeradas con una línea punteada en la mitad de cada una.",
             "guion": "Jueguen primero al espejo: uno se mueve despacio y el otro lo copia de frente. Pregunte: \"Cuando levantas la mano derecha, ¿qué mano levanta tu espejo?\" Después miran cada pareja y la línea punteada de la mitad.",
             "clave": "Las parejas 1 y 4. En la 2 las posturas son distintas, y en la 3 los dos levantan la misma mano, así que uno copia al otro pero no lo refleja."},
        ],
        "decir": {"titulo": "Nuestra escultura corporal", "consigna": "Muestra la postura que creaste a otra pareja y explícales qué ángulos y formas representaron.", "iconos": ["iconos/triangulo-cuerpo.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Con nuestras piernas abiertas y manos unidas formamos un triángulo perfecto.\"", "\"Usamos la tensión muscular para mantener la simetría viva durante la figura.\"", "\"Mis brazos forman un ángulo recto a noventa grados con el torso.\""],
                  "turnos": "Una pareja realiza la postura congelada mientras la pareja observadora menciona qué figuras geométricas encuentra en el cuerpo, y luego cambian.",
                  "docente": "Evalúe el uso de términos: postura geométrica, ángulo corporal, simetría viva y perímetro."},
        "prueba": {"intro": "Goma nos invita a explorar la forma y el equilibrio de nuestro cuerpo, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("¿En cuál dibujo los brazos forman ángulos rectos?", [("iconos/nivel-alto.svg", "brazos arriba"), ("iconos/angulo-corporal.svg", "brazos en ángulo recto"), ("iconos/uno-solo.svg", "brazos abajo")], 2, "dibujo"),
                       ("Tres compañeros se toman de las manos y se estiran. ¿Qué figura forman?", ["un triángulo", "un cuadrado", "una línea"], 1, "texto"),
                       ("¿En cuál pareja hay simetría?", [("iconos/sin-espejo.svg", "posturas distintas"), ("iconos/sin-espejo-2.svg", "posturas distintas"), ("iconos/espejo-corporal.svg", "posturas en espejo")], 3, "dibujo"),
                       ("¿Qué es el perímetro del grupo?", ["el número de niños", "la línea que lo rodea por fuera", "el centro del grupo"], 2, "texto"),
                       ("¿Qué ayuda a no tambalear en una escultura viva?", ["apretar los músculos y mirar un punto fijo", "cerrar los ojos y saltar", "soltar todo el cuerpo"], 1, "texto"),
                       ("Quieren formar un cuadrado con un niño en cada esquina. ¿Cuántos niños necesitan?", ["3", "5", "4"], 3, "texto"),
                   ],
                   "hacer": "Pida al estudiante que sostenga una postura de estatua en un solo pie con los brazos abiertos en línea recta durante 5 segundos.",
                   "observar": ["1 · Mantiene el equilibrio utilizando el centro de gravedad", "2 · Mantiene la forma recta de los brazos", "3 · Demuestra control muscular en la tensión y relajación"],
                   "sinProyector": "Realice la actividad en el centro del salón formando un gran círculo de observación."},
        "caritas": [("¿Pude formar figuras con mi cuerpo?", "iconos/triangulo-cuerpo.svg"), ("¿Hicimos posturas iguales, como en un espejo?", "iconos/espejo-corporal.svg"), ("¿Cuidé a mis compañeros al movernos?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos figuras geométricas, ángulos y simetrías dinámicas utilizando nuestro cuerpo y trabajando en esculturas colectivas.",
                 "palabras": [("postura", "iconos/triangulo-cuerpo.svg"), ("ángulo", "iconos/angulo-corporal.svg"), ("simetría", "iconos/espejo-corporal.svg")],
                 "invitacion": "Jueguen en familia al juego de las estatuas geométricas: uno dice una figura (triángulo, cuadrado) y los demás la arman con el cuerpo."}
    },
    # ------------------------------------------------------------------ 8. Volumen digital y portafolio
    {
        "id": "volumen", "unidad": "u8", "territorio": "Goma, periodo 4 · Galería y portafolio de 3.º", "nombre": "Volumen digital y portafolio", "titulo": "Luz, sombra, capas y mi galería artística",
        "objetivo": "que el niño cree sensación de volumen en sus dibujos usando luces, sombras y capas en papel, y seleccione y organice sus producciones en el portafolio artístico anual.",
        "palabras": [
            ("volumen visual", "iconos/esfera.svg", "Sensación de tres dimensiones (cuerpo) en una superficie plana"),
            ("luz y sombra", "iconos/luz-sombra.svg", "Degradado de claroscuro que genera relieve y tridimensionalidad"),
            ("capas", "iconos/capas.svg", "Niveles superpuestos independientes para organizar la obra"),
            ("portafolio", "iconos/1f4c1.svg", "Colección organizada que muestra el proceso creativo del año"),
            ("curaduría", "iconos/curaduria.svg", "Selección y presentación reflexiva de las mejores obras personales"),
        ],
        "frases": [
            "\"Aplicamos una sombra oscura en la parte inferior del círculo para convertirlo en una esfera con volumen.\"",
            "\"Organizamos nuestro portafolio seleccionando las obras más queridas de los cuatro periodos.\"",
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
            "La carpeta personal donde cada niño guarda los trabajos del año.",
        ],
        "viene": "el tema \"Mandalas simétricos\" de tercer grado (división circular y equilibrio visual).",
        "prepara": "el tema \"Dibujo a escala\" o \"Arquitectura espacial\" de cuarto grado (escalas y planos proyectados).",
        "misiones": {},
        "juegosAula": [
            "**La linterna mágica:** iluminan una manzana con una linterna en la oscuridad del salón y observan cómo cambia la sombra proyectada.",
            "**Difuminado con el dedo:** en parejas practican el sombreado a lápiz difuminando con el yema del dedo de lo oscuro a lo claro.",
            "**Curadores de la exposición:** los niños organizan en la pared del salón sus mejores 4 trabajos del año con fichas de autor."
        ],
        "laminas": "Una lámina ilustrada con la esfera sombreada (luz, tono medio, sombra propia y proyectada), capas y carpeta de portafolio.",
        "clases": {
            1: {"titulo": "Clase 1: dando volumen con luz y sombra", "momentos": [
                (5, "**Saludo de claroscuro.** Tapar la cara con las manos simulando sombra y abrir las palmas a la luz", "hacer", "Manos y rostro", "Sensibilidad hacia el contraste de luz", "Igual"),
                (10, "**Sombreado de la esfera.** Pintar un círculo plano y convertirlo en esfera aplicando degradado de sombra a lápiz", "hacer", "Lápices 2B/HB, papel", "Técnica de difuminado y degradado", "Igual: taller de dibujo", ["guia"]),
                (10, "**Láminas de volumen visual.** Análisis de la luz de la mañana sobre objetos tridimensionales y capas", "mirar", "Láminas de luz y sombra", "Comprensión de la tridimensionalidad en el plano", "Láminas impresas", ["laminas"]),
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
            {"titulo": "Del círculo a la esfera", "consigna": "Dibuja el sol en el círculo y oscurece el lado contrario de cada figura", "iconos": ["iconos/270f.svg", "iconos/1f440.svg"],
             "lienzo": "Una esfera, un cubo y un cilindro sobre una línea, y arriba a la derecha un círculo punteado para el sol.",
             "guion": "Ponga una pelota junto a la ventana o alúmbrela con una linterna, y pregunte dónde está la parte clara y dónde la oscura. Luego sombrean con el lápiz acostado: fuerte en el borde lejano al sol y cada vez más suave.",
             "clave": "El sol está arriba a la derecha, así que la sombra va abajo a la izquierda en las tres figuras. La parte cercana al sol queda blanca."},
            {"titulo": "Mi ficha de autor", "consigna": "Dibuja tu obra favorita del año y completa sus datos", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Un marco vacío y los datos de la obra: título, autor, fecha y lenguaje, con las casillas Plástica, Música, Danza y Teatro.",
             "guion": "Cada niño revisa su carpeta y escoge un trabajo. Pregunte: \"¿Por qué escogiste este?\" Explique que en los museos cada obra lleva una tarjeta como esta, para que quien la mire sepa quién la hizo.",
             "clave": "Están el título, el nombre del niño, la fecha y una sola casilla marcada en el lenguaje. El título lo inventa el niño."},
        ],
        "decir": {"titulo": "Mi portafolio artístico", "consigna": "Muestra tu carpeta de portafolio a tu compañero y explícale por qué elegiste esas obras.", "iconos": ["iconos/1f4c1.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi obra favorita es la del paisaje porque logré dar volumen con las sombras.\"", "\"Organicé mi portafolio con trabajos de plástica, música, danza y teatro.\"", "\"Aprendí que la luz proyecta la sombra en el lado opuesto del cuerpo.\""],
                  "turnos": "Un niño expone sus 4 obras del portafolio mientras su compañero realiza un comentario positivo sobre el uso del volumen o color, y luego cambian.",
                  "docente": "Evalúe la apropiación del vocabulario: volumen visual, luz y sombra, capas, portafolio y curaduría."},
        "prueba": {"intro": "Goma nos invita a celebrar nuestro recorrido artístico del año, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("¿Cuál círculo parece una esfera?", [("iconos/circulo-plano.svg", "círculo plano"), ("iconos/esfera.svg", "esfera"), ("iconos/circulo-cuartos.svg", "círculo partido")], 2, "dibujo"),
                       ("La luz viene de la derecha. ¿Hacia dónde cae la sombra?", ["hacia la derecha", "hacia arriba", "hacia la izquierda"], 3, "texto"),
                       ("¿Qué hace que un dibujo parezca tener volumen?", ["las luces y las sombras", "el tamaño de la hoja", "el nombre del autor"], 1, "texto"),
                       ("¿Qué guardamos en el portafolio?", ["solo los trabajos perfectos", "las tijeras y los colores", "los trabajos que muestran nuestro proceso"], 3, "texto"),
                       ("¿Qué es hacer una curaduría?", ["borrar los errores de un dibujo", "escoger y ordenar las obras que se van a mostrar", "vender los cuadros"], 2, "texto"),
                       ("¿Qué datos lleva la ficha de una obra?", ["título, autor y técnica", "edad y dirección del autor", "precio y descuento"], 1, "texto"),
                   ],
                   "hacer": "Pida al estudiante que muestre su portafolio ordenado y lea en voz alta la ficha técnica de su obra preferida.",
                   "observar": ["1 · Muestra orden y cuidado en la presentación de sus obras", "2 · Reconoce la técnica y lenguaje artístico de sus trabajos", "3 · Expresa orgullo por su aprendizaje y proceso personal"],
                   "sinProyector": "Utilice las carpetas de papel físicas decoradas por los estudiantes para la muestra del salón."},
        "caritas": [("¿Sé dónde va la sombra según de dónde viene la luz?", "iconos/luz-sombra.svg"), ("¿Escogí mis trabajos y puedo decir por qué?", "iconos/curaduria.svg"), ("¿Le dije a alguien algo bueno de su trabajo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos volumen visual con luces y sombras y realizamos la curaduría final de nuestro portafolio artístico del año.",
                 "palabras": [("volumen", "iconos/esfera.svg"), ("portafolio", "iconos/1f4c1.svg"), ("sombra", "iconos/luz-sombra.svg")],
                 "invitacion": "Inviten a la familia a una pequeña exposición en casa donde el niño presente sus obras del portafolio y explique cómo las hizo."}
    },
]

# Temas: u5: paisaje, u6: cualidades, u7: geometriacorporal, u8: volumen
# Codepoints: 1f304, 1f333, 1f3e0, 1f3d4, 1f5fa, 1f3b9, 1f4e1, 1f941, 1f550, 1f3b6, 1f9d8, 1f574, 1f938, 1f4aa, 1f91d, 1f4e6, 1f311, 1f5c3, 1f4c1, 1f3a8, 270f, 1f58d, circulo, cuadrado, triangulo, rectangulo