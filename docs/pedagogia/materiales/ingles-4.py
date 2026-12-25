# Materiales del docente de Inglés · Cuarto · 4 periodos (El cuaderno de Postal).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Palabra: (inglés, imagen, descripción de la imagen, en español, cómo suena para un hispanohablante).
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3], número de la respuesta).
# Canciones y juegos: solo de dominio público (tradicionales) o creados aquí. Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Postal"
IMAGEN_GUIA = "personajes/postal-saludar.webp"
TERRITORIO = "Postales, cuarto"
VOZ_PALABRAS = "en-US"
HORA_TIPO = ("Clase de 45 minutos para cuarto: 5 saludo en inglés y ronda · 10 con el cuerpo o con objetos (el niño hace lo que oye) · 10 láminas o juego proyectado (mirar y escuchar) · "
             "10 ficha en parejas · 5 decir, solo si el niño quiere (coro, susurro o títere) · 5 cierre con caritas. "
             "En cuarto la lectura ya se va afianzando: la consigna va con ícono y con la voz del docente, y el niño puede leer la frase corta o copiarla; el texto acompaña, no es requisito. "
             "El niño oye y entiende antes de hablar: señalar, tocar o moverse ya es responder (Krashen). Nadie habla solo frente al grupo. "
             "Las calcomanías del docente (participar y trabajar con otros) se marcan en la lista impresa del grupo. Nunca se quitan.")

# ---------------------------------------------------------------- imágenes con nombre (imagen, nombre)
SUGAR = ("iconos/1f36d.svg", "sugar"); SALT = ("iconos/1f9c2.svg", "salt"); FAT = ("iconos/1f953.svg", "fat"); CANDY = ("iconos/1f36c.svg", "candy")
FASTFOOD = ("iconos/1f354.svg", "fast food"); SAUSAGE = ("iconos/1f32d.svg", "sausage"); SODA = ("iconos/1f964.svg", "soda"); FRIED = ("iconos/1f35f.svg", "fried food")
COFFEE = ("iconos/2615.svg", "caffeine"); FRUIT = ("iconos/1f34e.svg", "fruit"); VEG = ("iconos/1f966.svg", "vegetables"); WATER = ("iconos/1f4a7.svg", "water")
EXERCISE = ("iconos/1f3c3.svg", "exercise"); HEADACHE = ("iconos/1f915.svg", "headache"); OBESITY = ("iconos/2696.svg", "obesity"); DIABETES = ("iconos/1fa78.svg", "diabetes")
HEART = ("iconos/1fac0.svg", "heart problems"); FEVER = ("iconos/1f912.svg", "fever"); HANDS = ("iconos/1f9fc.svg", "wash your hands")
TALL = ("iconos/1f992.svg", "tall"); SHORT = ("iconos/1f401.svg", "short"); CURLY = ("iconos/1f9b1.svg", "curly"); NICE = ("iconos/1f60a.svg", "nice")
CLEVER = ("iconos/1f9e0.svg", "clever"); FRIENDLY = ("iconos/1f917.svg", "friendly"); SHY = ("iconos/1f648.svg", "shy"); HARDWORKING = ("iconos/1f4aa.svg", "hardworking")
PLEASE = ("iconos/1f64f.svg", "please"); THANKS = ("iconos/1f49b.svg", "thank you"); EXCUSE = ("iconos/1f64b.svg", "excuse me"); SORRY = ("iconos/1f614.svg", "sorry")
AGREE = ("iconos/1f91d.svg", "I agree"); DISAGREE = ("iconos/1f645.svg", "I disagree"); THINK = ("iconos/1f4ad.svg", "I think"); OPINION = ("iconos/1f4ac.svg", "in my opinion")
HABITAT = ("iconos/1f3de.svg", "habitat"); ECOSYSTEM = ("iconos/1f30e.svg", "ecosystem"); PLANTS = ("iconos/1f331.svg", "plants"); CLOUDS = ("iconos/2601.svg", "clouds")
POLLUTION = ("iconos/1f3ed.svg", "pollution"); SMOG = ("iconos/1f32b.svg", "smog"); OZONE = ("iconos/2600.svg", "ozone layer")
WORRIED = ("iconos/1f61f.svg", "worried"); SCARED = ("iconos/1f628.svg", "scared"); DISAPPOINTED = ("iconos/1f61e.svg", "disappointed"); HOPEFUL = ("iconos/1f91e.svg", "hopeful")
BIGGER = ("iconos/1f418.svg", "bigger"); CLEANER = ("iconos/1f9fd.svg", "cleaner"); RECYCLE = ("iconos/267b.svg", "recycle"); REUSE = ("iconos/1f501.svg", "reuse")
SWEEP = ("iconos/1f9f9.svg", "sweep"); CLEAN = ("iconos/1f9fc.svg", "clean"); DUST = ("iconos/1fab6.svg", "dust"); THROW = ("iconos/1f5d1.svg", "throw away")
STUDY = ("iconos/1f4d6.svg", "study"); COOK = ("iconos/1f373.svg", "cook"); CLASSROOM = ("iconos/1f3eb.svg", "classroom")
GLOBAL = ("iconos/1f310.svg", "global village"); CONNECTION = ("iconos/1f517.svg", "connection"); AFFECT = ("iconos/1f4a5.svg", "affect"); NEIGHBOR = ("iconos/1f3d8.svg", "neighbor")
COMMUNITY = ("iconos/1f465.svg", "community"); GARBAGE = ("iconos/1f6ae.svg", "garbage"); WORLD = ("iconos/1f30d.svg", "world")


