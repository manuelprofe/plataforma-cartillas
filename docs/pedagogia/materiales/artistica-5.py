GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 1"
HORA_TIPO = ("Clase de 45 minutos para quinto grado: 5 saludo y activación sensorial · 10 vivencia práctica o exploración del lenguaje (hacer) · "
             "10 observación analítica o láminas (mirar) · 10 creación en parejas o ficha en papel · 5 decir (sustentación verbal) · "
             "5 cierre con caritas de autoevaluación. El arte en quinto domina la traslación de dibujos a escala mediante cuadrícula, "
             "la composición rítmica con suma estricta por compás, el montaje dancístico con transformaciones geométricas de bloques "
             "y la redacción de libretos de comedia costumbrista con acotaciones formales. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 1. Dibujo a escala
    {
        "id": "escala", "unidad": "u1", "nombre": "Dibujo a escala", "titulo": "Ampliación, reducción y cuadrícula de proporción",
        "objetivo": "que el niño amplíe o reduzca ilustraciones en papel utilizando el método de cuadrícula y manteniendo las proporciones matemáticas de la imagen original.",
        "palabras": [
            ("dibujo a escala", "iconos/dibujo-escala.svg", "Reproducción de una imagen modificando su tamaño sin alterar sus proporciones"),
            ("red de cuadrícula", "iconos/cuadricula.svg", "Malla de cuadrados iguales que ayuda a ubicar los trazos casilla por casilla"),
            ("factor de escala", "iconos/factor-escala.svg", "Relación matemática de ampliación o reducción entre la copia y el original"),
            ("proporción visual", "iconos/proporcion-figura.svg", "Equilibrio entre las medidas de las partes y el todo de la figura"),
            ("coordenadas de casilla", "iconos/casilla-b3.svg", "Ubicación exacta de un trazo usando filas y columnas en la cuadrícula"),
        ],
        "frases": [
            "\"Si la cuadrícula del papel es el doble de grande que la guía, estamos haciendo una ampliación a escala dos a uno.\"",
            "\"Observamos la casilla B3 de la guía e imitamos exactamente la línea que pasa por ese cuadrito.\"",
            "\"Mantener la proporción significa que la cabeza de la figura no quede gigante respecto al cuerpo al ampliar.\"",
            "\"Contamos los cuadros de ancho y alto antes de trazar para asegurar la escala correcta.\"",
        ],
        "errores": [
            ("Deforma la figura al ampliar porque dibuja a ojo sin contar las casillas", "Dificultad para seguir el método algorítmico de la cuadrícula", "Exija marcar con el lápiz la casilla correspondiente en ambas cuadrículas antes de trazar la línea."),
            ("Confunde la ampliación (2:1) con la reducción (1:2)", "Comprensión parcial del factor de escala", "Muestre dos plantillas: si la cuadrícula receptora es más grande se amplía; si es más pequeña se reduce."),
            ("Traza líneas directas cruzando varias casillas sin atender las intersecciones", "Impaciencia en el traslado detallado del dibujo", "Guíe el trazo celda por celda tapando las demás filas con una regla o hoja de apoyo."),
        ],
        "entorno": [
            "Los planos a escala de las casonas coloniales y museos de la ciudad de Pamplona.",
            "Los mapas topográficos y maquetas a escala del páramo de Santurbán y la cuenca del Catatumbo.",
            "Las ampliaciones en murales artísticos y fachadas de edificios públicos en Cúcuta.",
            "Los diseños y patrones de costura a escala usados por artesanos en Los Patios.",
        ],
        "viene": "el tema \"Dibujo en perspectiva\" de cuarto (punto de fuga central, profundidad y líneas convergentes).",
        "prepara": "el tema \"Lienzo por capas\" de quinto periodo 3 (opacidad, ordenamiento por capas y teoría cromática).",
        "misiones": {},
        "juegosAula": [
            "**El mapa de baldosas:** en el piso reticulado del salón, un niño dibuja un camino en una cuadrícula de 3x3 y su compañero lo amplía en una de 6x6.",
            "**Búsqueda por coordenadas:** el docente dicta coordenadas (ej. C4) y los niños señalan en su cuadrícula la figura que allí se ubica.",
            "**Trazadores en pareja:** uno dicta los puntos de intersección en la retícula y el otro los une para formar la imagen a escala."
        ],
        "laminas": "Una lámina ilustrada con el método de red de cuadrícula, imágenes de obras colombianas a escala (1:1, 2:1, 1:2) y guías de proporción.",
        "clases": {
            1: {"titulo": "Clase 1: la cuadrícula y la proporción", "momentos": [
                (5, "**Saludo con coordenadas.** Señalar casillas imaginarias en el aire siguiendo filas y columnas", "hacer", "Ojos y brazos", "Ubicación espacial reticulada", "Igual"),
                (10, "**Traslado casilla a casilla.** Copiar una figura sencilla celda por celda en una cuadrícula de igual tamaño (1:1)", "hacer", "Hojas reticuladas, lápiz, regla", "Precisión al trasladar los detalles de cada cuadro", "Igual: taller plástico", ["guia"]),
                (10, "**Láminas de dibujo a escala.** Observar la ampliación de una vasija artesanal mediante cuadrículas de distinto tamaño", "mirar", "Láminas de escala y retículas", "Comprensión del factor de ampliación", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Ampliando la obra\"** en parejas", "hacer", "Ficha 1, colores", "Traslado guiado a una cuadrícula del doble de tamaño (2:1)", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Al ampliar la figura mantuve la proporción porque conté las mismas casillas...\"", "decir", "Dibujo completado", "Explicación verbal de la escala y la proporción", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la paciencia y el rigor técnico en el dibujo", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: reducción, sombreado y el reto", "momentos": [
                (5, "**Juego de factores.** Identificar en el tablero si una figura dibujada es una ampliación o reducción del modelo", "hacer", "Tablero y tiza", "Reconocimiento inmediato del cambio de escala", "Igual"),
                (10, "**Pintura y matices a escala.** Aplicar sombras y color sobre la figura ampliada respetando la obra original", "hacer", "Lápices de grafito, crayolas", "Aplicación de luces y sombras en escala", "Igual: taller de sombra"),
                (10, "**Ficha 2 \"Reducción a escala\"** en parejas", "hacer", "Ficha 2, lápiz", "Traslado de una imagen a una cuadrícula reducida (1:2)", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre dibujo a escala y cuadrícula)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y esquemas en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que traslade un trazo simple de la casilla A1 a la A1 de una cuadrícula mayor", "decir", "Ficha de trabajo, lista de cotejo", "Fidelidad del trazo y respeto por la cuadrícula", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Ampliando la obra", "consigna": "Copia la casa en la cuadrícula grande, casilla por casilla", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Una casa pequeña sobre una cuadrícula con letras y números, y otra cuadrícula del doble de tamaño, vacía, con el letrero «Escala 2 a 1».",
             "guion": "Muestre una casilla, por ejemplo la C2, y pregunte qué se ve en ella: \"¿La línea pasa por la mitad o por una esquina?\" Copian primero las casillas de las esquinas y después las de adentro. No hace falta saber dibujar la casa completa, basta con mirar bien cada cuadro.",
             "clave": "Cada línea pasa por la misma casilla que en el original. La copia mide el doble de ancho y el doble de alto, y por eso la escala es 2 a 1."},
            {"titulo": "Reducción a escala", "consigna": "Copia la vasija en la cuadrícula pequeña sin que cambie su forma", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Una vasija con un zigzag sobre una cuadrícula con letras y números, y otra cuadrícula de la mitad del tamaño, vacía, con el letrero «Escala 1 a 2».",
             "guion": "Pregunte: \"Si todo queda a la mitad, ¿qué pasa con el zigzag?\" Recuerde que la cuadrícula tiene las mismas casillas, solo que más pequeñas, así que se trabaja con la punta del lápiz bien fina.",
             "clave": "La vasija ocupa las mismas casillas y mide la mitad de ancho y la mitad de alto. Si se ve gorda o flaca, busquen juntos en cuál casilla se corrió la línea."},
        ],
        "decir": {"titulo": "Mi dibujo a escala", "consigna": "Muestra tu ampliación a tu compañero y explícale cómo usaste las casillas para no deformar la figura.", "iconos": ["iconos/dibujo-escala.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Usé una cuadrícula a escala dos a uno para ampliar la imagen original.\"", "\"Cada trazo lo copié respetando la coordenada de la fila y la columna.\"", "\"La figura no se deformó porque mantuve la proporción matemática en todas las casillas.\""],
                  "turnos": "Un estudiante señala tres casillas clave de su ampliación mientras su compañero las compara con el modelo original, y luego intercambian.",
                  "docente": "Promueva el lenguaje técnico: dibujo a escala, cuadrícula, ampliación, reducción, proporción y coordenadas."},
        "prueba": {"intro": "Goma nos invita a explorar el dibujo a escala y la proporción en esta prueba que evalúa el uso de la cuadrícula e integra lo aprendido en cuarto, mientras el docente lee cada ítem dos veces.",
                   "items": [
                       ("Un cuadrado de 3 por 3 se amplía al doble. ¿Cuánto mide ahora?", ["5 por 5", "6 por 6", "3 por 6"], 2, "texto"),
                       ("¿Para qué sirve la cuadrícula al copiar un dibujo?", ["para ubicar cada trazo en su casilla", "para colorear más rápido", "para borrar mejor"], 1, "texto"),
                       ("¿En cuál dibujo la copia grande conserva la proporción?", [("iconos/mal-escala.svg", "copia muy ancha"), ("iconos/mal-escala-alto.svg", "copia muy alta"), ("iconos/dibujo-escala.svg", "copia proporcionada")], 3, "dibujo"),
                       ("En una cuadrícula con letras y números, ¿qué significa B3?", ["fila B, columna 3", "tres letras B", "la casilla más grande"], 1, "texto"),
                       ("Un dibujo de 10 centímetros se reduce a la mitad. ¿Cuánto mide?", ["20 centímetros", "8 centímetros", "5 centímetros"], 3, "texto"),
                       ("En una ampliación a escala 2 a 1, ¿cómo queda la copia?", ["la mitad de grande", "el doble de grande", "del mismo tamaño"], 2, "texto"),
                   ],
                   "hacer": "Pida al estudiante que dibuje una pequeña retícula de 2x2 casillas y traslade una diagonal desde la casilla superior izquierda.",
                   "observar": ["1 · Traza la cuadrícula con líneas rectas bien definidas", "2 · Identifica correctamente las casillas por su posición", "3 · Traslada la diagonal manteniendo la ubicación exacta"],
                   "sinProyector": "Dibuje dos cuadrículas en el tablero (una pequeña y una grande) y demuestre el traslado de un trazo simple."},
        "caritas": [("¿Pude copiar un dibujo casilla por casilla?", "iconos/cuadricula.svg"), ("¿La copia conservó la forma del original?", "iconos/dibujo-escala.svg"), ("¿Le conté a mi compañero lo que me sirvió?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Dibujamos ilustraciones a escala utilizando redes de cuadrícula para ampliar y reducir con proporción exacta.",
                 "palabras": [("escala", "iconos/dibujo-escala.svg"), ("cuadrícula", "iconos/cuadricula.svg"), ("proporción", "iconos/proporcion-figura.svg")],
                 "invitacion": "Busquen en periódicos o revistas un dibujo pequeño e intenten ampliarlo en una hoja cuadriculada contando casillas junto al niño."}
    },
    # ------------------------------------------------------------------ 2. Composición rítmica
    {
        "id": "composicion", "unidad": "u2", "nombre": "Composición rítmica", "titulo": "Métrica, compás de 4 tiempos y forma musical A-B",
        "objetivo": "que el niño componga una estructura musical breve en notación gráfica, creando un tema propio que cumpla la regla de suma estricta de 4 tiempos por compás en forma binaria (A-B).",
        "palabras": [
            ("composición rítmica", "iconos/composicion-ritmica.svg", "Creación de una pieza musical propia organizando ritmos y duraciones"),
            ("compás de 4 tiempos", "iconos/compas-4.svg", "Unidad de medida musical que debe sumar exactamente 4 tiempos en cada casilla"),
            ("forma binaria A-B", "iconos/forma-ab.svg", "Estructura musical dividida en dos secciones diferentes que se complementan"),
            ("suma de duraciones", "iconos/suma-duraciones.svg", "Cálculo matemático donde la redonda vale 4, la negra 1 y las corcheas 1/2"),
            ("notación gráfica", "iconos/partitura-grafica.svg", "Escritura visual de símbolos o figuras musicales sobre el papel pautado"),
        ],
        "frases": [
            "\"En el compás de cuatro cuartos, las figuras de cada casilla deben sumar exactamente cuatro tiempos.\"",
            "\"La sección A de nuestra composición será alegre y rápida, y la sección B será más pausada y suave.\"",
            "\"Una negra vale un tiempo y una blanca dos: al juntarlas en un compás ya tenemos tres tiempos creados.\"",
            "\"Revisamos matemáticamente cada compás antes de interpretar nuestra obra rítmica.\"",
        ],
        "errores": [
            ("Pone más o menos de 4 tiempos en un compás (ej. 5 o 3 tiempos)", "Comprensión imprecisa de la suma de duraciones por casilla", "Use una balanza rítmica visual: cada compás es una caja donde solo caben 4 fichas de un tiempo."),
            ("No diferencia la sección A de la sección B en la estructura binaria", "Dificultad para estructurar formas musicales contrastantes", "Indique que la parte A use ritmos de tambora y la parte B use acentos de chasquidos o maracas."),
            ("Confunde la duración de la blanca (2 tiempos) con la negra (1 tiempo)", "Errores de equivalencia en el valor de las figuras", "Haga dar dos pasos continuos para la blanca y un golpe seco con las palmas para la negra."),
        ],
        "entorno": [
            "Los ritmos de bambucos y torbellinos compuestos por músicos tradicionales de Norte de Santander.",
            "La banda musical del colegio ensayando composiciones en 4 tiempos para las marchas cívicas de Cúcuta.",
            "El sonido rítmico regular de los trapiches paneleros en las moliendas de Los Patios.",
            "Las canciones tradicionales de cuna y coplas campesinas estructuradas en forma binaria A-B.",
        ],
        "viene": "el tema \"Patrones rítmicos\" de cuarto (secuencias numéricas progresivas, acelerando y ritardando).",
        "prepara": "el tema \"Acústica y tono\" de quinto periodo 3 (frecuencia, volumen de recipiente y escala diatónica).",
        "misiones": {},
        "juegosAula": [
            "**La caja del 4 exacto:** en parejas, colocan 4 fichas de un tiempo en una casilla de cartón combinando figuras hasta llenarla sin que sobre.",
            "**Estructura A-B en ronda:** el grupo A percute un ritmo de palmas (tema A) y el grupo B responde con un ritmo de pies (tema B).",
            "**El inspector de compases:** un niño escribe una suma de duraciones en el tablero y sus compañeros aprueban si da exactamente 4."
        ],
        "laminas": "Una lámina ilustrada con equivalencias de figuras musicales (redonda=4, blanca=2, negra=1), esquema de compás de 4/4 y estructura A-B.",
        "clases": {
            1: {"titulo": "Clase 1: la regla del 4 en el compás", "momentos": [
                (5, "**Saludo rítmico en 4.** Contar en voz alta '1, 2, 3, 4' marcando el primer tiempo con un aplauso fuerte", "hacer", "Voz y palmas", "Identificación del pulso y acento inicial", "Igual"),
                (10, "**Suma de duraciones.** Combinar fichas de negras (1), blancas (2) y corcheas (1/2) para armar compases de 4 tiempos", "hacer", "Fichas musicales, papel", "Cálculo matemático exacto del valor del compás", "Igual: taller de composición", ["guia"]),
                (10, "**Láminas de notación y compás.** Análisis visual de partituras sencillas en 4/4", "mirar", "Láminas de partitura y compases", "Reconocimiento gráfico de barras de compás y valores", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Componiendo el compás\"** en parejas", "hacer", "Ficha 1, colores", "Completar compases incompletos para que sumen 4 tiempos", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi compás suma cuatro tiempos porque puse una blanca de dos y dos negras...\"", "decir", "Partitura creada", "Sustentación matemática de la composición rítmica", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración del rigor en el cálculo rítmico", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: forma A-B y presentación de la obra", "momentos": [
                (5, "**Calentamiento en contraste.** Ejecutar un ritmo 'A' (fuerte y rápido) y cambiar a un ritmo 'B' (suave y lento) a la señal", "hacer", "Percusión corporal", "Diferenciación práctica de la forma A-B", "Igual"),
                (10, "**Composición del tema completo.** Escribir e interpretar una obra de 4 compases (2 compases para A y 2 para B)", "hacer", "Instrumentos de percusión escolares", "Creación formal, contraste e interpretación sincronizada", "Igual: ensamble creativo"),
                (10, "**Ficha 2 \"Estructura A-B\"** en parejas", "hacer", "Ficha 2, crayolas", "Diseño gráfico de la forma binaria A-B con notación", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre composición rítmica y métrica)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y percusión de ejemplos", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que arme un compás de 4 tiempos con una blanca y dos negras", "decir", "Fichas musicales, lista de cotejo", "Exactitud en la suma temporal del compás", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Componiendo el compás", "consigna": "Completa cada compás para que sume 4 tiempos", "iconos": ["iconos/1f914.svg", "iconos/270f.svg"],
             "lienzo": "Cuatro compases incompletos con blancas, negras y corcheas, y debajo de cada uno una barra de cuatro cuadritos.",
             "guion": "Recuerden cuánto vale cada figura: la blanca 2, la negra 1 y las dos corcheas juntas 1. Pintan en la barra los tiempos que ya están y dibujan los que faltan. Hay más de una respuesta, así que pida que la toquen con las palmas.",
             "clave": "Faltan 2 tiempos en el primero, 2 en el segundo, 1 en el tercero y 2 en el cuarto. Para 2 tiempos sirven una blanca, dos negras o una negra con dos corcheas."},
            {"titulo": "Estructura A-B", "consigna": "Compón dos compases para la parte A y dos distintos para la parte B", "iconos": ["iconos/1f442.svg", "iconos/270f.svg"],
             "lienzo": "Cuatro compases vacíos, dos para la parte A y dos para la parte B, con los tiempos 1, 2, 3 y 4 marcados debajo.",
             "guion": "Prueben primero con las palmas y solo después lo escriben. Pregunte: \"¿En qué se nota que empezó la parte B?\" Puede cambiar la rapidez, el instrumento o las figuras. Al final cada pareja toca su pieza en el orden A, B, A.",
             "clave": "Cada compás suma 4 tiempos y la parte B suena distinta de la A. Escuche si el niño puede decir qué cambió."},
        ],
        "decir": {"titulo": "Mi obra rítmica A-B", "consigna": "Presenta tu composición a tu compañero, interpreten juntos los 4 compases y expliquen la suma.", "iconos": ["iconos/composicion-ritmica.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi composición está en compás de cuatro tiempos y tiene forma binaria A-B.\"", "\"En el primer compás sumé dos negras y una blanca para dar cuatro tiempos exactos.\"", "\"El tema A es enérgico en la tambora y el tema B es suave en las maracas.\""],
                  "turnos": "Un niño lee y percute los compases del tema A mientras su compañero interpreta el tema B y verifica las sumas, y luego cambian.",
                  "docente": "Evalúe la terminología musical y matemática: composición, compás, forma A-B, suma de duraciones y notación."},
        "prueba": {"intro": "Goma nos invita a componer y analizar la música, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("En un compás de 4 tiempos ya hay una blanca y una negra. ¿Cuántos tiempos faltan?", ["2", "1", "3"], 2, "texto"),
                       ("¿Cuál grupo completa un compás de 4 tiempos?", ["dos blancas", "dos negras", "una blanca"], 1, "texto"),
                       ("¿Cómo es una pieza de forma A-B?", ["tiene una sola parte", "tiene dos partes iguales", "tiene dos partes distintas"], 3, "texto"),
                       ("¿Cuánto duran dos corcheas juntas?", ["lo mismo que una negra", "lo mismo que una blanca", "lo mismo que una redonda"], 1, "texto"),
                       ("¿Cuál figura llena sola un compás de 4 tiempos?", [("iconos/nota-blanca.svg", "blanca"), ("iconos/nota-negra.svg", "negra"), ("iconos/nota-redonda.svg", "redonda")], 3, "dibujo"),
                       ("¿Qué hacemos antes de tocar nuestra composición?", ["borrar la mitad", "revisar que cada compás esté completo", "subir el volumen"], 2, "texto"),
                   ],
                   "hacer": "Pida al estudiante que dibuje un compás de 4 tiempos utilizando una blanca (2) y dos negras (1+1) y percuta el ritmo.",
                   "observar": ["1 · Escribe figuras musicales reconocibles", "2 · Suma exactamente 4 tiempos en la casilla", "3 · Percute con precisión la duración de cada figura"],
                   "sinProyector": "Dibuje una casilla de compás en el tablero con la regla de suma '2 + 1 + 1 = 4'."},
        "caritas": [("¿Cada uno de mis compases suma 4 tiempos?", "iconos/compas-4.svg"), ("¿Se nota la diferencia entre la parte A y la parte B?", "iconos/forma-ab.svg"), ("¿Tocamos bien juntos?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos composiciones rítmicas en compás de 4 tiempos y estructuramos piezas musicales en forma binaria A-B.",
                 "palabras": [("composición", "iconos/composicion-ritmica.svg"), ("compás", "iconos/compas-4.svg"), ("notación", "iconos/partitura-grafica.svg")],
                 "invitacion": "Inventen en casa un patrón rítmico en 4 tiempos dando 4 golpes en la mesa (ej. 1 fuerte, 3 suaves) y repítanlo juntos."}
    },
    # ------------------------------------------------------------------ 3. Montaje dancístico
    {
        "id": "montaje", "unidad": "u3", "territorio": "Goma, periodo 2 · Coreografía y geometría posicional en Norte de Santander", "nombre": "Montaje dancístico", "titulo": "Formaciones dancísticas, rotación de bloques y geometría posicional",
        "objetivo": "que el niño coordine y diseñe un montaje dancístico colectivo con esquemas de escenario dibujados para estructurar partes, ritmos, formaciones (filas, círculos, bloques) y transformaciones en el plano.",
        "palabras": [
            ("montaje dancístico", "iconos/1f483.svg", "Organización integral de una puesta en escena de danza con música, formaciones y pasos"),
            ("formación en bloque", "iconos/formacion-bloque.svg", "Disposición geométrica del grupo en filas y columnas ordenadas en el escenario"),
            ("rotación de bloque", "iconos/rotacion-bloque.svg", "Giro conjunto del grupo completo manteniendo su forma geométrica original"),
            ("geometría posicional", "iconos/posiciones.svg", "Ubicación de cada bailarín en coordenadas del plano del escenario"),
            ("transición coreográfica", "iconos/transicion.svg", "Desplazamiento fluido de una formación geométrica a otra durante la danza"),
        ],
        "frases": [
            "\"El grupo comienza en formación de círculo y en la transición pasa a un bloque rectangular ordenado.\"",
            "\"Realizamos una rotación de bloque de noventa grados a la derecha sin romper las filas ni las columnas.\"",
            "\"Cada bailarín ocupa un punto exacto en la geometría posicional del escenario de Norte de Santander.\"",
            "\"Sincronizamos los cambios de formación con las variaciones del ritmo de la música regional.\"",
        ],
        "errores": [
            ("Pierde la distancia entre compañeros al hacer la rotación de bloque", "Dificultad para mantener la geometría posicional en movimiento", "Haga que se tomen de los brazos extendidos antes de girar para sentir la conservación del bloque."),
            ("Confunde una formación en fila (una sola línea horizontal) con un bloque (matriz de filas y columnas)", "Imprecisión en los conceptos espaciales", "Dibuje en el piso una cuadrícula: una fila es una línea de casillas; un bloque ocupa varias celdas."),
            ("Realiza la transición de manera apresurada o fuera de tiempo respecto a la música", "Desconexión entre el movimiento dancístico y la métrica musical", "Cuente en voz alta '1, 2, 3, 4' durante el desplazamiento para que la transición dure exactamente 4 compases."),
        ],
        "entorno": [
            "Los grupos folclóricos representativos de Cúcuta y Pamplona realizando montajes en plazas públicas.",
            "Las formaciones geométricas de las bandas de marcha en el estadio y calles de Los Patios.",
            "Los bailes tradicionales, como el bambuco, que requieren precisión en las figuras de escenario.",
            "Las bandadas de garzas que vuelan en formación geométrica sobre los ríos del Catatumbo.",
        ],
        "viene": "el tema \"Expresión y simetría\" de cuarto (espejo corporal, simetría axial, traslaciones y rotaciones).",
        "prepara": "el tema \"Plano y escenografía\" de quinto periodo 4 (coordenadas cartesianas y localización escénica).",
        "misiones": {},
        "juegosAula": [
            "**El bloque giratorio:** 4 niños forman un cuadrado (bloque 2x2) y giran 90 grados a la voz del docente manteniendo la forma.",
            "**Transición relámpago:** al oír el silbato cambian rápidamente de formación en círculo a formación en fila recta.",
            "**Directores de escenario:** un estudiante dibuja una formación en el tablero y el grupo la recrea en el aula en 5 segundos."
        ],
        "laminas": "Una lámina ilustrada con planos de escenario, formaciones dancísticas (líneas, círculos, bloques) y diagramas de rotación espacial.",
        "clases": {
            1: {"titulo": "Clase 1: formaciones y geometría en la danza", "momentos": [
                (5, "**Saludo de posiciones.** Ubicarse en el aula según las coordenadas que indique el docente", "hacer", "Cuerpo y espacio libre", "Ubicación rápida en la geometría del plano", "Igual"),
                (10, "**Exploración de formaciones.** Construir en grupos formaciones en círculo, fila recta y bloque rectangular", "hacer", "Cuerpo, marcas en piso", "Conservación de distancias y de líneas rectas", "Igual: taller coreográfico", ["guia"]),
                (10, "**Láminas de planimetría.** Analizar diagramas visuales de montajes dancísticos y transiciones", "mirar", "Láminas de formaciones y escenarios", "Reconocimiento gráfico de formaciones y trayectorias", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Formaciones en el plano\"** en parejas", "hacer", "Ficha 1, colores", "Dibujar la ubicación de los bailarines en formaciones geométricas", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Nuestra formación es un bloque porque nos organizamos en dos filas y tres columnas...\"", "decir", "Plano dibujado", "Explicación verbal de la geometría posicional", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la disciplina espacial y el trabajo colectivo", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: rotaciones, montaje y el reto", "momentos": [
                (5, "**Calentamiento de rotación de bloque.** Girar en grupo 90 y 180 grados manteniendo la estructura de bloque", "hacer", "Espacio amplio", "Dominio kinestésico de la rotación conjunta", "Igual"),
                (10, "**Ensayo del montaje dancístico.** Ejecutar una secuencia corta con música folclórica incorporando 2 formaciones y 1 transición", "hacer", "Música folclórica regional", "Sincronía entre ritmo, pasos y cambios de formación", "Igual: ensayo general"),
                (10, "**Ficha 2 \"Rotación y transición\"** en parejas", "hacer", "Ficha 2, crayolas", "Trazar el movimiento de rotación de un bloque en el plano", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre montaje dancístico y geometría posicional)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración en escenario", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al grupo de 4 niños que ejecute una formación en bloque y rote 90 grados a la derecha", "decir", "Espacio de aula, lista de cotejo", "Mantenimiento exacto de la forma y sincronía en el giro", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Formaciones en el plano", "consigna": "Ubica 6 bailarines en línea en el escenario 1 y 6 en bloque en el escenario 2", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Dos escenarios vistos desde arriba con puntos de guía: uno dice «6 en línea» y el otro «6 en bloque».",
             "guion": "Explique que el escenario se ve desde arriba y que cada bailarín es un círculo sobre un punto. Pregunte cuántas filas y cuántas columnas tendrá el bloque. Después hagan las dos formaciones en el patio.",
             "clave": "En el escenario 1 hay seis bailarines seguidos en una misma línea. En el 2 están en dos filas de tres o en tres filas de dos, sin huecos."},
            {"titulo": "Rotación y transición", "consigna": "Escribe dónde queda cada bailarín cuando el bloque gira un cuarto de vuelta a la derecha", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Seis bailarines en dos filas, A B C y D E F, una flecha que gira 90 grados y un escenario con puntos para ubicarlos después del giro.",
             "guion": "Háganlo primero con seis niños que tengan un letrero de la A a la F. Pregunte: \"¿Quién queda en la esquina donde estaba C? ¿Siguen juntos los mismos vecinos?\" Si giran la hoja hacia la derecha, pueden comprobar la respuesta.",
             "clave": "Quedan tres filas de dos: D A, E B y F C, de arriba abajo. Nadie cambia de vecino, porque gira todo el bloque."},
        ],
        "decir": {"titulo": "Nuestro montaje dancístico", "consigna": "Muestra el plano de tu montaje a tus compañeros y explícales las formaciones y transiciones de la obra.", "iconos": ["iconos/formacion-bloque.svg", "iconos/1f91d.svg"],
                  "frases": ["\"En nuestro montaje dancístico pasamos de una formación en círculo a un bloque rectangular.\"", "\"Realizamos una rotación de bloque en el centro del escenario manteniendo la distancia.\"", "\"La transición duró exactamente cuatro compases sincronizados con la música folclórica.\""],
                  "turnos": "Un niño explica la primera formación y la transición mientras su compañero demuestra la rotación del bloque en el escenario, y luego intercambian.",
                  "docente": "Evalúe el lenguaje corporal y espacial: montaje dancístico, formación en bloque, rotación, geometría posicional y transición."},
        "prueba": {"intro": "Goma nos invita a crear y organizar montajes dancísticos, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("¿Cuál dibujo muestra una formación en bloque?", [("iconos/formacion-fila.svg", "fila"), ("iconos/formacion-bloque.svg", "bloque"), ("iconos/formacion-circulo.svg", "círculo")], 2, "dibujo"),
                       ("El bloque tiene 3 filas de 4 bailarines. ¿Cuántos son?", ["7", "16", "12"], 3, "texto"),
                       ("Cuando un bloque gira completo, ¿qué se conserva?", ["las filas y las columnas", "el lado hacia donde miran", "la pared que tienen de frente"], 1, "texto"),
                       ("¿Cómo se llama pasar de una formación a otra sin dejar de bailar?", ["pausa", "transición", "ensayo"], 2, "texto"),
                       ("¿Qué es girar 90 grados a la derecha?", ["dar un cuarto de vuelta", "dar media vuelta", "dar la vuelta completa"], 1, "texto"),
                       ("¿Para qué se dibuja el plano del escenario?", ["para decorar el programa", "para contar los aplausos", "para saber en dónde va cada bailarín"], 3, "texto"),
                   ],
                   "hacer": "Pida al grupo de 4 niños que dibuje una formación en bloque en el tablero y luego se ubique en ella en el escenario.",
                   "observar": ["1 · Dibuja el diagrama de bloque correctamente", "2 · Ocupa la posición asignada en el espacio real", "3 · Mantiene la alineación y postura corporal adecuada"],
                   "sinProyector": "Dibuje un plano de escenario con cuadrícula en el tablero para indicar las posiciones de bloque."},
        "caritas": [("¿Encuentro mi puesto en la línea y en el bloque?", "iconos/formacion-bloque.svg"), ("¿Pude girar con el grupo sin perder mi puesto?", "iconos/rotacion-bloque.svg"), ("¿Estuve pendiente de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Organizamos montajes dancísticos colectivos, exploramos formaciones en bloque y practicamos rotaciones en el plano.",
                 "palabras": [("montaje", "iconos/1f483.svg"), ("bloque", "iconos/formacion-bloque.svg"), ("rotación", "iconos/rotacion-bloque.svg")],
                 "invitacion": "Organicen en casa una pequeña coreografía familiar caminando en fila y cambiando a formar un cuadrado al ritmo de una canción."}
    },
    # ------------------------------------------------------------------ 4. Libretos y comedia
    {
        "id": "libretos", "unidad": "u4", "territorio": "Goma, periodo 2 · Teatro costumbrista y comedia en Norte de Santander", "nombre": "Libretos y comedia", "titulo": "Estructura dramática, acotaciones y tiempo cómico",
        "objetivo": "que el niño redacte e interprete libretos teatrales breves incorporando elementos de comedia costumbrista de la región, respetando acotaciones formales, diálogos y el tiempo cómico de intervención.",
        "palabras": [
            ("libreto teatral", "iconos/libreto.svg", "Texto escrito con diálogos y acotaciones que guía la representación de una obra"),
            ("acotaciones escénicas", "iconos/acotacion.svg", "Indicaciones entre paréntesis sobre gestos, movimientos y entradas de los personajes"),
            ("comedia costumbrista", "iconos/1f3ad.svg", "Obra teatral humorística inspirada en las costumbres y situaciones cotidianas regionales"),
            ("tiempo cómico", "iconos/pausa-comica.svg", "Manejo preciso de la pausa y el ritmo verbal para generar el efecto humorístico"),
            ("diálogo dramático", "iconos/dialogo.svg", "Intercambio de frases habladas entre dos o más personajes en el escenario"),
        ],
        "frases": [
            "\"En las acotaciones escribimos entre paréntesis si el personaje dice su frase riendo o caminando despacio.\"",
            "\"La comedia costumbrista recrea con gracia un día de mercado o una venta de arepas en Pamplona.\"",
            "\"El tiempo cómico requiere hacer una pequeña pausa estratégica justo antes del remate de la frase jocosa.\"",
            "\"Respetamos la estructura del libreto indicando claramente el nombre de cada personaje antes de su diálogo.\"",
        ],
        "errores": [
            ("Lee en voz alta las acotaciones que están entre paréntesis durante la actuación", "Confusión entre el texto dialogado y la indicación de dirección", "Explique que el paréntesis es una 'instrucción secreta' para el cuerpo, no se pronuncia."),
            ("Habla al mismo tiempo que el compañero perdiendo el tiempo cómico", "Falta de escucha dramática y ritmo en los diálogos", "Practique la regla del 'semáforo': uno habla mientras el otro escucha atento antes de responder."),
            ("Escribe el libreto como un cuento continuo sin separar nombres de personajes ni acotaciones", "Desconocimiento del formato formal del texto dramático", "Muestre un modelo impreso: Nombre en mayúscula, dos puntos, acotación entre paréntesis y diálogo."),
        ],
        "entorno": [
            "Las anécdotas jocosas y dichos populares en los mercados tradicionales de Cúcuta y Los Patios.",
            "Las obras teatrales costumbristas presentadas en la Casa de la Cultura de Pamplona.",
            "La calidez y gracia en la manera de hablar de los habitantes de los pueblos de Norte de Santander.",
            "Las historias divertidas sobre los viajes en chiva o buseta entre los municipios de la región.",
        ],
        "viene": "el tema \"Mitos en el escenario\" de cuarto (teatro foro, dilemas escénicos y leyendas regionales).",
        "prepara": "el tema \"Muestra interactiva\" de quinto periodo 4 (galería de trabajos, fichas técnicas de autor y portafolio final).",
        "misiones": {},
        "juegosAula": [
            "**La estatua de la acotación:** el docente lee una acotación (ej. 'sorprendido tomando café') y los niños la interpretan con el cuerpo.",
            "**El remate cómico:** en parejas, uno dice una frase cotidiana y el otro responde con un remate divertido haciendo la pausa adecuada.",
            "**Lectura dramatizada a dos voces:** leen un libreto corto respetando los turnos de diálogo y aplicando las instrucciones entre paréntesis."
        ],
        "laminas": "Una lámina ilustrada con la estructura de un libreto teatral (personaje, acotación, diálogo), escenas de comedia costumbrista y gestualidad cómico-teatral.",
        "clases": {
            1: {"titulo": "Clase 1: el formato del libreto teatral", "momentos": [
                (5, "**Saludo con gestos cómicos.** Saludar imitando la caminata o risa exagerada de un personaje de comedia", "hacer", "Rostro y voz", "Activación del registro humorístico", "Igual"),
                (10, "**Redacción del libreto.** Escribir en parejas una escena corta de 4 parlamentos con nombres de personaje y acotaciones", "hacer", "Hojas, lápices", "Uso correcto del formato formal de libreto teatral", "Igual: taller de dramaturgia", ["guia"]),
                (10, "**Láminas de libreto y acotaciones.** Analizar un ejemplo de libreto costumbrista identificando las acotaciones", "mirar", "Láminas de libretos y teatro", "Reconocimiento gráfico de la estructura dramática", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Escribiendo acotaciones\"** en parejas", "hacer", "Ficha 1, colores", "Completar acotaciones entre paréntesis para guiar a los actores", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Escribí esta acotación para que el personaje exprese sorpresa antes de responder...\"", "decir", "Libreto escrito", "Explicación verbal del rol de las acotaciones", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la precisión formal y la creatividad literaria", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: comedia costumbrista y el reto", "momentos": [
                (5, "**Ejercicio de tiempo cómico.** Ensayar una frase graciosa probando diferentes pausas antes de la última palabra", "hacer", "Voz y pausas", "Dominio del tiempo cómico y el remate", "Igual"),
                (10, "**Interpretación de la comedia.** Presentar en el escenario la escena costumbrista escrita utilizando utilería sencilla", "hacer", "Vestuario sencillo, utilería", "Expresividad, respeto por las acotaciones y sincronía en los diálogos", "Igual: función teatral"),
                (10, "**Ficha 2 \"La escena cómica\"** en parejas", "hacer", "Ficha 2, crayolas", "Ilustración de la escena cómica y sus momentos de pausa", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre libretos, comedia y acotaciones)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y dramatización de ejemplos", ["prueba"]),
                (5, "**Observación de hacer.** Pedir a la pareja que lea un diálogo del libreto aplicando la acotación indicada sin pronunciarla", "decir", "Libreto de aula, lista de cotejo", "Respeto por la acotación gestual y fluidez en el diálogo", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Escribiendo acotaciones", "consigna": "Escribe en cada paréntesis qué hace o cómo habla el personaje", "iconos": ["iconos/1f4d6.svg", "iconos/270f.svg"],
             "lienzo": "Un diálogo entre Doña Rosa y Don Luis sobre unas arepas quemadas, con un paréntesis vacío antes de cada parlamento.",
             "guion": "Lean el diálogo dos veces, una con voz plana y otra actuada, y pregunte qué cambió. Explique que la acotación no se dice en voz alta, sino que le cuenta al actor qué hacer. Pueden empezar con palabras como asustada, riéndose o señalando la estufa.",
             "clave": "Hay tres acotaciones cortas que se pueden actuar, por ejemplo: (corriendo hacia la estufa), (mostrando la bolsa del pan) y (secándose las manos y sonriendo)."},
            {"titulo": "La escena cómica", "consigna": "Marca dónde harías la pausa para que dé más risa y dibuja el final", "iconos": ["iconos/1f5e3.svg", "iconos/270f.svg"],
             "lienzo": "Un chiste corto sobre un perro, con tres casillas de «pausa» entre las frases, y un cuadro vacío que dice «El final cómico».",
             "guion": "En parejas, lean el chiste tres veces y cambien la pausa de lugar cada vez. Pregunte: \"¿En cuál se rieron más? ¿Por qué creen que pasa?\" Una buena pausa hace que el público espere y se imagine otra cosa.",
             "clave": "La que mejor funciona es la tercera, justo antes de «Es que ese no es mi perro». Se acepta otra si la pareja puede explicar por qué le dio más risa."},
        ],
        "decir": {"titulo": "Nuestra comedia costumbrista", "consigna": "Lee tu libreto con tu compañero e interpreten la escena cómico-costumbrista ante el grupo.", "iconos": ["iconos/libreto.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Escribimos un libreto de comedia costumbrista inspirado en el mercado de Pamplona.\"", "\"Las acotaciones entre paréntesis nos indicaron cómo movernos sin necesidad de leerlas en voz alta.\"", "\"Manejamos el tiempo cómico haciendo una pausa justa antes de decir el remate gracioso.\""],
                  "turnos": "Un estudiante interpreta al personaje A siguiendo las acotaciones mientras su compañero responde como personaje B con el tiempo cómico, y luego intercambian.",
                  "docente": "Evalúe los términos teatrales: libreto teatral, acotaciones escénicas, comedia costumbrista, tiempo cómico y diálogo."},
        "prueba": {"intro": "Goma nos invita a escribir y actuar en la comedia teatral, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("En un libreto, ¿qué va entre paréntesis?", ["el nombre del público", "las indicaciones de gestos y movimientos", "el precio de la entrada"], 2, "texto"),
                       ("¿Cuál de estas es una acotación?", ["(entra corriendo)", "¡Buenos días, vecina!", "ANA:"], 1, "texto"),
                       ("¿Para qué sirve la pausa antes de terminar el chiste?", ["para tomar agua", "para cambiar de vestido", "para que el final sorprenda"], 3, "texto"),
                       ("¿De qué trata una comedia costumbrista?", ["de viajes al espacio", "de la vida diaria, con humor", "de guerras antiguas"], 2, "texto"),
                       ("¿Cómo se sabe quién habla en un libreto?", ["por el nombre escrito antes de la frase", "por el color de la hoja", "por el número de la página"], 1, "texto"),
                       ("¿Qué es un diálogo?", ["lo que piensa el público", "la música de la obra", "lo que se dicen dos o más personajes"], 3, "texto"),
                   ],
                   "hacer": "Pida a la pareja que represente dos líneas de diálogo de su libreto, haciendo la pausa de tiempo cómico antes del remate.",
                   "observar": ["1 · Respeta los turnos de palabra del diálogo", "2 · Aplica la acotación corporal sin leerla en voz alta", "3 · Realiza la pausa de tiempo cómico de manera efectiva"],
                   "sinProyector": "Escriba un fragmento de libreto corto en el tablero mostrando las acotaciones entre paréntesis."},
        "caritas": [("¿Mis acotaciones dicen qué hacer y cómo hablar?", "iconos/acotacion.svg"), ("¿Usé una pausa para que diera más risa?", "iconos/pausa-comica.svg"), ("¿Trabajé con gusto con mi pareja?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Escribimos libretos teatrales con acotaciones formales e interpretamos escenas de comedia costumbrista.",
                 "palabras": [("libreto", "iconos/libreto.svg"), ("comedia", "iconos/1f3ad.svg"), ("acotación", "iconos/acotacion.svg")],
                 "invitacion": "Representen en casa un momento divertido del día usando acotaciones exageradas (ej. poner cara de asombro) para hacer reír a la familia."}
    },
]

# Temas: u1: escala, u2: composicion, u3: montaje, u4: libretos
# Codepoints: 1f3a8, 1f4c0, 1f50e, 1f4cb, 1f3b6, 1f3bc, 1f3b5, 1f550, 270f, 1f483, 1f5fa, 1f574, 1f4d6, 1f3ad, 1f3a4, 1f91d, 1f58d, 1f33b, 1f941, 1f3db, circulo, cuadrado, triangulo, rectangulo

import pathlib as _pl  # noqa: E402
import runpy as _rp  # noqa: E402

TEMAS += _rp.run_path(str(_pl.Path(__file__).with_name("artistica-5-b.py")))["TEMAS"]
