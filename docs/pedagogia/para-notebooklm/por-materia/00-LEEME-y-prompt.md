# Revisión por materia y grado: malla, periodos y misiones de los juegos

En esta carpeta hay 24 documentos, uno por materia y grado (`matematicas-0.md` a `matematicas-5.md`, y lo mismo para `espanol`, `ingles` y `artistica`, donde 0 es Transición). Cada uno trae la malla dividida por periodos (temas y desempeños de cada unidad), los juegos de la plataforma y las misiones del mundo 3D con su historia, sus preguntas, sus respuestas correctas y sus pistas.

## Cómo cargarlos
Crea una libreta nueva por materia (o una sola con los 24 archivos; NotebookLM admite hasta 50 fuentes). Agrega también `docs/pedagogia/vision-pedagogica.md` y los PDF del MEN (Documento 16, Documento 21 y Bases Curriculares 2017) y, para Matemáticas y Español, los Estándares Básicos de Competencias y los DBA si los tienes.

## Prompt (pégalo cambiando la materia y el grado)

Eres revisor pedagógico de primaria en Colombia. Revisa SOLO el documento de [MATERIA] grado [GRADO] frente a los documentos oficiales cargados, y no inventes: si algo no se puede comprobar, dilo.

1. **Corrección de contenido.** Revisa cada pregunta de las misiones: ¿la respuesta marcada como correcta lo es realmente?, ¿hay otra opción que también sea correcta?, ¿las cuentas están bien hechas?, ¿hay errores de ortografía, de gramática o de concepto?
2. **Adecuación a la edad.** ¿El vocabulario, los números, las cantidades y la longitud de los textos corresponden a niños de la edad del grado?
3. **Coherencia con la malla.** ¿Cada misión trabaja de verdad el tema y el desempeño de su unidad? Señala misiones que no correspondan o temas de la malla que ninguna misión cubra.
4. **Periodos.** ¿Los temas están en un orden y un periodo razonables, sin saltos ni repeticiones, y con progresión respecto al grado anterior y al siguiente?
5. **Estándares y DBA.** ¿Los desempeños se alinean con los estándares y los DBA del MEN? Cita la página cuando lo afirmes.
6. **Lenguaje.** Marca cualquier mensaje que castigue al niño (por ejemplo «perdiste»), y cualquier texto que mencione marcas o personajes ajenos.
7. **Enfoque y visión.** Compara la misión con `vision-pedagogica.md`: ¿el niño tiene que pensar, o puede acertar por el dibujo, por el tamaño del texto o porque la ayuda le dice el resultado?, ¿la ayuda enseña una forma de llegar a la respuesta?, ¿la situación podría pasarle a un niño de Norte de Santander?, ¿un docente podría proyectarla, imprimirla y conversarla con el grupo?

Responde con una tabla: **Dónde** (unidad y misión) · **Hallazgo** · **Gravedad** (alta, media o baja) · **Cómo corregirlo**. Al final, el top 5 de lo que más urge cambiar. Separa claramente los errores comprobables (cuentas mal hechas, respuestas equivocadas, erratas) de las opiniones pedagógicas.

## Qué hacer con la respuesta
Guarda cada respuesta en esta carpeta con el nombre `revision-<materia>-<grado>.md` y avísame. Yo verifico cada hallazgo contra los archivos reales antes de aplicarlo, porque NotebookLM solo ve estos resúmenes y a veces confunde detalles.
