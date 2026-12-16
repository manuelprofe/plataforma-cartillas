GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 1"
HORA_TIPO = ("Clase de 45 minutos para quinto grado (periodos 3 y 4): 5 saludo y activación sensorial · "
             "10 vivencia práctica o exploración del lenguaje (hacer) · 10 observación analítica o láminas (mirar) · "
             "10 creación en parejas o ficha en papel · 5 decir (sustentación verbal) · "
             "5 cierre con caritas de autoevaluación. En la segunda mitad de quinto, el estudiante domina la composición "
             "plástica por capas digitales y transparencia, la física de la acústica y afinación mediante recipientes, "
             "el diseño de planos de escenografía con coordenadas cartesianas en el primer cuadrante, y la curaduría "
             "y sustentación de su portafolio en la muestra interactiva final sin juicios punitivos. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 5. Lienzo por capas
    {
        "id": "capas", "unidad": "u5", "territorio": "Goma, periodo 3 · El paisaje y la luz de Norte de Santander", "nombre": "Lienzo por capas", "titulo": "Arte digital por capas, opacidad y profundidad visual",
        "objetivo": "que el niño componga ilustraciones digitales o análogas organizando los elementos visuales en al menos tres capas independientes (fondo, plano medio y frente), aplicando transparencias y gradación cromática.",
        "palabras": [
            ("arte por capas", "iconos/1f5bc.svg", "Técnica digital o plástica de superponer planos independientes sin borrar lo de atrás"),
            ("nivel de opacidad", "iconos/1f50e.svg", "Grado de transparencia de un elemento que deja ver los tonos del fondo"),
            ("plano de fondo", "iconos/1f3a8.svg", "Capa posterior que representa el cielo, las montañas lejanas o la atmósfera"),
            ("plano medio", "iconos/rectangulo.svg", "Capa intermedia donde se ubican casas, árboles y estructuras principales"),
            ("primer plano", "iconos/270f.svg", "Capa frontal con los detalles cercanos, figuras principales y contornos definidos"),
        ],
        "frases": [
            "\"Dibujamos primero el fondo del páramo de Santurbán en la capa inferior antes de agregar los frailejones.\"",
            "\"Al ajustar la opacidad de la capa superior, logramos la transparencia del agua o de la neblina.\"",
            "\"Si cambiamos el orden de las capas, los personajes pasan de estar detrás de la casona a quedar en frente.\"",
            "\"Superponer acetatos o papeles transparentes nos permite entender el jerarquizado de planos digitales.\"",
        ],
        "errores": [
            ("Dibuja todo en una sola capa mezclando los contornos del fondo con los personajes", "Desconocimiento del principio de separación por capas", "Haga recortar tres tiras de papel transparente y pida dibujar en cada una un plano distinto."),
            ("Aplica opacidad al 100% ocultando completamente los elementos de la capa posterior", "Comprensión incompleta del concepto de transparencia", "Muestre cómo el agua clara o un vidrio velado dejan entrever la forma que está detrás."),
            ("Confunde la profundidad de capas con el tamaño de las figuras", "Asociación errónea entre escala y orden de superposición", "Demuestre que una figura grande colocada en la capa de fondo queda tapada por un árbol pequeño del frente."),
        ],
        "entorno": [
            "Las capas de montañas y la neblina cambiante sobre el páramo de Santurbán.",
            "Los vitrales y galerías de luz en los templos históricos de Pamplona.",
            "Las capas de vegetación tupida en la selva del Catatumbo vistas desde el río.",
            "Los murales superpositionados en los pasos elevados y avenidas de Cúcuta.",
        ],
        "viene": "el tema \"Dibujo a escala\" de quinto periodo 1 (cuadrículas de proporción, ampliación y reducción).",
        "prepara": "el tema \"Plano y escenografía\" de quinto periodo 4 (coordenadas cartesianas y distribución espacial).",
        "misiones": {},
        "juegosAula": [
            "**El sándwich transparente:** en triadas, cada niño dibuja una capa (fondo, medio, frente) en papel mantequilla y las unen ante la luz.",
            "**Cambiando el orden:** tres niños con tarjetas de objetos (cielo, casa, árbol) se organizan en fila para mostrar qué taparía a qué.",
            "**El velo de neblina:** prueban colocar un papel delgado sobre una imagen para observar cómo disminuye la opacidad."
        ],
        "laminas": "Una lámina ilustrada con el esquema de capas digitales (fondo, plano medio, frente), control de opacidad y superposición de acetatos.",
        "clases": {
            1: {"titulo": "Clase 1: planos y superposición de capas", "momentos": [
                (5, "**Saludo de capas.** Extender las manos a distintas distancias del rostro para simular profundidad", "hacer", "Manos y vista", "Comprensión kinestésica de planos en profundidad", "Igual"),
                (10, "**Superposición de papeles.** Dibujar el fondo en una hoja base, una casa en papel transparente y un árbol en otra capa", "hacer", "Hojas, papel mantequilla, colores", "Organización secuencial de capas independientes", "Igual: taller plástico", ["guia"]),
                (10, "**Láminas de capas y opacidad.** Analizar cómo se construye un paisaje digital por capas independientes", "mirar", "Láminas de capas e imágenes digitales", "Reconocimiento gráfico del ordenamiento por capas", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Organizando la imagen por capas\"** en parejas", "hacer", "Ficha 1, lápiz", "Clasificar elementos según el plano que deben ocupar (1, 2 o 3)", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi paisaje tiene tres capas: en el fondo puse el cielo, en el medio la casa de bahareque...\"", "decir", "Composición de capas", "Sustentación del ordenamiento espacial y profundidad", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración del orden y el detalle compositivo", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: opacidad, transparencias y el reto", "momentos": [
                (5, "**Ejercicio de transparencia.** Mirar un objeto a través de un plástico traslúcido y comparar colores", "hacer", "Plásticos traslúcidos", "Percepción visual de la opacidad reducida", "Igual"),
                (10, "**Composición final por capas.** Aplicar veladuras de color o difuminado para simular neblina entre capas", "hacer", "Crayolas, tizas, algodón", "Manipulación de matices y efectos de profundidad", "Igual: taller de transparencias"),
                (10, "**Ficha 2 \"Veladuras y opacidad\"** en parejas", "hacer", "Ficha 2, colores", "Pintar zonas con opacidad suave para mostrar transparencias", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre capas, opacidad y profundidad)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y esquemas en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que ordene 3 tarjetas de papel transparente para formar la escena correcta", "decir", "Tarjetas traslúcidas, lista de cotejo", "Identificación exacta de la secuencia de capas", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Organizando la imagen por capas", "consigna": "Escribe el número 1 (fondo), 2 (plano medio) o 3 (primer plano) según corresponda a cada elemento", "iconos": ["iconos/1f5bc.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 3, "items": [("iconos/1f3a8.svg", "cielo y montañas lejanas"), ("iconos/rectangulo.svg", "casona de Pamplona"), ("iconos/270f.svg", "árbol cercano y cerca")]}],
             "guion": "\"Recuerden: el fondo es lo que está más lejos y el primer plano es lo que tenemos justo enfrente.\"",
             "clave": "Clasificación correcta: montañas (1), casona (2), árbol cercano (3)."},
            {"titulo": "Veladuras y opacidad", "consigna": "Colorea con tono suave la capa de neblina para que las montañas del fondo sigan viéndose", "iconos": ["iconos/1f50e.svg", "iconos/1f3a8.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f5bc.svg", "montañas de fondo"), ("iconos/1f50e.svg", "capa traslúcida de neblina")]}],
             "guion": "\"Apliquen el color con suavidad para representar la opacidad baja y dejar entrever el fondo.\"",
             "clave": "Aplicación adecuada de veladura y transparencia visual."},
        ],
        "decir": {"titulo": "Mi obra en capas", "consigna": "Muestra tu composición en capas a tu compañero y explícale cómo usaste la opacidad.", "iconos": ["iconos/1f5bc.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Organicé mi dibujo en tres capas independientes para dar sensación de profundidad.\"", "\"En el plano medio ubiqué las edificaciones tradicionales de la región.\"", "\"Disminuí la opacidad en la capa superior para simular la transparencia de la neblina.\""],
                  "turnos": "Un estudiante muestra su composición desarmando los papeles traslúcidos mientras su compañero explica la profundidad visual, y luego cambian.",
                  "docente": "Promueva el uso de términos técnicos: arte por capas, opacidad, transparencia, plano de fondo y primer plano."},
        "prueba": {"intro": "Goma nos invita a explorar la profundidad mediante capas visuales en esta prueba que evalúa el uso de planos y transparencias, mientras el docente lee cada ítem dos veces.",
                   "items": [
                       ("Encierra el marco de cuadro que representa la composición de arte por capas", [("iconos/1f5bc.svg", "cuadro capas"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la paleta artística empleada para dar matices y veladuras de opacidad", [("iconos/1f3a8.svg", "paleta cromática"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la lupa que simboliza el análisis de la transparencia en la capa traslúcida", [("iconos/1f50e.svg", "lupa opacidad"), ("iconos/1f3b6.svg", "notas"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la figura rectangular que representa el soporte de plano medio en la obra", [("iconos/rectangulo.svg", "plano medio"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra el lápiz usado para definir los contornos nítidos del primer plano", [("iconos/270f.svg", "lápiz contorno"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra la casona histórica dibujada en la capa intermedia del paisaje regional", [("iconos/1f3db.svg", "casona intermedia"), ("iconos/1f550.svg", "reloj"), ("iconos/1f3ad.svg", "máscara")], 1),
                   ],
                   "hacer": "Pida al estudiante que coloque una hoja de papel traslúcido sobre un dibujo y señale qué elementos pertenecen al fondo.",
                   "observar": ["1 · Diferencia el fondo del primer plano", "2 · Explica cómo la transparencia deja ver la capa inferior", "3 · Mantiene el orden limpio de superposición"],
                   "sinProyector": "Dibuje tres rectángulos superpuestos en el tablero marcando 'Capa 1 (fondo)', 'Capa 2' y 'Capa 3'."},
        "caritas": [("¿Comprendí la composición por capas independientes?", "iconos/1f5bc.svg"), ("¿Apliqué conceptos de opacidad y transparencia en mi dibujo?", "iconos/1f50e.svg"), ("¿Ayudé a mi compañero a organizar sus planos visuales?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos ilustraciones organizadas en capas independientes de fondo, plano medio y primer plano, ajustando la opacidad.",
                 "palabras": [("capas", "iconos/1f5bc.svg"), ("opacidad", "iconos/1f50e.svg"), ("profundidad", "iconos/1f3a8.svg")],
                 "invitacion": "Busquen en casa dos plásticos transparentes, dibuja en cada uno un elemento y superpónganlos para ver el efecto de capas."}
    },
    # ------------------------------------------------------------------ 6. Acústica y tono
    {
        "id": "acustica", "unidad": "u6", "territorio": "Goma, periodo 3 · El paisaje y la música de Norte de Santander", "nombre": "Acústica y tono", "titulo": "Física del sonido, volumen del recipiente y afinación melódica",
        "objetivo": "que el niño experimente con los principios de la acústica afinando botellas o recipientes con diferentes cantidades de agua para construir una escala melódica funcional e interpretar tonos agudos y graves.",
        "palabras": [
            ("acústica musical", "iconos/1f508.svg", "Estudio físico de cómo se produce, vibra y transmite el sonido en un medio"),
            ("altura del tono", "iconos/1f3b5.svg", "Cualidad que clasifica a un sonido como agudo (frecuencia alta) o grave (frecuencia baja)"),
            ("escala diatónica", "iconos/1f3bc.svg", "Secuencia ordenada de notas musicales que forman la base de una melodía"),
            ("volumen del agua", "iconos/1f4a7.svg", "Cantidad de líquido contenida en un recipiente que modifica la columna de aire y la nota"),
            ("vibración sonora", "iconos/1f3b6.svg", "Movimiento rápido y repetitivo de un cuerpo o aire que genera ondas sonoras"),
        ],
        "frases": [
            "\"A mayor cantidad de agua en la botella, menor es la columna de aire y el tono resulta más agudo al soplar.\"",
            "\"Al golpear suavemente una botella plástica rígida o un vaso de plástico grueso con una baqueta de madera, el recipiente con más agua suena más grave, como se comprueba también cuando el docente hace la demostración con vidrio.\"",
            "\"Ajustamos el nivel de líquido en cada vaso midiendo con una regla hasta obtener la escala notas Do, Re, Mi.\"",
            "\"La acústica nos demuestra que la altura del tono depende de las dimensiones del cuerpo que vibra.\"",
        ],
        "errores": [
            ("Cree que más agua siempre produce un sonido más agudo sin distinguir entre soplar y percutir", "Confusión entre la vibración de la columna de aire y la vibración del recipiente con agua", "Demuestre la diferencia con un vaso de vidrio manipulado solo por el docente y luego repitan con vasos de plástico grueso: al soplar vibra el aire, mientras que al percutir vibra la masa del recipiente y el agua."),
            ("Golpea las botellas plásticas rígidas o los vasos de plástico grueso con fuerza excesiva deformando el sonido", "Falta de control motriz en la percusión acústica", "Use botellas plásticas rígidas o vasos de plástico grueso con cucharitas de plástico o palillos de madera suave, reserve el vidrio solo para demostración del docente y enseñe el toque rebotado."),
            ("No percibe la diferencia entre dos tonos cercanos en la afinación", "Discriminación auditiva en desarrollo", "Guíe el oído cantando el tono grave con voz profunda y el agudo con voz de cabeza."),
        ],
        "entorno": [
            "La resonancia acústica especial de las naves y bóvedas en las iglesias coloniales de Pamplona.",
            "Los instrumentos artesanales construidos con bambú, calabazos y cañas en el Catatumbo.",
            "El sonido característico de los carillones y botellófonos en presentaciones musicales de Cúcuta.",
            "El cambio de tono producido por el agua en los tanques y fuentes del municipio de Los Patios.",
        ],
        "viene": "el tema \"Composición rítmica\" de quinto periodo 1 (métrica, compás de 4 tiempos y suma de duraciones).",
        "prepara": "conceptos de física de ondas, acústica e instrumentos melódicos en educación secundaria.",
        "misiones": {},
        "juegosAula": [
            "**El botellófono del aula:** en grupos, llenan 4 botellas plásticas a distintos niveles y las ordenan de la más grave a la más aguda.",
            "**Sopla y canta:** soplan por la boquilla de botellas con distinto nivel de agua para identificar cuál emite el tono más alto.",
            "**Eco melódico:** el docente percute dos vasos afinados y los niños responden cantando 'grave' o 'agudo'."
        ],
        "laminas": "Una lámina ilustrada sobre la acústica (vibraciones, tono agudo/grave, volumen de agua en recipientes) y la escala diatónica.",
        "clases": {
            1: {"titulo": "Clase 1: cantidad de agua y tono", "momentos": [
                (5, "**Saludo vibrante.** Producir un zumbido grave con la boca y cambiar a uno agudo al subir la mano", "hacer", "Voz y cuerpo", "Percepción de la diferencia de altura tonal", "Igual"),
                (10, "**Exploración de recipientes.** Llenar vasos o botellas con distintas alturas de agua y golpear suavemente con un palillo", "hacer", "Vasos, agua, regla, palillo", "Observación de la relación entre agua y tono", "Igual: laboratorio acústico", ["guia"]),
                (10, "**Láminas de acústica.** Analizar cómo la columna de aire y agua modifica la frecuencia de la onda sonora", "mirar", "Láminas de acústica y ondas sonoras", "Comprensión del principio físico del tono", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Midiendo el tono\"** en parejas", "hacer", "Ficha 1, colores", "Relacionar recipientes con niveles de agua y su tono (grave/agudo)", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"El vaso con más agua suena más grave al percutirlo porque hay más masa vibrando...\"", "decir", "Recipiente explorado", "Explicación verbal de la acústica y el tono", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la curiosidad científica y la escucha", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: la escala melódica y el reto", "momentos": [
                (5, "**Afinación de escala.** Graduar cuatro recipientes para formar las notas Do, Re, Mi, Fa", "hacer", "Vasos con agua, palillos", "Afinación auditiva y secuencia ascendente de tonos", "Igual"),
                (10, "**Interpretación melódica.** Tocar una frase musical corta (ej. 'Los pollitos') en el botellófono escolar", "hacer", "Juego de vasos afinados", "Coordinación motriz y precisión melódica", "Igual: engranaje musical"),
                (10, "**Ficha 2 \"La escala de cristal\"** en parejas", "hacer", "Ficha 2, lápiz", "Ordenar las notas de la escala según el nivel de agua dibujado", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre acústica, tono y afinación)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración de tonos", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que identifique cuál de dos vasos afinados emite el tono más agudo", "decir", "Vasos afinados, lista de cotejo", "Discriminación auditiva precisa de la altura", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Midiendo el tono", "consigna": "Une con una línea el recipiente con su tono correspondiente (grave o agudo) según el volumen de agua", "iconos": ["iconos/1f508.svg", "iconos/1f4a7.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f4a7.svg", "vaso lleno (tono grave al percutir)"), ("iconos/1f3b5.svg", "vaso casi vacío (tono agudo)")]}],
             "guion": "\"Recuerden: al percutir las botellas plásticas rígidas o los vasos de plástico grueso, a mayor volumen de líquido el sonido es más grave.\"",
             "clave": "Asociación exacta entre volumen de líquido y cualidad del tono."},
            {"titulo": "La escala de cristal", "consigna": "Ordena de 1 a 4 los recipientes para formar una escala ascendente del tono más grave al más agudo", "iconos": ["iconos/1f3bc.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 4, "items": [("iconos/1f4a7.svg", "vaso 100%"), ("iconos/1f4a7.svg", "vaso 75%"), ("iconos/1f4a7.svg", "vaso 50%"), ("iconos/1f4a7.svg", "vaso 25%")]}],
             "guion": "\"Observen la cantidad de agua y numeren para construir la escala ascendente.\"",
             "clave": "Secuencia correcta de numeración para la escala musical."},
        ],
        "decir": {"titulo": "Mi escala acústica", "consigna": "Interpreta una secuencia de tres notas con tus vasos afinados y explica el tono a tu compañero.", "iconos": ["iconos/1f508.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Construí una escala melódica afinando el volumen de agua en cada vaso.\"", "\"El sonido se produce por la vibración del líquido y del recipiente de plástico grueso al recibir el impacto.\"", "\"El tono es más agudo en el recipiente que tiene menos agua porque la vibración es más rápida.\""],
                  "turnos": "Un estudiante percute dos tonos en su botellófono mientras su compañero adivina cuál es más agudo y explica la razón física, y luego cambian.",
                  "docente": "Evalúe el vocabulario científico y musical: acústica, tono agudo/grave, escala diatónica, volumen y vibración sonora."},
        "prueba": {"intro": "Goma nos invita a descubrir la física del sonido y la acústica, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra el altavoz que representa el estudio de la acústica sonora y las vibraciones", [("iconos/1f508.svg", "altavoz acústica"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la nota musical que representa la altura del tono agudo en la melodía", [("iconos/1f3b5.svg", "nota musical"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la gota de agua que simboliza la medición del volumen de agua para la afinación", [("iconos/1f4a7.svg", "gota agua"), ("iconos/1f3a8.svg", "paleta"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la notación musical que representa la escala diatónica ordenada de sonidos", [("iconos/1f3bc.svg", "escala musical"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4cb.svg", "tabla")], 1),
                       ("Encierra el conjunto de notas usadas para interpretar la frase melódica creada", [("iconos/1f3b6.svg", "frase melódica"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra el instrumento de percusión usado para comparar ritmos y tonos en el aula", [("iconos/1f941.svg", "instrumento percusión"), ("iconos/1f550.svg", "reloj"), ("iconos/1f3db.svg", "edificio")], 1),
                   ],
                   "hacer": "Pida al estudiante que toque dos vasos con distinto nivel de agua y diga cuál emite el tono más agudo.",
                   "observar": ["1 · Mantiene la postura de percusión suave con el palillo", "2 · Discrimina correctamente la altura del tono", "3 · Justifica el resultado según el nivel de agua"],
                   "sinProyector": "Dibuje cuatro botellas en el tablero marcando los niveles de agua para ilustrar la escala."},
        "caritas": [("¿Comprendí la relación entre el volumen de agua y la altura del tono?", "iconos/1f4a7.svg"), ("¿Afine recipientes para construir una escala melódica funcional?", "iconos/1f3bc.svg"), ("¿Disfruté creando música experimental en equipo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Experimentamos con la acústica y el tono afinando vasos con agua para construir escalas melódicas.",
                 "palabras": [("acústica", "iconos/1f508.svg"), ("tono", "iconos/1f3b5.svg"), ("escala", "iconos/1f3bc.svg")],
                 "invitacion": "Llensen en casa dos vasos de vidrio con distinta cantidad de agua y den toques suaves con una cuchara para escuchar los tonos."}
    },
    # ------------------------------------------------------------------ 7. Plano y escenografía
    {
        "id": "escenografia", "unidad": "u7", "territorio": "Goma, periodo 4 · La muestra final en Los Patios", "nombre": "Plano y escenografía", "titulo": "Coordenadas cartesianas, escala espacial y plano de utilería escénica",
        "objetivo": "que el niño diseñe el plano de escenografía para una producción teatral utilizando coordenadas en el primer cuadrante del plano cartesiano (ejes X e Y), ubicando utilería y elementos a escala.",
        "palabras": [
            ("plano de escenografía", "iconos/1f5fa.svg", "Dibujo técnico desde arriba que organiza los elementos del escenario usando un mapa"),
            ("coordenadas cartesianas", "iconos/1f4cb.svg", "Pares ordenados (X, Y) que indican la posición exacta de un objeto en el plano"),
            ("primer cuadrante", "iconos/rectangulo.svg", "Zona del plano cartesiano donde las coordenadas X e Y son números positivos"),
            ("utilería a escala", "iconos/1f3db.svg", "Muebles y objetos dramáticos representados de forma proporcionada al escenario"),
            ("eje horizontal y vertical", "iconos/270f.svg", "Líneas rectas (X de ancho e Y de profundidad) que estructuran el mapa escénico"),
        ],
        "frases": [
            "\"La casona colonial se ubica en la coordenada (cuatro, dos): cuatro en el eje X y dos en el eje Y.\"",
            "\"Al mover la utilería de la posición (uno, tres) a la (cinco, tres), realizamos una traslación horizontal.\"",
            "\"Revisamos el plano de escenografía en la cuadrícula antes de acomodar los muebles reales en el escenario.\"",
            "\"El primer cuadrante del plano cartesiano nos permite organizar el espacio con orden matemático.\"",
        ],
        "errores": [
            ("Invierte el orden del par ordenado leyendo primero el eje vertical Y antes que el horizontal X", "Desconocimiento de la convención cartesiana", "Enseñe la regla: 'Primero caminamos por el piso (X) y luego subimos por la escalera (Y)'."),
            ("Ubica los elementos fuera de escala haciendo que una silla sea más grande que el telón de fondo", "Imprecisión en la representación a escala", "Recuerde el uso de cuadrículas de unidades cuadradas donde cada mueble ocupa un número determinado de casillas."),
            ("Confunde la vista frontal de la escenografía con el plano superior (vista de pájaro)", "Dificultad de cambio de perspectiva espacial", "Muestre una caja abierta desde arriba para entender que en el plano escénico vemos las cosas desde el techo."),
        ],
        "entorno": [
            "Los planos de distribución de salas en el Museo de Arte Moderno de Cúcuta.",
            "El diseño de escenarios para festivales de teatro en el Teatro Jáuregui de Pamplona.",
            "Los planos de arquitectura tradicional para las viviendas de bahareque en Los Patios.",
            "La distribución del mercado y puestos de comercio organizados en cuadrícula.",
        ],
        "viene": "el tema \"Montaje dancístico\" de quinto periodo 2 (formaciones, rotación de bloques y geometría posicional).",
        "prepara": "el tema \"Muestra interactiva\" de quinto periodo 4 (exposición digital, fichas de autor y portafolio final).",
        "misiones": {},
        "juegosAula": [
            "**El mapa humano:** en una cuadrícula trazada con tiza en el piso, el docente dicta coordenadas y un niño camina hasta esa posición.",
            "**Mudanza en el plano:** en parejas, se dictan posiciones para trasladar una ficha (ej. 'Mueve la mesa de (2,1) a (4,3)').",
            "**Directores de escenografía:** dibujan un plano cartesiano y ubican 3 objetos indicando sus pares ordenados exactos."
        ],
        "laminas": "Una lámina ilustrada con el plano cartesiano en el primer cuadrante (ejes X e Y), coordenadas de utilería y vistas de escenario.",
        "clases": {
            1: {"titulo": "Clase 1: el plano cartesiano en el escenario", "momentos": [
                (5, "**Saludo cartesiano.** Dar pasos a la derecha (eje X) y luego hacia adelante (eje Y) según la indicación", "hacer", "Cuerpo y piso", "Ubicación espacial por ejes numéricos", "Igual"),
                (10, "**Trazado del plano escénico.** Dibujar el primer cuadrante (ejes X e Y del 0 al 6) y ubicar recortes de utilería", "hacer", "Hojas cuadriculadas, regla, recortes", "Registro exacto de objetos mediante pares ordenados", "Igual: taller de diseño escénico", ["guia"]),
                (10, "**Láminas de escenografía.** Analizar cómo se lee un plano de utilería teatral en coordenadas cartesianas", "mirar", "Láminas de planos y coordenadas", "Interpretación visual de coordenadas (X, Y)", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Coordenadas de utilería\"** en parejas", "hacer", "Ficha 1, colores", "Escribir los pares ordenados de cada objeto en el escenario", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Ubiqué el telón en la coordenada (tres, cinco) contando tres en X y cinco en Y...\"", "decir", "Plano cartesiano dibujado", "Explicación verbal de la ubicación cartesiana", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la precisión geométrica y la organización", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: traslación a escala y el reto", "momentos": [
                (5, "**Traslación rápida.** Cambiar un objeto de posición en la cuadrícula del tablero y calcular la nueva coordenada", "hacer", "Tablero reticulado", "Cálculo de traslación espacial cartesiana", "Igual"),
                (10, "**Diseño de la escenografía completa.** Diseñar el plano final para una obra de comedia costumbrista a escala", "hacer", "Lápiz, cuadrícula, colores", "Composición de utilería proporcional en el espacio teatral", "Igual: proyecto escénico"),
                (10, "**Ficha 2 \"Moviendo la escena\"** en parejas", "hacer", "Ficha 2, lápiz", "Trazar el movimiento de utilería desde un par ordenado inicial a uno final", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre plano cartesiano y escenografía)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y coordenadas en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que marque el punto (5, 2) en la plantilla del primer cuadrante", "decir", "Plano cartesiano, lista de cotejo", "Identificación precisa del par ordenado X e Y", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Coordenadas de utilería", "consigna": "Observa el plano cartesiano del escenario y escribe el par ordenado (X, Y) de cada objeto", "iconos": ["iconos/1f5fa.svg", "iconos/1f4cb.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3db.svg", "casona en (2, 4)"), ("iconos/rectangulo.svg", "mesa de utilería en (5, 1)")]}],
             "guion": "\"Recuerden: la primera cifra es del eje horizontal X y la segunda del eje vertical Y.\"",
             "clave": "Escritura correcta de los pares ordenados: casona (2,4) y mesa (5,1)."},
            {"titulo": "Moviendo la escena", "consigna": "Dibuja la silla en su nueva ubicación tras trasladarse desde el punto (1, 2) hasta el punto (4, 2)", "iconos": ["iconos/rectangulo.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f5fa.svg", "plano cartesiano con punto inicial"), ("iconos/270f.svg", "flecha de traslación")]}],
             "guion": "\"Muevan la figura tres casillas a la derecha por la misma línea del eje X.\"",
             "clave": "Dibujo preciso de la utilería en el nuevo par ordenado del plano."},
        ],
        "decir": {"titulo": "Mi plano de escenografía", "consigna": "Explica tu plano de escenografía a tu compañero dictándole tres coordenadas de utilería.", "iconos": ["iconos/1f5fa.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Diseñé el plano de escenografía ubicando la utilería en el primer cuadrante del plano cartesiano.\"", "\"El telón de fondo se encuentra en el par ordenado tres en X y cuatro en Y.\"", "\"Realizamos una traslación horizontal para cambiar la posición de la mesa durante el segundo acto.\""],
                  "turnos": "Un estudiante dicta las coordenadas de su plano mientras su compañero las ubica en una cuadrícula en blanco, y luego verifican e intercambian.",
                  "docente": "Evalúe los términos de geometría y teatro: plano de escenografía, plano cartesiano, primer cuadrante, coordenadas e Y/X."},
        "prueba": {"intro": "Goma nos invita a estructurar la escenografía con precisión matemática, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra el mapa que representa el diseño del plano de escenografía visto desde arriba", [("iconos/1f5fa.svg", "plano escenografía"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la tabla que simboliza el registro de coordenadas cartesianas mediante pares ordenados", [("iconos/1f4cb.svg", "coordenadas tabla"), ("iconos/1f3a8.svg", "paleta"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la casona histórica dibujada a escala como utilería principal del escenario", [("iconos/1f3db.svg", "utilería casona"), ("iconos/1f3b6.svg", "nota"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la figura rectangular que representa el primer cuadrante del plano de diseño", [("iconos/rectangulo.svg", "primer cuadrante"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra el lápiz usado para trazar las líneas de los ejes horizontal X y vertical Y", [("iconos/270f.svg", "lápiz ejes"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra la máscara dramática usada para caracterizar a los actores en el escenario", [("iconos/1f3ad.svg", "máscara teatro"), ("iconos/1f550.svg", "reloj"), ("iconos/1f3b5.svg", "nota")], 1),
                   ],
                   "hacer": "Pida al estudiante que dibuje un eje X y un eje Y y marque el punto de coordenada (3, 2).",
                   "observar": ["1 · Traza los ejes X e Y de forma perpendicular", "2 · Cuenta 3 unidades en la horizontal y 2 en la vertical", "3 · Marca el punto de intersección con exactitud"],
                   "sinProyector": "Dibuje una cuadrícula de plano cartesiano en el tablero enumerando las filas y columnas del 0 al 5."},
        "caritas": [("¿Diseñé planos de escenografía utilizando coordenadas cartesianas?", "iconos/1f5fa.svg"), ("¿Leí e identifiqué pares ordenados (X, Y) con precisión?", "iconos/1f4cb.svg"), ("¿Organicé el espacio teatral colaborando activamente con mi equipo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Diseñamos planos de escenografía teatral utilizando coordenadas cartesianas (X, Y) en el primer cuadrante.",
                 "palabras": [("escenografía", "iconos/1f5fa.svg"), ("coordenadas", "iconos/1f4cb.svg"), ("cuadrante", "iconos/rectangulo.svg")],
                 "invitacion": "Dibujen en una hoja cuadriculada la sala de la casa vista desde arriba y usen números para ubicar la mesa y las sillas."}
    },
    # ------------------------------------------------------------------ 8. Muestra interactiva
    {
        "id": "muestra", "unidad": "u8", "territorio": "Goma, periodo 4 · La muestra final en Los Patios", "nombre": "Muestra interactiva", "titulo": "Portafolio digital, curaduría de arte y fichas técnicas de autor",
        "objetivo": "que el niño organice y presente su portafolio definitivo de producciones artísticas del año en una muestra interactiva escolar, redactando fichas técnicas de autor y sustentando su proceso creativo sin juicios punitivos.",
        "palabras": [
            ("muestra interactiva", "iconos/1f3a8.svg", "Exposición escolar pública para compartir el portafolio artístico y dialogar sobre el proceso"),
            ("portafolio de arte", "iconos/1f4d6.svg", "Colección organizada de los mejores trabajos realizados en los distintos lenguajes durante el año"),
            ("curaduría de obras", "iconos/1f50e.svg", "Selección y clasificación reflexiva de los trabajos para su exhibición"),
            ("ficha técnica de autor", "iconos/1f4cb.svg", "Etiqueta informativa con el título de la obra, técnica, fecha y nombre del artista"),
            ("estadística de lenguajes", "iconos/1f4ca.svg", "Conteo y organización por categorías de las obras creadas (plástica, música, teatro, danza)"),
        ],
        "frases": [
            "\"Seleccionamos nuestras tres mejores producciones del año para integrar la galería de la muestra interactiva.\"",
            "\"Redactamos la ficha técnica indicando el título de la obra, la técnica utilizada y el mensaje expresado.\"",
            "\"Clasificamos las obras en la tabla de estadística: cuatro dibujos de plástica, dos piezas rítmicas y una escenografía.\"",
            "\"La muestra interactiva es un espacio de encuentro para valorar el esfuerzo creativo sin notas punitivas.\"",
        ],
        "errores": [
            ("Descarta trabajos valiosos por no considerarlos 'perfectos' bajo una mirada punitiva", "Inseguridad frente a la autoevaluación", "Recuerde que cada obra muestra un paso en el proceso de aprendizaje y expresión personal."),
            ("Omite datos fundamentales en la ficha técnica como la técnica o la fecha de creación", "Impaciencia en el registro de autor", "Muestre un modelo impreso de ficha técnica y pida completar los 4 datos básicos."),
            ("Presenta las obras en desorden sin clasificarlas por lenguaje o periodo", "Desorganización en la estructura del portafolio", "Use separadores o carpetas rotuladas con los 4 lenguajes artísticos para clasificar los trabajos."),
        ],
        "entorno": [
            "Las galerías del portafolio artístico en el Centro Cultural Quinta Teresa de Cúcuta.",
            "Las exposiciones de clausura escolar y muestras de arte en el municipio de Los Patios.",
            "Las muestras de artesanías y telares de los maestros creadores en Pamplona.",
            "Los encuentros culturales y festivales de talento infantil en la región de Norte de Santander.",
        ],
        "viene": "el tema \"Libretos y comedia\" (u4) y \"Plano y escenografía\" (u7) de quinto grado.",
        "prepara": "la participación en exposiciones artísticas, muestras culturales y proyectos integrados en educación secundaria.",
        "misiones": {},
        "juegosAula": [
            "**La galería del aula:** pegan sus obras en las paredes y simulan ser guías de museo que explican las fichas técnicas.",
            "**El contador de lenguajes:** en una tabla en el tablero, cuentan cuántas obras crearon en plástica, música, danza y teatro.",
            "**Entrevista al artista:** en parejas, uno hace de periodista cultural y el otro explica el proceso de su trabajo favorito."
        ],
        "laminas": "Una lámina ilustrada con el montaje de una muestra interactiva, modelos de fichas técnicas de autor y gráficos de portafolio.",
        "clases": {
            1: {"titulo": "Clase 1: curaduría y fichas técnicas", "momentos": [
                (5, "**Saludo de exposición.** Realizar una reverencia o saludo formal de artista al iniciar la jornada", "hacer", "Cuerpo y postura", "Valoración de la dignidad del trabajo artístico", "Igual"),
                (10, "**Selección y ficha técnica.** Elegir las producciones más representativas del portafolio y escribir sus fichas de autor", "hacer", "Trabajos del año, tarjetas, lápiz", "Curaduría reflexiva y redacción de datos de autor", "Igual: taller curatorial", ["guia"]),
                (10, "**Láminas de exposición.** Observar la organización de galerías artísticas y montaje de portafolios", "mirar", "Láminas de muestras e itinerarios", "Reconocimiento del formato formal de exposición", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"La ficha técnica del artista\"** en parejas", "hacer", "Ficha 1, colores", "Completar etiquetas de ficha técnica para tres obras seleccionadas", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Elegí este dibujo de capas porque representa la neblina de Santurbán y me exigió mucha dedicación...\"", "decir", "Obra seleccionada", "Sustentación de la elección curatorial y el proceso", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Orgullo por el trayecto artístico recorrido durante el año", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: la muestra interactiva y el cierre", "momentos": [
                (5, "**Organización del espacio.** Acomodar los portafolios y fichas técnicas en las mesas del aula para la muestra", "hacer", "Portafolios, mesas, tarjetas", "Trabajo en equipo y montaje de galería", "Igual"),
                (10, "**Muestra interactiva escolar.** Recorrer la exposición del grupo, leer las fichas técnicas y dejar comentarios afectivos", "hacer", "Exposición del aula, notas de aprecio", "Apreciación estética respetuosa y comunicación activa", "Igual: muestra viva"),
                (10, "**Ficha 2 \"Estadística del portafolio\"** en parejas", "hacer", "Ficha 2, crayolas", "Graficar el número de obras creadas en cada lenguaje artístico", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre muestra interactiva, portafolio y curaduría)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y recorrido por obras", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que presente su obra principal leyendo la ficha técnica de autor", "decir", "Obra y ficha, lista de cotejo", "Seguridad expresiva y completitud de la ficha", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia de cierre de año", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "La ficha técnica del artista", "consigna": "Dibuja tu obra favorita del año y completa la ficha técnica con el título, técnica, fecha y tu nombre", "iconos": ["iconos/1f4cb.svg", "iconos/1f3a8.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3a8.svg", "marco para la obra"), ("iconos/1f4cb.svg", "plantilla de ficha técnica")]}],
             "guion": "\"Completen todos los datos con letra clara para que los visitantes a la muestra conozcan su trabajo.\"",
             "clave": "Redacción completa y ordenada de la ficha técnica de autor."},
            {"titulo": "Estadística del portafolio", "consigna": "Cuenta las obras de tu portafolio y colorea las casillas del gráfico de barras según el lenguaje", "iconos": ["iconos/1f4ca.svg", "iconos/1f4d6.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f4d6.svg", "obras plásticas, música, teatro y danza"), ("iconos/1f4ca.svg", "gráfico de barras por categorías")]}],
             "guion": "\"Cuenten cuántos trabajos realizaron en cada materia artística y registren los totales.\"",
             "clave": "Registro estadístico exacto de las obras creadas durante el año escolar."},
        ],
        "decir": {"titulo": "Mi presentación en la muestra", "consigna": "Presenta tu portafolio a la comunidad o a tu compañero explicando la obra de la que te sientes más orgulloso.", "iconos": ["iconos/1f3a8.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Bienvenidos a la muestra interactiva de nuestro portafolio de Educación Artística.\"", "\"En mi ficha técnica registré la obra que realicé mediante la técnica de dibujo a escala y capas.\"", "\"En el gráfico de barras clasifiqué mis producciones en las cuatro áreas de lenguaje artístico.\""],
                  "turnos": "Un niño guía el recorrido por su portafolio leyendo su ficha técnica mientras su compañero le hace una pregunta sobre la técnica, y luego intercambian.",
                  "docente": "Evalúe los conceptos de integración final: muestra interactiva, portafolio de arte, curaduría, ficha técnica y estadística."},
        "prueba": {"intro": "Goma celebra nuestro camino en el arte con esta evaluación de cierre que valora la curaduría y el portafolio personal, mientras el docente lee cada ítem dos veces.",
                   "items": [
                       ("Encierra la paleta de artista que simboliza la realización de la muestra interactiva de cierre", [("iconos/1f3a8.svg", "paleta muestra"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra el libro que representa el portafolio de arte con las obras de todo el año", [("iconos/1f4d6.svg", "portafolio libro"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la lupa usada para realizar el proceso de curaduría y selección de obras", [("iconos/1f50e.svg", "lupa curaduría"), ("iconos/1f3b6.svg", "nota"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la ficha técnica usada para identificar al autor, el título y la técnica empleada", [("iconos/1f4cb.svg", "ficha técnica"), ("iconos/1f941.svg", "tambor"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra el gráfico de barras que representa la estadística de lenguajes explorados", [("iconos/1f4ca.svg", "gráfico barras"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra la casona histórica que representa el espacio de exposición de nuestro patrimonio regional", [("iconos/1f3db.svg", "exposición casona"), ("iconos/1f550.svg", "reloj"), ("iconos/1f3ad.svg", "máscara")], 1),
                   ],
                   "hacer": "Pida al estudiante que organice 3 de sus trabajos sobre la mesa colocándoles una ficha con su nombre y el título.",
                   "observar": ["1 · Selecciona sus trabajos con criterio reflexivo", "2 · Presenta la ficha técnica legible con los datos básicos", "3 · Expresa orgullo y seguridad al explicar su producción"],
                   "sinProyector": "Dibuje una plantilla de ficha técnica en el tablero resaltando los campos 'Título', 'Autor', 'Técnica' y 'Año'."},
        "caritas": [("¿Organicé y curé mi portafolio de obras para la muestra final?", "iconos/1f4d6.svg"), ("¿Redacté fichas técnicas de autor para identificar mis producciones?", "iconos/1f4cb.svg"), ("¿Valoré el esfuerzo y la creatividad propia y de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Organizamos nuestro portafolio de arte, redactamos fichas técnicas de autor y presentamos la muestra interactiva.",
                 "palabras": [("muestra", "iconos/1f3a8.svg"), ("portafolio", "iconos/1f4d6.svg"), ("curaduría", "iconos/1f50e.svg")],
                 "invitacion": "Preparen en casa una repisa o mesa para exhibir la obra favorita del estudiante junto a su ficha técnica firmada."}
    },
]

# Temas: u5: capas, u6: acustica, u7: escenografia, u8: muestra
# Codepoints: 1f5bc, 1f50e, 1f3a8, 270f, 1f508, 1f3b5, 1f3bc, 1f4a7, 1f3b6, 1f5fa, 1f4cb, 1f3db, 1f4d6, 1f4ca, 1f91d, 1f58d, 1f33b, 1f483, 1f550, 1f3ad, 1f941, circulo, cuadrado, triangulo, rectangulo