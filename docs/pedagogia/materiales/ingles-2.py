# Materiales del docente de Inglés · Segundo · 4 periodos (El cuaderno de Postal).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Palabra: (inglés, imagen, descripción de la imagen, en español, cómo suena para un hispanohablante).
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3], número de la respuesta).
# Canciones y juegos: solo de dominio público (tradicionales) o creados aquí. Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Postal"
IMAGEN_GUIA = "personajes/postal-saludar.webp"
TERRITORIO = "Postales, segundo"
VOZ_PALABRAS = "en-US"
HORA_TIPO = ("Clase de 45 minutos para segundo: 5 saludo en inglés y ronda · 10 con el cuerpo o con objetos (el niño hace lo que oye) · 10 láminas o juego proyectado (mirar y escuchar) · "
             "10 ficha en parejas · 5 decir, solo si el niño quiere (coro, susurro o títere) · 5 cierre con caritas. "
             "En segundo la lectura aún se está formando: toda consigna va con ícono y con la voz del docente; el texto acompaña. "
             "El niño oye y entiende antes de hablar: señalar, tocar o moverse ya es responder (Krashen). Nadie habla solo frente al grupo. "
             "Las calcomanías del docente (participar y trabajar con otros) se marcan en la lista impresa del grupo. Nunca se quitan.")

# ---------------------------------------------------------------- imágenes con nombre (imagen, nombre)
APPLE = ("iconos/1f34e.svg", "apple"); BANANA = ("iconos/1f34c.svg", "banana"); GRAPES = ("iconos/1f347.svg", "grapes"); MANGO = ("iconos/1f96d.svg", "mango")
TOMATO = ("iconos/1f345.svg", "tomato"); CARROT = ("iconos/1f955.svg", "carrot"); RICE = ("iconos/1f35a.svg", "rice"); JUICE = ("iconos/1f9c3.svg", "juice")
SOCCER = ("iconos/26bd.svg", "soccer"); SWIMMING = ("iconos/1f3ca.svg", "swimming"); BASKETBALL = ("iconos/1f3c0.svg", "basketball")
CYCLING = ("iconos/1f6b4.svg", "cycling"); WALKING = ("iconos/1f6b6.svg", "walking"); JOGGING = ("iconos/1f3c3.svg", "jogging"); WATER = ("iconos/1f4a7.svg", "water")
BREAKFAST = ("iconos/1f963.svg", "have breakfast"); TEETH = ("iconos/1faa5.svg", "brush my teeth"); HANDS = ("iconos/1f9fc.svg", "wash my hands")
CLASSMATES = ("iconos/1f46b.svg", "classmates"); TEACHER = ("iconos/1f9d1-200d-1f3eb.svg", "teacher"); PRINCIPAL = ("iconos/1f9d1-200d-1f4bc.svg", "principal")
SCHOOL = ("iconos/1f3eb.svg", "school"); STUDY = ("iconos/1f4d6.svg", "study"); HOMEWORK = ("iconos/1f4dd.svg", "homework"); NAME = ("iconos/1f4db.svg", "name")
EDUCATION = ("iconos/1f4da.svg", "education"); PROTECTION = ("iconos/1f6e1.svg", "protection"); LOVE = ("iconos/2764.svg", "love")
PLAY = ("iconos/1f9f8.svg", "play"); HEALTH = ("iconos/1fa7a.svg", "health")
DOG = ("iconos/1f415.svg", "dog"); CAT = ("iconos/1f408.svg", "cat"); BIRD = ("iconos/1f426.svg", "bird"); PARROT = ("iconos/1f99c.svg", "parrot")
COW = ("iconos/1f404.svg", "cow"); BEE = ("iconos/1f41d.svg", "bee"); IGUANA = ("iconos/1f98e.svg", "iguana"); FISH = ("iconos/1f41f.svg", "fish")
FOREST = ("iconos/1f333.svg", "forest"); SEA = ("iconos/1f30a.svg", "sea"); RIVER = ("iconos/1f3de.svg", "river"); HOUSE = ("iconos/1f3e0.svg", "house")
FLY = ("iconos/1f54a.svg", "fly"); SWIM = ("iconos/1f3ca.svg", "swim"); RUN = ("iconos/1f3c3.svg", "run"); JUMP = ("iconos/1f938.svg", "jump")
CHRISTMAS = ("iconos/1f384.svg", "Christmas"); NEWYEAR = ("iconos/1f386.svg", "New Year"); KITE = ("iconos/1fa81.svg", "kite"); CAKE = ("iconos/1f370.svg", "cake")
CANDLES = ("iconos/1f56f.svg", "candles"); MUSIC = ("iconos/1f3b6.svg", "music"); DANCE = ("iconos/1f483.svg", "dance"); COSTUME = ("iconos/1f3ad.svg", "costume")
BIRTHDAY = ("iconos/1f382.svg", "birthday"); CALENDAR = ("iconos/1f4c5.svg", "calendar"); GIFT = ("iconos/1f381.svg", "gift")
PARTY = ("iconos/1f389.svg", "party"); BALLOON = ("iconos/1f388.svg", "balloon")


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


def item(opciones, resp, frase=None):
    nombre = opciones[resp - 1][1]
    return (frase or f"Encierra: {nombre}", opciones, resp)


def prueba(items, hacer, observar, sinproyector, extra=""):
    intro = ("Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la palabra o la frase en inglés dos veces; "
             "el niño encierra el dibujo.")
    return {"intro": f"{intro} {extra}".strip(), "items": items, "hacer": hacer, "observar": observar, "sinProyector": sinproyector}


DIAG1 = ("Como es el primer periodo, el reto también sirve de diagnóstico de primero: el ítem 6 repasa una rutina de 1.° (p1, aseo y desayuno). "
         "Si varios niños no la reconocen, repase esa palabra con gestos antes de seguir; no se califica.")

