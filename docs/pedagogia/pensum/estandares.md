# Estándares del Ministerio que trabaja cada unidad · Matemáticas e Inglés

Los textos son **literales** y salen de los documentos del MEN; no se corrigen, se copian. La relación entre cada estándar y cada unidad es una propuesta nuestra, para revisar con docentes. Español lleva los suyos por factores en `espanol.md`, Artística no tiene Estándares Básicos y en transición tampoco existen.

- **Matemáticas:** *Estándares Básicos de Competencias en Lenguaje, Matemáticas, Ciencias y Ciudadanas* (MEN, 2006), pp. 80–84. <https://www.mineducacion.gov.co/1621/articles-340021_recurso_1.pdf>
- **Inglés:** *Guía 22. Estándares Básicos de Competencias en Lenguas Extranjeras: Inglés* (MEN, 2006), pp. 18–21. <https://www.mineducacion.gov.co/1621/articles-115174_archivo_pdf.pdf>

Para cambiar el estándar de una unidad se cambia su código en la primera tabla, se corre `python -X utf8 herramientas/pensum_a_json.py` y después `python -X utf8 herramientas/referentes_a_materiales.py`.

## Unidades

| Cartilla | Unidad | Estándares |
| --- | --- | --- |
| matematicas-1 | u1 | N1, N7 |
| matematicas-1 | u2 | N8, E9 |
| matematicas-1 | u3 | N5, N6 |
| matematicas-1 | u4 | E1, E8 |
| matematicas-1 | u5 | N8, N10 |
| matematicas-1 | u6 | V3, N10 |
| matematicas-1 | u7 | M1, M3 |
| matematicas-1 | u8 | A4, V2 |
| matematicas-2 | u1 | N5, V4 |
| matematicas-2 | u2 | N8, N10 |
| matematicas-2 | u3 | N9, V1 |
| matematicas-2 | u4 | E3, E9 |
| matematicas-2 | u5 | M3, M6 |
| matematicas-2 | u6 | E1, E2 |
| matematicas-2 | u7 | N10, V3 |
| matematicas-2 | u8 | A4, A6 |
| matematicas-3 | u1 | N5, N7 |
| matematicas-3 | u2 | N8, V3 |
| matematicas-3 | u3 | N9, N10 |
| matematicas-3 | u4 | N7, N10 |
| matematicas-3 | u5 | N4, N3 |
| matematicas-3 | u6 | M4, M5 |
| matematicas-3 | u7 | M1, M3, E8 |
| matematicas-3 | u8 | E5, V1, A7 |
| matematicas-4 | u1 | N4, N5 |
| matematicas-4 | u2 | N12, V2 |
| matematicas-4 | u3 | N1, N2 |
| matematicas-4 | u4 | N1, N6 |
| matematicas-4 | u5 | N3, N10 |
| matematicas-4 | u6 | M2, M7 |
| matematicas-4 | u7 | E3, E7 |
| matematicas-4 | u8 | V4, A1, A4 |
| matematicas-5 | u1 | N8, N12 |
| matematicas-5 | u2 | N5, N11 |
| matematicas-5 | u3 | N1, N3 |
| matematicas-5 | u4 | N7, N9, V3 |
| matematicas-5 | u5 | M4, M7 |
| matematicas-5 | u6 | E1, E4 |
| matematicas-5 | u7 | V1, V3 |
| matematicas-5 | u8 | A1, A6, A4 |
| ingles-1 | p1 | ES11, MO4 |
| ingles-1 | p2 | LE3, MO8 |
| ingles-1 | p3 | LE2, CO6 |
| ingles-1 | p4 | ES6, EC2 |
| ingles-2 | p1 | ES11, MO3 |
| ingles-2 | p2 | EC4, MO5 |
| ingles-2 | p3 | LE3, MO8 |
| ingles-2 | p4 | ES10, EC5 |
| ingles-3 | p1 | CO2, MO2 |
| ingles-3 | p2 | LE4, ES11 |
| ingles-3 | p3 | MO6, CO6 |
| ingles-3 | p4 | LE1, EC3 |
| ingles-4 | p1 | LE2, MO3 |
| ingles-4 | p2 | CO7, CO5 |
| ingles-4 | p3 | LE2, EC6 |
| ingles-4 | p4 | ES7, EC2 |
| ingles-5 | p1 | ES8, MO8 |
| ingles-5 | p2 | EC4, CO5 |
| ingles-5 | p3 | LE2, MO8 |
| ingles-5 | p4 | LE9, EC5 |

