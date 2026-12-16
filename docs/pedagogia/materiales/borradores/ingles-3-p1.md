# BORRADOR: `docs/pedagogia/materiales/borradores/ingles-3-p1.md`

Este borrador se une con `ingles-3.py`, que define FOOT, HAND, EYES y SIN_PROY.

```python
# ==================================================================
# Periodo 1 · Cuido mi salud y la de mi familia (Inglés 3.°)
# Cobertura: DBA 1 y DBA 4 (MEN Mallas de Aprendizaje pp. 153-157)
# ==================================================================

# ---------------------------------------------------------------- imágenes con nombre (imagen, nombre)
SICK = ("iconos/1f912.svg", "sick")
TIRED = ("iconos/1f62a.svg", "tired")
FEVER = ("iconos/1f321.svg", "fever")
COLD = ("iconos/1f927.svg", "cold")
COUGH = ("iconos/1f637.svg", "cough")
HEADACHE = ("iconos/1f915.svg", "headache")
STOMACHACHE = ("iconos/1f922.svg", "stomachache")
SORE_THROAT = ("iconos/1f637.svg", "sore throat")
MOSQUITO = ("iconos/1f99f.svg", "mosquito / dengue / zika")
DENGUE = ("iconos/1f99f.svg", "dengue")
ZIKA = ("iconos/1f99f.svg", "zika")

SHOULD = ("iconos/1f44d.svg", "you should")
SHOULDNT = ("iconos/1f44e.svg", "you shouldn't")
WASH_HANDS = ("iconos/1f9fc.svg", "wash your hands")
DRINK_WATER = ("iconos/1f4a7.svg", "drink water")
REST = ("iconos/1f634.svg", "rest")
DOCTOR = ("iconos/1f3e5.svg", "go to the doctor")
DIRTY_HANDS = ("iconos/1f9f4.svg", "eat with dirty hands")

NUM_100 = ("iconos/1f4af.svg", "one hundred (100)")
NUM_200 = ("iconos/1f522.svg", "two hundred (200)")
NUM_300 = ("iconos/1f522.svg", "three hundred (300)")
NUM_400 = ("iconos/1f522.svg", "four hundred (400)")
NUM_500 = ("iconos/1f522.svg", "five hundred (500)")
NUM_600 = ("iconos/1f522.svg", "six hundred (600)")
NUM_700 = ("iconos/1f522.svg", "seven hundred (700)")
NUM_800 = ("iconos/1f522.svg", "eight hundred (800)")
NUM_900 = ("iconos/1f522.svg", "nine hundred (900)")
NUM_1000 = ("iconos/1f522.svg", "one thousand (1.000)")
PERCENT = ("iconos/1f4ca.svg", "100 % / 50 % (per cent)")


TEMAS_P1_INGLES_3 = [
    # ---------------------------------------------------------------- Tema 1: Síntomas y enfermedades
    {
        "id": "sintomas",
        "unidad": "p1",
        "territorio": "Postales, periodo 1 · Centro de Salud de Los Patios",
        "nombre": "Symptoms and illnesses",
        "titulo": "Cold, flu, fever, cough, headache, stomachache, sore throat, dengue, zika, sick, tired",
        "objetivo": "que el niño reconozca de oído once palabras sobre síntomas y enfermedades en inglés, exprese cómo se siente con I have a… o I am…, y comprenda la importancia de prevenir el dengue e informar a un adulto si se siente enfermo.",
        "cobertura": "DBA 1 y DBA 4 (MEN Mallas pp. 153-157).",
        "palabras": [
            ("sick", "iconos/1f912.svg", "Una persona enferma con termómetro", "enfermo", "sik"),
            ("tired", "iconos/1f62a.svg", "Una persona cansada con sueño", "cansado", "táierd"),
            ("cold", "iconos/1f927.svg", "Una persona estornudando", "resfriado", "kould"),
            ("flu", "iconos/1f912.svg", "Una persona en cama con gripa", "gripa", "flu"),
            ("fever", "iconos/1f321.svg", "Una persona con fiebre y paño en la frente", "fiebre", "fíver"),
            ("cough", "iconos/1f637.svg", "Una persona tosiendo", "tos", "kof"),
            ("headache", "iconos/1f915.svg", "Una persona tocándose la cabeza", "dolor de cabeza", "jédeik"),
            ("stomachache", "iconos/1f922.svg", "Una persona tocándose la barriga", "dolor de estómago", "stómakeik"),
            ("sore throat", "iconos/1f637.svg", "Una persona tocándose la garganta", "dolor de garganta", "audio · th: lengua entre los dientes"),
            ("dengue", "iconos/1f99f.svg", "Un zancudo al lado de agua estancada", "dengue", ""),
            ("zika", "iconos/1f99f.svg", "Un zancudo volando", "zika", "síka"),
        ],
        "frases": [
            "\"I feel **sick**. I have a **fever**.\" El docente pone la mano en la frente; el niño la imita.",
            "\"I have a **headache** and a **cough**.\" Con la mano en la cabeza y señalando la garganta.",
            "\" Mosquitoes bring **dengue** and **zika**.\" Mostrando la lámina del zancudo.",
            "\"Tell an adult if you are **sick**.\" Con la mano levantada llamando al adulto.",
        ],
        "errores": [
            ("Dice \"tengo dolor\" en español en lugar de I have a headache", "Entiende el síntoma pero recurre a su lengua materna", "Acepte la respuesta y complete: \"Sí, dolor de cabeza: **headache**. I have a headache\"."),
            ("Pronuncia \"stomachache\" como \"estomachach\"", "Confusión por la grafía ch/che en español", "No corrija abruptamente; repita despacio \"stómakeik\" señalando el dibujo."),
            ("Confunde flu y cold", "Ambas son afecciones respiratorias similares", "Muestre en láminas: cold es estornudo ligero, flu es estar en cama."),
            ("Dice \"I am headache\" en vez de I have a headache", "Confunde el verbo to be con to have", "Repita amablemente: \"I **have** a headache\", exagerando el gesto de tener."),
        ],
        "entorno": [
            "El Centro de Salud de Los Patios o la droguería del barrio.",
            "La prevención del dengue en los patios de las casas en Norte de Santander (eliminar agua estancada de albercas y floreros).",
            "El filtro de salud a la entrada de la escuela cuando los niños tienen gripa.",
        ],
        "viene": "el tema \"My face, my body\" de 3.° (p1) y los hábitos de aseo de 1.° y 2.°.",
        "prepara": "el periodo 1 de 4.° (\"Cuido mi alimentación\": headache, obesity, diabetes, sugar is bad for your health).",
        "misiones": {
            "bosque-sintomas": "Escucha el síntoma y toca el personaje que lo tiene (Symptoms).",
            "bosque-sintomas-2": "Atrapa las palabras de enfermedades que oyes y evita las que no corresponden (Health).",
            "bosque-sintomas-3": "Di cómo te sientes con I have a… o I am… para hacer brillar la lámina (Say your symptoms).",
        },
        "juegosAula": [
            "**Dramatizado de síntomas:** un niño hace el gesto (tocarse la cabeza, toser) y la pareja señala la lámina correspondiente diciendo la palabra en inglés.",
            "**El zancudo fuera:** juego con pelotas de papel para derribar tarjetas de agua estancada y prevenir dengue y zika.",
            "**El doctor Postal:** en parejas, uno es el médico que pregunta \"How do you feel?\" y el otro señala su síntoma.",
        ],
        "laminas": "Una lámina por síntoma y una lámina informativa del zancudo Aedes aegypti (dengue/zika). Antes de mostrarla, el docente representa el síntoma con gestos.",
        "clases": clases(
            "Clase 1: mis síntomas",
            "\"Hello! How do you feel today?\" con gestos de cansancio y salud.",
            "**Dramatizado de síntomas.** \"Show me a headache / a cough\"; los niños hacen el gesto y señalan la lámina.",
            "Láminas de síntomas",
            "Quién reconoce el síntoma por el gesto y la palabra",
            "Muestre fever, cold, flu, cough, headache, stomachache, sore throat y tired. Los niños tocan la zona afectada.",
            "Symptoms",
            "Solo quien desea: decir \"I have a cough\" o \"I feel sick\".",
            "Láminas; tarjetas",
            "Clase 2: prevención del dengue y reto",
            "Repaso de síntomas con la rima \"I have a fever, I have a cold\".",
            "\"Health bingo\" proyectado o en tablero: señalar los síntomas al escucharlos.",
            "Tarjetas de síntomas en el tablero",
            "My health sheet",
            "Ficha 2, lápices y colores",
            "Quién identifica acciones para prevenir el dengue en su dibujo y completa una oración simple con el banco de palabras",
            "Pida a algunos niños que señalen tres síntomas que escuchen y repitan una frase con I have a…",
        ),
        "fichas": [
            ficha_a(
                "Symptoms",
                "Escucha y señala el síntoma con tu compañero",
                [FEVER, COUGH, HEADACHE, STOMACHACHE, SICK, TIRED, COLD, SORE_THROAT],
                4,
                [0, 2, 3, 4, 6, 7],
                "Si la imagen muestra a alguien en cama, se enfoca en flu.",
            ),
            ficha_b(
                "Prevent Dengue and Zika",
                "Dibuja tu casa limpia sin agua estancada, señala el zancudo y completa una sola oración con el banco de palabras: «I have a ____.» (Banco: fever, cough, headache, cold)",
                [MOSQUITO, FEVER, COUGH, HEADACHE],
                "\"Miren el dibujo del zancudo (mosquito) y dibujen la alberca tapada en casa para evitar el dengue y el zika. Luego, con apoyo de los dibujos, copien o completen una sola oración eligiendo una palabra del banco (fever, cough, headache, cold): I have a ____. Al final, muestren su hoja a la pareja.\"",
                "Vale cualquier dibujo donde se prevenga el agua estancada junto con una sola oración simple completada o copiada del banco (por ejemplo, «I have a fever» o «I have a headache»), sin exigir ortografía perfecta ni pedir más de una oración. Si el niño dice «No dengue» o lee su frase, marque pronunciar.",
            ),
        ],
        "decir": decir(
            "I have a…",
            "Señala lo que te duele y dile a tu compañero cómo te sientes, o solo señala la lámina.",
            "iconos/1f912.svg",
            ["\"I have a headache.\"", "\"I have a fever.\"", "\"I feel sick.\""],
            "A representa un síntoma y dice (o susurra) \"I have a…\". B señala la lámina correcta. Cambian. Si A no quiere hablar, solo hace el gesto.",
            "Si el niño dice \"me duele la cabeza\", responda \"Yes, you have a headache\" y continúe.",
        ),
        "prueba": prueba(
            [
                item([FEVER, HEADACHE, STOMACHACHE], 2),
                item([COLD, COUGH, SORE_THROAT], 1),
                item([SICK, TIRED, FEVER], 1),
                item([MOSQUITO, COUGH, STOMACHACHE], 1, "Encierra: Mosquito brings dengue"),
                item([SORE_THROAT, HEADACHE, FEVER], 3, "Encierra: I have a fever"),
                item([FOOT, HAND, EYES], 1, "Encierra: foot"),  # Diagnóstico de 2.° / 3.° p1 cuerpo
            ],
            "Con las láminas, el niño señala tres síntomas que el docente menciona (headache, fever, cough).",
            ["1 · headache", "2 · fever", "3 · cough"],
            SIN_PROY,
            diag("las partes del cuerpo de 3.° p1 (\"foot\", de \"My face, my body\")"),
        ),
        "caritas": [
            ("¿Reconozco los síntomas en inglés?", "iconos/1f912.svg"),
            ("¿Sé cómo prevenir el dengue en mi casa?", "iconos/1f99f.svg"),
            ("¿Ayudé a mi compañero?", "iconos/1f91d.svg"),
        ],
        "casa": {
            "vimos": "Aprendimos palabras para decir cómo nos sentimos (sick, tired, fever, cough, headache, stomachache, sore throat) y cómo prevenir el dengue y el zika en el hogar evitando el agua estancada.",
            "palabras": [
                ("headache", "iconos/1f915.svg", "dolor de cabeza", "jédeik"),
                ("fever", "iconos/1f321.svg", "fiebre", "fíver"),
                ("dengue", "iconos/1f99f.svg", "dengue", ""),
            ],
            "invitacion": "Si el niño se siente cansado o mal, pregúntele en inglés \"How do you feel?\". Revisen juntos que no haya floreros u albercas destapadas con agua estancada en la casa.",
        },
    },

    # ---------------------------------------------------------------- Tema 2: Consejos con should / shouldn't
    {
        "id": "consejos",
        "unidad": "p1",
        "territorio": "Postales, periodo 1 · Hábitos saludables en Los Patios",
        "nombre": "Health advice: Should and Shouldn't",
        "titulo": "Should, shouldn't; wash your hands, drink water, rest, go to the doctor, eat with dirty hands",
        "objetivo": "que el niño reconozca de oído la estructura You should / You shouldn't para dar recomendaciones básicas de higiene y salud, expresando acciones para cuidar su cuerpo.",
        "cobertura": "DBA 1 y DBA 4 (MEN Mallas pp. 153-157).",
        "palabras": [
            ("you should", "iconos/1f44d.svg", "Una mano con el pulgar arriba", "deberías", "yú shuld"),
            ("you shouldn't", "iconos/1f44e.svg", "Una mano con el pulgar abajo", "no deberías", "yú shúdlnt"),
            ("wash your hands", "iconos/1f9fc.svg", "Manos lavándose con agua y jabón", "lavarte las manos", "uósh yor jands"),
            ("drink water", "iconos/1f4a7.svg", "Un vaso de agua", "tomar agua", "drink uóter"),
            ("rest", "iconos/1f634.svg", "Una persona durmiendo en cama", "descansar", "rest"),
            ("go to the doctor", "iconos/1f3e5.svg", "Un médico o centro médico", "ir al médico", "góu tu de dóktor"),
            ("eat with dirty hands", "iconos/1f9f4.svg", "Manos sucias tomándole a la comida", "comer con manos sucias", "audio · th en with: lengua entre los dientes"),
        ],
        "frases": [
            "\"You **should wash your hands** before eating.\" Con el gesto de lavarse las manos.",
            "\"You **should drink water** when you have a fever.\" Mostrando el vaso de agua.",
            "\"You **shouldn't eat with dirty hands**.\" Con el pulgar abajo y cara de desaprobación.",
            "\"You **should rest** if you feel sick.\" Con la cabeza recostada sobre las manos.",
        ],
        "errores": [
            ("Pronuncia \"should\" como \"shuld-ed\" o remarca la L", "La L en should es muda en inglés", "No enfatice el error; repita suavemente \"shuld\"."),
            ("Dice \"you should to wash\"", "Aplica la estructura del español \"deberías de lavarte\"", "Modelar la frase limpia: \"You should wash your hands\", sin incluir \"to\"."),
            ("Confunde should con anhelo u obligación fuerte", "Aún procesa el matiz entre consejo y norma", "Use los pulgares: pulgar arriba amable = should; pulgar abajo = shouldn't."),
        ],
        "entorno": [
            "El lavamanos del patio escolar del colegio en Los Patios.",
            "El hervir el agua o tomar agua limpia en casa.",
            "La recomendación de avisar a la profesora o a los papás e ir al puesto de salud si la fiebre persiste.",
        ],
        "viene": "el tema \"Cuerpo y familia\" de 3.° p1 y los hábitos saludables de 2.° p1.",
        "prepara": "el periodo 1 de 4.° (\"Cuido mi alimentación\": \"You should eat more fruit\", \"You must not drink too many sodas\").",
        "misiones": {
            "bosque-consejos": "Escucha el consejo y señala la acción correcta (Good habits).",
            "bosque-consejos-2": "Clasifica las acciones en Should (pulgar arriba) o Shouldn't (pulgar abajo) (Advice).",
        },
        "juegosAula": [
            "**Pulgar arriba, pulgar abajo:** el docente dice una frase (\"eat with dirty hands\"); los niños responden levantando el pulgar abajo y diciendo \"Shouldn't!\".",
            "**El semáforo de la salud:** tarjetas verdes para acciones con Should y rojas para acciones con Shouldn't.",
            "**Cadena de consejos:** en parejas, uno muestra un síntoma (cough) y el otro propone un consejo con la lámina (\"You should drink water\").",
        ],
        "laminas": "Láminas con acciones de salud e higiene con íconos de pulgar arriba/abajo. El docente demuestra primero la mímica de lavarse las manos y tomar agua.",
        "clases": clases(
            "Clase 1: mis consejos de salud",
            "\"Hello! Wash your hands!\" el docente simula lavarse las manos.",
            "**Pulgar arriba o abajo.** El docente nombra acciones y los niños reaccionan con gestos.",
            "Tarjetas de acciones de higiene",
            "Quién relaciona el consejo con la acción adecuada",
            "Muestre wash your hands, drink water, rest, go to the doctor y eat with dirty hands. Introduzca should / shouldn't.",
            "Healthy advice",
            "Solo quien desea: decir \"You should wash your hands\".",
            "Láminas",
            "Clase 2: cartel de consejos y reto",
            "Juego del semáforo de la salud con tarjetas verdes y rojas.",
            "\"Advice matching\" en el tablero: unir el síntoma con su consejo.",
            "Tablero y láminas",
            "My advice poster",
            "Ficha 2, colores",
            "Quién dibuja un buen hábito y completa una oración simple con You should y el banco de palabras",
            "Pida a algunos niños dar un consejo básico con should usando una lámina.",
        ),
        "fichas": [
            ficha_a(
                "Health advice",
                "Escucha y señala si la acción es Should o Shouldn't con tu compañero",
                [WASH_HANDS, DRINK_WATER, REST, DOCTOR, DIRTY_HANDS, SHOULD, SHOULDNT],
                4,
                [0, 1, 2, 4],
                "Dicte: You should wash your hands. You shouldn't eat with dirty hands.",
            ),
            ficha_b(
                "My health advice",
                "Dibuja un consejo para un amigo enfermo y completa una sola oración con el banco de palabras: «You should ____.» (Banco: wash your hands, drink water, rest, go to the doctor)",
                [WASH_HANDS, DRINK_WATER, REST, DOCTOR],
                "\"Miren los dibujos de buenos hábitos y dibujen un consejo para un amigo enfermo. Después, copien o completen una sola oración eligiendo una opción del banco de palabras (wash your hands, drink water, rest, go to the doctor): You should ____. Muéstrenlo a su pareja diciendo su consejo.\"",
                "Vale cualquier dibujo claro acompañado de una sola oración simple completada o copiada con apoyo del banco de palabras (por ejemplo, «You should rest» o «You should drink water»), sin exigir ortografía perfecta ni más de una oración. Marque participación si el niño señala la acción o dice «should».",
            ),
        ],
        "decir": decir(
            "You should…",
            "Muestra una lámina de hábito de salud y dale un consejo a tu pareja.",
            "iconos/1f44d.svg",
            ["\"You should wash your hands.\"", "\"You should drink water.\"", "\"You shouldn't eat with dirty hands.\""],
            "A muestra la lámina de un síntoma (fever). B responde señalando el consejo: \"You should drink water\". Cambian.",
            "Si el niño dice \"debes tomar agua\", valide: \"Yes! You should drink water\".",
        ),
        "prueba": prueba(
            [
                item([WASH_HANDS, DIRTY_HANDS, REST], 1, "Encierra: You should wash your hands"),
                item([DRINK_WATER, DIRTY_HANDS, DOCTOR], 2, "Encierra: You shouldn't eat with dirty hands"),
                item([REST, DOCTOR, WASH_HANDS], 1, "Encierra: You should rest"),
                item([SHOULD, SHOULDNT, REST], 1, "Encierra: should"),
                item([DOCTOR, DRINK_WATER, WASH_HANDS], 1, "Encierra: You should go to the doctor"),
                item([SICK, FEVER, COUGH], 2, "Encierra: fever"),  # Diagnóstico ítem 6 (tema 1 síntoma)
            ],
            "Con las tarjetas de hábitos, el niño identifica dos acciones saludables al oír \"You should…\".",
            ["1 · wash your hands", "2 · drink water"],
            SIN_PROY,
            diag("el síntoma \"fever\" del tema 1 de este mismo periodo"),
        ),
        "caritas": [
            ("¿Sé cuándo usar Should y Shouldn't?", "iconos/1f44d.svg"),
            ("¿Reconozco hábitos para no enfermarme?", "iconos/1f9fc.svg"),
            ("¿Trabajé bien con mi pareja?", "iconos/1f91d.svg"),
        ],
        "casa": {
            "vimos": "Aprendimos a dar consejos sencillos de salud en inglés usando You should (deberías) y You shouldn't (no deberías), como lavarse las manos y tomar agua.",
            "palabras": [
                ("wash your hands", "iconos/1f9fc.svg", "lavarse las manos", "uósh yor jands"),
                ("drink water", "iconos/1f4a7.svg", "tomar agua", "drink uóter"),
                ("should", "iconos/1f44d.svg", "deberías", "shuld"),
            ],
            "invitacion": "Antes de comer en casa, diga en juego: \"You should wash your hands!\". Invítelo a responder con un gesto de aprobación.",
        },
    },

    # ---------------------------------------------------------------- Tema 3: Números del 100 al 1.000
    {
        "id": "numeros1000",
        "unidad": "p1",
        "territorio": "Postales, periodo 1 · Contando en Los Patios",
        "nombre": "Numbers 100 to 1,000",
        "titulo": "One hundred, two hundred, three hundred, four hundred, five hundred, six hundred, seven hundred, eight hundred, nine hundred, one thousand (y reconocimiento de per cent)",
        "objetivo": "que el niño reconozca de oído y lea las diez centenas en inglés (100 a 1.000), las asocie con monedas y billetes colombianos en contexto de conteo y reconozca visual y oralmente la tarjeta de porcentaje (100 % y 50 %, one hundred per cent) sin realizar cálculos.",
        "cobertura": "DBA 1 y DBA 4 (MEN Mallas pp. 153-157).",
        "palabras": [
            ("one hundred", "iconos/1f4af.svg", "El número 100", "cien", "uán jándred"),
            ("two hundred", "iconos/1f522.svg", "El número 200", "doscientos", "tú jándred"),
            ("three hundred", "iconos/1f522.svg", "El número 300", "trescientos", "audio · th en three: lengua entre los dientes"),
            ("four hundred", "iconos/1f522.svg", "El número 400", "cuatrocientos", "for jándred"),
            ("five hundred", "iconos/1f522.svg", "El número 500", "quinientos", "fáiv jándred"),
            ("six hundred", "iconos/1f522.svg", "El número 600", "seiscientos", "siks jándred"),
            ("seven hundred", "iconos/1f522.svg", "El número 700", "setecientos", "séven jándred"),
            ("eight hundred", "iconos/1f522.svg", "El número 800", "ochocientos", "eit jándred"),
            ("nine hundred", "iconos/1f522.svg", "El número 900", "novecientos", "nain jándred"),
            ("one thousand", "iconos/1f522.svg", "El número 1.000", "mil", "audio · th en thousand: lengua entre los dientes"),
            ("one hundred per cent", "iconos/1f4ca.svg", "Tarjeta de reconocimiento de porcentaje: 100 % y 50 %", "cien por ciento (reconocimiento visual de 100 % y 50 %, sin cálculos)", "uán jándred per sent"),
        ],
        "frases": [
            "\"**One hundred** points!\" Mostrando la tarjeta del 100.",
            "\"How much is it? It is **five hundred** pesos.\" Señalando un número en la tienda escolar.",
            "\"Count by hundreds: **one hundred, two hundred, three hundred…**\"",
            "\"**One thousand** is a big number!\" Con los brazos abiertos.",
        ],
        "errores": [
            ("Pronuncia \"hundred\" como \"jundred\" u \"jondred\"", "Dificultad con la vocal corta u en inglés", "Modele la pronunciación clara \"jándred\"."),
            ("Dice \"two hundreds\" con S final", "Aplica el plural del español (dosciento-s)", "Explique suavemente: \"hundred no lleva S al contar: two hundred, three hundred\"."),
            ("Confunde thousand con hundred", "Ambas son unidades grandes de conteo", "Asocie hundred con dos ceros (100) y thousand con tres ceros (1.000)."),
        ],
        "entorno": [
            "Los precios de dulces o útiles en la tienda escolar (monedas de 100, 200, 500 y billete de 1.000 pesos colombianos).",
            "Las distancias en metros indicadas en las señales de tránsito de Los Patios o la carretera a Pamplona.",
        ],
        "viene": "los números del 1 al 10 de 3.° (p1 entrada) y del 1 al 100 de 2.° p1 (71-100).",
        "prepara": "el manejo de cantidades y precios en 4.° p1 y los conteos de tiempo en 5.°.",
        "misiones": {
            "bosque-numeros1000": "Escucha la centena y toca el número correcto (Hundred challenge).",
            "bosque-numeros1000-2": "Atrapa los números de 100 en 100 que menciona Postal (Big numbers).",
        },
        "juegosAula": [
            "**La tienda de las centenas:** tarjetas de productos con valores ficticios de $100, $200, $500 y $1.000 pesos; los niños señalan el valor que escuchan.",
            "**Bingo de centenas:** cuadrícula en papel con números (100, 200, 300... 1000); el docente dicta al azar.",
            "**Saltos de 100 en 100:** la fila de niños cuenta en coro: \"One hundred, two hundred, three hundred…\" dando un paso adelante por cada centena.",
        ],
        "laminas": "Tarjetas grandes imprimibles con las diez centenas completas (100, 200, 300, 400, 500, 600, 700, 800, 900 y 1.000) y una tarjeta de reconocimiento de porcentaje (100 % y 50 %, «one hundred per cent», sin cálculos). El docente muestra primero monedas colombianas reales o de juguete ($100, $200, $500) y el billete de $1.000 para contextualizar.",
        "clases": clases(
            "Clase 1: las centenas",
            "\"Hello! Let's count: 100, 200, 300!\" levantando las tarjetas.",
            "**Conteo en coro.** Los niños dan palmadas contando de 100 en 100 hasta 1.000.",
            "Tarjetas de números",
            "Quién asocia el nombre en inglés con la cifra escrita",
            "Presente las diez centenas completas (de one hundred a one thousand) con apoyo de monedas y billetes colombianos, y muestre al cierre la tarjeta de reconocimiento 100 % y 50 % («one hundred per cent») sin hacer cálculos.",
            "Big numbers",
            "Solo quien desea: decir \"Five hundred!\" al ver la tarjeta.",
            "Láminas de cifras",
            "Clase 2: precios y reto",
            "Juego de la tienda con valores en pesos ($100 a $1.000).",
            "\"Bingo de centenas\" en la hoja o en el tablero.",
            "Fichas impresas de bingo",
            "My store prices",
            "Ficha 2, lápiz",
            "Quién escribe la cifra correcta que escucha",
            "Pida a algunos niños dictar una centena a su compañero o señalarla.",
        ),
        "fichas": [
            ficha_a(
                "Big numbers 100-1000",
                "Escucha la centena y señálala con tu compañero",
                [NUM_100, NUM_200, NUM_300, NUM_400, NUM_500, NUM_600, NUM_700, NUM_800, NUM_900, NUM_1000],
                5,
                [0, 1, 3, 4, 6, 9],
                "Dicte: one hundred, two hundred, four hundred, five hundred, seven hundred, one thousand.",
            ),
            ficha_b(
                "School store",
                "Escribe el número en inglés o la cifra ($100, $500, $1.000) al lado del producto",
                [NUM_100, NUM_500, NUM_1000],
                "\"Miren los productos. Pongan el precio que dicta el profesor: $500 (five hundred) o $1.000 (one thousand). Muestren la ficha a su pareja.\"",
                "Se acepta la cifra numérica ($500) o la palabra. Marque avance si reconoce el valor de oído.",
            ),
        ],
        "decir": decir(
            "How much is it?",
            "Muestra una cifra de centena y dile a tu compañero cuánto es.",
            "iconos/1f522.svg",
            ["\"One hundred.\"", "\"Five hundred pesos.\"", "\"One thousand!\""],
            "A saca una tarjeta numérica (ej. 500) y dice \"Five hundred\". B confirma repitiendo o mostrando los dedos. Cambian.",
            "Si el niño dice \"quinientos\", responda \"Yes! Five hundred\" y continúe.",
        ),
        "prueba": prueba(
            [
                item([NUM_100, NUM_200, NUM_300], 1, "Encierra: one hundred"),
                item([NUM_300, NUM_500, NUM_700], 2, "Encierra: five hundred"),
                item([NUM_500, NUM_700, NUM_1000], 3, "Encierra: one thousand"),
                item([NUM_200, NUM_300, NUM_500], 1, "Encierra: two hundred"),
                item([NUM_700, NUM_100, NUM_1000], 1, "Encierra: seven hundred"),
                item([NUM_100, NUM_200, NUM_300], 3, "Encierra: three hundred"),  # Repaso de centenas
            ],
            "Con las tarjetas de cifras, el niño señala tres números que el docente dicta (100, 500, 1.000).",
            ["1 · 100", "2 · 500", "3 · 1.000"],
            SIN_PROY,
            "Revisa la lectura de cifras de tres dígitos.",
        ),
        "caritas": [
            ("¿Reconozco los números de 100 a 1.000 en inglés?", "iconos/1f522.svg"),
            ("¿Pude contar de 100 en 100?", "iconos/1f4af.svg"),
            ("¿Colaboré con mi pareja en la clase?", "iconos/1f91d.svg"),
        ],
        "casa": {
            "vimos": "Aprendimos las diez centenas en inglés del 100 al 1.000 (de one hundred a one thousand) relacionándolas con monedas y billetes colombianos, y vimos de reconocimiento la expresión one hundred per cent (100 % y 50 %).",
            "palabras": [
                ("one hundred", "iconos/1f4af.svg", "cien", "uán jándred"),
                ("five hundred", "iconos/1f522.svg", "quinientos", "fáiv jándred"),
                ("one thousand", "iconos/1f522.svg", "mil", "audio · th en thousand: lengua entre los dientes"),
            ],
            "invitacion": "Con monedas reales de $100, $200 o $500 y el billete de $1.000 en casa, pídale al niño que diga el valor en inglés al mostrarle cada denominación.",
        },
    },
]
```