# ---------------------------------------------------------------- ayudas para no repetir estructura
def clases(t1, sal, act, mat, obs, lam, f1, dec, decm, t2, rep, jp, jps, f2, f2m, f2o, hacer):
    return {
        1: {"titulo": t1, "momentos": [
            (5, f"**Saludo y ronda.** {sal}", "hacer", "Su voz", "Quién responde con gesto o palabra", "Igual"),
            (10, act, "hacer", mat, obs, "Igual: no necesita proyector", ["guia"]),
            (10, f"**Láminas.** {lam}", "mirar", "Láminas", "Qué palabras cuestan", "Láminas impresas en el tablero", ["laminas"]),
            (10, f"**Ficha 1 \"{f1}\"** en parejas", "hacer", "Ficha 1", "Quién ayuda al compañero (colaborar)", "Igual: es papel", ["ficha-1"]),
            (5, f"**Decir.** {dec}", "decir", decm, "Quién se anima a decir una palabra o frase", "Igual", ["decir"]),
            (5, "**Cierre.** Hoja de caritas: cada niño marca cómo se sintió", "autoevaluar", "Hoja de caritas", "Cómo se sienten", "Igual", ["caritas"]),
        ]},
        2: {"titulo": t2, "momentos": [
            (5, f"**Repaso con el cuerpo.** {rep}", "hacer", "Su voz", "Quién ya no necesita mirar al docente", "Igual"),
            (10, f"**Juego proyectado.** {jp}", "mirar", "Juego de la Sala", "Quién anticipa la respuesta", jps),
            (10, f"**Ficha 2 \"{f2}\"** en parejas", "hacer", f2m, f2o, "Igual: es papel", ["ficha-2"]),
            (10, "**El reto de Postal** (6 ítems). Cada ítem se dice dos veces", "mirar", "Pantallas del reto; hojas", "Se registra en la clave", "Diga el ítem y muestre las tres opciones dibujadas en el tablero", ["prueba"]),
            (5, f"**Observación de hacer.** {hacer}", "decir", "Lista de cotejo del reto", "Lo hizo o todavía no", "Igual"),
            (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota para la casa", "", "Igual", ["caritas", "casa"]),
        ]},
    }


def ficha_a(titulo, consigna, items, columnas, dicta, guion_extra="", iconos=("iconos/1f442.svg", "iconos/1f449.svg")):
    """Ficha 1: escuchar y señalar. dicta = posiciones (base 0) de las palabras que se dictan."""
    palabras = " · ".join(f"**{items[i][1]}**" for i in dicta)
    clave = " · ".join(f"{items[i][1]} (fila {i // columnas + 1}, columna {i % columnas + 1})" for i in dicta)
    return {"titulo": titulo, "consigna": consigna, "iconos": list(iconos),
            "imagenes": [{"columnas": columnas, "items": items}],
            "guion": f"\"Voy a decir una palabra en inglés. Entre los dos ponen el dedo en el dibujo. Uno señala y el otro mira; luego cambian.\" Dicte: {palabras}. Cada palabra dos veces. {guion_extra}".strip(),
            "clave": clave + ". No se califica."}


def ficha_b(titulo, consigna, items, guion, clave, columnas=4):
    """Ficha 2: dibujar, escribir o copiar una frase corta y mostrarla a la pareja."""
    return {"titulo": titulo, "consigna": consigna, "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
            "imagenes": [{"columnas": columnas, "items": items, "etiquetas": False}], "guion": guion, "clave": clave}


def item(opciones, resp, frase=None):
    nombre = opciones[resp - 1][1]
    return (frase or f"Encierra: {nombre}", opciones, resp)


def prueba(items, hacer, observar, sinproyector, extra=""):
    intro = ("Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la palabra o la frase en inglés dos veces; "
             "el niño encierra el dibujo. En cuarto, el niño que ya lee puede además subrayar la palabra escrita en su hoja.")
    return {"intro": f"{intro} {extra}".strip(), "items": items, "hacer": hacer, "observar": observar, "sinProyector": sinproyector}


DIAG1 = ("Como es el primer periodo, el reto también sirve de diagnóstico de tercero: el ítem 6 repasa el tema de salud de 3.° (p1: fever, headache, \"I have a…\"). "
         "Si varios niños no lo reconocen, repase esa palabra con gestos antes de seguir; no se califica.")
DIAG2 = ("Como es el primer periodo, el reto también sirve de diagnóstico de tercero: el ítem 6 repasa el consejo de 3.° (p1: \"You should wash your hands\"). "
         "Si varios niños no lo reconocen, repáselo con gestos antes de seguir; no se califica.")

T1 = "Postal, periodo 1 · La tienda escolar del Jorge Barco Mora"
T2 = "Postal, periodo 2 · El Rincón del diálogo del salón"
T3 = "Postal, periodo 3 · El río Pamplonita"
T4 = "Postal, periodo 4 · La aldea global de Los Patios"

TEMAS = [
    # ================================================================== Periodo 1 · Cuido mi alimentación
    {
        "id": "chatarra", "unidad": "p1", "territorio": T1,
        "nombre": "Food that is not good for you", "titulo": "Sugar, salt, fat, candy, fast food, sausage, soda, fried food, caffeine",
        "objetivo": "que el niño reconozca de oído nueve alimentos o sustancias que dañan si se abusa de ellos, los clasifique como sanos o no sanos y diga, si quiere, una recomendación con should y must not, apoyado en dibujos.",
        "palabras": [
            ("sugar", "iconos/1f36d.svg", "Una paleta de azúcar", "azúcar", "shúgar"), ("salt", "iconos/1f9c2.svg", "Un salero", "sal", "solt"),
            ("fat", "iconos/1f953.svg", "Tocino, comida con mucha grasa", "grasa", "fat"), ("candy", "iconos/1f36c.svg", "Un dulce envuelto", "dulce", "kándi"),
            ("fast food", "iconos/1f354.svg", "Una hamburguesa", "comida rápida", "fast fud"), ("sausage", "iconos/1f32d.svg", "Un perro caliente con salchicha", "salchicha", "sósidch"),
            ("soda", "iconos/1f964.svg", "Un vaso de gaseosa con pitillo", "gaseosa", "sóda"), ("fried food", "iconos/1f35f.svg", "Papas fritas", "fritos", "fraid fud"),
            ("caffeine", "iconos/2615.svg", "Una taza de café", "cafeína", "kafín"),
        ],
        "frases": [
            "\"**Sugar** is bad for your health.\" Con el pulgar hacia abajo; el niño imita.",
            "\"You **should** eat more fruit.\" Con el gesto de comer; el niño la repite si quiere.",
            "\"You **must not** drink too many sodas.\" Con el gesto de \"no\" y una sonrisa.",
            "\"Fruit is good, **but** candy is not good.\" Con una tarjeta en cada mano: sano a un lado y no sano al otro.",
        ],
        "errores": [
            ("Dice \"azúcar\" o \"gaseosa\" y no sugar o soda", "Entiende pero usa la palabra de casa", "Acepte y complete: \"sí, azúcar: **sugar**\". Es comprensión, no error."),
            ("Dice \"shuga\" o \"sal\" con sonido español", "Sonidos nuevos", "No corrija: repita usted la palabra bien, despacio, y siga."),
            ("Dice \"you must not to drink\"", "Aplica la gramática del español", "Repita bien: \"You must not drink\", sin señalar el error."),
            ("Dice que \"comer fritos es malo\" y se siente culpable por lo que come en casa", "Confunde \"demasiado\" con \"prohibido\"", "Aclare: no es prohibido, es no abusar: \"too many\" es la clave. Nadie queda señalado por lo que come."),
        ],
        "entorno": [
            "La tienda escolar y el refrigerio del colegio: qué se vende y qué se trae.",
            "La tienda del barrio en Los Patios: gaseosas, dulces y papas.",
            "La plaza de mercado: la fruta y la verdura frente a los fritos.",
            "La cocina de la casa: la sal, el azúcar y la grasa del almuerzo.",
        ],
        "viene": "el tema \"Fruits and food\" de 2.° (periodo 1: apple, banana, I like / I don't like) y \"I have a headache, you should wash your hands\" de 3.° (periodo 1: salud y consejos con should).",
        "prepara": "el periodo 1 de quinto (\"respeto mi cuerpo\": rutina y \"We have to wash our hands before we eat\"), que sigue con hábitos de cuidado del cuerpo.",
        "misiones": {},
        "juegosAula": ["**Sano o no sano:** el docente dice la palabra; el grupo se pone a la derecha (sano) o a la izquierda (no sano) del salón; se puede cambiar de lado sin explicar.", "**Revisión de la tienda escolar** (creado aquí): en parejas, cada niño marca en una lista dibujada qué cosas hay en la tienda y cuáles son \"fruit\" o \"candy\".", "**Memoria imagen-palabra:** parejas de tarjetas con dibujo y palabra escrita; se dice la palabra al voltear."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, muestre el producto real o el empaque si lo hay; diga la palabra en inglés, los niños la repiten y luego miran la lámina con la palabra escrita.",
        "clases": clases(
            "Clase 1: conocer los alimentos y sus efectos", "\"Hello!\" y \"I like fruit\" con la mano en el corazón; los niños imitan.",
            "**Sano o no sano.** El docente muestra una tarjeta; el grupo se mueve al lado \"good\" o \"bad for your health\". Luego \"show me the soda\".", "Tarjetas de alimentos, empaques reales si hay", "Quién entiende sin mirar al vecino",
            "Muestre los nueve alimentos de a tres. Los niños señalan y, si quieren, repiten; después copian bajo cada dibujo la palabra que más les gustó.",
            "Good or bad?", "Solo quien quiere: decir \"Sugar is bad\" o \"Fruit is good\".", "Tarjetas de alimentos",
            "Clase 2: recomendar y reto", "\"Soda, fruit, candy\" cada vez más rápido: pulgar arriba o abajo.",
            "\"Good or bad\" o \"Catch the food\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas en el piso: el grupo salta a la que oye",
            "My advice", "Ficha 2, lápiz", "Quién escribe o copia su consejo y se lo muestra a su pareja",
            "Pida a algunos niños tres palabras con las tarjetas y que digan o muestren un consejo con should, y marque."),
        "fichas": [
            ficha_a("Good or bad?", "Escucha y señala el alimento con tu compañero", [SODA, SALT, CANDY, FRIED, SAUSAGE, FASTFOOD, SUGAR, COFFEE, FAT], 3, [0, 4, 6, 8, 5, 2],
                    "Después pídales que digan o muestren si es good o bad for your health."),
            ficha_b("My advice", "Dibuja un alimento sano y escribe o copia un consejo: You should eat…", [FRUIT, VEG, WATER, EXERCISE],
                    "\"Miren los dibujos. Dibujen lo que debemos comer o hacer para cuidarnos y escriban o copien: You should eat fruit.\" Modele la frase; el niño la repite solo si quiere. Luego se la muestra a su pareja.",
                    "Vale cualquier dibujo con la frase copiada, escrita o dicha. Si el niño dice \"You should…\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "You should…", "consigna": "Muestra una tarjeta y di si es sano o no, o dale un consejo a tu compañero.", "iconos": ["iconos/1f34e.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Soda is bad for your health.\"", "\"You should eat more fruit.\"", "\"You must not drink too many sodas.\""],
                  "turnos": "A saca una tarjeta y dice (o susurra) \"…is good / bad\". B responde con un consejo o con el pulgar. Cambian. Si A no quiere hablar, solo muestra la tarjeta.",
                  "docente": "Escuche sin interrumpir. Si oye \"la gaseosa es mala\", responda \"yes, soda is bad if you drink too much\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([SALT, SUGAR, FAT], 2), item([CANDY, SODA, FRIED], 3), item([FASTFOOD, SAUSAGE, COFFEE], 1),
            item([SODA, SAUSAGE, SALT], 2), item([FRIED, CANDY, FASTFOOD], 1, "Encierra: Candy is bad for your health"),
            item([FEVER, HANDS, HEADACHE], 1),
        ], "Con las tarjetas, el niño separa tres alimentos en sanos y no sanos y dice o muestra un consejo (\"You should eat…\").",
            ["1 · sugar", "2 · soda", "3 · dice o muestra un consejo"],
            "dibuje las tres opciones de cada fila en el tablero o use las tarjetas; diga la palabra dos veces.", DIAG1),
        "caritas": [("¿Reconozco los alimentos en inglés?", "iconos/1f354.svg"), ("¿Me animé a dar un consejo?", "iconos/1f34e.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos nueve palabras de alimentos y sustancias (sugar, salt, fat, candy, fast food, sausage, soda, fried food y caffeine) y a dar un consejo con You should… No se trata de prohibir, sino de no abusar. No necesitan hablar inglés: basta decir la palabra.",
                 "palabras": [("sugar", "iconos/1f36d.svg", "azúcar", "shúgar"), ("soda", "iconos/1f964.svg", "gaseosa", "sóda"), ("fried food", "iconos/1f35f.svg", "fritos", "fraid fud"), ("fruit", "iconos/1f34e.svg", "fruta", "frut")],
                 "invitacion": "al preparar el almuerzo o ir a la tienda, diga la palabra en inglés y pregunte \"¿es una comida buena o mala para la salud?\". Si el niño responde en español, repita la palabra en inglés y siga; no lo regañe por lo que come."},
    },
    {
        "id": "salud", "unidad": "p1", "territorio": T1,
        "nombre": "Health and spelling", "titulo": "Headache, obesity, diabetes, heart problems; because; How do you spell…?",
        "objetivo": "que el niño reconozca de oído cuatro problemas de salud, relacione un efecto con su causa usando because, y deletree con ayuda una palabra sencilla con How do you spell…?",
        "palabras": [
            ("headache", "iconos/1f915.svg", "Una cara con dolor de cabeza", "dolor de cabeza", "jédeik"), ("obesity", "iconos/2696.svg", "Una balanza", "obesidad", "obísiti"),
            ("diabetes", "iconos/1fa78.svg", "Una gota de sangre", "diabetes", "daiabítis"), ("heart problems", "iconos/1fac0.svg", "Un corazón", "problemas del corazón", "jart próblems"),
            ("fruit", "iconos/1f34e.svg", "Una manzana roja", "fruta", "frut"), ("vegetables", "iconos/1f966.svg", "Un brócoli", "verduras", "véchtabols"),
            ("water", "iconos/1f4a7.svg", "Una gota de agua", "agua", "uóter"), ("exercise", "iconos/1f3c3.svg", "Una persona que corre", "ejercicio", "éksersais"),
        ],
        "frases": [
            "\"Sugar is bad **because** it can cause diabetes.\" El docente la dice con el pulgar abajo; el niño imita.",
            "\"**How do you spell** water?\" W-A-T-E-R: se deletrea señalando cada letra escrita en el tablero.",
            "\"You **should** drink water **and** do exercise.\" Con el gesto de beber y de correr.",
            "\"Too much soda **can** cause headache.\" Con la mano en la cabeza.",
        ],
        "errores": [
            ("Dice las letras con el nombre en español (a, e, i)", "Las vocales suenan distinto en inglés", "No corrija: modele despacio el nombre de la letra en inglés y siga con el abecedario cantado."),
            ("Confunde because con \"because\" pronunciado \"bicaus\" o lo omite", "Palabra nueva que une dos ideas", "Use dos tarjetas (causa y efecto) y una flecha: \"because\" es la flecha."),
            ("Se asusta con diabetes u obesity", "Cree que hablamos de alguien del salón", "Aclare: hablamos de cuidarnos, no de personas del grupo. Nadie es señalado por su cuerpo."),
            ("Dice \"I should to eat\"", "Aplica la gramática del español", "Repita bien: \"I should eat\", sin señalar el error."),
        ],
        "entorno": [
            "El centro de salud o la visita al médico en Los Patios y Cúcuta.",
            "La campaña \"come bien\" del colegio y la tienda escolar.",
            "La familia: quien cuida la alimentación de la casa y la salud de los abuelos.",
            "Las letras del propio nombre: deletrear el nombre es lo primero que se aprende.",
        ],
        "viene": "el tema de síntomas de 3.° (periodo 1: headache, fever, \"I have a headache and a fever\") y las letras y palabras escritas del tema \"This is me\" de 2.° (periodo 2: My name is…).",
        "prepara": "el periodo 1 de quinto (\"respeto mi cuerpo\": \"What time do you wake up?\", rutina y límites con \"Stop it, I don't like it\"), que cuida el cuerpo y retoma el deletreo del nombre.",
        "misiones": {},
        "juegosAula": ["**Deletrea mi nombre:** cada niño deletrea su apodo en voz baja con las letras de cartón; la pareja las ordena (nadie deletrea solo frente al grupo).", "**Causa y efecto:** el docente da una causa (\"too much sugar\") y el grupo busca la tarjeta del efecto (\"diabetes\"); se dice con \"because\".", "**Ordenar la oración** (creado aquí): palabras sueltas en papel (Sugar · can · cause · diabetes) que la pareja ordena."],
        "laminas": "Una lámina por palabra y una del abecedario en inglés. Antes de mostrarla, muestre un gesto del problema (mano en la cabeza, mano en el pecho); los niños lo imitan y luego miran la lámina.",
        "clases": clases(
            "Clase 1: efectos en el cuerpo y el abecedario", "\"Hello!\" y el abecedario cantado despacio, con gestos, de A a G.",
            "**Causa y efecto.** El docente dice \"too much soda\" y los niños señalan \"headache\" o \"diabetes\"; luego deletrean con las letras de cartón \"water\".", "Tarjetas de problemas de salud, letras de cartón", "Quién enlaza causa y efecto",
            "Muestre headache, obesity, diabetes y heart problems, y fruit, vegetables, water y exercise como \"lo que ayuda\". Los niños imitan; no se pide hablar.",
            "Cause and effect", "Solo quien quiere: decir una frase con because o deletrear su nombre.", "Letras de cartón",
            "Clase 2: deletrear, recomendar y reto", "El abecedario cantado de la H a la Z y \"How do you spell…?\" con una palabra.",
            "\"Spell it\" o \"Catch the word\" para todo el grupo: los niños señalan lo que oyen.", "Letras de cartón en el piso: el grupo salta a las letras que oye",
            "My healthy tip", "Ficha 2, lápiz", "Quién escribe o copia una oración con because y se la muestra a su pareja",
            "Pida a algunos niños que deletreen una palabra corta con las letras de cartón y digan una oración con because, y marque."),
        "fichas": [
            ficha_a("Cause and effect", "Escucha y señala el problema con tu compañero", [DIABETES, FRUIT, HEADACHE, WATER, HEART, EXERCISE, OBESITY, VEG], 4, [2, 0, 6, 4, 1, 7],
                    "Después diga \"too much sugar\" y pídales que señalen el efecto (diabetes)."),
            ficha_b("My healthy tip", "Dibuja lo que cuida tu salud y escribe o copia: …because…", [FRUIT, WATER, EXERCISE, VEG],
                    "\"Miren los dibujos. Escriban o copien una frase: Fruit is good because it helps your body. O digan solo la palabra.\" El niño repite solo si quiere. Luego la muestra a su pareja.",
                    "Vale cualquier dibujo con la frase copiada o dicha. Si el niño usa \"because\" o \"should\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "How do you spell…?", "consigna": "Pregúntale a tu compañero cómo se deletrea una palabra, o señala las letras.", "iconos": ["iconos/1f4ac.svg", "iconos/1f91d.svg"],
                  "frases": ["\"How do you spell water?\"", "\"W-A-T-E-R.\"", "\"Sugar can cause diabetes.\""],
                  "turnos": "A pregunta (o susurra) \"How do you spell…?\" y B señala las letras de cartón o las dice bajito. Cambian. Si A no quiere hablar, solo muestra la tarjeta.",
                  "docente": "Escuche sin interrumpir. Si oye \"doble u, a, te…\", responda \"yes, W-A-T-E-R\" y siga. Marca participar, pronunciar y colaborar. Nadie deletrea solo frente al grupo."},
        "prueba": prueba([
            item([HEADACHE, DIABETES, OBESITY], 2), item([HEART, FRUIT, EXERCISE], 1), item([VEG, WATER, OBESITY], 3),
            item([EXERCISE, DIABETES, HEADACHE], 3), item([WATER, HEART, VEG], 1, "Encierra: water. How do you spell water?"),
            item([FEVER, HANDS, HEADACHE], 2),
        ], "Con las tarjetas, el niño muestra el efecto de una causa que usted dice y deletrea con las letras de cartón una palabra corta de tres letras.",
            ["1 · headache", "2 · una oración con because", "3 · deletrea una palabra"],
            "dibuje las tres opciones de cada fila en el tablero o use las tarjetas; diga la palabra dos veces.", DIAG2),
        "caritas": [("¿Reconozco los efectos en inglés?", "iconos/1f915.svg"), ("¿Me animé a deletrear?", "iconos/1f4ac.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos cuatro problemas de salud en inglés (headache, obesity, diabetes y heart problems), a decir por qué con because y a deletrear con How do you spell…? No hace falta hablar inglés: basta decir la palabra.",
                 "palabras": [("headache", "iconos/1f915.svg", "dolor de cabeza", "jédeik"), ("water", "iconos/1f4a7.svg", "agua", "uóter"), ("exercise", "iconos/1f3c3.svg", "ejercicio", "éksersais"), ("fruit", "iconos/1f34e.svg", "fruta", "frut")],
                 "invitacion": "pida al niño que deletree su nombre en inglés (A, B, C…) mientras lo escribe. Si no recuerda una letra, ayúdele con el abecedario del cuaderno y siga; si responde en español, repita la palabra en inglés."},
    },
    # ================================================================== Periodo 2 · Me gusta dialogar
    {
        "id": "comoes", "unidad": "p2", "territorio": T2,
        "nombre": "What is he like?", "titulo": "Tall, short, curly, nice, clever, friendly, shy, hardworking",
        "objetivo": "que el niño reconozca de oído ocho palabras para describir cómo se ve y cómo es una persona, y diga, si quiere, una frase como Luis is nice and clever, con apoyo en dibujos y respeto por el otro.",
        "palabras": [
            ("tall", "iconos/1f992.svg", "Una jirafa alta", "alto", "tol"), ("short", "iconos/1f401.svg", "Un ratón pequeño", "bajo", "short"),
            ("curly", "iconos/1f9b1.svg", "Pelo rizado", "rizado", "kérli"), ("nice", "iconos/1f60a.svg", "Una cara sonriente", "amable", "nais"),
            ("clever", "iconos/1f9e0.svg", "Un cerebro", "inteligente", "kléver"), ("friendly", "iconos/1f917.svg", "Una cara que abraza", "amistoso", "frénli"),
            ("shy", "iconos/1f648.svg", "Un mono que se tapa los ojos", "tímido", "shai"), ("hardworking", "iconos/1f4aa.svg", "Un brazo fuerte", "trabajador", "járd-uérkin"),
        ],
        "frases": [
            "\"**What is** Luis **like**?\" El niño responde con una tarjeta o con una palabra.",
            "\"Luis is **nice** and **clever**.\" Con la mano en el corazón y luego en la cabeza.",
            "\"I think she is a very good friend.\" Con una sonrisa; el niño la repite si quiere.",
            "\"He is **outgoing**, but she is **shy**.\" Con dos tarjetas, una en cada mano; también easygoing: tranquilo, sin afán.",
        ],
        "errores": [
            ("Dice \"Luis es nice\" mezclando idiomas", "Normal en esta etapa", "Acepte y repita completo, despacio: \"Luis is nice\"."),
            ("Dice \"Luis is a nice\" o \"Luis nice\"", "Aplica la gramática del español", "Repita bien: \"Luis is nice\", sin señalar el error."),
            ("Usa tall o short para burlarse de alguien", "Confunde describir con juzgar", "Detenga con calma: \"describimos sin herir\". Describa a un personaje, no a un compañero concreto."),
            ("Confunde shy y friendly", "Ambas se usan para personas", "Use dos gestos opuestos: tapar la cara (shy) y saludar con la mano (friendly)."),
        ],
        "entorno": [
            "Los compañeros del salón y los amigos del barrio en Los Patios (sin nombrar a nadie con burla).",
            "La familia: la abuela amable, el tío trabajador.",
            "Los profesores del colegio: el que explica claro, la que escucha.",
            "Los personajes de cuentos y caricaturas que los niños conocen.",
        ],
        "viene": "las palabras de personalidad de 3.° (periodo 2: responsible, careful, nice, respectful, honest) y \"big / small\" de 2.° (periodo 3: A cow is big, a bee is small).",
        "prepara": "el periodo 2 de quinto (\"cuido mi lenguaje\": sinónimos clever = smart, thin = slim, polite / impolite), que describe personas con más palabras y con respeto.",
        "misiones": {},
        "juegosAula": ["**Who am I?** (creado aquí): el docente dice dos palabras (\"tall and friendly\") y el grupo busca el personaje en las láminas.", "**Mi amigo ideal:** cada niño dibuja a un amigo imaginario y dice o copia dos palabras (\"nice and clever\") para describirlo.", "**Memoria adjetivo-situación:** parejas de tarjetas con la palabra y el dibujo de una situación (alguien ayuda = nice)."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, represente la palabra con el cuerpo (estirarse para tall, agacharse para short); los niños la imitan y luego miran la lámina.",
        "clases": clases(
            "Clase 1: cómo se ve y cómo es", "\"Hello!\" y una ronda: cada niño dice \"I am… (friendly, shy...)\" o muestra una tarjeta.",
            "**Who am I?** El docente describe un personaje con dos palabras; los niños señalan la lámina (\"show me the clever one\"); luego imitan con el cuerpo tall y short.", "Láminas de personajes", "Quién entiende sin mirar al vecino",
            "Muestre las ocho palabras de a dos (tall y short, nice y friendly...). Los niños imitan; si quieren, dicen la palabra.",
            "Who is it?", "Solo quien quiere: decir \"He is nice\" o \"She is clever\" con una lámina.", "Láminas de personajes",
            "Clase 2: describir con respeto y reto", "\"Tall, short, shy, friendly\" con el cuerpo cada vez más rápido y \"freeze\".",
            "\"Tall or short\" o \"Catch the word\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas de palabras en el piso: el grupo salta a la que oye",
            "My ideal friend", "Ficha 2, lápiz", "Quién dibuja a su amigo y dice una frase a su pareja",
            "Pida a algunos niños tres palabras con las láminas y una frase \"He / She is…\", y marque."),
        "fichas": [
            ficha_a("Who is it?", "Escucha y señala la palabra con tu compañero", [CLEVER, TALL, SHY, NICE, HARDWORKING, CURLY, SHORT, FRIENDLY], 4, [1, 3, 2, 7, 4, 0],
                    "Luego diga \"Luis is nice and clever\" y pídales que señalen las dos palabras."),
            ficha_b("My ideal friend", "Dibuja a tu amigo ideal y escribe o copia: My friend is nice and…", [NICE, CLEVER, FRIENDLY, HARDWORKING],
                    "\"Miren las caras. Dibujen a su amigo y escriban o copien una frase: My friend is nice and clever.\" Modele la frase; el niño la repite solo si quiere. Luego se la muestra a su pareja.",
                    "Vale cualquier dibujo con la frase copiada o dicha. Si el niño dice \"My friend is…\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "What is he like?", "consigna": "Pregunta cómo es un personaje y responde con una palabra, o muestra la lámina.", "iconos": ["iconos/1f4ac.svg", "iconos/1f91d.svg"],
                  "frases": ["\"What is he like?\"", "\"He is nice and clever.\"", "\"She is very friendly.\""],
                  "turnos": "A muestra una lámina y pregunta (o susurra) \"What is he like?\". B responde con una palabra o señala. Cambian. Si A no quiere hablar, solo muestra la lámina.",
                  "docente": "Escuche sin interrumpir. Si oye \"es amable\", responda \"yes, he is nice\" y siga. Marca participar, pronunciar y colaborar. Describa personajes, nunca a un niño del grupo."},
        "prueba": prueba([
            item([SHORT, TALL, CURLY], 2), item([NICE, SHY, CLEVER], 3), item([FRIENDLY, HARDWORKING, SHY], 1),
            item([CLEVER, CURLY, NICE], 3), item([TALL, SHY, FRIENDLY], 2, "Encierra: She is shy"),
            item([SHORT, HARDWORKING, NICE], 2, "Encierra: He is hardworking"),
        ], "Con las láminas, el niño muestra tres palabras que usted dice y dice o señala una para describir a un personaje.",
            ["1 · tall", "2 · clever", "3 · dice o señala una palabra para un personaje"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra dos veces."),
        "caritas": [("¿Reconozco las palabras para describir?", "iconos/1f60a.svg"), ("¿Me animé a decir cómo es alguien?", "iconos/1f4ac.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos ocho palabras para decir cómo se ve y cómo es una persona (tall, short, curly, nice, clever, friendly, shy y hardworking). Describimos personajes, nunca a un compañero para burlarnos.",
                 "palabras": [("tall", "iconos/1f992.svg", "alto", "tol"), ("nice", "iconos/1f60a.svg", "amable", "nais"), ("clever", "iconos/1f9e0.svg", "inteligente", "kléver"), ("friendly", "iconos/1f917.svg", "amistoso", "frénli")],
                 "invitacion": "al ver una foto de la familia o un personaje de televisión, diga una palabra en inglés (\"nice\", \"tall\") y pregunte \"¿cómo es?\". Si el niño responde en español, repita la palabra en inglés y siga."},
    },
    {
        "id": "cortesia", "unidad": "p2", "territorio": T2,
        "nombre": "Please, sorry and I think…", "titulo": "Please, thank you, excuse me, sorry; I think…; I agree, I disagree",
        "objetivo": "que el niño reconozca de oído palabras de cortesía y de opinión, y sostenga con ayuda un intercambio de tres turnos en el que diga su opinión y esté de acuerdo o en desacuerdo con respeto.",
        "palabras": [
            ("please", "iconos/1f64f.svg", "Manos juntas pidiendo", "por favor", "plís"), ("thank you", "iconos/1f49b.svg", "Un corazón amarillo", "gracias", "zánk yu"),
            ("excuse me", "iconos/1f64b.svg", "Una persona que levanta la mano", "con permiso", "ekskiús mi"), ("sorry", "iconos/1f614.svg", "Una cara arrepentida", "lo siento", "sórri"),
            ("I agree", "iconos/1f91d.svg", "Un apretón de manos", "estoy de acuerdo", "ai agrí"), ("I disagree", "iconos/1f645.svg", "Una persona que dice no", "no estoy de acuerdo", "ai disagrí"),
            ("I think", "iconos/1f4ad.svg", "Un globo de pensamiento", "yo creo", "ai zink"), ("in my opinion", "iconos/1f4ac.svg", "Un globo de diálogo", "en mi opinión", "in mai opínion"),
        ],
        "frases": [
            "\"**Excuse me**, **May I have** a pencil, **please**?\" Con la mano levantada; el niño la repite si quiere.",
            "\"**What do you think about** the class?\" Cada niño responde con la carita de acuerdo o desacuerdo.",
            "\"**I think** that it is a good idea.\" \"**I agree.**\" / \"**I disagree**, but thank you.\" Con el gesto del apretón de manos o del no con respeto.",
            "\"**Sorry**, I think this is mine.\" Con la mano en el pecho y tono amable.",
        ],
        "errores": [
            ("Dice \"I am agree\"", "Traduce \"estoy de acuerdo\"", "Repita bien: \"I agree\", sin señalar el error."),
            ("Dice \"I disagree\" en tono brusco o con burla", "Confunde desacuerdo con pelea", "Modele el tono amable: \"I disagree, but thank you\". Diga que se puede pensar distinto sin molestar."),
            ("Dice \"sorry\" y \"excuse me\" sin distinguirlos", "Ambas son disculpas", "Excuse me va antes (pido paso); sorry va después (me equivoqué). Use dos escenas de títere."),
            ("Se queda callado al dar su opinión", "Le da pena que no coincidan con él", "Ofrezca la carita de acuerdo o desacuerdo en vez de la voz; la opinión se vale en gesto."),
        ],
        "entorno": [
            "El Rincón del diálogo del salón: un espacio para resolver conflictos hablando.",
            "El recreo en el patio: pedir turno, pedir disculpas, prestar.",
            "La casa: pedir con respeto, dar las gracias y decir \"no estoy de acuerdo\" sin gritar.",
            "La tienda escolar: \"May I have…, please?\" al pedir el refrigerio.",
        ],
        "viene": "las normas de 3.° (periodo 2: raise your hand, respect others, \"I have the right to education, but I have the responsibility…\") y los saludos y cortesías de 2.° (periodo 2: My name is…, I am from Los Patios).",
        "prepara": "el periodo 2 de quinto (\"cuido mi lenguaje\": \"That's not funny\", \"Sorry if I offended you\", \"You are right, sorry\"), que usa estas disculpas para rechazar el maltrato.",
        "misiones": {},
        "juegosAula": ["**Rincón del diálogo:** juego de roles en parejas con un conflicto del salón (un lápiz que se perdió): uno dice \"Sorry, I think this is mine\", el otro responde.", "**Agree / disagree:** el docente dice una opinión (\"Math is fun\"); el grupo levanta la carita de acuerdo o desacuerdo y, si quiere, dice \"I agree\" o \"I disagree\".", "**Ordenar el diálogo** (creado aquí): tiras de papel con tres líneas de un diálogo corto, que la pareja ordena."],
        "laminas": "Una lámina por palabra o frase. Antes de mostrarla, represente una escena breve con dos títeres (uno pide, otro responde) y diga la frase en inglés; los niños señalan la lámina.",
        "clases": clases(
            "Clase 1: cortesía y opinión", "\"Hello!\" y \"Excuse me, may I have a pencil, please?\" entre dos títeres.",
            "**Escenas de títeres.** El docente muestra una escena (alguien se equivoca, alguien pide permiso) y los niños señalan la lámina de please, sorry, excuse me o thank you.", "Dos títeres, láminas", "Quién distingue sorry de excuse me",
            "Muestre las ocho palabras de a dos (please y thank you, sorry y excuse me...). Los niños imitan el gesto; si quieren, repiten.",
            "Polite words", "Solo quien quiere: decir \"Please\" o \"Thank you\" con el títere.", "Dos títeres",
            "Clase 2: dar una opinión y reto", "\"Agree, disagree\" con caritas y una opinión sobre algo del salón.",
            "\"Agree or disagree\" para todo el grupo: los niños levantan la carita que corresponde.", "Cartulinas de carita verde (agree) y roja (disagree)",
            "My opinion", "Ficha 2, lápiz", "Quién escribe o copia su opinión y la comparte con su pareja",
            "Pida a algunos niños un diálogo de tres turnos con un títere (opinión, respuesta, cierre) y marque."),
        "fichas": [
            ficha_a("Polite words", "Escucha y señala con tu compañero", [SORRY, THANKS, AGREE, PLEASE, DISAGREE, EXCUSE, THINK, OPINION], 4, [3, 2, 5, 4, 1, 0],
                    "Luego diga una opinión (\"Math is fun\") y pídales que levanten la carita de acuerdo o desacuerdo."),
            ficha_b("My opinion", "Dibuja una carita y escribe o copia: I think… I agree. / I disagree.", [AGREE, DISAGREE, THINK, THANKS],
                    "\"Miren los dibujos. Piensen en algo del colegio y escriban o copien: I think the park is nice. Si no escriben, dibujan la carita de acuerdo o desacuerdo.\" Modele la frase; el niño la repite solo si quiere. Luego la comparte con su pareja.",
                    "Vale cualquier dibujo con la frase copiada o dicha. Si el niño dice \"I think…\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "I think… I agree", "consigna": "Da tu opinión sobre algo del salón y di si estás de acuerdo, o levanta la carita.", "iconos": ["iconos/1f4ad.svg", "iconos/1f91d.svg"],
                  "frases": ["\"I think it is a good idea.\"", "\"I agree.\"", "\"I disagree, but thank you.\""],
                  "turnos": "A dice (o susurra) \"I think…\"; B responde \"I agree\" o \"I disagree\" (o levanta la carita); A cierra con \"Thank you\". Cambian. Con el títere se puede hacer en voz baja.",
                  "docente": "Escuche sin interrumpir. Si oye \"yo creo que sí\", responda \"I think so too\" y siga. Marca participar, pronunciar y colaborar. Se vale pensar distinto: nunca se corrige una opinión, solo la pronunciación del inglés."},
        "prueba": prueba([
            item([THANKS, PLEASE, SORRY], 2), item([EXCUSE, THINK, AGREE], 1), item([DISAGREE, SORRY, OPINION], 2),
            item([THINK, AGREE, DISAGREE], 3), item([PLEASE, OPINION, EXCUSE], 3, "Encierra: Excuse me"),
            item([OPINION, THANKS, THINK], 1, "Encierra: In my opinion"),
        ], "Con un títere, el niño sostiene un diálogo de tres turnos: da una opinión, responde agree o disagree y cierra con thank you.",
            ["1 · I think…", "2 · I agree o I disagree", "3 · thank you"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra dos veces."),
        "caritas": [("¿Reconozco las palabras de cortesía?", "iconos/1f64f.svg"), ("¿Me animé a dar mi opinión?", "iconos/1f4ad.svg"), ("¿Respeté la opinión de mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos palabras de cortesía en inglés (please, thank you, excuse me y sorry) y a dar una opinión con I think… y estar de acuerdo con I agree o en desacuerdo con I disagree. Practicamos en parejas y con títeres.",
                 "palabras": [("please", "iconos/1f64f.svg", "por favor", "plís"), ("thank you", "iconos/1f49b.svg", "gracias", "zánk yu"), ("sorry", "iconos/1f614.svg", "lo siento", "sórri"), ("I think", "iconos/1f4ad.svg", "yo creo", "ai zink")],
                 "invitacion": "al pedir o recibir algo en casa, use \"please\" y \"thank you\" en inglés, y pregúntele su opinión sobre una decisión sencilla (\"¿qué opinas?\"). Si responde en español, repita \"I think…\" y siga; se vale estar en desacuerdo."},
    },
    # ================================================================== Periodo 3 · Cuidemos nuestro mundo
    {
        "id": "ecosistema", "unidad": "p3", "territorio": T3,
        "nombre": "Our environment", "titulo": "Habitat, ecosystem, plants, clouds, pollution, smog, ozone layer",
        "objetivo": "que el niño reconozca de oído siete palabras del medio ambiente y diga, si quiere, una frase de comparación con apoyo en dibujos (This river is cleaner than that one).",
        "palabras": [
            ("habitat", "iconos/1f3de.svg", "Un río entre montañas", "hábitat", "jábitat"), ("ecosystem", "iconos/1f30e.svg", "El planeta Tierra", "ecosistema", "ícosistem"),
            ("plants", "iconos/1f331.svg", "Una planta pequeña que brota", "plantas", "plants"), ("clouds", "iconos/2601.svg", "Una nube", "nubes", "klauds"),
            ("pollution", "iconos/1f3ed.svg", "Una fábrica con humo", "contaminación", "poliúshon"), ("smog", "iconos/1f32b.svg", "Una ciudad con humo de buses y chimeneas", "esmog", "smog"),
            ("ozone layer", "iconos/2600.svg", "El sol", "capa de ozono", "óuzoun léier"),
        ],
        "frases": [
            "\"This **river** is **cleaner than** that one.\" Con dos láminas, una en cada mano.",
            "\"**Plants** need water.\" Con las manos como una planta que crece.",
            "\"**Pollution** is bad for the **habitat**.\" Con el pulgar hacia abajo.",
            "\"The **ozone layer** protects us from the sun.\" Con las manos sobre la cabeza.",
        ],
        "errores": [
            ("Dice \"hábitat\" o \"ecosistema\" con acento español", "Son palabras casi iguales", "No corrija: son \"palabras amigas\"; repita la versión en inglés y siga."),
            ("Dice \"more clean\" por cleaner", "Aplica la regla del español (\"más limpio\")", "Repita bien: \"cleaner\", sin señalar el error. Con palabras cortas se agrega -er."),
            ("Confunde smog y clouds", "Ambos se ven en el cielo", "Muestre dos láminas: nubes blancas (clouds) y niebla con humo (smog)."),
            ("Culpa a una persona o familia de la contaminación", "Confunde causa con culpa", "Hablamos de acciones y soluciones, no de culpables: pregunte \"what can we do?\"."),
        ],
        "entorno": [
            "El río Pamplonita, que pasa por Los Patios: sus orillas, sus peces y sus árboles.",
            "Las ladrilleras y el humo de la zona: el smog y la pollution.",
            "La huerta o el jardín del colegio: las plants.",
            "El cielo de Norte de Santander: las nubes de la tarde.",
        ],
        "viene": "el tema \"Where animals live\" de 2.° (periodo 3: forest, river, A fish can swim) y \"Cuido mi ciudad\" de 3.° (periodo 3: park, river, \"Animals die because they eat plastic\").",
        "prepara": "el periodo 3 de quinto (\"todos somos iguales\": big, small, clean, dirty, comparativos), que compara lugares y comunidades.",
        "misiones": {},
        "juegosAula": ["**Clean or dirty river:** dos dibujos de un río; el docente dice una frase y el grupo señala el más limpio o el más sucio.", "**Plant a garden** (del MEN): cada niño dibuja una planta y la rotula en inglés para el jardín escolar (imprimible).", "**¿Qué está pasando?** (creado aquí): una escena con humo, nubes y árboles; los niños señalan lo que oyen."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, muestre una foto del río Pamplonita o del humo de la zona si la hay; los niños la señalan y luego miran la lámina con la palabra escrita.",
        "clases": clases(
            "Clase 1: palabras del ambiente", "\"Hello!\" y \"This is my river\" con el dibujo del río Pamplonita.",
            "**Clean or dirty river.** El docente dice una palabra (\"pollution\") y los niños señalan el río sucio; con \"plants\" señalan el limpio. Luego \"show me the clouds\".", "Dos dibujos de ríos, tarjetas", "Quién entiende sin mirar al vecino",
            "Muestre las siete palabras de a dos o tres. Los niños imitan con el cuerpo (plants = crecer, clouds = brazos arriba); si quieren, dicen la palabra.",
            "Our environment", "Solo quien quiere: decir una palabra o \"This river is clean\".", "Dibujos de ríos",
            "Clase 2: comparar y reto", "\"Clean, dirty, bigger\" con gestos y las tarjetas en el aire.",
            "\"Clean or dirty\" o \"Catch the word\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas en el piso: el grupo salta a la que oye",
            "My river", "Ficha 2, lápiz", "Quién dibuja y escribe o copia su frase de comparación",
            "Pida a algunos niños tres palabras con las tarjetas y que comparen dos ríos con una frase, y marque."),
        "fichas": [
            ficha_a("Our environment", "Escucha y señala con tu compañero", [SMOG, PLANTS, HABITAT, OZONE, POLLUTION, CLOUDS, ECOSYSTEM], 4, [1, 4, 5, 3, 0, 2],
                    "Luego muestre dos ríos y pídales que señalen el más limpio."),
            ficha_b("My river", "Dibuja un río limpio y uno sucio y escribe o copia: This river is cleaner than…", [HABITAT, PLANTS, CLOUDS, POLLUTION],
                    "\"Miren los dibujos. Dibujen dos ríos y escriban o copien: This river is cleaner than that one.\" Modele la frase; el niño la repite solo si quiere. Luego la comparte con su pareja.",
                    "Vale cualquier dibujo con la frase copiada o dicha. Si el niño dice \"cleaner than\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "This river is cleaner", "consigna": "Compara dos láminas y dile a tu compañero cuál es más limpia, o señálala.", "iconos": ["iconos/1f3de.svg", "iconos/1f91d.svg"],
                  "frases": ["\"This river is cleaner than that one.\"", "\"Pollution is bad.\"", "\"Plants are good.\""],
                  "turnos": "A muestra dos láminas y dice (o susurra) \"This is cleaner\". B señala o repite. Cambian. Si A no quiere hablar, solo señala la lámina más limpia.",
                  "docente": "Escuche sin interrumpir. Si oye \"este río es más limpio\", responda \"yes, cleaner\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([HABITAT, ECOSYSTEM, PLANTS], 3), item([CLOUDS, SMOG, POLLUTION], 2), item([OZONE, HABITAT, CLOUDS], 1),
            item([PLANTS, ECOSYSTEM, SMOG], 2), item([POLLUTION, OZONE, HABITAT], 1, "Encierra: Pollution is bad"),
            item([CLOUDS, PLANTS, OZONE], 3, "Encierra: ozone layer"),
        ], "Con dos dibujos de ríos, el niño señala el más limpio cuando usted dice \"cleaner\" y nombra o señala tres palabras del ambiente.",
            ["1 · plants", "2 · pollution", "3 · cleaner"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra dos veces."),
        "caritas": [("¿Reconozco las palabras del ambiente?", "iconos/1f331.svg"), ("¿Me animé a comparar dos cosas?", "iconos/1f3de.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos siete palabras del medio ambiente (habitat, ecosystem, plants, clouds, pollution, smog y ozone layer) y a comparar dos ríos o lugares con cleaner than. No hace falta hablar inglés: basta decir la palabra.",
                 "palabras": [("plants", "iconos/1f331.svg", "plantas", "plants"), ("clouds", "iconos/2601.svg", "nubes", "klauds"), ("pollution", "iconos/1f3ed.svg", "contaminación", "poliúshon"), ("habitat", "iconos/1f3de.svg", "hábitat", "jábitat")],
                 "invitacion": "al salir a caminar o mirar el cielo, diga la palabra en inglés (\"clouds\", \"plants\") y pregunte \"¿hay mucha contaminación aquí?\". Si responde en español, repita la palabra en inglés y siga."},
    },
    {
        "id": "soluciones", "unidad": "p3", "territorio": T3,
        "nombre": "Let's take care of it", "titulo": "Worried, scared, disappointed, hopeful; bigger, cleaner; Let's recycle and reuse",
        "objetivo": "que el niño reconozca de oído cuatro emociones ante un problema ambiental, compare dos cosas con bigger y cleaner than, y proponga con ayuda una acción con Let's… y We should…",
        "palabras": [
            ("worried", "iconos/1f61f.svg", "Una cara preocupada", "preocupado", "uórid"), ("scared", "iconos/1f628.svg", "Una cara asustada", "asustado", "skerd"),
            ("disappointed", "iconos/1f61e.svg", "Una cara decepcionada", "decepcionado", "disapóintid"), ("hopeful", "iconos/1f91e.svg", "Dedos cruzados", "esperanzado", "jóupful"),
            ("bigger", "iconos/1f418.svg", "Un elefante grande", "más grande", "bíguer"), ("cleaner", "iconos/1f9fd.svg", "Una esponja", "más limpio", "klíner"),
            ("recycle", "iconos/267b.svg", "El símbolo de reciclaje", "reciclar", "risáikol"), ("reuse", "iconos/1f501.svg", "Dos flechas en círculo", "reutilizar", "riyús"),
        ],
        "frases": [
            "\"I am **worried** about the animals.\" Con la mano en el pecho; el niño la repite si quiere.",
            "\"**Let's** recycle plastic bottles.\" Con el gesto de recoger; todos lo hacen.",
            "\"We **should** close the tap **when** we brush our teeth.\" Con el gesto de cerrar la llave.",
            "\"This park is **bigger than** that one, **but** that one is **cleaner**.\" Con una lámina en cada mano.",
        ],
        "errores": [
            ("Dice \"more big\" o \"more clean\"", "Aplica la regla del español (\"más grande\")", "Repita bien: \"bigger\", \"cleaner\", sin señalar el error."),
            ("Dice \"I am worry\" por worried", "Palabra nueva, termina distinto", "Repita bien: \"I am worried\" y siga. Es comprensión, no error."),
            ("Se angustia con las emociones", "Siente que el problema es de él", "Aclare: \"hopeful\" también es una emoción; siempre hay algo que podemos hacer entre todos."),
            ("Confunde recycle y reuse", "Ambas son devolver a la vida", "Reuse: sigue igual (un frasco que sirve de lápicero). Recycle: se convierte en otra cosa (papel nuevo). Muestre un objeto de cada uno."),
        ],
        "entorno": [
            "El río Pamplonita y las quebradas: la basura, las bolsas y las botellas.",
            "La casa y el colegio: cerrar la llave, apagar la luz y separar los residuos.",
            "El patio del colegio y el parque del barrio: cuál está más limpio, cuál es más grande.",
            "La tienda y la plaza de mercado: las bolsas plásticas y las botellas retornables.",
        ],
        "viene": "las acciones de 3.° (periodo 3: recycling, reusing, planting trees, \"Don't use plastic\", \"We must recycle\") y los comparativos con \"small / big\" de 2.° (periodo 3: A cow is big, a bee is small).",
        "prepara": "el periodo 3 de quinto (\"todos somos iguales\": \"Cúcuta is bigger than Los Patios\", comparativos y superlativos), que sigue con comparar lugares y comunidades.",
        "misiones": {},
        "juegosAula": ["**Let's recycle** (creado aquí): tres cajas (paper, plastic, glass) y tarjetas de objetos; cada niño las lleva a su caja diciendo la palabra.", "**More or less clean:** dos fotos del colegio (patio limpio y patio con basura); el grupo dice cuál es cleaner.", "**Emoción del día:** cada niño muestra una carita (worried, hopeful...) y la pareja la nombra; sin explicar por qué si no quiere."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, represente la emoción o la acción con el cuerpo (preocupado, esperanzado, recoger); los niños la imitan y luego miran la lámina.",
        "clases": clases(
            "Clase 1: emociones y acciones", "\"Hello!\" y una carita del día: cada niño muestra \"worried\" o \"hopeful\" con la tarjeta, sin explicar.",
            "**Let's recycle.** El docente muestra un objeto (botella, papel) y los niños lo llevan a la caja correcta; luego \"show me bigger / cleaner\".", "Cajas, tarjetas de objetos, láminas de comparación", "Quién clasifica sin mirar al vecino",
            "Muestre las ocho palabras de a dos (worried y scared, bigger y cleaner, recycle y reuse...). Los niños imitan; si quieren, dicen la palabra.",
            "What can we do?", "Solo quien quiere: decir \"Let's recycle\" o \"I am hopeful\".", "Tarjetas de emociones y acciones",
            "Clase 2: proponer y reto", "\"Let's recycle, let's reuse\" con gestos y objetos del salón.",
            "\"Bigger or cleaner\" o \"Catch the word\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas en el piso: el grupo salta a la que oye",
            "Our plan", "Ficha 2, lápiz", "Quién escribe o copia su plan y lo comparte con su pareja",
            "Pida a algunos niños que comparen dos láminas con bigger o cleaner y propongan una acción con Let's…, y marque."),
        "fichas": [
            ficha_a("What can we do?", "Escucha y señala con tu compañero", [REUSE, WORRIED, CLEANER, HOPEFUL, RECYCLE, BIGGER, SCARED, DISAPPOINTED], 4, [4, 2, 1, 5, 7, 0],
                    "Luego diga \"Let's recycle\" y pídales que señalen el símbolo."),
            ficha_b("Our plan", "Dibuja una acción que ayuda y escribe o copia: Let's…", [RECYCLE, REUSE, CLEANER, HOPEFUL],
                    "\"Miren los dibujos. Dibujen algo que podemos hacer y escriban o copien: Let's reuse plastic bottles.\" Modele la frase; el niño la repite solo si quiere. Luego la comparte con su pareja.",
                    "Vale cualquier dibujo con la frase copiada o dicha. Si el niño dice \"Let's…\" o \"We should…\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "Let's recycle", "consigna": "Propón una acción a tu compañero o muéstrale el dibujo de tu plan.", "iconos": ["iconos/267b.svg", "iconos/1f91d.svg"],
                  "frases": ["\"I am worried about the river.\"", "\"Let's recycle.\"", "\"We should close the tap.\""],
                  "turnos": "A dice (o susurra) cómo se siente y B propone una acción con \"Let's…\" o la señala. Cambian. Si A no quiere hablar, solo muestra la tarjeta de la emoción.",
                  "docente": "Escuche sin interrumpir. Si oye \"vamos a reciclar\", responda \"yes, let's recycle\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([WORRIED, SCARED, HOPEFUL], 3), item([DISAPPOINTED, WORRIED, SCARED], 1), item([CLEANER, BIGGER, REUSE], 2),
            item([RECYCLE, HOPEFUL, CLEANER], 3), item([REUSE, DISAPPOINTED, RECYCLE], 3, "Encierra: Let's recycle"),
            item([BIGGER, SCARED, RECYCLE], 1, "Encierra: bigger"),
        ], "Con dos láminas, el niño señala la más grande y la más limpia que usted dice y dice o muestra una acción con \"Let's…\".",
            ["1 · bigger", "2 · cleaner", "3 · Let's… (o muestra el dibujo)"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra dos veces."),
        "caritas": [("¿Reconozco las emociones en inglés?", "iconos/1f61f.svg"), ("¿Me animé a proponer una acción?", "iconos/267b.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos cuatro emociones ante un problema (worried, scared, disappointed y hopeful), a comparar con bigger y cleaner than, y a proponer acciones con Let's recycle y We should… Todo es posible si lo hacemos entre todos.",
                 "palabras": [("worried", "iconos/1f61f.svg", "preocupado", "uórid"), ("hopeful", "iconos/1f91e.svg", "esperanzado", "jóupful"), ("recycle", "iconos/267b.svg", "reciclar", "risáikol"), ("reuse", "iconos/1f501.svg", "reutilizar", "riyús")],
                 "invitacion": "al separar la basura o reutilizar un frasco, diga la palabra en inglés (\"recycle\", \"reuse\") y pregunte \"¿cómo nos sentimos con el planeta?\". Si responde en español, repita la palabra en inglés y siga."},
    },
    # ================================================================== Periodo 4 · Vivo en una aldea global
    {
        "id": "quehaces", "unidad": "p4", "territorio": T4,
        "nombre": "What are you doing?", "titulo": "Sweep, clean, dust, throw away, study, cook; I am sweeping…",
        "objetivo": "que el niño reconozca de oído siete acciones del colegio y de la casa y diga, si quiere, qué está haciendo con el presente continuo (I am sweeping), apoyado en dibujos.",
        "palabras": [
            ("sweep", "iconos/1f9f9.svg", "Una escoba", "barrer", "suíp"), ("clean", "iconos/1f9fc.svg", "Una pastilla de jabón", "limpiar", "klin"),
            ("dust", "iconos/1fab6.svg", "Un plumero", "sacudir el polvo", "dast"), ("throw away", "iconos/1f5d1.svg", "Una caneca de basura", "botar", "zróu euéi"),
            ("study", "iconos/1f4d6.svg", "Un libro abierto", "estudiar", "stádi"), ("cook", "iconos/1f373.svg", "Un sartén con huevo", "cocinar", "kuk"),
            ("classroom", "iconos/1f3eb.svg", "El colegio", "salón de clase", "klásrum"),
        ],
        "frases": [
            "\"**What are you doing?** I **am sweeping** the classroom.\" Con el gesto de barrer; todos lo hacen.",
            "\"He **is cleaning** the river.\" Con el gesto de limpiar; el niño la repite si quiere.",
            "\"I **am not cooking**. I **am studying**.\" Con el gesto de \"no\" y luego de abrir un libro.",
            "\"**Are you** throwing away the paper?\" El niño responde con el pulgar o con \"yes, I am\".",
        ],
        "errores": [
            ("Dice \"I sweeping\" sin am", "Quita el verbo auxiliar, como en el español \"estoy barriendo\"", "Repita bien: \"I am sweeping\" con la mano en el pecho en \"am\"; sin señalar el error."),
            ("Dice \"I am sweep\" sin -ing", "Confunde presente simple con continuo", "Muestre \"estoy ___-ando\": \"-ing\" es \"-ando\". Repita bien y siga."),
            ("Confunde clean y dust", "Ambas son limpiar", "Clean: con agua y jabón; dust: con plumero, en seco. Use el gesto distinto de cada una."),
            ("Se queda sin voz al responder \"What are you doing?\"", "La pregunta va rápido y es nueva", "Pregunte despacio y deje que el niño haga el gesto; el gesto ya es una respuesta."),
        ],
        "entorno": [
            "El aseo del salón: barrer, sacudir, botar la basura (todos los niños participan).",
            "La casa: quién cocina, quién estudia, quién saca la basura.",
            "El río Pamplonita y las jornadas de limpieza de la comunidad.",
            "El barrio en Los Patios: vecinos barriendo el andén o recogiendo basura.",
        ],
        "viene": "las actividades de 3.° (periodo 4: do homework, listen to music, watch TV, \"I use a tablet to do my homework\") y los verbos de acción de 2.° (periodo 3: fly, swim, run, jump).",
        "prepara": "el periodo 1 de quinto (\"respeto mi cuerpo\": rutina tidy my room, brush my teeth, \"What time do you wake up?\") y el periodo 4 de quinto (\"What did you do last Saturday?\"), que pasan del presente continuo a la rutina y al pasado.",
        "misiones": {},
        "juegosAula": ["**Mímica de acciones:** un niño hace el gesto (en silencio) y su pareja dice \"You are sweeping\" o lo señala en la lámina.", "**What are you doing?** (creado aquí): ronda; el docente pregunta a un niño que mima una acción y el grupo responde en coro.", "**Memoria acción-dibujo:** parejas de tarjetas con la acción y su dibujo; se dice la acción al voltear."],
        "laminas": "Una lámina por acción. Antes de mostrarla, haga el gesto de la acción; los niños lo imitan, dicen \"I am sweeping\" si quieren y luego miran la lámina.",
        "clases": clases(
            "Clase 1: conocer las acciones", "\"Hello!\" y \"What are you doing?\": el docente barre y el grupo responde \"You are sweeping\" si quiere.",
            "**Mímica de acciones.** El docente dice una acción (\"I am cleaning\") y todos la mimean; luego \"show me sweep\" en las láminas.", "Escoba, plumero, láminas de acciones", "Quién entiende sin mirar al vecino",
            "Muestre las siete acciones de a dos o tres. Los niños imitan con el cuerpo; si quieren, dicen \"I am…\" con la palabra.",
            "Who is doing what?", "Solo quien quiere: decir \"I am sweeping\" o mimarla.", "Escoba, plumero",
            "Clase 2: describir lo que hacen otros y reto", "\"I am sweeping, he is cleaning\" con gestos y la ronda del salón.",
            "\"What are you doing?\" o \"Catch the action\" para todo el grupo: los niños señalan o mimean.", "Tarjetas de acciones en el piso: el grupo salta a la que oye",
            "My community", "Ficha 2, lápiz", "Quién dibuja y escribe o copia lo que hacen las personas de su dibujo",
            "Pida a algunos niños tres acciones con las láminas y una frase \"I am…\" o \"He is…\", y marque."),
        "fichas": [
            ficha_a("Who is doing what?", "Escucha y señala la acción con tu compañero", [COOK, SWEEP, THROW, CLEAN, DUST, STUDY, CLASSROOM], 4, [1, 3, 4, 2, 5, 0],
                    "Luego haga una acción y pregunte \"What am I doing?\"."),
            ficha_b("My community", "Dibuja a tu comunidad en acción y escribe o copia: He is cleaning the…", [SWEEP, CLEAN, STUDY, COOK],
                    "\"Miren los dibujos. Dibujen a personas de su barrio haciendo algo y escriban o copien: He is cleaning the street.\" Modele la frase; el niño la repite solo si quiere. Luego la comparte con su pareja.",
                    "Vale cualquier dibujo con la frase copiada o dicha. Si el niño dice \"He is…\" o \"I am…\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "What are you doing?", "consigna": "Haz un gesto y pregúntale a tu compañero qué estás haciendo, o señala la lámina.", "iconos": ["iconos/1f9f9.svg", "iconos/1f91d.svg"],
                  "frases": ["\"What are you doing?\"", "\"I am sweeping the classroom.\"", "\"He is cleaning the river.\""],
                  "turnos": "A hace un gesto y pregunta (o susurra) \"What am I doing?\". B responde \"You are…\" o señala la lámina. Cambian. Si A no quiere hablar, solo hace el gesto.",
                  "docente": "Escuche sin interrumpir. Si oye \"estás barriendo\", responda \"yes, you are sweeping\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([SWEEP, CLEAN, DUST], 2), item([THROW, STUDY, COOK], 3), item([CLASSROOM, SWEEP, STUDY], 1),
            item([COOK, DUST, THROW], 3), item([STUDY, SWEEP, CLEAN], 2, "Encierra: I am sweeping"),
            item([CLEAN, COOK, DUST], 1, "Encierra: He is cleaning"),
        ], "Con el cuerpo, el niño mima tres acciones que usted dice y responde \"What are you doing?\" con un gesto o una frase.",
            ["1 · sweep", "2 · study", "3 · responde con un gesto o \"I am…\""],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra o la frase dos veces."),
        "caritas": [("¿Reconozco las acciones en inglés?", "iconos/1f9f9.svg"), ("¿Me animé a decir qué hago?", "iconos/1f4ac.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos siete acciones del colegio y de la casa en inglés (sweep, clean, dust, throw away, study, cook y classroom) y a decir qué estamos haciendo con I am sweeping… Usamos gestos y láminas.",
                 "palabras": [("sweep", "iconos/1f9f9.svg", "barrer", "suíp"), ("clean", "iconos/1f9fc.svg", "limpiar", "klin"), ("study", "iconos/1f4d6.svg", "estudiar", "stádi"), ("cook", "iconos/1f373.svg", "cocinar", "kuk")],
                 "invitacion": "mientras alguien cocina, barre o estudia en casa, pregunte \"What are you doing?\" y deje que el niño diga la acción en inglés. Si responde en español, repita \"You are cooking\" y siga."},
    },
    {
        "id": "aldea", "unidad": "p4", "territorio": T4,
        "nombre": "The global village", "titulo": "Global village, connection, affect, neighbor, community, garbage; because",
        "objetivo": "que el niño reconozca de oído siete palabras de la aldea global y diga, si quiere, una causa y su consecuencia con because (My garbage affects my neighbors), y opine sobre las acciones de otros.",
        "palabras": [
            ("global village", "iconos/1f310.svg", "Un globo terráqueo con líneas", "aldea global", "glóubal vílich"), ("connection", "iconos/1f517.svg", "Un eslabón de cadena", "conexión", "konékshon"),
            ("affect", "iconos/1f4a5.svg", "Una chispa de impacto", "afectar", "afékt"), ("neighbor", "iconos/1f3d8.svg", "Casas juntas", "vecino", "néibor"),
            ("community", "iconos/1f465.svg", "Un grupo de personas", "comunidad", "komiúniti"), ("garbage", "iconos/1f6ae.svg", "Basura en una caneca", "basura", "gárbich"),
            ("world", "iconos/1f30d.svg", "El mundo", "mundo", "uérld"),
        ],
        "frases": [
            "\"My **garbage affects** my **neighbors**.\" Con el gesto de lanzar algo que llega al vecino.",
            "\"We live in a **global village** **because** everything is **connected**.\" Con las manos entrelazadas.",
            "\"**Because** he throws away garbage, the river is dirty.\" Con una lámina de causa y otra de efecto.",
            "\"I think this man is **helping** the community.\" Con el pulgar arriba; opinión sobre un hecho concreto.",
        ],
        "errores": [
            ("Dice \"neighbor\" como \"neibor\" o \"vecino\"", "Palabra nueva, sonido distinto", "No corrija: repita \"neighbor\" bien y siga."),
            ("Pone because al final sin causa (\"The river is dirty because\")", "No termina la idea", "Dé la causa con una tarjeta (\"garbage\") y complete en coro."),
            ("Confunde affect con \"effect\" o con \"efecto\"", "Palabra amiga con otro sentido", "Affect es la acción (afectar); no pida distinguir en este grado, solo reconocer la palabra."),
            ("Cree que \"global village\" es un lugar de verdad", "Interpreta literal", "Muestre el mapamundi y una cadena de personas: es el mundo conectado, como un pueblo muy grande."),
        ],
        "entorno": [
            "El río Pamplonita: la basura que se bota arriba llega a los vecinos de abajo.",
            "El barrio en Los Patios: los vecinos que cuidan o ensucian la calle.",
            "La conexión con otros lugares: Cúcuta, Venezuela, el mundo (familiares, comercio, internet).",
            "La comunidad del colegio: acciones de cada uno que afectan a todos.",
        ],
        "viene": "las causas y consecuencias de 3.° (periodo 3: \"People litter. Animals die because they eat plastic\") y las acciones de limpieza del tema \"Let's take care of it\" de este mismo grado (periodo 3).",
        "prepara": "el periodo 4 de quinto (\"estamos bien informados\": narrar \"One day… Then… Finally…\", \"My grandparents listened to the radio\"), que cuenta hechos usando causa y secuencia.",
        "misiones": {},
        "juegosAula": ["**Mi comunidad conectada:** cada niño dibuja una acción de su barrio y la une con una cuerda de lana con la de otro niño (cartelera imprimible).", "**Cause and effect:** el docente muestra una causa (\"garbage\") y el grupo busca la tarjeta del efecto (\"dirty river\"); se dice con \"because\".", "**Ordenar la oración** (creado aquí): palabras sueltas en papel (My · garbage · affects · my · neighbors) que la pareja ordena."],
        "laminas": "Una lámina por palabra y una del mapamundi. Antes de mostrarla, muestre una cadena de personas tomadas de la mano (\"connection\"); los niños la imitan y luego miran la lámina.",
        "clases": clases(
            "Clase 1: conectados con el mundo", "\"Hello!\" y una cadena humana: todos se toman de las manos y dicen \"connection\" si quieren.",
            "**Cadena de la aldea global.** El docente muestra una causa (\"garbage\") y los niños señalan quién resulta afectado (\"neighbor\", \"river\"); luego \"show me the community\".", "Lana o cuerda, láminas de causa y efecto", "Quién enlaza causa y efecto",
            "Muestre las siete palabras de a dos o tres. Los niños imitan; si quieren, dicen la palabra.",
            "Cause and effect", "Solo quien quiere: decir \"My garbage affects my neighbors\" o mostrar las dos tarjetas.", "Tarjetas de causa y efecto",
            "Clase 2: opinar sobre acciones y reto", "\"Garbage, neighbor, connection\" cada vez más rápido y \"freeze\".",
            "\"Cause or effect\" o \"Catch the word\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas en el piso: el grupo salta a la que oye",
            "My connected community", "Ficha 2, lápiz", "Quién dibuja y escribe o copia su frase con because",
            "Pida a algunos niños tres palabras con las láminas y una frase con because o con \"I think…\", y marque."),
        "fichas": [
            ficha_a("Cause and effect", "Escucha y señala con tu compañero", [GARBAGE, COMMUNITY, GLOBAL, AFFECT, NEIGHBOR, CONNECTION, WORLD], 4, [4, 0, 5, 1, 3, 2],
                    "Luego muestre una causa (\"garbage\") y pídales que señalen el efecto en la lámina del río."),
            ficha_b("My connected community", "Dibuja tu barrio y escribe o copia: My garbage affects…", [NEIGHBOR, COMMUNITY, CONNECTION, WORLD],
                    "\"Miren los dibujos. Dibujen su barrio y escriban o copien: My garbage affects my neighbors, or: I help my community.\" Modele la frase; el niño la repite solo si quiere. Luego la comparte con su pareja.",
                    "Vale cualquier dibujo con la frase copiada o dicha. Si el niño usa \"because\" o \"affects\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "My garbage affects my neighbors", "consigna": "Di una causa y su efecto a tu compañero, o muéstrale las dos tarjetas.", "iconos": ["iconos/1f310.svg", "iconos/1f91d.svg"],
                  "frases": ["\"My garbage affects my neighbors.\"", "\"I think this man is helping.\"", "\"We live in a global village.\""],
                  "turnos": "A dice (o susurra) una causa y B responde con el efecto o muestra la tarjeta. Cambian. Si A no quiere hablar, solo muestra las dos tarjetas.",
                  "docente": "Escuche sin interrumpir. Si oye \"mi basura afecta a mi vecino\", responda \"yes, it affects your neighbor\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([WORLD, GLOBAL, COMMUNITY], 2), item([AFFECT, CONNECTION, NEIGHBOR], 3), item([GARBAGE, WORLD, AFFECT], 1),
            item([COMMUNITY, NEIGHBOR, GARBAGE], 1), item([CONNECTION, GLOBAL, AFFECT], 3, "Encierra: My garbage affects my neighbors"),
            item([NEIGHBOR, WORLD, CONNECTION], 2, "Encierra: world"),
        ], "Con dos tarjetas de causa y efecto, el niño señala qué pasó primero y qué consecuencia tuvo, y dice o muestra una frase con because.",
            ["1 · garbage", "2 · neighbor", "3 · dice o muestra causa y efecto"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra o la frase dos veces."),
        "caritas": [("¿Reconozco las palabras de la aldea global?", "iconos/1f310.svg"), ("¿Me animé a decir una causa y un efecto?", "iconos/1f4ac.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos siete palabras de la aldea global (global village, connection, affect, neighbor, community, garbage y world) y a decir cómo lo que hacemos afecta a otros con because. Dibujamos una cartelera de nuestra comunidad conectada.",
                 "palabras": [("neighbor", "iconos/1f3d8.svg", "vecino", "néibor"), ("community", "iconos/1f465.svg", "comunidad", "komiúniti"), ("garbage", "iconos/1f6ae.svg", "basura", "gárbich"), ("world", "iconos/1f30d.svg", "mundo", "uérld")],
                 "invitacion": "al sacar la basura o saludar al vecino, diga la palabra en inglés (\"garbage\", \"neighbor\") y pregunte \"¿cómo afecta lo que hacemos a los demás?\". Si responde en español, repita la palabra en inglés y siga."},
    },
]
