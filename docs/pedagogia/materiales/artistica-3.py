# Materiales del docente de Educación Artística · Grado 3.º · Periodos 1 y 2 (El cuaderno de Goma).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3 o 4], número de la respuesta).
# Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 1"
HORA_TIPO = ("Clase de 45 minutos para tercer grado: 5 saludo y activación sensorial · 10 vivencia práctica o exploración del lenguaje (hacer) · "
             "10 observación analítica o láminas (mirar) · 10 creación en parejas o ficha en papel · 5 decir (sustentación verbal) · "
             "5 cierre con caritas de autoevaluación. El arte en tercero integra la simetría radial, el fraccionamiento del tiempo musical, la planimetría dancística y el teatro de láminas. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 1. Mandalas simétricos
    {
        "id": "mandalas", "unidad": "u1", "nombre": "Mandalas simétricos", "titulo": "Simetría radial, ejes y división circular en mi arte",
        "objetivo": "que el niño elabore composiciones circulares (mandalas) en el Lienzo Digital o en papel mediante ejes de simetría radial, dividiendo el círculo en sectores equivalentes e integrando figuras geométricas repetidas.",
        "palabras": [
            ("mandala", "iconos/1f33b.svg", "Composición circular organizada alrededor de un centro común"),
            ("simetría radial", "iconos/circulo.svg", "Equilibrio visual que se repite en todas las direcciones desde el centro"),
            ("eje de simetría", "iconos/rectangulo.svg", "Línea imaginaria que divide una forma en partes exactamente iguales"),
            ("división circular", "iconos/1f4ff.svg", "Repartir el círculo en fracciones equivalentes (medios y cuartos)"),
            ("patrón radial", "iconos/1f3a8.svg", "Secuencia de formas y colores que se repite alrededor del centro"),
        ],
        "frases": [
            "\"Observa la flor del girasol o los rosetones de la catedral de Pamplona: sus formas nacen del centro y se repiten con simetría.\"",
            "\"Si dibujas un triángulo en la parte superior del eje, la simetría radial lo refleja en las cuatro partes del círculo.\"",
            "\"Dividir el mandala en cuatro partes iguales es fraccionar el círculo en cuartos perfectos.\"",
            "\"Combina formas geométricas y colores contrastantes para resaltar la armonía del centro hacia afuera.\"",
        ],
        "errores": [
            ("Dibuja figuras asimétricas sin respetar el centro del círculo", "Dificultad para mantener el punto focal radial", "Trace guías en forma de cruz (+), indicando que todo elemento debe repetirse en cada cuadrante."),
            ("Confunde la simetría bilateral (espejo) con la simetría radial (circular)", "Asimilación parcial del concepto de simetría", "Muestre la diferencia doblando un papel en dos (bilateral) y en cuatro partes iguales (radial)."),
            ("Sobrecarga un solo lado del mandala dejando los otros vacíos", "Falta de distribución espacial uniforme en la retícula", "Haga contar los elementos en cada sector: 'si hay dos círculos arriba, debe haber dos en cada lado'."),
        ],
        "entorno": [
            "Los rosetones y vitrales circulares de la Catedral de Pamplona y capillas de Norte de Santander.",
            "Las flores y plantas nativas del páramo de Santurbán con pétalos organizados en simetría radial.",
            "Los tejidos y sombreros de paja con entramados circulares elaborados por artesanos regionales.",
            "Los rines de las ruedas de bicicletas y buses que transitan por las avenidas de Cúcuta y Los Patios.",
        ],
        "viene": "el tema \"Mosaicos de colores\" de segundo (teselaciones, encaje de figuras y patrones de color).",
        "prepara": "el tema \"Dibujo en perspectiva\" o \"Baldosas y jardines\" de cuarto (líneas de fuga y cálculo de áreas en cuadrícula).",
        "misiones": {},
        "juegosAula": [
            "**El girasol humano:** cuatro niños forman una cruz tomados de las manos y realizan movimientos simétricos hacia el centro y hacia afuera.",
            "**Mandalas de semillas:** en parejas, organizan semillas, tapas o botones alrededor de una tapa central sobre una plantilla circular doblada en cuatro.",
            "**Espejo circular:** un estudiante hace un gesto hacia el centro del grupo y los otros tres compañeros lo repiten al mismo tiempo en sus sectores."
        ],
        "laminas": "Una lámina ilustrada con rosetones arquitectónicos de Pamplona, mandalas circulares divididos en 4 y 8 partes, y esquemas de ejes de simetría radial.",
        "clases": {
            1: {"titulo": "Clase 1: descubriendo la simetría radial", "momentos": [
                (5, "**Saludo circular.** Formar un círculo tomados de las manos y dar dos pasos al centro y dos atrás en simetría", "hacer", "Cuerpo y espacio", "Comprensión de la forma circular centrada", "Igual"),
                (10, "**Plegado y ejes.** Doblar un círculo de papel en cuatro partes iguales para descubrir los ejes de simetría", "hacer", "Círculos de papel, lápiz", "Reconocimiento de sectores equivalentes", "Igual: taller plástico", ["guia"]),
                (10, "**Láminas de mandalas.** Observación guiada de rosetones de Pamplona y flores radiales de Santurbán", "mirar", "Láminas de mandalas", "Identificación visual de formas repetidas alrededor del centro", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Trazo mi mandala\"** en parejas", "hacer", "Ficha 1, colores", "Precisión al completar trazos simétricos en los 4 sectores", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En mi mandala repetí la forma... en cada uno de los cuatro ejes\"", "decir", "Ficha completada", "Expresión verbal de la simetría y el eje", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la precisión y concentración visual", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: color, armonía radial y el reto", "momentos": [
                (5, "**Juego de ejes.** Indicar con los brazos extendidos un eje vertical, horizontal y en diagonal", "hacer", "Brazos", "Asociación rápida de los ejes de simetría", "Igual"),
                (10, "**Creación de mandala en color.** Pintar los cuadrantes del mandala usando patrones de color alternados desde el centro", "hacer", "Crayolas, plantillas circulares", "Aplicación armónica de secuencias de color", "Igual: taller cromático"),
                (10, "**Ficha 2 \"Armonía del centro\"** en parejas", "hacer", "Ficha 2, crayolas", "Recubrimiento simétrico del plano circular", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre mandalas y simetría)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y gráficos en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que ubique 4 figuras iguales en simetría radial sobre una plantilla circular", "decir", "Piezas de papel, lista de cotejo", "Distribución equitativa y respetuosa de los ejes", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Trazo mi mandala", "consigna": "Completa el dibujo en los cuatro sectores del círculo repitiendo la figura del primer cuadrante", "iconos": ["iconos/circulo.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/circulo.svg", "cuadrante guía"), ("iconos/1f33b.svg", "mandala completo")]}],
             "guion": "\"Miren el cuadrante arriba a la derecha y dibujen exactamente la misma figura en los otros tres sectores para que el mandala quede simétrico.\"",
             "clave": "Réplica simétrica correcta del patrón en los 4 cuadrantes circulares."},
            {"titulo": "Armonía del centro", "consigna": "Colorea las figuras del centro hacia afuera usando el mismo color para todas las piezas a la misma distancia", "iconos": ["iconos/1f3a8.svg", "iconos/1f33b.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3a8.svg", "paleta cromática"), ("iconos/1f33b.svg", "anillos del mandala")]}],
             "guion": "\"Pinten el anillo central de amarillo y los cuatro pétalos siguientes de rojo, manteniendo el mismo color en cada anillo alrededor del centro.\"",
             "clave": "Aplicación consistente del color por anillos o sectores concéntricos."},
        ],
        "decir": {"titulo": "La simetría de mi mandala", "consigna": "Muestra tu mandala a tu compañero y explícale cómo repartiste las formas alrededor del centro.", "iconos": ["iconos/1f33b.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi mandala tiene simetría radial porque todo se repite desde el centro.\"", "\"Dividí el círculo en cuatro partes iguales con dos ejes de simetría.\"", "\"Usé colores cálidos en el centro para dar equilibrio visual.\""],
                  "turnos": "Un niño describe la división y simetría de su trabajo mientras su compañero comprueba que los 4 cuadrantes tengan los mismos elementos, y luego cambian.",
                  "docente": "Promueva el vocabulario técnico: mandala, simetría radial, eje de simetría y cuadrante."},
        "prueba": {"intro": "Goma nos invita a explorar la simetría radial en esta prueba que evalúa los conceptos plásticos y sirve como diagnóstico del grado anterior, mientras el docente lee cada consigna dos veces.",
                   "items": [
                       ("Encierra la imagen que muestra una composición circular con simetría radial", [("iconos/1f33b.svg", "mandala radial"), ("iconos/1f58d.svg", "puntos dispersos"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra el eje de simetría que divide la figura en dos partes iguales", [("iconos/rectangulo.svg", "eje simetría"), ("iconos/circulo.svg", "círculo"), ("iconos/1f3a8.svg", "paleta")], 1),
                       ("Encierra la flor cuyo patrón de pétalos nace del centro como un mandala", [("iconos/1f33b.svg", "girasol radial"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la fracción que representa dividir el círculo en cuatro partes iguales", [("iconos/1f4ff.svg", "cuatro partes"), ("iconos/1f941.svg", "tambor"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el diseño donde las formas se repiten en todas las direcciones alrededor del centro", [("iconos/1f33b.svg", "equilibrio radial"), ("iconos/1f58d.svg", "trazo libre"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra los elementos de dibujo usados para trazar cuadrantes simétricos", [("iconos/270f.svg", "lápiz y regla"), ("iconos/1f3b6.svg", "notas"), ("iconos/1f574.svg", "baile")], 1),
                   ],
                   "hacer": "Pida al estudiante que doble una hoja circular en cuatro partes, dibuje un triángulo en un borde y explique cómo se reflejaría en los otros tres sectores.",
                   "observar": ["1 · Identifica correctamente los ejes de simetría creados por los pliegues", "2 · Comprende la repetición del patrón en los 4 cuadrantes", "3 · Utiliza el concepto de centro y simetría radial"],
                   "sinProyector": "Utilice círculos de papel recortados previamente para doblar y marcar en el tablero."},
        "caritas": [("¿Reconozco la simetría radial desde el centro del círculo?", "iconos/1f33b.svg"), ("¿Dividí mi mandala en partes iguales usando ejes de simetría?", "iconos/rectangulo.svg"), ("¿Compartí ideas y materiales con mi equipo de trabajo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos mandalas simétricos dividiendo el círculo en sectores iguales y aplicando patrones de forma y color desde el centro.",
                 "palabras": [("mandala", "iconos/1f33b.svg"), ("simetría", "iconos/circulo.svg"), ("eje", "iconos/rectangulo.svg")],
                 "invitacion": "Busquen en casa objetos circulares (relojes, platos, rosetones) y pídanle al niño que señale su centro y los ejes de simetría."},
    },
    # ------------------------------------------------------------------ 2. Fracciones sonoras
    {
        "id": "fracciones", "unidad": "u2", "nombre": "Fracciones sonoras", "titulo": "La unidad de tiempo, redonda, blanca, negra y corcheas",
        "objetivo": "que el niño asocie las figuras musicales (redonda, blanca, negra, corchea) con el fraccionamiento matemático de la unidad de tiempo en la Banda de Goma, interpretando equivalencias rítmicas.",
        "palabras": [
            ("redonda", "iconos/1f550.svg", "Unidad entera de tiempo que dura 4 pulsos completos"),
            ("blanca", "iconos/1f3b6.svg", "Mitad de la redonda (1/2), que dura 2 pulsos"),
            ("negra", "iconos/1f3b5.svg", "Cuarta parte de la redonda (1/4), que dura 1 pulso"),
            ("corcheas", "iconos/1f3b6.svg", "Un octavo del tiempo entero (1/8), entran dos en un pulso"),
            ("fracción sonora", "iconos/1f941.svg", "División matemática de la duración del pulso musical"),
        ],
        "frases": [
            "\"Una figura blanca dura lo mismo que dos negras juntas: la mitad de una redonda.\"",
            "\"Cuatro negras completan la unidad entera de cuatro tiempos en un compás.\"",
            "\"Las corcheas son rápidas como pasos cortitos: dos corcheas caben en el espacio de una negra.\"",
            "\"Relacionamos las fracciones matemáticas con la duración de la música en la Banda de Goma.\"",
        ],
        "errores": [
            ("Confunde la duración de la blanca con la de la negra al percutir", "Dificultad para sostener el sonido en el espacio temporal", "Haga sonar una flauta o vocalización larga 'aaah' de 2 tiempos para sentir la blanca."),
            ("Ejecuta las corcheas desordenadas sin dividir el pulso por la mitad", "Falta de precisión en la subdivisión métrica", "Aplique la palabra 'pan' para negra y 'ca-fé' para dos corcheas marcando el pulso constante."),
            ("No comprende que la redonda es la unidad entera (4 tiempos)", "Desconexión entre el concepto de entero y fracción", "Muestre una manzana entera (redonda) dividida en 2 mitades (blancas) y 4 cuartos (negras)."),
        ],
        "entorno": [
            "Las campanas de las iglesias coloniales en Pamplona marcando horas enteras (redondas) y medias horas (blancas).",
            "Los ritmos de tambora y maracas en las festividades folclóricas de Cúcuta y Salazar.",
            "El goteo constante del agua en las fuentes de los parques tradicionales de Norte de Santander.",
            "El trote de los caballos en las zonas rurales del Catatumbo (patrón de corcheas rítmicas).",
        ],
        "viene": "el tema \"Compases y sumas\" de segundo (compás de 2/4 y 3/4 como grupos de tiempo).",
        "prepara": "el tema \"Patrones rítmicos\" o \"Polirritmia y lectura\" de cuarto (secuencias numéricas y superposición de capas sonoras).",
        "misiones": {},
        "juegosAula": [
            "**La manzana musical:** se representa una manzana de cartón: entera = redonda (4 soplos), 2 mitades = blancas, 4 cascos = negras.",
            "**Paso y trote:** marchan a paso de negra (1 pulso) y al escuchar 'corcheas' trotan a doble velocidad (2 golpes por pulso).",
            "**Equivalencias en equipo:** un grupo aplaude 1 blanca (2 tiempos) mientras otro grupo aplaude 2 negras (1+1 tiempos) al tiempo."
        ],
        "laminas": "Una lámina ilustrada con el árbol de las figuras musicales (redonda = 2 blancas = 4 negras = 8 corcheas), esquemas de fraccionamiento y relojes rítmicos.",
        "clases": {
            1: {"titulo": "Clase 1: dividiendo la unidad de tiempo", "momentos": [
                (5, "**Saludo rítmico.** Percutir en la mesa 4 pulsos constantes contando 'uno, dos, tres, cuatro'", "hacer", "Voz y mesas", "Regularidad en la marcación del pulso", "Igual"),
                (10, "**Fraccionando la duración.** Experimentar la duración sosteniendo la voz: 4 tiempos (redonda), 2 (blanca), 1 (negra)", "hacer", "Voz e instrumentos de percusión", "Discriminación audibles de duraciones musicales", "Igual: taller de sonido", ["guia"]),
                (10, "**Láminas del árbol musical.** Análisis de la equivalencia matemática entre las figuras sonoras", "mirar", "Láminas de figuras musicales", "Reconocimiento gráfico de redonda, blanca, negra y corchea", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Fracciones en la partitura\"** en parejas", "hacer", "Ficha 1, colores", "Asociación visual de duraciones y valores numéricos", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Una blanca equivale a... negras porque dura la mitad de la unidad\"", "decir", "Ficha de partitura", "Explicación de las equivalencias de fraccionamiento", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la escucha y precisión temporal", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: ensamble de equivalencias y el reto", "momentos": [
                (5, "**Calentamiento de palabras.** Cantar 'PAN' (negra), 'CASA' (corcheas) y 'GO-O-MA' (blanca) seguidas", "hacer", "Voz y palmas", "Asociación rítmica verbal rápida", "Igual"),
                (10, "**Ensamble por capas.** Un grupo percute blancas mientras el otro ejecuta negras y corcheas completando compases de 4 tiempos", "hacer", "Tambores, maracas, claves", "Coordinación y vivencia de la suma fraccionada", "Igual: laboratorio rítmico"),
                (10, "**Ficha 2 \"Completa la unidad\"** en parejas", "hacer", "Ficha 2, crayolas", "Resolución gráfica de equivalencias musicales", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre figuras y duraciones)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración rítmica", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que ejecute 1 blanca y 2 negras seguidas manteniendo el pulso", "decir", "Instrumento escolar, lista de cotejo", "Mantenimiento del tiempo exacto en cada figura", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Fracciones en la partitura", "consigna": "Une con una línea cada figura musical con la cantidad de pulsos que dura en la unidad de tiempo", "iconos": ["iconos/1f3b6.svg", "iconos/1f550.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3b5.svg", "negra (1 pulso)"), ("iconos/1f3b6.svg", "blanca (2 pulsos)")]}],
             "guion": "\"Unan la redonda con 4 pulsos, la blanca con 2 pulsos y la negra con 1 pulso, y verifiquen con su compañero de mesa.\"",
             "clave": "Relación numérica y gráfica correcta de los valores musicales."},
            {"titulo": "Completa la unidad", "consigna": "Dibuja las negras que faltan para completar los 4 tiempos en cada compás", "iconos": ["iconos/1f941.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3b6.svg", "1 blanca (faltan 2 negras)"), ("iconos/1f3b5.svg", "2 negras (faltan 2 negras)")]}],
             "guion": "\"Como cada compás necesita 4 tiempos y ya tienen una blanca de 2 tiempos, ¿cuántas negras de 1 tiempo deben dibujar para llegar a 4?\"",
             "clave": "Resolución aditiva y fraccionaria correcta: 2+1+1=4 tiempos por compás."},
        ],
        "decir": {"titulo": "Mi suma de duraciones", "consigna": "Muestra tu partitura a tu compañero y explícale cómo completaste la unidad de cuatro tiempos.", "iconos": ["iconos/1f3b6.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Una redonda dura cuatro tiempos completos, es la unidad entera.\"", "\"Junté una blanca de dos tiempos con dos negras para sumar cuatro.\"", "\"Las corcheas dividen el pulso de la negra en dos partes iguales.\""],
                  "turnos": "Un niño percute su secuencia rítmica mientras su compañero dice qué figuras escuchó y cuántos tiempos sumaron en total, y luego cambian.",
                  "docente": "Evalúe el empleo de términos musicales: redonda, blanca, negra, corchea y fraccionamiento temporal."},
        "prueba": {"intro": "Goma nos invita a escuchar las duraciones musicales en esta prueba que evalúa el fraccionamiento del tiempo e integra lo aprendido en el grado anterior, mientras el docente lee cada ítem dos veces.",
                   "items": [
                       ("Encierra la figura de la blanca que dura la mitad de la unidad (2 tiempos)", [("iconos/1f3b6.svg", "blanca 2 tiempos"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la negra que equivale a un cuarto (1/4) de la unidad entera de cuatro tiempos", [("iconos/1f3b5.svg", "negra 1 tiempo"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra el reloj que representa la unidad entera de 4 pulsos completos", [("iconos/1f550.svg", "4 pulsos enteros"), ("iconos/1f941.svg", "tambor"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra las corcheas que dividen un pulso en dos partes rápidas", [("iconos/1f3b6.svg", "corcheas"), ("iconos/1f3a8.svg", "paleta"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra el grupo de 2 negras que duran exactamente lo mismo que 1 blanca", [("iconos/1f3b5.svg", "2 negras equivalentes"), ("iconos/1f550.svg", "reloj"), ("iconos/1f574.svg", "baile")], 1),
                       ("Encierra el instrumento de percusión usado para marcar el pulso constante", [("iconos/1f941.svg", "tambor pulso"), ("iconos/1f33b.svg", "girasol"), ("iconos/270f.svg", "lápiz")], 1),
                   ],
                   "hacer": "Pida al estudiante que dé una palmada larga sostenida de 2 tiempos (blanca) y dos palmadas rápidas de 1 tiempo (negras) seguidas.",
                   "observar": ["1 · Diferencia auditivamente la duración de 2 tiempos frente a 1 tiempo", "2 · Mantiene la regularidad del pulso sin acelerar", "3 · Reconoce la equivalencia fraccionaria de los sonidos"],
                   "sinProyector": "Utilice figuras musicales recortadas en cartulina para armar sumas rítmicas en la mesa."},
        "caritas": [("¿Reconozco las duraciones de redonda, blanca, negra y corcheas?", "iconos/1f3b6.svg"), ("¿Sé que una blanca equivale a dos negras en la unidad de tiempo?", "iconos/1f550.svg"), ("¿Acompañé con respeto el ritmo de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Asociamos las figuras musicales con fracciones de la unidad de tiempo (redonda, blanca, negra y corchea) marcando sus duraciones.",
                 "palabras": [("blanca", "iconos/1f3b6.svg"), ("negra", "iconos/1f3b5.svg"), ("pulso", "iconos/1f550.svg")],
                 "invitacion": "Jueguen en casa a marcar pasos largos de 2 tiempos (blanca) y pasos normales de 1 tiempo (negra) contando en voz alta."}
    },
    # ------------------------------------------------------------------ 3. Bailes de Norte de Santander
    {
        "id": "bailes", "unidad": "u3", "territorio": "Goma, periodo 2 · Patrimonio y movimiento de Norte de Santander", "nombre": "Bailes de Norte de Santander", "titulo": "Planimetría dancística, serpentinas, cruces y formas en la danza regional",
        "objetivo": "que el niño comprenda y ejecute secuencias coreográficas de danzas folclóricas regionales (bambuco, torbellino, brisas del Pamplonita), identificando figuras geométricas (círculos, serpentinas, cruces) en la planimetría dancística.",
        "palabras": [
            ("planimetría", "iconos/1f5fa.svg", "Dibujo o mapa de las trayectorias que siguen los bailarines en el piso"),
            ("serpentina", "iconos/1f483.svg", "Camino ondulado en forma de 'S' realizado al desplazarse"),
            ("cruce", "iconos/1f574.svg", "Trayectoria en 'X' donde las parejas intercambian sus posiciones"),
            ("bambuco regional", "iconos/1f483.svg", "Danza tradicional nortesantandereana de coqueteo y ritmo ternario"),
            ("brisas del Pamplonita", "iconos/1f3b6.svg", "Música y danza emblemática de la región de Cúcuta y Pamplona"),
        ],
        "frases": [
            "\"En la planimetría del bambuco formamos un círculo grande y luego nos cruzamos en diagonal creando una 'X'.\"",
            "\"El movimiento de serpentina imita el curso serpenteante del río Pamplonita entre las montañas.\"",
            "\"Calculamos las distancias en el piso para no chocar al hacer el cruce de parejas en la danza.\"",
            "\"Sigan las líneas del mapa visual para mantener la armonía de la coreografía folclórica.\"",
        ],
        "errores": [
            ("Se desplaza en línea recta al intentar hacer la curva de la serpentina", "Dificultad para ajustar la trayectoria curva en el espacio libre", "Dibuje en el suelo con tiza una línea ondulada continua en 'S' para ser guiada con los pies."),
            ("Confunde el punto de llegada al realizar el cruce de parejas", "Perdida de la orientación espacial diagonal", "Coloque marcas numéricas en las cuatro esquinas del escenario como puntos de referencia."),
            ("Se acelera y pierde el paso dancístico con la música regional", "Desconexión entre la planimetría y la métrica musical", "Marque el pulso fuerte con la tambora mientras caminan el mapa de la danza en cámara lenta."),
        ],
        "entorno": [
            "Las presentaciones de danza folclórica en el Festival del Bambuco y la Guabina en Norte de Santander.",
            "El curso sinuoso del río Pamplonita que inspira las curvas y serpentinas en la planimetría dancística.",
            "El parque Santander en Cúcuta y la plaza mayor de Pamplona donde se realizan muestras folclóricas.",
            "Los trajes tradicionales con faldas anchas de colores que acentúan las figuras geométricas al girar.",
        ],
        "viene": "el tema \"Danza y secuencias\" de segundo (secuencia de 4 pasos de torbellino y desplazamientos en cuadrícula).",
        "prepara": "el tema \"Expresión y simetría\" de cuarto (espejo corporal y transformaciones en el plano).",
        "misiones": {},
        "juegosAula": [
            "**Serpentina viva:** los niños agarrados de la mano siguen al líder caminando en ondas suaves por todo el salón al ritmo de 'Brisas del Pamplonita'.",
            "**El cruce en 'X':** cuatro parejas se ubican en los vértices de un cuadrado y realizan un cruce simultáneo al centro intercambiando puestos.",
            "**Diseñadores de planimetría:** en parejas dibujan en una hoja reticulada un camino circular con un cruce y luego lo recorren a pie."
        ],
        "laminas": "Una lámina ilustrada con esquemas de planimetría dancística (círculos, serpentinas, cruces en diagonal), bailarines de bambuco y mapas de posición.",
        "clases": {
            1: {"titulo": "Clase 1: dibujando caminos en el espacio", "momentos": [
                (5, "**Saludo folclórico.** Caminar libremente por el aula y detenerse en postura de danza regional al oír la tambora", "hacer", "Tambora y voz", "Atención a la detención y postura", "Igual"),
                (10, "**Recorriendo serpentinas y cruces.** Caminar en el suelo sobre guías marcadas reconociendo trayectorias curvas y diagonales", "hacer", "Líneas de tiza o cinta", "Reconocimiento kinestésico de la planimetría", "Igual: taller dancístico", ["guia"]),
                (10, "**Láminas de planimetría.** Análisis gráfico de los mapas de desplazamientos del bambuco regional", "mirar", "Láminas de danza folclórica", "Identificación visual de formas geométricas en la danza", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Mi mapa coreográfico\"** en parejas", "hacer", "Ficha 1, colores", "Trazado preciso de círculos, serpentinas y cruces", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En nuestra planimetría nos desplazamos haciendo una...\"", "decir", "Plano impreso", "Expresión verbal de conceptos geométricos y dancísticos", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Disfrute de la vivencia dancística grupal", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: ensamble de la coreografía y el reto", "momentos": [
                (5, "**Calentamiento planimétrico.** Formar un círculo, un cuadrado y una diagonal en grupo en menos de 10 segundos", "hacer", "Cuerpo y espacio", "Coordinación espacial colectiva rápida", "Igual"),
                (10, "**Montaje de la danza regional.** Bailar una secuencia corta de bambuco ejecutando la entrada en serpentina y el cruce final", "hacer", "Música regional, sombreros, pañolones", "Expresividad corporal y precisión espacial", "Igual: ensayo coreográfico"),
                (10, "**Ficha 2 \"Geometría en el baile\"** en parejas", "hacer", "Ficha 2, crayolas", "Asociación de la forma geométrica con el paso de baile", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de danza y planimetría)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración de esquemas", ["prueba"]),
                (5, "**Observación de hacer.** Pedir a la pareja que ejecute un cruce en diagonal y una serpentina manteniendo la distancia", "decir", "Lista de cotejo dancística", "Mantenimiento del trazado y sincronía rítmica", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Mi mapa coreográfico", "consigna": "Traza con verde la trayectoria circular, con azul la serpentina ondulada y con rojo el cruce en diagonal", "iconos": ["iconos/1f5fa.svg", "iconos/1f483.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f5fa.svg", "mapa de escenario"), ("iconos/1f483.svg", "bailarines bambuco")]}],
             "guion": "\"Miren el plano del escenario y marquen el camino en 'S' con azul para la serpentina y las líneas que se cruzan en 'X' con rojo para el cruce.\"",
             "clave": "Trazado e identificación geométrica correcta de las tres planimetrías dancísticas."},
            {"titulo": "Geometría en el baile", "consigna": "Dibuja la forma geométrica plana (círculo, diagonal o curva) que forman los bailarines en cada cuadro", "iconos": ["iconos/circulo.svg", "iconos/1f574.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/circulo.svg", "ronda circular"), ("iconos/rectangulo.svg", "fila diagonal")]}],
             "guion": "\"Observen la posición de los bailarines en la lámina y dibujen al lado si forman un círculo completo o una diagonal recta en el espacio.\"",
             "clave": "Reconocimiento preciso de la geometría espacial implícita en la danza."},
        ],
        "decir": {"titulo": "Nuestra planimetría folclórica", "consigna": "Muestra el plano de tu danza a otra pareja y explícale los desplazamientos que realizaron.", "iconos": ["iconos/1f483.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Nuestra planimetría incluye una serpentina ondulada y un cruce en diagonal.\"", "\"Bailamos al ritmo de 'Brisas del Pamplonita' respetando el espacio del escenario.\"", "\"Formamos un círculo simétrico entre todas las parejas de la clase.\""],
                  "turnos": "Una pareja explica las trayectorias marcadas en su mapa visual mientras la pareja receptora las representa caminando en el aula, y luego intercambian.",
                  "docente": "Evalúe la apropiación del lenguaje coreográfico: planimetría, serpentina, cruce, simetría y trayectoria."},
        "prueba": {"intro": "Goma nos invita a bailar y reconocer la planimetría regional, así que escucha con atención cada consigna que leerá el docente dos veces.",
                   "items": [
                       ("Encierra el mapa de planimetría dancística que muestra un recorrido en serpentina ondulada", [("iconos/1f5fa.svg", "serpentina mapa"), ("iconos/1f58d.svg", "puntos"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra los bailarines vestidos con trajes típicos del bambuco regional", [("iconos/1f483.svg", "trajes bambuco"), ("iconos/1f550.svg", "reloj"), ("iconos/1f3ad.svg", "máscara")], 1),
                       ("Encierra el cruce en diagonal marcado en forma de 'X' sobre el plano", [("iconos/1f5fa.svg", "cruce diagonal"), ("iconos/1f3b5.svg", "nota"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la forma geométrica del círculo formada por las parejas al bailar", [("iconos/circulo.svg", "círculo de baile"), ("iconos/1f3a8.svg", "paleta"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra el pañolón o pañuelo usado para el coqueteo tradicional en el bambuco", [("iconos/1f574.svg", "pañolón baile"), ("iconos/1f941.svg", "tambor"), ("iconos/270f.svg", "lápiz")], 1),
                       ("Encierra la partitura musical que acompaña la melodía de 'Brisas del Pamplonita'", [("iconos/1f3b6.svg", "música bambuco"), ("iconos/1f33b.svg", "girasol"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                   ],
                   "hacer": "Pida al estudiante que camine por el aula dibujando con sus pies una serpentina en 'S' y luego haga una venia dancística.",
                   "observar": ["1 · Ejecuta la trayectoria curva sin perder el equilibrio visual", "2 · Mantiene la fluidez del paso dancístico", "3 · Utiliza adecuadamente el espacio disponible en el aula"],
                   "sinProyector": "Dibuje en el tablero los esquemas de planimetría (círculo, serpentina, cruce) para relacionar con la danza."},
        "caritas": [("¿Reconozco la planimetría de serpentinas y cruces en la danza?", "iconos/1f5fa.svg"), ("¿Ejecuté los desplazamientos rítmicos del bambuco regional?", "iconos/1f483.svg"), ("¿Coordiné los movimientos con respeto hacia mi pareja?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Comprendimos y ejecutamos la planimetría dancística del bambuco regional trazando serpentinas, círculos y cruces en el espacio.",
                 "palabras": [("planimetría", "iconos/1f5fa.svg"), ("bambuco", "iconos/1f483.svg"), ("serpentina", "iconos/1f574.svg")],
                 "invitacion": "Inviten al niño a mostrarle a la familia cómo se camina una serpentina en el piso al ritmo de una música colombiana."}
    },
    # ------------------------------------------------------------------ 4. Teatro de papel
    {
        "id": "papel", "unidad": "u4", "territorio": "Goma, periodo 2 · Historias del Catatumbo en papel", "nombre": "Teatro de papel", "titulo": "El Kamishibai, láminas secuenciales y leyendas del Catatumbo",
        "objetivo": "que el niño adapte relatos y leyendas locales (como las del Catatumbo) al formato de teatro digital o físico de láminas (Kamishibai), construyendo secuencias visuales encuadradas y narrando con libretos cortos.",
        "palabras": [
            ("Kamishibai", "iconos/1f4d6.svg", "Teatro tradicional de papel mediante láminas ilustradas que se deslizan"),
            ("encuadre visual", "iconos/1f5bc.svg", "Delimitar el espacio de la imagen para enfocar la acción principal"),
            ("secuencia narrativa", "iconos/1f4d6.svg", "Orden lógico de las láminas: presentación, nudo y desenlace"),
            ("leyenda del Catatumbo", "iconos/1f4a1.svg", "Relato tradicional sobre la naturaleza y los relámpagos de la región"),
            ("narración oral", "iconos/1f3a4.svg", "Expresar la historia con voz clara, entonación y efectos sonoros"),
        ],
        "frases": [
            "\"En el teatro Kamishibai deslizamos la primera lámina para mostrar las selvas del Catatumbo al público.\"",
            "\"El encuadre de la lámina central enfoca la luz de los relámpagos iluminando la noche en la leyenda.\"",
            "\"Al cambiar de lámina cambiamos el tono de nuestra voz para dar emoción al momento del nudo.\"",
            "\"Escribimos un libreto corto detrás de cada lámina para guiar nuestra narración oral frente al grupo.\"",
        ],
        "errores": [
            ("Dibuja elementos muy pequeñitos que no se aprecian desde el encuadre del marco", "Desconocimiento de la proporción en la lámina ilustrada", "Muestre cómo recortar una ventana de cartón (marco) para verificar que el dibujo principal resalte bien."),
            ("Se equivoca en el orden de las láminas al deslizarlas durante la función", "Falta de numeración y secuenciación en el libreto", "Haga escribir números grandes (1, 2, 3, 4) en la esquina superior de cada lámina."),
            ("Lee el texto de corrido sin mirar al público ni cambiar la entonación", "Inhibición en el ejercicio de expresión verbal", "Module efectos de sonido simples (viento, truenos) antes de hablar para dar expresividad."),
        ],
        "entorno": [
            "El fenómeno natural del Relámpago del Catatumbo e historias de las comunidades indígenas de la región.",
            "Los mitos sobre el agua y la selva contados por los abuelos en los municipios de Norte de Santander.",
            "Los teatrinos de madera o cartón construidos en las bibliotecas escolares de Los Patios y Cúcuta.",
            "Las ilustraciones de los libros de cuentos infantiles y leyendas regionales colombianas.",
        ],
        "viene": "el tema \"Historias representadas\" de segundo (storyboard de 3 viñetas y causa y efecto).",
        "prepara": "el tema \"Mitos en el escenario\" de cuarto (teatro foro e improvisación dramática).",
        "misiones": {},
        "juegosAula": [
            "**El marco visor:** los niños miran a través de una ventana de cartón y describen una 'fotografía viva' creada por sus compañeros.",
            "**Efectos sonoros del Catatumbo:** mientras un estudiante muestra una lámina, los demás hacen sonidos de truenos, lluvia y aves con sus manos.",
            "**Kamishibai relámpago:** en tríos, crean 3 láminas rápidas sobre un mito local y realizan una presentación de 2 minutos."
        ],
        "laminas": "Una lámina ilustrada con un teatrino Kamishibai de madera/cartón, secuencias de láminas numeradas 1-4 y encuadres de leyendas regionales.",
        "clases": {
            1: {"titulo": "Clase 1: diseñando las láminas del Kamishibai", "momentos": [
                (5, "**Saludo escénico.** Realizar tres respiraciones profundas y emitir la vocal 'O' proyectando la voz hacia el fondo", "hacer", "Voz y postura", "Proyección vocal y preparación escénica", "Igual"),
                (10, "**Encuadre e ilustración.** Diseñar la primera y segunda lámina de la leyenda local asegurando un encuadre claro del personaje", "hacer", "Hojas formato carta, colores, marcos de cartón", "Composición visual y proporción dentro del encuadre", "Igual: taller de ilustración", ["guia"]),
                (10, "**Láminas de Kamishibai.** Análisis de teatrinos de papel y cómo se deslizan las imágenes sin perder la secuencia", "mirar", "Láminas de teatrino Kamishibai", "Reconocimiento del formato de teatro de láminas", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Mi secuencia ilustrada\"** en parejas", "hacer", "Ficha 1, colores", "Secuenciación ordenada de 4 escenas narrativas", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En la lámina uno encuadré a... para mostrar el inicio de la leyenda\"", "decir", "Láminas terminadas", "Fundamentación de la composición visual y el texto", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Orgullo por el trabajo plástico y narrativo", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: función de teatro de papel y el reto", "momentos": [
                (5, "**Calentamiento narrativo.** Cambiar el tono de voz de agudo a grave leyendo una frase corta sobre los truenos del Catatumbo", "hacer", "Voz", "Modulación expresiva de la voz", "Igual"),
                (10, "**Presentación Kamishibai.** Presentar en parejas la obra de teatro de papel deslizando las 4 láminas en el teatrino con narración y sonidos", "hacer", "Teatrino de cartón, láminas, efectos sonoros", "Sincronía entre imagen, voz y cambio de escena", "Igual: función de aula"),
                (10, "**Ficha 2 \"El encuadre en el teatrino\"** en parejas", "hacer", "Ficha 2, crayolas", "Identificación de encuadres planos (general vs. detalle)", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre teatro Kamishibai)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración en teatrino", ["prueba"]),
                (5, "**Observación de hacer.** Pedir a la pareja que narre una escena deslizando 2 láminas en el orden secuencial correcto", "decir", "Teatrino, lista de cotejo", "Coherencia en la narración oral y manejo de las láminas", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Mi secuencia ilustrada", "consigna": "Enumera de 1 a 4 las láminas de la leyenda del Catatumbo y escribe una frase corta para el libreto de cada una", "iconos": ["iconos/1f4d6.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 4, "items": [("iconos/1f4d6.svg", "1 inicio selva"), ("iconos/1f4a1.svg", "2 nudo relámpago"), ("iconos/1f3a4.svg", "3 desenlace paz"), ("iconos/1f5bc.svg", "4 cierre mito")]}],
             "guion": "\"Miren las 4 escenas de la leyenda, escriban los números de 1 a 4 en el orden de la historia y ensayen la lectura con su compañero.\"",
             "clave": "Secuenciación narrativa correcta y redacción de acotaciones breves."},
            {"titulo": "El encuadre en el teatrino", "consigna": "Encierra con rojo el encuadre general donde se ve todo el paisaje y con azul el encuadre de detalle del personaje principal", "iconos": ["iconos/1f5bc.svg", "iconos/1f4d6.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f5bc.svg", "encuadre general selva"), ("iconos/1f3ad.svg", "encuadre detalle rostro")]}],
             "guion": "\"En la primera imagen se ve toda la selva del Catatumbo (encuadre general) y en la segunda se ve de cerca al personaje (encuadre detalle), así que marquen cada una con los colores correspondientes.\"",
             "clave": "Diferenciación conceptual precisa de los tipos de encuadre visual."},
        ],
        "decir": {"titulo": "Nuestra función Kamishibai", "consigna": "Muestra tus láminas a tus compañeros y narra la historia usando el tono de voz de cada personaje.", "iconos": ["iconos/1f4d6.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Nuestra obra de teatro Kamishibai cuenta la leyenda del Catatumbo en cuatro láminas.\"", "\"En el encuadre de la lámina dos dibujamos el relámpago iluminando la noche.\"", "\"Usamos efectos sonoros de lluvia y truenos para ambientar el relato.\""],
                  "turnos": "Un niño desliza las láminas en el teatrino mientras su pareja realiza la narración oral y efectos de sonido, y luego intercambian.",
                  "docente": "Evalúe el lenguaje dramático y plástico: Kamishibai, encuadre visual, secuencia narrativa e intencionalidad vocal."},
        "prueba": {"intro": "Goma nos invita a disfrutar del teatro de papel Kamishibai, así que escucha cada pregunta que el docente leerá dos veces.",
                   "items": [
                       ("Encierra el teatrino de papel Kamishibai donde se deslizan las láminas ilustradas", [("iconos/1f4d6.svg", "teatrino Kamishibai"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra el encuadre visual que muestra el rostro detallado del personaje principal", [("iconos/1f3ad.svg", "encuadre detalle"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la bombilla que representa la leyenda del Catatumbo sobre la naturaleza", [("iconos/1f4a1.svg", "leyenda Catatumbo"), ("iconos/1f941.svg", "tambor"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el micrófono usado para proyectar la narración oral ante el público", [("iconos/1f3a4.svg", "micrófono voz"), ("iconos/1f3a8.svg", "paleta"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la lámina número 1 que marca el inicio de nuestra secuencia narrativa", [("iconos/1f4d6.svg", "lámina inicio 1"), ("iconos/1f550.svg", "reloj"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra el marco de papel que delimita la imagen dentro del escenario de cartón", [("iconos/1f5bc.svg", "marco visor"), ("iconos/1f33b.svg", "girasol"), ("iconos/270f.svg", "lápiz")], 1),
                   ],
                   "hacer": "Pida al estudiante que deslice una lámina de cartón dentro de un marco improvisado y relate la escena con voz expresiva.",
                   "observar": ["1 · Mantiene la imagen dentro del encuadre del teatrino", "2 · Narra con entonación y proyección de voz adecuada", "3 · Sigue el orden lógico de la secuencia de la historia"],
                   "sinProyector": "Utilice marcos de cartón recortados y láminas ilustradas en papel carta por los propios niños."},
        "caritas": [("¿Diseñé láminas secuenciales con un encuadre visual claro?", "iconos/1f5bc.svg"), ("¿Presenté la narración oral usando el teatrino Kamishibai?", "iconos/1f4d6.svg"), ("¿Escuché en silencio y con respeto el teatro de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos obras de teatro de papel (Kamishibai) organizando láminas en secuencia narrativa y narrando leyendas del Catatumbo.",
                 "palabras": [("Kamishibai", "iconos/1f4d6.svg"), ("encuadre", "iconos/1f5bc.svg"), ("leyenda", "iconos/1f4a1.svg")],
                 "invitacion": "Construyan un teatrino con una caja de cartón en casa y pídanle al niño que presente su obra de láminas a la familia."}
    },
]

# Temas: u1: mandalas, u2: fracciones, u3: bailes, u4: papel
# Codepoints: 1f33b, 1f3a8, 1f4ff, 1f550, 1f3b6, 1f3b5, 1f941, 1f5fa, 1f483, 1f574, 1f4d6, 1f5bc, 1f4a1, 1f3a4, 1f3ad, 1f58d, 1f91d, 270f, circulo, cuadrado, triangulo, rectangulo

import pathlib as _pl  # noqa: E402
import runpy as _rp  # noqa: E402

TEMAS += _rp.run_path(str(_pl.Path(__file__).with_name("artistica-3-b.py")))["TEMAS"]
