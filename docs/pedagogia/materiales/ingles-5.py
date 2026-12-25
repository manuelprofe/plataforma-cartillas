# Materiales del docente de Inglés · Quinto · 4 periodos (El cuaderno de Postal).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Palabra: (inglés, imagen, descripción de la imagen, en español, cómo suena para un hispanohablante).
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3], número de la respuesta).
# Canciones y juegos: solo de dominio público (tradicionales) o creados aquí. Borrador para revisión de docentes; nada aquí afirma resultados medidos.
# Nota: aún no existe el pensum de sexto; "prepara" apunta a lo que piden los Estándares de inglés del MEN para sexto (nivel A2) y se ajusta cuando exista.

GUIA = "Postal"
IMAGEN_GUIA = "personajes/postal-saludar.webp"
TERRITORIO = "Postales, quinto"
VOZ_PALABRAS = "en-US"
HORA_TIPO = ("Clase de 45 minutos para quinto: 5 saludo en inglés y ronda · 10 con el cuerpo o con objetos (el niño hace lo que oye) · 10 láminas o juego proyectado (mirar y escuchar) · "
             "10 ficha en parejas (aquí ya se copia o se escribe una palabra o frase corta) · 5 decir, solo si el niño quiere (coro, susurro o títere) · 5 cierre con caritas. "
             "En quinto la lectura ya está más firme, pero el audio y el dibujo siguen primero: el texto acompaña. "
             "El niño oye y entiende antes de hablar: señalar, tocar o moverse ya es responder (Krashen). Nadie habla solo frente al grupo. "
             "Las calcomanías del docente (participar y trabajar con otros) se marcan en la lista impresa del grupo. Nunca se quitan.")

# ---------------------------------------------------------------- imágenes con nombre (imagen, nombre)
WAKEUP = ("iconos/23f0.svg", "wake up"); BATH = ("iconos/1f6c1.svg", "have a bath"); TEETH = ("iconos/1faa5.svg", "brush my teeth")
TIDY = ("iconos/1f9f9.svg", "tidy my room"); PARK = ("iconos/1f333.svg", "go to the park"); SWEEP = ("iconos/1f9f9.svg", "sweep"); HANDS = ("iconos/1f9fc.svg", "wash my hands")
C3 = ("iconos/1f552.svg", "three o'clock"); C330 = ("iconos/1f55e.svg", "half past three"); C6 = ("iconos/1f555.svg", "six o'clock")
C630 = ("iconos/1f561.svg", "half past six"); C7 = ("iconos/1f556.svg", "seven o'clock"); C730 = ("iconos/1f562.svg", "half past seven")
UNCLE = ("iconos/1f468.svg", "uncle"); AUNT = ("iconos/1f469.svg", "aunt"); COUSIN = ("iconos/1f9d2.svg", "cousin")
BESTFRIEND = ("iconos/1f9d1-200d-1f91d-200d-1f9d1.svg", "best friend"); MINE = ("iconos/morral-propio.svg", "mine")
STOPIT = ("iconos/270b.svg", "Stop it!"); SORRY = ("iconos/1f614.svg", "I'm sorry"); EXCUSE = ("iconos/1f64b.svg", "Excuse me"); PLEASE = ("iconos/1f64f.svg", "please")
DONTLIKE = ("iconos/1f645.svg", "I don't like it")
PRETTY = ("iconos/1f338.svg", "pretty"); SLIM = ("iconos/1f9cd.svg", "slim"); CLEVER = ("iconos/1f9e0.svg", "clever"); KIND = ("iconos/1f917.svg", "kind")
RUDE = ("iconos/1f620.svg", "rude"); POLITE = ("iconos/1f642.svg", "polite"); WOMAN = ("iconos/1f469.svg", "woman"); CHILD = ("iconos/1f9d2.svg", "child")
NOTFUNNY = ("iconos/1f612.svg", "That's not funny"); BULLY = ("iconos/1f6ab.svg", "bullying"); INTENTION = ("iconos/1f4ad.svg", "my intention")
RIGHT = ("iconos/2705.svg", "You are right"); FRIENDS = ("iconos/1f91d.svg", "friends"); OPINION = ("iconos/1f4ac.svg", "opinion")
CITY = ("iconos/1f3d9.svg", "city"); TOWN = ("iconos/1f3d8.svg", "town"); COUNTRY = ("iconos/1f33e.svg", "country"); TOURIST = ("iconos/1f9f3.svg", "tourist")
BIG = ("iconos/1f418.svg", "big"); SMALL = ("iconos/1f41c.svg", "small"); CLEAN = ("iconos/2728.svg", "clean"); DIRTY = ("iconos/1f5d1.svg", "dirty")
OLD = ("iconos/1f3db.svg", "old"); MODERN = ("iconos/1f3e2.svg", "modern"); QUIET = ("iconos/1f92b.svg", "quiet"); NOISY = ("iconos/1f4e2.svg", "noisy")
CULTURE = ("iconos/1f3a8.svg", "culture"); RELIGION = ("iconos/26ea.svg", "religion"); FREETIME = ("iconos/1f3ae.svg", "free time"); BEST = ("iconos/1f947.svg", "the best")
TV = ("iconos/1f4fa.svg", "TV"); RADIO = ("iconos/1f4fb.svg", "radio"); NEWSPAPER = ("iconos/1f4f0.svg", "newspaper"); NEWS = ("iconos/1f5de.svg", "news")
DOC = ("iconos/1f3ac.svg", "documentary"); CARTOON = ("iconos/1f42d.svg", "cartoon"); WATCH = ("iconos/1f440.svg", "watch"); LISTEN = ("iconos/1f442.svg", "listen")
ONEDAY = ("iconos/1f4c5.svg", "one day"); THEN = ("iconos/27a1.svg", "then"); FINALLY = ("iconos/1f3c1.svg", "finally"); YOUNGER = ("iconos/1f476.svg", "when I was younger")
WALKED = ("iconos/1f6b6.svg", "walked"); PLAYED = ("iconos/26bd.svg", "played"); COOKED = ("iconos/1f373.svg", "cooked"); USEDTO = ("iconos/abuela-foto.svg", "used to")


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
            "guion": f"\"Voy a decir una palabra o frase en inglés. Entre los dos ponen el dedo en el dibujo. Uno señala y el otro mira; luego cambian.\" Dicte: {palabras}. Cada una dos veces. {guion_extra}".strip(),
            "clave": clave + ". No se califica."}


def item(opciones, resp, frase=None):
    nombre = opciones[resp - 1][1]
    return (frase or f"Encierra: {nombre}", opciones, resp)


def prueba(items, hacer, observar, sinproyector, extra=""):
    intro = ("Cada fila se marca con un dibujo (sol, luna, árbol, estrella, nube, flor), sin número. El docente dice la palabra o la frase en inglés dos veces; "
             "el niño encierra el dibujo.")
    return {"intro": f"{intro} {extra}".strip(), "items": items, "hacer": hacer, "observar": observar, "sinProyector": sinproyector}


def ficha_b(titulo, consigna, items, guion, clave):
    return {"titulo": titulo, "consigna": consigna, "iconos": ["iconos/270f.svg", "iconos/1f91d.svg"],
            "imagenes": [{"columnas": 4, "items": items, "etiquetas": False}], "guion": guion, "clave": clave}


DIAG1A = ("Como es el primer periodo, el reto también sirve de diagnóstico de cuarto: el ítem 6 repasa un verbo de acción de 4.° (periodo 4, I am sweeping y el presente continuo). "
          "Si varios niños no lo reconocen, repase esa palabra con gestos antes de seguir; no se califica.")
DIAG1B = ("Como es el primer periodo, el reto también sirve de diagnóstico de cuarto: el ítem 6 repasa la cortesía de 4.° (periodo 2: please, thank you, excuse me, sorry). "
          "Si varios niños no la reconocen, repase esa expresión con gestos antes de seguir; no se califica.")