## Temas de entrada de Inglés 3.°

El MEN ubica estos tres temas en transición y 1.°. En 3.° sirven de entrada o nivelación (ver la sección 11 de `ingles.md`), así que retoman el DBA del grado donde nacen y no pertenecen a un periodo.

| Tema | DBA que retoma | Estándares | Desempeños | Formación integral |
| --- | --- | --- | --- | --- |
| escuela | ingles-1 2 | LE2, CO6 | Saber: reconoce de oído los nombres de diez útiles escolares; Saber hacer: dice el nombre de sus útiles o los señala cuando alguien los nombra; Saber ser: cuida los útiles que usa con otros | EM, presta sus útiles y devuelve los que le prestan |
| colores | ingles-0 2 | LE1, CO6 | Saber: reconoce de oído los nombres de diez colores; Saber hacer: dice de qué color son los objetos que ve en su casa y en el salón; Saber ser: escucha con respeto el color que prefiere cada compañero | RV, acepta que cada quien escoja colores distintos a los suyos |
| numeros | ingles-1 1 | ES3, CO8 | Saber: reconoce de oído los números del uno al diez; Saber hacer: cuenta en inglés los objetos del salón hasta diez; Saber ser: participa en los juegos de conteo y anima a los demás | HR, espera su turno al contar con otros |

## Matemáticas, al terminar 3.°

