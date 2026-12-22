# Materiales del docente de Educación Artística · Grado 2.º · Periodos 1 y 2 (El cuaderno de Goma).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3 o 4], número de la respuesta).
# Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 1"
HORA_TIPO = ("Clase de 45 minutos para segundo grado: 5 saludo y activación motriz · 10 vivencia corporal o rítmica (hacer) · "
             "10 observación guiada o láminas (mirar) · 10 trabajo práctico en parejas o ficha en papel · 5 decir (expresión verbal) · "
             "5 cierre con caritas de autoevaluación. El arte en segundo profundiza en la composición con patrones, la métrica musical como agrupación y el relato dramático secuencial. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 1. Mosaicos de colores
    {
        "id": "mosaicos", "unidad": "u1", "nombre": "Mosaicos de colores", "titulo": "Mosaicos, teselaciones y patrones de color en mi plano",
        "objetivo": "que el niño diseñe mosaicos bidimensionales en el Taller de Cuadrito o en papel, encajando cuadrados y triángulos para recubrir la superficie sin huecos y aplicando reglas de color.",
        "palabras": [
            ("mosaico", "iconos/1f5bc.svg", "Composición formada por pequeñas piezas encajadas"),
            ("teselación", "iconos/cuadrado.svg", "Recubrimiento del plano con figuras sin dejar espacios vacíos"),
            ("colores cálidos", "iconos/1f3a8.svg", "Tonos amarillos, naranjas y rojos que transmiten calor"),
            ("colores fríos", "iconos/1f3a8.svg", "Tonos azules, verdes y violetas que transmiten frescura"),
            ("patrón de color", "iconos/1f5fa.svg", "Secuencia de colores que se repite según una regla"),
        ],
        "frases": [
            "\"Observa los pisos de las casonas de Pamplona: las baldosas se unen formando mosaicos coloridos sin dejar huecos.\"",
            "\"Combina un triángulo amarillo y un cuadrado azul para crear un patrón de baldosas que se repite.\"",
            "\"Al recubrir la superficie, asegúrate de que los bordes de cada figura encajen perfectamente.\"",
            "\"Alterna colores cálidos en el centro y colores fríos en el borde para darle contraste a tu diseño.\"",
        ],
        "errores": [
            ("Deja espacios vacíos entre las figuras al armar el mosaico", "Dificultad para comprender el principio de recubrimiento plano", "Muestre cómo las baldosas de la casa se pegan lado a lado sin dejar grietas."),
            ("No mantiene la regla del patrón de colores", "Pérdida de la secuencia lógica al avanzar en la retícula", "Haga repetir la regla en voz alta: 'rojo, azul, rojo, azul' mientras coloca cada pieza."),
            ("Confunde colores cálidos con colores fríos", "Falta de asociación de la temperatura cromática", "Relacione cálidos con el sol y el fuego de la cocina, y fríos con el agua del río Pamplonita."),
        ],
        "entorno": [
            "Las baldosas coloniales de las casas históricas en Pamplona y Salazar de Las Palmas.",
            "Los murales y mosaicos del parque principal en Los Patios y Cúcuta.",
            "Las artesanías y tejidos de colores elaborados por comunidades de Norte de Santander.",
            "Las baldosas y retículas del patio y pasillos de la escuela.",
        ],
        "viene": "el tema \"Puntos, líneas y huellas\" de primero (líneas rectas, curvas y tramas de puntos).",
        "prepara": "el tema \"Mandalas simétricos\" de tercero (simetría radial, división circular y fracciones visuales).",
        "misiones": {},
        "juegosAula": [
            "**El encaje de baldosas:** en parejas, recortan cuadrados y triángulos de papel silueta y los encajan sobre la mesa recubriendo un marco dibujado.",
            "**Cadena de patrones cromáticos:** un niño coloca una ficha roja, el siguiente una azul, y el grupo continúa la secuencia sin equivocarse.",
            "**Cazadores de mosaicos:** recorren el salón identificando superficies recubiertas de baldosas o rejillas sin espacios vacíos."
        ],
        "laminas": "Una lámina visual con ejemplos de mosaicos coloniales, teselaciones geométricas con cuadrados y triángulos, y esquemas de colores cálidos y fríos.",
        "clases": {
            1: {"titulo": "Clase 1: encajando figuras en el plano", "momentos": [
                (5, "**Saludo geométrico.** Formar cuadrados y triángulos con las manos y brazos en el aire", "hacer", "Manos", "Reconocimiento de las formas planas", "Igual"),
                (10, "**Armado de teselas.** En parejas, encajar piezas de cartulina (cuadrados y triángulos) sobre una retícula impresa sin dejar espacios", "hacer", "Piezas de papel, hojas reticuladas", "Recubrimiento continuo del plano", "Igual: trabajo plástico", ["guia"]),
                (10, "**Láminas de mosaicos.** Observación guiada de baldosas tradicionales de Pamplona y Salazar", "mirar", "Láminas de mosaicos", "Discriminación visual de patrones geométricos", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Mi baldosa geométrica\"** en parejas", "hacer", "Ficha 1, colores", "Precisión al colorear según el patrón indicado", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En mi mosaico encajé cuadrados y triángulos usando una regla de...\"", "decir", "Ficha completada", "Expresión verbal del patrón y la forma", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Autoevaluación del esfuerzo en la retícula", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: colores cálidos, fríos y el reto", "momentos": [
                (5, "**Juego de temperatura cromática.** Levantar la mano si el color nombrado es cálido (sol) o cruzar los brazos si es frío (río)", "hacer", "Voz del docente", "Asociación rápida de la paleta de colores", "Igual"),
                (10, "**Composición de mosaico contrastado.** Pintar una cuadrícula alternando secuencias de cálidos en el centro y fríos al borde", "hacer", "Crayolas, hojas reticuladas", "Aplicación lógica de patrones cromáticos", "Igual: taller de color"),
                (10, "**Ficha 2 \"Mosaico de cálidos y fríos\"** en parejas", "hacer", "Ficha 2, crayolas", "Recubrimiento cromático de la teselación", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de mosaicos y secuencias)", "mirar", "Tarjetas o proyector", "Registro en hoja de respuesta", "Lectura del docente y gráficos en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que encaje 4 figuras en la mesa y explique el patrón de colores que usó", "decir", "Piezas geométricas, lista de cotejo", "Comprensión del recubrimiento y regla del patrón", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a familias", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Mi baldosa geométrica", "consigna": "Completa el mosaico coloreando las baldosas cuadradas de rojo y las triangulares de amarillo sin dejar huecos", "iconos": ["iconos/cuadrado.svg", "iconos/triangulo.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/cuadrado.svg", "baldosa cuadrada"), ("iconos/triangulo.svg", "baldosa triangular")]}],
             "guion": "\"Miren el piso de la casona, coloreen todos los cuadrados de rojo y los triángulos de amarillo, y comprueben con su compañero que no quede ninguna baldosa en blanco.\"",
             "clave": "Identificación de formas y recubrimiento completo respetando el patrón de color."},
            {"titulo": "Mosaico de cálidos y fríos", "consigna": "Pinta la hilera de arriba con colores cálidos y la hilera de abajo con colores fríos", "iconos": ["iconos/1f3a8.svg", "iconos/1f5fa.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3a8.svg", "cálidos (rojo/amarillo)"), ("iconos/1f5fa.svg", "fríos (azul/verde)")]}],
             "guion": "\"En la primera fila usen colores del sol (rojo, naranja, amarillo) y en la segunda fila usen colores del agua (azul, verde, violeta), y luego revisen en parejas.\"",
             "clave": "Correcta distinción y aplicación de las paletas de colores cálidos y fríos."},
        ],
        "decir": {"titulo": "El patrón de mi mosaico", "consigna": "Muestra tu mosaico a tu compañero y explícale qué regla de figuras y colores usaste.", "iconos": ["iconos/1f5bc.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi mosaico no tiene espacios vacíos entre las figuras.\"", "\"Usé colores cálidos como el rojo y el naranja.\"", "\"Repetí el patrón: un cuadrado azul y un triángulo verde.\""],
                  "turnos": "Un niño describe la secuencia de su mosaico mientras su compañero señala una figura y verifica si cumple la regla del patrón, y luego cambian.",
                  "docente": "Observe el manejo del vocabulario técnico: teselación, recubrimiento, colores cálidos, fríos y patrón."},
        "prueba": {"intro": "Goma nos invita a crear mosaicos en esta prueba que evalúa lo aprendido y sirve como diagnóstico del pensamiento plástico y espacial del grado anterior, mientras el docente lee la pregunta dos veces.",
                   "items": [
                       ("Encierra la imagen que muestra un mosaico sin espacios vacíos entre sus baldosas", [("iconos/1f5bc.svg", "mosaico lleno"), ("iconos/1f58d.svg", "puntos dispersos"), ("iconos/circulo.svg", "círculo suelto")], 1),
                       ("Encierra el cuadrado usado para teselar el plano", [("iconos/cuadrado.svg", "cuadrado"), ("iconos/circulo.svg", "círculo"), ("iconos/1f590.svg", "huella")], 1),
                       ("Encierra la paleta con colores cálidos como el rojo y amarillo", [("iconos/1f3a8.svg", "cálidos"), ("iconos/1f5fa.svg", "fríos"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra el triángulo de tres lados que encaja en el mosaico", [("iconos/triangulo.svg", "triángulo"), ("iconos/cuadrado.svg", "cuadrado"), ("iconos/1f5bc.svg", "marco")], 1),
                       ("Encierra la secuencia lógica que forma un patrón repetido", [("iconos/1f5fa.svg", "patrón visual"), ("iconos/1f58d.svg", "punto único"), ("iconos/1f590.svg", "huella")], 1),
                       ("Encierra la imagen de los colores fríos como el azul del río", [("iconos/1f5fa.svg", "fríos"), ("iconos/1f3a8.svg", "cálidos"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                   ],
                   "hacer": "Pida al estudiante que arme con 4 fichas de cartulina una teselación sobre la mesa y mencione un color cálido y uno frío.",
                   "observar": ["1 · Encaja las fichas sin superponerlas ni dejar grietas", "2 · Reconoce las figuras geométricas utilizadas", "3 · Identifica correctamente la temperatura de los colores"],
                   "sinProyector": "Utilice retículas de papel impresas o baldosas recortadas en cartulina de colores."},
        "caritas": [("¿Puedo recubrir una superficie con figuras sin dejar huecos?", "iconos/cuadrado.svg"), ("¿Reconozco la diferencia entre colores cálidos y fríos?", "iconos/1f3a8.svg"), ("¿Compartí materiales y trabajé en equipo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Diseñamos mosaicos y teselaciones encajando cuadrados y triángulos, y aplicamos patrones de colores cálidos y fríos.",
                 "palabras": [("mosaico", "iconos/1f5bc.svg"), ("cálidos", "iconos/1f3a8.svg"), ("teselación", "iconos/cuadrado.svg")],
                 "invitacion": "Busquen en la casa las baldosas de la cocina o del baño y pídanle al niño que muestre cómo encajan las figuras sin dejar huecos."},
    },
    # ------------------------------------------------------------------ 2. Compases y sumas
    {
        "id": "compases", "unidad": "u2", "nombre": "Compases y sumas", "titulo": "El compás de 2/4 y 3/4 como grupos iguales de tiempo",
        "objetivo": "que el niño perciba e interprete compases de 2 y 3 tiempos reconociendo el acento inicial y comprendiendo la métrica musical como la agrupación de impulsos rítmicos en sumas repetidas.",
        "palabras": [
            ("compás binario", "iconos/1f941.svg", "Agrupación de dos tiempos: UN-dos, UN-dos"),
            ("compás ternario", "iconos/1f3b6.svg", "Agrupación de tres tiempos de vals o bambuco: UN-dos-tres"),
            ("acento inicial", "iconos/1f941.svg", "El golpe más fuerte que indica el inicio de cada compás"),
            ("suma repetida", "iconos/1f550.svg", "Sumar grupos iguales de tiempos (2+2+2 o 3+3+3)"),
            ("metrónomo visual", "iconos/1f550.svg", "Guía que marca la velocidad y el acento de la música"),
        ],
        "frases": [
            "\"En el compás de 2 tiempos contamos: ¡UN! fuerte con las palmas y 'dos' suave en la mesa.\"",
            "\"El compás de 3 tiempos suena como el bambuco de nuestra región: ¡UN!-dos-tres, ¡UN!-dos-tres.\"",
            "\"Sumar tres tiempos más tres tiempos nos da seis impulsos ordenados en dos compases.\"",
            "\"Sigue la luz del metrónomo visual marcando el tiempo fuerte en el número uno de cada grupo.\"",
        ],
        "errores": [
            ("Acentúa todos los tiempos por igual sin marcar el tiempo fuerte", "Falta de diferenciación dinámica en la percusión", "Enseñe la metáfora del acento: 'el tiempo uno cae con peso de tambor grande; el dos y tres flotan como plumitas'."),
            ("Confunde la cuenta de 2/4 con la de 3/4 en medio del ejercicio", "Inestabilidad en la agrupación métrica mental", "Haga marcar con el cuerpo: para 2/4 (pie, palma); para 3/4 (pie, palma, pecho)."),
            ("Pierde la velocidad constante al sumar compases", "Apuro motriz al repetir la secuencia", "Use un péndulo o conteo regular 'uno, dos, tres' con ritmo constante."),
        ],
        "entorno": [
            "Los ritmos tradicionales de Norte de Santander: el torbellino en compás binario y el bambuco en compás ternario.",
            "La banda musical de Cúcuta: el acento fuerte del bombo marcando el inicio de cada compás.",
            "El tictac regular de los relojes en los salones de Salazar de Las Palmas y Pamplona.",
            "Los juegos de ronda y saltar la cuerda en la cancha de Los Patios contando 1-2 o 1-2-3.",
        ],
        "viene": "el tema \"Golpe y pulso musical\" de primero (pulso binario 1-2 y acentuación).",
        "prepara": "el tema \"Fracciones sonoras\" de tercero (redonda, blanca, negra, corchea y fraccionamiento del tiempo).",
        "misiones": {},
        "juegosAula": [
            "**El reloj de los compases:** el docente dice '¡Dos!' y marchan marcando fuerte el 1; dice '¡Tres!' y marcan 1-2-3 en vals.",
            "**Sumadores rítmicos:** en parejas, un niño percute 2 compases de 3 tiempos (3+3) y su compañero cuenta el total de 6 golpes.",
            "**La pelota acentuada:** se pasan una pelota en círculo: quien la recibe en el tiempo UNO da un salto o grito suave."
        ],
        "laminas": "Una lámina ilustrada con esquemas de compás 2/4 y 3/4, barras de compás, acentos marcados con destellos y grupos de instrumentos tradicionales.",
        "clases": {
            1: {"titulo": "Clase 1: sintiendo el compás de 2 y 3 tiempos", "momentos": [
                (5, "**Saludo ritmado.** Marcar con pisada el tiempo fuerte de un ritmo que toca el docente", "hacer", "Pandereto y voz", "Atención al acento inicial", "Igual"),
                (10, "**Vivencia corporal del compás.** Percutir en 2 tiempos (pie-palma) y en 3 tiempos (pie-palma-palma) acompañando bambucos", "hacer", "Cuerpo e instrumentos escolares", "Agrupación regular de los impulsos", "Igual: taller rítmico", ["guia"]),
                (10, "**Láminas de compases.** Presentación gráfica del tiempo fuerte (acento) y tiempos suaves", "mirar", "Láminas de compás", "Reconocimiento de las barras y números de compás", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Contando compases\"** en parejas", "hacer", "Ficha 1, colores", "Identificación gráfica de agrupaciones de 2 y 3", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En el compás de tres tiempos el golpe fuerte es el...\"", "decir", "Fichas impresas", "Uso del concepto de acento y compás", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la precisión rítmica", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: sumas de tiempos y el reto", "momentos": [
                (5, "**Calentamiento rítmico.** Contar de 2 en 2 (2, 4, 6) dando un aplauso acentuado cada dos tiempos", "hacer", "Voz y cuerpo", "Conexión entre conteo matemático y compás", "Igual"),
                (10, "**Percusión por capas en parejas.** Un niño hace 2 compases de 2 (2+2=4) y el otro 2 compases de 3 (3+3=6)", "hacer", "Raspadores, claves, mesas", "Coordinación y sumas repetidas de tiempos", "Igual: laboratorio musical"),
                (10, "**Ficha 2 \"Sumas rítmicas en la partitura\"** en parejas", "hacer", "Ficha 2, crayolas", "Cálculo visual de tiempos por compás", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre compases y acentos)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración rítmica", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al niño que interprete 3 compases binarios acentuando correctamente el primer tiempo", "decir", "Lista de cotejo rítmica", "Marcación del acento y mantenimiento del compás", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Contando compases", "consigna": "Encierra con rojo el acento fuerte del tiempo 1 en los grupos de 2 tiempos y con verde en los de 3 tiempos", "iconos": ["iconos/1f941.svg", "iconos/1f3b6.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f941.svg", "compás 2/4 (UN-dos)"), ("iconos/1f3b6.svg", "compás 3/4 (UN-dos-tres)")]}],
             "guion": "\"Miren las agrupaciones rítmicas para encerrar con rojo la pisada fuerte del uno en el compás de dos tiempos y con verde el golpe uno en el compás de tres tiempos.\"",
             "clave": "Distinción correcta del acento fuerte al inicio de cada tipo de compás."},
            {"titulo": "Sumas rítmicas en la partitura", "consigna": "Cuenta los golpes de cada compás y escribe el total de la suma de dos compases", "iconos": ["iconos/1f550.svg", "iconos/1f3b6.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f550.svg", "2 + 2 = 4 tiempos"), ("iconos/1f3b6.svg", "3 + 3 = 6 tiempos")]}],
             "guion": "\"Si sumamos un compás de 3 tiempos con otro de 3 tiempos, ¿cuántos tiempos tenemos en total? Escriban el resultado y canten el ritmo con su compañero.\"",
             "clave": "Resolución aditiva correcta: 2+2=4 y 3+3=6 relacionando agrupación rítmica."},
        ],
        "decir": {"titulo": "Mi compás acentuado", "consigna": "Percute un compás de 2 o 3 tiempos frente a tu compañero e indícale dónde está el acento.", "iconos": ["iconos/1f3b6.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi compás es de 3 tiempos y el acento está en el primero.\"", "\"Si sumo dos compases de 2 tiempos tengo 4 golpes.\"", "\"El bambuco suena en compás de tres tiempos.\""],
                  "turnos": "Un niño percute el ritmo mientras su compañero dice si el compás fue de 2 o de 3 tiempos identificando el golpe fuerte, y luego intercambian.",
                  "docente": "Promueva el uso de conceptos: compás binario, ternario, acento inicial y suma de tiempos."},
        "prueba": {"intro": "Goma nos invita a escuchar los compases en esta prueba que diagnostica la percepción rítmica traída del grado anterior y evalúa el compás actual.",
                   "items": [
                       ("Encierra la imagen que muestra el acento fuerte en el primer tiempo del compás", [("iconos/1f941.svg", "acento fuerte"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la representación de un compás binario de 2 tiempos", [("iconos/1f941.svg", "compás 2 tiempos"), ("iconos/1f3b6.svg", "compás 3 tiempos"), ("iconos/1f550.svg", "reloj")], 1),
                       ("Encierra el instrumento del tambor marcando el acento rítmico", [("iconos/1f941.svg", "tambor acento"), ("iconos/1f3b8.svg", "tiple"), ("iconos/guacharaca.svg", "guacharaca")], 1),
                       ("Encierra el grupo que representa un compás ternario de 3 tiempos como el bambuco", [("iconos/1f3b6.svg", "compás 3 tiempos"), ("iconos/1f941.svg", "compás 2 tiempos"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la suma total de tiempos al juntar dos compases de 3 impulsos (3 + 3 = 6)", [("iconos/1f550.svg", "6 impulsos"), ("iconos/1f590.svg", "huella"), ("iconos/rectangulo.svg", "recta")], 1),
                       ("Encierra el metrónomo visual que guía el tempo de la música", [("iconos/1f550.svg", "metrónomo"), ("iconos/1f3a8.svg", "paleta"), ("iconos/triangulo.svg", "triángulo")], 1),
                   ],
                   "hacer": "Pida al estudiante que dé 3 golpes contando '¡UNO! - dos - tres' marcando fuerte el primero y suave los dos siguientes.",
                   "observar": ["1 · Marca una diferencia clara de volumen en el primer tiempo", "2 · Mantiene la agrupación ternaria constante", "3 · Sigue la regularidad del pulso sin detenerse"],
                   "sinProyector": "Utilice panderetos, claves o golpeteo de manos sobre las mesas del aula."},
        "caritas": [("¿Reconozco el golpe fuerte o acento en cada compás?", "iconos/1f941.svg"), ("¿Sé marcar ritmos en compases de 2 y 3 tiempos?", "iconos/1f3b6.svg"), ("¿Trabajé respetando el ritmo de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Vivenciamos los compases de 2/4 y 3/4, el acento fuerte inicial y la relación entre la métrica musical y las sumas repetidas.",
                 "palabras": [("compás", "iconos/1f941.svg"), ("acento", "iconos/1f3b6.svg"), ("bambuco", "iconos/1f550.svg")],
                 "invitacion": "Inviten al niño a aplaudir al ritmo de una canción en casa marcando fuerte el tiempo uno con una pisada en el suelo."},
    },
    # ------------------------------------------------------------------ 3. Danza y secuencias
    {
        "id": "danza", "unidad": "u3", "territorio": "Goma, periodo 2 · Danzas y tradiciones de Norte de Santander", "nombre": "Danza y secuencias", "titulo": "Pasos dancísticos, torbellino y desplazamientos en cuadrícula",
        "objetivo": "que el niño memorice y ejecute secuencias de 4 pasos dancísticos inspirados en el torbellino y la guabina, desplazándose sobre trayectorias en cuadrícula con cambios de dirección y giros en parejas.",
        "palabras": [
            ("torbellino", "iconos/1f483.svg", "Baile tradicional andino con desplazamientos y giros continuos"),
            ("guabina", "iconos/1f574.svg", "Danza folclórica de pasos suaves y elegantes en parejas"),
            ("cuadrícula de baile", "iconos/1f5fa.svg", "Guía en el piso para orientar avances, retrocesos y giros"),
            ("secuencia de 4 pasos", "iconos/1f483.svg", "Serie de 4 movimientos ejecutados en un orden estricto"),
            ("cambio de dirección", "iconos/1f5fa.svg", "Girar o cambiar el sentido del desplazamiento en el plano"),
        ],
        "frases": [
            "\"Damos 4 pasos hacia adelante en la cuadrícula y 4 pasos girando sobre nuestro eje como en el torbellino.\"",
            "\"En la guabina avanzamos con suavidad: uno, dos, tres, cuatro... y saludamos a la pareja con una venia.\"",
            "\"Sigue la línea dibujada en el piso: avanza dos casillas a la derecha y una casilla hacia arriba.\"",
            "\"Coordina tus movimientos con tu pareja sin perder el compás de la música regional.\"",
        ],
        "errores": [
            ("Pierde el orden de la secuencia de 4 pasos durante el baile", "Dificultad de memoria motriz secuencial", "Repita la consigna verbalizada: 'paso, paso, giro, venia' mientras ejecutan el movimiento."),
            ("Se confunde al cambiar de dirección hacia la izquierda o derecha", "Falta de consolidación de la lateralidad en el plano", "Coloque una cinta colorida en la muñeca derecha de los niños como referencia visual."),
            ("Se choca con las otras parejas en el espacio", "Mala distribución de la distancia personal en el aula", "Delimite en el suelo cuadrículas o aros de espacio personal para cada pareja."),
        ],
        "entorno": [
            "Las muestras culturales y bailes de torbellino en Pamplona, Salazar y Bochalema.",
            "Las fiestas patronales de Los Patios y Cúcuta con grupos de danza folclórica.",
            "La cuadrícula de la cancha o el patio del colegio para ensayar trayectorias.",
            "Las rondas y bailes tradicionales en las reuniones familiares nortesantandereanas.",
        ],
        "viene": "el tema \"El cuerpo se expresa\" de primero (niveles espaciales alto, medio y bajo, estatuas y trayectorias).",
        "prepara": "el tema \"Bailes de Norte de Santander\" de tercero (planimetría dancística, serpentinas y geometría en el plano).",
        "misiones": {},
        "juegosAula": [
            "**El mapa de baile:** los niños siguen las flechas marcadas en una cuadrícula en el piso (2 adelante, 1 giro, 2 atrás).",
            "**Torbellino en parejas:** cogidos de las manos, realizan 4 pasos de marcha y 4 pasos de giro sin soltarse al ritmo de la guabina.",
            "**Simón dice el paso:** Simón pide ejecutar el paso 1 (salto), 2 (giro), 3 (avance) o 4 (pose) en el orden indicado."
        ],
        "laminas": "Una lámina ilustrada con parejas luciendo trajes de torbellino y guabina, diagramas de cuadrículas con flechas de avance y secuencias numeradas 1-2-3-4.",
        "clases": {
            1: {"titulo": "Clase 1: la secuencia de 4 pasos del torbellino", "momentos": [
                (5, "**Saludo bailado.** Marcar 4 pasos sencillos en el sitio respondiendo al ritmo de la música", "hacer", "Música folclórica y voz", "Coordinación motriz básica", "Igual"),
                (10, "**Ensayando la secuencia.** Practicar en parejas la serie de 4 movimientos: 1 avanzo, 2 retrocedo, 3 giro, 4 venia", "hacer", "Espacio libre del aula", "Memorización de la secuencia de 4 pasos", "Igual: ensayo coreográfico", ["guia"]),
                (10, "**Láminas de danza regional.** Observación de los trajes y planimetrías del torbellino y la guabina", "mirar", "Láminas de danza", "Reconocimiento de trayectorias y giros", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"La ruta del baile\"** en parejas", "hacer", "Ficha 1, colores", "Trazado de trayectorias en una cuadrícula ilustrada", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi secuencia de baile fue: primero..., segundo...\"", "decir", "Plano de la ficha", "Secuenciación verbal de las acciones motrices", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Disfrute de la expresión corporal colectiva", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: desplazamientos en cuadrícula y el reto", "momentos": [
                (5, "**Calentamiento de direcciones.** Salta adelante, atrás, izquierda y derecha según la voz del docente", "hacer", "Cuerpo", "Orientación espacial rápida", "Igual"),
                (10, "**Montaje coreográfico en parejas.** Bailar el torbellino siguiendo un camino de 4 casillas marcadas en la cuadrícula del piso", "hacer", "Cintas en el piso, música", "Respeto del espacio y sincronía con la pareja", "Igual: laboratorio dancístico"),
                (10, "**Ficha 2 \"Paso a paso en la cuadrícula\"** en parejas", "hacer", "Ficha 2, crayolas", "Ordenamiento de la secuencia dancística de 1 a 4", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre danza y secuencias)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y demostración gráfica", ["prueba"]),
                (5, "**Observación de hacer.** Pedir a la pareja de niños que ejecute la secuencia completa de 4 pasos sin perder el orden", "decir", "Lista de cotejo coreográfica", "Memoria secuencial y fluidez en el desplazamiento", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "La ruta del baile", "consigna": "Traza con rojo el camino de 4 pasos en la cuadrícula siguiendo las flechas de avance y giro", "iconos": ["iconos/1f483.svg", "iconos/1f5fa.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f483.svg", "bailarín torbellino"), ("iconos/1f5fa.svg", "cuadrícula de pasos")]}],
             "guion": "\"Miren el mapa de baile para seguir las flechas (dos casillas adelante, una casilla al lado y un giro) y repasen el camino con crayola roja junto a su pareja.\"",
             "clave": "Seguimiento preciso de la trayectoria en cuadrícula respetando cambios de dirección."},
            {"titulo": "Paso a paso en la cuadrícula", "consigna": "Enumera de 1 a 4 las imágenes según la secuencia de la danza de la guabina", "iconos": ["iconos/1f574.svg", "iconos/1f483.svg"],
             "imagenes": [{"columnas": 4, "items": [("iconos/1f483.svg", "1 avanzo"), ("iconos/1f574.svg", "2 retrocedo"), ("iconos/1f483.svg", "3 giro"), ("iconos/1f574.svg", "4 venia")]}],
             "guion": "\"Ordenen los dibujos del baile (1 para avanzar, 2 para retroceder, 3 para dar el giro y 4 para la venia final) y escriban los números en las casillas.\"",
             "clave": "Secuenciación numérica lógica de 1 a 4 correspondiente a las fases del baile."},
        ],
        "decir": {"titulo": "Nuestra danza regional", "consigna": "Muestra con tu pareja la secuencia de 4 pasos y explícale a otra pareja cómo se desplazaron.", "iconos": ["iconos/1f483.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Bailamos el torbellino dando cuatro pasos en la cuadrícula.\"", "\"Giramos hacia la derecha sin perder la cuenta de cuatro.\"", "\"En el paso cuatro hicimos una venia elegante.\""],
                  "turnos": "Una pareja ejecuta la secuencia dancística mientras la pareja observadora verbaliza el orden de los 4 pasos vistos, y luego intercambian.",
                  "docente": "Evalúe la memoria kinestésica, la ubicación en cuadrícula y el trabajo colaborativo en parejas."},
        "prueba": {"intro": "Goma nos invita a bailar el torbellino y la guabina, así que escucha cada consigna que leerá el docente dos veces.",
                   "items": [
                       ("Encierra la imagen de la pareja bailando el torbellino tradicional", [("iconos/1f483.svg", "torbellino"), ("iconos/1f5ff.svg", "estatua"), ("iconos/1f3ad.svg", "máscara")], 1),
                       ("Encierra la cuadrícula con flechas que indica el camino del baile", [("iconos/1f5fa.svg", "cuadrícula baile"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra el dibujo que representa el paso de la venia elegante en la guabina", [("iconos/1f574.svg", "venia guabina"), ("iconos/1f941.svg", "tambor"), ("iconos/rectangulo.svg", "recta")], 1),
                       ("Encierra el número de pasos que forman nuestra secuencia de danza (4 pasos)", [("iconos/1f483.svg", "4 pasos"), ("iconos/1f3a8.svg", "paleta"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra el movimiento que muestra un cambio de dirección con un giro", [("iconos/1f483.svg", "giro"), ("iconos/1f5fa.svg", "recta"), ("iconos/1f590.svg", "huella")], 1),
                       ("Encierra los trajes típicos de los bailarines de nuestra región", [("iconos/1f574.svg", "traje típico"), ("iconos/1f3a9.svg", "sombrero magia"), ("iconos/triangulo.svg", "triángulo")], 1),
                   ],
                   "hacer": "Pida al niño que ejecute en la cuadrícula del suelo 2 pasos adelante, un giro de 360 grados y una venia final.",
                   "observar": ["1 · Mantiene la secuencia ordenada de los movimientos", "2 · Se orienta con precisión en la cuadrícula", "3 · Sincroniza el cuerpo con el pulso o conteo rítmico"],
                   "sinProyector": "Trace en el suelo del aula una retícula simple con tiza o cinta adhesiva."},
        "caritas": [("¿Memoricé y ejecuté la secuencia de 4 pasos de baile?", "iconos/1f483.svg"), ("¿Me orienté en la cuadrícula con avances y giros?", "iconos/1f5fa.svg"), ("¿Bailé con respeto y alegría junto a mi pareja?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Memorizamos secuencias de 4 pasos dancísticos inspirados en el torbellino y la guabina, guiándonos en una cuadrícula espacial.",
                 "palabras": [("torbellino", "iconos/1f483.svg"), ("guabina", "iconos/1f574.svg"), ("cuadrícula", "iconos/1f5fa.svg")],
                 "invitacion": "Pídanle al niño que le enseñe a la familia los 4 pasos del torbellino y bailen juntos en la sala de la casa."},
    },
    # ------------------------------------------------------------------ 4. Historias representadas
    {
        "id": "historias", "unidad": "u4", "territorio": "Goma, periodo 2 · Mitos y leyendas de Norte de Santander", "nombre": "Historias representadas", "titulo": "Guion gráfico, storyboard y relaciones de causa y efecto",
        "objetivo": "que el niño estructure pequeñas escenas teatrales improvisadas o dibujadas en un guion gráfico (storyboard) de 3 viñetas, identificando relaciones de causa y efecto en la acción dramática y caracterizando personajes.",
        "palabras": [
            ("storyboard", "iconos/1f4d6.svg", "Guion gráfico con viñetas que cuentan una historia en orden"),
            ("causa y efecto", "iconos/1f4a1.svg", "Una acción provoca una consecuencia en la historia"),
            ("viñeta inicial", "iconos/1f4d6.svg", "Primer cuadro que muestra dónde y cuándo empieza la escena"),
            ("viñeta final", "iconos/1f4d6.svg", "Cuadro de cierre que muestra cómo se resuelve la historia"),
            ("caracterización", "iconos/1f3ad.svg", "Dar voz, gestos y postura propia a cada personaje"),
        ],
        "frases": [
            "\"Dibuja en la primera viñeta a los niños caminando por el bosque del Catatumbo.\"",
            "\"¿Qué causa el susto de los personajes? El sonido misterioso del viento entre las hojas.\"",
            "\"El efecto de trabajar en equipo es que los personajes encuentran el camino de regreso a casa.\"",
            "\"Representen la historia usando un tono de voz alegre al inicio y de sorpresa en el momento del nudo.\"",
        ],
        "errores": [
            ("Dibuja las viñetas sin un orden temporal claro", "Falta de estructuración secuencial narrativa", "Recuerde la estructura: '1 qué pasó primero, 2 qué pasó después, 3 cómo terminó'."),
            ("No conecta la causa con el efecto en la actuación", "Dificultad de pensamiento lógico dramático", "Pregunte: 'Si el personaje tropieza (causa), ¿qué le pasa a su cuerpo o qué sonido hace (efecto)?'."),
            ("Habla muy bajo al caracterizar al personaje en la escena", "Inhibición al expresarse frente al público escolar", "Permita usar un títere de papel o disfraz sencillo para dar confianza a la voz."),
        ],
        "entorno": [
            "Los mitos y cuentos tradicionales nortesantandereanos: el duendecillo de los ríos, la leyenda del duende de Salazar, las historias del abuelo en Pamplona.",
            "La biblioteca de la escuela en Los Patios y Cúcuta con libros ilustrados y cómics infantiles.",
            "La creación de viñetas impresas para periódicos escolares o carteleras del aula.",
            "Las anécdotas de la vida cotidiana en la casa y el barrio contadas en familia.",
        ],
        "viene": "el tema \"Máscaras e historias\" de primero (caracterización de personajes con voz y máscaras geométricas).",
        "prepara": "el tema \"Teatro de papel\" de tercero (Kamishibai, encuadre visual y adaptación de leyendas).",
        "misiones": {},
        "juegosAula": [
            "**Causa y efecto en vivo:** el docente dice una causa ('¡Cayó un rayo!') y los niños actúan el efecto instantáneo con gestos.",
            "**El storyboard gigante:** en grupos de tres, cada niño dibuja una viñeta (inicio, nudo, desenlace) y luego actúan la historieta.",
            "**Dramatización relámpago:** sacan dos tarjetas de personajes (ej: un campesino y un pájaro) y crean un diálogo de un minuto."
        ],
        "laminas": "Una lámina ilustrada con la estructura de un storyboard de 3 viñetas, diagramas de causa-efecto (acción -> reacción) y caritas expresivas de personajes.",
        "clases": {
            1: {"titulo": "Clase 1: mi primer storyboard de 3 viñetas", "momentos": [
                (5, "**Saludo dramático.** Expresar con la cara emoción de sorpresa, alegría y misterio", "hacer", "Gesticulación facial", "Desinhibición gestual y expresividad", "Igual"),
                (10, "**Creación del guion gráfico.** Dibujar en una plantilla de 3 cuadros el inicio, la sorpresa y la solución de una leyenda local", "hacer", "Hojas con 3 viñetas, colores", "Estructuración temporal secuencial", "Igual: taller de historieta", ["guia"]),
                (10, "**Láminas de historias.** Análisis visual de viñetas de cómic e identificación de causas y efectos", "mirar", "Láminas de storyboard", "Reconocimiento de la secuencia narrativa", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"El orden de la historia\"** en parejas", "hacer", "Ficha 1, colores", "Secuenciación gráfica de inicio, nudo y desenlace", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En la viñeta uno pasa... y por eso en la viñeta dos...\"", "decir", "Storyboard impreso", "Explicación verbal de causa y consecuencia", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Orgullo por el relato creado", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: representando la escena y el reto", "momentos": [
                (5, "**Calentamiento de voces y efectos.** Producir sonidos de lluvia, viento y pasos para ambientar el teatro", "hacer", "Voz y percusión corporal", "Ambientación sonora de la escena", "Igual"),
                (10, "**Dramatización en parejas.** Caracterizar a los personajes del storyboard usando gestos, voces cambiadas y utilería sencilla", "hacer", "Objetos del aula, máscaras", "Expresión dramática y coherencia narrativa", "Igual: puesta en escena"),
                (10, "**Ficha 2 \"Causa y consecuencia en el teatro\"** en parejas", "hacer", "Ficha 2, crayolas", "Asociación visual entre una acción y su efecto", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de teatro e historietas)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y gráficos en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir a la pareja que actúe la escena de 3 momentos demostrando causa y efecto", "decir", "Lista de cotejo teatral", "Coherencia narrativa y caracterización del personaje", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "El orden de la historia", "consigna": "Dibuja en las 3 viñetas qué pasó al principio, la sorpresa del medio y la solución al final de la leyenda", "iconos": ["iconos/1f4d6.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 3, "items": [("iconos/1f4d6.svg", "viñeta 1 inicio"), ("iconos/1f4a1.svg", "viñeta 2 sorpresa/causa"), ("iconos/1f3ad.svg", "viñeta 3 solución/efecto")]}],
             "guion": "\"Creen su propia historieta en 3 viñetas mostrando en el cuadro 1 al personaje en el bosque, en el 2 algo que le sorprende y en el 3 cómo se resuelve, y luego muéstrenla a su compañero.\"",
             "clave": "Estructuración narrativa coherente distribuida en 3 viñetas secuenciales."},
            {"titulo": "Causa y consecuencia en el teatro", "consigna": "Une con una línea cada causa de la izquierda con su efecto en la derecha", "iconos": ["iconos/1f4a1.svg", "iconos/1f3ad.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f4a1.svg", "causa: sopló el viento"), ("iconos/1f3ad.svg", "efecto: se voló el sombrero")]}],
             "guion": "\"Unan la causa con su efecto pensando qué le pasa al sombrero del personaje (efecto) si el viento sopla fuerte (causa), y expliquen la relación con su pareja de trabajo.\"",
             "clave": "Asociación lógica correcta entre el estímulo causal y la consecuencia dramática."},
        ],
        "decir": {"titulo": "Mi historia en 3 momentos", "consigna": "Muestra tu storyboard a tu compañero y actúa la voz de tu personaje en la viñeta final.", "iconos": ["iconos/1f4d6.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi historia tiene tres viñetas: inicio, nudo y final.\"", "\"La causa del problema fue que el personaje se perdió.\"", "\"Cambié mi voz para hacer a la abuelita cuentera.\""],
                  "turnos": "Un niño narra su storyboard y actúa la viñeta central mientras su compañero explica cuál fue la causa del conflicto, y luego intercambian el rol.",
                  "docente": "Promueva el lenguaje narrativo: storyboard, viñeta, causa, efecto y caracterización vocal."},
        "prueba": {"intro": "Goma nos invita a contar historias, así que escucha con atención cada pregunta que leerá el docente dos veces.",
                   "items": [
                       ("Encierra el storyboard de 3 viñetas que cuenta una historia ordenada", [("iconos/1f4d6.svg", "storyboard 3 cuadros"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la bombilla que representa la idea de la causa que inicia la acción", [("iconos/1f4a1.svg", "causa idea"), ("iconos/1f941.svg", "tambor"), ("iconos/rectangulo.svg", "recta")], 1),
                       ("Encierra la máscara que muestra la caracterización de un personaje dramático", [("iconos/1f3ad.svg", "máscara personaje"), ("iconos/1f3a8.svg", "paleta"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra la viñeta inicial donde se presenta a los personajes del cuento", [("iconos/1f4d6.svg", "viñeta inicio"), ("iconos/1f483.svg", "baile"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la consecuencia o efecto provocado por la acción del personaje", [("iconos/1f3ad.svg", "efecto dramático"), ("iconos/1f5fa.svg", "mapa"), ("iconos/1f590.svg", "huella")], 1),
                       ("Encierra el libro abierto donde se recopilan las leyendas de nuestra región", [("iconos/1f4d6.svg", "libro de leyendas"), ("iconos/1f550.svg", "reloj"), ("iconos/270f.svg", "lápiz")], 1),
                   ],
                   "hacer": "Pida al estudiante que cuente una breve historia de 3 pasos (inicio, causa, efecto) y haga la voz del personaje principal.",
                   "observar": ["1 · Organiza la narración en 3 momentos cronológicos", "2 · Explicita la relación de causa y efecto", "3 · Utiliza inflexiones de voz y gestos para caracterizar"],
                   "sinProyector": "Utilice las plantillas impresas de storyboards dibujadas por los estudiantes."},
        "caritas": [("¿Organicé mi historia en un storyboard de 3 viñetas?", "iconos/1f4d6.svg"), ("¿Reconocí las relaciones de causa y efecto en la escena?", "iconos/1f4a1.svg"), ("¿Escuché con atención las dramatizaciones de mis pares?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Creamos guiones gráficos (storyboards) de 3 viñetas, identificamos causas y efectos dramáticos y caracterizamos personajes con la voz y el gesto.",
                 "palabras": [("storyboard", "iconos/1f4d6.svg"), ("causa", "iconos/1f4a1.svg"), ("personaje", "iconos/1f3ad.svg")],
                 "invitacion": "Inviten al niño a contarle a la familia un cuento en 3 partes: qué pasó al inicio, qué causó la emoción y cómo terminó la aventura."},
    },
]

# Temas: u1: mosaicos, u2: compases, u3: danza, u4: historias
# Codepoints: 1f5bc, 1f3a8, 1f5fa, 1f941, 1f3b6, 1f550, 1f483, 1f574, 1f4d6, 1f4a1, 1f3ad, 1f58d, 1f443, 1f3b8, 1f3a4, 1f3a9, 1f440, 1f91d, 270f, circulo, cuadrado, triangulo, rectangulo

import pathlib as _pl  # noqa: E402
import runpy as _rp  # noqa: E402

TEMAS += _rp.run_path(str(_pl.Path(__file__).with_name("artistica-2-b.py")))["TEMAS"]
