# Materiales del docente de Inglés · Primero · 4 periodos (El cuaderno de Postal).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Palabra: (inglés, imagen, descripción de la imagen, en español, cómo suena para un hispanohablante).
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3], número de la respuesta).
# Canciones y juegos: solo de dominio público (tradicionales) o creados aquí. Borrador para revisión de docentes; nada aquí afirma resultados medidos.
# Las funciones de abajo solo arman tuplas y diccionarios repetitivos; el contenido sigue siendo dato.

GUIA = "Postal"
IMAGEN_GUIA = "personajes/postal-saludar.webp"
TERRITORIO = "Postales, primero"
VOZ_PALABRAS = "en-US"
HORA_TIPO = ("Clase de 45 minutos para primero: 5 saludo en inglés y ronda · 10 con el cuerpo (TPR: el niño hace lo que oye) · 10 láminas o juego proyectado (mirar y escuchar) · "
             "10 ficha en parejas · 5 decir, solo si el niño quiere (coro, susurro o títere) · 5 cierre con caritas. "
             "En primero la lectura se está formando: las consignas llevan ícono y voz, y las palabras escritas aparecen junto a su dibujo, nunca solas. "
             "El niño oye y entiende antes de hablar: señalar, mostrar o moverse ya es responder (Krashen). Nadie habla solo frente al grupo. "
             "Las calcomanías del docente (participar y trabajar con otros) se marcan en la lista impresa del grupo. Nunca se quitan.")

# ---------------------------------------------------------------- imágenes con nombre (imagen, nombre)
# Periodo 1
SHOWER = ("iconos/1f6bf.svg", "take a shower")
TEETH = ("iconos/1faa5.svg", "brush my teeth")
HANDS = ("iconos/1f9fc.svg", "wash my hands")
BREAKFAST = ("iconos/1f373.svg", "have breakfast")
DRESSED = ("iconos/1f455.svg", "get dressed")
MORNING = ("iconos/1f305.svg", "in the morning")
FIRST = ("iconos/1f947.svg", "first")
THEN = ("iconos/27a1.svg", "then")
NEXT = ("iconos/1f449.svg", "next")
LAST = ("iconos/1f3c1.svg", "last")
NIGHT = ("iconos/1f319.svg", "at night")
BEDTIME = ("iconos/1f6cf.svg", "before bedtime")
# Periodo 2
BOY = ("iconos/1f466.svg", "boy")
GIRL = ("iconos/1f467.svg", "girl")
TALL = ("iconos/1f9cd.svg", "tall")
SHORT = ("iconos/1f9d2.svg", "short")
CURLY = ("iconos/1f9d1-200d-1f9b1.svg", "curly hair")
GLASSES = ("iconos/1f453.svg", "glasses")
HELP = ("iconos/1f91d.svg", "help")
SHARE = ("iconos/1f381.svg", "share")
KIND = ("iconos/1f917.svg", "be kind")
LAUGH = ("iconos/1f602.svg", "laugh")
LIKE = ("iconos/1f44d.svg", "I like")
DONTLIKE = ("iconos/1f44e.svg", "I don't like")
# Periodo 3
CHAIR = ("iconos/1fa91.svg", "chair")
BOOK = ("iconos/1f4d6.svg", "book")
NOTEBOOK = ("iconos/1f4d3.svg", "notebook")
PENCIL = ("iconos/270f.svg", "pencil")
PEN = ("iconos/1f58a.svg", "pen")
CLASSROOM = ("iconos/1f3eb.svg", "classroom")
BIN = ("iconos/1f5d1.svg", "garbage can")
PAPER = ("iconos/1f4c4.svg", "paper")
RECYCLE = ("iconos/267b.svg", "recycle")
CLEAN = ("iconos/1f9f9.svg", "clean")
LIBRARY = ("iconos/1f4da.svg", "library")
PATIO = ("iconos/1f333.svg", "patio")
# Periodo 4
BED = ("iconos/1f6cf.svg", "bed")
SOFA = ("iconos/1f6cb.svg", "sofa")
TV = ("iconos/1f4fa.svg", "TV")
RADIO = ("iconos/1f4fb.svg", "radio")
LIGHTS = ("iconos/1f4a1.svg", "lights")
TAP = ("iconos/1f6b0.svg", "tap")
TURNON = ("iconos/1f7e2.svg", "turn on")
TURNOFF = ("iconos/26ab.svg", "turn off")
CLOSE = ("iconos/1f512.svg", "close")
SAVEWATER = ("iconos/1f4a7.svg", "save water")

# ---------------------------------------------------------------- piezas repetidas
INTRO = ("Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la frase en español y la palabra "
         "en inglés dos veces; el niño encierra el dibujo.")


def intro(extra=""):
    return INTRO + (" " + extra if extra else "")


def oir(titulo, items, orden, nota=""):
    """Ficha 1 de escuchar y señalar: 6 imágenes en 3 columnas; 'orden' son los índices (0-5) en el orden del dictado."""
    n = [i[1] for i in items]
    dictado = " · ".join(f"**{n[k]}**" for k in orden)
    clave = " · ".join(f"{n[k]} (fila {k // 3 + 1}, columna {k % 3 + 1})" for k in orden)
    return {"titulo": titulo, "consigna": "Escucha y señala con tu compañero", "iconos": ["iconos/1f442.svg", "iconos/1f449.svg"],
            "imagenes": [{"columnas": 3, "items": items}],
            "guion": f"\"Voy a decir una palabra en inglés. Entre los dos ponen el dedo en el dibujo. Uno señala y el otro mira; luego cambian.\" Dicte: {dictado}. Cada palabra dos veces." + (" " + nota if nota else ""),
            "clave": clave + ". No se califica."}