| Código | Grupo | Estándar |
| --- | --- | --- |
| N1 | Pensamiento numérico | Reconozco significados del número en diferentes contextos (medición, conteo, comparación, codificación, localización entre otros). |
| N2 | Pensamiento numérico | Describo, comparo y cuantifico situaciones con números, en diferentes contextos y con diversas representaciones. |
| N3 | Pensamiento numérico | Describo situaciones que requieren el uso de medidas relativas. |
| N4 | Pensamiento numérico | Describo situaciones de medición utilizando fracciones comunes. |
| N5 | Pensamiento numérico | Uso representaciones –principalmente concretas y pictóricas– para explicar el valor de posición en el sistema de numeración decimal. |
| N6 | Pensamiento numérico | Uso representaciones –principalmente concretas y pictóricas– para realizar equivalencias de un número en las diferentes unidades del sistema decimal. |
| N7 | Pensamiento numérico | Reconozco propiedades de los números (ser par, ser impar, etc.) y relaciones entre ellos (ser mayor que, ser menor que, ser múltiplo de, ser divisible por, etc.) en diferentes contextos. |
| N8 | Pensamiento numérico | Resuelvo y formulo problemas en situaciones aditivas de composición y de transformación. |
| N9 | Pensamiento numérico | Resuelvo y formulo problemas en situaciones de variación proporcional. |
| N10 | Pensamiento numérico | Uso diversas estrategias de cálculo (especialmente cálculo mental) y de estimación para resolver problemas en situaciones aditivas y multiplicativas. |
| N11 | Pensamiento numérico | Identifico, si a la luz de los datos de un problema, los resultados obtenidos son o no razonables. |
| N12 | Pensamiento numérico | Identifico regularidades y propiedades de los números utilizando diferentes instrumentos de cálculo (calculadoras, ábacos, bloques multibase, etc.). |
| E1 | Pensamiento espacial | Diferencio atributos y propiedades de objetos tridimensionales. |
| E2 | Pensamiento espacial | Dibujo y describo cuerpos o figuras tridimensionales en distintas posiciones y tamaños. |
| E3 | Pensamiento espacial | Reconozco nociones de horizontalidad, verticalidad, paralelismo y perpendicularidad en distintos contextos y su condición relativa con respecto a diferentes sistemas de referencia. |
| E4 | Pensamiento espacial | Represento el espacio circundante para establecer relaciones espaciales. |
| E5 | Pensamiento espacial | Reconozco y aplico traslaciones y giros sobre una figura. |
| E6 | Pensamiento espacial | Reconozco y valoro simetrías en distintos aspectos del arte y el diseño. |
| E7 | Pensamiento espacial | Reconozco congruencia y semejanza entre figuras (ampliar, reducir). |
| E8 | Pensamiento espacial | Realizo construcciones y diseños utilizando cuerpos y figuras geométricas tridimensionales y dibujos o figuras geométricas bidimensionales. |
| E9 | Pensamiento espacial | Desarrollo habilidades para relacionar dirección, distancia y posición en el espacio. |
| M1 | Pensamiento métrico | Reconozco en los objetos propiedades o atributos que se puedan medir (longitud, área, volumen, capacidad, peso y masa) y, en los eventos, su duración. |
| M2 | Pensamiento métrico | Comparo y ordeno objetos respecto a atributos medibles. |
| M3 | Pensamiento métrico | Realizo y describo procesos de medición con patrones arbitrarios y algunos estandarizados, de acuerdo al contexto. |
| M4 | Pensamiento métrico | Analizo y explico sobre la pertinencia de patrones e instrumentos en procesos de medición. |
| M5 | Pensamiento métrico | Realizo estimaciones de medidas requeridas en la resolución de problemas relativos particularmente a la vida social, económica y de las ciencias. |
| M6 | Pensamiento métrico | Reconozco el uso de las magnitudes y sus unidades de medida en situaciones aditivas y multiplicativas. |
| A1 | Pensamiento aleatorio | Clasifico y organizo datos de acuerdo a cualidades y atributos y los presento en tablas. |
| A2 | Pensamiento aleatorio | Interpreto cualitativamente datos referidos a situaciones del entorno escolar. |
| A3 | Pensamiento aleatorio | Describo situaciones o eventos a partir de un conjunto de datos. |
| A4 | Pensamiento aleatorio | Represento datos relativos a mi entorno usando objetos concretos, pictogramas y diagramas de barras. |
| A5 | Pensamiento aleatorio | Identifico regularidades y tendencias en un conjunto de datos. |
| A6 | Pensamiento aleatorio | Explico –desde mi experiencia– la posibilidad o imposibilidad de ocurrencia de eventos cotidianos. |
| A7 | Pensamiento aleatorio | Predigo si la posibilidad de ocurrencia de un evento es mayor que la de otro. |
| A8 | Pensamiento aleatorio | Resuelvo y formulo preguntas que requieran para su solución coleccionar y analizar datos del entorno próximo. |
| V1 | Pensamiento variacional | Reconozco y describo regularidades y patrones en distintos contextos (numérico, geométrico, musical, entre otros). |
| V2 | Pensamiento variacional | Describo cualitativamente situaciones de cambio y variación utilizando el lenguaje natural, dibujos y gráficas. |
| V3 | Pensamiento variacional | Reconozco y genero equivalencias entre expresiones numéricas y describo cómo cambian los símbolos aunque el valor siga igual. |
| V4 | Pensamiento variacional | Construyo secuencias numéricas y geométricas utilizando propiedades de los números y de las figuras geométricas. |

## Matemáticas, al terminar 5.°