---

# LISTA DE REGISTROS MARCADOS CON `DUDOSO:`

1. `DUDOSO: dengue, zika` · Aunque están en el pensum de la cartilla (`ingles.md`, §7, "muy pertinentes en Norte de Santander"), en las Mallas del MEN (2016b, pp. 153-157) se habla de prevención de enfermedades en el contexto local de manera general. La inclusión específica de los términos *dengue* y *zika* como vocabulario de clase requiere verificación final de British Council / MEN por si se enseña solo la conciencia del vector (*mosquito*) o la palabra técnica.
3. `DUDOSO: lista exacta de centenas (700, 300, 500)` · El pensum especifica el rango de "números del 100 al 1.000". Se seleccionaron *one hundred, two hundred, three hundred, five hundred, seven hundred, one thousand* como representativos; confirmar si se requiere incluir la lista completa de las 10 centenas en la ficha oficial.

---

# LISTA DE TEMAS VIEJOS A REUBICAR

De acuerdo con la auditoría en `docs/revision/2026-12-14-actividades-sin-material.md` y `public/cartillas/ingles-3/materiales/indice.json`, los siguientes tres temas manuales viejos no corresponden al Periodo 1 según las Mallas de Aprendizaje del MEN para 3.° (que exige Salud y Vida):

1. **`escuela` (Useful school supplies / Classroom objects):**
   - *Estado:* Hecho a mano en la cartilla.
   - *Propuesta de reubicación:* Trasladar a **1.° de primaria, Periodo 3** ("Cuido mi escuela", MEN p. 104) o dejarlo como tema de aprestamiento/nivelación opcional (Ruta de entrada de 2 semanas) al inicio de 3.°, pero sin ocupar el lugar del módulo obligatorio de salud.