TEMAS = [
    # ================================================================== Periodo 1 · La plaza de mercado
    {
        "id": "frutas", "unidad": "p1", "territorio": "Postal, periodo 1 · La plaza de mercado de Los Patios",
        "nombre": "Fruits and food", "titulo": "Apple, banana, grapes, mango, tomato, carrot, rice, juice; I like…",
        "objetivo": "que el niño reconozca de oído ocho alimentos en inglés, los señale al oírlos y diga, si quiere, qué le gusta con I like… y I don't like…, apoyado en dibujos.",
        "palabras": [
            ("apple", "iconos/1f34e.svg", "Una manzana roja", "manzana", "ápol"), ("banana", "iconos/1f34c.svg", "Un banano amarillo", "banano", "banána"),
            ("grapes", "iconos/1f347.svg", "Un racimo de uvas", "uvas", "greips"), ("mango", "iconos/1f96d.svg", "Un mango", "mango", "máng-go"),
            ("tomato", "iconos/1f345.svg", "Un tomate rojo", "tomate", "tomeito"), ("carrot", "iconos/1f955.svg", "Una zanahoria", "zanahoria", "károt"),
            ("rice", "iconos/1f35a.svg", "Un plato de arroz", "arroz", "rais"), ("juice", "iconos/1f9c3.svg", "Una caja de jugo", "jugo", "yus"),
        ],
        "frases": [
            "\"**Show me** the **apple**.\" El niño señala o levanta la tarjeta.",
            "\"**I like** mangoes.\" El docente la dice con la mano en el corazón; el niño la repite si quiere.",
            "\"**I don't like** carrots.\" Con el gesto de \"no\" y una sonrisa: gustar o no gustar es normal.",
            "\"What is your favorite food?\" El niño responde señalando la tarjeta que prefiere.",
        ],
        "errores": [
            ("Dice \"manzana\" o \"uvas\" en vez de la palabra en inglés", "Entiende pero aún usa la palabra de casa", "Acepte y complete: \"sí, manzana: **apple**\". Es comprensión, no error."),
            ("Dice \"banano\" por banana o \"mango\" con sonido de español", "Las dos palabras se parecen al español", "No corrija: repita usted la palabra con el sonido en inglés y siga."),
            ("Dice I like pero no sabe cómo negar", "I don't like es más larga y nueva", "Use el gesto de \"no\" y repita \"I don't like\" en coro, sin señalar a nadie."),
            ("Se burla del gusto de un compañero", "Cree que todos deben querer lo mismo", "Diga \"we are different\": cada uno tiene su fruta favorita y todas valen."),
            ("Confunde tomato con apple", "Ambos son rojos y redondos", "Muestre el objeto real o corte uno por la mitad y diga la palabra despacio."),
        ],
        "entorno": [
            "La plaza de mercado de Los Patios: el mango, el tomate, la zanahoria, las uvas.",
            "La casa: el arroz del almuerzo y el jugo de la tarde.",
            "La tienda del barrio: las frutas que cada familia compra.",
            "El refrigerio del colegio: lo que cada niño trae.",
        ],
        "viene": "el tema \"have breakfast\" (rutina de la mañana) y el \"I like / I don't like\" del periodo 2 de primero, además del repaso de transición con alimentos y colores.",
        "prepara": "el tema de salud del periodo 1 de tercero (\"hábitos sanos\": I have a stomachache, you should wash your hands), que parte de lo que se come y se hace por el cuerpo.",
        "misiones": {},
        "juegosAula": ["**Market game:** el docente hace de vendedor con tarjetas; el niño pide \"I want an apple\" señalando, y la lleva a su canasta.", "**Fruit salad** (creado aquí): quien oye su fruta cambia de puesto; con \"fruit salad\" todos cambian.", "**Tengo, no tengo:** el niño levanta la tarjeta cuando oye \"I like\" y la baja cuando oye \"I don't like\" de su fruta."],
        "laminas": "Una lámina por alimento. Muestre la fruta o verdura real si la hay, diga la palabra en inglés, los niños la repiten con el gesto de comer y luego miran la lámina.",
        "clases": clases(
            "Clase 1: conocer los alimentos", "\"Hello!\" y \"I like mangoes\" con la mano en el corazón; los niños imitan el gesto.",
            "**Market game.** Cada pareja recibe tarjetas de alimentos. \"Show me the apple\", \"the rice\"... señalan y luego dicen I like con su fruta favorita.", "Tarjetas de alimentos, frutas reales si hay", "Quién entiende sin mirar al vecino",
            "Muestre los ocho alimentos de a dos (apple y tomato, mango y banana...). Los niños señalan y, si quieren, repiten.",
            "Which food?", "Solo quien quiere: decir \"I like…\" con una tarjeta o mostrarla.", "Tarjetas de alimentos",
            "Clase 2: gustos, plato saludable y reto", "\"Show me the grapes\" y \"I like / I don't like\" cada vez más rápido, con gestos.",
            "\"Fruits\" o \"Catch the food\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas de alimentos en el piso: el grupo salta a la que oye",
            "My plate", "Ficha 2, crayones", "Quién completa su plato y lo cuenta a su pareja",
            "Pida a algunos niños tres alimentos con las tarjetas, y una frase I like…, y marque."),
        "fichas": [
            ficha_a("Which food?", "Escucha y señala el alimento con tu compañero", [TOMATO, APPLE, RICE, GRAPES, JUICE, MANGO, CARROT, BANANA], 4, [1, 4, 2, 7, 5, 6]),
            {"titulo": "My plate", "consigna": "Dibuja en el plato lo que te gusta", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 4, "items": [APPLE, BANANA, RICE, JUICE], "etiquetas": False}],
             "guion": "\"Miren estos alimentos. En su plato dibujen tres cosas que les gustan.\" Diga \"I like apples\" mostrando una; el niño la repite solo si quiere. Luego muestra su plato a su pareja.",
             "clave": "Vale cualquier dibujo con tres alimentos. Si el niño dice \"I like…\", marque pronunciar en la lista; si no, no pasa nada."},
        ],
        "decir": {"titulo": "I like…", "consigna": "Muestra una tarjeta y dile a tu compañero si te gusta, o señálala.", "iconos": ["iconos/1f34e.svg", "iconos/1f91d.svg"],
                  "frases": ["\"I like apples.\"", "\"I don't like carrots.\"", "\"Juice, please.\""],
                  "turnos": "A saca una tarjeta y dice (o susurra) \"I like…\" o \"I don't like…\". B la señala o repite la palabra. Cambian. Si A no quiere hablar, solo muestra la tarjeta.",
                  "docente": "Escuche sin interrumpir. Si oye \"me gusta la manzana\", responda \"yes, I like apples\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([RICE, TOMATO, APPLE], 3), item([BANANA, GRAPES, CARROT], 1), item([MANGO, JUICE, TOMATO], 2),
            item([CARROT, RICE, GRAPES], 1), item([TOMATO, JUICE, BANANA], 1, "Encierra: I like tomato"),
            item([HANDS, BREAKFAST, TEETH], 2),
        ], "Con tarjetas, el niño señala tres alimentos que usted dice y muestra la que le gusta cuando oye \"I like…\".",
            ["1 · apple", "2 · mango", "3 · muestra su alimento favorito"],
            "dibuje las tres opciones de cada fila en el tablero o use las tarjetas; diga la palabra dos veces.", DIAG1),
        "caritas": [("¿Reconozco los alimentos en inglés?", "iconos/1f34e.svg"), ("¿Me animé a decir I like…?", "iconos/1f34c.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos ocho alimentos en inglés (apple, banana, grapes, mango, tomato, carrot, rice y juice) y a decir lo que nos gusta con I like… No necesitan hablar inglés: basta mostrar el alimento y decir la palabra.",
                 "palabras": [("apple", "iconos/1f34e.svg", "manzana", "ápol"), ("mango", "iconos/1f96d.svg", "mango", "máng-go"), ("rice", "iconos/1f35a.svg", "arroz", "rais"), ("juice", "iconos/1f9c3.svg", "jugo", "yus")],
                 "invitacion": "al servir la comida o ir a la tienda, diga la palabra en inglés del alimento y pregunte \"¿te gusta?\". Si el niño dice \"I like…\", celébrelo; si responde en español, repita la palabra en inglés y siga."},
    },
    {
        "id": "deportes", "unidad": "p1", "territorio": "Postal, periodo 1 · La plaza de mercado de Los Patios",
        "nombre": "Sports and healthy habits", "titulo": "Soccer, swimming, basketball, cycling, walking, jogging, water",
        "objetivo": "que el niño reconozca de oído seis deportes y actividades, los mime con el cuerpo y diga, si quiere, cuál le gusta con I like… y por qué es sano moverse y tomar water.",
        "palabras": [
            ("soccer", "iconos/26bd.svg", "Un balón de fútbol", "fútbol", "sóker"), ("swimming", "iconos/1f3ca.svg", "Una persona nadando", "natación", "suímin"),
            ("basketball", "iconos/1f3c0.svg", "Un balón de baloncesto", "baloncesto", "básket-bol"), ("cycling", "iconos/1f6b4.svg", "Una persona en bicicleta", "ciclismo", "sáiklin"),
            ("walking", "iconos/1f6b6.svg", "Una persona que camina", "caminar", "uókin"), ("jogging", "iconos/1f3c3.svg", "Una persona que trota", "trotar", "yógin"),
            ("water", "iconos/1f4a7.svg", "Una gota de agua", "agua", "uóter"),
        ],
        "frases": [
            "\"Do you like **soccer**?\" El niño responde con el pulgar arriba o abajo.",
            "\"**I like** swimming.\" El docente la dice mimando; el niño imita y repite si quiere.",
            "\"We need to **drink water**.\" Con el gesto de beber, todos beben.",
            "\"Let's play **soccer**!\" Con el gesto de patear, en parejas.",
        ],
        "errores": [
            ("Dice \"fútbol\" y no soccer", "Entiende pero usa la palabra de casa", "Acepte y complete: \"sí, fútbol: **soccer**\"."),
            ("Confunde walking y jogging", "Ambos son moverse a pie", "Haga las dos con el cuerpo: lento es walking, más rápido es jogging."),
            ("Dice \"suimin\" o \"sóquer\"", "Sonidos del español", "No corrija: repita usted la palabra bien y siga."),
            ("Responde \"sí\" a todo en do you like", "Entiende solo el verbo", "Dé la opción: pulgar arriba o abajo, y modele con un deporte que a usted no le gusta."),
            ("No quiere moverse", "Le da pena o no le gusta ese deporte", "Ofrezca otra forma: mimar sentado o dibujar su deporte favorito."),
        ],
        "entorno": [
            "La cancha del colegio y los parques de Los Patios: fútbol y baloncesto.",
            "El río y la piscina de fin de semana: swimming.",
            "La bicicleta del barrio y las caminatas con la familia.",
            "El agua que se lleva al colegio en la botella.",
        ],
        "viene": "los verbos \"run\" y \"jump\" de las órdenes de transición y la rutina de aseo y movimiento del periodo 1 de primero (\"wash my hands\", \"brush my teeth\": cuidar el cuerpo).",
        "prepara": "el periodo 1 de tercero (\"cuido mi salud\": I'm tired, you should drink water), que usa este vocabulario de hábitos sanos para dar consejos.",
        "misiones": {},
        "juegosAula": ["**Simon says de deportes:** \"Simon says: play soccer\", \"swim\", \"cycle\"; quien se equivoca da una vuelta y sigue (nadie sale).", "**Encuesta de gustos:** cada niño pone un punto en el deporte que le gusta y se cuenta con el grupo (enlace con matemáticas).", "**Water break** (creado aquí): una pausa de movimiento y de beber agua usando \"water\" y \"jogging\"."],
        "laminas": "Una lámina por deporte. Antes de mostrarla, mime el deporte; los niños lo imitan, dicen la palabra en inglés si quieren y luego miran la lámina.",
        "clases": clases(
            "Clase 1: mover el cuerpo", "\"Hello!\" y un calentamiento: \"jogging, walking, jogging\" en su lugar.",
            "**Simon says de deportes.** \"Simon says: play soccer / swim / cycle\"; luego \"do you like soccer?\" con el pulgar arriba o abajo.", "Su cuerpo; un balón", "Quién entiende sin mirar al vecino",
            "Muestre soccer, swimming y basketball primero; luego cycling, walking, jogging y water. Los niños imitan; no se pide hablar.",
            "Sports pairs", "Solo quien quiere: mimar un deporte y decir su nombre.", "Su cuerpo",
            "Clase 2: mi deporte favorito y reto", "\"Soccer, swimming, jogging\" cada vez más rápido con el cuerpo, y \"freeze\".",
            "\"Sports\" o \"Catch the sport\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas de deportes en el piso: el grupo salta a la que oye",
            "My favorite sport", "Ficha 2, crayones", "Quién cuenta su deporte a su pareja",
            "Pida a algunos niños tres deportes con el cuerpo y una frase I like…, y marque."),
        "fichas": [
            ficha_a("Sports pairs", "Escucha y señala el deporte con tu compañero", [SWIMMING, SOCCER, JOGGING, BASKETBALL, WALKING, CYCLING], 3, [1, 3, 5, 0, 4, 2]),
            {"titulo": "My favorite sport", "consigna": "Dibuja tu deporte favorito y muéstraselo a tu compañero", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 4, "items": [SOCCER, SWIMMING, CYCLING, WATER], "etiquetas": False}],
             "guion": "\"Miren los deportes y dibujen el suyo en la hoja. Luego se lo muestran a su pareja.\" Diga \"I like soccer\" con uno de ellos; el niño la repite solo si quiere.",
             "clave": "Vale cualquier dibujo. Si el niño dice el nombre en inglés, marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "Do you like…?", "consigna": "Pregúntale a tu compañero si le gusta un deporte, o muéstrale la tarjeta.", "iconos": ["iconos/26bd.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Do you like soccer?\"", "\"Yes, I do.\"", "\"I like swimming.\""],
                  "turnos": "A muestra una tarjeta y pregunta (o susurra) \"Do you like…?\". B responde con el pulgar o con \"yes\" o \"no\". Cambian. Si A no quiere hablar, solo muestra la tarjeta.",
                  "docente": "Escuche sin interrumpir. Si oye \"sí me gusta\", responda \"yes, I like soccer\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([SOCCER, SWIMMING, WATER], 2), item([BASKETBALL, CYCLING, WALKING], 3), item([JOGGING, SOCCER, SWIMMING], 1),
            item([WATER, CYCLING, BASKETBALL], 1), item([WALKING, JOGGING, SOCCER], 3, "Encierra: I like soccer"),
            item([TEETH, HANDS, BREAKFAST], 2),
        ], "Con el cuerpo, el niño mima tres deportes que usted dice en inglés y muestra con el pulgar si le gusta.",
            ["1 · soccer", "2 · swimming", "3 · cycling"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra dos veces.", DIAG1),
        "caritas": [("¿Mimé el deporte que oí?", "iconos/26bd.svg"), ("¿Dije cuál deporte me gusta?", "iconos/1f3ca.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos seis deportes y actividades en inglés (soccer, swimming, basketball, cycling, walking y jogging) y la palabra water. Dijimos cuál nos gusta y por qué moverse es sano.",
                 "palabras": [("soccer", "iconos/26bd.svg", "fútbol", "sóker"), ("swimming", "iconos/1f3ca.svg", "natación", "suímin"), ("water", "iconos/1f4a7.svg", "agua", "uóter")],
                 "invitacion": "al salir a caminar o a jugar, diga el deporte en inglés y haga el gesto con el niño. Pregunte \"do you like soccer?\"; si responde en español, repita la palabra en inglés y siga."},
    },
    # ================================================================== Periodo 2 · El colegio
    {
        "id": "presento", "unidad": "p2", "territorio": "Postal, periodo 2 · El colegio Jorge Barco Mora",
        "nombre": "This is me", "titulo": "Classmates, teacher, principal, school, study, homework; I am from Los Patios",
        "objetivo": "que el niño reconozca de oído las personas y actividades de su colegio, y se presente con su nombre y de dónde es (My name is… I am from Los Patios) siguiendo un modelo y con apoyo del docente.",
        "palabras": [
            ("name", "iconos/1f4db.svg", "Una escarapela con el nombre", "nombre", "néim"), ("classmates", "iconos/1f46b.svg", "Dos compañeros juntos", "compañeros", "clás-meits"),
            ("teacher", "iconos/1f9d1-200d-1f3eb.svg", "Un profesor frente al tablero", "profesor", "tícher"), ("principal", "iconos/1f9d1-200d-1f4bc.svg", "Una persona con maletín", "rector", "prínsipol"),
            ("school", "iconos/1f3eb.svg", "El edificio de una escuela", "colegio", "scul"), ("study", "iconos/1f4d6.svg", "Un libro abierto", "estudiar", "stádi"),
            ("homework", "iconos/1f4dd.svg", "Una hoja con tarea", "tarea", "jóum-uerk"),
        ],
        "frases": [
            "\"**My name is** Ana.\" El docente la dice primero; el niño la completa con su nombre.",
            "\"**Where are you from?** I am **from** Los Patios.\" Con un mapa o con el dedo hacia el barrio.",
            "\"I **study** at school.\" Con el gesto de abrir un libro.",
            "\"This is my **teacher**.\" Señalando a alguien; el niño señala a su profesor.",
        ],
        "errores": [
            ("Dice \"my name es\" o \"mi name is\"", "Mezcla los idiomas, normal en esta etapa", "Acepte y repita la frase completa bien, despacio, sin señalar el error."),
            ("Dice \"I am from Cúcuta\" por Los Patios", "No distingue su municipio del área vecina", "Muestre el mapa del área metropolitana y deje que ubique su barrio."),
            ("Se queda callado al presentarse", "Le da pena frente al grupo", "Use el títere: el títere pregunta y el niño responde bajito, o solo señala."),
            ("Confunde teacher y principal", "Ambos son adultos del colegio", "Use fotos o dibujos de las personas reales del colegio con la palabra."),
            ("Dice \"home work\" en dos palabras o \"tarea\"", "Palabra compuesta nueva", "Acepte, y repita \"**homework**\" tocando el cuaderno."),
        ],
        "entorno": [
            "El colegio Jorge Barco Mora: el aula, el patio, la dirección y la biblioteca.",
            "Los compañeros de curso y el profesor que ven todos los días.",
            "El barrio de cada niño en Los Patios y cómo llegan al colegio.",
            "La tarea que se hace en casa con la familia.",
        ],
        "viene": "\"This is my father\" y las preguntas sobre información personal del periodo 1 de primero (What, who, how old), y la presentación de un compañero (\"This is my friend\") del periodo 2 de primero.",
        "prepara": "el periodo 2 de tercero (\"cumplo mis deberes\": do your homework, what do you do at seven o'clock?), que retoma el colegio para hablar de deberes y horas.",
        "misiones": {},
        "juegosAula": ["**Mi tarjeta:** cada niño completa una tarjeta con su nombre y su barrio, y se presenta a su pareja con el modelo.", "**Who is it?** (creado aquí): el docente dice una pista (\"he is in the school\") y el grupo señala a la persona.", "**Pasa el balón:** quien lo recibe dice \"My name is…\" o muestra su tarjeta; nadie queda sin turno."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, señale a la persona o el lugar real del colegio; los niños lo señalan y luego miran la lámina.",
        "clases": clases(
            "Clase 1: personas y lugares del colegio", "\"Hello! My name is…\" y cada niño muestra su escarapela.",
            "**Recorrido del colegio.** En el salón: \"show me the teacher / the school\" y señalan; luego \"my name is…\" con la escarapela.", "Escarapelas; fotos del colegio", "Quién señala sin mirar al vecino",
            "Muestre name, classmates, teacher y principal; luego school, study y homework. Los niños imitan el gesto.",
            "Who is it?", "Solo quien quiere: decir \"My name is…\" y \"I am from Los Patios\".", "Escarapelas",
            "Clase 2: Where are you from? y reto", "\"My name is…\" pasando una pelota y \"I am from Los Patios\" en coro.",
            "\"School\" o \"Who is it?\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas de personas y lugares en el piso: el grupo salta a la que oye",
            "My card", "Ficha 2, lápiz", "Quién completa su tarjeta y se la muestra a su pareja",
            "Pida a algunos niños tres palabras del colegio y que digan o señalen \"My name is…\", y marque."),
        "fichas": [
            ficha_a("Who is it?", "Escucha y señala con tu compañero", [TEACHER, SCHOOL, HOMEWORK, CLASSMATES, STUDY, PRINCIPAL], 3, [1, 3, 0, 5, 4, 2]),
            {"titulo": "My card", "consigna": "Completa tu tarjeta: dibuja tu cara y escribe tu nombre y tu barrio", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 2, "items": [NAME, SCHOOL], "etiquetas": False}],
             "guion": "\"Aquí hay una tarjeta. Dibujen su cara y pongan su nombre y el nombre de su barrio; si no escriben, dibujen su casa.\" Modele: \"My name is Ana. I am from Los Patios.\" El niño repite solo si quiere. Luego se la muestra a su pareja.",
             "clave": "Vale cualquier dibujo con el nombre y el barrio, en letras, copia o dibujo. Si el niño dice \"I am from…\", marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "Where are you from?", "consigna": "Preséntate a tu compañero: tu nombre y de dónde eres, o muestra tu tarjeta.", "iconos": ["iconos/1f4db.svg", "iconos/1f91d.svg"],
                  "frases": ["\"My name is Ana.\"", "\"I am from Los Patios.\"", "\"This is my teacher.\""],
                  "turnos": "A pregunta (o susurra) \"Where are you from?\" y B responde \"I am from…\" con su barrio o muestra su tarjeta. Cambian. Con el títere se puede hacer en voz baja.",
                  "docente": "Escuche sin interrumpir. Si el niño dice \"de Los Patios\", responda \"yes, I am from Los Patios\" y siga. Marca participar, pronunciar y colaborar. Nadie se presenta solo frente al grupo."},
        "prueba": prueba([
            item([TEACHER, CLASSMATES, PRINCIPAL], 1), item([SCHOOL, HOMEWORK, STUDY], 3), item([NAME, SCHOOL, TEACHER], 2),
            item([HOMEWORK, PRINCIPAL, CLASSMATES], 1), item([STUDY, TEACHER, NAME], 3, "Encierra: My name is…"),
            item([CLASSMATES, SCHOOL, PRINCIPAL], 3),
        ], "Con su cuerpo, el niño señala tres personas o lugares del colegio y dice o muestra su nombre cuando usted pregunta \"What's your name?\".",
            ["1 · teacher", "2 · school", "3 · dice o muestra su nombre"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra dos veces."),
        "caritas": [("¿Conozco las palabras de mi colegio?", "iconos/1f3eb.svg"), ("¿Me presenté con mi nombre?", "iconos/1f4db.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos las palabras del colegio en inglés (teacher, school, classmates, study, homework) y a presentarnos con My name is… y I am from Los Patios. Usamos tarjetas y un títere.",
                 "palabras": [("teacher", "iconos/1f9d1-200d-1f3eb.svg", "profesor", "tícher"), ("school", "iconos/1f3eb.svg", "colegio", "scul"), ("homework", "iconos/1f4dd.svg", "tarea", "jóum-uerk")],
                 "invitacion": "al hacer la tarea, diga \"homework\" y al salir al colegio \"school\". Pregúntele \"where are you from?\"; si responde en español, repita \"I am from Los Patios\" y siga."},
    },
    {
        "id": "derechos", "unidad": "p2", "territorio": "Postal, periodo 2 · El colegio Jorge Barco Mora",
        "nombre": "My rights", "titulo": "Education, protection, love, play, health; I can… I can't…",
        "objetivo": "que el niño reconozca de oído cinco derechos de los niños, diga con ayuda I have the right to… y distinga lo que puede y no puede hacer con I can… y I can't…",
        "palabras": [
            ("education", "iconos/1f4da.svg", "Unos libros apilados", "educación", "edyukéishon"), ("protection", "iconos/1f6e1.svg", "Un escudo que protege", "protección", "protékshon"),
            ("love", "iconos/2764.svg", "Un corazón rojo", "amor", "lav"), ("play", "iconos/1f9f8.svg", "Un osito de juguete", "jugar", "plei"),
            ("health", "iconos/1fa7a.svg", "Un estetoscopio", "salud", "jelz"),
        ],
        "frases": [
            "\"I have the **right** to **education**.\" Con la mano en el pecho; el niño la imita.",
            "\"I **can** play.\" Con el gesto de jugar; \"I **can't** hurt others.\" con el gesto de \"no\".",
            "\"Everyone has the right to **love**.\" Los niños se abrazan a sí mismos con los brazos.",
            "\"Can you **play**?\" El niño responde \"yes, I can\" o con el pulgar.",
        ],
        "errores": [
            ("Dice \"derecho\" en vez de right o confunde right con \"derecha\"", "Es una palabra con dos sentidos", "Muestre el dibujo del escudo o libro y diga \"right: lo que tengo derecho a tener\"."),
            ("Dice \"I can to play\" o \"I no can\"", "Aplica la gramática del español", "Repita bien: \"I can play\", \"I can't play\", sin señalar el error."),
            ("Dice que no puede jugar porque \"se porta mal\"", "Confunde derecho con premio", "Aclare: jugar es un derecho de todos; no se quita por portarse mal."),
            ("Dice protection como \"proteccion\"", "Suena casi igual al español", "No corrija: es una palabra amiga, repita con el acento en inglés."),
            ("No sabe cuál derecho nombrar", "Hay muchos y se mezclan", "Use una lámina por derecho y pida solo uno de los cinco."),
        ],
        "entorno": [
            "El colegio: el derecho a estudiar y a la educación.",
            "La casa: quien nos cuida y nos quiere (protection, love).",
            "El patio y el parque de Los Patios: jugar con los amigos.",
            "El centro de salud o la visita al médico: health.",
        ],
        "viene": "las palabras de convivencia del periodo 2 de primero (\"be kind\", \"respect\", \"help\", \"share\"), que preparan hablar de lo que cada niño merece y debe respetar.",
        "prepara": "el periodo 2 de tercero (\"cumplo mis deberes\": I have the right to education, but I have the responsibility to do my homework), que une derechos con deberes.",
        "misiones": {},
        "juegosAula": ["**Mural Our rights:** cada niño dibuja un derecho en su cuadro y entre todos arman el mural del salón (imprimible).", "**Can or can't?** el docente dice una acción (\"play\", \"hurt\") y el grupo levanta pulgar arriba (can) o abajo (can't).", "**Escudo de derechos** (creado aquí): cada niño colorea un escudo y dice un derecho en voz baja."],
        "laminas": "Una lámina por derecho. Antes de mostrarla, cuente una situación corta y cercana (un niño que va al colegio, un niño que juega); luego muestre la lámina con la palabra.",
        "clases": clases(
            "Clase 1: cinco derechos", "\"Hello!\" y \"I have the right to play\" con el gesto de jugar.",
            "**Historias cortas.** El docente cuenta cinco situaciones; el grupo señala la lámina de education, protection, love, play o health.", "Láminas de derechos", "Quién enlaza la situación con el derecho",
            "Muestre education, protection, love, play y health con una situación cercana. Los niños dicen \"I have the right to…\" en coro si quieren.",
            "Our rights", "Solo quien quiere: decir su derecho favorito con \"I have the right to…\".", "Láminas de derechos",
            "Clase 2: puedo y no puedo, y reto", "\"I can play\" y \"I can't hurt\" con gestos y el pulgar.",
            "\"Rights\" o \"Catch the right\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas de derechos en el piso: el grupo salta a la que oye",
            "My shield", "Ficha 2, crayones", "Quién dibuja su derecho y lo cuenta a su pareja",
            "Pida a algunos niños tres derechos con las láminas y una frase I can…, y marque."),
        "fichas": [
            ficha_a("Our rights", "Escucha y señala el derecho con tu compañero", [LOVE, EDUCATION, HEALTH, PLAY, PROTECTION, LOVE], 3, [1, 4, 3, 2, 0]),
            {"titulo": "My shield", "consigna": "Dibuja en el escudo el derecho que más te gusta", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 4, "items": [EDUCATION, PROTECTION, LOVE, PLAY], "etiquetas": False}],
             "guion": "\"Miren los derechos. En su escudo dibujen el que más les gusta.\" Diga \"I have the right to play\"; el niño la repite solo si quiere. Luego lo muestra a su pareja.",
             "clave": "Vale cualquier dibujo. Si el niño dice \"I have the right to…\", marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "I have the right to…", "consigna": "Muestra tu escudo y di un derecho, o señálalo en la lámina.", "iconos": ["iconos/1f6e1.svg", "iconos/1f91d.svg"],
                  "frases": ["\"I have the right to play.\"", "\"I can play.\"", "\"I love my family.\""],
                  "turnos": "A muestra su escudo y dice (o susurra) \"I have the right to…\". B señala la lámina que corresponde. Cambian. Si A no quiere hablar, solo muestra el escudo.",
                  "docente": "Escuche sin interrumpir. Si oye \"tengo derecho a jugar\", responda \"yes, play\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([HEALTH, EDUCATION, LOVE], 2), item([PROTECTION, PLAY, HEALTH], 3), item([LOVE, PROTECTION, EDUCATION], 1),
            item([PLAY, HEALTH, PROTECTION], 1), item([EDUCATION, LOVE, PLAY], 3, "Encierra: I can play"),
            item([PROTECTION, EDUCATION, LOVE], 1, "Encierra: protection"),
        ], "Con las láminas, el niño muestra tres derechos que usted dice y hace el pulgar arriba si \"I can\" y abajo si \"I can't\".",
            ["1 · education", "2 · play", "3 · can o can't con el pulgar"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra dos veces."),
        "caritas": [("¿Reconozco mis derechos en inglés?", "iconos/1f6e1.svg"), ("¿Dije un derecho?", "iconos/2764.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos cinco derechos en inglés (education, protection, love, play y health) y a decir lo que puedo y no puedo hacer con I can… y I can't… Hicimos un mural y un escudo.",
                 "palabras": [("education", "iconos/1f4da.svg", "educación", "edyukéishon"), ("love", "iconos/2764.svg", "amor", "lav"), ("play", "iconos/1f9f8.svg", "jugar", "plei"), ("health", "iconos/1fa7a.svg", "salud", "jelz")],
                 "invitacion": "al jugar o abrazar al niño, diga la palabra en inglés (\"play\", \"love\"). Pregúntele qué derecho le gusta más; si responde en español, repita la palabra en inglés y siga."},
    },
    # ================================================================== Periodo 3 · El bosque
    {
        "id": "animales", "unidad": "p3", "territorio": "Postal, periodo 3 · El bosque y el río",
        "nombre": "Animals", "titulo": "Dog, cat, bird, parrot, cow, bee, iguana, fish",
        "objetivo": "que el niño reconozca de oído ocho animales y diga, si quiere, qué animal es con It's a… y qué sonido o característica tiene, con apoyo en dibujos.",
        "palabras": [
            ("dog", "iconos/1f415.svg", "Un perro", "perro", "dog"), ("cat", "iconos/1f408.svg", "Un gato", "gato", "cat"),
            ("bird", "iconos/1f426.svg", "Un pájaro", "pájaro", "berd"), ("parrot", "iconos/1f99c.svg", "Un loro", "loro", "párot"),
            ("cow", "iconos/1f404.svg", "Una vaca", "vaca", "cau"), ("bee", "iconos/1f41d.svg", "Una abeja", "abeja", "bi"),
            ("iguana", "iconos/1f98e.svg", "Una iguana", "iguana", "iguána"), ("fish", "iconos/1f41f.svg", "Un pez", "pez", "fish"),
        ],
        "frases": [
            "\"**Show me** the **parrot**.\" El niño señala o imita al animal.",
            "\"It's a **dog**.\" Con la tarjeta; el niño repite si quiere.",
            "\"A **cow** is big. A **bee** is small.\" Con los brazos abiertos y juntos.",
            "\"Where is the **fish**?\" El niño señala el agua en el dibujo.",
        ],
        "errores": [
            ("Dice \"perro\" o \"gato\" en vez de dog o cat", "Entiende pero usa la palabra de casa", "Acepte y complete: \"sí, perro: **dog**\"."),
            ("Dice \"gat\" o \"cau\" mal", "Sonidos del español", "No corrija: repita usted la palabra bien y siga."),
            ("Confunde bird y parrot", "El loro es un pájaro", "Diga \"a parrot is a bird\": son grupos distintos y ambos valen."),
            ("Hace el sonido en español (guau)", "Imita el sonido como en casa", "Acepte y muestre el sonido en inglés (woof) como una curiosidad, sin corregir."),
            ("Confunde iguana con lizard o lagartija", "Hay dos palabras para algo parecido", "Use la lámina y diga \"iguana\"; no pida más."),
        ],
        "entorno": [
            "Las mascotas de las casas de Los Patios: el perro y el gato.",
            "El campo cercano: las vacas, las abejas y los loros.",
            "El río y la quebrada: los peces.",
            "Las iguanas que se ven en los árboles de la región.",
        ],
        "viene": "los animales de la finca y la casa de transición y el tema \"My toys\" con animales de juguete, además de \"small / big\" y los adjetivos de apariencia del periodo 2 de primero.",
        "prepara": "el periodo 3 de tercero (\"cuido mi ciudad\": repaso de animales y hábitats, animals die because they eat plastic), que parte de reconocer estos animales.",
        "misiones": {},
        "juegosAula": ["**Animal sounds** (creado aquí): el docente muestra una tarjeta y el grupo hace el sonido y el gesto del animal.", "**Veo, veo en inglés:** \"I see a parrot\"; el niño busca la tarjeta en el salón.", "**Mi animal de la región:** cada niño dibuja un animal que conoce y lo muestra a su pareja."],
        "laminas": "Una lámina por animal. Antes de mostrarla, haga el sonido o el gesto del animal; los niños lo imitan y luego miran la lámina.",
        "clases": clases(
            "Clase 1: conocer los animales", "\"Hello!\" y un sonido de animal: los niños adivinan cuál es.",
            "**Animal sounds.** El docente muestra una tarjeta; el grupo hace el sonido y el gesto, y luego señala la que oye (\"show me the dog\").", "Tarjetas de animales", "Quién entiende sin mirar al vecino",
            "Muestre los ocho animales de a dos (dog y cat, bird y parrot...). Los niños imitan; si quieren, dicen la palabra.",
            "Which animal?", "Solo quien quiere: mostrar una tarjeta y decir \"It's a dog\".", "Tarjetas de animales",
            "Clase 2: mi animal y reto", "Sonidos y gestos de animales cada vez más rápido y \"freeze\".",
            "\"Animals\" o \"Catch the animal\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas de animales en el piso: el grupo salta al que oye",
            "My animal", "Ficha 2, crayones", "Quién dibuja su animal y lo cuenta a su pareja",
            "Pida a algunos niños tres animales con las tarjetas y una frase It's a…, y marque."),
        "fichas": [
            ficha_a("Which animal?", "Escucha y señala el animal con tu compañero", [PARROT, FISH, DOG, COW, BEE, CAT, IGUANA, BIRD], 4, [2, 0, 3, 5, 7, 4]),
            {"titulo": "My animal", "consigna": "Dibuja un animal de tu región y muéstraselo a tu compañero", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 4, "items": [DOG, PARROT, FISH, IGUANA], "etiquetas": False}],
             "guion": "\"Miren los animales y dibujen uno que ven cerca de su casa. Luego se lo muestran a su pareja.\" Diga \"It's a parrot\" con uno; el niño la repite solo si quiere.",
             "clave": "Vale cualquier dibujo. Si el niño dice \"It's a…\", marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "It's a…", "consigna": "Muestra un animal y di cómo se llama, o señálalo.", "iconos": ["iconos/1f415.svg", "iconos/1f91d.svg"],
                  "frases": ["\"It's a dog.\"", "\"A parrot.\"", "\"I like cats.\""],
                  "turnos": "A saca una tarjeta y dice (o susurra) \"It's a…\". B repite la palabra o la señala. Cambian. Si A no quiere hablar, solo muestra la tarjeta.",
                  "docente": "Escuche sin interrumpir. Si oye \"es un perro\", responda \"yes, a dog\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([DOG, CAT, COW], 1), item([BIRD, PARROT, BEE], 2), item([FISH, IGUANA, DOG], 2),
            item([BEE, CAT, COW], 3), item([PARROT, FISH, BIRD], 3, "Encierra: It's a bird"),
            item([IGUANA, BEE, FISH], 1),
        ], "Con las tarjetas, el niño muestra tres animales que usted dice y hace el sonido de uno que le gusta.",
            ["1 · dog", "2 · fish", "3 · bee"],
            "dibuje las tres opciones de cada fila en el tablero o use las tarjetas; diga la palabra dos veces."),
        "caritas": [("¿Reconozco los animales en inglés?", "iconos/1f415.svg"), ("¿Dije el nombre de un animal?", "iconos/1f99c.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos ocho animales en inglés (dog, cat, bird, parrot, cow, bee, iguana y fish). Hicimos sus sonidos y dibujamos un animal de nuestra región.",
                 "palabras": [("dog", "iconos/1f415.svg", "perro", "dog"), ("cat", "iconos/1f408.svg", "gato", "cat"), ("parrot", "iconos/1f99c.svg", "loro", "párot"), ("fish", "iconos/1f41f.svg", "pez", "fish")],
                 "invitacion": "al ver una mascota o un animal en la calle, diga su nombre en inglés y pregunte \"¿qué animal es?\". Si responde en español, repita la palabra en inglés y siga."},
    },
    {
        "id": "habitats", "unidad": "p3", "territorio": "Postal, periodo 3 · El bosque y el río",
        "nombre": "Where animals live", "titulo": "Forest, sea, river, house; fly, swim, run, jump; A fish can swim",
        "objetivo": "que el niño reconozca de oído cuatro hábitats y cuatro acciones, y diga con ayuda dónde vive un animal y qué puede hacer (A fish can swim), y por qué hay que cuidarlos.",
        "palabras": [
            ("forest", "iconos/1f333.svg", "Un bosque con árboles", "bosque", "fórest"), ("sea", "iconos/1f30a.svg", "Una ola de mar", "mar", "si"),
            ("river", "iconos/1f3de.svg", "Un río entre montañas", "río", "ríver"), ("house", "iconos/1f3e0.svg", "Una casa", "casa", "jáus"),
            ("fly", "iconos/1f54a.svg", "Un ave que vuela", "volar", "flai"), ("swim", "iconos/1f3ca.svg", "Una persona nadando", "nadar", "suím"),
            ("run", "iconos/1f3c3.svg", "Una persona que corre", "correr", "ran"), ("jump", "iconos/1f938.svg", "Una persona que salta", "saltar", "yamp"),
        ],
        "frases": [
            "\"A **fish** can **swim**.\" Con el gesto de nadar; el niño la imita.",
            "\"A bird **can fly**. A dog **can't fly**.\" Con los brazos como alas y luego el gesto de \"no\".",
            "\"Parrots live in the **forest**.\" Señalando la lámina del bosque.",
            "\"**Take care** of animals.\" Con las manos como si cuidaran algo frágil.",
        ],
        "errores": [
            ("Dice \"vive en el mar\" en español", "Entiende y responde, aún sin la frase en inglés", "Acepte y complete: \"yes, a fish lives in the **sea**\"."),
            ("Dice \"a fish can nadar\" o \"fish can to swim\"", "Mezcla o aplica la gramática del español", "Repita bien: \"a fish can swim\", sin señalar el error."),
            ("Dice que el loro vive en la casa", "Los loros se ven como mascotas", "Muestre que el loro silvestre vive en el bosque y que cuidarlo es no encerrarlo."),
            ("Confunde sea y river", "Ambos son agua", "Use los dibujos: el mar es muy grande y salado; el río corre por el campo."),
            ("Confunde can y can't", "Suenan casi iguales", "Use el pulgar arriba (can) y abajo (can't) con cada ejemplo."),
        ],
        "entorno": [
            "El río y la quebrada de la región: peces y aves.",
            "El bosque y los árboles de Norte de Santander: loros, abejas e iguanas.",
            "La casa y el patio: perros, gatos y aves de la familia.",
            "El mar que algunos niños conocen por viajes o televisión.",
        ],
        "viene": "el tema \"Animals\" de este mismo periodo y los verbos \"jump\" y \"run\" de las órdenes de transición, además del cuidado de la escuela del periodo 3 de primero (\"don't throw garbage\").",
        "prepara": "el periodo 3 de tercero (\"cuido mi ciudad\": there is a park and a river, animals die because they eat plastic), que usa river, park y animales para hablar del daño y del cuidado.",
        "misiones": {},
        "juegosAula": ["**Habitats:** cuatro rincones del salón (forest, sea, river, house); el docente dice un animal y el grupo va al rincón donde vive.", "**Can it?** el docente dice \"can a fish fly?\" y el grupo responde con el pulgar arriba o abajo.", "**Mapa de hábitats:** cada niño pega su animal en el hábitat que le corresponde (imprimible)."],
        "laminas": "Una lámina por hábitat y por acción. Antes de mostrarla, haga el gesto (nadar, volar) o muestre el lugar; los niños lo imitan y luego miran la lámina.",
        "clases": clases(
            "Clase 1: dónde vive y qué hace", "\"Hello!\" y \"fly, swim, run, jump\" con el cuerpo, uno por uno.",
            "**Habitats.** Cuatro rincones: forest, sea, river, house. El docente dice \"a fish...\" y el grupo va al rincón donde vive; luego mima la acción que puede hacer.", "Cuatro carteles de hábitats; tarjetas de animales", "Quién va al rincón sin seguir al vecino",
            "Muestre forest, sea, river y house; luego fly, swim, run y jump. Los niños imitan; no se pide hablar.",
            "Where does it live?", "Solo quien quiere: decir \"A fish can swim\" o mostrarlo con el cuerpo.", "Tarjetas de animales",
            "Clase 2: cuidar a los animales y reto", "\"Can a bird fly?\" con el pulgar arriba o abajo y las acciones con el cuerpo.",
            "\"Habitats\" o \"Where does it live?\" para todo el grupo: los niños señalan lo que oyen.", "Los cuatro rincones del salón: el grupo va al que oye",
            "Habitat map", "Ficha 2, crayones, pegante", "Quién ubica a cada animal y lo cuenta a su pareja",
            "Pida a algunos niños tres acciones o hábitats con el cuerpo y una frase A fish can…, y marque."),
        "fichas": [
            ficha_a("Where does it live?", "Escucha y señala el lugar con tu compañero", [SEA, FOREST, HOUSE, RIVER, FOREST, SEA], 3, [1, 3, 0, 2, 4, 5]),
            {"titulo": "Habitat map", "consigna": "Pega cada animal en el lugar donde vive", "iconos": ["iconos/2702.svg", "iconos/1f91d.svg"],
             "imagenes": [{"titulo": "Recorta", "columnas": 4, "items": [PARROT, FISH, DOG, COW], "recortable": True}, {"titulo": "Pega en su lugar", "columnas": 4, "items": [FOREST, RIVER, HOUSE, SEA], "etiquetas": False}],
             "guion": "\"Recorten los animales y péguenlos donde viven.\" Mientras pegan, diga: \"parrot, forest\", \"fish, river\". Uno recorta y el otro pega; luego cambian. Acepte otras respuestas posibles (el pez en el mar o en el río).",
             "clave": "Loro en el bosque, pez en el río o el mar, perro en la casa, vaca en el campo (use house o forest). Vale cualquier ubicación que el niño pueda explicar."},
        ],
        "decir": {"titulo": "A fish can swim", "consigna": "Dile a tu compañero qué puede hacer un animal, o mímalo.", "iconos": ["iconos/1f41f.svg", "iconos/1f91d.svg"],
                  "frases": ["\"A fish can swim.\"", "\"A bird can fly.\"", "\"It lives in the forest.\""],
                  "turnos": "A mima o dice (o susurra) una acción de un animal. B responde \"yes, it can\" o muestra el pulgar. Cambian. Si A no quiere hablar, solo mima.",
                  "docente": "Escuche sin interrumpir. Si oye \"puede nadar\", responda \"yes, a fish can swim\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([FOREST, SEA, HOUSE], 2), item([RIVER, FOREST, SEA], 1), item([HOUSE, RIVER, FOREST], 1),
            item([FLY, SWIM, RUN], 3), item([JUMP, FLY, SWIM], 3, "Encierra: A fish can swim"),
            item([RUN, JUMP, FLY], 3, "Encierra: A bird can fly"),
        ], "El niño mima tres acciones que usted dice (fly, swim, jump) y señala el lugar donde vive un animal que usted nombra.",
            ["1 · fly", "2 · swim", "3 · señala dónde vive un animal"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra o la frase dos veces."),
        "caritas": [("¿Sé dónde vive cada animal?", "iconos/1f333.svg"), ("¿Dije qué puede hacer?", "iconos/1f54a.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos cuatro lugares donde viven los animales (forest, sea, river, house) y cuatro acciones (fly, swim, run, jump). Dijimos qué puede hacer un animal con A fish can swim y hablamos de cuidarlos.",
                 "palabras": [("forest", "iconos/1f333.svg", "bosque", "fórest"), ("river", "iconos/1f3de.svg", "río", "ríver"), ("fly", "iconos/1f54a.svg", "volar", "flai"), ("swim", "iconos/1f3ca.svg", "nadar", "suím")],
                 "invitacion": "al ver un ave o un pez, diga \"fly\" o \"swim\" y mímelo con el niño. Pregúntele \"¿dónde vive?\"; si responde en español, repita la palabra en inglés y siga."},
    },
    # ================================================================== Periodo 4 · La plaza de fiestas
    {
        "id": "fiestas", "unidad": "p4", "territorio": "Postal, periodo 4 · La plaza de las fiestas",
        "nombre": "Celebrations", "titulo": "Christmas, New Year, kite, cake, candles, music, dance, costume; They are dancing",
        "objetivo": "que el niño reconozca de oído ocho palabras de las fiestas de Colombia y diga con ayuda qué hace la gente (They are dancing), valorando las fiestas de su región y de otras comunidades.",
        "palabras": [
            ("Christmas", "iconos/1f384.svg", "Un árbol de Navidad", "Navidad", "krísmas"), ("New Year", "iconos/1f386.svg", "Fuegos artificiales", "Año Nuevo", "niu yíer"),
            ("kite", "iconos/1fa81.svg", "Una cometa", "cometa", "káit"), ("cake", "iconos/1f370.svg", "Una torta", "torta", "keik"),
            ("candles", "iconos/1f56f.svg", "Una vela encendida", "velas", "kándols"), ("music", "iconos/1f3b6.svg", "Notas musicales", "música", "miúsik"),
            ("dance", "iconos/1f483.svg", "Una persona que baila", "bailar", "dans"), ("costume", "iconos/1f3ad.svg", "Máscaras de carnaval", "disfraz", "kóstium"),
        ],
        "frases": [
            "\"**They are dancing.**\" Con los brazos en movimiento; el niño baila y repite si quiere.",
            "\"**She is flying a kite.**\" Con el gesto de sostener el hilo; todos lo imitan.",
            "\"**We eat cake at Christmas.**\" Señalando las tarjetas de cake y Christmas.",
            "\"Do you **fly kites** in **August**?\" El niño responde con el pulgar.",
        ],
        "errores": [
            ("Dice \"Navidad\" o \"cometa\" en vez de la palabra en inglés", "Entiende pero usa la palabra de casa", "Acepte y complete: \"sí, cometa: **kite**\"."),
            ("Dice \"they dance\" o \"they are dance\"", "El presente continuo es nuevo", "Repita bien: \"they are dancing\", sin señalar el error."),
            ("Confunde candles y cake", "Ambos aparecen en el cumpleaños", "Use la lámina y diga \"candles on the cake\", señalando cada uno."),
            ("Dice que solo hay fiestas de su familia", "Conoce una sola tradición", "Pregunte por las de otros: \"en otras casas también celebran\" y valore cada una."),
            ("Dice costume como \"kostume\"", "Sonidos del español", "No corrija: repita usted la palabra y siga."),
        ],
        "entorno": [
            "Las fiestas de diciembre en Los Patios: Navidad, velitas, Año Nuevo.",
            "Las cometas de agosto en el barrio y en la cancha.",
            "Los cumpleaños con torta y velas.",
            "Los carnavales, la Semana Santa y las fiestas del pueblo con música y disfraces.",
        ],
        "viene": "el tema \"How old\" y las celebraciones de la casa del periodo 4 de primero (la ayuda en casa, \"turn on the lights\"), y las fiestas que el niño ya vive con su familia, además del tema \"Animals\" de este año con las cometas y el campo.",
        "prepara": "el periodo 3 de tercero (\"cuido mi ciudad\": street, school, church, market) y el periodo 4 (\"tecnología\", every day, twice a day), que usan la descripción de acciones y la frecuencia.",
        "misiones": {},
        "juegosAula": ["**Statues:** el docente pone música; cuando para, el grupo se congela y dice \"they are dancing\" o se queda quieto.", "**Cometa de papel:** cada niño decora una cometa y la muestra diciendo \"kite\" (imprimible).", "**Fiesta de memoria:** parejas de tarjetas fiesta-objeto (Christmas y candles; kite y August)."],
        "laminas": "Una lámina por fiesta u objeto. Cuente una situación cercana (las cometas de agosto, la torta de cumpleaños) y luego muestre la lámina con la palabra.",
        "clases": clases(
            "Clase 1: fiestas de mi región", "\"Hello!\" y música: todos bailan y el docente dice \"dance\" y \"music\".",
            "**Statues.** El docente pone música; el grupo baila (\"dance\"), se congela, y muestra la tarjeta de celebración que oye (\"show me the kite\").", "Música, tarjetas de fiestas", "Quién entiende sin mirar al vecino",
            "Muestre Christmas, New Year, kite, cake, candles, music, dance y costume con una situación cercana. Los niños imitan el gesto.",
            "Which party?", "Solo quien quiere: decir \"They are dancing\" o mostrar el gesto.", "Música, tarjetas de fiestas",
            "Clase 2: qué hacen y reto", "\"They are dancing\" y \"She is flying a kite\" con gestos, cada vez más rápido.",
            "\"Celebrations\" o \"What are they doing?\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas de fiestas en el piso: el grupo salta a la que oye",
            "My party", "Ficha 2, crayones", "Quién dibuja su fiesta y la cuenta a su pareja",
            "Pida a algunos niños tres palabras con las láminas y una frase They are…, y marque."),
        "fichas": [
            ficha_a("Which party?", "Escucha y señala la fiesta con tu compañero", [KITE, CHRISTMAS, DANCE, CAKE, COSTUME, NEWYEAR, MUSIC, CANDLES], 4, [1, 3, 0, 6, 2, 4]),
            {"titulo": "My party", "consigna": "Dibuja una fiesta de tu familia y muéstraselo a tu compañero", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 4, "items": [CHRISTMAS, KITE, CAKE, DANCE], "etiquetas": False}],
             "guion": "\"Miren las fiestas y dibujen una que celebran en su casa. Luego se la muestran a su pareja.\" Diga \"We eat cake\" con uno; el niño la repite solo si quiere.",
             "clave": "Vale cualquier dibujo. Si el niño dice \"They are dancing\" o el nombre en inglés, marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "They are dancing", "consigna": "Mima una fiesta y di qué hace la gente, o señálalo.", "iconos": ["iconos/1f483.svg", "iconos/1f91d.svg"],
                  "frases": ["\"They are dancing.\"", "\"She is flying a kite.\"", "\"I like Christmas.\""],
                  "turnos": "A mima una acción de fiesta y dice (o susurra) \"They are…\". B la repite o la señala. Cambian. Si A no quiere hablar, solo mima.",
                  "docente": "Escuche sin interrumpir. Si oye \"están bailando\", responda \"yes, they are dancing\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([CHRISTMAS, CAKE, KITE], 3), item([NEWYEAR, MUSIC, COSTUME], 1), item([CANDLES, DANCE, CAKE], 1),
            item([COSTUME, CHRISTMAS, MUSIC], 3), item([KITE, DANCE, CAKE], 2, "Encierra: They are dancing"),
            item([CANDLES, NEWYEAR, KITE], 3, "Encierra: She is flying a kite"),
        ], "Con su cuerpo, el niño mima tres acciones de fiesta que usted dice (dance, fly a kite, eat cake).",
            ["1 · dance", "2 · fly a kite", "3 · eat cake"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra o la frase dos veces."),
        "caritas": [("¿Reconozco las fiestas en inglés?", "iconos/1f384.svg"), ("¿Dije qué hace la gente?", "iconos/1f483.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos ocho palabras de las fiestas (Christmas, New Year, kite, cake, candles, music, dance y costume) y a decir qué hace la gente con They are dancing. Bailamos, mimamos y decoramos una cometa.",
                 "palabras": [("Christmas", "iconos/1f384.svg", "Navidad", "krísmas"), ("kite", "iconos/1fa81.svg", "cometa", "káit"), ("cake", "iconos/1f370.svg", "torta", "keik"), ("dance", "iconos/1f483.svg", "bailar", "dans")],
                 "invitacion": "en una fiesta o al volar una cometa, diga \"kite\", \"music\" o \"dance\" y hágalo con el niño. Si responde en español, repita la palabra en inglés y siga."},
    },
    {
        "id": "cumple", "unidad": "p4", "territorio": "Postal, periodo 4 · La plaza de las fiestas",
        "nombre": "My birthday", "titulo": "Birthday, calendar, gift, party, balloon; the months; When is your birthday?",
        "objetivo": "que el niño reconozca de oído las palabras del cumpleaños y los meses del año, y diga con ayuda cuándo es su cumpleaños (My birthday is in June), con apoyo del calendario.",
        "palabras": [
            ("birthday", "iconos/1f382.svg", "Una torta de cumpleaños", "cumpleaños", "bérz-dei"), ("calendar", "iconos/1f4c5.svg", "Un calendario", "calendario", "kálendar"),
            ("gift", "iconos/1f381.svg", "Un regalo envuelto", "regalo", "guift"), ("party", "iconos/1f389.svg", "Confeti de fiesta", "fiesta", "párti"),
            ("balloon", "iconos/1f388.svg", "Un globo", "globo", "balún"),
        ],
        "frases": [
            "\"**When is your birthday?** My birthday is in **June**.\" Con el calendario del salón.",
            "\"**It's on June 30th.**\" El docente señala el día; el niño repite si quiere.",
            "\"Happy **birthday**!\" Con la canción tradicional (dominio público), todos cantan.",
            "Los meses en orden: **January, February, March, April, May, June, July, August, September, October, November, December**. Se dicen señalando el calendario, de a tres.",
        ],
        "errores": [
            ("Dice \"junio\" o \"agosto\" en español", "Entiende pero aún no usa el mes en inglés", "Acepte y complete: \"sí, junio: **June**\"."),
            ("Confunde June y July", "Suenan casi igual", "Muestre el calendario y diga cada mes despacio señalándolo."),
            ("No sabe en qué mes cumple", "No lo ha mirado o no lo recuerda", "Use el calendario del curso; la familia puede ayudarlo con la nota para la casa. No lo exponga."),
            ("Dice \"in June 30th\" por \"on June 30th\"", "In y on son nuevas", "Repita bien: \"My birthday is in June. It's on June 30th\", sin corregir."),
            ("Se avergüenza de decir el número del día", "Los números altos cuestan", "Basta con señalar el mes y el día en el calendario."),
        ],
        "entorno": [
            "El calendario del salón y el de la casa, con los cumpleaños marcados.",
            "Las fiestas de cumpleaños de la familia, con torta, globos y regalos.",
            "Las fechas del colegio: el día de la familia, las vacaciones.",
            "El mes de agosto, con las cometas del barrio.",
        ],
        "viene": "los números del 1 al 100 de este año (periodo 1) y la presentación personal del periodo 2 (\"My name is…\"), además de \"How old\" del periodo 1 de primero y el calendario de la rutina diaria.",
        "prepara": "el periodo 2 de tercero (\"cumplo mis deberes\": la hora en punto, What do you do at seven o'clock?), que continúa con el tiempo: hora y rutina.",
        "misiones": {},
        "juegosAula": ["**Calendario de cumpleaños:** el curso arma un calendario; cada niño pega su globo en su mes (imprimible).", "**Line up by birthday:** el grupo se ordena por mes, en silencio, con señas (sin presión: se puede preguntar en español).", "**Happy birthday** (dominio público): se canta al niño del día, solo si quiere; si no, se le da un abrazo con el grupo."],
        "laminas": "Una lámina por palabra y una del calendario con los meses. Antes de mostrarla, señale el mes real del año; los niños lo señalan y luego miran la lámina.",
        "clases": clases(
            "Clase 1: mi cumpleaños y el calendario", "\"Hello!\" y \"Happy birthday\" cantado al niño del día, si quiere.",
            "**Calendario del curso.** Muestre el calendario grande; dígales un mes y ellos lo señalan (\"show me June\"); luego \"my birthday is in…\" señalando su mes.", "Calendario del curso, globos de papel", "Quién encuentra su mes",
            "Muestre birthday, calendar, gift, party y balloon, y los doce meses de a tres. Los niños imitan y señalan.",
            "Birthday calendar", "Solo quien quiere: decir \"My birthday is in…\" o señalar su mes.", "Calendario del curso",
            "Clase 2: When is your birthday? y reto", "\"January, February, March...\" de a tres, señalando cada mes.",
            "\"Birthday\" o \"What month?\" para todo el grupo: los niños señalan lo que oyen.", "Tarjetas de meses en el piso: el grupo salta al mes que oye",
            "My birthday card", "Ficha 2, crayones", "Quién completa su tarjeta y la muestra a su pareja",
            "Pida a algunos niños tres palabras o meses con el calendario y una frase My birthday is in…, y marque."),
        "fichas": [
            ficha_a("Birthday calendar", "Escucha y señala con tu compañero", [GIFT, BALLOON, BIRTHDAY, CALENDAR, PARTY, GIFT], 3, [3, 2, 0, 4, 1, 5],
                    "Luego diga los meses y pídales que los señalen en el calendario del salón."),
            {"titulo": "My birthday card", "consigna": "Dibuja tu cumpleaños y escribe el mes en que cumples", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 4, "items": [BIRTHDAY, GIFT, BALLOON, CALENDAR], "etiquetas": False}],
             "guion": "\"Miren los dibujos del cumpleaños. Dibujen su torta y escriban el mes en que cumplen; si no escriben, lo copian del calendario.\" Modele: \"My birthday is in June.\" El niño repite solo si quiere. Luego la muestra a su pareja.",
             "clave": "Vale cualquier dibujo con el mes escrito o copiado. Si el niño dice \"My birthday is in…\", marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "When is your birthday?", "consigna": "Pregúntale a tu compañero cuándo cumple años, o señala el mes en el calendario.", "iconos": ["iconos/1f382.svg", "iconos/1f91d.svg"],
                  "frases": ["\"When is your birthday?\"", "\"My birthday is in June.\"", "\"Happy birthday!\""],
                  "turnos": "A pregunta (o susurra) \"When is your birthday?\". B responde \"in June\" o señala el mes en el calendario. Cambian. Si A no quiere hablar, solo señala el calendario.",
                  "docente": "Escuche sin interrumpir. Si oye \"en junio\", responda \"yes, in June\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([GIFT, BIRTHDAY, BALLOON], 2), item([CALENDAR, PARTY, GIFT], 1), item([BALLOON, GIFT, PARTY], 3),
            item([PARTY, CALENDAR, BIRTHDAY], 3), item([BIRTHDAY, CALENDAR, BALLOON], 2, "Encierra: My birthday is in June"),
            item([GIFT, PARTY, CALENDAR], 1, "Encierra: gift"),
        ], "Con el calendario del salón, el niño señala tres meses que usted dice (January, June, December) y su propio mes.",
            ["1 · January", "2 · June", "3 · December"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra o la frase dos veces."),
        "caritas": [("¿Conozco las palabras del cumpleaños?", "iconos/1f382.svg"), ("¿Encuentro mi mes en el calendario?", "iconos/1f4c5.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos las palabras del cumpleaños (birthday, calendar, gift, party y balloon), los meses del año y a decir cuándo cumplimos años con My birthday is in…",
                 "palabras": [("birthday", "iconos/1f382.svg", "cumpleaños", "bérz-dei"), ("calendar", "iconos/1f4c5.svg", "calendario", "kálendar"), ("gift", "iconos/1f381.svg", "regalo", "guift"), ("balloon", "iconos/1f388.svg", "globo", "balún")],
                 "invitacion": "mire el calendario de la casa con el niño y busque su cumpleaños; diga el mes en inglés (\"June\", \"August\"). Si responde en español, repita el mes en inglés y siga."},
    },
]