| Código | Grupo | Estándar |
| --- | --- | --- |
| N1 | Pensamiento numérico | Interpreto las fracciones en diferentes contextos: situaciones de medición, relaciones parte todo, cociente, razones y proporciones. |
| N2 | Pensamiento numérico | Identifico y uso medidas relativas en distintos contextos. |
| N3 | Pensamiento numérico | Utilizo la notación decimal para expresar fracciones en diferentes contextos y relaciono estas dos notaciones con la de los porcentajes. |
| N4 | Pensamiento numérico | Justifico el valor de posición en el sistema de numeración decimal en relación con el conteo recurrente de unidades. |
| N5 | Pensamiento numérico | Resuelvo y formulo problemas cuya estrategia de solución requiera de las relaciones y propiedades de los números naturales y sus operaciones. |
| N6 | Pensamiento numérico | Resuelvo y formulo problemas en situaciones aditivas de composición, transformación, comparación e igualación. |
| N7 | Pensamiento numérico | Resuelvo y formulo problemas en situaciones de proporcionalidad directa, inversa y producto de medidas. |
| N8 | Pensamiento numérico | Identifico la potenciación y la radicación en contextos matemáticos y no matemáticos. |
| N9 | Pensamiento numérico | Modelo situaciones de dependencia mediante la proporcionalidad directa e inversa. |
| N10 | Pensamiento numérico | Uso diversas estrategias de cálculo y de estimación para resolver problemas en situaciones aditivas y multiplicativas. |
| N11 | Pensamiento numérico | Identifico, en el contexto de una situación, la necesidad de un cálculo exacto o aproximado y lo razonable de los resultados obtenidos. |
| N12 | Pensamiento numérico | Justifico regularidades y propiedades de los números, sus relaciones y operaciones. |
| E1 | Pensamiento espacial | Comparo y clasifico objetos tridimensionales de acuerdo con componentes (caras, lados) y propiedades. |
| E2 | Pensamiento espacial | Comparo y clasifico figuras bidimensionales de acuerdo con sus componentes (ángulos, vértices) y características. |
| E3 | Pensamiento espacial | Identifico, represento y utilizo ángulos en giros, aberturas, inclinaciones, figuras, puntas y esquinas en situaciones estáticas y dinámicas. |
| E4 | Pensamiento espacial | Utilizo sistemas de coordenadas para especificar localizaciones y describir relaciones espaciales. |
| E5 | Pensamiento espacial | Identifico y justifico relaciones de congruencia y semejanza entre figuras. |
| E6 | Pensamiento espacial | Construyo y descompongo figuras y sólidos a partir de condiciones dadas. |
| E7 | Pensamiento espacial | Conjeturo y verifico los resultados de aplicar transformaciones a figuras en el plano para construir diseños. |
| E8 | Pensamiento espacial | Construyo objetos tridimensionales a partir de representaciones bidimensionales y puedo realizar el proceso contrario en contextos de arte, diseño y arquitectura. |
| M1 | Pensamiento métrico | Diferencio y ordeno, en objetos y eventos, propiedades o atributos que se puedan medir (longitudes, distancias, áreas de superficies, volúmenes de cuerpos sólidos, volúmenes de líquidos y capacidades de recipientes; pesos y masa de cuerpos sólidos; duración de eventos o procesos; amplitud de ángulos). |
| M2 | Pensamiento métrico | Selecciono unidades, tanto convencionales como estandarizadas, apropiadas para diferentes mediciones. |
| M3 | Pensamiento métrico | Utilizo y justifico el uso de la estimación para resolver problemas relativos a la vida social, económica y de las ciencias, utilizando rangos de variación. |
| M4 | Pensamiento métrico | Utilizo diferentes procedimientos de cálculo para hallar el área de la superficie exterior y el volumen de algunos cuerpos sólidos. |
| M5 | Pensamiento métrico | Justifico relaciones de dependencia del área y volumen, respecto a las dimensiones de figuras y sólidos. |
| M6 | Pensamiento métrico | Reconozco el uso de algunas magnitudes (longitud, área, volumen, capacidad, peso y masa, duración, rapidez, temperatura) y de algunas de las unidades que se usan para medir cantidades de la magnitud respectiva en situaciones aditivas y multiplicativas. |
| M7 | Pensamiento métrico | Describo y argumento relaciones entre el perímetro y el área de figuras diferentes, cuando se fija una de estas medidas. |
| A1 | Pensamiento aleatorio | Represento datos usando tablas y gráficas (pictogramas, gráficas de barras, diagramas de líneas, diagramas circulares). |
| A2 | Pensamiento aleatorio | Comparo diferentes representaciones del mismo conjunto de datos. |
| A3 | Pensamiento aleatorio | Interpreto información presentada en tablas y gráficas. (pictogramas, gráficas de barras, diagramas de líneas, diagramas circulares). |
| A4 | Pensamiento aleatorio | Conjeturo y pongo a prueba predicciones acerca de la posibilidad de ocurrencia de eventos. |
| A5 | Pensamiento aleatorio | Describo la manera como parecen distribuirse los distintos datos de un conjunto de ellos y la comparo con la manera como se distribuyen en otros conjuntos de datos. |
| A6 | Pensamiento aleatorio | Uso e interpreto la media (o promedio) y la mediana y comparo lo que indican. |
| A7 | Pensamiento aleatorio | Resuelvo y formulo problemas a partir de un conjunto de datos provenientes de observaciones, consultas o experimentos. |
| V1 | Pensamiento variacional | Describo e interpreto variaciones representadas en gráficos. |
| V2 | Pensamiento variacional | Predigo patrones de variación en una secuencia numérica, geométrica o gráfica. |
| V3 | Pensamiento variacional | Represento y relaciono patrones numéricos con tablas y reglas verbales. |
| V4 | Pensamiento variacional | Analizo y explico relaciones de dependencia entre cantidades que varían en el tiempo con cierta regularidad en situaciones económicas, sociales y de las ciencias naturales. |
| V5 | Pensamiento variacional | Construyo igualdades y desigualdades numéricas como representación de relaciones entre distintos datos. |