TEMAS = [
    # ================================================================== Periodo 1 · Respeto mi cuerpo
    {
        "id": "rutinahora", "unidad": "p1", "territorio": "Postal, periodo 1 · El parque principal de Los Patios",
        "nombre": "My day, my time", "titulo": "Wake up, have a bath, brush my teeth, tidy my room, go to the park; half past, a quarter past, a quarter to",
        "objetivo": "que el niño reconozca de oído cinco acciones de su rutina y la hora completa (half past, a quarter past, a quarter to), y diga, si quiere, a qué hora hace algo (I always wake up at half past six), apoyado en dibujos y relojes.",
        "palabras": [
            ("wake up", "iconos/23f0.svg", "Un reloj despertador sonando", "despertarse", "ueik ap"), ("have a bath", "iconos/1f6c1.svg", "Una bañera con espuma", "bañarse", "jav a baz"),
            ("brush my teeth", "iconos/1faa5.svg", "Un cepillo de dientes", "cepillarme los dientes", "brash mai tiz"), ("tidy my room", "iconos/1f9f9.svg", "Una escoba para ordenar", "ordenar mi cuarto", "táidi mai rum"),
            ("go to the park", "iconos/1f333.svg", "Un árbol del parque", "ir al parque", "gou tu da park"), ("half past six", "iconos/1f561.svg", "Un reloj marcando seis y media", "seis y media", "jaf past six"),
            ("a quarter past", "iconos/23f0.svg", "Un reloj; el docente dibuja las agujas en el tablero", "y cuarto", "a cuórter past"), ("a quarter to", "iconos/23f0.svg", "Un reloj; el docente dibuja las agujas en el tablero", "menos cuarto", "a cuórter tu"),
        ],
        "frases": [
            "\"What time do you **wake up**?\" El niño señala el reloj en el tablero.",
            "\"I always wake up at **half past six**.\" El docente dibuja las agujas; el niño repite si quiere.",
            "\"It's **a quarter past** seven.\" / \"It's **a quarter to** eight.\" Con relojes de cartón con agujas movibles.",
            "\"We **have to** wash our hands before we eat.\" Con el gesto de lavarse; todos lo hacen.",
        ],
        "errores": [
            ("Dice \"six and half\" o \"seis y media\" en vez de half past six", "Traduce la hora palabra por palabra", "Acepte y repita: \"sí, seis y media: **half past six**\"; muestre el reloj, sin señalar el error."),
            ("Confunde a quarter past y a quarter to", "Past y to se parecen en el oído", "Use el reloj de cartón: past va hacia la derecha de la hora, to hacia la izquierda; repita con el cuerpo."),
            ("Dice \"I wake up in six\" o \"on six\"", "In y on del español no coinciden con at", "Repita bien: \"I wake up **at** six\" y siga; el \"at\" se fija con los relojes."),
            ("Olvida el always o lo pone al final", "El orden del adverbio es nuevo", "Muestre la frase con tarjetas de palabras y mueva always junto al verbo; sin corregir en voz alta."),
            ("Se avergüenza de decir a qué hora se despierta", "Cree que su rutina no es \"correcta\"", "Diga que cada familia tiene su hora y que todas valen; pueden dibujar la hora en vez de decirla."),
        ],
        "entorno": [
            "La rutina de la mañana en las casas de Los Patios: despertarse, bañarse y cepillarse los dientes antes del colegio.",
            "La hora de entrada y de salida del colegio Jorge Barco Mora.",
            "El parque del barrio, adonde se va después de las tareas.",
            "El reloj de pared del salón y el del celular de la familia.",
        ],
        "viene": "la hora en punto del periodo 2 de tercero (What do you do at seven o'clock?) y el presente continuo del periodo 4 de cuarto (What are you doing? I am sweeping), que dio los verbos de acción de la casa.",
        "prepara": "sexto (Estándares del MEN, nivel A2), donde la rutina y la hora se cuentan en textos cortos con presente simple y adverbios de frecuencia (cuando exista el pensum de sexto se confirma el tema exacto).",
        "misiones": {},
        "juegosAula": ["**Mi reloj:** cada niño arma un reloj de cartón con agujas movibles y muestra la hora que dice el docente.", "**Rutina en orden:** cinco tarjetas de rutina; el grupo las ordena y dice la hora de cada una, sin presión.", "**Tic-tac** (creado aquí): el docente dice una hora; quien tiene la tarjeta de la rutina de esa hora da un paso adelante."],
        "laminas": "Una lámina por palabra, más una de relojes con half past, a quarter past y a quarter to. Antes de mostrarla, haga el gesto de la acción; los niños lo imitan y luego miran la lámina.",
        "clases": clases(
            t1="Clase 1: mi rutina y la hora y media", sal="\"Hello! What time is it?\" con un reloj de cartón; cada niño dice o señala la hora en punto.",
            act="**Rutina con el cuerpo.** \"Wake up, brush your teeth, tidy your room\" con gestos; luego \"half past six\" con el reloj de cartón.", mat="Relojes de cartón; tarjetas de rutina", obs="Quién enlaza la acción con la hora",
            lam="Muestre las cinco acciones de a dos y luego los relojes: half past, a quarter past, a quarter to. Los niños imitan; si quieren, repiten.",
            f1="Time and routine", dec="Solo quien quiere: decir \"I wake up at half past six\" o mostrar la hora en el reloj de cartón.", decm="Relojes de cartón",
            t2="Clase 2: cuarto y reto", rep="\"Wake up\", \"half past six\", \"a quarter to seven\" con el cuerpo y los relojes, cada vez más rápido.",
            jp="\"Clock\" o \"What time is it?\" para todo el grupo: los niños señalan la hora que oyen.", jps="Relojes de cartón en el piso: el grupo salta a la hora que oye",
            f2="My routine clock", f2m="Ficha 2, lápiz y crayones", f2o="Quién dibuja su hora y la cuenta a su pareja",
            hacer="Pida a algunos niños tres acciones de la rutina con gestos y una hora en el reloj de cartón, y marque."),
        "fichas": [
            ficha_a("Time and routine", "Escucha y señala con tu compañero", [WAKEUP, BATH, TEETH, TIDY, PARK, C630, C730, C330], 4, [5, 0, 3, 7, 2, 4]),
            ficha_b("My routine clock", "Dibuja las agujas de tu reloj y escribe la hora a la que te despiertas",
                    [WAKEUP, TEETH, PARK, C630],
                    "\"Miren los dibujos. Dibujen en su reloj la hora a la que se despiertan y escríbanla en inglés; si no pueden escribirla, la copian del tablero.\" Modele: \"I wake up at half past six.\" El niño repite solo si quiere. Luego la muestra a su pareja.",
                    "Vale cualquier hora dibujada, con la frase escrita o copiada. Si el niño dice \"I wake up at…\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "What time…?", "consigna": "Pregúntale a tu compañero a qué hora hace algo, o muéstrale la hora en tu reloj.", "iconos": ["iconos/23f0.svg", "iconos/1f91d.svg"],
                  "frases": ["\"What time do you wake up?\"", "\"I always wake up at half past six.\"", "\"It's a quarter to eight.\""],
                  "turnos": "A pregunta (o susurra) \"What time do you…?\". B responde con la frase o muestra la hora en su reloj de cartón. Cambian. Si A no quiere hablar, solo muestra el reloj.",
                  "docente": "Escuche sin interrumpir. Si oye \"a las seis y media\", responda \"yes, half past six\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([BATH, WAKEUP, TIDY], 2), item([PARK, TEETH, BATH], 1), item([TIDY, PARK, WAKEUP], 1),
            item([C6, C630, C7], 2, "Encierra: I always wake up at half past six"), item([C330, C730, C3], 1),
            item([TEETH, SWEEP, HANDS], 2),
        ], "Con el reloj de cartón, el niño muestra tres horas que usted dice (half past six, a quarter past, a quarter to) y mima una acción de su rutina.",
            ["1 · half past six", "2 · a quarter past", "3 · mima su rutina"],
            "dibuje las tres opciones de cada fila en el tablero o use los relojes de cartón; diga la palabra o la frase dos veces.", DIAG1A),
        "caritas": [("¿Entiendo la hora y media en inglés?", "iconos/23f0.svg"), ("¿Dije mi rutina o una hora?", "iconos/1f6c1.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos cinco acciones de la rutina en inglés (wake up, have a bath, brush my teeth, tidy my room y go to the park) y a decir la hora completa: half past, a quarter past y a quarter to. Hicimos un reloj de cartón.",
                 "palabras": [("wake up", "iconos/23f0.svg", "despertarse", "ueik ap"), ("brush my teeth", "iconos/1faa5.svg", "cepillarme los dientes", "brash mai tiz"), ("half past six", "iconos/1f561.svg", "seis y media", "jaf past six"), ("go to the park", "iconos/1f333.svg", "ir al parque", "gou tu da park")],
                 "invitacion": "al despertarse o al mirar el reloj de la casa, diga la hora en inglés (\"half past six\") y pregúntele \"¿a qué hora te despiertas?\". Si responde en español, repita la frase en inglés y siga."},
    },
    {
        "id": "limites", "unidad": "p1", "territorio": "Postal, periodo 1 · El parque principal de Los Patios",
        "nombre": "My family, my limits", "titulo": "Uncle, aunt, cousin, best friend; mine, yours; Stop it! I don't like it. I'm sorry. Excuse me.",
        "objetivo": "que el niño reconozca de oído a los parientes y amigos más cercanos, use mine y yours, y diga con respeto, si quiere, un límite (Stop it! I don't like it) o una disculpa (I'm sorry, Excuse me), apoyado en dibujos.",
        "palabras": [
            ("uncle", "iconos/1f468.svg", "Un hombre adulto", "tío", "ánkol"), ("aunt", "iconos/1f469.svg", "Una mujer adulta", "tía", "ant"),
            ("cousin", "iconos/1f9d2.svg", "Un niño primo", "primo o prima", "kásin"), ("best friend", "iconos/1f9d1-200d-1f91d-200d-1f9d1.svg", "Dos amigos tomados de la mano", "mejor amigo", "best frend"),
            ("mine", "iconos/morral-propio.svg", "Una niña que abraza su propio morral", "mío", "máin"), ("Stop it!", "iconos/270b.svg", "Una mano en señal de alto", "¡Para!", "stop it"),
            ("I'm sorry", "iconos/1f614.svg", "Una cara triste que pide perdón", "lo siento", "áim sóri"), ("Excuse me", "iconos/1f64b.svg", "Una mano levantada para pedir permiso", "con permiso", "iksquíus mi"),
        ],
        "frases": [
            "\"This is my **uncle**. This is my **cousin**.\" El niño señala una foto o un dibujo de su familia.",
            "\"This backpack is **mine**. That pencil is **yours**.\" El docente señala los objetos; el niño repite si quiere.",
            "\"**Stop it!** I don't like it.\" Con la mano en alto y voz firme, sin gritar: poner un límite es sano.",
            "\"**I'm sorry.**\" / \"**Excuse me**, can I pass?\" Con una pequeña inclinación de cabeza.",
        ],
        "errores": [
            ("Dice \"is mine\" por \"it's mine\" o confunde mine con my", "Mine y my se parecen", "Muestre: my va antes del objeto (my book), mine va solo (the book is mine); con dos tarjetas."),
            ("Dice \"Stop it\" riendo o en tono de juego", "Le cuesta poner límites en serio", "Modele el tono firme y tranquilo, sin burla; repítanlo en coro y diga que un límite se respeta."),
            ("Dice \"I no like it\"", "Aplica la gramática del español", "Repita bien: \"I **don't** like it\", sin señalar el error."),
            ("Usa Excuse me y Sorry como si fueran iguales", "En español ambos suelen ser \"perdón\"", "Muestre dos escenas: Excuse me es para pasar o preguntar; I'm sorry es para pedir disculpas."),
            ("Se avergüenza de pedir disculpas", "Cree que perdonar o disculparse es de \"débiles\"", "Diga que pedir perdón es de valientes; modele usted una disculpa corta."),
        ],
        "entorno": [
            "La familia: tíos, tías y primos que se visitan los domingos en Los Patios.",
            "El mejor amigo del salón y los juegos del recreo.",
            "Los objetos propios y los de los compañeros: la mochila, el lápiz, el cuaderno.",
            "Los momentos en que hay que decir \"no me gusta\" o pedir perdón en el patio.",
        ],
        "viene": "la cortesía del periodo 2 de cuarto (please, thank you, excuse me, sorry, May I have…?) y las preguntas de opinión del mismo periodo (I agree / I disagree), que dan la base para poner límites con respeto.",
        "prepara": "sexto (Estándares del MEN, nivel A2), donde se describen familia y relaciones y se piden y dan disculpas en conversaciones cortas (cuando exista el pensum de sexto se confirma el tema exacto).",
        "misiones": {},
        "juegosAula": ["**Árbol de mi familia:** cada niño dibuja a su familia con uncle, aunt y cousin, y se la presenta a su pareja.", "**Mine or yours?** con objetos del salón: el docente dice \"mine\" o \"yours\" y el niño señala el objeto.", "**Stop, please** (creado aquí): en una pequeña escena, un niño pone un límite con \"Stop it!\" y el otro responde \"I'm sorry\"; luego se cambian."],
        "laminas": "Una lámina por palabra o frase. Antes de mostrarla, cuente una escena corta (un primo que le quita el lápiz a otro) y deje que los niños digan qué pasa; luego muestre la lámina.",
        "clases": clases(
            t1="Clase 1: mi familia y mis cosas", sal="\"Hello!\" y \"This is my uncle\" con un dibujo de la familia; cada niño muestra un familiar.",
            act="**Mine or yours?** El docente toma objetos del salón y dice \"this is mine, that is yours\"; los niños señalan los suyos.", mat="Objetos del salón; dibujos de familia", obs="Quién distingue mine de yours",
            lam="Muestre uncle, aunt, cousin y best friend con una foto o dibujo de familia, luego mine, Stop it!, I'm sorry y Excuse me. Los niños imitan los gestos.",
            f1="My family", dec="Solo quien quiere: decir \"This is my cousin\" o \"This is mine\" señalando.", decm="Dibujos de familia",
            t2="Clase 2: límites y disculpas, y reto", rep="\"Mine, yours, mine, yours\" con objetos y \"Stop it!\" con gestos, cada vez más rápido.",
            jp="\"Family\" o \"Who is it?\" para todo el grupo: los niños señalan lo que oyen.", jps="Tarjetas de familia y frases en el piso: el grupo salta a la que oye",
            f2="Stop it, sorry", f2m="Ficha 2, crayones", f2o="Quién completa la escena y la cuenta a su pareja",
            hacer="Pida a algunos niños señalar un familiar, decir o mostrar \"Stop it!\" con el gesto, y una disculpa, y marque."),
        "fichas": [
            ficha_a("My family", "Escucha y señala con tu compañero", [AUNT, UNCLE, COUSIN, BESTFRIEND, MINE, STOPIT, SORRY, EXCUSE], 4, [1, 3, 5, 2, 6, 7]),
            ficha_b("Stop it, sorry", "Dibuja una escena: alguien dice Stop it y el otro responde I'm sorry",
                    [STOPIT, DONTLIKE, SORRY, EXCUSE],
                    "\"Miren los dibujos. Dibujen una escena corta donde un niño pone un límite y el otro pide perdón; escriban o copien una de las frases.\" Modele: \"Stop it! I don't like it.\" y \"I'm sorry.\" El niño repite solo si quiere. Luego la muestra a su pareja.",
                    "Vale cualquier escena con una frase escrita o copiada. Si el niño dice \"Stop it\" o \"I'm sorry\", marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "Stop it! I'm sorry.", "consigna": "Pon un límite con respeto y responde con una disculpa, o muestra la tarjeta.", "iconos": ["iconos/270b.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Stop it! I don't like it.\"", "\"I'm sorry.\"", "\"Excuse me.\""],
                  "turnos": "A dice (o susurra) \"Stop it! I don't like it.\". B responde \"I'm sorry\" o muestra la tarjeta. Cambian. Si A no quiere hablar, solo muestra la tarjeta de Stop it.",
                  "docente": "Escuche sin interrumpir. Si oye \"para, no me gusta\", responda \"yes, stop it\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([UNCLE, AUNT, COUSIN], 2), item([BESTFRIEND, UNCLE, COUSIN], 3), item([STOPIT, SORRY, EXCUSE], 1, "Encierra: Stop it! I don't like it"),
            item([SORRY, EXCUSE, STOPIT], 2), item([BESTFRIEND, MINE, AUNT], 2, "Encierra: This backpack is mine"),
            item([PLEASE, STOPIT, SORRY], 1),
        ], "Con dibujos de familia, el niño muestra a un pariente que usted dice y pone un límite con \"Stop it!\" y una disculpa \"I'm sorry\".",
            ["1 · aunt", "2 · mine", "3 · Stop it! o I'm sorry"],
            "dibuje las tres opciones de cada fila en el tablero o use las láminas; diga la palabra o la frase dos veces.", DIAG1B),
        "caritas": [("¿Reconozco a mi familia en inglés?", "iconos/1f468.svg"), ("¿Dije un límite o una disculpa?", "iconos/1f64f.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos los parientes en inglés (uncle, aunt, cousin y best friend), mine y yours, y frases para poner un límite o pedir perdón con respeto: Stop it! I don't like it, I'm sorry y Excuse me.",
                 "palabras": [("uncle", "iconos/1f468.svg", "tío", "ánkol"), ("cousin", "iconos/1f9d2.svg", "primo o prima", "kásin"), ("mine", "iconos/morral-propio.svg", "mío", "máin"), ("I'm sorry", "iconos/1f614.svg", "lo siento", "áim sóri")],
                 "invitacion": "al mirar fotos de la familia, diga la palabra en inglés (\"uncle\", \"aunt\") y señale. Si el niño pide perdón o dice un límite, celébrelo; si lo dice en español, repita la frase en inglés y siga."},
    },
    # ================================================================== Periodo 2 · Cuido mi lenguaje
    {
        "id": "describo", "unidad": "p2", "territorio": "Postal, periodo 2 · El salón del colegio Jorge Barco Mora",
        "nombre": "Describing people with respect", "titulo": "Pretty, slim, clever, kind, rude, polite; man / men, woman / women, child / children",
        "objetivo": "que el niño reconozca de oído palabras para describir personas con respeto, distinga las amables de las groseras y use plurales irregulares (men, women, children) al hablar de personas.",
        "palabras": [
            ("pretty", "iconos/1f338.svg", "Una flor rosada", "bonita (= beautiful)", "príti"), ("slim", "iconos/1f9cd.svg", "Una persona de pie", "delgada (= thin)", "slim"),
            ("clever", "iconos/1f9e0.svg", "Un cerebro", "inteligente (= smart)", "clévor"), ("kind", "iconos/1f917.svg", "Una cara que abraza", "amable", "káind"),
            ("rude", "iconos/1f620.svg", "Una cara enojada", "grosero", "rud"), ("polite", "iconos/1f642.svg", "Una cara sonriente", "educado", "poláit"),
            ("women", "iconos/1f469.svg", "Una mujer", "mujeres (plural de woman)", "uímin"), ("children", "iconos/1f9d2.svg", "Un niño", "niños (plural de child)", "chíldren"),
        ],
        "frases": [
            "\"Marcela is **kind** and **clever**.\" El niño señala un dibujo y dice o repite si quiere.",
            "\"He is **slim**.\" / \"He is **thin**.\" Con las manos, mostrando que significan casi lo mismo.",
            "\"That was **rude**. Be **polite**.\" Con la cara seria y luego sonriente.",
            "\"The **men** and the **women** are in the park. The **children** are playing.\" Con tres dibujos.",
        ],
        "errores": [
            ("Dice \"mans\" o \"womans\" en vez de men y women", "Aplica la regla del plural en s", "Repita bien: \"one man, two **men**\" con dibujos; son pocas y se aprenden con ejemplos."),
            ("Dice \"childs\" o \"childrens\"", "Mismo origen", "No corrija en voz alta: repita \"children\" con tres dibujos de niños."),
            ("Usa palabras groseras para describir a alguien", "Cree que es solo un juego", "Diga: \"en este salón describimos con respeto\"; ofrezca otra palabra (kind, polite)."),
            ("Confunde pretty con pretty good", "Pretty tiene otro sentido en inglés", "Use solo el sentido de \"bonita\" aquí; en otra clase se conoce el otro sentido."),
            ("Se burla del físico de un compañero con slim o thin", "Le cuesta ver que describir no es juzgar", "Aclare que describir no es burlarse; hablen del carácter (kind, clever) y no del cuerpo."),
        ],
        "entorno": [
            "Los compañeros del salón, descritos con palabras amables.",
            "La familia: la abuela amable, el tío inteligente.",
            "Los personajes de los cuentos y de los dibujos animados.",
            "Los niños, hombres y mujeres que se ven en el parque de Los Patios.",
        ],
        "viene": "las palabras de personalidad del periodo 2 de cuarto (nice, clever, friendly, shy, hardworking, easygoing) y la apariencia (tall, short, slim, curly, straight), que ahora se usan con sinónimos y con respeto.",
        "prepara": "sexto (Estándares del MEN, nivel A2), donde se describen personas y se comparan con más detalle en textos cortos (cuando exista el pensum de sexto se confirma el tema exacto).",
        "misiones": {},
        "juegosAula": ["**¿Respetuoso o no?** el docente dice una frase (\"she is kind\", \"he is rude\") y el grupo levanta pulgar arriba (respetuoso) o abajo.", "**Mi personaje:** cada niño dibuja un personaje y lo describe a su pareja con dos palabras amables.", "**Synonym match** (creado aquí): tarjetas de pretty / beautiful, slim / thin, clever / smart; el niño busca a su pareja de tarjetas."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, describa a un personaje de cuento con la palabra y los niños dicen qué personaje es; luego miran la lámina.",
        "clases": clases(
            t1="Clase 1: palabras amables y sinónimos", sal="\"Hello! How are you?\" y \"you are kind\" dicho a un compañero, con una sonrisa.",
            act="**Synonym match.** Cada niño recibe una tarjeta (pretty, beautiful, slim, thin, clever, smart) y busca a su pareja de significado.", mat="Tarjetas de sinónimos", obs="Quién relaciona el sinónimo sin mirar al vecino",
            lam="Muestre pretty, slim, clever, kind, rude y polite con personajes de cuento. Los niños imitan la expresión y repiten si quieren; luego women y children.",
            f1="Good words", dec="Solo quien quiere: describir a un compañero con una palabra amable, \"you are kind\".", decm="Tarjetas de personajes",
            t2="Clase 2: plurales y reto", rep="\"Kind, polite, clever\" con el cuerpo y la cara, y \"one man, two men\" con dibujos.",
            jp="\"Good words\" o \"Who is it?\" para todo el grupo: los niños señalan lo que oyen.", jps="Tarjetas de palabras en el piso: el grupo salta a la que oye",
            f2="My character", f2m="Ficha 2, lápiz y crayones", f2o="Quién describe su personaje a su pareja con palabras amables",
            hacer="Pida a algunos niños tres palabras de descripción con la cara y una frase corta, y marque."),
        "fichas": [
            ficha_a("Good words", "Escucha y señala con tu compañero", [KIND, RUDE, PRETTY, SLIM, CLEVER, POLITE, WOMAN, CHILD], 4, [3, 1, 4, 7, 0, 5]),
            ficha_b("My character", "Dibuja a un personaje y escribe dos palabras para describirlo con respeto",
                    [PRETTY, CLEVER, KIND, POLITE],
                    "\"Miren las palabras. Dibujen un personaje y escriban dos palabras amables para describirlo; si no escriben, las copian del tablero.\" Modele: \"She is kind and clever.\" El niño repite solo si quiere. Luego la muestra a su pareja.",
                    "Vale cualquier dibujo con dos palabras escritas o copiadas. Si el niño dice la frase, marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "She is kind.", "consigna": "Describe a un personaje con respeto, o muestra su tarjeta.", "iconos": ["iconos/1f917.svg", "iconos/1f91d.svg"],
                  "frases": ["\"She is kind and clever.\"", "\"He is polite.\"", "\"The children are happy.\""],
                  "turnos": "A muestra su personaje y dice (o susurra) \"He is…\" o \"She is…\". B repite una de las palabras o la señala. Cambian. Si A no quiere hablar, solo muestra el dibujo.",
                  "docente": "Escuche sin interrumpir. Si oye \"ella es amable\", responda \"yes, kind\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([KIND, RUDE, POLITE], 2), item([CLEVER, PRETTY, SLIM], 3), item([POLITE, KIND, RUDE], 1),
            item([PRETTY, CLEVER, RUDE], 2, "Encierra: She is smart"), item([SLIM, CLEVER, PRETTY], 1, "Encierra: He is thin"),
            item([RUDE, POLITE, KIND], 2, "Encierra: Say it with polite words"),
        ], "Con tarjetas de personajes, el niño muestra tres palabras que usted dice y levanta pulgar arriba o abajo según sea respetuoso o no.",
            ["1 · kind", "2 · clever", "3 · pulgar arriba o abajo"],
            "dibuje las tres opciones de cada fila en el tablero o use las tarjetas; diga la palabra o la frase dos veces."),
        "caritas": [("¿Reconozco las palabras para describir?", "iconos/1f917.svg"), ("¿Describí con respeto?", "iconos/1f642.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos palabras para describir personas con respeto (pretty, slim, clever, kind, rude y polite), algunos sinónimos (pretty = beautiful, clever = smart) y los plurales men, women y children.",
                 "palabras": [("kind", "iconos/1f917.svg", "amable", "káind"), ("clever", "iconos/1f9e0.svg", "inteligente", "clévor"), ("polite", "iconos/1f642.svg", "educado", "poláit"), ("children", "iconos/1f9d2.svg", "niños", "chíldren")],
                 "invitacion": "al hablar de alguien de la familia, use una palabra amable en inglés (\"she is kind\"). Pregunte \"¿cómo es tu amigo?\"; si responde en español, repita la frase en inglés y siga."},
    },
    {
        "id": "disculpas", "unidad": "p2", "territorio": "Postal, periodo 2 · El salón del colegio Jorge Barco Mora",
        "nombre": "Stop bullying", "titulo": "Stop it! Cut it out. That's not funny. That's bullying. It was not my intention. Sorry if I offended you.",
        "objetivo": "que el niño reconozca de oído frases para rechazar el maltrato y para pedir disculpas, y las use en un diálogo corto de tres turnos para resolver un conflicto (In my opinion, that was not funny).",
        "palabras": [
            ("Stop it!", "iconos/270b.svg", "Una mano en señal de alto", "¡Para!", "stop it"), ("That's not funny", "iconos/1f612.svg", "Una cara que no se ríe", "eso no tiene gracia", "dats not fáni"),
            ("bullying", "iconos/1f6ab.svg", "Un círculo con una raya de prohibido", "matoneo", "búlin"), ("I'm sorry", "iconos/1f614.svg", "Una cara que pide perdón", "lo siento", "áim sóri"),
            ("my intention", "iconos/1f4ad.svg", "Un globo de pensamiento", "mi intención", "mai inténshon"), ("You are right", "iconos/2705.svg", "Una marca de verificación verde", "tienes razón", "iu ar rait"),
            ("friends", "iconos/1f91d.svg", "Un apretón de manos", "amigos", "frends"), ("opinion", "iconos/1f4ac.svg", "Un globo de conversación", "opinión", "opínion"),
        ],
        "frases": [
            "\"**Stop it!** Cut it out.\" Con la mano en alto, voz firme y tranquila.",
            "\"**That's not funny.** That's **bullying**.\" Con la cabeza negando; el niño repite si quiere.",
            "\"**It was not my intention.** **Sorry if I offended you.**\" Con la mano en el pecho.",
            "\"**You are right**, sorry. We are **friends**.\" Con un apretón de manos entre dos niños.",
        ],
        "errores": [
            ("Dice \"it's not funny\" riendo", "Le da pena usar el límite en serio", "Modele el tono firme y deje que lo repitan; la risa nerviosa es normal, no la señale."),
            ("Dice \"sorry for offend you\"", "Mezcla la estructura con el español", "Repita bien: \"sorry if I offended you\" y siga; sin corregir en voz alta."),
            ("Confunde bullying con \"burlarse\" o \"molestar\" en broma", "Cree que es un juego sin daño", "Cuente una escena corta: aunque se haga en broma, si el otro se siente mal, es bullying."),
            ("No sabe cuándo decir I'm sorry y cuándo You are right", "Los dos son respuestas de disculpa", "Use dos escenas dibujadas: I'm sorry cuando hice algo; You are right cuando el otro tenía razón."),
            ("Se queda callado en el diálogo", "Le da miedo equivocarse", "Ofrezca el modelo en el tablero y permita señalar la frase en vez de decirla."),
        ],
        "entorno": [
            "Los conflictos del recreo en el colegio Jorge Barco Mora.",
            "Los apodos y burlas que se oyen en el salón.",
            "Los grupos de mensajes de la familia y de los compañeros.",
            "Las historias en que dos amigos se pelean y se reconcilian.",
        ],
        "viene": "las expresiones de acuerdo y desacuerdo y las opiniones del periodo 2 de cuarto (I think that…, In my opinion…, I agree / I disagree) y la cortesía de ese mismo periodo (Sorry, Excuse me).",
        "prepara": "sexto (Estándares del MEN, nivel A2), donde se sostienen conversaciones cortas para expresar acuerdo, desacuerdo y disculpa con más detalle (cuando exista el pensum de sexto se confirma el tema exacto).",
        "misiones": {},
        "juegosAula": ["**Rincón del diálogo** (imprimible): cada pareja representa una escena de conflicto de tres turnos con las tarjetas y la resuelve.", "**Funny or not?** el docente dice una frase y el grupo levanta pulgar arriba (es respetuosa) o abajo (no lo es).", "**Mural contra el bullying** (creado aquí): cada niño escribe o copia una frase en inglés para un mural del salón."],
        "laminas": "Una lámina por frase. Antes de mostrarla, cuente una escena corta de conflicto y pregunte qué sintió cada quien; luego muestre la frase con su dibujo.",
        "clases": clases(
            t1="Clase 1: poner un límite y pedir perdón", sal="\"Hello! How do you feel today?\" y cada niño muestra con una cara cómo se siente.",
            act="**Rincón del diálogo.** El docente representa con un títere una escena de conflicto; el grupo señala cuál frase usar (Stop it, I'm sorry).", mat="Títere o muñeco; tarjetas de frases", obs="Quién escoge la frase que repara",
            lam="Muestre las ocho palabras y frases con una escena corta cada una. Los niños imitan el gesto y repiten si quieren.",
            f1="Stop and sorry", dec="Solo quien quiere: decir \"Stop it!\" o \"I'm sorry\" con la tarjeta.", decm="Tarjetas de frases",
            t2="Clase 2: resolver un conflicto y reto", rep="\"Stop it!\" y \"I'm sorry\" con gestos y en parejas, en voz baja.",
            jp="\"Which phrase?\" para todo el grupo: los niños señalan la frase que oyen.", jps="Tarjetas de frases en el piso: el grupo salta a la que oye",
            f2="Our dialogue", f2m="Ficha 2, lápiz", f2o="Quién completa los tres turnos con su pareja",
            hacer="Pida a algunos niños un diálogo de tres turnos con las tarjetas, y marque."),
        "fichas": [
            ficha_a("Stop and sorry", "Escucha y señala con tu compañero", [STOPIT, NOTFUNNY, BULLY, SORRY, INTENTION, RIGHT, FRIENDS, OPINION], 4, [2, 0, 3, 5, 1, 4]),
            ficha_b("Our dialogue", "Escribe o copia un diálogo de tres turnos para resolver un conflicto",
                    [STOPIT, NOTFUNNY, SORRY, FRIENDS],
                    "\"Miren las frases. Con su pareja armen un diálogo corto de tres turnos: uno dice Stop it, el otro responde sorry y el primero acepta.\" Modele: \"That's not funny.\" / \"I'm sorry.\" / \"OK, we are friends.\" Luego lo leen o lo representan en voz baja.",
                    "Vale cualquier diálogo de tres turnos, copiado o escrito. Si el niño lo dice, marque pronunciar y colaborar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "That's not funny.", "consigna": "Representa un conflicto corto con tu compañero: pon un límite y pide perdón, o muestra la tarjeta.", "iconos": ["iconos/1f612.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Stop it! That's not funny.\"", "\"It was not my intention. I'm sorry.\"", "\"You are right. We are friends.\""],
                  "turnos": "A dice (o susurra) \"Stop it! That's not funny.\". B responde \"It was not my intention. I'm sorry.\". A cierra con \"OK, we are friends.\". Cambian. Si alguien no quiere hablar, señala la frase.",
                  "docente": "Escuche sin interrumpir. Si oye la frase en español, responda \"yes, sorry\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([STOPIT, SORRY, RIGHT], 1), item([NOTFUNNY, FRIENDS, OPINION], 1), item([SORRY, BULLY, INTENTION], 3, "Encierra: It was not my intention"),
            item([BULLY, RIGHT, NOTFUNNY], 2, "Encierra: You are right, sorry"), item([SORRY, STOPIT, OPINION], 1, "Encierra: Sorry if I offended you"),
            item([FRIENDS, BULLY, INTENTION], 2, "Encierra: That's bullying. Stop it!"),
        ], "Con las tarjetas, el niño arma un diálogo de tres turnos con su pareja (límite, disculpa y cierre) y lo señala o lo dice.",
            ["1 · pone el límite", "2 · pide la disculpa", "3 · cierra el diálogo"],
            "dibuje las tres opciones de cada fila en el tablero o use las tarjetas; diga la frase dos veces."),
        "caritas": [("¿Entiendo las frases contra el bullying?", "iconos/270b.svg"), ("¿Dije un límite o una disculpa?", "iconos/1f64f.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos frases en inglés para rechazar el maltrato (Stop it, That's not funny, That's bullying) y para pedir disculpas (It was not my intention, I'm sorry, Sorry if I offended you, You are right). Representamos un conflicto en tres turnos.",
                 "palabras": [("Stop it!", "iconos/270b.svg", "¡para!", "stop it"), ("I'm sorry", "iconos/1f614.svg", "lo siento", "áim sóri"), ("You are right", "iconos/2705.svg", "tienes razón", "iu ar rait"), ("friends", "iconos/1f91d.svg", "amigos", "frends")],
                 "invitacion": "cuando haya un pequeño conflicto en casa, modele usted una disculpa en inglés (\"I'm sorry\") y pregunte al niño cómo lo resolvería. Si responde en español, repita la frase en inglés y siga."},
    },
    # ================================================================== Periodo 3 · Todos somos iguales
    {
        "id": "comparo", "unidad": "p3", "territorio": "Postal, periodo 3 · De Los Patios a Cúcuta",
        "nombre": "Comparing places", "titulo": "City, town, country, tourist; big, small, clean, dirty; bigger than, cleaner than",
        "objetivo": "que el niño reconozca de oído lugares y adjetivos, y compare dos lugares que conoce con oraciones simples (Cúcuta is bigger than Los Patios) siguiendo un modelo y con apoyo de dibujos.",
        "palabras": [
            ("city", "iconos/1f3d9.svg", "Edificios altos de una ciudad", "ciudad", "síti"), ("town", "iconos/1f3d8.svg", "Casas de un pueblo", "pueblo o municipio", "taun"),
            ("country", "iconos/1f33e.svg", "Un campo con cultivos", "campo", "káuntri"), ("tourist", "iconos/1f9f3.svg", "Una maleta de viaje", "turista", "túrist"),
            ("big", "iconos/1f418.svg", "Un elefante grande", "grande", "big"), ("small", "iconos/1f41c.svg", "Una hormiga pequeña", "pequeño", "smol"),
            ("clean", "iconos/2728.svg", "Unas chispas de limpieza", "limpio", "klin"), ("dirty", "iconos/1f5d1.svg", "Un bote de basura", "sucio", "dérti"),
        ],
        "frases": [
            "\"Cúcuta is **bigger than** Los Patios.\" El niño señala dos dibujos y dice o repite si quiere.",
            "\"The country is **cleaner than** the city.\" Con las manos, mostrando dos alturas distintas.",
            "\"A **tourist** visits the city.\" Con una maleta de cartón.",
            "\"Los Patios is **small** but **clean**.\" Con las manos juntas y luego abiertas.",
        ],
        "errores": [
            ("Dice \"more big\" en vez de bigger", "Aplica el comparativo del español (más grande)", "Repita bien: \"big, **bigger**\" y siga; con dos dibujos de distinto tamaño."),
            ("Olvida than o dice \"that\"", "Than y that suenan parecido", "Muestre la frase con tarjetas: \"bigger **than**\"; repítanla en coro, sin señalar."),
            ("Dice \"clean\" y \"dirty\" al revés", "Los contrarios se confunden", "Muestre dos fotos o dibujos reales (calle limpia / calle con basura) y diga la palabra despacio."),
            ("Confunde town con city", "Ambos son lugares con casas", "Use el mapa: city es grande (Cúcuta), town es más pequeño (Los Patios)."),
            ("Se avergüenza del barrio al compararlo", "Cree que \"pequeño\" es \"malo\"", "Diga que cada lugar tiene algo bueno; pida una cosa buena de cada lugar."),
        ],
        "entorno": [
            "Los Patios y Cúcuta: dos lugares que muchos niños conocen y recorren.",
            "El campo cercano y la finca de algún familiar.",
            "Los turistas que visitan la región y los lugares que les mostrarían.",
            "La calle del barrio, a veces limpia y a veces sucia.",
        ],
        "viene": "los comparativos de una sílaba del periodo 3 de cuarto (bigger, cleaner than; This river is cleaner than that one) y el vocabulario de medio ambiente de ese mismo periodo.",
        "prepara": "sexto (Estándares del MEN, nivel A2), donde se describen y comparan lugares y comunidades en textos cortos (cuando exista el pensum de sexto se confirma el tema exacto).",
        "misiones": {},
        "juegosAula": ["**Folleto \"Mi municipio\":** cada pareja arma un folleto con dibujos de Los Patios y dos frases comparativas (imprimible).", "**Bigger or smaller?** el docente dice dos lugares y el grupo levanta la mano abierta (más grande) o cerrada (más pequeño).", "**Tourist guide** (creado aquí): un niño hace de guía y dice una frase corta de su lugar favorito."],
        "laminas": "Una lámina por palabra y una de comparación (city y town). Antes de mostrarla, haga el gesto de grande o pequeño; los niños lo imitan y luego miran la lámina.",
        "clases": clases(
            t1="Clase 1: lugares y comparar tamaños", sal="\"Hello!\" y \"Cúcuta is big\" con los brazos abiertos; los niños imitan.",
            act="**Bigger or smaller?** El docente dice dos lugares (\"city and town\"); los niños muestran con las manos cuál es más grande.", mat="Fotos de Los Patios y Cúcuta", obs="Quién entiende bigger y smaller sin mirar al vecino",
            lam="Muestre city, town, country y tourist, y luego big, small, clean y dirty con fotos reales. Los niños imitan y repiten si quieren.",
            f1="Big and small", dec="Solo quien quiere: decir \"Cúcuta is bigger than Los Patios\" con las fotos.", decm="Fotos de lugares",
            t2="Clase 2: más limpio, más pequeño, y reto", rep="\"Big, bigger; small, smaller; clean, cleaner\" con las manos, cada vez más rápido.",
            jp="\"Compare\" o \"Which is bigger?\" para todo el grupo: los niños señalan lo que oyen.", jps="Tarjetas de lugares en el piso: el grupo salta al lugar que oye",
            f2="My town", f2m="Ficha 2, lápiz y crayones", f2o="Quién compara dos lugares y se lo cuenta a su pareja",
            hacer="Pida a algunos niños una comparación con dos fotos (bigger than o cleaner than), y marque."),
        "fichas": [
            ficha_a("Big and small", "Escucha y señala con tu compañero", [CITY, TOWN, COUNTRY, TOURIST, BIG, SMALL, CLEAN, DIRTY], 4, [1, 6, 4, 0, 7, 3]),
            ficha_b("My town", "Dibuja dos lugares y escribe una frase para compararlos",
                    [CITY, TOWN, CLEAN, BIG],
                    "\"Miren los lugares. Dibujen Los Patios y otro lugar, y escriban o copien una frase para compararlos.\" Modele: \"Cúcuta is bigger than Los Patios.\" El niño repite solo si quiere. Luego la muestra a su pareja.",
                    "Vale cualquier dibujo con una frase escrita o copiada. Si el niño dice la comparación, marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "Bigger than…", "consigna": "Compara dos lugares con tu compañero, o muestra las fotos.", "iconos": ["iconos/1f3d9.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Cúcuta is bigger than Los Patios.\"", "\"The country is cleaner than the city.\"", "\"Los Patios is small.\""],
                  "turnos": "A muestra dos fotos y dice (o susurra) una comparación. B señala el lugar que A describe. Cambian. Si A no quiere hablar, solo muestra las fotos.",
                  "docente": "Escuche sin interrumpir. Si oye \"es más grande\", responda \"yes, bigger\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([CITY, COUNTRY, TOWN], 3), item([TOURIST, CITY, COUNTRY], 3), item([DIRTY, CLEAN, BIG], 2),
            item([SMALL, BIG, CLEAN], 2, "Encierra: bigger"), item([CITY, TOWN, COUNTRY], 1, "Encierra el lugar más grande: Cúcuta is bigger than Los Patios"),
            item([CITY, COUNTRY, TOWN], 2, "Encierra el lugar más limpio: The country is cleaner than the city"),
        ], "Con dos fotos, el niño compara dos lugares con una frase corta (bigger than o cleaner than), o los señala.",
            ["1 · big o small", "2 · bigger than", "3 · cleaner than"],
            "dibuje las tres opciones de cada fila en el tablero o use las fotos; diga la palabra o la frase dos veces."),
        "caritas": [("¿Entiendo los lugares en inglés?", "iconos/1f3d9.svg"), ("¿Comparé dos lugares?", "iconos/1f418.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos los lugares (city, town, country y tourist), los adjetivos big, small, clean y dirty, y a comparar con bigger than y cleaner than. Hicimos un folleto de Los Patios.",
                 "palabras": [("city", "iconos/1f3d9.svg", "ciudad", "síti"), ("town", "iconos/1f3d8.svg", "pueblo", "taun"), ("bigger", "iconos/1f418.svg", "más grande", "bíguer"), ("clean", "iconos/2728.svg", "limpio", "klin")],
                 "invitacion": "al salir a pasear o ver una foto de Cúcuta y Los Patios, diga una comparación en inglés (\"bigger\", \"cleaner\"). Si el niño responde en español, repita la palabra en inglés y siga."},
    },
    {
        "id": "iguales", "unidad": "p3", "territorio": "Postal, periodo 3 · De Los Patios a Cúcuta",
        "nombre": "We are different, we are equal", "titulo": "Old, modern, quiet, noisy, culture, religion, free time; the best, the most modern",
        "objetivo": "que el niño reconozca de oído adjetivos y palabras de la vida en comunidad, use superlativos sencillos (the best, the most modern) y cuente con apoyo qué hace en su tiempo libre, respetando las diferencias de cultura, religión y género.",
        "palabras": [
            ("old", "iconos/1f3db.svg", "Un edificio antiguo", "antiguo", "ould"), ("modern", "iconos/1f3e2.svg", "Un edificio moderno", "moderno", "módern"),
            ("quiet", "iconos/1f92b.svg", "Una cara que pide silencio", "tranquilo o callado", "cuáiet"), ("noisy", "iconos/1f4e2.svg", "Un altavoz", "ruidoso", "nóisi"),
            ("culture", "iconos/1f3a8.svg", "Una paleta de pintura", "cultura", "cólchur"), ("religion", "iconos/26ea.svg", "Una iglesia", "religión", "rilíyon"),
            ("free time", "iconos/1f3ae.svg", "Un control de juego", "tiempo libre", "fri taim"), ("the best", "iconos/1f947.svg", "Una medalla de oro", "el mejor", "da best"),
        ],
        "frases": [
            "\"What do you do in your **free time**?\" El niño responde dibujando o señalando una actividad.",
            "\"The country is **quieter** than the city.\" Con el dedo en los labios para quiet.",
            "\"It is **the most modern** building in town.\" Con el brazo hacia arriba.",
            "\"Everyone is different, everyone is **equal**.\" Con los brazos abiertos; los niños la repiten si quieren.",
        ],
        "errores": [
            ("Dice \"the more modern\" en vez de the most modern", "Aplica el comparativo del español", "Repita bien: \"the **most** modern\" con tres dibujos de edificios, de menos a más modernos."),
            ("Dice \"the goodest\" o \"the more good\"", "Aplica la regla de la -est a good", "Repita \"good, better, the best\" con un gesto de subir una escalera; son irregulares."),
            ("Confunde quiet con quite", "Se parecen al escribirlas", "Muestre las dos palabras con dibujos: quiet es silencio; solo se pide quiet aquí."),
            ("Se burla de la religión o la cultura de otro", "No entiende que las diferencias valen", "Diga: \"en este salón respetamos lo que cada uno cree y de dónde viene\"; ofrezca decir \"we are different\"."),
            ("Dice que \"las niñas\" o \"los niños\" no pueden hacer algo", "Cree que hay cosas solo para un género", "Pida un ejemplo de lo contrario (una niña que juega fútbol, un niño que cocina) y celébrelo."),
        ],
        "entorno": [
            "Los edificios viejos y modernos de Los Patios y de Cúcuta.",
            "La calle ruidosa y la finca tranquila.",
            "Las tradiciones de las familias: comida, música y fiestas de la región.",
            "Lo que cada niño hace en su tiempo libre: fútbol, dibujar, ayudar en casa.",
        ],
        "viene": "los comparativos de cuarto (periodo 3: bigger, cleaner than) y los adjetivos de personalidad y opinión del periodo 2 de cuarto, que se amplían ahora con superlativos.",
        "prepara": "sexto (Estándares del MEN, nivel A2), donde se hablan pasatiempos y se comparan comunidades en párrafos cortos (cuando exista el pensum de sexto se confirma el tema exacto).",
        "misiones": {},
        "juegosAula": ["**Mi tiempo libre:** cada niño dibuja lo que hace en su tiempo libre y se lo cuenta a su pareja con \"I like…\".", "**Quién es el más…** (creado aquí): el docente dice \"the most modern\" o \"the quietest\" y el grupo señala el dibujo que corresponde.", "**Cultura del curso:** el grupo arma un mural con una tradición, comida o música de cada familia."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, haga un gesto (silencio, ruido, medalla); los niños lo imitan y luego miran la lámina.",
        "clases": clases(
            t1="Clase 1: viejo, moderno y tiempo libre", sal="\"Hello!\" y \"What do you do in your free time?\" con un dibujo; cada niño muestra el suyo.",
            act="**Quiet or noisy?** El docente hace un sonido suave o fuerte; los niños muestran quiet con el dedo en los labios o noisy con las manos en las orejas.", mat="Su voz; fotos de edificios", obs="Quién distingue quiet de noisy sin mirar al vecino",
            lam="Muestre old y modern con dos edificios, quiet y noisy, culture, religion, free time y the best. Los niños imitan y repiten si quieren.",
            f1="Old or modern", dec="Solo quien quiere: decir \"I like drawing\" o \"I like soccer\" para su tiempo libre.", decm="Dibujos de tiempo libre",
            t2="Clase 2: el más moderno y reto", rep="\"Old, modern, the most modern\" con tarjetas de edificios, cada vez más rápido.",
            jp="\"Superlative\" o \"Which is the best?\" para todo el grupo: los niños señalan lo que oyen.", jps="Tarjetas de edificios en el piso: el grupo salta al que oye",
            f2="My free time", f2m="Ficha 2, lápiz y crayones", f2o="Quién cuenta su tiempo libre a su pareja",
            hacer="Pida a algunos niños tres adjetivos con gestos y una frase sobre su tiempo libre, y marque."),
        "fichas": [
            ficha_a("Old or modern", "Escucha y señala con tu compañero", [OLD, MODERN, QUIET, NOISY, CULTURE, RELIGION, FREETIME, BEST], 4, [2, 5, 1, 7, 3, 6]),
            ficha_b("My free time", "Dibuja lo que haces en tu tiempo libre y escribe o copia una frase",
                    [FREETIME, BEST, CULTURE, MODERN],
                    "\"Miren los dibujos. Dibujen lo que hacen en su tiempo libre y escriban o copien una frase.\" Modele: \"In my free time, I play soccer.\" El niño repite solo si quiere. Luego la muestra a su pareja.",
                    "Vale cualquier dibujo con una frase escrita o copiada. Si el niño dice la frase, marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "In my free time…", "consigna": "Cuéntale a tu compañero qué haces en tu tiempo libre, o muestra tu dibujo.", "iconos": ["iconos/1f3ae.svg", "iconos/1f91d.svg"],
                  "frases": ["\"What do you do in your free time?\"", "\"I play soccer.\"", "\"She is the best player.\""],
                  "turnos": "A pregunta (o susurra) \"What do you do in your free time?\". B responde con la frase o muestra su dibujo. Cambian. Si A no quiere hablar, solo muestra su dibujo.",
                  "docente": "Escuche sin interrumpir. Si oye \"juego fútbol\", responda \"yes, soccer\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([QUIET, NOISY, OLD], 2), item([OLD, MODERN, CULTURE], 1), item([FREETIME, RELIGION, CULTURE], 1, "Encierra: free time. What do you do in your free time?"),
            item([NOISY, QUIET, MODERN], 2, "Encierra: The country is quieter than the city"), item([OLD, MODERN, QUIET], 2, "Encierra: It is the most modern building in town"),
            item([BEST, FREETIME, NOISY], 1, "Encierra: She is the best player"),
        ], "Con tarjetas, el niño muestra tres adjetivos con gestos y dice o señala una actividad de su tiempo libre.",
            ["1 · quiet", "2 · modern", "3 · dice o señala su actividad"],
            "dibuje las tres opciones de cada fila en el tablero o use las tarjetas; diga la palabra o la frase dos veces."),
        "caritas": [("¿Reconozco los adjetivos en inglés?", "iconos/1f3db.svg"), ("¿Dije qué hago en mi tiempo libre?", "iconos/1f3ae.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos adjetivos (old, modern, quiet y noisy), las palabras culture, religion y free time, y superlativos como the best y the most modern. Hablamos de respetar las diferencias.",
                 "palabras": [("old", "iconos/1f3db.svg", "antiguo", "ould"), ("modern", "iconos/1f3e2.svg", "moderno", "módern"), ("free time", "iconos/1f3ae.svg", "tiempo libre", "fri taim"), ("the best", "iconos/1f947.svg", "el mejor", "da best")],
                 "invitacion": "al ver un edificio viejo o moderno, diga la palabra en inglés (\"old\", \"modern\"). Pregunte \"¿qué te gusta hacer en tu tiempo libre?\"; si responde en español, repita la frase en inglés y siga."},
    },
    # ================================================================== Periodo 4 · Estamos bien informados
    {
        "id": "medios", "unidad": "p4", "territorio": "Postal, periodo 4 · La emisora y el noticiero del colegio",
        "nombre": "Media and news", "titulo": "TV, radio, newspaper, news, documentary, cartoon; watch, listen",
        "objetivo": "que el niño reconozca de oído seis medios de comunicación, distinga cuáles se ven y cuáles se oyen, y diga con ayuda cuál prefiere (I watch cartoons on TV, I listen to the radio), valorando la información de distintas fuentes.",
        "palabras": [
            ("TV", "iconos/1f4fa.svg", "Un televisor", "televisión", "ti vi"), ("radio", "iconos/1f4fb.svg", "Una radio", "radio", "réidio"),
            ("newspaper", "iconos/1f4f0.svg", "Un periódico", "periódico", "niúspeiper"), ("news", "iconos/1f5de.svg", "Un periódico enrollado", "noticias", "niuz"),
            ("documentary", "iconos/1f3ac.svg", "Una claqueta de cine", "documental", "dokiuméntari"), ("cartoon", "iconos/1f42d.svg", "Un ratón de caricatura", "dibujos animados", "cartún"),
            ("watch", "iconos/1f440.svg", "Dos ojos que miran", "ver", "uotch"), ("listen", "iconos/1f442.svg", "Una oreja", "escuchar", "lísen"),
        ],
        "frases": [
            "\"I **watch** cartoons on **TV**.\" El niño señala la tarjeta y repite si quiere.",
            "\"My grandfather **listens** to the **radio**.\" Con la mano en la oreja.",
            "\"I read the **newspaper**. I watch the **news**.\" Con el gesto de leer y de mirar.",
            "\"What do you watch? What do you listen to?\" El niño responde señalando.",
        ],
        "errores": [
            ("Dice \"I see TV\" por \"I watch TV\"", "En español se dice \"ver\" para todo", "Repita bien: \"I **watch** TV\" y siga; muestre que watch es mirar algo que se mueve."),
            ("Dice \"I listen the radio\" sin to", "Aplica la estructura del español", "Repita \"listen **to** the radio\" con el gesto de acercar la oreja; sin corregir en voz alta."),
            ("Confunde news y newspaper", "Las dos se refieren a información", "Muestre que news es lo que se cuenta y newspaper es el papel donde viene."),
            ("Dice \"cartoon\" como \"cartún\" con tono de español", "Sonidos del español", "No corrija: repita usted la palabra bien y siga."),
            ("Cree que todo lo que sale en la TV es verdad", "No distingue entre noticia, opinión y entretenimiento", "Pregunte \"¿cartoon es real o inventado?\" y deje que los niños clasifiquen con tarjetas."),
        ],
        "entorno": [
            "Las noticias de la tarde y el noticiero de la región que ven las familias.",
            "La radio que escuchan los abuelos y la emisora del colegio.",
            "El periódico que llega a la tienda del barrio.",
            "Los dibujos animados y documentales que ven los niños.",
        ],
        "viene": "la tecnología del periodo 3 de tercero y el vocabulario de \"global village\" y comunidad del periodo 4 de cuarto (connection, affect, neighbor), que dan pie a hablar de cómo nos informamos.",
        "prepara": "sexto (Estándares del MEN, nivel A2), donde se comprenden textos cortos informativos y se opina sobre medios y noticias (cuando exista el pensum de sexto se confirma el tema exacto).",
        "misiones": {},
        "juegosAula": ["**Noticiero del curso:** cada grupo prepara (en clase, sin grabar en la plataforma) una noticia corta del colegio con dibujos y frases copiadas.", "**See or hear?** el docente dice un medio y el grupo hace el gesto de ver (ojos) o de oír (oreja).", "**Mi medio favorito** (creado aquí): cada niño pone un punto en una cartelera con el medio que prefiere y se cuenta con el grupo."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, haga el gesto del medio (ojos, oreja, hoja de periódico); los niños lo imitan y luego miran la lámina.",
        "clases": clases(
            t1="Clase 1: ver y oír las noticias", sal="\"Hello!\" y \"I watch TV\" o \"I listen to the radio\" con los gestos; cada niño dice o muestra el suyo.",
            act="**See or hear?** El docente dice un medio (TV, radio, newspaper...); los niños hacen el gesto de ver o de oír.", mat="Su cuerpo; un periódico y una radio, si hay", obs="Quién distingue ver de oír sin mirar al vecino",
            lam="Muestre TV, radio, newspaper, news, documentary y cartoon con ejemplos reales (un periódico, una radio). Los niños imitan y repiten si quieren.",
            f1="What do you watch?", dec="Solo quien quiere: decir \"I watch cartoons\" o \"I listen to the radio\".", decm="Tarjetas de medios",
            t2="Clase 2: mi medio favorito y reto", rep="\"Watch, listen, read\" con los gestos, cada vez más rápido.",
            jp="\"Media\" o \"What do you watch?\" para todo el grupo: los niños señalan lo que oyen.", jps="Tarjetas de medios en el piso: el grupo salta al medio que oye",
            f2="My news", f2m="Ficha 2, lápiz y crayones", f2o="Quién escribe o copia una noticia corta y la cuenta a su pareja",
            hacer="Pida a algunos niños tres medios con el gesto de ver u oír y una frase corta, y marque."),
        "fichas": [
            ficha_a("What do you watch?", "Escucha y señala con tu compañero", [TV, RADIO, NEWSPAPER, NEWS, DOC, CARTOON, WATCH, LISTEN], 4, [5, 1, 3, 4, 0, 2]),
            ficha_b("My news", "Dibuja una noticia del colegio y escribe o copia una frase",
                    [NEWS, TV, NEWSPAPER, RADIO],
                    "\"Miren los medios. Dibujen una noticia del colegio y escriban o copien una frase corta.\" Modele: \"Today is a sunny day.\" El niño repite solo si quiere. Luego la muestra a su pareja.",
                    "Vale cualquier dibujo con una frase escrita o copiada. Si el niño dice la frase, marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "I watch, I listen", "consigna": "Dile a tu compañero qué medio te gusta, o muestra la tarjeta.", "iconos": ["iconos/1f4fa.svg", "iconos/1f91d.svg"],
                  "frases": ["\"I watch cartoons on TV.\"", "\"I listen to the radio.\"", "\"What do you watch?\""],
                  "turnos": "A pregunta (o susurra) \"What do you watch?\". B responde \"I watch…\" o muestra la tarjeta. Cambian. Si A no quiere hablar, solo muestra la tarjeta.",
                  "docente": "Escuche sin interrumpir. Si oye \"veo dibujos\", responda \"yes, cartoons\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([RADIO, TV, NEWSPAPER], 2), item([DOC, NEWS, CARTOON], 1), item([TV, NEWSPAPER, RADIO], 2, "Encierra: I read the newspaper"),
            item([RADIO, TV, CARTOON], 1, "Encierra: My grandfather listens to the radio"), item([NEWS, DOC, CARTOON], 3, "Encierra: I watch cartoons on TV"),
            item([NEWS, CARTOON, NEWSPAPER], 1, "Encierra: I watch the news every night"),
        ], "Con tarjetas, el niño muestra tres medios que usted dice y hace el gesto de ver u oír.",
            ["1 · radio", "2 · cartoon", "3 · gesto de watch o listen"],
            "dibuje las tres opciones de cada fila en el tablero o use las tarjetas; diga la palabra o la frase dos veces."),
        "caritas": [("¿Reconozco los medios en inglés?", "iconos/1f4fa.svg"), ("¿Dije qué veo o qué escucho?", "iconos/1f4fb.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos los medios de comunicación en inglés (TV, radio, newspaper, news, documentary y cartoon) y los verbos watch y listen. Dijimos qué vemos y qué escuchamos.",
                 "palabras": [("TV", "iconos/1f4fa.svg", "televisión", "ti vi"), ("radio", "iconos/1f4fb.svg", "radio", "réidio"), ("newspaper", "iconos/1f4f0.svg", "periódico", "niúspeiper"), ("cartoon", "iconos/1f42d.svg", "dibujos animados", "cartún")],
                 "invitacion": "al ver las noticias o escuchar la radio con el niño, diga el medio en inglés (\"news\", \"radio\"). Pregúntele \"¿qué ves?\"; si responde en español, repita \"I watch…\" en inglés y siga."},
    },
    {
        "id": "narro", "unidad": "p4", "territorio": "Postal, periodo 4 · La emisora y el noticiero del colegio",
        "nombre": "Telling the past", "titulo": "One day, then, finally, when I was younger; walked, played, cooked; used to",
        "objetivo": "que el niño reconozca de oído conectores y verbos regulares en pasado, y cuente con ayuda un hecho corto que responde qué, quién, cuándo y dónde (One day I walked around the park) o cómo era antes (My grandparents used to listen to the radio).",
        "palabras": [
            ("one day", "iconos/1f4c5.svg", "Una hoja de calendario", "un día", "uan dei"), ("then", "iconos/27a1.svg", "Una flecha a la derecha", "luego", "den"),
            ("finally", "iconos/1f3c1.svg", "Una bandera de meta", "finalmente", "fáinali"), ("when I was younger", "iconos/1f476.svg", "Un bebé", "cuando era más joven", "juen ai uas yónguer"),
            ("walked", "iconos/1f6b6.svg", "Una persona que camina", "caminó", "uokt"), ("played", "iconos/26bd.svg", "Un balón", "jugó", "pleid"),
            ("cooked", "iconos/1f373.svg", "Un huevo en la sartén", "cocinó", "kukt"), ("used to", "iconos/abuela-foto.svg", "Una abuela que mira una foto de cuando era niña", "solía", "iust tu"),
        ],
        "frases": [
            "\"**One day**, I **walked** around the park.\" El docente dibuja el parque; el niño repite si quiere.",
            "\"**Then**, I **played** soccer. **Finally**, I **cooked** rice.\" Con tres dibujos en fila.",
            "\"What **did** you do last Saturday?\" El niño responde con un dibujo o señalando.",
            "\"My grandparents **did not** have computers. They **used to** listen to the radio.\" Con una foto o un dibujo antiguo.",
        ],
        "errores": [
            ("Dice \"I walk yesterday\" o \"I walked\" sin ed en la pronunciación (\"walk-ed\")", "El -ed suena distinto en cada verbo", "Repita \"walked\" /uokt/, \"played\" /pleid/ y \"cooked\" /kukt/ con tres dibujos; no corrija en voz alta."),
            ("Dice \"I did walked\"", "Mezcla did con el pasado del verbo", "Repita bien: \"I walked\" y \"did you walk?\" con dos tarjetas distintas."),
            ("Dice \"I used to played\"", "Pone el verbo en pasado después de used to", "Muestre: \"used to\" + verbo base: \"I used to play\"; con una tarjeta para cada parte."),
            ("Olvida then y finally y dice todo junto", "Le cuesta ordenar los sucesos", "Use tarjetas de colores para primero, luego y al final; que las ordene con los dibujos."),
            ("No sabe qué contar", "Cree que su vida \"no es interesante\"", "Ofrezca una anécdota cercana (el fin de semana, un paseo al río) y pida solo una frase."),
        ],
        "entorno": [
            "El fin de semana: el paseo, el partido, el almuerzo con la familia.",
            "Las historias de los abuelos: cómo era Los Patios antes.",
            "Los cuentos y leyendas de la región que se cuentan en casa.",
            "El noticiero del curso, donde cada grupo cuenta algo que pasó en el colegio.",
        ],
        "viene": "first, then, next, last del periodo 1 de primero (los conectores de orden) y los verbos de acción y el presente continuo del periodo 4 de cuarto (sweep, clean; I am sweeping the classroom).",
        "prepara": "sexto (Estándares del MEN, nivel A2), donde se narran hechos pasados con pasado simple regular e irregular en textos cortos (cuando exista el pensum de sexto se confirma el tema exacto).",
        "misiones": {},
        "juegosAula": ["**Noticiero del curso:** cada grupo cuenta una anécdota con tres dibujos (one day, then, finally), sin grabar en la plataforma (imprimible).", "**Tres sucesos en orden:** tres tarjetas de dibujos; el grupo las ordena y dice \"one day, then, finally\".", "**Cuando mis abuelos eran jóvenes** (creado aquí): cada niño pregunta a un adulto algo que \"used to\" y lo dibuja."],
        "laminas": "Una lámina por palabra. Antes de mostrarla, cuente una anécdota breve (un paseo, una cena); los niños dicen qué pasó primero y luego miran la lámina.",
        "clases": clases(
            t1="Clase 1: mi fin de semana", sal="\"Hello! What did you do on Saturday?\" y cada niño señala un dibujo de su fin de semana.",
            act="**Tres sucesos en orden.** El docente cuenta un fin de semana con \"one day, then, finally\" y tres dibujos; los niños los ordenan.", mat="Tarjetas de dibujos de sucesos", obs="Quién ordena los sucesos sin ayuda",
            lam="Muestre one day, then y finally, y los verbos walked, played y cooked con dibujos. Los niños imitan la acción y repiten si quieren.",
            f1="One day…", dec="Solo quien quiere: decir \"One day, I walked\" o \"Then, I played\".", decm="Tarjetas de dibujos",
            t2="Clase 2: cómo era antes y reto", rep="\"Walked, played, cooked\" con gestos y los conectores, cada vez más rápido.",
            jp="\"Past\" o \"What did you do?\" para todo el grupo: los niños señalan lo que oyen.", jps="Tarjetas de verbos en el piso: el grupo salta al verbo que oye",
            f2="My story", f2m="Ficha 2, lápiz y crayones", f2o="Quién cuenta su historia a su pareja",
            hacer="Pida a algunos niños una historia corta con tres dibujos y los conectores, y marque."),
        "fichas": [
            ficha_a("One day…", "Escucha y señala con tu compañero", [ONEDAY, THEN, FINALLY, YOUNGER, WALKED, PLAYED, COOKED, USEDTO], 4, [4, 1, 6, 2, 7, 0]),
            ficha_b("My story", "Dibuja tres sucesos de tu fin de semana y escribe o copia una frase",
                    [ONEDAY, THEN, FINALLY, WALKED],
                    "\"Miren los dibujos. Dibujen tres sucesos de su fin de semana en orden y escriban o copien una frase.\" Modele: \"One day, I walked around the park. Then, I played. Finally, I cooked.\" El niño repite solo si quiere. Luego la muestra a su pareja.",
                    "Vale cualquier dibujo de tres sucesos con una frase escrita o copiada. Si el niño dice la frase, marque pronunciar; si no, no pasa nada."),
        ],
        "decir": {"titulo": "One day…", "consigna": "Cuéntale a tu compañero un hecho corto, o muestra tus dibujos.", "iconos": ["iconos/1f4c5.svg", "iconos/1f91d.svg"],
                  "frases": ["\"One day, I walked around the park.\"", "\"Then, I played soccer.\"", "\"Finally, I cooked rice.\""],
                  "turnos": "A muestra sus tres dibujos y dice (o susurra) \"One day… Then… Finally…\". B señala cada dibujo. Cambian. Si A no quiere hablar, solo muestra los dibujos.",
                  "docente": "Escuche sin interrumpir. Si oye \"un día caminé\", responda \"yes, you walked\" y siga. Marca participar, pronunciar y colaborar. Nadie habla solo frente al grupo."},
        "prueba": prueba([
            item([THEN, FINALLY, ONEDAY], 3), item([PLAYED, WALKED, COOKED], 2, "Encierra: I walked around the park"), item([YOUNGER, FINALLY, THEN], 1, "Encierra: When I was younger, I played soccer"),
            item([COOKED, WALKED, PLAYED], 1, "Encierra: My mother cooked rice yesterday"), item([ONEDAY, USEDTO, THEN], 2, "Encierra: My grandparents used to listen to the radio"),
            item([FINALLY, THEN, YOUNGER], 1, "Encierra: Finally, we went home"),
        ], "Con tres dibujos, el niño cuenta un hecho corto (one day, then, finally) o señala los dibujos en orden.",
            ["1 · one day", "2 · then", "3 · finally"],
            "dibuje las tres opciones de cada fila en el tablero o use las tarjetas; diga la palabra o la frase dos veces."),
        "caritas": [("¿Entiendo el pasado en inglés?", "iconos/1f4c5.svg"), ("¿Conté un hecho en orden?", "iconos/1f3c1.svg"), ("¿Ayudé a mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Aprendimos los conectores one day, then y finally, los verbos walked, played y cooked, y used to para contar cómo era antes. Contamos un hecho corto con tres dibujos.",
                 "palabras": [("one day", "iconos/1f4c5.svg", "un día", "uan dei"), ("then", "iconos/27a1.svg", "luego", "den"), ("finally", "iconos/1f3c1.svg", "finalmente", "fáinali"), ("walked", "iconos/1f6b6.svg", "caminó", "uokt")],
                 "invitacion": "al terminar el día, pídale que cuente qué hizo con \"one day, then, finally\" y tres dibujos. Si responde en español, repita las palabras en inglés y siga."},
    },
]
