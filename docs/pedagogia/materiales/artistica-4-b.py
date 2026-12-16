# Materiales del docente de Educación Artística · Grado 4.º · Periodos 3 y 4 (El cuaderno de Goma).
# Solo datos: herramientas/materiales_unidad.py los vuelve documentos de la plataforma.
# Momento de clase: (minutos, "**Título.** qué se hace", ritmo, material, qué observar, sin proyector[, materiales que abre]).
# Ítem del reto: (lo que dice el docente, [(imagen, nombre) x 3 o 4], número de la respuesta).
# Borrador para revisión de docentes; nada aquí afirma resultados medidos.

GUIA = "Goma"
IMAGEN_GUIA = "personajes/goma-saludar.webp"
TERRITORIO = "Goma, página 1"
HORA_TIPO = ("Clase de 45 minutos para cuarto grado: 5 saludo y activación sensorial · 10 vivencia práctica o exploración del lenguaje (hacer) · "
             "10 observación analítica o láminas (mirar) · 10 creación en parejas o ficha en papel · 5 decir (sustentación verbal) · "
             "5 cierre con caritas de autoevaluación. El arte en el segundo semestre de cuarto integra el cálculo visual de áreas y perímetros en baldosas, "
             "la polirritmia de 2 contra 3 en capas sonoras, el dibujo de fachadas y desarrollos planos de la arquitectura regional, y el origami modular simétrico. "
             "Las calcomanías del docente (participar, crear con entusiasmo y colaborar) se registran en la lista impresa del grupo.")

