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
        "objetivo": "que el niño amplíe o reduzca ilustraciones en el Lienzo Digital o en papel utilizando el método de cuadrícula y manteniendo las proporciones matemáticas de la imagen original.",
        "palabras": [
            ("dibujo a escala", "iconos/1f3a8.svg", "Reproducción de una imagen modificando su tamaño sin alterar sus proporciones"),
            ("red de cuadrícula", "iconos/rectangulo.svg", "Malla de cuadrados iguales que ayuda a ubicar los trazos casilla por casilla"),
            ("factor de escala", "iconos/1f4c0.svg", "Relación matemática de ampliación o reducción entre la copia y el original"),
            ("proporción visual", "iconos/1f50e.svg", "Equilibrio entre las medidas de las partes y el todo de la figura"),
            ("coordenadas de casilla", "iconos/1f4cb.svg", "Ubicación exacta de un trazo usando filas y columnas en la cuadrícula"),
        ],
        "frases": [
            "\"Si la cuadrícula del papel es el doble de grande que la guía, estamos haciendo una ampliación a escala dos a uno.\"",
            "\"Observamos la casilla B3 de la guía e imitamos exactamente la línea que pasa por ese cuadrito.\"",
            "\"Mantener la proporción significa que la cabeza de la figura no quede gigante respecto al cuerpo al ampliar.\"",
            "\"Contamos los cuadros de ancho y alto antes de trazar para asegurar la escala correcta en el Lienzo Digital.\"",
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
            {"titulo": "Ampliando la obra", "consigna": "Dibuja en la cuadrícula grande la figura de la casona observando detenidamente lo que hay en cada casilla", "iconos": ["iconos/1f3a8.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/rectangulo.svg", "modelo original 1:1"), ("iconos/1f3a8.svg", "cuadrícula ampliación 2:1")]}],
             "guion": "\"Cuenten las casillas de izquierda a derecha, de modo que si la línea pasa por la esquina superior de la casilla B2, en la cuadrícula grande pase exactamente igual.\"",
             "clave": "Ampliación proporcionada y exacta de la figura siguiendo la retícula."},
            {"titulo": "Reducción a escala", "consigna": "Traslada la ilustración de la vasija indígena a la cuadrícula pequeña reduciendo su tamaño sin deformarla", "iconos": ["iconos/1f50e.svg", "iconos/1f4cb.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3a8.svg", "cuadrícula modelo"), ("iconos/rectangulo.svg", "cuadrícula pequeña 1:2")]}],
             "guion": "\"Observen cómo los detalles se hacen más compactos en la cuadrícula pequeña manteniendo la misma forma original.\"",
             "clave": "Reducción precisa y proporcionada respetando las coordenadas de la cuadrícula."},
        ],
        "decir": {"titulo": "Mi dibujo a escala", "consigna": "Muestra tu ampliación a tu compañero y explícale cómo usaste las casillas para no deformar la figura.", "iconos": ["iconos/1f3a8.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Usé una cuadrícula a escala dos a uno para ampliar la imagen original.\"", "\"Cada trazo lo copié respetando la coordenada de la fila y la columna.\"", "\"La figura no se deformó porque mantuve la proporción matemática en todas las casillas.\""],
                  "turnos": "Un estudiante señala tres casillas clave de su ampliación mientras su compañero las compara con el modelo original, y luego intercambian.",
                  "docente": "Promueva el lenguaje técnico: dibujo a escala, cuadrícula, ampliación, reducción, proporción y coordenadas."},
        "prueba": {"intro": "Goma nos invita a explorar el dibujo a escala y la proporción en esta prueba que evalúa el uso de la cuadrícula e integra lo aprendido en cuarto, mientras el docente lee cada ítem dos veces.",
                   "items": [
                       ("Encierra la red de cuadrícula usada para trasladar y ampliar ilustraciones casilla por casilla", [("iconos/rectangulo.svg", "red de cuadrícula"), ("iconos/1f58d.svg", "puntos dispersos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la paleta artística usada para dar matices y color a la obra dibujada a escala", [("iconos/1f3a8.svg", "paleta cromática"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la lupa que representa el análisis detallado de las proporciones en cada casilla", [("iconos/1f50e.svg", "lupa proporción"), ("iconos/1f3b6.svg", "notas"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la tabla de coordenadas usada para ubicar filas y columnas en la retícula", [("iconos/1f4cb.svg", "coordenadas cuadrícula"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra la regla graduada empleada para trazar casillas de cuadrícula rectas y precisas", [("iconos/270f.svg", "lápiz y regla"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra la representación de una edificación colonial dibujada con proporción a escala", [("iconos/1f3db.svg", "casona a escala"), ("iconos/1f550.svg", "reloj"), ("iconos/1f3ad.svg", "máscara")], 1),
                   ],
                   "hacer": "Pida al estudiante que dibuje una pequeña retícula de 2x2 casillas y traslade una diagonal desde la casilla superior izquierda.",
                   "observar": ["1 · Traza la cuadrícula con líneas rectas bien definidas", "2 · Identifica correctamente las casillas por su posición", "3 · Traslada la diagonal manteniendo la ubicación exacta"],
                   "sinProyector": "Dibuje dos cuadrículas en el tablero (una pequeña y una grande) y demuestre el traslado de un trazo simple."},
        "caritas": [("¿Utilicé la cuadrícula para ampliar o reducir figuras con precisión?", "iconos/rectangulo.svg"), ("¿Mantuve la proporción sin deformar la imagen original?", "iconos/1f50e.svg"), ("¿Compartí métodos de conteo y trazado con mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Dibujamos ilustraciones a escala utilizando redes de cuadrícula para ampliar y reducir con proporción exacta.",
                 "palabras": [("escala", "iconos/1f3a8.svg"), ("cuadrícula", "iconos/rectangulo.svg"), ("proporción", "iconos/1f50e.svg")],
                 "invitacion": "Busquen en periódicos o revistas un dibujo pequeño e intenten ampliarlo en una hoja cuadriculada contando casillas junto al niño."}
    },
    # ------------------------------------------------------------------ 2. Composición rítmica
    {
        "id": "composicion", "unidad": "u2", "nombre": "Composición rítmica", "titulo": "Métrica, compás de 4 tiempos y forma musical A-B",
        "objetivo": "que el niño componga una estructura musical breve en la Banda de Goma o en notación gráfica, creando un tema propio que cumpla la regla de suma estricta de 4 tiempos por compás en forma binaria (A-B).",
        "palabras": [
            ("composición rítmica", "iconos/1f3b6.svg", "Creación de una pieza musical propia organizando ritmos y duraciones"),
            ("compás de 4 tiempos", "iconos/1f3bc.svg", "Unidad de medida musical que debe sumar exactamente 4 tiempos en cada casilla"),
            ("forma binaria A-B", "iconos/1f3b5.svg", "Estructura musical dividida en dos secciones diferentes que se complementan"),
            ("suma de duraciones", "iconos/1f550.svg", "Cálculo matemático donde la redonda vale 4, la negra 1 y las corcheas 1/2"),
            ("notación gráfica", "iconos/270f.svg", "Escritura visual de símbolos o figuras musicales sobre el papel pautado"),
        ],
        "frases": [
            "\"En el compás de cuatro cuartos, las figuras de cada casilla deben sumar exactamente cuatro tiempos.\"",
            "\"La sección A de nuestra composición será alegre y rápida, y la sección B será más pausada y suave.\"",
            "\"Una negra vale un tiempo y una blanca dos: al juntarlas en un compás ya tenemos tres tiempos creados.\"",
            "\"Revisamos matemáticamente cada compás en la Banda de Goma antes de interpretar nuestra obra rítmica.\"",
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
            {"titulo": "Componiendo el compás", "consigna": "Dibuja en cada casilla la figura musical que falta para que el compás sume exactamente 4 tiempos", "iconos": ["iconos/1f3bc.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3b5.svg", "blanca (2 tiempos) + ?"), ("iconos/1f3b6.svg", "dos negras (1+1) + ?")]}],
             "guion": "\"Recuerden que la blanca vale 2 y la negra vale 1, y completen cada casilla hasta llegar a 4 exactos.\"",
             "clave": "Resolución matemática correcta de las sumas de tiempo por compás."},
            {"titulo": "Estructura A-B", "consigna": "Escribe los ritmos de la sección A con color azul y los del tema contrastante B con color verde", "iconos": ["iconos/1f3b5.svg", "iconos/1f550.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3bc.svg", "Sección A (compases 1-2)"), ("iconos/1f3b6.svg", "Sección B (compases 3-4)")]}],
             "guion": "\"La parte A debe sonar diferente a la parte B para que tengamos una verdadera forma binaria.\"",
             "clave": "Diferenciación clara de secciones y notación correcta en 4 tiempos."},
        ],
        "decir": {"titulo": "Mi obra rítmica A-B", "consigna": "Presenta tu composición a tu compañero, interpreten juntos los 4 compases y expliquen la suma.", "iconos": ["iconos/1f3b6.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi composición está en compás de cuatro tiempos y tiene forma binaria A-B.\"", "\"En el primer compás sumé dos negras y una blanca para dar cuatro tiempos exactos.\"", "\"El tema A es enérgico en la tambora y el tema B es suave en las maracas.\""],
                  "turnos": "Un niño lee y percute los compases del tema A mientras su compañero interpreta el tema B y verifica las sumas, y luego cambian.",
                  "docente": "Evalúe la terminología musical y matemática: composición, compás, forma A-B, suma de duraciones y notación."},
        "prueba": {"intro": "Goma nos invita a componer y analizar la música, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra la notación en compás de cuatro tiempos donde las figuras suman exactamente cuatro", [("iconos/1f3bc.svg", "compás de 4/4"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la figura de nota musical usada para estructurar los ritmos en la partitura", [("iconos/1f3b5.svg", "nota musical"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra las notas asociadas a la creación de composiciones rítmicas binarias", [("iconos/1f3b6.svg", "composición rítmica"), ("iconos/1f3a8.svg", "paleta"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el reloj que representa la suma exacta de duraciones de tiempo por compás", [("iconos/1f550.svg", "tiempo y duraciones"), ("iconos/1f4d6.svg", "libro"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra el instrumento de percusión usado para marcar el ritmo en el ensamble escolar", [("iconos/1f941.svg", "tambor ensamble"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra el lápiz empleado para escribir la notación gráfica sobre el papel pautado", [("iconos/270f.svg", "lápiz notación"), ("iconos/1f574.svg", "baile"), ("iconos/1f3db.svg", "edificio")], 1),
                   ],
                   "hacer": "Pida al estudiante que dibuje un compás de 4 tiempos utilizando una blanca (2) y dos negras (1+1) y percuta el ritmo.",
                   "observar": ["1 · Escribe figuras musicales reconocibles", "2 · Suma exactamente 4 tiempos en la casilla", "3 · Percute con precisión la duración de cada figura"],
                   "sinProyector": "Dibuje una casilla de compás en el tablero con la regla de suma '2 + 1 + 1 = 4'."},
        "caritas": [("¿Compuse piezas rítmicas en compás de 4 tiempos cumpliendo la regla de suma?", "iconos/1f3bc.svg"), ("¿Estructuré mi obra en forma binaria A-B con contraste?", "iconos/1f3b5.svg"), ("¿Interpreté mi composición con precisión junto a mi equipo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos composiciones rítmicas en compás de 4 tiempos y estructuramos piezas musicales en forma binaria A-B.",
                 "palabras": [("composición", "iconos/1f3b6.svg"), ("compás", "iconos/1f3bc.svg"), ("notación", "iconos/270f.svg")],
                 "invitacion": "Inventen en casa un patrón rítmico en 4 tiempos dando 4 golpes en la mesa (ej. 1 fuerte, 3 suaves) y repítanlo juntos."}
    },
    # ------------------------------------------------------------------ 3. Montaje dancístico
    {
        "id": "montaje", "unidad": "u3", "territorio": "Goma, periodo 2 · Coreografía y geometría posicional en Norte de Santander", "nombre": "Montaje dancístico", "titulo": "Formaciones dancísticas, rotación de bloques y geometría posicional",
        "objetivo": "que el niño coordine y diseñe un montaje dancístico colectivo utilizando el simulador coreográfico o esquemas de escenario para estructurar partes, ritmos, formaciones (filas, círculos, bloques) y transformaciones en el plano.",
        "palabras": [
            ("montaje dancístico", "iconos/1f483.svg", "Organización integral de una puesta en escena de danza con música, formaciones y pasos"),
            ("formación en bloque", "iconos/cuadrado.svg", "Disposición geométrica del grupo en filas y columnas ordenadas en el escenario"),
            ("rotación de bloque", "iconos/circulo.svg", "Giro conjunto del grupo completo manteniendo su forma geométrica original"),
            ("geometría posicional", "iconos/1f5fa.svg", "Ubicación de cada bailarín en coordenadas del plano del escenario"),
            ("transición coreográfica", "iconos/1f574.svg", "Desplazamiento fluido de una formación geométrica a otra durante la danza"),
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
            "Los bailes tradicionales como el bambuco sipas que requieren precisión en las figuras de escenario.",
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
                (10, "**Exploración de formaciones.** Construir en grupos formaciones en círculo, fila recta y bloque rectangular", "hacer", "Cuerpo, marcas en piso", "Conservación de distancias y líneas rectables", "Igual: taller coreográfico", ["guia"]),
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
            {"titulo": "Formaciones en el plano", "consigna": "Dibuja en el escenario 1 una formación en línea y en el escenario 2 una formación en bloque rectangular", "iconos": ["iconos/1f483.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f5fa.svg", "escenario vista superior"), ("iconos/cuadrado.svg", "bloque dancístico")]}],
             "guion": "\"Marquen con puntos la posición de cada bailarín en el escenario vistiendo la vestimenta tradicional.\"",
             "clave": "Representación adecuada de formaciones dancísticas en la vista superior del plano."},
            {"titulo": "Rotación y transición", "consigna": "Traza con flechas el camino que recorre el bloque de bailarines al rotar 90 grados en el escenario", "iconos": ["iconos/circulo.svg", "iconos/1f574.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/cuadrado.svg", "bloque posición inicial"), ("iconos/circulo.svg", "flecha de rotación 90°")]}],
             "guion": "\"Observen cómo todo el grupo gira en conjunto hacia la derecha sin desarmar las filas del bloque.\"",
             "clave": "Trazado preciso del movimiento de rotación espacial colectiva."},
        ],
        "decir": {"titulo": "Nuestro montaje dancístico", "consigna": "Muestra el plano de tu montaje a tus compañeros y explícales las formaciones y transiciones de la obra.", "iconos": ["iconos/1f483.svg", "iconos/1f91d.svg"],
                  "frases": ["\"En nuestro montaje dancístico pasamos de una formación en círculo a un bloque rectangular.\"", "\"Realizamos una rotación de bloque en el centro del escenario manteniendo la distancia.\"", "\"La transición duró exactamente cuatro compases sincronizados con la música folclórica.\""],
                  "turnos": "Un niño explica la primera formación y la transición mientras su compañero demuestra la rotación del bloque en el escenario, y luego intercambian.",
                  "docente": "Evalúe el lenguaje corporal y espacial: montaje dancístico, formación en bloque, rotación, geometría posicional y transición."},
        "prueba": {"intro": "Goma nos invita a crear y organizar montajes dancísticos, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra la vestimenta tradicional usada por las bailarinas en el montaje dancístico", [("iconos/1f483.svg", "traje dancístico"), ("iconos/1f58d.svg", "puntos"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la figura de bloque cuadrado usada como formación geométrica posicional", [("iconos/cuadrado.svg", "formación bloque"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el círculo que representa el movimiento de rotación conjunta del grupo", [("iconos/circulo.svg", "rotación grupo"), ("iconos/1f3b6.svg", "nota"), ("iconos/1f4cb.svg", "tabla")], 1),
                       ("Encierra el plano de escenario usado para diseñar las coordenadas de los bailarines", [("iconos/1f5fa.svg", "plano escenario"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra la silueta dancística en movimiento durante una transición coreográfica", [("iconos/1f574.svg", "transición dancística"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f3db.svg", "edificio")], 1),
                       ("Encierra la figura de notación musical que marca el ritmo del montaje folclórico", [("iconos/1f3b5.svg", "ritmo folclórico"), ("iconos/1f550.svg", "reloj"), ("iconos/270f.svg", "lápiz")], 1),
                   ],
                   "hacer": "Pida al grupo de 4 niños que dibuje una formación en bloque en el tablero y luego se ubique en ella en el escenario.",
                   "observar": ["1 · Dibuja el diagrama de bloque correctamente", "2 · Ocupa la posición asignada en el espacio real", "3 · Mantiene la alineación y postura corporal adecuada"],
                   "sinProyector": "Dibuje un plano de escenario con cuadrícula en el tablero para indicar las posiciones de bloque."},
        "caritas": [("¿Diseñé e interpreté montajes dancísticos con formaciones geométricas?", "iconos/1f483.svg"), ("¿Comprendí y ejecuté la rotación de bloques en el escenario?", "iconos/circulo.svg"), ("¿Sincronicé mis movimientos en equipo con respeto y precisión?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Organizamos montajes dancísticos colectivos, exploramos formaciones en bloque y practicamos rotaciones en el plano.",
                 "palabras": [("montaje", "iconos/1f483.svg"), ("bloque", "iconos/cuadrado.svg"), ("rotación", "iconos/circulo.svg")],
                 "invitacion": "Organicen en casa una pequeña coreografía familiar caminando en fila y cambiando a formar un cuadrado al ritmo de una canción."}
    },
    # ------------------------------------------------------------------ 4. Libretos y comedia
    {
        "id": "libretos", "unidad": "u4", "territorio": "Goma, periodo 2 · Teatro costumbrista y comedia en Norte de Santander", "nombre": "Libretos y comedia", "titulo": "Estructura dramática, acotaciones y tiempo cómico",
        "objetivo": "que el niño redacte e interprete libretos teatrales breves incorporando elementos de comedia costumbrista de la región, respetando acotaciones formales, diálogos y el tiempo cómico de intervención.",
        "palabras": [
            ("libreto teatral", "iconos/1f4d6.svg", "Texto escrito con diálogos y acotaciones que guía la representación de una obra"),
            ("acotaciones escénicas", "iconos/270f.svg", "Indicaciones entre paréntesis sobre gestos, movimientos y entradas de los personajes"),
            ("comedia costumbrista", "iconos/1f3ad.svg", "Obra teatral humorística inspirada en las costumbres y situaciones cotidianas regionales"),
            ("tiempo cómico", "iconos/1f550.svg", "Manejo preciso de la pausa y el ritmo verbal para generar el efecto humorístico"),
            ("diálogo dramático", "iconos/1f3a4.svg", "Intercambio de frases habladas entre dos o más personajes en el escenario"),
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
        "prepara": "el tema \"Muestra interactiva\" de quinto periodo 4 (galería virtual, fichas técnicas de autor y portafolio final).",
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
            {"titulo": "Escribiendo acotaciones", "consigna": "Escribe entre paréntesis la acotación que indica lo que debe hacer el personaje mientras habla en la comedia", "iconos": ["iconos/1f4d6.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3ad.svg", "máscara de comedia"), ("iconos/270f.svg", "acotación entre paréntesis")]}],
             "guion": "\"Recuerden que las acotaciones indican gestos o emociones, por ejemplo: (mirando la arepa con asombro).\"",
             "clave": "Redacción acertada de acotaciones gestuales en el formato teatral."},
            {"titulo": "La escena cómica", "consigna": "Ilustra el momento del remate cómico en la escena e indica el lugar de la pausa de tiempo cómico", "iconos": ["iconos/1f550.svg", "iconos/1f3a4.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3ad.svg", "diálogo personaje A"), ("iconos/1f550.svg", "pausa tiempo cómico")]}],
             "guion": "\"Dibujen la cara de risa o sorpresa de los personajes en el momento exacto del remate cómico.\"",
             "clave": "Comprensión visual y conceptual del tiempo cómico y la escena costumbrista."},
        ],
        "decir": {"titulo": "Nuestra comedia costumbrista", "consigna": "Lee tu libreto con tu compañero e interpreten la escena cómico-costumbrista ante el grupo.", "iconos": ["iconos/1f3ad.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Escribimos un libreto de comedia costumbrista inspirado en el mercado de Pamplona.\"", "\"Las acotaciones entre paréntesis nos indicaron cómo movernos sin necesidad de leerlas en voz alta.\"", "\"Manejamos el tiempo cómico haciendo una pausa justa antes de decir el remate gracioso.\""],
                  "turnos": "Un estudiante interpreta al personaje A siguiendo las acotaciones mientras su compañero responde como personaje B con el tiempo cómico, y luego intercambian.",
                  "docente": "Evalúe los términos teatrales: libreto teatral, acotaciones escénicas, comedia costumbrista, tiempo cómico y diálogo."},
        "prueba": {"intro": "Goma nos invita a escribir y actuar en la comedia teatral, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra el libro que representa la escritura del libreto teatral formal con diálogos", [("iconos/1f4d6.svg", "libreto teatral"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la máscara sonriente que caracteriza la comedia costumbrista regional", [("iconos/1f3ad.svg", "máscara comedia"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el micrófono usado para proyectar la voz en los diálogos dramáticos del escenario", [("iconos/1f3a4.svg", "micrófono diálogos"), ("iconos/1f3b6.svg", "nota"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra el reloj que representa el manejo preciso del tiempo cómico y las pausas", [("iconos/1f550.svg", "tiempo cómico"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4cb.svg", "tabla")], 1),
                       ("Encierra el lápiz empleado para redactar acotaciones entre paréntesis en el texto", [("iconos/270f.svg", "lápiz acotaciones"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra los elementos de escenografía empleados para representar la escena del pueblo", [("iconos/1f3db.svg", "escena pueblo"), ("iconos/1f574.svg", "baile"), ("iconos/1f3a8.svg", "paleta")], 1),
                   ],
                   "hacer": "Pida a la pareja que represente dos líneas de diálogo de su libreto, haciendo la pausa de tiempo cómico antes del remate.",
                   "observar": ["1 · Respeta los turnos de palabra del diálogo", "2 · Aplica la acotación corporal sin leerla en voz alta", "3 · Realiza la pausa de tiempo cómico de manera efectiva"],
                   "sinProyector": "Escriba un fragmento de libreto corto en el tablero mostrando las acotaciones entre paréntesis."},
        "caritas": [("¿Redacté e interpreté libretos respetando el formato y las acotaciones?", "iconos/1f4d6.svg"), ("¿Manejé el tiempo cómico y las pausas en la comedia costumbrista?", "iconos/1f3ad.svg"), ("¿Trabajé con entusiasmo y respeto en la interpretación en pareja?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Escribimos libretos teatrales con acotaciones formales e interpretamos escenas de comedia costumbrista.",
                 "palabras": [("libreto", "iconos/1f4d6.svg"), ("comedia", "iconos/1f3ad.svg"), ("acotación", "iconos/270f.svg")],
                 "invitacion": "Representen en casa un momento divertido del día usando acotaciones exageradas (ej. poner cara de asombro) para hacer reír a la familia."}
    },
]

# Temas: u1: escala, u2: composicion, u3: montaje, u4: libretos
# Codepoints: 1f3a8, 1f4c0, 1f50e, 1f4cb, 1f3b6, 1f3bc, 1f3b5, 1f550, 270f, 1f483, 1f5fa, 1f574, 1f4d6, 1f3ad, 1f3a4, 1f91d, 1f58d, 1f33b, 1f941, 1f3db, circulo, cuadrado, triangulo, rectangulo

import pathlib as _pl  # noqa: E402
import runpy as _rp  # noqa: E402

TEMAS += _rp.run_path(str(_pl.Path(__file__).with_name("artistica-5-b.py")))["TEMAS"]