2. **`colores` (Colors):**
   - *Estado:* Hecho a mano en la cartilla.
   - *Propuesta de reubicación:* Trasladar a **Transición, Periodo 1 / Periodo 2** ("red, yellow, blue, green, purple", MEN pp. 46, 56) o a 1.° de primaria como vocabulario transversal de apoyo visual.

3. **`numeros` (Numbers 1 to 10):**
   - *Estado:* Hecho a mano en la cartilla.
   - *Propuesta de reubicación:* Trasladar a **Transición, Periodos 1 a 4** (números del 1 al 10, MEN pp. 46-76) y **1.° de primaria, Periodo 1**. En 3.° de primaria el nivel requerido por el MEN para el Periodo 1 es de **100 a 1.000** (`numeros1000`).

---

# PARA EL LICENCIADO

Resumen de los ajustes pedagógicos y fonéticos aplicados en este borrador (decisiones del 16 de diciembre) para su revisión final:

1. **Eliminación de grafía figurada con «z» en palabras con sonido «th» (`sore throat`, `eat with dirty hands`, `three hundred`, `one thousand`):** se retiraron las transcripciones `"sor zrout"`, `"it uiz dérti jands"`, `"zrí jándred"` y `"uán záusand"`, porque en el español de Norte de Santander la letra «z» se lee como «s» y eso induce un error sistemático de pronunciación; en su lugar quedaron el audio en inglés (`tts:en-US`) y una indicación breve de articulación en español («lengua entre los dientes»).
2. **Eliminación de pronunciación figurada en `dengue`:** se retiró `"déngue"` tanto en el vocabulario principal como en la nota para la casa, ya que se pronuncia de forma transparente para un niño hispanohablante y la grafía figurada resulta innecesaria.
3. **Centenas completas (`numeros1000`):** se amplió la lista de 6 a las 10 centenas (100 a 1.000) con palabra, ícono y audio, manteniendo las monedas ($100, $200, $500) y el billete ($1.000) colombianos como apoyo cotidiano en aula y casa.
4. **Porcentajes solo como reconocimiento (`numeros1000`):** se agregó una única tarjeta visual y auditiva (`100 %` y `50 %`, «one hundred per cent») porque el MEN incluye `% (per cent)` como contenido sugerido, pero sin enseñar cálculos ni incluir ítem en la prueba.
5. **Escritura guiada breve para DBA 4 (`sintomas` y `consejos`):** en la Ficha 2 de ambos temas se incorporó el completado o copiado de **una sola** oración simple con apoyo de dibujo y banco de palabras (`I have a ____.` y `You should ____.`), de modo que se atienda la dimensión escrita del DBA 4 sin sobrecargar a niños de 8 años.
6. **Íconos pendientes por crear o copiar antes de compilar:**
   - **No existen ni en `herramientas/twemoji/` ni en `public/cartillas/ingles-3/iconos/`:** `iconos/1f62a.svg` (`tired`), `iconos/1f927.svg` (`cold`), `iconos/1f637.svg` (`cough`, `sore throat`), `iconos/1f922.svg` (`stomachache`), `iconos/1f99f.svg` (`mosquito`, `dengue`, `zika`) e `iconos/1f9f4.svg` (`eat with dirty hands`).
   - **Existen en `herramientas/twemoji/`, pero falta copiarlos a `public/cartillas/ingles-3/iconos/`:** `1f912.svg`, `1f321.svg`, `1f915.svg`, `1f44d.svg`, `1f44e.svg`, `1f9fc.svg`, `1f634.svg`, `1f3e5.svg`, `1f4af.svg`, `1f522.svg` y `1f4ca.svg`.
   - **Íconos específicos recomendados (no existen en Twemoji):** cifras individuales para `200` a `900` y `1.000` (hoy comparten `iconos/1f522.svg`) y una tarjeta con el símbolo `%` (`100 % / 50 %`, hoy apoyada en `iconos/1f4ca.svg`).