TEMAS = [
    # ------------------------------------------------------------------ 5. Baldosas y jardines
    {
        "id": "baldosas", "unidad": "u5", "territorio": "Goma, periodo 3 · Baldosas y jardines de Norte de Santander", "nombre": "Baldosas y jardines", "titulo": "Diseño modular, áreas por cuadrícula y geometrización del espacio",
        "objetivo": "que el niño calcule y diseñe patrones decorativos para baldosas considerando la medición de áreas y perímetros sobre cuadrículas en el Taller de Cuadrito o en papel, ensamblando jardines y mosaicos modulares.",
        "palabras": [
            ("baldosa modular", "iconos/cuadrado.svg", "Pieza cuadrada decorada que se repite formando un patrón continuo en la superficie"),
            ("área por cuadrícula", "iconos/1f58d.svg", "Medida de la superficie calculada contando los cuadros unitarios cubiertos de color"),
            ("perímetro", "iconos/rectangulo.svg", "Medida del contorno o borde exterior que rodea la baldosa o el jardín"),
            ("patrón geométrico", "iconos/triangulo.svg", "Secuencia organizada de formas y colores que se repite en orden"),
            ("jardín modular", "iconos/1f333.svg", "Composición de baldosas decoradas con vegetación vista desde arriba"),
        ],
        "frases": [
            "\"Diseñamos una baldosa decorativa contando cuántos cuadritos de color cubren su área interna.\"",
            "\"Al juntar cuatro baldosas iguales formamos un mosaico continuo para el patio de Pamplona.\"",
            "\"Calculamos el perímetro sumando los bordes exteriores de la baldosa reticulada.\"",
            "\"Organizamos jardines modulares combinando patrones de flores y hojas en la cuadrícula.\"",
        ],
        "errores": [
            ("Confunde la medida del área (cuadros internos) con el perímetro (borde exterior)", "Comprensión imprecisa de las magnitudes geométricas en la retícula", "Muestre con la crayola: pintar el interior es medir el área; pasar el dedo por el borde es medir el perímetro."),
            ("Deja espacios vacíos al ensamblar las baldosas en el patrón continuo", "Dificultad para encajar el diseño modular", "Oriente al estudiante a hacer coincidir las líneas de las esquinas al adosar cada baldosa."),
            ("Cuenta mal los cuadritos incompletos o en diagonal dentro del área", "Imprecisión al medir superficies compuestas", "Sugiera pintar primero los cuadros completos y luego juntar las dos mitades en un entero."),
        ],
        "entorno": [
            "Las baldosas hidráulicas artesanales de los patios coloniales en Pamplona y Cúcuta.",
            "Los jardines geométricos y senderos decorados del parque principal de Los Patios.",
            "Los mosaicos ornamentales de los pisos históricos en los templos de la región.",
            "La distribución de los cultivos a escala vistos desde lo alto en las laderas del Catatumbo.",
        ],
        "viene": "el tema \"Mandalas simétricos\" de tercero (división regular del círculo, simetría radial y patrones geométricos).",
        "prepara": "el tema \"Dibujo a escala\" de quinto (ampliación y reducción de ilustraciones mediante cuadrícula).",
        "misiones": {},
        "juegosAula": [
            "**El rompecabezas de baldosas:** en equipos unen 4 cuadrados de papel para formar una flor completa en el centro.",
            "**Contadores de área:** el docente señala una figura en la retícula del tablero y los niños cuentan en voz alta su área en cuadritos.",
            "**El perímetro humano:** cuatro estudiantes forman el contorno de una baldosa gigante midiendo sus pasos alrededor."
        ],
        "laminas": "Una lámina ilustrada con baldosas modulares artesanales, patrones de cuadrícula y cálculo gráfico de área y perímetro.",
        "clases": {
            1: {"titulo": "Clase 1: el arte de la baldosa modular", "momentos": [
                (5, "**Saludo de patrones.** Observar el piso del salón y contar cuántas baldosas se unen en una línea", "hacer", "Piso del aula", "Reconocimiento intuitivo del módulo repetido", "Igual"),
                (10, "**Diseño de la baldosa unitaria.** Trazar un patrón geométrico en una cuadrícula de 4x4 contando su área en cuadritos", "hacer", "Hojas cuadriculadas, regla, colores", "Precisión en el conteo de áreas y simetría", "Igual: taller plástico", ["guia"]),
                (10, "**Láminas de baldosas artesanales.** Análisis visual de mosaicos y jardines de Pamplona", "mirar", "Láminas de baldosas modulares", "Identificación visual del patrón que se repite", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Área y patrón decorativo\"** en parejas", "hacer", "Ficha 1, colores", "Cálculo de superficie pintada en la baldosa", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"El área de mi baldosa es de 8 cuadritos rojos y su perímetro mide 16 lados...\"", "decir", "Ficha completada", "Sustentación verbal del área y perímetro", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la atención al detalle y el orden espacial", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: ensamble de jardines y el reto", "momentos": [
                (5, "**Juego del perímetro visual.** Trazar en el tablero dos baldosas de igual área pero distinto perímetro", "hacer", "Tiza y tablero reticulado", "Diferenciación clara entre área y perímetro", "Igual"),
                (10, "**Ensamble de jardines modulares.** Unir 4 baldosas individuales en parejas para formar un gran jardín continuo", "hacer", "Baldozas de papel, tijeras de punta roma, pegante", "Coincidencia de los bordes y continuidad visual", "Igual: taller de composición"),
                (10, "**Ficha 2 \"El gran jardín reticulado\"** en parejas", "hacer", "Ficha 2, crayolas", "Composición colectiva de patrón modular", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre baldosas, área y perímetro)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y figuras en el tablero", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que calcule el área de una figura de 6 cuadritos y marque su perímetro exterior", "decir", "Hoja cuadriculada, lista de cotejo", "Cálculo correcto de superficie y contorno", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Área y patrón decorativo", "consigna": "Pinta la baldosa de modo que 8 cuadritos sean azules y 8 amarillos, y escribe el área total de la baldosa", "iconos": ["iconos/cuadrado.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/cuadrado.svg", "baldosa reticulada"), ("iconos/1f58d.svg", "conteo de áreas")]}],
             "guion": "\"Cuenten con cuidado los cuadritos, de modo que el área total sea de 16 cuadritos decorados.\"",
             "clave": "Distribución del color acertada y cálculo de área igual a 16 unidades cuadradas."},
            {"titulo": "El gran jardín reticulado", "consigna": "Cuenta y escribe el perímetro del borde rojo que rodea el jardín y pinta los triángulos internos", "iconos": ["iconos/rectangulo.svg", "iconos/1f333.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f333.svg", "jardín modular"), ("iconos/triangulo.svg", "triángulos decorativos")]}],
             "guion": "\"Pasen el lápiz por todo el contorno exterior para medir el perímetro del jardín antes de pintar.\"",
             "clave": "Medición precisa del perímetro lineal e integración del diseño de jardín."},
        ],
        "decir": {"titulo": "Mi baldosa modular", "consigna": "Muestra tu baldosa a tu compañero y explícale cuántos cuadritos forman su área interna.", "iconos": ["iconos/cuadrado.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi baldosa modular tiene un área de 16 cuadritos unitarios.\"", "\"El perímetro de mi diseño mide 16 unidades por el borde exterior.\"", "\"Al unir cuatro baldosas se forma un jardín continuo con flores en el centro.\""],
                  "turnos": "Un niño explica el área y perímetro de su pieza mientras su compañero comprueba la continuidad del diseño al adosarlas, y luego cambian.",
                  "docente": "Evalúe los términos matemáticos e integradores: baldosa modular, área, cuadrícula, perímetro y patrón geométrico."},
        "prueba": {"intro": "Goma nos invita a crear baldosas y medir superficies, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra la baldosa cuadrada dividida en cuadrícula para medir su área", [("iconos/cuadrado.svg", "baldosa cuadrícula"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la herramienta de color usada para pintar el área de los cuadros", [("iconos/1f58d.svg", "crayola área"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el rectángulo que representa el borde exterior o perímetro de la figura", [("iconos/rectangulo.svg", "perímetro contorno"), ("iconos/1f3b6.svg", "nota"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra el triángulo geométrico utilizado como patrón decorativo en la baldosa", [("iconos/triangulo.svg", "triángulo patrón"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra el árbol que representa el diseño de un jardín modular visto desde arriba", [("iconos/1f333.svg", "jardín modular"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f3db.svg", "edificio")], 1),
                       ("Encierra los materiales escolares usados para medir y dibujar en papel cuadriculado", [("iconos/270f.svg", "lápiz y regla"), ("iconos/1f574.svg", "baile"), ("iconos/1f483.svg", "baile")], 1),
                   ],
                   "hacer": "Pida al estudiante que dibuje un cuadrado de 3x3 en la cuadrícula, pinte 4 cuadritos (área) y repase el borde con rojo (perímetro).",
                   "observar": ["1 · Traza la figura respetando la retícula", "2 · Identifica el área como la cantidad de cuadros pintados", "3 · Señala el perímetro como la longitud del contorno"],
                   "sinProyector": "Dibuje una cuadrícula de 4x4 en el tablero para ilustrar el conteo de cuadros y bordes."},
        "caritas": [("¿Diseñé baldosas calculando el área en la cuadrícula?", "iconos/cuadrado.svg"), ("¿Diferencié el área interna del perímetro del contorno?", "iconos/rectangulo.svg"), ("¿Trabajé en equipo para formar un gran jardín modular?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Diseñamos baldosas modulares y calculamos el área y perímetro sobre superficies cuadriculadas.",
                 "palabras": [("baldosa", "iconos/cuadrado.svg"), ("área", "iconos/1f58d.svg"), ("perímetro", "iconos/rectangulo.svg")],
                 "invitacion": "Busquen en casa las baldosas del piso y jueguen a contar cuántos cuadros forman el área de una sección del salón."}
    },
    # ------------------------------------------------------------------ 6. Polirritmia y lectura
    {
        "id": "polirritmia", "unidad": "u6", "territorio": "Goma, periodo 3 · Ritmos e instrumentos de Norte de Santander", "nombre": "Polirritmia y lectura", "titulo": "Capas sonoras, 2 contra 3 y partituras no convencionales",
        "objetivo": "que el niño interprete esquemas polirrítmicos sencillos superponiendo dos capas de percusión con timbres diferenciados en la Banda de Goma o con instrumentos escolares, leyendo partituras no convencionales.",
        "palabras": [
            ("polirritmia", "iconos/1f3b6.svg", "Superposición de dos o más ritmos distintos ejecutados al mismo tiempo"),
            ("ritmo de 2 contra 3", "iconos/1f941.svg", "Simultaneidad donde una voz marca 2 pulsos mientras otra marca 3 pulsos en el mismo tiempo"),
            ("capa sonora", "iconos/1f550.svg", "Línea rítmica independiente que se combina con otras para enriquecer la textura musical"),
            ("partitura gráfica", "iconos/1f4d6.svg", "Representación no convencional del sonido mediante símbolos, colores y niveles"),
            ("mínimo común múltiplo", "iconos/1f3b5.svg", "Punto matemático exacto donde los pulsos de diferentes ritmos vuelven a coincidir"),
        ],
        "frases": [
            "\"Una mano percute dos golpes de tambora mientras la otra percute tres golpes de maraca simultáneamente.\"",
            "\"Leemos la partitura gráfica de dos capas: la línea roja marca el ritmo binario y la azul el ternario.\"",
            "\"El punto donde ambos ritmos coinciden representa el mínimo común múltiplo en la matemática del pulso.\"",
            "\"Escuchamos cómo las dos capas sonoras se entrelazan creando la riqueza polirrítmica de la región.\"",
        ],
        "errores": [
            ("Termina acelerando para que los dos ritmos coincidan a la fuerza", "Falta de independencia motriz en las manos", "Ensaye cada capa por separado con metrónomo lento antes de intentar cruzarlas."),
            ("Confunde la lectura gráfica leyendo las dos líneas como si fueran consecutivas en lugar de simultáneas", "Dificultad para leer partituras de dos capas verticales", "Con dos lápices, muestre cómo ambas manos descienden juntas sobre la hoja siguiendo la vertical."),
            ("Pierde el pulso base al intentar marcar el 3 contra el 2", "Inestabilidad en la subdivisión del tiempo", "Utilice la frase rítmica verbal 'tengo pan, como pan' para encajar el patrón de 2 contra 3."),
        ],
        "entorno": [
            "La combinación de tambora (ritmo base) y maracas (repique) en las murgas de Cúcuta y Los Patios.",
            "Los ritmos cruzados del tiple y la guacharaca en los bambucos y torbellinos de Pamplona.",
            "El sonido simultáneo de las campanas del templo y el reloj de la plaza sonando a distintos intervalos.",
            "El canto cruzado de distintas especies de aves al amanecer en los bosques del Catatumbo.",
        ],
        "viene": "el tema \"Ecos y sumas rítmicas\" de primer grado o \"Fracciones sonoras\" de tercero (agrupación aditiva y subdivisión del pulso).",
        "prepara": "el tema \"Composición rítmica\" de quinto (creación de estructuras rítmicas binarias con reglas estrictas por compás).",
        "misiones": {},
        "juegosAula": [
            "**El reloj de dos manos:** la mano derecha percute 2 toques sobre el muslo mientras la izquierda percute 3 sobre la mesa.",
            "**El coro polirrítmico:** el grupo A dice 'pam, pam' (2) mientras el grupo B dice 'taca, taca, taca' (3) al mismo tiempo.",
            "**Coincidencias en el tablero:** marcan en la cuadrícula los pulsos de 2 y de 3 marcando con un círculo el cuadro donde se cruzan."
        ],
        "laminas": "Una lámina ilustrada con partituras no convencionales de dos niveles, esquemas de 2 contra 3 y coincidencia de pulsos.",
        "clases": {
            1: {"titulo": "Clase 1: la magia del 2 contra 3", "momentos": [
                (5, "**Saludo de dos ritmos.** Un lado del salón aplaude 2 veces y el otro 3 veces en la misma duración", "hacer", "Palmas grupales", "Sincronía e independencia de los grupos sonoros", "Igual"),
                (10, "**Percusión disociada.** Practicar la percusión de 2 golpes en la mesa con mano derecha y 3 con la izquierda", "hacer", "Mesas, claves, maracas", "Independencia motriz y control de subdivisión", "Igual: taller de percusión", ["guia"]),
                (10, "**Láminas de partitura gráfica.** Lectura visual de las dos capas sonoras superpuestas", "mirar", "Láminas de partitura no convencional", "Comprensión de la simultaneidad vertical de la lectura", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Partitura de dos capas\"** en parejas", "hacer", "Ficha 1, colores", "Lectura y marcado de simultaneidad rítmica", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Nuestra polirritmia combina 2 golpes de tambor con 3 de maraca que coinciden en el primer tiempo...\"", "decir", "Partitura leída", "Sustentación verbal de la polirritmia", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la coordinación y escucha analítica", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: ensamble polirrítmico y el reto", "momentos": [
                (5, "**Ejercicio del mínimo común múltiplo.** Contar 1-2-3-4-5-6 marcando aplauso en los múltiplos de 2 y de 3", "hacer", "Voz y palmas", "Comprensión matemática del cruce de tiempos", "Igual"),
                (10, "**Ensamble instrumental por capas.** Crear una pieza musical breve con tamboras (capa 1) y guacharacas (capa 2)", "hacer", "Instrumentos de percusión escolares", "Riqueza tímbrica y mantenimiento de capas independientes", "Igual: ensamble rítmico"),
                (10, "**Ficha 2 \"El mapa de coincidencias\"** en parejas", "hacer", "Ficha 2, crayolas", "Identificación gráfica del punto de coincidencia sonora", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre polirritmia, capas y 2 contra 3)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y ejecución de ritmos en vivo", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que percute un patrón de 2 contra 3 usando palmas y pies", "decir", "Instrumento de percusión, lista de cotejo", "Ejecución precisa de las dos capas sonoras", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Partitura de dos capas", "consigna": "Pinta con rojo los círculos de la capa superior (2 golpes) y con azul los de la capa inferior (3 golpes)", "iconos": ["iconos/1f3b6.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3b6.svg", "capa binaria 2"), ("iconos/1f941.svg", "capa ternaria 3")]}],
             "guion": "\"Sigan con el dedo ambas líneas al mismo tiempo para ver dónde suenan juntas.\"",
             "clave": "Identificación correcta de las dos capas independientes y su punto inicial simultáneo."},
            {"titulo": "El mapa de coincidencias", "consigna": "Encierra con una estrella el cuadro donde el ritmo de 2 y el ritmo de 3 suenan al mismo tiempo (mínimo común múltiplo)", "iconos": ["iconos/1f550.svg", "iconos/1f3b5.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f550.svg", "reloj de coincidencia"), ("iconos/1f4d6.svg", "partitura gráfica")]}],
             "guion": "\"Cuenten hasta 6: verán que en el número 6 ambos ritmos vuelven a dar el golpe juntos.\"",
             "clave": "Reconocimiento gráfico del punto exacto de coincidencia polirrítmica."},
        ],
        "decir": {"titulo": "Nuestra polirritmia regional", "consigna": "Muestra tu partitura a tu compañero y percutan juntos las dos capas sonoras diferenciadas.", "iconos": ["iconos/1f3b6.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi polirritmia superpone una capa de 2 golpes con una capa de 3 golpes.\"", "\"Las dos líneas sonoras suenan al mismo tiempo creando una textura compleja.\"", "\"El punto de coincidencia representa el mínimo común múltiplo de la secuencia.\""],
                  "turnos": "Un niño ejecuta la capa binaria mientras su compañero interpreta la capa ternaria, y luego intercambian roles.",
                  "docente": "Evalúe la apropiación conceptual y rítmica: polirritmia, capas sonoras, 2 contra 3, partitura gráfica y coincidencia."},
        "prueba": {"intro": "Goma nos invita a explorar la polirritmia y leer partituras de capas, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra las notas musicales que representan la polirritmia o superposición de ritmos", [("iconos/1f3b6.svg", "polirritmia notas"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la tambora utilizada para marcar la capa sonora rítmica de base", [("iconos/1f941.svg", "tambora capa 1"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el reloj que representa la medición exacta del pulso y coincidencia de capas", [("iconos/1f550.svg", "reloj coincidencia"), ("iconos/1f3a8.svg", "paleta"), ("iconos/cuadrado.svg", "cuadrado")], 1),
                       ("Encierra el libro o partitura gráfica no convencional usada para leer dos capas a la vez", [("iconos/1f4d6.svg", "partitura gráfica"), ("iconos/1f333.svg", "árbol"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la figura de nota que representa la coincidencia de pulsos en la secuencia", [("iconos/1f3b5.svg", "nota coincidente"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f3db.svg", "edificio")], 1),
                       ("Encierra la herramienta empleada para escribir símbolos sonoros en la partitura", [("iconos/270f.svg", "lápiz partitura"), ("iconos/1f574.svg", "baile"), ("iconos/1f483.svg", "baile")], 1),
                   ],
                   "hacer": "Pida al estudiante que lea una partitura gráfica de 2 líneas y percute simultáneamente 2 toques con la mano derecha y 3 con la izquierda.",
                   "observar": ["1 · Lee la partitura de dos capas simultáneas", "2 · Mantiene la independencia sonora de cada mano", "3 · Identifica el momento de coincidencia inicial"],
                   "sinProyector": "Dibuje en el tablero dos líneas de puntos (una de 2 y otra de 3) marcando con una X las coincidencias."},
        "caritas": [("¿Interpreté polirritmias combinando dos capas sonoras?", "iconos/1f3b6.svg"), ("¿Leí partituras gráficas de dos niveles con precisión?", "iconos/1f4d6.svg"), ("¿Escuché y sincronicé mi ritmo respetando el de mi compañero?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Interpretamos polirritmias de 2 contra 3 combinando capas sonoras y partituras gráficas.",
                 "palabras": [("polirritmia", "iconos/1f3b6.svg"), ("capa", "iconos/1f550.svg"), ("partitura", "iconos/1f4d6.svg")],
                 "invitacion": "Jueguen en casa a percutir dos ritmos distintos sobre la mesa (uno con palmas y otro con nudillos) al mismo tiempo."}
    },
    # ------------------------------------------------------------------ 7. Arquitectura espacial
    {
        "id": "arquitectura", "unidad": "u7", "territorio": "Goma, periodo 4 · Arquitectura tradicional de Norte de Santander", "nombre": "Arquitectura espacial", "titulo": "Planos a escala, fachadas tradicionales y desarrollos planos",
        "objetivo": "que el niño dibuje en el Lienzo Digital o en papel los planos y las fachadas a escala de viviendas tradicionales de bahareque de la región, reconociendo el desarrollo plano de sus cuerpos geométricos.",
        "palabras": [
            ("desarrollo plano", "iconos/1f4e6.svg", "Plantilla en dos dimensiones que al doblarse por las aristas forma un cuerpo tridimensional"),
            ("fachada a escala", "iconos/1f3e0.svg", "Representación del frente de una casa tradicional respetando las proporciones en cuadrícula"),
            ("prisma rectangular", "iconos/cuadrado.svg", "Cuerpo geométrico tridimensional formado por seis caras rectangulares"),
            ("área superficial", "iconos/rectangulo.svg", "Suma total del área de todas las caras planas que forman la estructura"),
            ("bahareque tradicional", "iconos/1fa9f.svg", "Técnica constructiva regional con barro, caña y tejas de arcilla"),
        ],
        "frases": [
            "\"Dibujamos la fachada colonial de Pamplona sobre la cuadrícula respetando las proporciones de puertas y ventanas.\"",
            "\"El desarrollo plano de la casita de bahareque despliega sus seis caras antes de armarla en tres dimensiones.\"",
            "\"La estructura principal de la vivienda corresponde a un prisma rectangular con techo en pirámide.\"",
            "\"Calculamos el área superficial sumando la medida de todas las paredes del desarrollo plano.\"",
        ],
        "errores": [
            ("Ovida incluir las pestañas de pegado en el desarrollo plano de la casa", "Dificultad para visualizar el ensamblaje tridimensional", "Muestre que sin pestañas las paredes no se pueden sostener unidas al doblar las aristas."),
            ("Desproporciona el tamaño de las ventanas respecto a la fachada principal", "Falta de control de escala en el dibujo", "Utilice la cuadrícula como guía: la puerta mide 4 cuadros de alto y las ventanas 2 cuadros."),
            ("Confunde la vista en plano frontal (fachada) con el cuerpo tridimensional terminado", "Dificultad para alternar entre el plano 2D y el objeto 3D", "Despliegue una caja de cartón frente al grupo para mostrar cómo pasa de 3D a plano 2D."),
        ],
        "entorno": [
            "Las históricas casas de bahareque con techos de teja y aleros de madera en Pamplona.",
            "La arquitectura colonial del centro histórico de Cúcuta y los templos de la región.",
            "Las viviendas rurales de bahareque y madera adaptadas al clima en el Catatumbo.",
            "Las maquetas urbanas e históricas expuestas en los museos de Norte de Santander.",
        ],
        "viene": "el tema \"Escenarios de bahareque\" de segundo o " "Paisaje y perspectiva" " de tercero (dibujo de planos cercanos/lejanos y fachadas por capas).",
        "prepara": "el tema \"Plano y escenografía\" de quinto (localización por coordenadas cartesianas y utilería a escala).",
        "misiones": {},
        "juegosAula": [
            "**El desarmador de cajas:** arman y desarman cajas pequeñas de medicina descubriendo su desarrollo plano desplegado.",
            "**Arquitectos de cuadrícula:** en parejas dibujan la fachada de su casa soñada respetando una escala de 1 cuadro = 1 metro.",
            "**Plegadores de aristas:** repasan con la regla las líneas de doblez de un desarrollo plano comprobando cómo se levantan los muros."
        ],
        "laminas": "Una lámina ilustrada con desarrollos planos de prismas, fachadas tradicionales de bahareque y armado de maquetas a escala.",
        "clases": {
            1: {"titulo": "Clase 1: dibujando fachadas a escala", "momentos": [
                (5, "**Saludo de arquitectos.** Observar la pared del salón e identificar sus partes: base, puerta, ventanas y techo", "hacer", "Paredes del aula", "Reconocimiento de elementos arquitectónicos", "Igual"),
                (10, "**Trazado de fachadas en cuadrícula.** Dibujar la fachada de una vivienda tradicional respetando proporciones en cuadritos", "hacer", "Hojas cuadriculadas, regla, colores", "Mantenimiento de la escala y la proporción", "Igual: taller de dibujo", ["guia"]),
                (10, "**Láminas de arquitectura regional.** Análisis de casas de bahareque de Pamplona y Cúcuta", "mirar", "Láminas de arquitectura colonial", "Reconocimiento gráfico de detalles tradicionales", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"La fachada colonial\"** en parejas", "hacer", "Ficha 1, colores", "Dibujo proporcional de puertas y ventanas decorativas", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Nuestra fachada a escala mide 8 cuadros de ancho y representa el bahareque con tejas...\"", "decir", "Fachada dibujada", "Explicación verbal de la escala y materiales", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración del rigor en la escala y la creatividad", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: el desarrollo plano y el reto", "momentos": [
                (5, "**Demostración 2D a 3D.** Plegar un desarrollo plano de cartulina frente al grupo para formar un prisma rectangular", "hacer", "Plantilla de papel", "Comprensión del paso del dibujo al cuerpo geométrico", "Igual"),
                (10, "**Construcción de maquetas.** Recortar y armar el desarrollo plano de una casa de bahareque calculando su área superficial", "hacer", "Ficha imprimible, tijeras de punta roma, pegante", "Destreza fina al doblar aristas y unir pestañas", "Igual: taller tridimensional"),
                (10, "**Ficha 2 \"El desarrollo de la vivienda\"** en parejas", "hacer", "Ficha 2, pegante, tijeras de punta roma", "Ensamble de la maqueta tridimensional", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre fachadas, desarrollos planos y prismas)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y exhibición de maquetas", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que señale las 6 caras rectangulares en el desarrollo plano de su maqueta", "decir", "Maqueta de papel, lista de cotejo", "Identificación precisa de las caras y aristas", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "La fachada colonial", "consigna": "Dibuja a escala en la cuadrícula una puerta de 4 cuadros de alto y dos ventanas de 2 cuadros de alto en la fachada", "iconos": ["iconos/1f3e0.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f3e0.svg", "fachada colonial"), ("iconos/1fa9f.svg", "ventana a escala")]}],
             "guion": "\"Utilicen la regla sobre la cuadrícula para que las ventanas queden exactamente a la misma altura.\"",
             "clave": "Trazado proporcional correcto de los elementos de la fachada sobre la cuadrícula."},
            {"titulo": "El desarrollo de la vivienda", "consigna": "Recorta el desarrollo plano por la línea punteada, dobla por las aristas y pega las pestañas para armar la casa 3D", "iconos": ["iconos/1f4e6.svg", "iconos/2702.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/1f4e6.svg", "desarrollo plano"), ("iconos/cuadrado.svg", "prisma rectangular")]}],
             "guion": "\"Miren cómo las 6 caras planas se unen para formar el volumen de la casita de bahareque.\"",
             "clave": "Ensamble limpio y preciso del cuerpo tridimensional a partir del desarrollo plano."},
        ],
        "decir": {"titulo": "Nuestra vivienda tradicional", "consigna": "Muestra tu maqueta a tu compañero y explícale cómo el desarrollo plano se transformó en un cuerpo tridimensional.", "iconos": ["iconos/1f3e0.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Mi fachada a escala respeta las proporciones de las casas de bahareque de Pamplona.\"", "\"El desarrollo plano desplegado tiene 6 caras rectangulares que forman un prisma.\"", "\"Calculamos el área superficial sumando las medidas de todas las paredes de la maqueta.\""],
                  "turnos": "Un niño presenta su maqueta tridimensional mientras su compañero describe cómo se plegaron las aristas desde el dibujo en plano, y luego cambian.",
                  "docente": "Evalúe los conceptos plástico-matemáticos: fachada a escala, desarrollo plano, prisma rectangular, área superficial y bahareque."},
        "prueba": {"intro": "Goma nos invita a construir arquitectura y entender formas espaciales, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra la casa o fachada a escala representativa de la arquitectura regional", [("iconos/1f3e0.svg", "fachada casa"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra la caja o desarrollo plano desplegado en dos dimensiones", [("iconos/1f4e6.svg", "desarrollo plano"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra la ventana de bahareque dibujada a escala dentro de la fachada", [("iconos/1fa9f.svg", "ventana escala"), ("iconos/1f3b6.svg", "nota"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra la figura de un prisma rectangular formado por seis caras planas", [("iconos/cuadrado.svg", "prisma caras"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra las tijeras de punta roma utilizadas para recortar las pestañas del desarrollo plano", [("iconos/2702.svg", "tijeras de punta roma"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f3db.svg", "edificio")], 1),
                       ("Encierra el rectángulo que representa la pared frontal en el plano bidimensional", [("iconos/rectangulo.svg", "pared rectangular"), ("iconos/1f574.svg", "baile"), ("iconos/1f483.svg", "baile")], 1),
                   ],
                   "hacer": "Pida al estudiante que despliegue una plantilla en papel, señale sus 6 caras (desarrollo plano) y las doble para formar una caja.",
                   "observar": ["1 · Reconoce el desarrollo plano bidimensional", "2 · Dobla correctamente las aristas sin romper el papel", "3 · Ensambla la estructura del prisma tridimensional"],
                   "sinProyector": "Utilice una caja de cartón desplegada en el tablero para mostrar las caras y pestañas."},
        "caritas": [("¿Dibujé fachadas tradicionales respetando proporciones a escala?", "iconos/1f3e0.svg"), ("¿Armé maquetas tridimensionales a partir de desarrollos planos?", "iconos/1f4e6.svg"), ("¿Colaboré con mi grupo en el montaje de la maqueta arquitectónica?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Dibujamos fachadas a escala y armamos maquetas de viviendas tradicionales usando desarrollos planos.",
                 "palabras": [("fachada", "iconos/1f3e0.svg"), ("desarrollo", "iconos/1f4e6.svg"), ("prisma", "iconos/cuadrado.svg")],
                 "invitacion": "Desarmen juntos en casa una caja de cartón pequeña para observar su desarrollo plano y contar sus 6 caras."}
    },
    # ------------------------------------------------------------------ 8. Ejes y pliegues modulares
    {
        "id": "origami", "unidad": "u8", "territorio": "Goma, periodo 4 · Geometría y arte modular de Norte de Santander", "nombre": "Ejes y pliegues modulares", "titulo": "Origami modular, simetría rotacional y poliedros estrellados",
        "objetivo": "que el niño explore composiciones de origami modular siguiendo en pantalla o en guías ilustradas los pasos del ensamble simétrico de varias piezas plegadas, reconociendo poliedros y simetría rotacional.",
        "palabras": [
            ("origami modular", "iconos/2702.svg", "Técnica de plegado que ensambla varios módulos idénticos de papel sin usar pegante"),
            ("módulo de pliegue", "iconos/cuadrado.svg", "Pieza individual doblada que se encaja con otras para construir una figura tridimensional"),
            ("simetría rotacional", "iconos/circulo.svg", "Propiedad de una figura de verse idéntica al girar un determinado ángulo sobre su centro"),
            ("poliedro estrellado", "iconos/triangulo.svg", "Cuerpo geométrico de múltiples caras y puntas armadas por módulos de papel"),
            ("ángulo de plegado", "iconos/1f58d.svg", "Inclinación del doblez que determina el encaje perfecto de las piezas"),
        ],
        "frases": [
            "\"Doblamos cuatro módulos idénticos de papel siguiendo los pasos ilustrados del origami modular.\"",
            "\"Encajamos las solapas de cada módulo en los bolsillos del siguiente sin utilizar pegante.\"",
            "\"La estrella tridimensional terminada presenta simetría rotacional al girarla sobre su centro.\"",
            "\"Analizamos los ángulos de plegado para garantizar que todas las puntas del poliedro encajen con precisión.\"",
        ],
        "errores": [
            ("Pliega los módulos en direcciones opuestas (inversión de simetría)", "Imprecisión al seguir la secuencia visual de doblado", "Verifique que todos los módulos tengan la solapa doblada exactamente hacia el mismo lado antes de ensamblar."),
            ("Fuerza las piezas intentando pegarlas en lugar de deslizar las solapas en los bolsillos", "Comprensión incompleta de la técnica de ensamblaje modular", "Muestre cómo la solapa de papel entra suavemente dentro del bolsillo del módulo vecino fijándolo por presión."),
            ("Confunde la simetría axial (reflejo) con la simetría rotacional (giro ordenado)", "Dificultad conceptual entre tipos de simetría", "Haga girar el módulo 90 grados frente al grupo para demostrar que la figura coincide al rotar."),
        ],
        "entorno": [
            "Las estructuras decorativas y rosetones de papel en las fiestas tradicionales de Pamplona.",
            "Los patrones geométricos estrellados inspirados en las flores silvestres del páramo de Santurbán.",
            "Las artesanías y tejados geométricos modulares expuestos en las ferias artesanales de Cúcuta.",
            "Las formaciones cristalinas de la roca y los minerales encontrados en las montañas de Norte de Santander.",
        ],
        "viene": "el tema \"Pliegues y formas geométricas\" de segundo grado (origami sencillo de piezas individuales).",
        "prepara": "el tema \"Lienzo por capas\" o \"Muestra interactiva\" de quinto (composición artística avanzada y curaduría del portafolio digital).",
        "misiones": {},
        "juegosAula": [
            "**La cadena de módulos:** cada estudiante pliega un módulo idéntico en su mesa y luego se unen por parejas para ensamblar.",
            "**El girasol rotacional:** hacen girar sobre la mesa una estrella de 4 puntas comprobando cuántas veces coincide la figura al rotar.",
            "**El inspector de solapas:** en parejas revisan que todos los pliegues tengan los mismos ángulos bien marcados con la uña."
        ],
        "laminas": "Una lámina ilustrada con secuencia de doblado modular paso a paso, encaje de solapas y bolsillos, y poliedros modulares.",
        "clases": {
            1: {"titulo": "Clase 1: doblando módulos idénticos", "momentos": [
                (5, "**Saludo de pliegues.** Tomar un cuadrado de papel y marcar su diagonal comprobando los dos triángulos iguales", "hacer", "Papel cuadrado", "Precisión inicial en el marcado de dobleces", "Igual"),
                (10, "**Plegado de módulos Sonobe.** Seguir la secuencia de 5 pasos para doblar 4 módulos de papel idénticos", "hacer", "Papeles cuadrados de colores, regla", "Repetición exacta de los pasos y pliegues firmes", "Igual: taller de origami", ["guia"]),
                (10, "**Láminas de origami modular.** Análisis de los ángulos de doblez y simetría rotacional", "mirar", "Láminas de secuencias de doblado", "Reconocimiento gráfico del ensamblaje por solapas", "Láminas impresas", ["laminas"]),
                (10, "**Ficha 1 \"Pasos del módulo\"** en parejas", "hacer", "Ficha 1, colores", "Secuenciación gráfica de los pasos de plegado", "Igual", ["ficha-1"]),
                (5, "**Decir.** \"Mis 4 módulos son idénticos y sus solapas dobladas hacia la derecha permiten el encaje...\"", "decir", "Módulos doblados", "Explicación verbal del proceso de doblado", "Igual", ["decir"]),
                (5, "**Cierre.** Hoja de caritas", "autoevaluar", "Hoja de caritas", "Valoración de la paciencia, precisión y perseverancia", "Igual", ["caritas"]),
            ]},
            2: {"titulo": "Clase 2: ensamble del poliedro y el reto", "momentos": [
                (5, "**Prueba de encaje.** Demostrar cómo una solapa entra en el bolsillo de otro módulo sin romper el papel", "hacer", "Módulos de prueba", "Comprensión del ensamblaje por presión", "Igual"),
                (10, "**Ensamble de la estrella tridimensional.** Encajar los 4 módulos para armar un poliedro estrellado con simetría rotacional", "hacer", "Módulos doblados", "Firmeza del cuerpo tridimensional y belleza del patrón", "Igual: taller de ensamble"),
                (10, "**Ficha 2 \"La estrella simétrica\"** en parejas", "hacer", "Ficha 2, colores", "Comprobación visual de los ejes de simetría rotacional", "Igual", ["ficha-2"]),
                (10, "**El reto de Goma** (6 ítems sobre origami modular, simetría y poliedros)", "mirar", "Tarjetas o proyector", "Clave de respuestas", "Lectura del docente y exhibición de poliedros modulares", ["prueba"]),
                (5, "**Observación de hacer.** Pedir al estudiante que demuestre el encaje de una solapa en un bolsillo y gire la figura 90 grados", "decir", "Poliedro de papel, lista de cotejo", "Ensamble perfecto y comprobación de la simetría rotacional", "Igual"),
                (5, "**Cierre.** Caritas y nota para la casa", "autoevaluar", "Hoja de caritas; nota a la familia", "", "Igual", ["caritas", "casa"]),
            ]},
        },
        "fichas": [
            {"titulo": "Pasos del módulo", "consigna": "Enumera del 1 al 4 los pasos para doblar el módulo de origami y pinta de verde las solapas de encaje", "iconos": ["iconos/2702.svg", "iconos/270f.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/cuadrado.svg", "papel inicial"), ("iconos/2702.svg", "módulo con solapas")]}],
             "guion": "\"Verifiquen que el paso 4 tenga las dos solapas listas para entrar en los bolsillos.\"",
             "clave": "Ordenación secuencial correcta de las etapas de doblado del módulo."},
            {"titulo": "La estrella simétrica", "consigna": "Pinta con patrones de colores la estrella modular acabada de modo que mantenga simetría rotacional al girar", "iconos": ["iconos/circulo.svg", "iconos/triangulo.svg"],
             "imagenes": [{"columnas": 2, "items": [("iconos/triangulo.svg", "poliedro estrellado"), ("iconos/circulo.svg", "simetría rotacional")]}],
             "guion": "\"Giren la hoja un cuarto de vuelta: los colores deben verse en la misma posición.\"",
             "clave": "Aplicación cromática armónica y coherente con la simetría rotacional."},
        ],
        "decir": {"titulo": "Nuestro poliedro modular", "consigna": "Muestra tu figura terminada a tu compañero y explícale cómo encajaron los módulos sin usar pegante.", "iconos": ["iconos/2702.svg", "iconos/1f91d.svg"],
                  "frases": ["\"Construimos una estrella tridimensional usando la técnica del origami modular.\"", "\"Las solapas de cada módulo encajan perfectamente dentro de los bolsillos del siguiente.\"", "\"La figura terminada tiene simetría rotacional porque se ve igual al girarla sobre su centro.\""],
                  "turnos": "Un niño muestra cómo encajó las solapas de su poliedro mientras su compañero comprueba la simetría rotacional girando la pieza, y luego cambian.",
                  "docente": "Evalúe el dominio del lenguaje técnico-artístico: origami modular, solapas, bolsillos, simetría rotacional y poliedro estrellado."},
        "prueba": {"intro": "Goma nos invita a crear arte tridimensional con papel y geometría, así que escucha con atención cada consigna que el docente leerá dos veces.",
                   "items": [
                       ("Encierra las tijeras de punta roma empleadas para preparar el papel cuadrado de origami modular", [("iconos/2702.svg", "tijeras de punta roma"), ("iconos/1f58d.svg", "puntos"), ("iconos/circulo.svg", "círculo")], 1),
                       ("Encierra el módulo cuadrado de papel que sirve de base para los pliegues idénticos", [("iconos/cuadrado.svg", "módulo base"), ("iconos/1f5fa.svg", "mapa"), ("iconos/triangulo.svg", "triángulo")], 1),
                       ("Encierra el círculo que representa la simetría rotacional de la figura al girar", [("iconos/circulo.svg", "simetría rotacional"), ("iconos/1f3b6.svg", "nota"), ("iconos/rectangulo.svg", "rectángulo")], 1),
                       ("Encierra el poliedro o triángulo estrellado formado al ensamblar las piezas dobladas", [("iconos/triangulo.svg", "poliedro estrellado"), ("iconos/1f941.svg", "tambor"), ("iconos/1f4d6.svg", "libro")], 1),
                       ("Encierra la crayola usada para marcar la dirección de los ángulos de doblado", [("iconos/1f58d.svg", "marcador ángulo"), ("iconos/1f33b.svg", "girasol"), ("iconos/1f3db.svg", "edificio")], 1),
                       ("Encierra los elementos de dibujo usados para diseñar el patrón de encaje modular", [("iconos/270f.svg", "lápiz patrón"), ("iconos/1f574.svg", "baile"), ("iconos/1f483.svg", "baile")], 1),
                   ],
                   "hacer": "Pida al estudiante que tome dos módulos doblados, deslice la solapa de uno dentro del bolsillo del otro y explique la rotación.",
                   "observar": ["1 · Encaja la solapa sin arrugar el papel ni usar pegante", "2 · Mantiene la firmeza de la unión por presión", "3 · Identifica la coincidencia gráfica al girar la pieza"],
                   "sinProyector": "Muestre en el tablero los esquemas de solapa y bolsillo para guiar el ensamble manual."},
        "caritas": [("¿Doblé módulos idénticos de papel con precisión en los pliegues?", "iconos/2702.svg"), ("¿Ensamblé poliedros tridimensionales reconociendo la simetría rotacional?", "iconos/circulo.svg"), ("¿Compartí trucos de encaje y ayudé a mis compañeros en el taller?", "iconos/1f91d.svg")],
        "casa": {"vimos": "Construimos poliedros tridimensionales y estrellas usando origami modular y simetría rotacional.",
                 "palabras": [("origami", "iconos/2702.svg"), ("módulo", "iconos/cuadrado.svg"), ("rotacional", "iconos/circulo.svg")],
                 "invitacion": "Enseñen a un familiar a doblar un módulo sencillo de papel y ensamblen juntos una figura simétrica para la casa."}
    },
]

# Temas: u5: baldosas, u6: polirritmia, u7: arquitectura, u8: origami
# Codepoints: cuadrado, 1f58d, rectangulo, triangulo, 1f333, 1f3b6, 1f941, 1f550, 1f4d6, 1f3b5, 1f4e6, 1f3e0, 1fa9f, 2702, circulo, 1f91d, 1f3a8, 1f5fa, 1f3db, 1f33b, 270f, 1f574, 1f483