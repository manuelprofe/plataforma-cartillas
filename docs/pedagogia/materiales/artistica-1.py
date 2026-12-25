# Materiales del docente de Educación Artística · Grado 1.º · Periodos 1 y 2 (El cuaderno de Goma).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3 o 4], número de la respuesta).
# Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 1"
HORA_TIPO = ("Clase de 45 minutos para primer grado: 5 saludo y activación motriz · 10 vivencia corporal o rítmica (hacer) · "
             "10 observación guiada o láminas (mirar) · 10 trabajo práctico en parejas o ficha en papel · 5 decir (expresión verbal) · "
             "5 cierre con caritas de autoevaluación. El arte en primero consolida el paso de la exploración sensorial al dominio del trazo, el pulso y la forma. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 1. Puntos, líneas y huellas
    {
        "id": "lineas", "unidad": "u1", "nombre": "Puntos, líneas y huellas", "titulo": "Puntos, tramas y líneas de las casonas de Pamplona",
        "objetivo": "que el niño reconozca el punto y la línea como elementos básicos del lenguaje visual, aplicando líneas rectas, curvas, en zigzag y punteadas para componer tramas y paisajes de la arquitectura de Pamplona.",
        "palabras": [
            ("línea recta", "iconos/linea-recta.svg", "Trazo firme y directo sin desviarse"),
            ("línea curva", "iconos/linea-curva.svg", "Trazo suave que gira como las colinas de Pamplona"),
            ("línea en zigzag", "iconos/linea-zigzag.svg", "Trazo con puntas continuas como las montañas del páramo"),
            ("tramas de puntos", "iconos/trama-puntos.svg", "Conjunto de puntos juntos que crean textura visual"),
            ("huella visual", "iconos/huella-lapiz.svg", "Marca que deja el pincel o el lápiz sobre el plano"),
        ],
        "frases": [
            "\"Observa los bordes de los tejados coloniales de Pamplona: las tejas forman líneas curvas y las paredes líneas rectas.\"",
            "\"Dibuja una lluvia de puntos apretados para darle textura de piedra a la calle de la ciudad.\"",
            "\"Sigue el camino del zigzag con la crayola sin levantar la mano del papel.\"",
            "\"Combina líneas rectas verticales y horizontales para formar la ventana de una casona tradicional.\"",
        ],
        "errores": [
            ("Confunde línea en zigzag con curva", "Falta de precisión en los vértices del trazo", "Muestre en el tablero cómo la curva gira suavemente mientras el zigzag hace puntas afiladas como picos de montaña."),
            ("Aprieta demasiado el lápiz al hacer puntos", "Tensión motriz en la mano al puntear", "Enseñe a dar golpecitos suaves con la yema del dedo o la punta del pincel como si cayeran gotas de agua."),
            ("Se sale del marco de la ficha", "Dificultad para autorregular el espacio bidimensional", "Delimite el borde de la hoja con una línea gruesa de crayola para servir de barrera visual."),
        ],
        "entorno": [
            "Las casonas coloniales de Pamplona: sus ventanas rectangulares, puertas de madera y tejados ondulados.",
            "Los senderos del páramo de Santurbán: caminos con piedras en zigzag y vegetación tupida de puntos.",
            "El parque principal de Los Patios: adoquines con líneas rectas e hileras de baldosas.",
            "El salón de clases en Cúcuta: marcos de ventanas, bordes del tablero y baldosas del piso.",
        ],
        "viene": "el tema \"Trazos libres y mi cuerpo\" de transición (el garabateo libre y el contorno del propio cuerpo).",
        "prepara": "el tema \"Mosaicos de colores\" de segundo (patrones geométricos, recubrimiento del plano y combinación de formas).",
        "misiones": {},
        "juegosAula": [
            "**Dibujantes en la espalda:** en parejas, un niño traza con el dedo una línea recta, curva o zigzag en la espalda de su compañero y este adivina cuál es.",
            "**Paseo de las líneas:** los niños caminan por el salón siguiendo líneas rectas marcadas en el piso, luego saltan sobre líneas onduladas.",
            "**Lluvia de puntos:** al ritmo del pandereto, los niños dan pequeños toques en una hoja blanca simulando la lluvia sobre Pamplona."
        ],
        "laminas": "Una lámina ilustrada de casonas de Pamplona resaltando líneas rectas en paredes, curvas en tejados, zigzags en rejas y puntos en empedrados.",
        "clases": {
            1: {"titulo": "Clase 1: las líneas de mi ciudad", "momentos": [
                (5, "**Saludo de líneas.** Trazar en el aire con la mano líneas rectas horizontales, verticales y curvas", "hacer", "Su voz y manos", "Si reconoce las direcciones de la línea", "Igual"),
                (10, "**Trazos guiados en papel.** En parejas, dibujar en papel grande un paisaje de Pamplona combinando líneas rectas y curvas", "hacer", "Papel periódico, crayolas", "Dominio del brazo al trazar", "Igual: actividad física", ["guia"]),
                (10, "**Láminas de líneas y tramas.** Proyección o visualización de arquitectura colonial y texturas", "mirar", "Láminas de trazos", "Identificación visual de rectas y curvas", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Líneas en la casona\"** en parejas", "hacer", "Ficha 1, colores", "Precisión al unir puntos y repasar bordes", "Igual", ["ficha-1"]),
                (5, "**Decir.** Señalar en la hoja dónde hay una línea recta y dónde una curva", "decir", "Fichas de trabajo", "Uso del vocabulario geométrico-artístico", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Evaluación de la seguridad al trazar", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: tramas y textura de puntos", "momentos": [
                (5, "**Juego motriz de puntos.** Dar toques de dedos sobre la mesa imitando gotas finas de lluvia", "hacer", "Manos y mesa", "Agilidad y control de los dedos", "Igual"),
                (10, "**Construcción de tramas.** Llenar siluetas de frutas o piedras agrupando puntos de colores con marcadores o crayolas", "hacer", "Marcadores suaves, hojas", "Regularidad y agrupación del punto", "Igual: trabajo manual"),
                (10, "**Ficha 2 \"Textura de piedra y montañas\"** en parejas", "hacer", "Ficha 2, crayolas", "Combinación de trama de puntos y línea zigzag", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre líneas y puntos)", "mirar", "Tarjetas o proyector", "Registro de respuestas en clave", "Lectura del docente y muestra en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al niño que dibuje en el tablero una línea recta, una curva y tres puntos apretados", "decir", "Tiza y tablero", "Pauta de cotejo motriz y conceptual", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Líneas en la casona", "consigna": "Repasa con rojo las líneas rectas de la casa y con azul las curvas", "iconos": ["iconos/1f440.svg", "iconos/1f58d.svg"],
             "lienzo": "La fachada de una casona con techo de tejas curvas, puerta en arco y dos ventanas.",
             "guion": "Pregunte: \"¿Qué partes de la casa van derechas? ¿Y cuáles se doblan?\" Deje que las sigan con el dedo antes de usar las crayolas. Si puede, busquen también líneas rectas y curvas en el salón.",
             "clave": "En rojo: paredes, ventanas, el borde del techo y los lados de la puerta. En azul: las tejas onduladas y el arco de la puerta."},
            {"titulo": "Textura de piedra y montañas", "consigna": "Sigue las montañas en zigzag y llena el camino de puntos", "iconos": ["iconos/270f.svg", "iconos/1f440.svg"],
             "lienzo": "Un paisaje con el comienzo de unas montañas en zigzag, el sol, una casa y un camino vacío.",
             "guion": "Empiecen en el aire: suban y bajen la mano para hacer el zigzag. Después repasan la parte punteada y la continúan solos hasta el otro lado. El camino es de piedritas, así que lo llenan con muchos puntos juntos.",
             "clave": "Las montañas siguen en zigzag, con puntas, hasta cerca del sol. El camino tiene bastantes puntos, sin rayas."},
        ],
        "decir": {"titulo": "Mi paisaje de líneas", "consigna": "Muestra tu dibujo a tu compañero y dile dónde usaste líneas rectas, curvas y puntos.", "iconos": ["iconos/linea-curva.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Las paredes de mi casona son líneas rectas.\"", "\"El camino tiene textura hecha con muchos puntos.\"", "\"Hice líneas en zigzag para las montañas de Pamplona.\""],
                  "turnos": "Un niño señala un tipo de línea en su obra y explica cómo la hizo mientras su compañero busca una línea similar en su trabajo, y luego cambian.",
                  "docente": "Observe el uso apropiado de las palabras técnica: línea recta, curva, zigzag y trama de puntos."},
        "prueba": {"intro": "Goma nos invita a repasar las líneas y puntos en esta prueba que evalúa lo aprendido y sirve como diagnóstico de los trazos de transición; el docente lee cada ítem dos veces y el niño encierra el dibujo.",
                   "items": [
                       ("¿Cuál línea va derecha, sin doblarse?", [("iconos/linea-curva.svg", "línea curva"), ("iconos/linea-recta.svg", "línea recta"), ("iconos/linea-zigzag.svg", "línea en zigzag")], 2),
                       ("¿Cuál línea sube y baja con puntas, como las montañas?", [("iconos/linea-zigzag.svg", "línea en zigzag"), ("iconos/linea-ondulada.svg", "línea ondulada"), ("iconos/linea-recta.svg", "línea recta")], 1),
                       ("¿Cuál línea se dobla suave, como el borde de un plato?", [("iconos/linea-recta.svg", "línea recta"), ("iconos/linea-zigzag.svg", "línea en zigzag"), ("iconos/linea-curva.svg", "línea curva")], 3),
                       ("¿Cuál cuadro está lleno de puntos?", [("iconos/trama-rayas.svg", "trama de rayas"), ("iconos/trama-puntos.svg", "trama de puntos"), ("iconos/hoja-lisa.svg", "sin trama")], 2),
                       ("¿Cuál tiene los bordes rectos?", [("iconos/1fa9f.svg", "ventana"), ("iconos/26bd.svg", "pelota"), ("iconos/1f34e.svg", "manzana")], 1),
                       ("¿Cuál muestra la marca que deja el lápiz?", [("iconos/huella-mano.svg", "huella de la mano"), ("iconos/huella-dedo.svg", "huella del dedo"), ("iconos/huella-lapiz.svg", "marca del lápiz")], 3),
                   ],
                   "hacer": "Pida al niño que trace en una hoja o en el tablero una línea recta horizontal, una curva arriba y tres puntos gruesos.",
                   "observar": ["1 · Traza la línea recta con dirección clara", "2 · Diferencia la curvatura en el segundo trazo", "3 · Ubica los puntos de forma precisa"],
                   "sinProyector": "Dibuje las opciones en el tablero con tiza de colores o use cartulinas impresas."},
        "caritas": [("¿Reconozco las líneas rectas, curvas y en zigzag?", "iconos/linea-zigzag.svg"), ("¿Sé llenar una figura con puntos?", "iconos/trama-puntos.svg"), ("¿Trabajé con gusto con mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos a reconocer y dibujar líneas rectas, curvas, en zigzag y tramas de puntos inspirándonos en la arquitectura de Pamplona.",
                 "palabras": [("línea recta", "iconos/linea-recta.svg"), ("línea curva", "iconos/linea-curva.svg"), ("trama de puntos", "iconos/trama-puntos.svg")],
                 "invitacion": "Inviten al niño a buscar en la casa objetos que tengan bordes rectos (mesas, puertas) y curvas (platos, vasos) y señalarlos."},
    },
    # ------------------------------------------------------------------ 2. Golpe y pulso musical
    {
        "id": "pulso", "unidad": "u2", "nombre": "Golpe y pulso musical", "titulo": "El ritmo del tiple y la guacharaca en el pulso de 1 y 2",
        "objetivo": "que el niño experimente la acentuación, la duración de sonidos largos y cortos, y el pulso constante marcando ritmos binarios (1-2) con percusión corporal e instrumentos tradicionales.",
        "palabras": [
            ("pulso constante", "iconos/pulso.svg", "El latido uniforme y regular de la música"),
            ("acento", "iconos/acento.svg", "El golpe más fuerte que marca el inicio del ritmo"),
            ("ritmo binario", "iconos/compas-2.svg", "Cuenta de dos tiempos: uno-dos, uno-dos"),
            ("tiple", "iconos/1f3b8.svg", "Instrumento de cuerdas tradicional de nuestra tierra"),
            ("guacharaca", "iconos/guacharaca.svg", "Instrumento que raspa con ritmo alegre"),
        ],
        "frases": [
            "\"Siente el pulso de la música como el tictac de un reloj o los pasos firmes al marchar.\"",
            "\"En el tiempo UNO damos un golpe fuerte con el pie; en el tiempo DOS, un aplauso suave.\"",
            "\"Escucha cómo la guacharaca raspa corto y largo al ritmo del baile nortesantandereano.\"",
            "\"Acompaña la melodía del tiple dando dos golpes en los muslos sin perder la cuenta.\"",
        ],
        "errores": [
            ("Apura el paso y pierde el pulso constante", "Ansiedad motriz al percutir", "Utilice la metáfora del corazón que late a paso firme y tranquilo para estabilizar la velocidad."),
            ("No diferencia el golpe acentuado del golpe suave", "Falta de control en la fuerza muscular de la mano", "Practique el contraste: 'golpe de gigante en el uno, golpe de hormiguita en el dos'."),
            ("Confunde sonidos largos con sonidos fuertes", "Asociación incorrecta de magnitudes sonoras", "Utilice un pañuelo: estírelo lentamente para un sonido largo y dé un tironcito rápido para uno corto."),
        ],
        "entorno": [
            "Las fiestas tradicionales de Pamplona: bambucos y pasillos tocados con tiple y guacharaca.",
            "El recorrido en bus de Los Patios a Cúcuta: el ritmo constante del motor y las direccionales.",
            "La banda marcial del colegio: el bombo marcando el tiempo fuerte (uno) y los redoblantes el tiempo suave (dos).",
            "La casa: el tictac del reloj de pared o el sonido de la escoba raspando el piso al barrer.",
        ],
        "viene": "el tema \"Sonidos y ritmos de la tierra\" de transición (reconocer sonido fuerte, suave, pulso básico y silencio).",
        "prepara": "el tema \"Compases y sumas\" de segundo (compás de 2/4 y 3/4, acento inicial y agrupaciones multiplicativas).",
        "misiones": {},
        "juegosAula": [
            "**Marcha de los números:** los niños marchan marcando 'UNO' con pisada fuerte del pie derecho y 'DOS' con palmada.",
            "**El raspado de la guacharaca:** con palitos de paleta sobre cartón corrugado, hacen ritmos de raspe largo y raspe corto.",
            "**El eco del tiple:** el docente toca en el pandereto o tiple 2 golpes y el grupo responde imitando el patrón exacto."
        ],
        "laminas": "Una lámina con el tiple y la guacharaca, esquemas gráficos del pulso 1-2 (pie fuerte, palma suave) y ondas de sonidos largos y cortos.",
        "clases": {
            1: {"titulo": "Clase 1: marcando el pulso 1-2", "momentos": [
                (5, "**Saludo ritmado.** Marchar en el sitio contando 'uno, dos, uno, dos' al ritmo de la voz", "hacer", "Voz y cuerpo", "Mantenimiento de la velocidad constante", "Igual"),
                (10, "**Percusión corporal acentuada.** Percutir muslo fuerte en 1 y palmas suaves en 2 acompañando una canción popular", "hacer", "Cuerpo e instrumentos caseros", "Marcación del acento en el tiempo fuerte", "Igual: juego rítmico", ["guia"]),
                (10, "**Láminas de instrumentos regionales.** Presentación visual del tiple y la guacharaca", "mirar", "Láminas rítmicas", "Reconocimiento visual de los instrumentos", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"El camino del pulso\"** en parejas", "hacer", "Ficha 1, colores", "Secuencia gráfica alternada 1-2", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"En el tiempo uno mi pie suena... y en el dos mis palmas...\"", "decir", "Expresión verbal", "Claridad al describir el ritmo binario", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Alegría al vivenciar el ritmo", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: sonidos largos y cortos", "momentos": [
                (5, "**Calentamiento auditivo.** Deslizar la voz diciendo 'Aaaah' largo y 'A' corto", "hacer", "Voz", "Control del soplo y duración", "Igual"),
                (10, "**Ejecución con raspadores.** Usar guacharacas o recipientes corrugados para hacer sonidos largos (raspe continuo) y cortos (toque seco)", "hacer", "Raspadores de cartón o madera", "Discriminación práctica de la duración", "Igual: laboratorio sonoro"),
                (10, "**Ficha 2 \"Ondas de tiple y guacharaca\"** en parejas", "hacer", "Ficha 2, crayolas", "Trazado de líneas según la duración del sonido", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems de discriminación rítmica)", "mirar", "Tarjetas o tablero", "Clave de respuestas", "Lectura de ítems y opciones por el docente", ["prueba"]),
                (5, "**Observación de hacer.** Pida al estudiante que ejecute 4 pulsos binarios (pie-palma) seguidos y sin detenerse", "decir", "Pauta de cotejo rítmico", "Estabilidad en la secuencia binaria", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota impresa", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "El camino del pulso", "consigna": "Encierra con rojo el golpe fuerte y con azul el golpe suave", "iconos": ["iconos/1f442.svg", "iconos/1f58d.svg"],
             "lienzo": "Un camino de pulsos con cuatro pisadas numeradas con 1 y cuatro aplausos numerados con 2, uno después de otro.",
             "guion": "Marquen el pulso con el cuerpo antes de escribir: pisada fuerte al decir \"uno\" y aplauso suave al decir \"dos\". Háganlo varias veces, señalando los dibujos de izquierda a derecha, y solo después cojan las crayolas.",
             "clave": "Los cuatro números 1, que son las pisadas, van en rojo, y los cuatro números 2, que son los aplausos, van en azul. Se alternan siempre: rojo, azul, rojo, azul."},
            {"titulo": "Ondas de tiple y guacharaca", "consigna": "Haz una línea larga para el tiple y rayitas cortas para la guacharaca", "iconos": ["iconos/1f442.svg", "iconos/270f.svg"],
             "lienzo": "Una guitarra pequeña que hace de tiple y una guacharaca, cada una con una franja vacía al lado.",
             "guion": "Imite los dos sonidos con la voz: \"laaaaa\" para la cuerda, que se queda sonando, y \"chiqui, chiqui\" para la guacharaca, que raspa cortico. Pregunte cuál dura más y cómo lo dibujarían.",
             "clave": "Arriba hay una sola línea que va de un punto al otro sin levantar el lápiz. Abajo hay muchas rayitas cortas, separadas y parecidas."},
        ],
        "decir": {"titulo": "Mi ritmo de 1 y 2", "consigna": "Marca un ritmo binario con tu cuerpo y cuéntale a tu compañero cómo suena.", "iconos": ["iconos/compas-2.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi tiempo uno es un golpe fuerte en la mesa.\"", "\"El tiple suena largo y la guacharaca corta.\"", "\"Llevo el pulso firme sin acelerarme.\""],
                  "turnos": "Un niño percute la secuencia 1-2 con sus manos; su compañero dice cuál golpe fue más fuerte y luego intercambian el rol.",
                  "docente": "Valore la capacidad de sostener el tempo regular sin apurarse ni frenarse bruscamente."},
        "prueba": {"intro": "Goma nos invita a escuchar el pulso y los instrumentos en esta prueba que diagnostica la percepción del sonido y el pulso traídos de transición; el docente lee la frase dos veces y el niño encierra la opción.",
                   "items": [
                       ("¿Cuál instrumento se toca raspando?", [("iconos/1f941.svg", "tambora"), ("iconos/maraca.svg", "maraca"), ("iconos/guacharaca.svg", "guacharaca")], 3),
                       ("¿Cuál instrumento tiene cuerdas?", [("iconos/1f3b8.svg", "tiple"), ("iconos/1f3ba.svg", "trompeta"), ("iconos/1f941.svg", "tambora")], 1),
                       ("¿Cuál dibujo muestra fuerte, suave, fuerte, suave?", [("iconos/pulso.svg", "todos iguales"), ("iconos/compas-2.svg", "fuerte y suave"), ("iconos/sin-pulso.svg", "disparejos")], 2),
                       ("¿En cuál dibujo el primer golpe es el más fuerte?", [("iconos/acento-final.svg", "fuerte al final"), ("iconos/pulso.svg", "todos iguales"), ("iconos/acento.svg", "fuerte al inicio")], 3),
                       ("¿Cuál raya muestra el sonido más largo?", [("iconos/sonido-corto.svg", "sonido corto"), ("iconos/sonido-largo.svg", "sonido largo"), ("iconos/sonido-medio.svg", "sonido medio")], 2),
                       ("¿En cuál dibujo los golpes van parejos, como el tictac del reloj?", [("iconos/pulso.svg", "golpes parejos"), ("iconos/sin-pulso.svg", "golpes disparejos"), ("iconos/acento-final.svg", "fuerte al final")], 1),
                   ],
                   "hacer": "Pida al niño que dé dos palmadas constantes contando 'uno, dos' y raspe una vez con la mano sobre la mesa.",
                   "observar": ["1 · Mantiene la regularidad del pulso binario", "2 · Diferencia el volumen del golpe acentuado", "3 · Demuestra coordinación viso-motriz rítmica"],
                   "sinProyector": "Utilice instrumentos reales del aula o percusión corporal directa."},
        "caritas": [("¿Puedo llevar el pulso sin perderme?", "iconos/pulso.svg"), ("¿Distingo un sonido largo de uno corto?", "iconos/sonido-largo.svg"), ("¿Escuché el ritmo de mi compañero?", "iconos/1f442.svg")],
        "casa": {"vimos": "Experimentamos el pulso musical binario (1-2), la acentuación del tiempo fuerte y las duraciones del tiple y la guacharaca.",
                 "palabras": [("pulso", "iconos/pulso.svg"), ("tiple", "iconos/1f3b8.svg"), ("guacharaca", "iconos/guacharaca.svg")],
                 "invitacion": "Al escuchar música en la radio de la casa, inviten al niño a marchar marcando el tiempo fuerte con un pie y suave con las palmas."},
    },
    # ------------------------------------------------------------------ 3. El cuerpo se expresa
    {
        "id": "cuerpo", "unidad": "u3", "territorio": "Goma, periodo 2 · Los niveles del páramo de Santurbán", "nombre": "El cuerpo se expresa", "titulo": "Niveles espaciales, estatuas y equilibrio en el páramo",
        "objetivo": "que el niño explore el movimiento corporal consciente identificando los niveles espaciales alto, medio y bajo, sosteniendo posturas estáticas de equilibrio y siguiendo desplazamientos rectos.",
        "palabras": [
            ("nivel alto", "iconos/nivel-alto.svg", "Movimientos arriba estirando brazos y puntas de pie"),
            ("nivel medio", "iconos/nivel-medio.svg", "Posturas a la altura de la cintura con las rodillas dobladas"),
            ("nivel bajo", "iconos/nivel-bajo.svg", "Movimientos agachados cerca o sobre el piso"),
            ("estatua de piedra", "iconos/estatua.svg", "Cuerpo completamente inmóvil sosteniendo el equilibrio"),
            ("trayectoria recta", "iconos/trayectoria-recta.svg", "Camino en línea recta desde un punto a otro"),
        ],
        "frases": [
            "\"Crece alto en nivel alto como un frailejón gigante del páramo de Santurbán.\"",
            "\"Camina en nivel medio como el oso de anteojos explorando entre los arbustos.\"",
            "\"Desplázate en nivel bajo arrastrándote suavemente como el agua de la quebrada.\"",
            "\"Al sonar el chasquido, conviértete en una estatua de piedra en pleno equilibrio.\"",
        ],
        "errores": [
            ("Pierde el equilibrio al sostener la postura estática", "Poco control del eje corporal central", "Pida al niño fijar la mirada en un punto fijo del tablero o pared para mantener la estabilidad."),
            ("Confunde nivel medio con nivel bajo", "Poca diferenciación articular de rodillas y cadera", "Compare la altura: nivel bajo toca el piso con rodillas o manos; nivel medio es agachado sin tocar el suelo."),
            ("Se desplaza en curvas cuando se pide trayectoria recta", "Falta de orientación espacial hacia una meta", "Trace una cinta o línea en el piso para guiar el camino de un punto a otro."),
        ],
        "entorno": [
            "El páramo de Santurbán: los frailejones altos (nivel alto), los arbustos espesos (nivel medio) y los musgos (nivel bajo).",
            "La cancha del colegio en Los Patios: las líneas rectas del piso para desplazarse y hacer carreras.",
            "El parque de la Juventud en Cúcuta: juegos de equilibrio sobre sardineles e imitación de estatuas.",
            "El salón de clase: estirarse para alcanzar el tablero alto o recoger un lápiz bajo la mesa.",
        ],
        "viene": "el tema \"Trazos libres y mi cuerpo\" de transición (reconocimiento del esquema corporal y postura alta/baja).",
        "prepara": "el tema \"Danza y secuencias\" de segundo (memoria coreográfica, torbellino, guabina y desplazamientos en cuadrícula).",
        "misiones": {},
        "juegosAula": [
            "**Las estatuas del páramo:** al sonar el pandereto caminan; al parar, quedan congelados en nivel alto, medio o bajo según indique la tarjeta.",
            "**El puente del equilibrio:** caminan sobre una cinta recta en el piso sosteniendo un cuaderno sobre la cabeza sin dejarlo caer.",
            "**El espejo de los tres niveles:** en parejas, un niño realiza una postura en nivel alto, medio o bajo y su compañero la imita fielmente."
        ],
        "laminas": "Una lámina ilustrada con figuras infantiles realizando movimientos en nivel alto (estirado), nivel medio (flexionado) y nivel bajo (agachado), junto a la flora del páramo.",
        "clases": {
            1: {"titulo": "Clase 1: explorando los tres niveles", "momentos": [
                (5, "**Saludo de estiramiento.** Crecer hasta tocar el cielo (nivel alto) y encogerse como semilla (nivel bajo)", "hacer", "Cuerpo y voz", "Flexibilidad y toma de conciencia del eje corporal", "Igual"),
                (10, "**Desplazamientos por niveles.** Caminar erguidos en alto, agachados en medio y gateando en bajo por el espacio", "hacer", "El salón libre", "Identificación kinestésica de cada nivel", "Igual: juego motor", ["guia"]),
                (10, "**Láminas de niveles y naturaleza.** Muestra visual de animales y plantas del páramo en distintas alturas", "mirar", "Láminas corporales", "Asociación del nivel con elementos reales", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Alturas en el páramo\"** en parejas", "hacer", "Ficha 1, colores", "Asignación visual de niveles espaciales", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi postura en nivel alto es como...\"", "decir", "Expresión oral", "Uso del vocabulario espacial corporal", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Autovaloración del dominio del cuerpo", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: estatuas de piedra y trayectoria recta", "momentos": [
                (5, "**Juego de calentamiento.** Trotar en trayectoria recta de un extremo al otro del aula", "hacer", "Espacio del aula", "Dominio de la dirección recta", "Igual"),
                (10, "**Reto de equilibrio estático.** Sostener la postura de estatua sobre un solo pie durante cinco segundos", "hacer", "Cuerpo", "Control del tono muscular y concentración", "Igual: laboratorio kinestésico"),
                (10, "**Ficha 2 \"El camino recto de las estatuas\"** en parejas", "hacer", "Ficha 2, crayolas", "Trazado de trayectorias rectas entre figuras", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre expresión corporal)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y muestra en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante ejecutarse en nivel alto, pasar a nivel medio y congelarse como estatua", "decir", "Lista de cotejo corporal", "Fluidez y control en las transiciones de nivel", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Alturas en el páramo", "consigna": "Pinta de amarillo al más alto, de verde al del medio y de azul al más bajo", "iconos": ["iconos/1f440.svg", "iconos/1f58d.svg"],
             "lienzo": "Tres niños en distinta altura: uno con los brazos arriba, otro agachado y otro en el piso.",
             "guion": "Jueguen primero con el cuerpo: diga \"alto\", \"medio\" y \"bajo\" para que se estiren, se agachen o vayan al piso. Luego miren la hoja y pregunte cuál de los niños está en cada nivel.",
             "clave": "Amarillo: quien estira los brazos hacia arriba (nivel alto). Verde: quien está agachado (nivel medio). Azul: quien está en el piso (nivel bajo)."},
            {"titulo": "El camino recto de las estatuas", "consigna": "Traza un camino recto desde cada niño hasta el lugar que tiene al frente", "iconos": ["iconos/270f.svg", "iconos/1f440.svg"],
             "lienzo": "Dos niños a la izquierda, uno en equilibrio y otro estirado, y al frente un frailejón y una laguna.",
             "guion": "En el patio o en el salón, caminen despacio en línea recta de un punto a otro y paren como estatuas. En la hoja, ponen el lápiz en el primer punto, miran el segundo y trazan sin doblarse. Pueden ayudarse con el borde de un cuaderno.",
             "clave": "Hay dos líneas derechas: una hasta el frailejón y otra hasta la laguna. Si una sale ondulada, invite a mirar el punto de llegada y no la punta del lápiz."},
        ],
        "decir": {"titulo": "Mi postura en el páramo", "consigna": "Haz una postura de estatua frente a tu compañero y dile en qué nivel estás.", "iconos": ["iconos/estatua.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Estoy en nivel alto tocando las nubes.\"", "\"Mi estatua está en equilibrio sobre un pie.\"", "\"Me agaché a nivel bajo como el musgo.\""],
                  "turnos": "Un niño propone una postura de estatua en un nivel específico; su compañero nombra el nivel y copia la figura con su cuerpo.",
                  "docente": "Observe la estabilidad postural, el equilibrio y la claridad conceptual al nombrar el nivel espacial."},
        "prueba": {"intro": "Goma nos invita a mover el cuerpo y hacer estatuas; el docente lee la consigna dos veces y el niño encierra el dibujo.",
                   "items": [
                       ("¿Quién está en el nivel alto?", [("iconos/nivel-bajo.svg", "nivel bajo"), ("iconos/nivel-alto.svg", "nivel alto"), ("iconos/nivel-medio.svg", "nivel medio")], 2),
                       ("¿Quién se mueve cerca del piso?", [("iconos/nivel-bajo.svg", "nivel bajo"), ("iconos/nivel-alto.svg", "nivel alto"), ("iconos/salto.svg", "salto")], 1),
                       ("¿Quién dobla las rodillas y queda en el nivel medio?", [("iconos/nivel-alto.svg", "nivel alto"), ("iconos/nivel-bajo.svg", "nivel bajo"), ("iconos/nivel-medio.svg", "nivel medio")], 3),
                       ("Jugamos a las estatuas, ¿quién se quedó como una piedra?", [("iconos/salto.svg", "saltando"), ("iconos/estatua.svg", "estatua"), ("iconos/1f6b6.svg", "caminando")], 2),
                       ("¿Cuál camino es recto?", [("iconos/camino-recto.svg", "camino recto"), ("iconos/camino-serpentina.svg", "camino en curvas"), ("iconos/camino-redondo.svg", "camino redondo")], 1),
                       ("¿Quién se sostiene en un solo pie?", [("iconos/nivel-medio.svg", "agachado"), ("iconos/nivel-alto.svg", "de pie"), ("iconos/equilibrio.svg", "en un pie")], 3),
                   ],
                   "hacer": "Pida al niño que ejecute con su cuerpo una postura estática en nivel alto y luego camine tres pasos en trayectoria recta.",
                   "observar": ["1 · Muestra estiramiento corporal completo en nivel alto", "2 · Mantiene la postura de estatua sin tambalearse", "3 · Sigue la dirección recta en sus pasos"],
                   "sinProyector": "Realice la actividad en la cancha o centro del aula despejado."},
        "caritas": [("¿Sé mostrar el nivel alto, el medio y el bajo?", "iconos/nivel-alto.svg"), ("¿Puedo quedarme como una estatua, sin moverme?", "iconos/estatua.svg"), ("¿Cuidé el espacio de los demás?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Exploramos los niveles del espacio corporal (alto, medio, bajo), la estabilidad de las estatuas de piedra y los desplazamientos rectos.",
                 "palabras": [("nivel alto", "iconos/nivel-alto.svg"), ("nivel bajo", "iconos/nivel-bajo.svg"), ("estatua", "iconos/estatua.svg")],
                 "invitacion": "Jueguen en casa al 'congelado': pongan música y al pausarla todos quedan como estatuas en nivel alto o bajo según se indique."},
    },
    # ------------------------------------------------------------------ 4. Máscaras e historias
    {
        "id": "mascaras", "unidad": "u4", "territorio": "Goma, periodo 2 · Historias y mitos de Norte de Santander", "nombre": "Máscaras e historias", "titulo": "Máscaras geométricas y la dramatización de personajes",
        "objetivo": "que el niño diseñe máscaras planas combinando formas geométricas básicas (círculo, triángulo, cuadrado, rectángulo) para caracterizar personajes e interpretar cuentos breves con la voz y el cuerpo.",
        "palabras": [
            ("máscara geométrica", "iconos/mascara-geometrica.svg", "Careta creada con figuras geométricas superpuestas"),
            ("círculo en el rostro", "iconos/mascara-ojos.svg", "Figura redonda usada para los ojos o la nariz"),
            ("triángulo", "iconos/triangulo.svg", "Figura de tres puntas para orejas o dientes de personaje"),
            ("cuadrado", "iconos/cuadrado.svg", "Figura de cuatro lados iguales para la boca o el rostro"),
            ("dramatización", "iconos/1f3ad.svg", "Representación de una historia con gestos, voz y máscara"),
        ],
        "frases": [
            "\"Combina un triángulo para la nariz y dos círculos grandes para los ojos de tu máscara de animal del Catatumbo.\"",
            "\"Cuenta los lados y vértices de las figuras que pegaste en el rostro de tu personaje.\"",
            "\"Cambia la voz a una muy ronca al colocarte la máscara del viejo sabio de la montaña.\"",
            "\"Representa junto a tu compañero una breve historia donde el duende y la guacamaya conversan.\"",
        ],
        "errores": [
            ("Superpone las figuras tapando los orificios de los ojos", "Dificultad de planificación espacial visual", "Marque primero los puntos de los ojos en la cartulina antes de pegar los detalles geométricos."),
            ("Usa siempre la misma entonación de voz al actuar", "Poca exploración de las cualidades de la voz", "Juegue a la 'caja de voces': sacar tarjetas con voz fina, grave, rápida o misteriosa."),
            ("Confunde el triángulo con el cuadrado al armar la máscara", "Desconocimiento de propiedades geométricas básicas", "Pida al niño que cuente las puntas (vértices): 3 para el triángulo, 4 para el cuadrado."),
        ],
        "entorno": [
            "Las leyendas y cuentos de Norte de Santander: el duende de la montaña, la guacamaya del Catatumbo, el abuelo cuentero.",
            "Las fiestas culturales de Cúcuta y Los Patios: desfiles con antifaces, disfraces y máscaras de cartón.",
            "La sala de artes o salón de clases: recortes de papel silueta de colores de formas geométricas.",
            "La casa: inventar un teatro de títeres o máscaras con platos desechables y cartulinas.",
        ],
        "viene": "el tema \"Sombras y personajes\" de transición (juego de roles, siluetas y expresión de gestos faciales).",
        "prepara": "el tema \"Historias representadas\" de segundo (guion gráfico, causa-efecto en la acción dramática y cómics).",
        "misiones": {},
        "juegosAula": [
            "**El creador de máscaras:** con figuras geométricas recortadas en cartulina, cada grupo arma sobre la mesa la cara de un personaje.",
            "**¿Quién habla detrás de la máscara?:** un niño se coloca la máscara, dice una frase con voz modificada y el grupo adivina qué personaje es.",
            "**Cuentos de un minuto:** en parejas, usando sus máscaras geométricas, representan un diálogo corto sobre cuidar el bosque."
        ],
        "laminas": "Una lámina visual con modelos de máscaras de personajes (un duende, un jaguar, un búho) construidas a partir de círculos, triángulos, cuadrados y rectángulos.",
        "clases": {
            1: {"titulo": "Clase 1: mi máscara de figuras geométricas", "momentos": [
                (5, "**Saludo con caras geométricas.** Abrir la boca como cuadrado, ojos redondos como círculos", "hacer", "Expresión facial", "Desinhibición y juego de formas con la cara", "Igual"),
                (10, "**Ensamblado de máscara plana.** Pegar círculos, triángulos y rectángulos sobre una plantilla base para formar el rostro del personaje", "hacer", "Figuras de cartulina, pegamento, plantillas", "Conteo de lados de las figuras utilizadas", "Igual: taller plástico", ["guia"]),
                (10, "**Láminas de máscaras y personajes.** Observación de máscaras tradicionales y sus formas geométricas", "mirar", "Láminas de teatro", "Reconocimiento de las formas en la máscara", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Geometría en la máscara\"** en parejas", "hacer", "Ficha 1, colores", "Identificación y conteo de formas geométricas", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mi máscara tiene dos círculos en los ojos y tres triángulos...\"", "decir", "Expresión oral", "Integración de arte y geometría básica", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Orgullo por el personaje creado", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: dramatizando nuestra historia", "momentos": [
                (5, "**Juego de modulación de voz.** Decir 'Hola' con voz de gigante grave, de pájaro agudo y de viento misterioso", "hacer", "Voz", "Exploración de timbres e inflexiones vocales", "Igual"),
                (10, "**Pequeño teatro de parejas.** Usar la máscara creada para actuar una escena donde dos personajes se saludan en el bosque", "hacer", "Máscaras elaboradas", "Expresividad corporal y diálogo escénico", "Igual: dramatización"),
                (10, "**Ficha 2 \"El escenario de los personajes\"** en parejas", "hacer", "Ficha 2, crayolas", "Ilustración de la escena dramática", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre teatro y formas)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y muestra en tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que se ponga la máscara, diga una frase con voz cambiada y señale un triángulo en ella", "decir", "Lista de cotejo teatral", "Caracterización del personaje e identificación geométrica", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota familiar", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Geometría en la máscara", "consigna": "Cuenta las figuras de la máscara y escribe cuántas hay de cada una", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "lienzo": "Una máscara hecha con figuras y, al lado, un círculo, un triángulo y un cuadrado, cada uno con una casilla para escribir la cantidad.",
             "guion": "Cuenten en voz alta una sola figura a la vez y márquenla con un puntico para no repetirla. Pregunte: \"¿Dónde hay círculos, además de los ojos?\", para que miren también las orejas.",
             "clave": "4 círculos, 3 triángulos y 2 cuadrados."},
            {"titulo": "El escenario de los personajes", "consigna": "Dibuja en el escenario al personaje de tu máscara", "iconos": ["iconos/270f.svg", "iconos/1f5e3.svg"],
             "lienzo": "Un escenario con las cortinas abiertas y un bosque al fondo, sin personajes.",
             "guion": "Pregunte: \"¿Quién es tu personaje? ¿Qué está haciendo en el bosque?\" Después de pensarlo, lo dibujan sobre el escenario y agregan lo que necesite su historia. Al terminar, cada uno lo presenta a su pareja en una frase.",
             "clave": "El personaje está sobre el escenario, lleva algo de la máscara que hizo el niño y él puede contar qué está haciendo."},
        ],
        "decir": {"titulo": "Detrás de mi máscara", "consigna": "Ponte tu máscara geométrica, preséntate a tu compañero con una voz especial y dile qué figuras usaste.", "iconos": ["iconos/mascara-geometrica.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Soy el duende sabio y mi nariz es un triángulo.\"", "\"Hice los ojos con dos círculos grandes.\"", "\"Mi voz es grave porque vivo en la cueva.\""],
                  "turnos": "Un niño habla con el tono de su personaje mientras sostiene su máscara; su compañero identifica una figura geométrica en la cara del personaje.",
                  "docente": "Promueva el juego simbólico seguro, la caracterización vocal y la identificación de lados/vértices en las formas."},
        "prueba": {"intro": "Goma nos invita al teatro de máscaras, así que escucha con atención cada consigna que leerá el docente dos veces.",
                   "items": [
                       ("¿Cuál máscara está hecha con círculos, un triángulo y un rectángulo?", [("iconos/1f3ad.svg", "máscaras de teatro"), ("iconos/mascara-geometrica.svg", "máscara geométrica"), ("iconos/1f43b.svg", "oso")], 2),
                       ("¿Cuál figura tiene tres puntas?", [("iconos/triangulo.svg", "triángulo"), ("iconos/cuadrado.svg", "cuadrado"), ("iconos/circulo.svg", "círculo")], 1),
                       ("¿Cuál figura tiene los cuatro lados iguales?", [("iconos/rectangulo.svg", "rectángulo"), ("iconos/triangulo.svg", "triángulo"), ("iconos/cuadrado.svg", "cuadrado")], 3),
                       ("¿Cuál figura no tiene puntas y sirve para los ojos?", [("iconos/rectangulo.svg", "rectángulo"), ("iconos/circulo.svg", "círculo"), ("iconos/triangulo.svg", "triángulo")], 2),
                       ("¿Cuál figura sirve para hacer una boca larga?", [("iconos/circulo.svg", "círculo"), ("iconos/triangulo.svg", "triángulo"), ("iconos/rectangulo.svg", "rectángulo")], 3),
                       ("El personaje del cuento está furioso, ¿cuál cara ponemos?", [("iconos/1f620.svg", "rabia"), ("iconos/1f600.svg", "alegría"), ("iconos/1f634.svg", "sueño")], 1),
                   ],
                   "hacer": "Pida al niño que tome su máscara, diga una frase cambiando su voz y cuente las puntas del triángulo de la nariz.",
                   "observar": ["1 · Asume el rol del personaje con soltura verbal", "2 · Modula el tono o timbre de su voz", "3 · Identifica correctamente la figura geométrica solicitada"],
                   "sinProyector": "Utilice las máscaras geométricas elaboradas en papel cartulina por los mismos estudiantes."},
        "caritas": [("¿Hice mi máscara con figuras?", "iconos/mascara-geometrica.svg"), ("¿Pude cambiar la voz para ser mi personaje?", "iconos/1f5e3.svg"), ("¿Escuché a mis compañeros cuando actuaron?", "iconos/1f442.svg")],
        "casa": {"vimos": "Creamos máscaras planas superponiendo círculos, triángulos y cuadrados, e interpretamos cuentos breves cambiando la voz y el movimiento.",
                 "palabras": [("máscara", "iconos/mascara-geometrica.svg"), ("triángulo", "iconos/triangulo.svg"), ("dramatización", "iconos/1f3ad.svg")],
                 "invitacion": "Inviten al niño a crear una pequeña función de títeres de papel en casa para contar la historia de su personaje a la familia."},
    },
]

# Temas: u1: lineas, u2: pulso, u3: cuerpo, u4: mascaras
# Codepoints: 270f, 1f58d, 1f443, 1f941, 1f3b6, 1f3b8, 1f3a4, 1f44b, 1f466, 1f467, 1f938, 1f5ff, 1f3ad, 1f3a9, 1f440, 1f91d, 1f34e, 1f534, 1f535, 1f7e1, 1f7e2, 1f449, 1f3a8, 1f311, circulo, cuadrado, triangulo, rectangulo

import pathlib as _pl  # noqa: E402
import runpy as _rp  # noqa: E402

TEMAS += _rp.run_path(str(_pl.Path(__file__).with_name("artistica-1-b.py")))["TEMAS"]