def clases(t1, t2, saludo, hacer, mat_hacer, lam, lam_sin, f1, decir, mat_decir, repaso, juego, juego_sin, f2_mat, obs, mat_obs):
    """Dos clases de 45 minutos con la misma forma; solo cambia lo que se hace en cada momento."""
    return {
        1: {"titulo": t1, "momentos": [
            (5, f"**Saludo y ronda.** {saludo}", "hacer", "Su voz y el títere", "Quién responde con gesto o palabra", "Igual"),
            (10, f"**Con el cuerpo.** {hacer}", "hacer", mat_hacer, "Quién entiende sin mirar al vecino", "Igual: no necesita proyector", ["guia"]),
            (10, f"**Láminas.** {lam}", "mirar", "Láminas", "Qué palabra reconocen primero", lam_sin, ["laminas"]),
            (10, f"**Ficha 1 \"{f1}\"** en parejas", "hacer", "Ficha 1", "Quién ayuda al compañero (colaborar)", "Igual: es papel", ["ficha-1"]),
            (5, f"**Decir.** {decir}", "decir", mat_decir, "Quién se anima a decir una palabra", "Igual", ["decir"]),
            (5, "**Cierre.** Hoja de caritas y \"Goodbye\"", "autoevaluar", "Hoja de caritas", "Cómo se sienten", "Igual", ["caritas"]),
        ]},
        2: {"titulo": t2, "momentos": [
            (5, f"**Repaso con el cuerpo.** {repaso}", "hacer", "Su voz", "Quién ya no necesita mirar al docente", "Igual"),
            (10, f"**Juego proyectado.** {juego}", "mirar", "Juego de la Sala", "Quién anticipa la respuesta", juego_sin),
            (10, f"**Ficha 2 \"{f2_mat[0]}\"** en parejas", "hacer", f2_mat[1], "Quién ayuda con la tarea del compañero", "Igual", ["ficha-2"]),
            (10, "**El reto de Postal** (6 ítems). Cada ítem se dice dos veces", "mirar", "Pantallas del reto; hojas", "Se registra en la clave", "Diga el ítem y muestre las tres opciones dibujadas en el tablero", ["prueba"]),
            (5, f"**Observación de hacer.** {obs}", "decir", mat_obs, "Lo hizo o todavía no", "Igual"),
            (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota para la casa", "", "Igual", ["caritas", "casa"]),
        ]},
    }


SIN = "dibuje las tres opciones de cada fila en el tablero o use las láminas impresas; diga la palabra dos veces."

TEMAS = [
    # ====================================================================== PERIODO 1 · Calle de la Mañana
    # ------------------------------------------------------------------ 1. Mi aseo de la mañana
    {
        "id": "rutina", "unidad": "p1", "territorio": "Postal, periodo 1 · Calle de la Mañana", "nombre": "My morning routine",
        "titulo": "Take a shower, brush my teeth, wash my hands, have breakfast, get dressed",
        "objetivo": "que el niño reconozca de oído cinco acciones de aseo y de la mañana, las mime al oírlas y diga I brush my teeth o I wash my hands si quiere, cuidando su cuerpo.",
        "palabras": [
            ("take a shower", "iconos/1f6bf.svg", "Una ducha con agua", "bañarse", "teik a sháuer"),
            ("brush my teeth", "iconos/1faa5.svg", "Un cepillo de dientes", "cepillarme los dientes", "brash mái ziz"),
            ("wash my hands", "iconos/1f9fc.svg", "Una pastilla de jabón", "lavarme las manos", "uosh mái jands"),
            ("have breakfast", "iconos/1f373.svg", "Un huevo frito en sartén", "desayunar", "jav brékfast"),
            ("get dressed", "iconos/1f455.svg", "Una camiseta", "vestirme", "get drest"),
        ],
        "frases": [
            "\"**Brush** your **teeth**.\" con el gesto; el niño se cepilla en el aire.",
            "\"I **wash my hands**.\" El docente la dice y lo hace; los niños lo imitan y, si quieren, repiten.",
            "\"What do you do in the morning?\" y el niño muestra la acción con el cuerpo; no se pide la respuesta hablada.",
            "\"I am seven. My sister is eight.\" Frase de apoyo de los números 11 a 20 con los dedos de dos manos (sin exigir).",
        ],
        "errores": [
            ("Dice \"I brush teeth\" o \"brush teeth\"", "Quita my porque en español no hace falta", "No corrija: repita usted \"I brush **my** teeth\", señalando sus propios dientes."),
            ("Confunde wash y brush", "Ambas son acciones de manos y suenan parecido", "Haga cada gesto con él: manos con jabón, cepillo en la boca. Diga la palabra despacio."),
            ("Pronuncia \"brosh\" o \"breakfas\"", "Sonidos del español", "No corrija: repita usted la palabra bien y siga."),
            ("Mima pero no dice nada", "Entiende y aún no se anima a hablar", "Es respuesta válida: acéptela y diga usted la palabra. Marque participar."),
            ("Traduce palabra por palabra", "Usa el español como puente", "Acepte y complete la frase entera en inglés, una sola vez, sin pedir que repita."),
        ],
        "entorno": [
            "El baño de la casa: el cepillo, el jabón y la ducha de todos los días.",
            "El desayuno antes de ir al colegio: arepa, huevo, chocolate o café con leche.",
            "El uniforme, que cada niño se pone solo o con ayuda en casa.",
            "Las manos limpias antes de comer en la tienda escolar y en el restaurante escolar.",
        ],
        "viene": "el tema \"My face\" de transición (lavar la cara, los ojos, la boca) y \"Hello\" (saludar al llegar); ahora el niño nombra las acciones con las que cuida todo su cuerpo.",
        "prepara": "el periodo 1 de segundo, tema de hábitos sanos: I drink juice, I like bananas y We need to eat fruits and vegetables, que continúan lo que el niño hace en la mañana.",
        "misiones": {},
        "juegosAula": [
            "**Mimo de la mañana:** el docente dice una acción en inglés y todos la hacen en silencio; el niño que quiere sale a decir la siguiente.",
            "**Simon says del aseo** (juego tradicional): \"Simon says: brush your teeth\"; si el docente no dice Simon, nadie se mueve (nadie sale del juego).",
            "**El cuadro de mi mañana:** cada niño dibuja una acción que hace al despertar y se la muestra a su pareja.",
        ],
        "laminas": "Una lámina por acción. Antes de mostrarla, el docente hace el gesto; todos lo imitan y luego miran la lámina con la palabra escrita debajo.",
        "clases": clases("Clase 1: mimar la mañana", "Clase 2: mi mañana y el reto",
                         "\"Hello! Good morning!\" y todos bostezan y se estiran como al despertar.",
                         "\"Brush your teeth\", \"wash your hands\", \"take a shower\": los niños mimen cada acción. Luego un paseo por el salón haciendo el gesto que oyen.",
                         "Su cuerpo y un cepillo real",
                         "Muestre las cinco acciones con su gesto; los niños imitan sin hablar y luego repiten la palabra solo si quieren.",
                         "Láminas impresas en el tablero",
                         "Listen and point", "Solo quien quiere: decir una acción en coro o con el títere, y los demás la mimen.", "Títere",
                         "\"Wash your hands... get dressed...\" cada vez más rápido.",
                         "\"My morning\" o \"Listen and touch\" para todo el grupo: los niños señalan lo que oyen.",
                         "Tarjetas de acciones en el piso: el grupo salta a la que oye",
                         ("My morning", "Ficha 2, lápiz"),
                         "Pida a algunos niños tres acciones con el cuerpo y marque.", "Lista de cotejo del reto"),
        "fichas": [
            oir("Listen and point", [HANDS, DRESSED, SHOWER, BREAKFAST, TEETH, HANDS], [2, 4, 0, 3, 1, 5]),
            {"titulo": "My morning", "consigna": "Marca con una estrella lo que haces en la mañana", "iconos": ["iconos/1f440.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 3, "items": [SHOWER, TEETH, HANDS, BREAKFAST, DRESSED, MORNING], "etiquetas": True}],
             "guion": "\"Miren los dibujos. Pongan una estrella en lo que hacen cada mañana. Luego le cuentan a su pareja con el dedo.\" Diga cada acción en inglés una vez mientras pasa por las mesas; el niño la repite solo si quiere.",
             "clave": "No hay respuesta única: cada niño marca lo suyo. Si dice una acción en inglés, marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "What do you do?", "consigna": "Mima una acción de la mañana y dile a tu compañero cuál es.", "iconos": ["iconos/1f9fc.svg", "iconos/1f91d.svg"],
                  "frases": ["\"I brush my teeth.\"", "\"I wash my hands.\"", "\"I get dressed.\""],
                  "turnos": "A mima una acción. B dice (o susurra) la frase en inglés o la señala en el dibujo. Cambian. Se puede hacer con el títere.",
                  "docente": "Escuche sin interrumpir. Si oye \"me cepillo\", responda \"yes, I **brush my teeth**\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": {"intro": intro("Como es el primer tema del año, también sirve de diagnóstico de transición (cuerpo y órdenes con el cuerpo): anote quién entiende sin mimar y quién aún necesita mirar, para ajustar el repaso."),
                   "items": [
                       ("Encierra el take a shower", [TEETH, SHOWER, DRESSED], 2),
                       ("Encierra el brush my teeth", [TEETH, HANDS, BREAKFAST], 1),
                       ("Encierra el wash my hands", [SHOWER, DRESSED, HANDS], 3),
                       ("Encierra el have breakfast", [BREAKFAST, TEETH, SHOWER], 1),
                       ("Encierra el get dressed", [HANDS, DRESSED, BREAKFAST], 2),
                       ("Encierra el brush my teeth", [DRESSED, SHOWER, TEETH], 3),
                   ],
                   "hacer": "Con su cuerpo, el niño mima tres acciones que usted dice en inglés (por ejemplo: wash your hands, brush your teeth, get dressed).",
                   "observar": ["1 · wash your hands", "2 · brush your teeth", "3 · get dressed"],
                   "sinProyector": SIN},
        "caritas": [("¿Entendí las acciones de la mañana?", "iconos/1f6bf.svg"), ("¿Me animé a decir una?", "iconos/1faa5.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos cinco acciones de la mañana en inglés: take a shower, brush my teeth, wash my hands, have breakfast y get dressed. Las mimamos con el cuerpo. No necesitan hablar inglés: basta mimar con el niño.",
                 "palabras": [("brush my teeth", "iconos/1faa5.svg", "cepillarme los dientes", "brash mái ziz"), ("wash my hands", "iconos/1f9fc.svg", "lavarme las manos", "uosh mái jands"), ("get dressed", "iconos/1f455.svg", "vestirme", "get drest")],
                 "invitacion": "al despertar, diga \"brush your teeth\" y \"get dressed\" en inglés y deje que el niño lo haga. Si responde en español, repita la acción en inglés y siga."},
    },
    # ------------------------------------------------------------------ 2. First, then, next, last
    {
        "id": "secuencia", "unidad": "p1", "territorio": "Postal, periodo 1 · Calle de la Mañana", "nombre": "First, then, next, last",
        "titulo": "First, then, next, last; in the morning, at night, before bedtime",
        "objetivo": "que el niño ordene tres o cuatro imágenes de su rutina y las cuente con first, then, next y last, y distinga in the morning de at night.",
        "palabras": [
            ("first", "iconos/1f947.svg", "Una medalla del primer lugar", "primero", "ferst"),
            ("then", "iconos/27a1.svg", "Una flecha a la derecha", "luego", "den"),
            ("next", "iconos/1f449.svg", "Una mano que señala", "después", "nekst"),
            ("last", "iconos/1f3c1.svg", "Una bandera de meta", "al final", "last"),
            ("at night", "iconos/1f319.svg", "Una luna", "en la noche", "at náit"),
            ("before bedtime", "iconos/1f6cf.svg", "Una cama", "antes de dormir", "bifór bédtaim"),
        ],
        "frases": [
            "\"**First**, I brush my teeth. **Then**, I get dressed.\" El docente la dice con tarjetas y las ordena.",
            "\"**In the morning** I wash my hands. **At night** I brush my teeth.\" Con el sol y la luna dibujados.",
            "\"I brush my teeth **before bedtime**.\" Frase modelo con la cama dibujada.",
            "\"I am eight. My sister is eleven.\" Los números 11 a 20 con los dedos de dos manos (se escuchan, no se exigen).",
        ],
        "errores": [
            ("Ordena las tarjetas al revés", "Confunde first con last", "Ponga una flecha de inicio y una bandera de meta en el tablero y vuelva a contar con él."),
            ("Mezcla then y next", "Ambas significan \"luego\" en español", "Use los dos con cuatro tarjetas: then va tercero, next va después. Es práctica, no error."),
            ("Dice \"firs\" sin la t", "Termina la palabra como en español", "No corrija: repita usted la palabra despacio y siga."),
            ("Dice \"at night\" para la mañana", "Cambia sol y luna", "Muestre el sol con in the morning y la luna con at night, una al lado de la otra."),
            ("No cuenta los números después de diez", "Aún confunde el once con el doce", "Cuente con los dedos de las dos manos, una vez por vez; use las tarjetas con dibujos."),
        ],
        "entorno": [
            "La rutina de la casa: lo primero que hacen al despertar y lo último antes de dormir.",
            "El camino a la escuela: primero el portón, luego el patio, después el salón.",
            "El horario del colegio: el recreo, el almuerzo, la salida.",
            "Los cuentos de la abuela, que siempre empiezan y terminan en orden.",
        ],
        "viene": "el tema \"One, two, three\" de transición (contar con los dedos hasta tres) y las rondas de transición con orden de turnos; en primero el conteo sube hasta 20 con los dedos de las dos manos.",
        "prepara": "el periodo 1 de segundo, tema de hábitos sanos: What is your favorite food? y los números 71 a 100, que continúan el conteo de decenas.",
        "misiones": {},
        "juegosAula": [
            "**Ordena mi rutina:** cuatro niños sostienen tarjetas de la rutina de la mañana; el grupo las ordena con first, then, next y last.",
            "**Fila de la mañana:** el grupo se forma en fila; el docente dice \"first, then, next, last\" y cada niño da un paso cuando oye su palabra.",
            "**Mi cartel de rutina:** cada niño dibuja tres acciones en orden y escribe 1, 2 y 3; si quiere, las nombra en inglés a su pareja.",
        ],
        "laminas": "Una lámina por palabra. Antes de mostrarla, el docente hace una fila con tres niños: el primero es first y el último es last; luego se muestra la lámina.",
        "clases": clases("Clase 1: ordenar con el cuerpo", "Clase 2: mi rutina en orden y el reto",
                         "\"Hello!\" y los niños se paran en fila; el docente señala \"first\" y \"last\" en la fila.",
                         "Cuatro niños son una rutina; el grupo los ordena con \"first, then, next, last\". Luego cambian de lugar.",
                         "Tarjetas grandes de la rutina",
                         "Muestre first, then, next, last y la rutina del día y de la noche; los niños señalan el orden con el dedo.",
                         "Láminas impresas o tarjetas con flechas",
                         "Who is first?", "Solo quien quiere: decir first o last para un compañero que está en la fila.", "Fila de niños",
                         "\"First, next, last\" moviéndose en el patio o en el salón.",
                         "\"Order my day\" o \"Routine\" para todo el grupo: los niños ordenan las imágenes con el dedo.",
                         "Cuatro tarjetas en el tablero que el grupo ordena en voz alta",
                         ("My routine", "Ficha 2, lápiz"),
                         "Pida a algunos niños que ordenen tres tarjetas con first, then y last, y marque.", "Tarjetas; lista de cotejo del reto"),
        "fichas": [
            oir("Which word?", [FIRST, LAST, THEN, NEXT, NIGHT, BEDTIME], [3, 0, 4, 1, 5, 2]),
            {"titulo": "My routine", "consigna": "Dibuja tu rutina de la noche y numera lo primero y lo último", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 4, "items": [FIRST, THEN, NEXT, LAST], "etiquetas": True}],
             "guion": "\"Dibujen tres cosas que hacen en la noche. Pongan 1 en lo que hacen primero y 3 en lo último. Luego se lo muestran a su pareja.\" Diga \"first\" y \"last\" cuando señale cada número; el niño repite si quiere.",
             "clave": "Vale cualquier rutina con el 1 al inicio y el 3 al final. Si el niño dice first, then o last en inglés, marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "First, then…", "consigna": "Cuéntale a tu compañero qué haces primero y qué haces al final.", "iconos": ["iconos/1f947.svg", "iconos/1f91d.svg"],
                  "frases": ["\"First, I brush my teeth.\"", "\"Then, I get dressed.\"", "\"Last, I have breakfast.\""],
                  "turnos": "A muestra sus tarjetas en orden y dice (o susurra) la frase. B la repite si quiere o la señala. Cambian. Si A no quiere hablar, solo muestra el orden.",
                  "docente": "Escuche sin interrumpir. Si oye \"primero me cepillo\", responda \"yes, **first**, I brush my teeth\" y siga. Marca participar, pronunciar y colaborar."},
        "prueba": {"intro": intro("Este tema también sirve de diagnóstico de transición (contar hasta tres y seguir turnos): anote quién ordena sin ayuda y quién aún necesita la fila de niños."),
                   "items": [
                       ("Encierra el first", [FIRST, LAST, THEN], 1),
                       ("Encierra el last", [NEXT, LAST, FIRST], 2),
                       ("Encierra el then", [NEXT, LAST, THEN], 3),
                       ("Encierra el next", [NEXT, THEN, FIRST], 1),
                       ("Encierra el at night", [MORNING, NIGHT, THEN], 2),
                       ("Encierra el in the morning", [NIGHT, BEDTIME, MORNING], 3),
                   ],
                   "hacer": "El niño ordena tres tarjetas de su rutina con first, then y last, tocando cada una cuando usted dice la palabra.",
                   "observar": ["1 · first", "2 · then", "3 · last"],
                   "sinProyector": SIN},
        "caritas": [("¿Puedo ordenar con first y last?", "iconos/1f947.svg"), ("¿Distingo la mañana de la noche?", "iconos/1f319.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos first, then, next y last para contar lo que hacemos en orden, y distinguimos in the morning de at night. Contamos hasta 20 con los dedos.",
                 "palabras": [("first", "iconos/1f947.svg", "primero", "ferst"), ("then", "iconos/27a1.svg", "luego", "den"), ("last", "iconos/1f3c1.svg", "al final", "last")],
                 "invitacion": "al acostarse, cuenten la noche en orden: \"first, then, last\". Pídale que le cuente con los dedos qué hace primero y qué hace al final; si responde en español, repita la palabra en inglés."},
    },
    # ====================================================================== PERIODO 2 · Plaza de los Amigos
    # ------------------------------------------------------------------ 3. Mis amigos
    {
        "id": "amigos", "unidad": "p2", "territorio": "Postal, periodo 2 · Plaza de los Amigos", "nombre": "My friends",
        "titulo": "Boy, girl, tall, short, curly hair, glasses",
        "objetivo": "que el niño reconozca de oído boy, girl, tall, short, curly hair y glasses, señale al compañero descrito y diga This is my friend con una palabra de apariencia, con respeto.",
        "palabras": [
            ("boy", "iconos/1f466.svg", "Un niño", "niño", "boi"),
            ("girl", "iconos/1f467.svg", "Una niña", "niña", "guerl"),
            ("tall", "iconos/1f9cd.svg", "Una persona de pie, alta", "alto", "tol"),
            ("short", "iconos/1f9d2.svg", "Un niño de baja estatura", "bajo", "short"),
            ("curly hair", "iconos/1f9d1-200d-1f9b1.svg", "Una persona con el pelo rizado", "pelo rizado", "kérli jer"),
            ("glasses", "iconos/1f453.svg", "Unas gafas", "gafas", "glásis"),
        ],
        "frases": [
            "\"This is my friend. **She** is a **girl**. **She** is **tall**.\" Con una foto o el dibujo de una amiga.",
            "\"**He** is a **boy**. **His** hair is **curly**.\" El docente señala el dibujo y los niños tocan al personaje descrito.",
            "\"**Her** hair is **short**.\" y los niños buscan en el dibujo.",
            "\"I am eight. My friend is nine.\" Los números 20 a 30 con las decenas en el tablero (se escuchan, no se exigen).",
        ],
        "errores": [
            ("Dice \"he\" para una niña", "Usa el pronombre de su lengua materna sin cuidar el género", "No corrija en público: repita \"yes, **she**\" señalando a la niña y siga."),
            ("Confunde his y her", "Aún no relaciona el posesivo con el género", "Muestre dos dibujos, un niño y una niña, y diga his hair y her hair, uno por uno."),
            ("Pronuncia \"guerl\" como \"gerl\"", "Sonido que no existe en español", "No corrija: repita usted la palabra bien y siga."),
            ("Se burla de la apariencia de otro", "No distingue describir de burlarse", "Frene el chiste con calma: \"describimos, no nos reímos\"; vuelva a las frases de respeto."),
            ("Dice \"tall\" y \"short\" al revés", "Compara con un solo ejemplo", "Pare a dos niños de pie, uno al lado del otro, y compare dos a la vez."),
        ],
        "entorno": [
            "Los compañeros del salón: cada uno distinto, con su pelo, su estatura, sus gafas.",
            "La familia: la abuela de pelo canoso, el hermano alto, la prima de pelo rizado.",
            "El recreo en el patio: quién es alto y quién es bajo en la fila.",
            "El mercado de Los Patios: personas muy distintas entre sí que se saludan con respeto.",
        ],
        "viene": "el tema \"Hello\" y el \"My face\" de transición (nombrar las partes de la cara y el cuerpo) y los saludos con las emociones de transición periodo 2; ahora se usa la cara y el cuerpo para describir a un amigo.",
        "prepara": "el periodo 2 de segundo, tema de información personal: Where are you from? I am from Los Patios y el repaso de adjetivos de apariencia.",
        "misiones": {},
        "juegosAula": [
            "**¿Quién es?** el docente describe a un personaje dibujado (\"She is tall. Her hair is curly\") y los niños lo señalan sin decir nada.",
            "**Simon says de apariencia:** \"Simon says: touch your glasses\"; \"stand tall\"; \"make yourself short\" (sin eliminar a nadie).",
            "**Mi amigo en el papel:** cada niño dibuja a un compañero que quiere y lo muestra; el compañero lo recibe con \"thank you\".",
        ],
        "laminas": "Una lámina por palabra. Antes de mostrarla, el docente muestra a un niño del grupo (si él quiere) o un dibujo; todos lo señalan y luego miran la lámina.",
        "clases": clases("Clase 1: ¿quién es?", "Clase 2: mi amigo y el reto",
                         "\"Hello, friends!\" y cada niño saluda al compañero de al lado con \"He is my friend\" o \"She is my friend\".",
                         "El docente describe a un personaje dibujado con boy, girl, tall, short y los niños lo señalan. Luego buscan en el salón a quien tenga gafas o pelo rizado (sin señalar a nadie).",
                         "Dibujos de personajes y el salón",
                         "Muestre las seis palabras con sus dibujos; los niños tocan al personaje descrito en el tablero.",
                         "Láminas impresas o dibujos en el tablero",
                         "Who is it?", "Solo quien quiere: describir a un personaje del dibujo con una palabra.", "Dibujos de personajes",
                         "\"Boy, girl, tall, short\" con el cuerpo: se paran altos y se encogen.",
                         "\"Who is it?\" o \"Describe my friend\" para todo el grupo: los niños señalan al personaje descrito.",
                         "Dibujos en el tablero: un niño toca al personaje que el grupo dice",
                         ("Draw my friend", "Ficha 2, lápices de colores"),
                         "Pida a algunos niños que señalen tres personajes descritos y marque.", "Lista de cotejo del reto"),
        "fichas": [
            oir("Who is it?", [GIRL, TALL, GLASSES, BOY, CURLY, SHORT], [4, 2, 0, 5, 3, 1], "Para cada palabra pregunte: \"¿quién lo tiene?\" y deje que señalen al dibujo, no a un compañero."),
            {"titulo": "Draw my friend", "consigna": "Dibuja a un amigo y rodea cómo es", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 3, "items": [BOY, GIRL, TALL, SHORT, CURLY, GLASSES], "etiquetas": True}],
             "guion": "\"Dibujen a un amigo del salón. Después rodeen las palabras que dicen cómo es: boy o girl, tall o short, curly hair, glasses. Muéstrenselo a su pareja.\" Diga \"This is my friend\" con un dibujo; el niño repite si quiere.",
             "clave": "Vale cualquier dibujo y cualquier palabra rodeada. Si el niño dice \"This is my friend\" o una palabra de apariencia, marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "This is my friend", "consigna": "Muestra un dibujo de un amigo y di cómo es, o señálalo.", "iconos": ["iconos/1f9d1.svg", "iconos/1f91d.svg"],
                  "frases": ["\"This is my friend.\"", "\"She is tall.\"", "\"He has curly hair.\""],
                  "turnos": "A muestra el dibujo de un amigo y dice (o susurra) una frase. B la repite si quiere o señala la palabra en la ficha. Cambian. Si A no quiere hablar, solo muestra el dibujo.",
                  "docente": "Escuche sin interrumpir. Si oye \"es alto\", responda \"yes, he is **tall**\" y siga. Vigile que se describa con respeto; marca participar, pronunciar y colaborar."},
        "prueba": {"intro": intro("Los ítems son dibujos, no compañeros: nadie es señalado ni comparado en el grupo."),
                   "items": [
                       ("Encierra el boy", [GIRL, BOY, GLASSES], 2),
                       ("Encierra la girl", [GIRL, TALL, CURLY], 1),
                       ("Encierra el tall", [SHORT, TALL, BOY], 2),
                       ("Encierra el short", [TALL, GLASSES, SHORT], 3),
                       ("Encierra el curly hair", [CURLY, GIRL, TALL], 1),
                       ("Encierra los glasses", [BOY, SHORT, GLASSES], 3),
                   ],
                   "hacer": "El niño señala en un dibujo de personajes a tres personajes que usted describe en inglés (por ejemplo: a girl, tall; a boy with glasses; curly hair).",
                   "observar": ["1 · a girl, tall", "2 · a boy with glasses", "3 · curly hair"],
                   "sinProyector": SIN},
        "caritas": [("¿Puedo describir a un amigo?", "iconos/1f9d1.svg"), ("¿Hablé con respeto de cómo es cada uno?", "iconos/1f917.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos palabras para describir a un amigo: boy, girl, tall, short, curly hair y glasses. Las usamos para decir cómo es alguien, siempre con respeto.",
                 "palabras": [("girl", "iconos/1f467.svg", "niña", "guerl"), ("tall", "iconos/1f9cd.svg", "alto", "tol"), ("glasses", "iconos/1f453.svg", "gafas", "glásis")],
                 "invitacion": "mirando una foto de la familia, diga \"This is my mom. She is tall\". Pídale que describa a alguien con una palabra; si responde en español, repita la palabra en inglés. Recuerden: describir es mirar con cariño."},
    },
    # ------------------------------------------------------------------ 4. Respeto
    {
        "id": "respeto", "unidad": "p2", "territorio": "Postal, periodo 2 · Plaza de los Amigos", "nombre": "Be kind",
        "titulo": "Help, share, be kind, laugh; I like, I don't like",
        "objetivo": "que el niño reconozca de oído help, share, be kind y laugh, siga las órdenes Be kind y Don't laugh at your friends y diga I like o I don't like para un gusto, respetando a los demás.",
        "palabras": [
            ("help", "iconos/1f91d.svg", "Dos manos que se dan la mano", "ayudar", "jelp"),
            ("share", "iconos/1f381.svg", "Un regalo para compartir", "compartir", "sher"),
            ("be kind", "iconos/1f917.svg", "Una cara que abraza", "ser amable", "bi káind"),
            ("laugh", "iconos/1f602.svg", "Una cara que ríe", "reírse", "laf"),
            ("I like", "iconos/1f44d.svg", "Un pulgar arriba", "me gusta", "ái láik"),
            ("I don't like", "iconos/1f44e.svg", "Un pulgar abajo", "no me gusta", "ái dóunt láik"),
        ],
        "frases": [
            "\"**Be kind** to your friends.\" con la mano en el corazón; los niños la imitan.",
            "\"**Don't laugh** at your friends.\" con el dedo en los labios; es una regla del salón.",
            "\"I **like** apples. I **don't like** lettuce.\" Con el pulgar arriba o abajo; el niño levanta el suyo.",
            "\"We are different, but we **respect** others.\" Frase del cartel del curso, que se dice en coro.",
        ],
        "errores": [
            ("Dice \"I don't like\" para burlarse de alguien", "Usa la frase para rechazar a una persona", "Frene con calma: \"I don't like **apples**; I like my **friends**\". La frase es para cosas, no para personas."),
            ("Confunde laugh con like", "Suenan largas y parecidas", "Muestre cada una con su cara y su gesto, una al lado de la otra."),
            ("Se ríe cuando alguien se equivoca", "No sabe cómo reaccionar", "Pida la señal de calma y diga \"be kind\". Modele la risa amable con el que se equivocó."),
            ("No quiere compartir", "Siente que le quitan algo", "No lo obligue: use un material de todos y diga \"we share\". Marque colaborar cuando comparta."),
            ("Dice \"don't like\" sin el I", "Omite el sujeto, como en español", "No corrija: repita usted \"**I** don't like\" despacio y siga."),
        ],
        "entorno": [
            "El salón de clases: los acuerdos de convivencia que ya conocen.",
            "La tienda escolar y el patio: compartir la merienda y el balón.",
            "La casa: ayudar con los platos, con el hermano pequeño, con la mesa.",
            "La calle de Los Patios: saludar con amabilidad al vecino y al tendero.",
        ],
        "viene": "las emociones de transición (happy, sad, tired) con \"How are you?\" y \"My friends\" de este mismo periodo: sabe nombrar cómo se siente y cómo es el compañero, ahora decide qué hace para cuidar al otro.",
        "prepara": "el periodo 2 de segundo, tema de derechos: I have the right to education, I can play, y los compañeros y el profesor (classmates, teacher).",
        "misiones": {},
        "juegosAula": [
            "**Be kind, don't laugh:** el docente hace una situación (un niño se cae) y el grupo muestra con el cuerpo qué hace: help o laugh.",
            "**Simon says del respeto:** \"Simon says: help your friend\", \"share your pencil\" (sin eliminar a nadie).",
            "**Mi cartel We are different:** cada niño dibuja algo que le gusta; todos los dibujos se pegan en un cartel del curso.",
        ],
        "laminas": "Una lámina por palabra. Antes de mostrarla, el docente hace una pequeña escena con dos títeres o dos niños voluntarios; todos la miran y luego ven la lámina.",
        "clases": clases("Clase 1: ayudar y compartir", "Clase 2: respetar y el reto",
                         "\"Hello, friends!\" y cada niño le da la mano a un compañero diciendo \"Be kind\".",
                         "Escenas con títeres: uno se cae y el otro ayuda (help). Luego reparten un material entre todos (share).",
                         "Dos títeres y un material para repartir",
                         "Muestre help, share, be kind y laugh con una escena; los niños señalan la lámina que corresponde.",
                         "Láminas impresas o escenas con dos títeres",
                         "What do I do?", "Solo quien quiere: decir help o share en coro mientras se da la mano a un compañero.", "Títeres",
                         "\"Be kind, help, share\" con el cuerpo: manos abiertas, corazón, compartir.",
                         "\"Be kind\" o \"What do I do?\" para todo el grupo: los niños señalan la acción que ayuda.",
                         "Tarjetas con escenas en el tablero",
                         ("I like", "Ficha 2, lápices de colores"),
                         "Pida a algunos niños que muestren con el cuerpo help, share y be kind y marque.", "Lista de cotejo del reto"),
        "fichas": [
            oir("What do I do?", [HELP, SHARE, KIND, LAUGH, LIKE, DONTLIKE], [1, 4, 0, 5, 2, 3]),
            {"titulo": "I like", "consigna": "Dibuja algo que te gusta y algo que no te gusta", "iconos": ["iconos/270f.svg", "iconos/1f44d.svg"],
             "imagenes": [{"columnas": 2, "items": [LIKE, DONTLIKE], "etiquetas": True}],
             "guion": "\"Aquí hay dos pulgares. Al lado del pulgar arriba dibujen algo que les gusta; al lado del pulgar abajo, algo que no les gusta. Se lo muestran a su pareja.\" Diga \"I like…\" y \"I don't like…\" con un ejemplo; el niño repite solo si quiere.",
             "clave": "Vale cualquier dibujo, siempre con cosas, no con personas. Si el niño dice \"I like…\" o \"I don't like…\", marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "I like…", "consigna": "Dile a tu compañero algo que te gusta y algo que no te gusta, o muéstralo.", "iconos": ["iconos/1f44d.svg", "iconos/1f91d.svg"],
                  "frases": ["\"I like bananas.\"", "\"I don't like lettuce.\"", "\"Be kind!\""],
                  "turnos": "A dice (o muestra) algo que le gusta y algo que no. B responde con el pulgar arriba o abajo o con la frase. Cambian. Si A no quiere hablar, solo muestra el dibujo.",
                  "docente": "Escuche sin interrumpir. Si oye \"me gusta\", responda \"yes, I **like**\" y siga. Cuide que las frases sean sobre cosas, no sobre compañeros. Marca participar, pronunciar y colaborar."},
        "prueba": {"intro": intro("Las imágenes muestran acciones, no a compañeros: nadie es señalado."),
                   "items": [
                       ("Encierra el help", [HELP, LAUGH, SHARE], 1),
                       ("Encierra el share", [KIND, SHARE, HELP], 2),
                       ("Encierra el be kind", [LAUGH, SHARE, KIND], 3),
                       ("Encierra el laugh", [LAUGH, KIND, HELP], 1),
                       ("Encierra el I like", [DONTLIKE, LIKE, SHARE], 2),
                       ("Encierra el I don't like", [KIND, LIKE, DONTLIKE], 3),
                   ],
                   "hacer": "Con su cuerpo, el niño responde tres órdenes que usted dice (por ejemplo: help your friend, share, be kind).",
                   "observar": ["1 · help your friend", "2 · share", "3 · be kind"],
                   "sinProyector": SIN},
        "caritas": [("¿Ayudé y compartí en la clase?", "iconos/1f91d.svg"), ("¿Fui amable con todos?", "iconos/1f917.svg"), ("¿Me animé a decir lo que me gusta?", "iconos/1f44d.svg")],
        "casa": {"vimos": "Aprendimos help, share, be kind y laugh, y a decir I like o I don't like sobre las cosas. Practicamos ayudar, compartir y reírnos con los demás, nunca de los demás.",
                 "palabras": [("help", "iconos/1f91d.svg", "ayudar", "jelp"), ("share", "iconos/1f381.svg", "compartir", "sher"), ("be kind", "iconos/1f917.svg", "ser amable", "bi káind")],
                 "invitacion": "al ayudar en la casa, digan \"help\" y \"share\" con el niño. Pregúntele \"¿qué te gusta?\" y diga \"I like…\" con él; si responde en español, repita la frase en inglés."},
    },
    # ====================================================================== PERIODO 3 · Patio de la Escuela
    # ------------------------------------------------------------------ 5. Mi salón
    {
        "id": "salon", "unidad": "p3", "territorio": "Postal, periodo 3 · Patio de la Escuela", "nombre": "My classroom",
        "titulo": "Chair, book, notebook, pencil, pen, classroom; in, on, under",
        "objetivo": "que el niño reconozca de oído seis objetos del salón, ubique algo con in, on y under y diga There is a book on the desk con un modelo, cuidando su salón.",
        "palabras": [
            ("chair", "iconos/1fa91.svg", "Una silla", "silla", "cher"),
            ("book", "iconos/1f4d6.svg", "Un libro abierto", "libro", "buk"),
            ("notebook", "iconos/1f4d3.svg", "Un cuaderno", "cuaderno", "nóutbuk"),
            ("pencil", "iconos/270f.svg", "Un lápiz", "lápiz", "pénsil"),
            ("pen", "iconos/1f58a.svg", "Un esfero", "esfero", "pen"),
            ("classroom", "iconos/1f3eb.svg", "Una escuela", "salón de clase", "klásrum"),
        ],
        "frases": [
            "\"The **book** is **on** the **chair**.\" con un libro real sobre una silla.",
            "\"The **pencil** is **under** the **notebook**.\" El niño señala o mueve el lápiz.",
            "\"**There is** a **pen** **in** my bag.\" El docente la dice y muestra el esfero en el bolso.",
            "\"**There are** two **books** on the **desk**.\" y los niños cuentan en voz baja; números 30 a 50 con las decenas del tablero.",
        ],
        "errores": [
            ("Dice \"is\" sin \"there\"", "En español \"hay\" va solo", "No corrija: repita usted \"**there** is a book\" y siga."),
            ("Confunde on y under", "Ambas preposiciones se parecen en el dibujo", "Use un objeto real y una silla: sobre es encima, bajo es debajo. Haga el movimiento con él."),
            ("Dice \"cuaderno\" y no notebook", "Entiende y aún no usa la palabra", "Acepte y complete: \"sí, **notebook**\"."),
            ("Dice \"pencil\" como \"pensil\"", "Sonidos del español", "No corrija: repita usted despacio la palabra."),
            ("Se confunde con there is y there are", "Aún no distingue uno de varios", "Muestre uno y luego dos objetos: uno es is, varios es are. Modele sin pedir que lo repita."),
        ],
        "entorno": [
            "El salón de clase: las sillas, los libros, los cuadernos, los lápices de todos los días.",
            "El bolso o la maleta: lo que cada niño trae y cómo lo guarda.",
            "El pupitre de cada niño: lo que está encima, debajo y dentro.",
            "La biblioteca del colegio y el rincón de lectura del salón.",
        ],
        "viene": "las órdenes del salón de transición periodo 2 (stand up, sit down, color, listen) y los lugares del colegio de transición periodo 3 (classroom, patio, office); ahora nombra objetos y dice dónde están.",
        "prepara": "el periodo 2 de segundo, tema de información personal: classmates, teacher y principal, y los lugares del colegio para decir dónde estudia y qué hace.",
        "misiones": {},
        "juegosAula": [
            "**¿Dónde está?** el docente esconde un objeto y dice \"it is **under** the book\"; los niños lo encuentran sin decir nada.",
            "**Simon says del salón:** \"Simon says: put your pencil **on** the notebook\", \"**under** the chair\" (sin eliminar a nadie).",
            "**El salón en el tablero:** el grupo dibuja un salón y el docente agrega un objeto a la vez diciendo \"there is a…\".",
        ],
        "laminas": "Una lámina por objeto. Antes de mostrarla, el docente toma un objeto real del salón, lo nombra y lo ubica con in, on o under; luego se muestra la lámina.",
        "clases": clases("Clase 1: objetos y lugares del salón", "Clase 2: dónde está y el reto",
                         "\"Hello, class!\" y cada niño levanta su lápiz y su cuaderno cuando el docente los nombra.",
                         "El docente ubica objetos del salón con on, in, under y los niños los mueven con las manos. Luego buscan \"a pencil\", \"a book\" en su bolso.",
                         "Objetos reales del salón",
                         "Muestre las seis palabras con el objeto real al lado; los niños los señalan y los ubican con el cuerpo.",
                         "Láminas impresas o los objetos reales",
                         "Where is it?", "Solo quien quiere: decir el objeto o dónde está, en pareja.", "Objetos del salón",
                         "\"Show me a pencil\", \"touch your notebook\"; luego \"on\" y \"under\" con un objeto.",
                         "\"Where is it?\" o \"Classroom\" para todo el grupo: los niños señalan el objeto que oyen.",
                         "Un objeto escondido en el salón: el grupo lo busca con la pista del docente",
                         ("Draw my desk", "Ficha 2, lápices"),
                         "Pida a algunos niños que ubiquen un objeto con on, in y under y marque.", "Lista de cotejo del reto"),
        "fichas": [
            oir("Which one?", [BOOK, PEN, CHAIR, PENCIL, NOTEBOOK, CLASSROOM], [3, 1, 4, 0, 5, 2]),
            {"titulo": "Draw my desk", "consigna": "Dibuja dónde guardas tu lápiz y tu libro", "iconos": ["iconos/270f.svg", "iconos/1f4d6.svg"],
             "imagenes": [{"columnas": 3, "items": [BOOK, PENCIL, NOTEBOOK], "etiquetas": True}],
             "guion": "\"Dibujen su mesa y pongan un libro encima, un lápiz debajo del libro y un cuaderno dentro de su bolso. Se lo muestran a su pareja.\" Diga \"on\", \"under\" e \"in\" con objetos reales; el niño repite solo si quiere.",
             "clave": "Vale cualquier dibujo con el libro sobre la mesa, el lápiz debajo del libro y el cuaderno en el bolso. Si dice on, in o under, marque pronunciar."},
        ],
        "decir": {"titulo": "There is a…", "consigna": "Dile a tu compañero dónde está un objeto, o muéstralo.", "iconos": ["iconos/1f4d6.svg", "iconos/1f91d.svg"],
                  "frases": ["\"There is a book on the chair.\"", "\"The pencil is under the notebook.\"", "\"There are two pens.\""],
                  "turnos": "A ubica un objeto y dice (o susurra) la frase. B lo señala o dice si es on, in o under. Cambian. Si A no quiere hablar, solo ubica el objeto.",
                  "docente": "Escuche sin interrumpir. Si oye \"el lápiz está debajo\", responda \"yes, **under**\" y siga. Marca participar, pronunciar y colaborar."},
        "prueba": {"intro": intro(),
                   "items": [
                       ("Encierra el chair", [BOOK, CHAIR, PEN], 2),
                       ("Encierra el book", [BOOK, PENCIL, CHAIR], 1),
                       ("Encierra el notebook", [PEN, CHAIR, NOTEBOOK], 3),
                       ("Encierra el pencil", [PENCIL, BOOK, NOTEBOOK], 1),
                       ("Encierra el pen", [NOTEBOOK, PEN, CHAIR], 2),
                       ("Encierra el classroom", [PEN, BOOK, CLASSROOM], 3),
                   ],
                   "hacer": "El niño pone un lápiz on, in y under una caja o un libro cuando usted lo dice en inglés (por ejemplo: pencil on the box, pencil in the box, pencil under the box).",
                   "observar": ["1 · on", "2 · in", "3 · under"],
                   "sinProyector": SIN},
        "caritas": [("¿Conozco los objetos de mi salón en inglés?", "iconos/1f4d6.svg"), ("¿Sé dónde está algo: in, on, under?", "iconos/270f.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos objetos del salón en inglés (chair, book, notebook, pencil, pen) y a decir dónde están con in, on y under. Los ubicamos con objetos reales.",
                 "palabras": [("book", "iconos/1f4d6.svg", "libro", "buk"), ("pencil", "iconos/270f.svg", "lápiz", "pénsil"), ("chair", "iconos/1fa91.svg", "silla", "cher")],
                 "invitacion": "al guardar la maleta, diga \"the book is **in** the bag\" y pídale que ponga el lápiz \"on\" o \"under\" algo. Si responde en español, repita la palabra en inglés y siga."},
    },
    # ------------------------------------------------------------------ 6. Cuido mi escuela
    {
        "id": "cuidado", "unidad": "p3", "territorio": "Postal, periodo 3 · Patio de la Escuela", "nombre": "Keep it clean",
        "titulo": "Garbage can, paper, recycle, clean, library, patio",
        "objetivo": "que el niño reconozca de oído seis palabras del cuidado de la escuela, siga las órdenes Pick up the paper y Throw it in the garbage can y diga Keep your classroom clean si quiere.",
        "palabras": [
            ("garbage can", "iconos/1f5d1.svg", "Una caneca de basura", "caneca de la basura", "gárbich kan"),
            ("paper", "iconos/1f4c4.svg", "Una hoja de papel", "papel", "péiper"),
            ("recycle", "iconos/267b.svg", "El símbolo de reciclar", "reciclar", "risáikol"),
            ("clean", "iconos/1f9f9.svg", "Una escoba", "limpio", "klin"),
            ("library", "iconos/1f4da.svg", "Unos libros", "biblioteca", "láibrari"),
            ("patio", "iconos/1f333.svg", "Un árbol del patio", "patio", "pátio"),
        ],
        "frases": [
            "\"**Pick up** the **paper**.\" El niño recoge un papel del suelo.",
            "\"**Throw** it in the **garbage can**.\" El niño lo lleva a la caneca.",
            "\"**Keep** your **classroom clean**.\" Frase del cartel del salón, dicha en coro.",
            "\"**Don't throw** garbage on the floor.\" con el gesto de no; frase de norma. Los números 30 a 50 se cuentan con las hojas recogidas.",
        ],
        "errores": [
            ("Dice \"throw\" como \"tro\"", "Sonido th que no existe en español", "No corrija: repita usted con la lengua entre los dientes, sin exigir."),
            ("Confunde recycle y clean", "Ambas se asocian con basura", "Muestre cada una con su gesto: recycle es separar; clean es barrer."),
            ("Tira el papel donde no es", "Aún no relaciona la orden con la norma", "Haga el gesto con él y diga \"garbage can\": modele con un papel real."),
            ("Dice \"don't\" sin el verbo", "Omite el verbo, como en español", "No corrija: repita usted \"don't **throw** garbage\", despacio."),
            ("Se distrae con la basura real", "Le interesa tocar los materiales", "Use hojas de papel limpias y una caneca de cartón; reserve la basura real para el recorrido final."),
        ],
        "entorno": [
            "El patio y la cancha: recoger el papel del recreo.",
            "La biblioteca del colegio: cuidar los libros y mantenerla limpia.",
            "La caneca del salón: la de reciclar y la de la basura común.",
            "El barrio de Los Patios: la jornada de aseo y el camión que recoge la basura.",
        ],
        "viene": "las órdenes de cuidado de transición periodo 3 (Pick up the trash, Throw garbage in the can) y el patio y el playground de transición; ahora el niño nombra los lugares y dice una norma completa.",
        "prepara": "el periodo 3 de segundo, tema de biodiversidad: Take care of animals y They shouldn't live in houses; el cuidado del salón se vuelve cuidado de los seres vivos.",
        "misiones": {},
        "juegosAula": [
            "**Pick up the paper:** el docente esparce hojas de papel en el piso; los niños las recogen y las llevan a la caneca diciendo \"paper\".",
            "**Simon says del cuidado:** \"Simon says: pick up the paper\", \"throw it\", \"keep it clean\" (sin eliminar a nadie).",
            "**Mi cartel de normas:** cada niño dibuja una norma (\"Don't throw garbage\") y se pega en el salón.",
        ],
        "laminas": "Una lámina por palabra. Antes de mostrarla, el docente hace el gesto o muestra un papel y una caneca reales; todos lo imitan y luego miran la lámina.",
        "clases": clases("Clase 1: recoger y botar", "Clase 2: cuidar el patio y el reto",
                         "\"Hello!\" y el grupo hace \"Keep it clean\" con un movimiento de escoba.",
                         "El docente esparce papeles; los niños los recogen y los llevan a la caneca cuando oyen \"pick up\" y \"throw\".",
                         "Hojas de papel limpias y una caneca",
                         "Muestre garbage can, paper, recycle y clean con su gesto o con el objeto real; los niños señalan o hacen el gesto.",
                         "Láminas impresas o los objetos reales",
                         "Where does it go?", "Solo quien quiere: decir paper o garbage can al botar la hoja.", "Hojas y caneca",
                         "\"Pick up, throw, clean\" con el cuerpo y luego más rápido.",
                         "\"Keep it clean\" o \"Where does it go?\" para todo el grupo: los niños señalan dónde va la basura.",
                         "Tarjetas de cosas y dos canecas dibujadas: el grupo dice dónde va cada una",
                         ("Keep it clean", "Ficha 2, lápices"),
                         "Pida a algunos niños que hagan pick up, throw y clean con el cuerpo y marque.", "Lista de cotejo del reto"),
        "fichas": [
            oir("Listen and point", [PAPER, BIN, LIBRARY, CLEAN, PATIO, RECYCLE], [1, 4, 0, 3, 5, 2]),
            {"titulo": "Keep it clean", "consigna": "Tacha lo que va a la caneca y encierra lo que se cuida", "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
             "imagenes": [{"columnas": 3, "items": [PAPER, BIN, RECYCLE, CLEAN, LIBRARY, PATIO], "etiquetas": True}],
             "guion": "\"Miren los dibujos. Cuando diga **paper**, tachen el papel; cuando diga **library** o **patio**, encierren el lugar que cuidamos.\" Uno marca y el otro revisa; luego cambian. Diga cada palabra una vez.",
             "clave": "Papel: tachar · Biblioteca y patio: encerrar · Los demás: sin marca. Vale cualquier marca clara."},
        ],
        "decir": {"titulo": "Keep it clean", "consigna": "Dile a tu compañero qué haces para cuidar el salón, o muéstralo.", "iconos": ["iconos/1f5d1.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Pick up the paper.\"", "\"Keep your classroom clean.\"", "\"Don't throw garbage on the floor.\""],
                  "turnos": "A dice (o susurra) una norma mientras la hace con el cuerpo. B la repite o la señala. Cambian. Si A no quiere hablar, solo hace el gesto.",
                  "docente": "Escuche sin interrumpir. Si oye \"recoge el papel\", responda \"yes, **pick up** the paper\" y siga. Marca participar, pronunciar y colaborar."},
        "prueba": {"intro": intro(),
                   "items": [
                       ("Encierra el garbage can", [PAPER, BIN, CLEAN], 2),
                       ("Encierra el paper", [PAPER, RECYCLE, LIBRARY], 1),
                       ("Encierra el recycle", [BIN, PATIO, RECYCLE], 3),
                       ("Encierra el clean", [CLEAN, LIBRARY, PAPER], 1),
                       ("Encierra el library", [PATIO, LIBRARY, BIN], 2),
                       ("Encierra el patio", [RECYCLE, CLEAN, PATIO], 3),
                   ],
                   "hacer": "El niño hace tres órdenes que usted dice en inglés (por ejemplo: pick up the paper, throw it in the garbage can, keep it clean).",
                   "observar": ["1 · pick up the paper", "2 · throw it in the garbage can", "3 · keep it clean"],
                   "sinProyector": SIN},
        "caritas": [("¿Entiendo las órdenes de cuidar mi escuela?", "iconos/1f5d1.svg"), ("¿Boté la basura donde es?", "iconos/267b.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos palabras del cuidado de la escuela: garbage can, paper, recycle, clean, library y patio. Recogimos papeles y dijimos normas como Keep your classroom clean.",
                 "palabras": [("paper", "iconos/1f4c4.svg", "papel", "péiper"), ("recycle", "iconos/267b.svg", "reciclar", "risáikol"), ("clean", "iconos/1f9f9.svg", "limpio", "klin")],
                 "invitacion": "al recoger la casa, digan \"pick up the paper\" y \"throw it in the garbage can\". Pídale que le muestre dónde va el papel; si responde en español, repita la palabra en inglés."},
    },
    # ====================================================================== PERIODO 4 · Casa de las Luces
    # ------------------------------------------------------------------ 7. Mi casa
    {
        "id": "hogar", "unidad": "p4", "territorio": "Postal, periodo 4 · Casa de las Luces", "nombre": "My house",
        "titulo": "Bed, sofa, TV, radio, shower, lights; There is a… in my…",
        "objetivo": "que el niño reconozca de oído seis objetos de la casa, diga There is a bed in my bedroom con un modelo y señale dónde están, valorando su casa.",
        "palabras": [
            ("bed", "iconos/1f6cf.svg", "Una cama", "cama", "bed"),
            ("sofa", "iconos/1f6cb.svg", "Un sofá", "sofá", "sóufa"),
            ("TV", "iconos/1f4fa.svg", "Un televisor", "televisor", "ti-ví"),
            ("radio", "iconos/1f4fb.svg", "Una radio", "radio", "réidio"),
            ("shower", "iconos/1f6bf.svg", "Una ducha", "ducha", "sháuer"),
            ("lights", "iconos/1f4a1.svg", "Un bombillo", "luces", "láits"),
        ],
        "frases": [
            "\"**There is** a **bed** in my bedroom.\" El docente la dice y señala el dibujo; el niño repite si quiere.",
            "\"**There is** a **sofa** in the living room.\" con una casa dibujada y el sofá pegado.",
            "\"**There are** two **lights** in the kitchen.\" Los niños cuentan en voz baja los bombillos; números 50 a 70 con decenas.",
            "\"Where is the **TV**? It's in the **living room**.\" y el niño lo señala en una casa dibujada.",
        ],
        "errores": [
            ("Dice \"there is\" para varios objetos", "Aún no distingue uno de varios", "Muestre uno y luego varios: uno es is, varios es are. Modele sin pedir que lo repita."),
            ("Dice \"TV\" como \"tebe\"", "Pronuncia las letras con sonidos del español", "No corrija: repita usted despacio \"ti-ví\" y siga."),
            ("Confunde sofa y bed", "Ambos son muebles para sentarse o acostarse", "Muestre la acción: acostarse es bed; sentarse con la familia es sofa."),
            ("Dice \"shower\" como \"chauer\"", "Sonido sh que no existe en español", "No corrija: repita usted despacio la palabra."),
            ("Nombra la parte de la casa en español", "Aún no usa living room o bedroom", "Acepte y complete: \"sí, **bedroom**\"; si la dice en español, ya la entendió."),
        ],
        "entorno": [
            "La casa de cada niño: la cama, el sofá, la radio, el televisor.",
            "La habitación donde duerme y la sala donde se reúne la familia.",
            "El barrio de Los Patios: casas distintas, grandes y pequeñas.",
            "La cocina, donde hay luces, el agua y la estufa.",
        ],
        "viene": "las partes de la casa de transición periodo 3 (living room, kitchen, bedroom, bathroom) y el tema \"My classroom\" (There is a book on the desk); ahora usa la misma frase para la casa.",
        "prepara": "el periodo 3 de segundo, tema de biodiversidad: los hábitats de los animales (forest, river, house) y la frase Parrots live in the forest, que usa el mismo There is / There are.",
        "misiones": {},
        "juegosAula": [
            "**¿Dónde está?** el docente dibuja una casa en el tablero y dice \"there is a bed in the bedroom\"; los niños la señalan.",
            "**Simon says de la casa:** \"Simon says: sit on the sofa\", \"lie on the bed\" (sin eliminar a nadie).",
            "**Mi casa dibujada:** cada niño dibuja su casa con dos objetos y se la muestra a su pareja.",
        ],
        "laminas": "Una lámina por objeto. Antes de mostrarla, el docente hace el gesto (acostarse, sentarse, prender el bombillo); todos lo imitan y luego miran la lámina.",
        "clases": clases("Clase 1: los objetos de la casa", "Clase 2: mi casa y el reto",
                         "\"Hello, family!\" y cada niño dice el nombre de un objeto de su casa con un gesto.",
                         "El docente dibuja una casa y pega los objetos; los niños los señalan al oír su nombre y hacen la acción (sentarse, acostarse).",
                         "Una casa dibujada en el tablero y tarjetas de objetos",
                         "Muestre bed, sofa, TV, radio, shower y lights con el gesto; los niños señalan el objeto y lo ubican en la casa.",
                         "Láminas impresas o tarjetas pegadas en la casa del tablero",
                         "My house", "Solo quien quiere: decir There is a… en pareja con su dibujo.", "Casa dibujada",
                         "\"Sit on the sofa\", \"lie on the bed\", \"turn on the lights\" con el cuerpo.",
                         "\"My house\" o \"Where is it?\" para todo el grupo: los niños señalan el objeto en la casa.",
                         "Una casa dibujada en el tablero: un niño señala el objeto que el grupo dice",
                         ("Draw my bedroom", "Ficha 2, lápices de colores"),
                         "Pida a algunos niños que señalen tres objetos de la casa y marque.", "Lista de cotejo del reto"),
        "fichas": [
            oir("Which one?", [TV, BED, SOFA, LIGHTS, RADIO, SHOWER], [4, 1, 5, 0, 3, 2]),
            {"titulo": "Draw my bedroom", "consigna": "Dibuja tu cuarto con una cama y una luz", "iconos": ["iconos/270f.svg", "iconos/1f6cf.svg"],
             "imagenes": [{"columnas": 3, "items": [BED, LIGHTS, SOFA], "etiquetas": True}],
             "guion": "\"Dibujen su cuarto: pongan una cama y una luz. Si quieren, agreguen un sofá o una radio. Se lo muestran a su pareja.\" Diga \"There is a bed in my bedroom\" con un ejemplo; el niño repite solo si quiere.",
             "clave": "Vale cualquier dibujo con una cama y una luz. Si el niño dice \"There is a…\" o el nombre de un objeto, marque pronunciar; si no, no pasa nada."},
        ],
        "decir": {"titulo": "There is a…", "consigna": "Dile a tu compañero qué hay en tu casa, o muéstralo en tu dibujo.", "iconos": ["iconos/1f3e0.svg", "iconos/1f91d.svg"],
                  "frases": ["\"There is a bed in my bedroom.\"", "\"There is a TV in the living room.\"", "\"There are two lights.\""],
                  "turnos": "A muestra su dibujo y dice (o susurra) qué hay. B repite si quiere o señala el objeto. Cambian. Si A no quiere hablar, solo muestra el dibujo.",
                  "docente": "Escuche sin interrumpir. Si oye \"hay una cama\", responda \"yes, there is a **bed**\" y siga. Marca participar, pronunciar y colaborar."},
        "prueba": {"intro": intro(),
                   "items": [
                       ("Encierra el bed", [SOFA, BED, TV], 2),
                       ("Encierra el sofa", [SOFA, RADIO, BED], 1),
                       ("Encierra el TV", [LIGHTS, RADIO, TV], 3),
                       ("Encierra el radio", [RADIO, TV, SHOWER], 1),
                       ("Encierra el shower", [BED, SHOWER, LIGHTS], 2),
                       ("Encierra los lights", [SOFA, TV, LIGHTS], 3),
                   ],
                   "hacer": "El niño señala en una casa dibujada tres objetos que usted dice en inglés (por ejemplo: bed, TV, lights).",
                   "observar": ["1 · bed", "2 · TV", "3 · lights"],
                   "sinProyector": SIN},
        "caritas": [("¿Conozco los objetos de mi casa en inglés?", "iconos/1f6cf.svg"), ("¿Dije qué hay en mi cuarto?", "iconos/1f3e0.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos objetos de la casa en inglés: bed, sofa, TV, radio, shower y lights, y la frase There is a bed in my bedroom. Los ubicamos en una casa dibujada.",
                 "palabras": [("bed", "iconos/1f6cf.svg", "cama", "bed"), ("sofa", "iconos/1f6cb.svg", "sofá", "sóufa"), ("lights", "iconos/1f4a1.svg", "luces", "láits")],
                 "invitacion": "al recorrer la casa, diga \"there is a bed\" o \"there is a TV\" al verlos. Pídale que señale un objeto y lo nombre; si responde en español, repita la palabra en inglés y siga."},
    },
    # ------------------------------------------------------------------ 8. Ahorro en casa
    {
        "id": "ahorro", "unidad": "p4", "territorio": "Postal, periodo 4 · Casa de las Luces", "nombre": "Save water, save energy",
        "titulo": "Turn on, turn off, close, tap, lights, save water",
        "objetivo": "que el niño reconozca de oído turn on, turn off y close, haga las órdenes Turn off the lights y Close the tap y diga una lista de cosas para ahorrar en casa, con su familia.",
        "palabras": [
            ("turn on", "iconos/1f7e2.svg", "Un círculo verde de encendido", "prender", "tern on"),
            ("turn off", "iconos/26ab.svg", "Un círculo negro de apagado", "apagar", "tern of"),
            ("lights", "iconos/1f4a1.svg", "Un bombillo", "luces", "láits"),
            ("tap", "iconos/1f6b0.svg", "Una llave del agua", "llave del agua", "tap"),
            ("close", "iconos/1f512.svg", "Un candado cerrado", "cerrar", "klous"),
            ("save water", "iconos/1f4a7.svg", "Una gota de agua", "ahorrar agua", "seiv uóter"),
        ],
        "frases": [
            "\"**Turn off** the **lights**.\" El niño simula apagar un interruptor.",
            "\"**Close** the **tap**.\" El niño simula cerrar la llave.",
            "\"**Save water!** **Save energy!**\" en coro, con la mano en la llave y en el interruptor.",
            "\"**Don't leave** the **lights** on.\" con el gesto de no; frase de norma. Se cuentan hasta 70 las luces de un dibujo de la casa.",
        ],
        "errores": [
            ("Confunde turn on y turn off", "Ambas empiezan con turn y son opuestas", "Haga el gesto con el interruptor: on es prender, off es apagar. Repita lento."),
            ("Dice \"cerrar\" para turn off", "Mezcla las acciones", "Acepte y complete: \"sí, **turn off** the lights; **close** the tap\"."),
            ("Dice \"tap\" como \"tab\"", "Pronuncia la p sin soplo", "No corrija: repita usted despacio y siga."),
            ("Olvida cerrar la llave", "Sigue el juego y no la cierra", "Pregunte \"is it close?\" con el gesto; deje que lo repare sin señalarlo."),
            ("Dice \"save water\" sin acción", "Repite la frase sin hacer", "Pídale que haga el gesto de cerrar la llave mientras la dice."),
        ],
        "entorno": [
            "La casa: el interruptor de la luz y la llave del lavamanos.",
            "El baño: cerrar la llave al cepillarse los dientes.",
            "El colegio: apagar las luces del salón al salir al recreo.",
            "El barrio: el recibo del agua y la luz, y el ahorro de la familia.",
        ],
        "viene": "el tema \"Keep it clean\" (las órdenes de cuidar la escuela) y las partes de la casa de transición periodo 3; ahora las mismas órdenes se usan para cuidar el agua y la luz en casa.",
        "prepara": "el periodo 3 de segundo, tema de biodiversidad: Take care of animals y They shouldn't…, que continúan cuidar el agua y la luz como cuidar la vida.",
        "misiones": {},
        "juegosAula": [
            "**Detectives del ahorro:** el docente muestra un dibujo de una casa con una luz prendida y la llave abierta; los niños dicen o muestran qué hay que apagar y cerrar.",
            "**Simon says del ahorro:** \"Simon says: turn off the lights\", \"close the tap\" (sin eliminar a nadie).",
            "**Mi cartel de ahorro:** cada niño dibuja una cosa que apaga o cierra en casa y se pega en el salón.",
        ],
        "laminas": "Una lámina por palabra. Antes de mostrarla, el docente hace el gesto o usa un interruptor y una llave de cartón; todos lo imitan y luego miran la lámina.",
        "clases": clases("Clase 1: prender, apagar y cerrar", "Clase 2: ahorro en casa y el reto",
                         "\"Hello, family!\" y el grupo hace el gesto de apagar la luz y cerrar la llave.",
                         "El docente da órdenes: \"turn on the lights\", \"turn off\", \"close the tap\"; los niños las hacen con un interruptor y una llave de cartón.",
                         "Interruptor y llave de cartón",
                         "Muestre las seis palabras con su gesto o el objeto de cartón; los niños señalan la que oyen.",
                         "Láminas impresas o el interruptor y la llave de cartón",
                         "Save water", "Solo quien quiere: decir turn off o close al hacer la acción.", "Interruptor y llave de cartón",
                         "\"Turn on, turn off, close\" cada vez más rápido.",
                         "\"Save water\" o \"Turn off\" para todo el grupo: los niños señalan qué hay que apagar o cerrar.",
                         "Dibujos de una casa en el tablero: el grupo dice qué apagar",
                         ("Home detectives", "Ficha 2, lápices"),
                         "Pida a algunos niños que hagan turn off the lights, close the tap y save water y marque.", "Lista de cotejo del reto"),
        "fichas": [
            oir("Listen and point", [TAP, TURNOFF, CLOSE, LIGHTS, TURNON, SAVEWATER], [1, 3, 5, 0, 4, 2]),
            {"titulo": "Home detectives", "consigna": "Tacha lo que se queda prendido y encierra lo que ahorra", "iconos": ["iconos/1f50d.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 3, "items": [LIGHTS, TAP, TURNOFF, CLOSE, TURNON, SAVEWATER], "etiquetas": True}],
             "guion": "\"Miren los dibujos. Cuando diga **turn off**, encierren el apagado; cuando diga **turn on**, tachen el prendido. Luego digan en voz baja la palabra.\" Uno marca y el otro revisa; luego cambian.",
             "clave": "turn off: encerrar · turn on: tachar · los demás: sin marca. Vale cualquier marca clara; se busca que escuche la diferencia."},
        ],
        "decir": {"titulo": "Save water!", "consigna": "Dile a tu compañero una cosa que haces para ahorrar en casa, o muéstrala.", "iconos": ["iconos/1f4a7.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Turn off the lights.\"", "\"Close the tap.\"", "\"Save water!\""],
                  "turnos": "A hace el gesto y dice (o susurra) una frase de ahorro. B la repite si quiere o la señala. Cambian. Si A no quiere hablar, solo hace el gesto.",
                  "docente": "Escuche sin interrumpir. Si oye \"apago la luz\", responda \"yes, **turn off** the lights\" y siga. Marca participar, pronunciar y colaborar."},
        "prueba": {"intro": intro(),
                   "items": [
                       ("Encierra el turn on", [TURNOFF, TURNON, LIGHTS], 2),
                       ("Encierra el turn off", [TURNOFF, TURNON, TAP], 1),
                       ("Encierra los lights", [TAP, CLOSE, LIGHTS], 3),
                       ("Encierra el tap", [TAP, SAVEWATER, LIGHTS], 1),
                       ("Encierra el close", [TURNON, CLOSE, TAP], 2),
                       ("Encierra el save water", [CLOSE, LIGHTS, SAVEWATER], 3),
                   ],
                   "hacer": "Con un interruptor y una llave de cartón, el niño hace tres órdenes que usted dice en inglés (por ejemplo: turn off the lights, close the tap, turn on the lights).",
                   "observar": ["1 · turn off the lights", "2 · close the tap", "3 · turn on the lights"],
                   "sinProyector": SIN},
        "caritas": [("¿Entiendo turn on y turn off?", "iconos/1f4a1.svg"), ("¿Ahorro agua y luz en casa?", "iconos/1f4a7.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos a prender, apagar y cerrar en inglés: turn on, turn off y close, y las frases Turn off the lights y Save water! Pensamos cómo ahorrar agua y luz en casa.",
                 "palabras": [("turn off", "iconos/26ab.svg", "apagar", "tern of"), ("tap", "iconos/1f6b0.svg", "llave del agua", "tap"), ("save water", "iconos/1f4a7.svg", "ahorrar agua", "seiv uóter")],
                 "invitacion": "al cepillarse los dientes o salir de un cuarto, digan \"close the tap\" y \"turn off the lights\". Hagan juntos el \"detective del ahorro\": busquen una luz prendida sin necesidad; si responde en español, repita la frase en inglés."},
    },
]