## Inglés, de 1.° a 3.° (Principiante, A1)

| Código | Grupo | Estándar |
| --- | --- | --- |
| ES1 | Escucha | Reconozco cuando me hablan en inglés y reacciono de manera verbal y no verbal. |
| ES2 | Escucha | Entiendo cuando me saludan y se despiden de mí. |
| ES3 | Escucha | Sigo instrucciones relacionadas con actividades de clase y recreativas propuestas por mi profesor. |
| ES4 | Escucha | Comprendo canciones, rimas y rondas infantiles, y lo demuestro con gestos y movimientos. |
| ES5 | Escucha | Demuestro comprensión de preguntas sencillas sobre mí, mi familia y mi entorno. |
| ES6 | Escucha | Comprendo descripciones cortas y sencillas de objetos y lugares conocidos. |
| ES7 | Escucha | Identifico a las personas que participan en una conversación. |
| ES8 | Escucha | Sigo la secuencia de un cuento corto apoyado en imágenes. |
| ES9 | Escucha | Entiendo la idea general de una historia contada por mi profesor cuando se apoya en movimientos, gestos y cambios de voz. |
| ES10 | Escucha | Reconozco que hay otras personas como yo que se comunican en inglés. |
| ES11 | Escucha | Comprendo secuencias relacionadas con hábitos y rutinas. |
| LE1 | Lectura | Identifico palabras relacionadas entre sí sobre temas que me son familiares. |
| LE2 | Lectura | Reconozco palabras y frases cortas en inglés en libros, objetos, juguetes, propagandas y lugares de mi escuela. |
| LE3 | Lectura | Relaciono ilustraciones con oraciones simples. |
| LE4 | Lectura | Reconozco y sigo instrucciones sencillas, si están ilustradas. |
| LE5 | Lectura | Puedo predecir una historia a partir del título, las ilustraciones y las palabras clave. |
| LE6 | Lectura | Sigo la secuencia de una historia sencilla. |
| LE7 | Lectura | Utilizo diagramas para organizar la información de cuentos cortos leídos en clase. |
| LE8 | Lectura | Disfruto la lectura como una actividad de esparcimiento que me ayuda a descubrir el mundo. |
| EC1 | Escritura | Copio y transcribo palabras que comprendo y que uso con frecuencia en el salón de clase. |
| EC2 | Escritura | Escribo el nombre de lugares y elementos que reconozco en una ilustración. |
| EC3 | Escritura | Respondo brevemente a las preguntas “qué, quién, cuándo y dónde”, si se refieren a mi familia, mis amigos o mi colegio. |
| EC4 | Escritura | Escribo información personal en formatos sencillos. |
| EC5 | Escritura | Escribo mensajes de invitación y felicitación usando formatos sencillos. |
| EC6 | Escritura | Demuestro conocimiento de las estructuras básicas del inglés. |
| MO1 | Monólogos | Recito y canto rimas, poemas y trabalenguas que comprendo, con ritmo y entonación adecuados. |
| MO2 | Monólogos | Expreso mis sentimientos y estados de ánimo. |
| MO3 | Monólogos | Menciono lo que me gusta y lo que no me gusta. |
| MO4 | Monólogos | Describo lo que estoy haciendo. |
| MO5 | Monólogos | Nombro algunas cosas que puedo hacer y que no puedo hacer. |
| MO6 | Monólogos | Describo lo que hacen algunos miembros de mi comunidad. |
| MO7 | Monólogos | Uso gestos y movimientos corporales para hacerme entender mejor. |
| MO8 | Monólogos | Describo algunas características de mí mismo, de otras personas, de animales, de lugares y del clima. |
| MO9 | Monólogos | Participo en representaciones cortas; memorizo y comprendo los parlamentos. |
| CO1 | Conversación | Respondo a saludos y a despedidas. |
| CO2 | Conversación | Respondo a preguntas sobre cómo me siento. |
| CO3 | Conversación | Uso expresiones cotidianas para expresar mis necesidades inmediatas en el aula. |
| CO4 | Conversación | Utilizo el lenguaje no verbal cuando no puedo responder verbalmente a preguntas sobre mis preferencias. Por ejemplo, asintiendo o negando con la cabeza. |
| CO5 | Conversación | Expreso e indico necesidades personales básicas relacionadas con el aula. |
| CO6 | Conversación | Respondo a preguntas sobre personas, objetos y lugares de mi entorno. |
| CO7 | Conversación | Pido que me repitan el mensaje cuando no lo comprendo. |
| CO8 | Conversación | Participo activamente en juegos de palabras y rondas. |
| CO9 | Conversación | Refuerzo con gestos lo que digo para hacerme entender. |

