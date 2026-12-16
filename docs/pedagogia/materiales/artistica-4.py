# Materiales del docente de Educación Artística · Grado 4.º · Periodos 1 y 2 (El cuaderno de Goma).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3 o 4], número de la respuesta).
# Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 1"
HORA_TIPO = ("Clase de 45 minutos para cuarto grado: 5 saludo y activación sensorial · 10 vivencia práctica o exploración del lenguaje (hacer) · "
             "10 observación analítica o láminas (mirar) · 10 creación en parejas o ficha en papel · 5 decir (sustentación verbal) · "
             "5 cierre con caritas de autoevaluación. El arte en cuarto integra la perspectiva con punto de fuga central, los patrones rítmicos progresivos, "
             "la simetría axial corporal y el teatro foro sobre mitos regionales. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 1. Dibujo en perspectiva
    {
        "id": "perspectiva", "unidad": "u1", "nombre": "Dibujo en perspectiva", "titulo": "Punto de fuga, profundidad y líneas convergentes",
        "objetivo": "que el niño aplique la perspectiva con un punto de fuga central en el Lienzo Digital o en papel para representar paisajes urbanos y arquitectónicos de Pamplona y Cúcuta, reconociendo líneas convergentes y disminución proporcional.",
        "palabras": [
            ("punto de fuga", "iconos/1f3db.svg", "Punto en la línea de horizonte donde parecen juntarse todas las líneas paralelas"),
            ("líneas de fuga", "iconos/1f58d.svg", "Líneas diagonales convergentes que guían la mirada hacia el fondo del dibujo"),
            ("línea de horizonte", "iconos/1f304.svg", "Línea imaginaria a la altura de los ojos que separa el cielo de la tierra"),
            ("profundidad visual", "iconos/1f50e.svg", "Sensación de espacio tridimensional sobre una superficie plana"),
            ("disminución proporcional", "iconos/rectangulo.svg", "Reducción progresiva del tamaño de los objetos según se alejan"),
        ],
        "frases": [
            "\"Si miras la calle real de Pamplona, los bordes de los tejados y andenes parecen encontrarse a lo lejos en un solo punto.\"",
            "\"El punto de fuga se ubica justo sobre la línea de horizonte a la altura de nuestros ojos.\"",
            "\"Las casitas de bahareque se van dibujando más pequeñas a medida que se acercan al centro del paisaje.\"",
            "\"Trazamos las líneas de fuga con regla suavemente para construir la profundidad de la avenida de Cúcuta.\"",
        ],
        "errores": [
            ("Dibuja los edificios lejanos del mismo tamaño que los cercanos", "Dificultad para aplicar la disminución proporcional", "Muestre con la regla cómo la altura de los muros disminuye guiada por las líneas de fuga hacia el centro."),
            ("Ubica el punto de fuga por fuera de la línea de horizonte", "Comprensión parcial del plano espacial", "Haga trazar primero la línea de horizonte de lado a lado y marcar una 'X' clara en el centro."),
            ("Traza las líneas de fuga paralelas en lugar de convergentes", "Confusión entre el plano bidimensional y la tridimensionalidad", "Demuestre con dos lápices apoyados en la mesa cómo se unen en una punta lejana."),
        ],
        "entorno": [
            "Las calles coloniales y pasajes empedrados de la ciudad de Pamplona en Norte de Santander.",
            "La perspectiva lineal de las grandes avenidas arboladas de Cúcuta vistas desde el centro.",
            "Las vías del ferrocarril histórico y puentes de la región que parecen unirse a lo lejos.",
            "Los senderos y caminos rectos entre los frailejones del páramo de Santurbán.",
        ],
        "viene": "el tema \"Paisaje y perspectiva\" de tercero (línea de horizonte, planos cercanos/lejanos y superposición).",
        "prepara": "el tema \"Dibujo a escala\" o \"Lienzo por capas\" de quinto (cuadrícula, proporciones de ampliación/reducción y capas de profundidad).",
        "misiones": {},
        "juegosAula": [
            "**El túnel de brazos:** dos filas de niños levantan los brazos unidos al centro formando un pasillo en disminución visual hacia el fondo.",
            "**El visor de punto de fuga:** con un marco de cartón y dos hilos cruzados en el centro, observan el pasillo del colegio para hallar la convergencia.",
            "**Trazadores de horizonte:** en parejas, colocan una regla en la mitad de la hoja y trazan tres líneas que nacen del mismo punto central."
        ],
        "laminas": "Una lámina ilustrada con calles de Pamplona en perspectiva lineal, trazado de punto de fuga central y casas en disminución proporcional.",
        "clases": {
            1: {"titulo": "Clase 1: encontrando el punto de fuga", "momentos": [
                (5, "**Saludo de la mirada.** Mirar al fondo del pasillo y señalar el lugar donde las paredes parecen unirse", "hacer", "Ojos y espacio", "Comprensión intuitiva del punto de convergencia", "Igual"),
                (10, "**Trazado de la red de fuga.** Trazar la línea de horizonte y el punto central usando lápiz y regla en papel", "hacer", "Hojas, reglas, lápiz", "Precisión al unir líneas en un solo punto", "Igual: taller plástico", ["guia"]),
                (10, "**Láminas de perspectiva.** Observación de calles coloniales de Pamplona y avenidas de Cúcuta", "mirar", "Láminas de perspectiva central", "Reconocimiento gráfico de líneas convergentes", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"La calle colonial\"** en parejas", "hacer", "Ficha 1, colores", "Aplicación guiada de líneas de fuga", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Las líneas de mi dibujo convergen en el punto de fuga sobre el horizonte...\"", "decir", "Dibujo en perspectiva", "Explicación verbal de la profundidad visual", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la concentración y precisión en el trazo", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: detalles, escala y el reto", "momentos": [
                (5, "**Juego de tamaños.** Dibujar en el tablero tres ventanas: una grande cerca, una mediana y una pequeña en el punto de fuga", "hacer", "Tiza y tablero", "Asociación de tamaño y distancia visual", "Igual"),
                (10, "**Pintura del paisaje urbano.** Agregar puertas, postes y ventanas en disminución proporcional sobre las líneas de fuga", "hacer", "Crayolas, lápices de color", "Mantenimiento de la escala y profundidad", "Igual: taller cromático"),
                (10, "**Ficha 2 \"Camino en disminución\"** en parejas", "hacer", "Ficha 2, colores", "Comprobación de la perspectiva lineal", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre perspectiva y líneas de fuga)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y esquemas en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que ubique una 'X' como punto de fuga y trace dos líneas convergentes hacia ella", "decir", "Ficha de trabajo, lista de cotejo", "Trazado correcto y convergente de las líneas de fuga", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "La calle colonial", "consigna": "Con ayuda de la regla, une las esquinas de los techos y andenes con el punto de fuga central marcado en el horizonte", "iconos": ["iconos/1f3db.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3db.svg", "punto de fuga central"), ("iconos/1f304.svg", "línea de horizonte")]}],
             "guion": "\"Coloquen la regla desde el punto del centro hasta el tejado de la primera casa y tracen la línea suavemente para guiar el andén.\"",
             "clave": "Convergencia exacta de las líneas diagonales hacia el punto de fuga central."},
            {"titulo": "Camino en disminución", "consigna": "Dibuja tres árboles sobre la línea de fuga: el primero grande, el segundo mediano y el tercero muy pequeño cerca del centro", "iconos": ["iconos/rectangulo.svg", "iconos/1f50e.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/rectangulo.svg", "árbol cercano"), ("iconos/1f58d.svg", "línea de disminución")]}],
             "guion": "\"Recuerden que las cosas no cambian de tamaño real, pero al alejarse se ven más pequeñas según las líneas de fuga.\"",
             "clave": "Disminución proporcional coherente del tamaño de las figuras dibujadas."},
        ],
        "decir": {"titulo": "Mi paisaje en perspectiva", "consigna": "Muestra tu paisaje a tu compañero y explícale cómo las líneas conducen la mirada hacia el fondo.", "iconos": ["iconos/1f3db.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi punto de fuga está en el centro de la línea de horizonte.\"", "\"Las casas se hacen más pequeñas a medida que se alejan hacia el fondo.\"", "\"Usé líneas de fuga convergentes para crear la sensación de profundidad.\""],
                  "turnos": "Un niño señala el punto de fuga y las líneas convergentes de su obra mientras su compañero verifica la disminución de los objetos, y luego cambian.",
                  "docente": "Promueva el uso de términos técnicos: punto de fuga, líneas de fuga, horizonte, profundidad y disminución proporcional."},
        "prueba": {"intro": "Goma nos invita a explorar el dibujo en perspectiva en esta prueba que evalúa los conceptos de profundidad e integra lo aprendido en tercero, mientras el docente lee cada ítem dos veces.",
                   "items": [
                       ("Encierra el punto de fuga donde se unen las líneas paralelas a lo lejos", [("iconos/1f3db.svg", "punto de fuga"), ("iconos/1f58d.svg", "puntos dispersos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la línea de horizonte que divide el cielo de la tierra a la altura de los ojos", [("iconos/1f304.svg", "línea de horizonte"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la imagen que muestra líneas convergentes que se juntan en el centro", [("iconos/1f58d.svg", "líneas convergentes"), ("iconos/1f3b6.svg", "notas"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la figura que muestra disminución proporcional al alejarse en el dibujo", [("iconos/rectangulo.svg", "disminución tamaño"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra la herramienta utilizada para trazar líneas de fuga rectas con precisión", [("iconos/270f.svg", "lápiz y regla"), ("iconos/1f3a8.svg", "paleta"), ("iconos/1f574.svg", "baile")], 1),
                       ("Encierra la vista de una calle colonial en perspectiva lineal profunda", [("iconos/1f3db.svg", "calle perspectiva"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f483.svg", "baile")], 1),
                   ],
                   "hacer": "Pida al estudiante que marque en una hoja una línea de horizonte, ponga un punto en la mitad y trace dos líneas diagonales convergentes hacia él.",
                   "observar": ["1 · Ubica la línea de horizonte correctamente", "2 · Sitúa el punto de fuga sobre la línea", "3 · Traza líneas convergentes exactas hacia el punto"],
                   "sinProyector": "Dibuje en el tablero una cuadrícula básica con línea de horizonte y punto de fuga para guiarse."},
        "caritas": [("¿Ubiqué el punto de fuga y la línea de horizonte en mi dibujo?", "iconos/1f3db.svg"), ("¿Apliqué la disminución proporcional en los objetos lejanos?", "iconos/1f50e.svg"), ("¿Compartí ideas y herramientas de trazado con mi equipo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Dibujamos paisajes urbanos en perspectiva usando puntos de fuga, líneas convergentes y disminución proporcional del tamaño.",
                 "palabras": [("perspectiva", "iconos/1f3db.svg"), ("horizonte", "iconos/1f304.svg"), ("fuga", "iconos/1f50e.svg")],
                 "invitacion": "Observen desde la ventana o en la calle con el niño cómo los andenes y bordes del techo parecen unirse en un punto lejano."}
    },
    # ------------------------------------------------------------------ 2. Patrones rítmicos
    {
        "id": "ritmos", "unidad": "u2", "nombre": "Patrones rítmicos", "titulo": "Secuencias rítmicas progresivas, patrones numéricos y tempo",
        "objetivo": "que el niño interprete y programe en la Banda de Goma secuencias rítmicas complejas que incorporen patrones numéricos crecientes y decrecientes, manteniendo el pulso al cambiar el tempo (acelerando y ritardando).",
        "palabras": [
            ("patrón rítmico", "iconos/1f3b6.svg", "Secuencia de golpes y duraciones que se repite siguiendo una regla"),
            ("patrón creciente", "iconos/1f941.svg", "Secuencia sonora donde el número de golpes aumenta progresivamente (1, 2, 3, 4)"),
            ("patrón decreciente", "iconos/1f3b5.svg", "Secuencia sonora donde el número de golpes disminuye (4, 3, 2, 1)"),
            ("acelerando", "iconos/1f550.svg", "Aumento gradual de la velocidad o tempo de la música"),
            ("ritardando", "iconos/1f550.svg", "Disminución gradual de la velocidad o tempo de la ejecución musical"),
        ],
        "frases": [
            "\"Comenzamos con un golpe en la tambora, luego dos, después tres: es un patrón rítmico creciente.\"",
            "\"En la Banda de Goma programamos secuencias numéricas que aumentan o disminuyen los golpes por pulso.\"",
            "\"Al hacer ritardando los golpes se van separando despacito sin perder la precisión del tiempo.\"",
            "\"Combinamos acentos y patrones matemáticos para crear ritmos dinámicos de percusión regional.\"",
        ],
        "errores": [
            ("Confunde acelerando (cambio de velocidad) con subir el volumen (intensidad)", "Comprensión imprecisa de las cualidades del sonido", "Demuestre caminando: acelerar es dar pasos más rápidos, no dar pasos más fuertes."),
            ("Pierde la cuenta de los golpes en la secuencia creciente", "Falta de coordinación entre conteo y percusión", "Utilice tarjetas numéricas (1, 2, 3, 4) visibles mientras percuten en la mesa."),
            ("Ejecuta el ritardando frenando de golpe en lugar de desacelerar suavemente", "Dificultad para controlar la flexibilidad del tempo", "Haga la analogía con un tren que va frenando poco a poco antes de llegar a la estación de Cúcuta."),
        ],
        "entorno": [
            "El sonido de las bandas de marcha tradicionales en los desfiles patrios de Los Patios y Cúcuta.",
            "El galope de los caballos cambiando de velocidad (acelerando y ritardando) en los llanos y el Catatumbo.",
            "El ritmo de los telares artesanales y máquinas de coser en los talleres textiles de la región.",
            "Las ruedas de los trenes históricos pasando sobre los rieles con secuencias rítmicas crecientes.",
        ],
        "viene": "el tema \"Fracciones sonoras\" de tercero (figuras musicales de redonda, blanca, negra, corchea y fraccionamiento del tiempo).",
        "prepara": "el tema \"Composición rítmica\" de quinto (creación de secuencias musicales binarias A-B con suma estricta por compás).",
        "misiones": {},
        "juegosAula": [
            "**La ola rítmica creciente:** el primer niño da 1 palmarada, el segundo 2, el tercero 3 y el cuarto 4 en forma continua sin perder el pulso.",
            "**El tren del tempo:** marchan en círculo acelerando suavemente cuando el docente dice 'acelerando' y frenando al oír 'ritardando'.",
            "**Escuadra de percusionistas:** en parejas, uno ejecuta un patrón creciente (1-2-3-4) y el otro responde con uno decreciente (4-3-2-1)."
        ],
        "laminas": "Una lámina ilustrada con esquemas de secuencias numéricas aditivas rítmicas, gráficos de acelerando/ritardando y tambores de percusión.",
        "clases": {
            1: {"titulo": "Clase 1: patrones numéricos en el ritmo", "momentos": [
                (5, "**Saludo con secuencias.** Percutir en las palmas 1 golpe, silencio, 2 golpes, silencio, 3 golpes", "hacer", "Palmas e impulsos", "Comprensión del aumento progresivo de golpes", "Igual"),
                (10, "**Percusión de patrones crecientes.** Percutir en mesas o tambores la secuencia 1-2-3-4 y luego decreciente 4-3-2-1", "hacer", "Tambores, claves, mesas", "Coordinación entre la cuenta matemática y el golpe rítmico", "Igual: taller rítmico", ["guia"]),
                (10, "**Láminas de secuencias sonoras.** Análisis de gráficos de acelerando y ritardando", "mirar", "Láminas de patrones rítmicos", "Reconocimiento visual de la variación de tempo", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"La secuencia de percusión\"** en parejas", "hacer", "Ficha 1, colores", "Completar patrones numéricos en partitura gráfica", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi patrón es creciente porque en cada compás sumé un golpe más...\"", "decir", "Ficha completada", "Explicación verbal de la regla del patrón rítmico", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la precisión y control del pulso", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: cambios de tempo y el reto", "momentos": [
                (5, "**Ejercicio del reloj de tempo.** Seguir con chasquidos un pulso que acelera y desacelera gradualmente", "hacer", "Chasquidos", "Respuesta motriz fluida ante variaciones de velocidad", "Igual"),
                (10, "**Ensamble rítmico con tempo.** Percutir en grupo un patrón rítmico aplicando acelerando y ritardando indicados por el director", "hacer", "Instrumentos de percusión escolares", "Sincronía grupal al cambiar la velocidad", "Igual: ensamble sonoro"),
                (10, "**Ficha 2 \"Acelerando y ritardando\"** en parejas", "hacer", "Ficha 2, crayolas", "Identificación de cambios graduales de velocidad", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre patrones rítmicos y tempo)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración en instrumentos", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que ejecute un patrón creciente (1-2-3) e identifique un ritardando", "decir", "Instrumento de percusión, lista de cotejo", "Ejecución precisa del patrón y control de tempo", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "La secuencia de percusión", "consigna": "Dibuja las notas musicales que faltan para completar el patrón creciente 1, 2, 3 y 4 golpes", "iconos": ["iconos/1f3b6.svg", "iconos/1f941.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3b5.svg", "1 negra"), ("iconos/1f3b6.svg", "2 negras")]}],
             "guion": "\"Observen la secuencia, donde en el primer cuadro hay 1 golpe y en el segundo 2, y dibujen 3 golpes en el tercero y 4 en el cuarto.\"",
             "clave": "Resolución correcta de la secuencia aditiva de patrones rítmicos."},
            {"titulo": "Acelerando y ritardando", "consigna": "Traza una flecha hacia la derecha que se junta (acelerando) o que se separa (ritardando) según corresponda", "iconos": ["iconos/1f550.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f550.svg", "reloj rápido (acelerando)"), ("iconos/1f3b6.svg", "notas espaciadas (ritardando)")]}],
             "guion": "\"Marquen con azul los golpes que se van uniendo rápido (acelerando) y con rojo los que se van separando (ritardando).\"",
             "clave": "Asociación gráfica e intuitiva de las variaciones de tempo en la ejecución."},
        ],
        "decir": {"titulo": "Mi secuencia rítmica", "consigna": "Muestra tu partitura a tu compañero y percutan juntos el patrón creciente aplicando acelerando.", "iconos": ["iconos/1f3b6.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi patrón rítmico es creciente porque pasa de uno a cuatro golpes.\"", "\"Al hacer acelerando aumentamos gradualmente la velocidad de los pulsos.\"", "\"El ritardando hace que la música disminuya de velocidad suavemente.\""],
                  "turnos": "Un niño percute el patrón rítmico mientras su compañero indica las variaciones de tempo (acelerando o ritardando), y luego cambian.",
                  "docente": "Evalúe la apropiación del lenguaje musical: patrón rítmico, creciente, decreciente, tempo, acelerando y ritardando."},
        "prueba": {"intro": "Goma nos invita a crear y escuchar patrones rítmicos, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra el patrón rítmico creciente que aumenta de un golpe a cuatro golpes", [("iconos/1f3b6.svg", "patrón creciente"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra el instrumento de percusión usado para marcar secuencias en la tambora", [("iconos/1f941.svg", "tambora percusión"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra el reloj que representa la aceleración o acelerando en el tempo musical", [("iconos/1f550.svg", "acelerando tempo"), ("iconos/1f3a8.svg", "paleta"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la nota musical usada para estructurar patrones rítmicos de percusión", [("iconos/1f3b5.svg", "nota rítmica"), ("iconos/1f4d6.svg", "libro"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la secuencia decreciente donde los golpes disminuyen de cuatro a uno", [("iconos/1f3b6.svg", "patrón decreciente"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f483.svg", "baile")], 1),
                       ("Encierra los elementos de dibujo usados para marcar la partitura de ritmos", [("iconos/270f.svg", "lápiz partitura"), ("iconos/1f574.svg", "baile"), ("iconos/1f3db.svg", "edificio")], 1),
                   ],
                   "hacer": "Pida al estudiante que percute en su mesa un patrón creciente (1 golpe, 2 golpes, 3 golpes) e imite con palmas un desaceleramiento (ritardando).",
                   "observar": ["1 · Ejecuta la secuencia numérica creciente con precisión", "2 · Mantiene el pulso constante dentro de cada grupo", "3 · Aplica la desaceleración suave del tempo"],
                   "sinProyector": "Utilice tarjetas con números (1, 2, 3, 4) para guiar la percusión en el tablero."},
        "caritas": [("¿Reconozco y ejecuto patrones rítmicos crecientes y decrecientes?", "iconos/1f3b6.svg"), ("¿Apliqué cambios de tempo como acelerando y ritardando?", "iconos/1f550.svg"), ("¿Sincronicé el ritmo con respeto junto a mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos patrones rítmicos numéricos y experimentamos con variaciones de tempo como acelerando y ritardando.",
                 "palabras": [("ritmo", "iconos/1f3b6.svg"), ("acelerando", "iconos/1f550.svg"), ("percusión", "iconos/1f941.svg")],
                 "invitacion": "Percutan en familia patrones sencillos con palmas (1, 2, 3 golpes) jugando a acelerar y frenar la velocidad del ritmo."}
    },
    # ------------------------------------------------------------------ 3. Expresión y simetría
    {
        "id": "simetria", "unidad": "u3", "territorio": "Goma, periodo 2 · Movimiento y simetría en Norte de Santander", "nombre": "Expresión y simetría", "titulo": "Espejo corporal, simetría axial, traslaciones y rotaciones",
        "objetivo": "que el niño explore el movimiento corporal reflejado proponiendo secuencias dancísticas que incorporen ejes de simetría axial, traslaciones y rotaciones en parejas y en la plataforma.",
        "palabras": [
            ("simetría axial", "iconos/1f483.svg", "Correspondencia exacta de postura a ambos lados de un eje vertical central"),
            ("espejo corporal", "iconos/1f574.svg", "Ejercicio dancístico donde un bailarín imita exactamente los gestos del otro de frente"),
            ("traslación", "iconos/1f5fa.svg", "Desplazamiento del cuerpo en el espacio manteniendo la misma orientación"),
            ("rotación", "iconos/circulo.svg", "Giro del cuerpo o extremidades sobre un punto de eje central"),
            ("postura reflejada", "iconos/1f483.svg", "Posición corporal en equilibrio que genera una imagen idéntica e invertida"),
        ],
        "frases": [
            "\"Al ponernos frente a nuestro compañero actuamos como su espejo corporal reflejando cada movimiento.\"",
            "\"El eje de simetría axial pasa por el centro del cuerpo dividiendo la postura en lado izquierdo y derecho.\"",
            "\"Realizamos una traslación al dar cuatro pasos laterales hacia la derecha manteniendo la misma postura.\"",
            "\"Al girar sobre nuestro propio eje ejecutamos una rotación completa dentro del espacio escénico.\"",
        ],
        "errores": [
            ("Mueve la mano derecha cuando el compañero que hace de espejo mueve su mano derecha (movimiento directo)", "Comprensión imprecisa del reflejo especular", "Recuerde que el espejo invierte los lados: la mano derecha de uno se refleja frente a la izquierda del otro."),
            ("Pierde la alineación del eje vertical al intentar mantener una postura simétrica", "Dificultad para controlar el equilibrio estático", "Indique mantener la mirada en un punto fijo del compañero y activar el centro del cuerpo (abdomen)."),
            ("Confunde la traslación (desplazarse sin girar) con la rotación (girar en el puesto)", "Desorientación en los conceptos de geometría motriz", "Prueben deslizarse en fila (traslación) y luego girar como un trompo (rotación)."),
        ],
        "entorno": [
            "El reflejo de las estatuas y bailarines en las aguas calmas de los pozos y fuentes de Norte de Santander.",
            "Las danzas de parejas donde los movimientos se reflejan especularmente como en el torbellino regional.",
            "Los giros (rotaciones) y desplazamientos (traslaciones) de los juegos infantiles en los parques de Cúcuta.",
            "Las siluetas simétricas de las aves del páramo de Santurbán al desplegar sus dos alas en el vuelo.",
        ],
        "viene": "el tema \"Bailes de Norte de Santander\" de tercero (planimetría dancística, serpentinas y cruces en diagonal).",
        "prepara": "el tema \"Montaje dancístico\" de quinto (cambios de formación espacial y transformaciones en el plano cartesiano).",
        "misiones": {},
        "juegosAula": [
            "**El espejo de cristal:** en parejas de frente, uno realiza movimientos lentos de brazos y tronco y el otro debe reflejarlos simultáneamente.",
            "**Estatuas simétricas:** al sonido del tambor se detienen en parejas formando una escultura con simetría axial perfecta.",
            "**El circuito de transformaciones:** recorren un camino haciendo 3 pasos de traslación lateral y 1 giro de rotación completa."
        ],
        "laminas": "Una lámina ilustrada con parejas en juego de espejo corporal, diagramas de ejes de simetría axial y esquemas de traslación/rotación.",
        "clases": {
            1: {"titulo": "Clase 1: el espejo corporal y la simetría axial", "momentos": [
                (5, "**Saludo especular.** Mirarse en parejas y levantar simultáneamente el brazo reflejado en simetría", "hacer", "Cuerpo y parejas", "Comprensión de la inversión del reflejo", "Igual"),
                (10, "**Exploración de posturas simétricas.** Crear posturas corporales divididas por un eje vertical imaginario", "hacer", "Cuerpo y espacio libre", "Mantener la correspondencia visual a ambos lados del eje", "Igual: taller de movimiento", ["guia"]),
                (10, "**Láminas de simetría corporal.** Análisis de siluetas de danza en espejo y ejes axiales", "mirar", "Láminas de simetría dancística", "Reconocimiento gráfico de la simetría especular", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Espejo y reflejo\"** en parejas", "hacer", "Ficha 1, colores", "Completar la silueta corporal reflejada al otro lado del eje", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Nuestra postura tiene simetría axial porque ambos lados del cuerpo reflejan...\"", "decir", "Ficha y demostración", "Explicación verbal de la simetría y el eje", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Disfrute y concentración en el trabajo de parejas", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: traslación, rotación y el reto", "momentos": [
                (5, "**Calentamiento kinestésico.** Realizar traslaciones laterales (desplazamiento) y rotaciones (giros en el puesto) a la señal", "hacer", "Espacio libre", "Diferenciación práctica entre traslación y rotación", "Igual"),
                (10, "**Secuencia dancística simétrica.** Ensamblar una coreografía corta en parejas que combine espejo, traslación y un giro", "hacer", "Música instrumental folclórica", "Fluidez y coordinación en la secuencia kinestésica", "Igual: ensayo de movimiento"),
                (10, "**Ficha 2 \"Transformaciones en la danza\"** en parejas", "hacer", "Ficha 2, crayolas", "Identificación de traslación, rotación y simetría", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre simetría corporal y transformaciones)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración en parejas", ["prueba"]),
                (5, "**Observación de hacer.** Pedir a la pareja que ejecute una postura especular (simetría) y luego haga una rotación", "decir", "Lista de cotejo kinestésica", "Precisión en la postura reflejada y el giro", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Espejo y reflejo", "consigna": "Completa la mitad que falta del personaje dancístico dibujando la imagen reflejada exactamente al otro lado del eje vertical", "iconos": ["iconos/1f483.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f483.svg", "mitad guía con eje"), ("iconos/1f574.svg", "espejo reflejado")]}],
             "guion": "\"Observen la línea punteada del eje y dibujen los brazos y piernas al otro lado a la misma distancia para formar el reflejo completo.\"",
             "clave": "Réplica simétrica axial correcta de la postura corporal al otro lado del eje."},
            {"titulo": "Transformaciones en la danza", "consigna": "Escribe 'T' si la pareja hace traslación (desplazamiento) y 'R' si realiza una rotación (giro sobre el eje)", "iconos": ["iconos/circulo.svg", "iconos/1f5fa.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f5fa.svg", "flecha traslación lateral"), ("iconos/circulo.svg", "flecha rotación giro")]}],
             "guion": "\"Identifiquen en cuál imagen los bailarines se deslizan hacia un lado (traslación) y en cuál están girando en su lugar (rotación).\"",
             "clave": "Diferenciación conceptual y visual acertada entre traslación y rotación dancística."},
        ],
        "decir": {"titulo": "Nuestra danza especular", "consigna": "Muestra la secuencia a tus compañeros y explícales cómo mantuvieron el eje de simetría en movimiento.", "iconos": ["iconos/1f483.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi compañero y yo trabajamos en espejo corporal usando un eje de simetría axial.\"", "\"Hicimos una traslación hacia la derecha manteniendo las mismas posturas.\"", "\"La rotación fue un giro completo de 360 grados sobre nuestro propio eje.\""],
                  "turnos": "Una pareja presenta su secuencia en espejo mientras sus compañeros identifican el momento del reflejo, la traslación y el giro, y luego intercambian.",
                  "docente": "Evalúe el lenguaje kinestésico y plástico: simetría axial, espejo corporal, traslación, rotación y reflejo."},
        "prueba": {"intro": "Goma nos invita a movernos con simetría y expresión corporal, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra la pareja que muestra una postura dancística en espejo corporal con simetría axial", [("iconos/1f483.svg", "simetría en espejo"), ("iconos/1f58d.svg", "puntos"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la línea vertical que representa el eje de simetría central en la postura corporal", [("iconos/1f574.svg", "eje de simetría"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la flecha que indica una traslación o desplazamiento lateral sin girar", [("iconos/1f5fa.svg", "traslación lateral"), ("iconos/1f3b6.svg", "nota"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra el círculo que representa una rotación o giro completo sobre el propio eje", [("iconos/circulo.svg", "rotación giro"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra la vestimenta usada para acentuar el movimiento simétrico en la danza regional", [("iconos/1f483.svg", "traje dancístico"), ("iconos/1f3a8.svg", "paleta"), ("iconos/270f.svg", "lápiz")], 1),
                       ("Encierra la silueta corporal que mantiene equilibrio perfecto a ambos lados del cuerpo", [("iconos/1f574.svg", "postura reflejada"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f3db.svg", "edificio")], 1),
                   ],
                   "hacer": "Pida a la pareja de estudiantes que se ponga de frente, realice un movimiento en espejo (simetría) y luego dé un paso lateral (traslación).",
                   "observar": ["1 · Imita correctamente el movimiento reflejado en espejo", "2 · Mantiene el eje vertical de equilibrio", "3 · Identifica la traslación sin perder la orientación"],
                   "sinProyector": "Dibuje una figura en el tablero y marque su eje de simetría vertical para guiar el reflejo."},
        "caritas": [("¿Reconozco la simetría axial y el espejo corporal en la danza?", "iconos/1f483.svg"), ("¿Diferencié los movimientos de traslación y rotación en el espacio?", "iconos/circulo.svg"), ("¿Trabajé con respeto y coordinación junto a mi pareja?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Exploramos la simetría corporal en espejo y comprendimos las transformaciones de traslación y rotación en la danza.",
                 "palabras": [("simetría", "iconos/1f483.svg"), ("espejo", "iconos/1f574.svg"), ("rotación", "iconos/circulo.svg")],
                 "invitacion": "Jueguen en casa al espejo corporal: el niño imita lentamente de frente las posturas y gestos que haga un familiar."}
    },
    # ------------------------------------------------------------------ 4. Mitos en el escenario
    {
        "id": "mitos", "unidad": "u4", "territorio": "Goma, periodo 2 · Mitos y leyendas de Norte de Santander", "nombre": "Mitos en el escenario", "titulo": "Teatro foro, dilemas y leyendas regionales",
        "objetivo": "que el niño dramatice mitos y leyendas de Norte de Santander (como el Duende o la Mancarita) aplicando la estructura del teatro foro interactivo para analizar dilemas y proponer resoluciones alternativas.",
        "palabras": [
            ("teatro foro", "iconos/1f3ad.svg", "Técnica teatral donde el público puede congelar la escena e intervenir para proponer soluciones"),
            ("dilema escénico", "iconos/1f4a1.svg", "Situación de conflicto o decisión difícil que enfrentan los personajes del mito"),
            ("leyenda regional", "iconos/1f4d6.svg", "Relato tradicional sobre seres mágicos y misterios de la naturaleza nortesantandereana"),
            ("improvisación", "iconos/1f3a4.svg", "Creación espontánea de diálogos y acciones para resolver la escena planteada"),
            ("resolución alternativa", "iconos/1f91d.svg", "Propuesta creativa que cambia el curso del conflicto teatral"),
        ],
        "frases": [
            "\"En el teatro foro sobre el Duende del Catatumbo congelamos la acción cuando el campesino encuentra el dilema.\"",
            "\"Un compañero del público levanta la mano, entra al escenario y propone una solución respetuosa con la naturaleza.\"",
            "\"Representamos la leyenda de la Mancarita cuidando la entonación y la expresividad del cuerpo en la escena.\"",
            "\"Analizamos las causas y consecuencias de cada decisión antes de cambiar el final del mito regional.\"",
        ],
        "errores": [
            ("Ríen o pierden el personaje cuando el público congela la escena ('¡Stop!')", "Falta de entrenamiento en la técnica de congelado teatral", "Practique el juego de 'estatuas de piedra' donde al oír '¡congelados!' deben quedar inmóviles sin hablar."),
            ("Proponen soluciones violentas o irreales al dilema escénico", "Comprensión imprecisa del objetivo del teatro foro", "Oriente a buscar resoluciones basadas en el diálogo, la empatía y la protección del entorno regional."),
            ("Mencionan solo el guion memorizado sin escuchar la propuesta del compañero que interviene", "Inhibición ante la improvisación dramática", "Realice ejercicios previos de 'sí, y además...' para aceptar e integrar las ideas del participante."),
        ],
        "entorno": [
            "Los mitos y relatos orales del Duende, la Mancarita y el Mohán contados en los campos de Pamplona y el Catatumbo.",
            "Las historias de espantos y misterios relatadas alrededor de las fogatas en las zonas rurales de Los Patios.",
            "Los escenarios comunitarios y centros culturales de Cúcuta donde se presenta teatro participativo.",
            "La relación de respeto con los ríos y bosques nativos expresada en las leyendas tradicionales.",
        ],
        "viene": "el tema \"Teatro de papel\" de tercero (Kamishibai, encuadre visual, secuencia narrativa y leyendas del Catatumbo).",
        "prepara": "el tema \"Libretos y comedia\" de quinto (redacción e interpretación de libretos teatrales con acotaciones formales).",
        "misiones": {},
        "juegosAula": [
            "**¡Congelados en el mito!:** representan una escena corta sobre la leyenda y al oír '¡congelados!' todos mantienen la postura corporal.",
            "**El sombrero del dilema:** el personaje que enfrenta una decisión difícil se pone el sombrero y el grupo sugiere dos caminos diferentes.",
            "**El foro del Catatumbo:** un estudiante entra al escenario para cambiar la acción de la leyenda e interactúa en improvisación."
        ],
        "laminas": "Una lámina ilustrada con escenas del teatro foro, personajes de mitos regionales (el Duende, la Mancarita) y esquemas de dilemas/soluciones.",
        "clases": {
            1: {"titulo": "Clase 1: recreando los mitos regionales", "momentos": [
                (5, "**Saludo escénico con expresión.** Caracterizar con la cara y el cuerpo una emoción de asombro o misterio", "hacer", "Rostro y cuerpo", "Expresividad corporal y preparación dramática", "Igual"),
                (10, "**Montaje de la escena del mito.** Representar en pequeños grupos la historia del Duende o la Mancarita hasta el momento del dilema", "hacer", "Máscaras sencillas, sombreros, vestuario", "Caracterización del personaje y claridad en el conflicto", "Igual: taller de actuación", ["guia"]),
                (10, "**Láminas de teatro foro.** Análisis del rol del público participativo y las escenas de congelado", "mirar", "Láminas de teatro foro e historias", "Reconocimiento gráfico de la estructura del teatro foro", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"El dilema del mito\"** en parejas", "hacer", "Ficha 1, colores", "Identificación del conflicto y opciones de solución", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En nuestro mito el personaje enfrenta el dilema de... y proponemos...\"", "decir", "Ficha completada", "Explicación verbal de la causa y la consecuencia escénica", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la creatividad y la participación respetuosa", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: función de teatro foro y el reto", "momentos": [
                (5, "**Calentamiento de improvisación.** Responder de inmediato con una frase coherente cuando el compañero propone una situación imaginaria", "hacer", "Voz y rapidez mental", "Fluidez verbal en la improvisación", "Igual"),
                (10, "**Presentación de teatro foro.** Representar la escena del mito, permitir que el público diga '¡congelados!' e integre una resolución alternativa", "hacer", "Escenario de aula, utilería", "Sincronía, escucha atenta e integración de nuevas respuestas", "Igual: función participativa"),
                (10, "**Ficha 2 \"Resolución alternativa\"** en parejas", "hacer", "Ficha 2, crayolas", "Dibuja el nuevo final propuesto en el foro", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre teatro foro y mitos)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y dramatización de ejemplos", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al grupo que detenga la escena al oír '¡congelados!' y escuche una solución alternativa", "decir", "Escenario, lista de cotejo", "Mantenimiento de la postura estática y actitud receptiva", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "El dilema del mito", "consigna": "Escribe o dibuja en el cuadro 1 el dilema que enfrenta el personaje y en el cuadro 2 las dos opciones que tiene", "iconos": ["iconos/1f3ad.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3ad.svg", "máscara del mito"), ("iconos/1f4a1.svg", "dilema escénico")]}],
             "guion": "\"Miren el mito del Duende e identifiquen qué problema tiene cuando se pierde en el bosque y cuáles son los dos caminos para decidir.\"",
             "clave": "Identificación clara y lógica del conflicto y las opciones del dilema."},
            {"titulo": "Resolución alternativa", "consigna": "Dibuja la escena final que propuso el compañero desde el público durante el teatro foro para resolver el mito", "iconos": ["iconos/1f91d.svg", "iconos/1f3a4.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3a4.svg", "intervención público"), ("iconos/1f91d.svg", "final respetuoso")]}],
             "guion": "\"Dibujen cómo cambió la historia cuando entró el compañero a ayudar al personaje de la leyenda con una buena idea.\"",
             "clave": "Representación visual acertada de la resolución alternativa e improvisada."},
        ],
        "decir": {"titulo": "Nuestra función de teatro foro", "consigna": "Muestra la solución de tu grupo a tus compañeros y explícales por qué cambió el final de la leyenda.", "iconos": ["iconos/1f3ad.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Presentamos la leyenda del Duende del Catatumbo con la técnica del teatro foro.\"", "\"Cuando dijeron '¡congelados!' pudimos cambiar la decisión del personaje en la escena.\"", "\"La resolución alternativa demostró cómo cuidar el bosque con respeto y diálogo.\""],
                  "turnos": "Un niño explica el dilema de su obra mientras su compañero describe cómo la intervención del público cambió la consecuencia, y luego cambian.",
                  "docente": "Evalúe el uso de términos teatrales: teatro foro, dilema, improvisación, congelados y resolución alternativa."},
        "prueba": {"intro": "Goma nos invita a actuar y reflexionar en el teatro foro, así que escucha cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra la máscara que representa la caracterización de un personaje en los mitos regionales", [("iconos/1f3ad.svg", "máscara teatro"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra el libro que contiene las leyendas tradicionales sobre seres de Norte de Santander", [("iconos/1f4d6.svg", "libro leyendas"), ("iconos/1f5fa.svg", "mapa"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la bombilla que representa el dilema o decisión difícil dentro del teatro foro", [("iconos/1f4a1.svg", "dilema idea"), ("iconos/1f3b6.svg", "nota"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el micrófono usado para proponer resoluciones alternativas e improvisar", [("iconos/1f3a4.svg", "micrófono foro"), ("iconos/1f941.svg", "tambor"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra el apretón de manos que representa la resolución pacífica del conflicto en la escena", [("iconos/1f91d.svg", "resolución pacífica"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f3db.svg", "edificio")], 1),
                       ("Encierra los elementos de actuación usados para representar al personaje del bosque", [("iconos/1f3ad.svg", "utilería teatro"), ("iconos/1f550.svg", "reloj"), ("iconos/1f483.svg", "baile")], 1),
                   ],
                   "hacer": "Pida al grupo de tres estudiantes que actúe una escena corta sobre una leyenda, se detenga al oír '¡congelados!' y escuche una nueva propuesta.",
                   "observar": ["1 · Caracteriza al personaje con voz y postura expresiva", "2 · Mantiene la inmovilidad exacta al oír '¡congelados!'", "3 · Acepta e integra la resolución propuesta por sus pares"],
                   "sinProyector": "Utilice sombreros o pañuelos para caracterizar rápidamente a los personajes en el aula."},
        "caritas": [("¿Participé en la representación de mitos usando el teatro foro?", "iconos/1f3ad.svg"), ("¿Analicé dilemas y propuse resoluciones alternativas en la escena?", "iconos/1f4a1.svg"), ("¿Escuché con atención y respeto la improvisación de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Representamos leyendas regionales con teatro foro congelando las escenas para resolver dilemas de forma alternativa.",
                 "palabras": [("teatro", "iconos/1f3ad.svg"), ("dilema", "iconos/1f4a1.svg"), ("leyenda", "iconos/1f4d6.svg")],
                 "invitacion": "Cuenten en casa un mito o leyenda de la región y jueguen a cambiar la decisión del personaje para crear un final distinto."}
    },
]

# Temas: u1: perspectiva, u2: ritmos, u3: simetria, u4: mitos
# Codepoints: 1f3db, 1f58d, 1f304, 1f50e, 1f3b6, 1f941, 1f3b5, 1f550, 1f483, 1f574, 1f5fa, 1f3ad, 1f4a1, 1f4d6, 1f3a4, 1f91d, 270f, 1f33b, circulo, cuadrado, triangulo, rectangulo

import pathlib as _pl  # noqa: E402
import runpy as _rp  # noqa: E402

TEMAS += _rp.run_path(str(_pl.Path(__file__).with_name("artistica-4-b.py")))["TEMAS"]
