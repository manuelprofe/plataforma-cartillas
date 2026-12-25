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
        "objetivo": "que el niño diseñe mosaicos bidimensionales en papel, encajando cuadrados y triángulos para recubrir la superficie sin huecos y aplicando reglas de color.",
        "palabras": [
            ("mosaico", "iconos/mosaico.svg", "Composición formada por pequeñas piezas encajadas"),
            ("teselación", "iconos/teselacion.svg", "Recubrimiento del plano con figuras sin dejar espacios vacíos"),
            ("colores cálidos", "iconos/colores-calidos.svg", "Tonos amarillos, naranjas y rojos que transmiten calor"),
            ("colores fríos", "iconos/colores-frios.svg", "Tonos azules, verdes y violetas que transmiten frescura"),
            ("patrón de color", "iconos/patron-color.svg", "Secuencia de colores que se repite según una regla"),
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
            {"titulo": "Mi baldosa geométrica", "consigna": "Pinta los cuadrados de rojo y los triángulos de amarillo, sin dejar huecos", "iconos": ["iconos/1f58d.svg", "iconos/1f440.svg"],
             "lienzo": "Un mosaico de 32 cuadros en el que unos están enteros y otros partidos en dos triángulos.",
             "guion": "Recorran una fila con el dedo y nombren cada pieza, si es cuadrado o triángulo. Pregunte: \"¿Cuántos triángulos se necesitan para tapar un cuadrado?\" Al final revisan con su pareja que no quede ninguna pieza en blanco.",
             "clave": "Todas las piezas están pintadas, los cuadrados de rojo y los triángulos de amarillo. Dos triángulos cubren lo mismo que un cuadrado."},
            {"titulo": "Mosaico de cálidos y fríos", "consigna": "Pinta la fila del sol con colores cálidos y la del copo con colores fríos", "iconos": ["iconos/1f58d.svg", "iconos/1f440.svg"],
             "lienzo": "Dos filas de seis baldosas, una marcada con un sol y otra con un copo de nieve.",
             "guion": "Pregunte qué colores les recuerdan el calor y cuáles el agua o el hielo. Luego cada pareja separa sus crayolas en dos grupos antes de pintar. Dentro de una fila pueden inventar un patrón que se repita.",
             "clave": "Fila del sol: rojos, naranjas y amarillos. Fila del copo: azules, verdes y morados."},
        ],
        "decir": {"titulo": "El patrón de mi mosaico", "consigna": "Muestra tu mosaico a tu compañero y explícale qué regla de figuras y colores usaste.", "iconos": ["iconos/mosaico.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi mosaico no tiene espacios vacíos entre las figuras.\"", "\"Usé colores cálidos como el rojo y el naranja.\"", "\"Repetí el patrón: un cuadrado azul y un triángulo verde.\""],
                  "turnos": "Un niño describe la secuencia de su mosaico mientras su compañero señala una figura y verifica si cumple la regla del patrón, y luego cambian.",
                  "docente": "Observe el manejo del vocabulario técnico: teselación, recubrimiento, colores cálidos, fríos y patrón."},
        "prueba": {"intro": "Goma nos invita a crear mosaicos en esta prueba que evalúa lo aprendido y sirve como diagnóstico del pensamiento plástico y espacial del grado anterior, mientras el docente lee la pregunta dos veces.",
                   "items": [
                       ("¿En cuál dibujo las figuras encajan sin dejar huecos?", [("iconos/con-huecos.svg", "círculos"), ("iconos/teselacion.svg", "triángulos"), ("iconos/sin-capas.svg", "cuadrados separados")], 2, "dibujo"),
                       ("¿Cuáles son colores cálidos?", ["rojo, naranja y amarillo", "azul, verde y morado", "blanco, gris y negro"], 1, "texto"),
                       ("¿Cuáles son colores fríos?", ["amarillo y naranja", "rojo y amarillo", "azul y verde"], 3, "texto"),
                       ("El patrón es rojo, amarillo, azul, rojo, amarillo… ¿Qué color sigue?", ["rojo", "azul", "amarillo"], 2, "texto"),
                       ("¿Con cuál figura no puedes cubrir el piso sin dejar huecos?", [("iconos/cuadrado.svg", "cuadrado"), ("iconos/triangulo.svg", "triángulo"), ("iconos/circulo.svg", "círculo")], 3, "ambos"),
                       ("¿En dónde puedes ver un mosaico?", ["en un piso de baldosas", "en un vaso de agua", "en una pared lisa"], 1, "texto"),
                   ],
                   "hacer": "Pida al estudiante que arme con 4 fichas de cartulina una teselación sobre la mesa y mencione un color cálido y uno frío.",
                   "observar": ["1 · Encaja las fichas sin superponerlas ni dejar grietas", "2 · Reconoce las figuras geométricas utilizadas", "3 · Identifica correctamente la temperatura de los colores"],
                   "sinProyector": "Utilice retículas de papel impresas o baldosas recortadas en cartulina de colores."},
        "caritas": [("¿Puedo cubrir una hoja con figuras sin dejar huecos?", "iconos/teselacion.svg"), ("¿Distingo los colores cálidos de los fríos?", "iconos/colores-calidos.svg"), ("¿Trabajé en equipo?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Diseñamos mosaicos y teselaciones encajando cuadrados y triángulos, y aplicamos patrones de colores cálidos y fríos.",
                 "palabras": [("mosaico", "iconos/mosaico.svg"), ("cálidos", "iconos/colores-calidos.svg"), ("teselación", "iconos/teselacion.svg")],
                 "invitacion": "Busquen en la casa las baldosas de la cocina o del baño y pídanle al niño que muestre cómo encajan las figuras sin dejar huecos."},
    },
    # ------------------------------------------------------------------ 2. Compases y sumas
    {
        "id": "compases", "unidad": "u2", "nombre": "Compases y sumas", "titulo": "El compás de 2/4 y 3/4 como grupos iguales de tiempo",
        "objetivo": "que el niño perciba e interprete compases de 2 y 3 tiempos reconociendo el acento inicial y comprendiendo la métrica musical como la agrupación de impulsos rítmicos en sumas repetidas.",
        "palabras": [
            ("compás binario", "iconos/compas-2.svg", "Agrupación de dos tiempos: UN-dos, UN-dos"),
            ("compás ternario", "iconos/compas-3.svg", "Agrupación de tres tiempos de vals o bambuco: UN-dos-tres"),
            ("acento inicial", "iconos/acento.svg", "El golpe más fuerte que indica el inicio de cada compás"),
            ("suma repetida", "iconos/suma-repetida.svg", "Sumar grupos iguales de tiempos (2+2+2 o 3+3+3)"),
            ("metrónomo visual", "iconos/metronomo.svg", "Guía que marca la velocidad y el acento de la música"),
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
            {"titulo": "Contando compases", "consigna": "Pinta de rojo el primer golpe de cada compás, que es el más fuerte", "iconos": ["iconos/1f442.svg", "iconos/1f58d.svg"],
             "lienzo": "Un renglón con cuatro compases de 2 tiempos y otro con tres compases de 3 tiempos.",
             "guion": "Marquen los dos renglones con el cuerpo: \"UN, dos, UN, dos\" y después \"UN, dos, tres\", con el uno más fuerte. Explique que las rayas separan un compás del otro, y que después de cada raya siempre viene un golpe fuerte.",
             "clave": "Arriba quedan 4 golpes rojos, uno en cada compás de dos tiempos. Abajo quedan 3, uno en cada compás de tres tiempos."},
            {"titulo": "Sumas rítmicas en la partitura", "consigna": "Cuenta los tiempos de los dos compases y escribe el total", "iconos": ["iconos/1f442.svg", "iconos/270f.svg"],
             "lienzo": "Tres parejas de compases dibujados con círculos, cada una con su suma: 2 más 2, 3 más 3 y 2 más 3.",
             "guion": "Un niño lleva el primer compás con las palmas y su pareja sigue con el segundo, sin parar. Pregunte: \"¿Cuántas palmadas sonaron entre los dos?\" Después escriben la suma.",
             "clave": "2 + 2 = 4, 3 + 3 = 6 y 2 + 3 = 5."},
        ],
        "decir": {"titulo": "Mi compás acentuado", "consigna": "Percute un compás de 2 o 3 tiempos frente a tu compañero e indícale dónde está el acento.", "iconos": ["iconos/compas-3.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi compás es de 3 tiempos y el acento está en el primero.\"", "\"Si sumo dos compases de 2 tiempos tengo 4 golpes.\"", "\"El bambuco suena en compás de tres tiempos.\""],
                  "turnos": "Un niño percute el ritmo mientras su compañero dice si el compás fue de 2 o de 3 tiempos identificando el golpe fuerte, y luego intercambian.",
                  "docente": "Promueva el uso de conceptos: compás binario, ternario, acento inicial y suma de tiempos."},
        "prueba": {"intro": "Goma nos invita a escuchar los compases en esta prueba que diagnostica la percepción rítmica traída del grado anterior y evalúa el compás actual.",
                   "items": [
                       ("¿Cuál dibujo muestra un compás de 3 tiempos?", [("iconos/compas-2.svg", "dos tiempos"), ("iconos/compas-4.svg", "cuatro tiempos"), ("iconos/compas-3.svg", "tres tiempos")], 3, "dibujo"),
                       ("En cada compás, ¿cuál golpe suena más fuerte?", ["el primero", "el último", "todos suenan igual"], 1, "texto"),
                       ("Hay tres compases de 2 tiempos: 2 + 2 + 2. ¿Cuántos tiempos son?", ["4", "6", "8"], 2, "texto"),
                       ("El vals se cuenta «UN, dos, tres». ¿De cuántos tiempos es cada compás?", ["de 2 tiempos", "de 4 tiempos", "de 3 tiempos"], 3, "texto"),
                       ("¿Qué hace el metrónomo?", ["toca la melodía", "marca la velocidad de la música", "sube el volumen"], 2, "texto"),
                       ("Hay dos compases de 3 tiempos: 3 + 3. ¿Cuántos tiempos son?", ["6", "5", "9"], 1, "texto"),
                   ],
                   "hacer": "Pida al estudiante que dé 3 golpes contando '¡UNO! - dos - tres' marcando fuerte el primero y suave los dos siguientes.",
                   "observar": ["1 · Marca una diferencia clara de volumen en el primer tiempo", "2 · Mantiene la agrupación ternaria constante", "3 · Sigue la regularidad del pulso sin detenerse"],
                   "sinProyector": "Utilice panderetos, claves o golpeteo de manos sobre las mesas del aula."},
        "caritas": [("¿Siento cuál es el golpe más fuerte?", "iconos/acento.svg"), ("¿Puedo marcar ritmos de 2 y de 3 tiempos?", "iconos/compas-3.svg"), ("¿Seguí el ritmo de mis compañeros?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Vivenciamos los compases de 2/4 y 3/4, el acento fuerte inicial y la relación entre la métrica musical y las sumas repetidas.",
                 "palabras": [("compás", "iconos/compas-2.svg"), ("acento", "iconos/acento.svg"), ("bambuco", "iconos/1f483.svg")],
                 "invitacion": "Inviten al niño a aplaudir al ritmo de una canción en casa marcando fuerte el tiempo uno con una pisada en el suelo."},
    },
    # ------------------------------------------------------------------ 3. Danza y secuencias
    {
        "id": "danza", "unidad": "u3", "territorio": "Goma, periodo 2 · Danzas y tradiciones de Norte de Santander", "nombre": "Danza y secuencias", "titulo": "Pasos dancísticos, torbellino y desplazamientos en cuadrícula",
        "objetivo": "que el niño memorice y ejecute secuencias de 4 pasos dancísticos inspirados en el torbellino y la guabina, desplazándose sobre trayectorias en cuadrícula con cambios de dirección y giros en parejas.",
        "palabras": [
            ("torbellino", "iconos/1f483.svg", "Baile tradicional andino con desplazamientos y giros continuos"),
            ("guabina", "iconos/guabina.svg", "Danza folclórica de pasos suaves y elegantes en parejas"),
            ("cuadrícula de baile", "iconos/cuadricula-pasos.svg", "Guía en el piso para orientar avances, retrocesos y giros"),
            ("secuencia de 4 pasos", "iconos/cuatro-pasos.svg", "Serie de 4 movimientos ejecutados en un orden estricto"),
            ("cambio de dirección", "iconos/cambio-direccion.svg", "Girar o cambiar el sentido del desplazamiento en el plano"),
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
            {"titulo": "La ruta del baile", "consigna": "Sigue las seis flechas desde el niño y encierra el dibujo al que llega", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Seis flechas numeradas y una cuadrícula con un niño, una flor, una estrella, un sol, una luna y una casa.",
             "guion": "Explique que cada flecha es un paso de una sola casilla. Cuentan los pasos en voz alta y los marcan con un punto. Antes de hacerlo en la hoja, pueden caminar la misma ruta sobre las baldosas del salón.",
             "clave": "Los pasos son derecha, derecha, arriba, arriba, derecha y arriba, así que el niño llega a la flor."},
            {"titulo": "Paso a paso en la cuadrícula", "consigna": "Lee cómo es el baile y numera los dibujos en ese orden", "iconos": ["iconos/1f4d6.svg", "iconos/270f.svg"],
             "lienzo": "La frase «Primero avanzan, después retroceden, luego giran y al final hacen la venia» y cuatro cuadros de una pareja que baila, en desorden.",
             "guion": "Lean la frase juntos y hagan cada movimiento al nombrarlo. Pregunte qué palabras cuentan el orden: primero, después, luego y al final. Con eso, cada pareja numera los cuadros de 1 a 4.",
             "clave": "De izquierda a derecha: 3 (giran), 4 (hacen la venia), 1 (avanzan) y 2 (retroceden)."},
        ],
        "decir": {"titulo": "Nuestra danza regional", "consigna": "Muestra con tu pareja la secuencia de 4 pasos y explícale a otra pareja cómo se desplazaron.", "iconos": ["iconos/cuatro-pasos.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Bailamos el torbellino dando cuatro pasos en la cuadrícula.\"", "\"Giramos hacia la derecha sin perder la cuenta de cuatro.\"", "\"En el paso cuatro hicimos una venia elegante.\""],
                  "turnos": "Una pareja ejecuta la secuencia dancística mientras la pareja observadora verbaliza el orden de los 4 pasos vistos, y luego intercambian.",
                  "docente": "Evalúe la memoria kinestésica, la ubicación en cuadrícula y el trabajo colaborativo en parejas."},
        "prueba": {"intro": "Goma nos invita a bailar el torbellino y la guabina, así que escucha cada consigna que leerá el docente dos veces.",
                   "items": [
                       ("¿Cuál es un baile tradicional de los Andes colombianos?", ["el ballet", "el torbellino", "el tango"], 2, "texto"),
                       ("¿Cuál dibujo muestra un cambio de dirección?", [("iconos/cambio-direccion.svg", "girar y seguir"), ("iconos/camino-recto.svg", "seguir derecho"), ("iconos/paso-atras.svg", "ir hacia atrás")], 1, "dibujo"),
                       ("La secuencia tiene 4 pasos y ya dimos 3. ¿Cuántos faltan?", ["2", "4", "1"], 3, "texto"),
                       ("¿Cómo se baila la guabina?", ["con saltos muy fuertes", "con pasos suaves y en pareja", "cada quien solo y sin música"], 2, "texto"),
                       ("¿Cómo se hacen los pasos de una secuencia?", ["siempre en el mismo orden", "en cualquier orden", "todos a la vez"], 1, "texto"),
                       ("¿Para qué sirve la cuadrícula en el piso?", ["para decorar el salón", "para contar a los niños", "para saber hacia dónde avanzar"], 3, "texto"),
                   ],
                   "hacer": "Pida al niño que ejecute en la cuadrícula del suelo 2 pasos adelante, un giro de 360 grados y una venia final.",
                   "observar": ["1 · Mantiene la secuencia ordenada de los movimientos", "2 · Se orienta con precisión en la cuadrícula", "3 · Sincroniza el cuerpo con el pulso o conteo rítmico"],
                   "sinProyector": "Trace en el suelo del aula una retícula simple con tiza o cinta adhesiva."},
        "caritas": [("¿Recuerdo en orden los cuatro pasos del baile?", "iconos/cuatro-pasos.svg"), ("¿Sé avanzar, retroceder y girar en la cuadrícula?", "iconos/cuadricula-pasos.svg"), ("¿Bailé con respeto y alegría?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Memorizamos secuencias de 4 pasos dancísticos inspirados en el torbellino y la guabina, guiándonos en una cuadrícula espacial.",
                 "palabras": [("torbellino", "iconos/1f483.svg"), ("guabina", "iconos/guabina.svg"), ("cuadrícula", "iconos/cuadricula-pasos.svg")],
                 "invitacion": "Pídanle al niño que le enseñe a la familia los 4 pasos del torbellino y bailen juntos en la sala de la casa."},
    },
    # ------------------------------------------------------------------ 4. Historias representadas
    {
        "id": "historias", "unidad": "u4", "territorio": "Goma, periodo 2 · Mitos y leyendas de Norte de Santander", "nombre": "Historias representadas", "titulo": "Guion gráfico, storyboard y relaciones de causa y efecto",
        "objetivo": "que el niño estructure pequeñas escenas teatrales improvisadas o dibujadas en un guion gráfico (storyboard) de 3 viñetas, identificando relaciones de causa y efecto en la acción dramática y caracterizando personajes.",
        "palabras": [
            ("storyboard", "iconos/storyboard.svg", "Guion gráfico con viñetas que cuentan una historia en orden"),
            ("causa y efecto", "iconos/causa-efecto.svg", "Una acción provoca una consecuencia en la historia"),
            ("viñeta inicial", "iconos/vineta-inicial.svg", "Primer cuadro que muestra dónde y cuándo empieza la escena"),
            ("viñeta final", "iconos/vineta-final.svg", "Cuadro de cierre que muestra cómo se resuelve la historia"),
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
            {"titulo": "El orden de la historia", "consigna": "Dibuja tu historia: cómo empieza, qué sorpresa pasa y cómo termina", "iconos": ["iconos/1f914.svg", "iconos/270f.svg"],
             "lienzo": "Tres cuadros vacíos con los títulos Inicio, Sorpresa y Final, y una raya para escribir debajo de cada uno.",
             "guion": "Ayúdelos a pensar antes de dibujar: \"¿Quién es tu personaje y dónde está? ¿Qué le pasa que no esperaba? ¿Cómo se arregla?\" Pueden contarle la historia a su pareja primero. En las rayas escriben una palabra o una frase corta.",
             "clave": "Los tres cuadros cuentan la misma historia y están en orden, con el mismo personaje. En el último se resuelve lo que pasó en el segundo."},
            {"titulo": "Causa y consecuencia en el teatro", "consigna": "Une cada cosa con lo que pasa después", "iconos": ["iconos/1f914.svg", "iconos/270f.svg"],
             "lienzo": "A la izquierda la lluvia, el viento y una semilla; a la derecha una cometa, una planta que nace y un paraguas.",
             "guion": "Haga preguntas de la vida diaria: \"Si empieza a llover, ¿qué sacamos? Si hay buen viento, ¿a qué jugamos?\" Pídales que expliquen cada unión con la palabra «porque».",
             "clave": "La lluvia va con el paraguas, el viento con la cometa y la semilla con la planta que nace."},
        ],
        "decir": {"titulo": "Mi historia en 3 momentos", "consigna": "Muestra tu storyboard a tu compañero y actúa la voz de tu personaje en la viñeta final.", "iconos": ["iconos/storyboard.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi historia tiene tres viñetas: inicio, nudo y final.\"", "\"La causa del problema fue que el personaje se perdió.\"", "\"Cambié mi voz para hacer a la abuelita cuentera.\""],
                  "turnos": "Un niño narra su storyboard y actúa la viñeta central mientras su compañero explica cuál fue la causa del conflicto, y luego intercambian el rol.",
                  "docente": "Promueva el lenguaje narrativo: storyboard, viñeta, causa, efecto y caracterización vocal."},
        "prueba": {"intro": "Goma nos invita a contar historias, así que escucha con atención cada pregunta que leerá el docente dos veces.",
                   "items": [
                       ("¿Qué es un storyboard?", ["una canción corta", "una historia dibujada en cuadros", "un títere de papel"], 2, "texto"),
                       ("Llovió mucho y el río creció. ¿Cuál fue la causa?", ["llovió mucho", "el río creció", "salió el sol"], 1, "texto"),
                       ("No sonó el despertador y Ana llegó tarde. ¿Cuál fue el efecto?", ["no sonó el despertador", "Ana desayunó", "Ana llegó tarde"], 3, "texto"),
                       ("¿Qué muestra la primera viñeta?", ["cómo empieza la historia", "cómo termina la historia", "quién la dibujó"], 1, "texto"),
                       ("¿En cuál dibujo está señalada la viñeta donde todo se resuelve?", [("iconos/vineta-inicial.svg", "la primera"), ("iconos/vineta-media.svg", "la segunda"), ("iconos/vineta-final.svg", "la última")], 3, "dibujo"),
                       ("Vas a hacer el papel de un abuelo. ¿Qué cambias?", ["el título de la historia", "la voz y la manera de caminar", "el número de viñetas"], 2, "texto"),
                   ],
                   "hacer": "Pida al estudiante que cuente una breve historia de 3 pasos (inicio, causa, efecto) y haga la voz del personaje principal.",
                   "observar": ["1 · Organiza la narración en 3 momentos cronológicos", "2 · Explicita la relación de causa y efecto", "3 · Utiliza inflexiones de voz y gestos para caracterizar"],
                   "sinProyector": "Utilice las plantillas impresas de storyboards dibujadas por los estudiantes."},
        "caritas": [("¿Mi historia tiene inicio, sorpresa y final?", "iconos/storyboard.svg"), ("¿Puedo decir por qué pasó cada cosa?", "iconos/causa-efecto.svg"), ("¿Escuché las historias de los demás?", "iconos/1f442.svg")],
        "casa": {"vimos": "Creamos guiones gráficos (storyboards) de 3 viñetas, identificamos causas y efectos dramáticos y caracterizamos personajes con la voz y el gesto.",
                 "palabras": [("storyboard", "iconos/storyboard.svg"), ("causa", "iconos/causa-efecto.svg"), ("personaje", "iconos/1f3ad.svg")],
                 "invitacion": "Inviten al niño a contarle a la familia un cuento en 3 partes: qué pasó al inicio, qué causó la emoción y cómo terminó la aventura."},
    },
]

# Temas: u1: mosaicos, u2: compases, u3: danza, u4: historias
# Codepoints: 1f5bc, 1f3a8, 1f5fa, 1f941, 1f3b6, 1f550, 1f483, 1f574, 1f4d6, 1f4a1, 1f3ad, 1f58d, 1f443, 1f3b8, 1f3a4, 1f3a9, 1f440, 1f91d, 270f, circulo, cuadrado, triangulo, rectangulo

import pathlib as _pl  # noqa: E402
import runpy as _rp  # noqa: E402

TEMAS += _rp.run_path(str(_pl.Path(__file__).with_name("artistica-2-b.py")))["TEMAS"]