## Inglés, 4.° y 5.° (Básico 1, A2.1)

| Código | Grupo | Estándar |
| --- | --- | --- |
| ES1 | Escucha | Sigo atentamente lo que dicen mi profesor y mis compañeros durante un juego o una actividad. |
| ES2 | Escucha | Participo en juegos y actividades siguiendo instrucciones simples. |
| ES3 | Escucha | Identifico los nombres de los personajes y los eventos principales de un cuento leído por el profesor y apoyado en imágenes, videos o cualquier tipo de material visual. |
| ES4 | Escucha | Reconozco algunos estados de ánimo a través del tono o volumen de voz en una historia leída por el profesor o en una grabación. |
| ES5 | Escucha | Identifico de quién me hablan a partir de su descripción física. |
| ES6 | Escucha | Comprendo información personal proporcionada por mis compañeros y mi profesor. |
| ES7 | Escucha | Identifico objetos, personas y acciones que me son conocidas en un texto descriptivo corto leído por el profesor. |
| ES8 | Escucha | Identifico la secuencia de las acciones y las asocio con los momentos del día, cuando alguien describe su rutina diaria. |
| ES9 | Escucha | Memorizo y sigo el ritmo de canciones populares de países angloparlantes. |
| LE1 | Lectura | Asocio un dibujo con su descripción escrita. |
| LE2 | Lectura | Comprendo descripciones cortas sobre personas, lugares y acciones conocidas. |
| LE3 | Lectura | Ubico en un texto corto los lugares y momentos en que suceden las acciones. |
| LE4 | Lectura | Identifico las acciones en una secuencia corta de eventos. |
| LE5 | Lectura | Utilizo gráficas para representar la información más relevante de un texto. |
| LE6 | Lectura | Utilizo el diccionario como apoyo a la comprensión de textos. |
| LE7 | Lectura | Identifico elementos culturales como nombres propios y lugares, en textos sencillos. |
| LE8 | Lectura | Leo y entiendo textos auténticos y sencillos sobre acontecimientos concretos asociados a tradiciones culturales que conozco (cumpleaños, navidad, etc.). |
| LE9 | Lectura | Reconozco, en un texto narrativo corto, aspectos como qué, quién, cuándo y dónde. |
| LE10 | Lectura | Participo en juegos de búsqueda de palabras desconocidas. |
| EC1 | Escritura | Escribo sobre temas de mi interés. |
| EC2 | Escritura | Escribo descripciones y narraciones cortas basadas en una secuencia de ilustraciones. |
| EC3 | Escritura | Escribo tarjetas con mensajes cortos de felicitación o invitación. |
| EC4 | Escritura | Describo los rasgos personales de gente de mi entorno. |
| EC5 | Escritura | Enlazo frases y oraciones usando conectores que expresan secuencia y adición. |
| EC6 | Escritura | Escribo textos cortos que describen mi estado de ánimo y mis preferencias. |
| EC7 | Escritura | Uso adecuadamente estructuras y patrones gramaticales de uso frecuente. |
| EC8 | Escritura | Verifico la ortografía de las palabras que escribo con frecuencia. |
| EC9 | Escritura | Escribo pequeñas historias que me imagino. |
| MO1 | Monólogos | Me describo a mí o a otra persona conocida, con frases simples y cortas, teniendo en cuenta su edad y sus características físicas. |
| MO2 | Monólogos | Uso oraciones cortas para decir lo que puedo o no puedo hacer. |
| MO3 | Monólogos | Deletreo palabras que me son conocidas. |
| MO4 | Monólogos | Expreso en una palabra o frase corta, cómo me siento. |
| MO5 | Monólogos | Digo un texto corto memorizado en una dramatización, ayudándome con gestos. |
| MO6 | Monólogos | Describo con oraciones simples el clima y determino la ropa necesaria, según corresponda. |
| MO7 | Monólogos | Recito un trabalenguas sencillo o una rima, o canto el coro de una canción. |
| MO8 | Monólogos | Hablo de las actividades que realizo habitualmente. |
| MO9 | Monólogos | Busco oportunidades para usar lo que sé en inglés. |
| MO10 | Monólogos | Puedo hablar de cantidades y contar objetos hasta mil. |
| CO1 | Conversación | Respondo a preguntas personales como nombre, edad, nacionalidad y dirección, con apoyo de repeticiones cuando sea necesario. |
| CO2 | Conversación | Puedo saludar de acuerdo con la hora del día, de forma natural y apropiada. |
| CO3 | Conversación | Saludo cortésmente de acuerdo con la edad y rango del interlocutor. |
| CO4 | Conversación | Solicito a mi profesor y a mis compañeros que me aclaren una duda o me expliquen algo sobre lo que hablamos. |
| CO5 | Conversación | Pido y acepto disculpas de forma simple y cortés. |
| CO6 | Conversación | Sigo y doy instrucciones básicas cuando participo en juegos conocidos. |
| CO7 | Conversación | Mantengo una conversación simple en inglés con un compañero cuando desarrollo una actividad de aula. |
| CO8 | Conversación | Pregunto y respondo sobre las características físicas de objetos familiares. |
| CO9 | Conversación | Respondo preguntas sobre mis gustos y preferencias. |
| CO10 | Conversación | Puedo cortésmente llamar la atención de mi profesor con una frase corta. |
