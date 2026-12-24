# Materiales del docente de Educación Artística · Transición · Periodos 1 y 2 (El cuaderno de Goma).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3 o 4], número de la respuesta).
# Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 1"
HORA_TIPO = ("Clase de 45 minutos para transición: 5 saludo y juego sensorial · 10 exploración corporal y trazo libre (hacer) · "
             "10 láminas o muestra visual (mirar) · 10 creación en parejas o ficha en papel · 5 decir · 5 cierre con caritas. "
             "El arte en preescolar nace de la vivencia corporal, el juego simbólico y la manipulación libre de materiales sencillos. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 1. Trazos libres y mi cuerpo
    {
        "id": "trazos", "unidad": "u1", "nombre": "Trazos libres y mi cuerpo", "titulo": "El cuerpo en el espacio, huellas y líneas mágicas",
        "objetivo": "que el niño explore el movimiento de su propio cuerpo y el trazo libre en el plano, identificando líneas gruesas, delgadas y contornos de su figura.",
        "palabras": [
            ("cuerpo", "iconos/1f466.svg", "Mi cuerpo completo de pies a cabeza"),
            ("trazo libre", "iconos/trazo-libre.svg", "Trazos que se mueven libremente por la hoja"),
            ("línea gruesa", "iconos/linea-gruesa.svg", "Línea ancha hecha con crayola o pincel"),
            ("línea delgada", "iconos/linea-delgada.svg", "Línea fina trazada suavemente"),
            ("huella", "iconos/huella-mano.svg", "Marca del dedo o de la mano en el papel"),
        ],
        "frases": [
            "\"Mueve los brazos en el aire como si dibujaras olas gigantes en el cielo de Cúcuta.\"",
            "\"Siente cómo la crayola baila sobre el papel: líneas gruesas con fuerza, delgadas con suavidad.\"",
            "\"Dibuja la silueta de tu mano y descubre la forma que toma sobre la hoja.\"",
            "\"Explora con tu cuerpo: estírate alto como un árbol del páramo de Santurbán y agáchate como una semilla.\"",
        ],
        "errores": [
            ("Sostiene el lápiz o la crayola con excesiva rigidez", "Tensión muscular inicial al garabatear", "Promueva juegos de soltar los hombros y muñecas en el aire antes de trazar."),
            ("Se frustra si el trazo no se parece a una figura real", "Búsqueda prematura de realismo figurativo", "Recuérdele que en preescolar cada trazo es un juego de exploración y movimiento."),
            ("Confunde línea gruesa y delgada en la ficha", "Aún no distingue la huella del pincel", "Pruebe en el tablero con la tiza de lado (gruesa) y con la punta (delgada)."),
        ],
        "entorno": [
            "El patio del colegio: dibujar líneas gruesas con tiza de colores sobre el piso.",
            "El parque de Los Patios: observar la forma de los troncos y las ramas gruesas y delgadas.",
            "La casa: marcar huellas con agua sobre la baldosa del patio.",
            "El salón: recorrer con el dedo el contorno del propio cuerpo dibujado en papel periódico.",
        ],
        "viene": "las expresiones motrices y garabateo libre que el niño realiza en casa y en la educación inicial.",
        "prepara": "el tema \"Puntos, líneas y huellas\" de primero (líneas rectas, curvas, punteadas y tramas de puntos).",
        "misiones": {},
        "juegosAula": [
            "**Esculturas vivas:** los niños se mueven al ritmo del pandereto y se congelan haciendo formas con el cuerpo alto o bajo.",
            "**Líneas en el aire:** con una cinta o pañuelo, cada niño dibuja líneas curvas y en zigzag siguiendo la voz del docente.",
            "**El espejo de trazos:** en parejas, un niño hace un trazo en el aire con la mano y su compañero lo imita inmediatamente."
        ],
        "laminas": "Una lámina con siluetas humanas en distintas posturas y muestras de trazos gruesos, delgados, rectos y curvos.",
        "clases": {
            1: {"titulo": "Clase 1: mi cuerpo y el espacio", "momentos": [
                (5, "**Saludo y estiramiento.** Ronda \"El baile del cuerpo\": mover cabeza, brazos y piernas con ritmo", "hacer", "Su voz", "Quién reconoce las partes de su cuerpo", "Igual"),
                (10, "**Trazos gigantes en el piso.** Con tizas o arena, los niños hacen trazos libres gruesos y delgados usando todo el brazo", "hacer", "Tizas de colores o bandeja con arena", "Cómo explora el espacio con su brazo", "Igual: no usa proyector", ["guia"]),
                (10, "**Láminas de líneas y contornos.** Proyección o lámina impresa con líneas gruesas y delgadas en la naturaleza", "mirar", "Láminas de trazos", "Si diferencia visualmente lo grueso de lo delgado", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Mi cuerpo y mis trazos\"** en parejas", "hacer", "Ficha 1, colores y crayolas", "Quién ayuda a su compañero a bordear su mano", "Igual: papel e impresos", ["ficha-1"]),
                (5, "**Decir.** Mostrar la hoja y decir qué forma o trazo descubrieron", "decir", "Hojas de trabajo", "Si usa palabras como alto, bajo, grueso, delgado", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas de autoevaluación", "autoevaluar", "Hoja de caritas", "Cómo se sintió al trazar libremente", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: descubriendo mis huellas", "momentos": [
                (5, "**Repaso corporal.** Mover solo los dedos como si cayeran gotas de lluvia finas sobre la mesa", "hacer", "Manos y mesa", "Quién independiza los movimientos de los dedos", "Igual"),
                (10, "**Juego de huellas con crayolas.** Apoyar los dedos fuertemente sobre el papel y deslizar", "hacer", "Crayolas gruesas, hojas de papel", "Variación de la presión en el trazo", "Igual: actividad física"),
                (10, "**Ficha 2 \"Camino de huellas y líneas\"** en parejas", "hacer", "Ficha 2, lápices suaves", "Cómo coordinan el ojo y la mano al trazar", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de observación visual y corporal)", "mirar", "Tarjetas o proyector", "Registro de respuestas en clave", "Lea las preguntas y muestre las 3 opciones en el tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida al niño que trace en el tablero una línea gruesa arriba y una delgada abajo", "decir", "Tiza y tablero; lista de cotejo", "Logro de la consigna espacial y motriz", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota impresa", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Mi cuerpo y mis trazos", "consigna": "Pon tu mano sobre la hoja, bordéala con crayola y llena el fondo con trazos libres", "iconos": ["iconos/270f.svg", "iconos/1f44b.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/270b.svg", "mi mano"), ("iconos/1f58d.svg", "trazos gruesos")]}],
             "guion": "\"Coloca tu mano bien abierta sobre la hoja para que tu compañero te ayude a sostener la crayola y marcar el contorno de tus dedos, y luego llena el espacio alrededor con líneas gruesas y delgadas de muchos colores.\"",
             "clave": "Se evalúa el agarre, la vivencia del movimiento y el intento de bordear la figura de la mano."},
            {"titulo": "Camino de huellas y líneas", "consigna": "Une las huellas del camino dibujando líneas gruesas y delgadas según indique Goma", "iconos": ["iconos/1f44d.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 3, "items": [("iconos/1f44d.svg", "huella inicio"), ("iconos/1f58d.svg", "línea gruesa"), ("iconos/270f.svg", "línea delgada")]}],
             "guion": "\"Traza con la crayola azul una línea gruesa desde la primera huella hasta el árbol y, con la crayola amarilla, traza una línea delgada desde la flor hasta la mariposa.\"",
             "clave": "Diferenciación clara de la presión y el grosor del trazo entre ambas líneas."},
        ],
        "decir": {"titulo": "Mis trazos se mueven", "consigna": "Muestra tu dibujo a tu compañero y explícale cómo moviste la mano.", "iconos": ["iconos/1f440.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi línea es gruesa como el tronco del árbol.\"", "\"Aquí hice un trazo suave y delgado.\"", "\"Mi mano quedó marcada en el papel.\""],
                  "turnos": "Un niño señala en su trabajo un trazo grueso y uno delgado mientras su compañero repite el gesto en el aire, y luego intercambian el turno.",
                  "docente": "Escuche sin corregir la estética; anime a nombrar las sensaciones motrices (\"fuerte\", \"suave\", \"rápido\", \"despacio\")."},
        "prueba": {"intro": "Goma nos invita a mostrar lo que sabemos sobre nuestro cuerpo y los trazos; el docente lee cada consigna dos veces y el niño encierra la opción correcta.",
                   "items": [
                       ("¿Cuál línea se hace apretando fuerte la crayola?", [("iconos/linea-delgada.svg", "línea delgada"), ("iconos/linea-gruesa.svg", "línea gruesa"), ("iconos/linea-puntos.svg", "línea de puntos")], 2),
                       ("¿Cuál línea se hace suave, con la punta del lápiz?", [("iconos/linea-gruesa.svg", "línea gruesa"), ("iconos/linea-delgada.svg", "línea delgada"), ("iconos/huella-mano.svg", "huella de la mano")], 2),
                       ("Pintaste tu mano y la pusiste sobre el papel, ¿qué quedó?", [("iconos/huella-mano.svg", "huella de la mano"), ("iconos/trazo-libre.svg", "trazo libre"), ("iconos/linea-recta.svg", "línea recta")], 1),
                       ("¿Cuál trazo se mueve libre por toda la hoja?", [("iconos/linea-recta.svg", "línea recta"), ("iconos/linea-gruesa.svg", "línea gruesa"), ("iconos/trazo-libre.svg", "trazo libre")], 3),
                       ("¿Con cuál haces la línea más gruesa sobre el papel?", [("iconos/270f.svg", "lápiz"), ("iconos/2702.svg", "tijeras"), ("iconos/1f58d.svg", "crayola")], 3),
                       ("¿Quién estira el cuerpo bien alto, como un árbol?", [("iconos/nivel-alto.svg", "estirado"), ("iconos/nivel-medio.svg", "agachado"), ("iconos/nivel-bajo.svg", "en el piso")], 1),
                   ],
                   "hacer": "En el rincón de arte, pida al estudiante que estire los brazos arriba para hacer una postura alta y luego dibuje en el papel una línea gruesa.",
                   "observar": ["1 · Ejecuta la postura corporal alta con soltura", "2 · Diferencia el trazo grueso en el papel", "3 · Sostiene el material con comodidad"],
                   "sinProyector": "Dibuje las opciones en el tablero con tiza o muestre láminas impresas en cartulina."},
        "caritas": [("¿Disfruté mover mi cuerpo y hacer trazos libres?", "iconos/1f466.svg"), ("¿Sé hacer una línea gruesa y una delgada?", "iconos/1f58d.svg"), ("¿Ayudé a mi compañero en la actividad?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Exploramos nuestro cuerpo con juegos de movimiento y descubrimos cómo hacer trazos libres, líneas gruesas y delgadas con crayolas.",
                 "palabras": [("cuerpo", "iconos/1f466.svg"), ("línea gruesa", "iconos/linea-gruesa.svg"), ("huella", "iconos/huella-mano.svg")],
                 "invitacion": "Inviten al niño a buscar hojas secas en el patio o parque y a bordear su contorno en una hoja con crayolas de colores."},
    },
    # ------------------------------------------------------------------ 2. El color de mi entorno
    {
        "id": "colores", "unidad": "u2", "nombre": "El color de mi entorno", "titulo": "Amarillo, azul y rojo en la naturaleza de Norte de Santander",
        "objetivo": "que el niño identifique y agrupe los colores primarios y mezclas sencillas en elementos de su entorno como flores, frutas y café.",
        "palabras": [
            ("amarillo", "iconos/1f7e1.svg", "Como el sol brillante sobre Cúcuta"),
            ("azul", "iconos/1f535.svg", "Como el cielo limpio sobre el páramo"),
            ("rojo", "iconos/1f534.svg", "Como la fruta madura de la huerta"),
            ("verde", "iconos/1f7e2.svg", "Como las hojas de las plantas de café"),
            ("mezcla", "iconos/mezcla-verde.svg", "Unir dos colores para descubrir uno nuevo"),
        ],
        "frases": [
            "\"Observa las frutas del mercado: el banano es amarillo, la manzana es roja y los arándanos son azules.\"",
            "\"Mezcla una gota de amarillo con azul en tu paleta y mira cómo aparece el verde de los bosques del Catatumbo.\"",
            "\"Agrupa las tapas plásticas grandes de botella de la caja por su color: todas las rojas en una canastita y las amarillas en otra.\"",
            "\"Encuentra en el salón algo que tenga el mismo color que la flor que te muestra Goma.\"",
        ],
        "errores": [
            ("Confunde el azul con el verde al nombrar", "Vocabulario de color en proceso de consolidación", "Asocie siempre el color con un objeto real del entorno (azul-cielo, verde-hoja)."),
            ("Se limita a usar un solo color para pintar todo el dibujo", "Preferencia por comodidad motriz", "Entregue dos crayolas a la vez e invite a alternarlas en distintas zonas."),
            ("Mezcla demasiados colores hasta obtener una masa oscura", "Exploración de mezclas sin límite", "Permita la experiencia sensorial y luego guíe la mezcla controlada de solo dos colores."),
        ],
        "entorno": [
            "La huerta o jardín del colegio: buscar hojas verdes, flores amarillas y tierras de tonalidades rojizas.",
            "La tienda del barrio en Cúcuta: identificar el color de los empaques de frutas y jugos.",
            "La casa: agrupar la ropa limpia por colores (camisas amarillas, medias rojas, pantalones azules).",
            "El parque de Pamplonita: observar el contraste entre el cielo azul y los árboles verdes.",
        ],
        "viene": "la observación de flores, frutas y elementos de la naturaleza que el niño explora en el hogar.",
        "prepara": "el tema \"Puntos, líneas y huellas\" de primero y el tema \"Mosaicos de colores\" de segundo.",
        "misiones": {},
        "juegosAula": [
            "**El rey manda los colores:** el docente dice \"El rey manda a buscar algo de color... ¡rojo!\" y los niños tocan un objeto de ese color.",
            "**Clasificadores de frutas:** en mesas, separar fichas o tapas de colores primarios en canastitas asignadas.",
            "**Bailadores de colores:** cada niño sostiene una cinta de color primario; al sonar la música, bailan solo los que tienen el color nombrado."
        ],
        "laminas": "Una lámina con flores, frutas y aves de Colombia organizadas por colores primarios (amarillo, azul, rojo) y secundario (verde).",
        "clases": {
            1: {"titulo": "Clase 1: descubriendo los colores primarios", "momentos": [
                (5, "**Saludo con color.** Mostrar tarjetas de colores primarios y saludarse diciendo su color favorito", "hacer", "Tarjetas de colores", "Si reconoce el nombre del color", "Igual"),
                (10, "**Búsqueda cromática en el aula.** Los niños caminan y traen al centro un objeto amarillo, uno azul y uno rojo", "hacer", "Objetos del salón", "Criterio de agrupación por color", "Igual: movimiento en clase", ["guia"]),
                (10, "**Láminas del color en la naturaleza.** Muestra de mariposas, flores y frutas de la región", "mirar", "Láminas cromáticas", "Asociación del color con la naturaleza", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Frutas de mi tierra\"** en parejas", "hacer", "Ficha 1, colores/crayolas", "Coloreado dentro del área y selección de tono", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi fruta es de color... porque...\"", "decir", "Fichas completadas", "Uso del vocabulario cromático", "Igual", ["decir"]),
                (5, "**Cierre.** Caritas de satisfacción", "autoevaluar", "Hoja de caritas", "Alegría al pintar", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: mágicas mezclas de color", "momentos": [
                (5, "**Ronda de colores.** Cantar \"Amarillo es el sol, azul es el mar, roja la manzana que voy a probar\"", "hacer", "Su voz", "Memoria lírica y atención", "Igual"),
                (10, "**Experimento de mezcla con témpera o papel celofán.** Superponer amarillo y azul para ver nacer el verde", "hacer", "Papel celofán o témperas, pinceles", "Sorpresa y descubrimiento visual", "Igual: demostración analógica"),
                (10, "**Ficha 2 \"La mariposa de la huerta\"** en parejas", "hacer", "Ficha 2, crayolas", "Aplicación combinada de primarios y verde", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de discriminación cromática)", "mirar", "Tarjetas o tablero", "Clave de respuestas", "Lectura de consignas y muestra en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida a cada niño que señale en la pared un objeto azul y agrupe dos tapas rojas", "decir", "Lista de cotejo y tapas", "Discriminación práctica y directa", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Frutas de mi tierra", "consigna": "Colorea el banano de amarillo, la manzana de rojo y los arándanos de azul, y pinta el fondo con el color que prefieras", "iconos": ["iconos/1f34e.svg", "iconos/1f34b.svg"],
             "imagenes": [{"columnas": 3, "items": [("iconos/1f34b.svg", "banano/limón"), ("iconos/1f34e.svg", "manzana"), ("iconos/circulo.svg", "arándanos")]}],
             "guion": "\"Miren las frutas de la ficha y usen la crayola amarilla para el banano, la roja para la manzana y la azul para los arándanos, dejando libre la elección del color para decorar el fondo mientras su compañero les indica si están usando los colores primarios acordados.\"",
             "clave": "Asignación adecuada de los tres colores primarios según la consigna visual."},
            {"titulo": "La mariposa de la huerta", "consigna": "Pinta las alas de la mariposa mezclando zonas amarillas y azules para formar verde", "iconos": ["iconos/1f3a8.svg", "iconos/1f7e2.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3a8.svg", "mariposa"), ("iconos/1f7e2.svg", "hoja verde")]}],
             "guion": "\"Colorea un ala de amarillo y pasa suavemente la crayola azul por encima para ver cómo la hoja se vuelve verde, y luego pinta el cuerpo de rojo.\"",
             "clave": "Evidencia de la mezcla visual de crayolas y reconocimiento del color verde resultante."},
        ],
        "decir": {"titulo": "Cazadores de colores", "consigna": "Señala un elemento del salón y di de qué color es y dónde más lo has visto.", "iconos": ["iconos/1f440.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Este dibujo tiene rojo como los tomates de la plaza.\"", "\"Mi pintura es azul como el cielo de Pamplona.\"", "\"Junté el amarillo y el azul y salió verde.\""],
                  "turnos": "Un niño dice un color; su compañero busca en la cartilla o en el salón un objeto de ese tono y lo señala.",
                  "docente": "Refuerce la asociación entre el nombre del color y los objetos cotidianos de su entorno regional."},
        "prueba": {"intro": "Goma nos invita a jugar con las luces y colores, así que escucha atentamente la consigna que leerá el docente dos veces.",
                   "items": [
                       ("Si mezclamos amarillo y azul, ¿cuál de estos podemos pintar?", [("iconos/1f353.svg", "fresa"), ("iconos/1f343.svg", "hoja"), ("iconos/1f34c.svg", "banano")], 2),
                       ("¿Cuál es del mismo color que el sol?", [("iconos/1f34c.svg", "banano"), ("iconos/1f353.svg", "fresa"), ("iconos/1f347.svg", "uvas")], 1),
                       ("¿Cuál es del mismo color que el tomate?", [("iconos/1f34b.svg", "limón"), ("iconos/1f966.svg", "brócoli"), ("iconos/1f34e.svg", "manzana")], 3),
                       ("¿Cuál pintarías de azul?", [("iconos/1f955.svg", "zanahoria"), ("iconos/1f30a.svg", "mar"), ("iconos/1f31e.svg", "sol")], 2),
                       ("¿Cuál es verde?", [("iconos/1f966.svg", "brócoli"), ("iconos/1f955.svg", "zanahoria"), ("iconos/1f34c.svg", "banano")], 1),
                       ("La bandera de Colombia tiene amarillo, azul y otro color, ¿cuál fruta es de ese color?", [("iconos/1f34c.svg", "banano"), ("iconos/1f347.svg", "uvas"), ("iconos/1f353.svg", "fresa")], 3),
                   ],
                   "hacer": "Proporcione tres tapas (una amarilla, una azul y una roja) y pídale al niño que le entregue la de color azul y muestre la roja.",
                   "observar": ["1 · Selecciona el color azul sin vacilar", "2 · Identifica correctamente el tono rojo", "3 · Nombra los tres primarios al finalizar"],
                   "sinProyector": "Utilice tapas de gaseosa o piezas de papel silueta de colores sobre la mesa."},
        "caritas": [("¿Reconozco el amarillo, azul y rojo?", "iconos/1f534.svg"), ("¿Descubrí cómo aparece el color verde?", "iconos/1f7e2.svg"), ("¿Disfruté pintar y mezclar con crayolas?", "iconos/1f3a8.svg")],
        "casa": {"vimos": "Exploramos los colores primarios (amarillo, azul y rojo) en las frutas y plantas, y descubrimos cómo se forma el color verde.",
                 "palabras": [("amarillo", "iconos/1f7e1.svg"), ("azul", "iconos/1f535.svg"), ("rojo", "iconos/1f534.svg")],
                 "invitacion": "Jueguen en casa al 'Veo veo un color': el adulto dice 'Veo veo algo rojo en la cocina' y el niño debe adivinar qué es."},
    },
    # ------------------------------------------------------------------ 3. Sonidos y ritmos de la tierra
    {
        "id": "sonidos", "unidad": "u3", "territorio": "Goma, periodo 2 · Los caminos de Pamplona", "nombre": "Sonidos y ritmos de la tierra", "titulo": "El pulso, el silencio y los instrumentos de mi región",
        "objetivo": "que el niño perciba, diferencie y reproduzca sonidos fuertes, suaves y silencios, siguiendo el pulso con palmas o instrumentos sencillos de percusión.",
        "palabras": [
            ("sonido", "iconos/ondas-sonido.svg", "Lo que escuchan nuestros oídos con atención"),
            ("silencio", "iconos/1f92b.svg", "Momento de pausa donde no hay ruido"),
            ("pulso", "iconos/pulso.svg", "El latido constante de la música"),
            ("tambora", "iconos/1f941.svg", "Instrumento de percusión con sonido grave y profundo"),
            ("maraca", "iconos/maraca.svg", "Instrumento que suena al sacudir sus semillas"),
        ],
        "frases": [
            "\"Escucha el canto de los pájaros en la mañana y repítelo con un silbido suave.\"",
            "\"Marca el pulso de la canción dando palmadas lentas como los pasos de un mulo en los caminos de Pamplona.\"",
            "\"Cuando Goma ponga la mano en la boca, hacemos un gran silencio y escuchamos el viento del páramo.\"",
            "\"Haz sonar tus maracas de recipientes reciclados: fuerte cuando la música sube, suave cuando va a dormir.\"",
        ],
        "errores": [
            ("Acelera el ritmo progresivamente sin mantener el pulso", "Entusiasmo motor sin control de tempo", "Utilice el balanceo del cuerpo o caminata lenta como ancla del pulso constante."),
            ("Confunde sonido fuerte con grito descontrolado", "Asociación errónea de volumen", "Modelar auditivamente la diferencia entre un golpe de tambor fuerte y un grito desarticulado."),
            ("Le cuesta guardar silencio durante las pausas", "Ansiedad por intervenir constantemente", "Haga el juego del congelado musical: cuando cesa el sonido, todos quedan como estatuas de piedra."),
        ],
        "entorno": [
            "El patio del colegio: escuchar los ruidos del entorno (buses, pájaros, risas) y clasificarlos.",
            "La cocina de la casa: hacer sonar cucharas de madera sobre ollas plásticas marcando el pulso.",
            "Los caminos rurales de Norte de Santander: imitar el sonido de la lluvia fina y la tormenta fuerte.",
            "El salón de clase: tocar maracas caseras con botellas plásticas y semillas de maíz o frijol que el docente deja bien selladas antes de entregarlas.",
        ],
        "viene": "las canciones de cuna, rondas y sonidos del campo escuchados en la primera infancia.",
        "prepara": "el tema \"Golpe y pulso musical\" de primero (ritmos binarios, acentos e instrumentos tradicionales).",
        "misiones": {},
        "juegosAula": [
            "**La orquesta del pulso:** la mitad del grupo percute palmas (pulso) y la otra mitad sacude maracas de vasitos plásticos.",
            "**El semáforo del sonido:** verde es sonar fuerte, amarillo es sonar suave y rojo es silencio absoluto.",
            "**Ecos de la naturaleza:** el docente hace un ritmo breve con la voz o las manos y el grupo lo repite exactamente como un eco."
        ],
        "laminas": "Una lámina con instrumentos tradicionales colombianos (tambora, maracas, guacharaca) y símbolos de sonido y silencio.",
        "clases": {
            1: {"titulo": "Clase 1: escuchando el pulso de la tierra", "momentos": [
                (5, "**Saludo rítmico.** Decir el nombre de cada niño dando palmadas por cada sílaba", "hacer", "Voz y palmas", "Si coordina la voz con el golpe motriz", "Igual"),
                (10, "**Escucha atenta y caminata del pulso.** Caminar en círculo al ritmo del tambor: lento, constante, deteniéndose en la pausa", "hacer", "Tambor o pandereto del docente", "Mantener el paso estable sin correr", "Igual: juego de aula", ["guia"]),
                (10, "**Láminas de instrumentos y sonoridad.** Presentar la tambora y maracas", "mirar", "Láminas sonoras", "Reconocimiento de fuentes sonoras", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Sonidos y silencios\"** en parejas", "hacer", "Ficha 1, crayolas", "Discriminación gráfica de volumen", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi corazón suena como una tambora que hace...\"", "decir", "Expresión verbal", "Expresión de vivencias auditivas", "Igual", ["decir"]),
                (5, "**Cierre.** Caritas de autoevaluación", "autoevaluar", "Hoja de caritas", "Sintió el ritmo con su cuerpo", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: la orquesta de Goma", "momentos": [
                (5, "**Calentamiento sonoro.** Imitar con la boca el viento suave, la lluvia que cae y el trueno fuerte", "hacer", "Expresión vocal", "Manejo de matices de intensidad", "Igual"),
                (10, "**Uso de maracas caseras.** Sacudir botellas con semillas que el docente deja bien selladas antes de entregarlas, siguiendo una pista de música tradicional", "hacer", "Botellas selladas con semillas", "Seguimiento del ritmo colectivo", "Igual: taller práctico"),
                (10, "**Ficha 2 \"Pinta la música de mi tierra\"** en parejas", "hacer", "Ficha 2, colores", "Asociación de figuras con instrumentos", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de discriminación auditiva y rítmica)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura de ítems y opciones en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pida al estudiante que dé 4 palmadas constantes y guarde silencio absoluto al marcar 5", "decir", "Pauta de cotejo", "Control del pulso y del silencio", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Sonidos y silencios", "consigna": "Encierra con azul los instrumentos que suenan fuerte y con amarillo las pausas de silencio", "iconos": ["iconos/1f941.svg", "iconos/1f442.svg"],
             "imagenes": [{"columnas": 3, "items": [("iconos/1f941.svg", "tambora fuerte"), ("iconos/1f442.svg", "silencio mano"), ("iconos/1f3b6.svg", "notas musicales")]}],
             "guion": "\"Observen la ficha y encierren con la crayola azul la tambora que retumba fuerte y con amarillo la manito que indica guardar silencio para escuchar.\"",
             "clave": "Correcta distinción visual de los símbolos de intensidad sonora y pausa de silencio."},
            {"titulo": "Pinta la música de mi tierra", "consigna": "Colorea las maracas y la tambora usando los colores que más te gusten y marca con puntos su ritmo", "iconos": ["iconos/1f3b6.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f941.svg", "tambora"), ("iconos/maraca.svg", "maracas")]}],
             "guion": "\"Decoren la tambora de la región con líneas gruesas, pinten las maracas y hagan puntitos alrededor para mostrar cómo saltan los sonidos por el aire.\"",
             "clave": "Completitud en el coloreado y representación gráfica intuitiva de la vibración sonora mediante puntos."},
        ],
        "decir": {"titulo": "Mi ritmo favorito", "consigna": "Toca un ritmo sencillo sobre la mesa con tus manos y dile a tu compañero si es fuerte o suave.", "iconos": ["iconos/1f442.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi tambora suena fuerte: ¡PAM, PAM!\"", "\"Hice un sonido suave como la lluvia.\"", "\"En el silencio no suena nada.\""],
                  "turnos": "Un niño percute 3 golpes en la mesa mientras su compañero califica el sonido (fuerte o suave) e imita la secuencia, y luego cambian.",
                  "docente": "Promueva el uso de términos precisos como pulso, silencio, fuerte y suave sin juzgar la precisión métrica estricta."},
        "prueba": {"intro": "Goma nos invita a escuchar atentamente mientras el docente lee cada ítem dos veces y muestra las opciones impresas.",
                   "items": [
                       ("¿Cuál suena cuando la sacudes?", [("iconos/1f941.svg", "tambora"), ("iconos/maraca.svg", "maraca"), ("iconos/1f3b8.svg", "guitarra")], 2),
                       ("¿Cuál se toca dándole golpes y suena profundo?", [("iconos/1f514.svg", "campana"), ("iconos/maraca.svg", "maraca"), ("iconos/1f941.svg", "tambora")], 3),
                       ("¿Quién nos pide quedarnos callados?", [("iconos/1f92b.svg", "silencio"), ("iconos/1f44f.svg", "palmas"), ("iconos/1f483.svg", "baile")], 1),
                       ("¿Con qué parte del cuerpo oímos?", [("iconos/1f443.svg", "nariz"), ("iconos/1f442.svg", "oreja"), ("iconos/1f440.svg", "ojos")], 2),
                       ("¿Quién lleva el pulso con las manos?", [("iconos/1f44f.svg", "palmas"), ("iconos/1f634.svg", "dormido"), ("iconos/1f92b.svg", "silencio")], 1),
                       ("¿En cuál dibujo los golpes van parejos, todos iguales?", [("iconos/sin-pulso.svg", "golpes disparejos"), ("iconos/acento.svg", "un golpe más fuerte"), ("iconos/pulso.svg", "golpes parejos")], 3),
                   ],
                   "hacer": "Entregue al niño una maraca casera en botella sellada previamente por el docente y pídale que toque 3 golpes fuertes y luego guarde silencio.",
                   "observar": ["1 · Percute con intensidad fuerte intencionada", "2 · Realiza la pausa de silencio al finalizar", "3 · Sigue la consigna verbal con agrado"],
                   "sinProyector": "Utilice instrumentos reales del aula (vasitos con granos, tambor o pandereto)."},
        "caritas": [("¿Reconozco cuándo hay sonido y cuándo silencio?", "iconos/1f442.svg"), ("¿Puedo marcar el pulso con mis palmas o maracas?", "iconos/1f941.svg"), ("¿Compartí los instrumentos con mi grupo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Escuchamos los sonidos de nuestro entorno, aprendimos a marcar el pulso con palmas o maracas y descubrimos el valor del silencio.",
                 "palabras": [("sonido", "iconos/ondas-sonido.svg"), ("silencio", "iconos/1f92b.svg"), ("pulso", "iconos/pulso.svg")],
                 "invitacion": "Inviten al niño a crear una maraca sencilla usando una botellita plástica vacía con algunos frijoles y a cantar su canción favorita en familia."},
    },
    # ------------------------------------------------------------------ 4. Sombras y personajes
    {
        "id": "sombras", "unidad": "u4", "territorio": "Goma, periodo 2 · El teatro de sombras en Los Patios", "nombre": "Sombras y personajes", "titulo": "El juego dramático, gestos y siluetas del Catatumbo",
        "objetivo": "que el niño explore la representación dramática, la imitación de animales de la región y la creación de personajes mediante sombras y gestos faciales.",
        "palabras": [
            ("sombra", "iconos/sombra-pared.svg", "La silueta oscura que se proyecta con la luz"),
            ("personaje", "iconos/1f9b8.svg", "Alguien que creamos con nuestro cuerpo y voz"),
            ("gesto", "iconos/1f62e.svg", "La forma como movemos la cara para mostrar sentir"),
            ("máscara", "iconos/1f3ad.svg", "Figura que ponemos frente al rostro para transformarnos"),
            ("silueta", "iconos/sombra-nino.svg", "El borde oscuro de una figura frente a la luz"),
        ],
        "frases": [
            "\"Pon tu mano frente a la luz de la linterna y descubre la sombra de un ave que vuela sobre el Catatumbo.\"",
            "\"Haz un gesto de alegría con la cara y luego cambia a una cara de sorpresa como si vieras un duende de la montaña.\"",
            "\"Camina como un oso de anteojos lento y pesado por el salón, cambiando el tono de tu voz a una muy grave.\"",
            "\"Crea un personaje divertido con tu silueta de papel recortado y cuéntanos qué aventura va a vivir hoy.\"",
        ],
        "errores": [
            ("Siente timidez al actuar o hacer gestos frente a los compañeros", "Inhibición inicial ante la mirada de otros", "Trabaje en parejas pequeñas o detrás de una sábana/pantalla de sombras donde no se sienta expuesto."),
            ("Confunde la sombra proyectada con el dibujo en el papel", "Dificultad de comprensión de la proyeccion lumínica", "Juegue a acercar y alejar el objeto de la linterna para ver cómo la sombra crece y se achica."),
            ("No modula la voz al caracterizar un personaje", "Poca vivencia del juego de roles vocales", "Haga juegos de imitación de voces agudas como un pajarito y graves como un león."),
        ],
        "entorno": [
            "El rincón de sombras del salón: usar una linterna y una tela blanca para proyectar figuras.",
            "El patio soleado del colegio: jugar a pisar las sombras de los compañeros a diferentes horas del día.",
            "La casa: imitar las voces de los personajes de los cuentos que les leen los abuelos antes de dormir.",
            "El campo en Los Patios: observar cómo los árboles proyectan sombras grandes en la tarde.",
        ],
        "viene": "el juego simbólico e imitación de gestos y voces de la casa y la educación inicial.",
        "prepara": "el tema \"Máscaras e historias\" de primero (teatro de formas geométricas, títeres y caracterización).",
        "misiones": {},
        "juegosAula": [
            "**El teatro de las linternas:** a oscuras, con una linterna, los niños proyectan siluetas de manos en la pared.",
            "**Adivina el animal:** un niño imita los gestos y movimientos de un animal de la región y su grupo adivina de quién se trata.",
            "**El desfile de personajes:** caminando en ronda, al toque del pandero todos cambian de personaje (gigante, enano, ave, jaguar)."
        ],
        "laminas": "Una lámina con siluetas de animales colombianos (oso de anteojos, guacamaya, jaguar) y gestos faciales expresivos.",
        "clases": {
            1: {"titulo": "Clase 1: la magia de las sombras", "momentos": [
                (5, "**Saludo de gestos.** Saludarse sin palabras, solo usando caras sonrientes, sorprendidas o dudosas", "hacer", "Expresión facial", "Capacidad de expresión no verbal", "Igual"),
                (10, "**Juego de sombras con las manos.** Proyectar con una linterna la sombra de un ave o perro sobre la pared o sábana", "hacer", "Linterna o luz solar, pared o pantalla", "Asombro y exploración de la silueta", "Igual: laboratorio de sombra", ["guia"]),
                (10, "**Láminas de siluetas de la fauna.** Observar siluetas oscuras de aves y mamíferos", "mirar", "Láminas de sombras", "Reconocimiento de figuras por su contorno", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"¿De quién es esta sombra?\"** en parejas", "hacer", "Ficha 1, lápiz y colores", "Asociación de objeto con su silueta", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi mano hace la sombra de un...\"", "decir", "Expresión oral", "Descripción del personaje creado", "Igual", ["decir"]),
                (5, "**Cierre.** Caritas de autoevaluación", "autoevaluar", "Hoja de caritas", "Disfrutó el juego dramático", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: mi personaje en acción", "momentos": [
                (5, "**Calentamiento vocal y facial.** Mover la boca exageradamente haciendo caras divertidas", "hacer", "Rostro y voz", "Desinhibición y soltura muscular", "Igual"),
                (10, "**Creación de personajes con antifaz/silueta.** Colocarse un antifaz recortado en papel y actuar una historia breve", "hacer", "Antifaces de papel, crayolas", "Asunción del juego de rol", "Igual: teatro escolar"),
                (10, "**Ficha 2 \"Los gestos de mi personaje\"** en parejas", "hacer", "Ficha 2, crayolas", "Representación gráfica de emociones", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre teatro, sombras y gestos)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura de consignas y opciones", ["prueba"]),
                (5, "**Observación de hacer.** Pida al estudiante que imite el gesto de alegría y haga la voz grave de un oso", "decir", "Lista de cotejo", "Manejo del gesto facial y la inflexión vocal", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "¿De quién es esta sombra?", "consigna": "Une con una línea cada animal con la silueta de su sombra", "iconos": ["iconos/1f311.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f436.svg", "perro"), ("iconos/1f311.svg", "sombra perro")]}],
             "guion": "\"Miren los animalitos a un lado y sus sombras oscuras al otro, y unan con una línea cada animal con la sombra que proyecta al reflejar la luz.\"",
             "clave": "Correspondencia adecuada entre la figura coloreada y su silueta de sombra correspondiente."},
            {"titulo": "Los gestos de mi personaje", "consigna": "Dibuja en las caritas vacías los ojos y la boca para mostrar alegría y sorpresa", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f440.svg", "cara alegre"), ("iconos/1f3a9.svg", "cara sorprendida")]}],
             "guion": "\"Completa los rostros de los personajes dibujando una gran sonrisa feliz en la primera carita y una boca redonda de sorpresa en la segunda.\"",
             "clave": "Expresión gráfica reconocible de los gestos de alegría y sorpresa."},
        ],
        "decir": {"titulo": "Mi personaje habla", "consigna": "Ponte tu máscara o silueta y cuéntale a tu compañero quién eres con una voz divertida.", "iconos": ["iconos/1f3a9.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Soy el ave del Catatumbo y me gusta volar alto.\"", "\"Hago una cara de sorpresa cuando veo una mariposa.\"", "\"Mi sombra es grande cuando me acerco a la luz.\""],
                  "turnos": "Un niño presenta su personaje con un gesto y una frase; su compañero adivina qué emoción o animal está representando.",
                  "docente": "Celebre la expresividad, el uso de la voz y el entusiasmo en la dramatización libre."},
        "prueba": {"intro": "Goma nos invita al escenario del teatro y de las sombras, así que escucha con atención cada pregunta que leerá el docente.",
                   "items": [
                       ("¿Cuál es la sombra de un perro?", [("iconos/sombra-gato.svg", "sombra de gato"), ("iconos/sombra-perro.svg", "sombra de perro"), ("iconos/sombra-pez.svg", "sombra de pez")], 2),
                       ("¿Cuál es la sombra de un animal que vuela?", [("iconos/sombra-pajaro.svg", "sombra de pájaro"), ("iconos/sombra-conejo.svg", "sombra de conejo"), ("iconos/sombra-jirafa.svg", "sombra de jirafa")], 1),
                       ("¿Qué necesitamos para hacer sombras en la pared?", [("iconos/2702.svg", "tijeras"), ("iconos/270f.svg", "lápiz"), ("iconos/linterna.svg", "linterna")], 3),
                       ("¿Qué cara ponemos cuando algo nos sorprende?", [("iconos/1f62e.svg", "sorpresa"), ("iconos/1f622.svg", "tristeza"), ("iconos/1f620.svg", "rabia")], 1),
                       ("¿Qué nos ponemos en la cara para volvernos otro personaje?", [("iconos/1f45f.svg", "zapato"), ("iconos/1f3ad.svg", "máscara"), ("iconos/1f392.svg", "morral")], 2),
                       ("¿Qué cara tiene un personaje muy contento?", [("iconos/1f622.svg", "tristeza"), ("iconos/1f620.svg", "rabia"), ("iconos/1f600.svg", "alegría")], 3),
                   ],
                   "hacer": "Pida al estudiante que camine en el espacio haciendo la silueta de las alas de un pajarito y emitiendo un sonido agudo.",
                   "observar": ["1 · Adapta su cuerpo a la figura del personaje", "2 · Emite una inflexión de voz o sonido acorde", "3 · Muestra desinhibición y placer por el juego simbólico"],
                   "sinProyector": "Utilice tarjetas de caricaturas de gestos y antifaces de cartulina simple."},
        "caritas": [("¿Disfruté jugar a las sombras con las linternas?", "iconos/1f311.svg"), ("¿Pude hacer gestos y voces de personajes?", "iconos/1f3a9.svg"), ("¿Jugué al teatro respetando a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Jugamos con sombras proyectadas en la pared, creamos personajes con gestos faciales y modulamos la voz para contar historias.",
                 "palabras": [("sombra", "iconos/sombra-pared.svg"), ("personaje", "iconos/1f9b8.svg"), ("gesto", "iconos/1f62e.svg")],
                 "invitacion": "Con una linterna o la luz de la mesa en la noche, jueguen a hacer sombras de animales con las manos sobre la pared de la habitación."},
    },
]

# Codepoints Twemoji 15.1 y temas usados en artistica-0.py (Transición · Periodos 1 y 2):
# Temas: u1: trazos, u2: colores, u3: sonidos, u4: sombras
# Codepoints: 1f466, 270f, 1f58d, 1f443, 1f33b, 1f34e, 1f34b, 1f33f, 1f941, 1f3b6, 1f3a9, 1f311, 1f436, 1f431, 1f426, 1f3a4, 1f534, 1f535, 1f7e1, 1f7e2, 1f467, 1f3a8, 1f44b, 1f44d, 1f440, 1f91d, 1f44a, circulo, cuadrado, triangulo, rectangulo

import pathlib as _pl  # noqa: E402
import runpy as _rp  # noqa: E402

TEMAS += _rp.run_path(str(_pl.Path(__file__).with_name("artistica-0-b.py")))["TEMAS"]
