# Auditoría del 24 de diciembre de 2026

Rama `claude/auditoria-24-dic` (copia de trabajo `wt-auditoria`), que sale de `0857a96`, es decir, de lo publicado. Nada de esto está publicado.

**Punto de partida:** `claude/pendientes-23-dic` ya está contenida en lo publicado (0 commits propios), tanto en la plataforma como el arreglo del Taller de Cuadrito.

## Avance por tema

| Tema | Estado |
| --- | --- |
| 1. Recorrido por rol | hecho; falta la batería completa de pruebas |
| 2. Seguridad y datos de los niños | hecho; la 033 espera decisión |
| 3. Fichas, evaluaciones, tareas, repaso y proyección | evaluaciones y ayudas al fallar hechas; faltan dibujos de Gemini en Artística |
| 4. Juegos y mundo 3D | rally y ayudas al fallar hechos; falta el resto |
| 5. Velocidad y peso | pendiente |
| 6. Inclusión | pendiente |

## Hallado y arreglado

Todo en la rama local, comprobado antes y después. «R» = lo encontró `scripts/pruebas/recorrido-roles.mjs`.

### En toda la plataforma
- **Doble espacio en la letra del niño** («Bienvenido a  El», «Pelota de  Fútbol», también en las fichas impresas). La causa era la propia Didact Gothic, que ensancha el espacio antes de algunas mayúsculas. Se corrigió una copia de la letra (`src/letras/`, la licencia lo permite) y se cambió solo eso.

### Niño y familia
- La pelota salía cortada por debajo en «¡Hola!» y, con «menos movimiento», quedaba aplastada: ahora se ve entera y redonda.
- El ejemplo que ve quien entra sin tarjeta tenía fechas fijas (tareas vencidas el 11 de diciembre, «Miércoles, 9 de diciembre»): ahora siempre son de esta semana. También decía «silabas y palabras del salon», sin tildes ni mayúscula.
- 31 textos medían entre 11 y 13 px (Tarea del día, ¡Nueva!, Cambio importante, contadores): ahora miden 14 px. Los botones «Escuchar» de Videos pasaron de 44 a 48 px (R).
- `/tarjeta`: las teclas y las casillas casi no se veían sobre el papel; ahora tienen borde. El botón para el código del niño muestra cómo es (SNJ-7K4P), que es el que traen hoy las tarjetas impresas.
- Un repaso sin contenido le decía al niño «Aquí irá este repaso»; ahora le dice que se está preparando y que juegue otro tema.

### Docente
- **Informe:** la tarjeta «Avance por materia» ponía 0 % en las materias que ese informe no consulta, y un padre o rector lo leería como que no se trabajó. Se quitó, y «Promedio» ahora se llama «Participación», que es lo que mide. Los títulos ya caben en el celular, y «Estrellas» se llama «Calcomanías», como en el resto.
- **Armar ficha:** «Transición» se salía de su botón de grado, en celular y en computador (R).
- **Mi mes:** los enlaces de las clases medían 18 y 25 px de alto en el celular; ahora 44. En tableta, los días también (R).
- Diez avisos decían al docente «se activa con la migración 024» y parecidos; ahora hablan de «la próxima actualización».

### Evaluaciones, tarjetas y fichas
- **Evaluaciones que no se podían contestar:** en matemáticas, español e inglés, 173 preguntas tenían la respuesta correcta igual a otra opción; 67 pruebas la traían en el mismo puesto 4 veces o más, y 48 siempre de primera (45 de Artística). Siete audios de matemáticas de transición decían algo distinto de lo escrito, y las preguntas de inglés las leía una voz en español. Se corrigieron las 1.104 preguntas de esas materias y se escribieron 288 nuevas para Artística. `scripts/pruebas/evaluaciones.mjs` lo comprueba.
- **Tarjetas de Artística:** muchas mostraban un dibujo que no era lo que decían (la estatua salía como moái, el cóndor como águila). Ahora cada una muestra su palabra.
- **Fichas de Artística:** pedían trazar, contar o completar algo que la hoja no traía. Las 96 ya tienen su hoja, sus textos y sus 144 preguntas de caritas. En 36, las figuras hechas por código pasaron a ser dibujos de Gemini; las demás esperan 34 hojas por pedir.
- **Papel:** las 1.392 hojas de las 24 cartillas se miden con `scripts/pruebas/papel.mjs`. Una ficha de inglés de 4.° perdía su última fila, y los dibujos de la evaluación del niño pasaron de 12 a 27 mm.
- **Dibujos:** hay 718 nombres con dibujo a color y 484 con versión de línea para imprimir.
- **Una falla sin arreglar:** el dibujo a color de «saltar» muestra un balón, y no un niño que salta. Se ve en rondas de transición y en dos temas de inglés.

### Ayudas al fallar (Revisión 4 del rally)
- Varias pistas solo repetían la pregunta («Suena la al inicio») o ya decían la respuesta. Ahora cada pregunta tiene dos ayudas distintas: una nueva al primer fallo y otra más concreta al segundo, sin decir la respuesta.
- **Plataforma:** 1.077 preguntas del repaso con segunda ayuda, 52 primeras reescritas, 72 parejas en cuentos y juegos cortos, y 94 ayudas de palabras. En ordenar y unir brilla la pieza o la pareja. En inglés, la palabra suena en inglés y la ayuda en español.
- **Juegos 3D:** 144 retos de la vida diaria, 193 preguntas de misiones y 29 palabras en inglés, en rally, vuelo, carrera, surf, linterna, pesca y juego del banco.
- **La voz decía «metrosás» en lugar de «más»** en el rally y en el resumen de la carrera, porque convertía la «m» en «metros». Arreglado, con control en `verificar-ayudas.ts`.
- El juego del banco en el 3D mostraba emojis: ahora trae 394 dibujos propios y quedan 43 por dibujar.
- Pruebas nuevas: `ayudas-al-fallar.mjs` y `verificar-ayudas.ts`. `repaso-todos.mjs` mide cada pantalla también con las dos ayudas.
- Falta: revisión de NotebookLM, jugar con dos fallos el vuelo, la carrera, el surf, la linterna y la pesca, y dar segunda ayuda a las 1.070 pistas de las misiones de los vecinos.

### Norma colombiana (detalle en `docs/pedagogia/norma-vigente-2026.md`)
- 42 citas oficiales estaban cambiadas desde el 6 de diciembre: volvieron a ser literales y ahora están selladas (271), así que una prueba avisa si alguien las altera.
- 23 unidades de matemáticas mostraban «plantilla nueva» y las 48 de Artística prometían herramientas que no existen: se corrigieron los textos y 43 desempeños que dependían de ellas.
- Transición pedía nota numérica y los textos atribuían los números de la escala al Decreto 1290: ya no.
- La guía de inglés de 3.° traía una nota interna y un dato falso, visibles en el sitio publicado: arreglado aquí, sin publicar.
- Los planeadores no decían cuál estándar, mezclaban 45 y 55 minutos y salían apretados en una hoja: corregido.
- Inglés tenía huecos frente a las listas de Cambridge (de 84 % en transición a 50 % en 4.°): 24 rutinas nuevas los cubren.

### Descanso y ayuda
- Pausa acordada en la casa del niño, con la misma letra grande del mundo 3D (24 y 20 px), y canales de ayuda para la familia sin que el título tape el texto.

### Rally (copia de trabajo del mundo 3D)
- Respuestas colgadas del puente y transparentes, carrera más larga con la pregunta anunciada antes, cámara que sigue las curvas, rampas rehechas, carros nuevos y garaje.
- Los cuatro amigos son los pilotos y nadie se sale del carro ni atraviesa piezas en curvas y saltos.
- «Compruébalo en casa» sale según el grado y el tema, con cosas que hay en cualquier casa, y la tarjeta descartada se nota sin perder la palabra.

### Pruebas
- `recorrido-roles.mjs` (nueva) recorre los cinco roles, a cualquier ancho, y avisa de texto cortado, botones chicos o sin nombre, letra chica, imágenes rotas, texto técnico, emojis y errores. A 390 y 1366 pasó de 18 pantallas por mirar a ninguna falla real.
- `herramientas/prueba_bd.mjs`: en Windows, un archivo ocupado al cerrar tapaba el resultado de la prueba.

## Hallado y necesita decisión de Manuel

**Lo que está bien en seguridad:** todas las tablas tienen reglas por fila; sin sesión no se lee nada (comprobado también en la base real, solo leyendo); un docente no ve grupos ajenos, un coordinador no ve otro colegio, un niño solo ve lo suyo, y nadie puede subirse de rol. `npm audit`: 0 vulnerabilidades.

1. **Migración 033 (redactada y probada en local, SIN aplicar; paso 39 de `supabase/PASOS-MANUEL.md`):**
   - El dueño de la plataforma puede leer notas con observación, asistencia, excusas (a veces de salud), resultados de tareas y chat de todos los grupos. No hace falta para administrar y va contra los datos mínimos.
   - El coordinador no puede crear ni pasar grupos a un docente que se registró por enlace: hoy solo sirve para los invitados por correo.
   - El ánimo del día acepta fechas como 2099.
   - Un permiso de borrado masivo que no se usa.
2. **Cambio de docente en un grupo:** el nuevo no ve los ajustes razonables (PIAR), los refuerzos, las dimensiones de transición ni la bitácora que dejó el anterior, y el coordinador tampoco ve los ajustes. Hay que decidir qué se hereda.
3. **Cambiar solo la clave de un niño** no cierra las sesiones que ya estaban abiertas en otros celulares («Renovar la tarjeta» sí las cierra).

## Falta por revisar

- **Imprescindible para las pruebas con profes:** terminar los dibujos de las fichas de Artística, traer el mundo 3D nuevo con `npm run mundo`, repetir a solas `gama-baja`, `contar-ordenar`, `mapa-rio`, `juegos-proyectables`, `golf-tienda-repaso` (posible falla real de la tienda a 390 y 1280), `operacion-silabas-leer` y `uso-anonimo`, y pasar `recorrido-roles` con todo junto.
- **Puede venir después:** velocidad y peso en celulares sencillos, inclusión en todas las vistas, demás pistas y juegos, y el resto del banco de repasos.
- **Voces por grabar:** la lista sale de `herramientas/voces/textos.py`; esperan el pago de ElevenLabs. Mientras tanto sigue sonando la voz del aparato donde no hay grabación.
- **Textos por NotebookLM:** ninguno de los textos nuevos ha pasado todavía por esa revisión. Los 25 archivos están listos en `fabrica-videos/para-notebook/textos/`.
- **Paso a paso para seguir:** `fabrica-videos/SEGUIR-AUDITORIA.md` y `fabrica-videos/auditoria-herramientas/NOTAS-TECNICAS.md`.

## Propuestas de mejora (docente, coordinador, estudiante y juegos)

## Después de la auditoría (pedido de Manuel, 24 dic)
- Optimizar la skill de videos: más calidad, menos tiempo de render y animación más fluida. Mirar primero qué usa la sesión «Tareas pendientes del proyecto» para no cambiarle nada antes de las 5:57 p. m.

## Pedidos del 24 de diciembre que se sumaron a la auditoría

- **Apartado Estudiante (mensaje 4):** faltan los repasos tipo Duolingo y más actividades que el docente pueda asignar, como rompecabezas, gráficas, colorear guiado y música con instrumentos.
- **Juegos (mensaje 5):** todos deben sentirse más como el rally, que además recibe pistas nuevas.
- **Orden (mensaje 6):** primero el rally.
- **Aspecto (mensajes 7 y 8):** jugabilidad, interfaz y estilo, con apoyo de Gemini (cuenta del proyecto), Blender, Canva o diseño a mano.

El trabajo del rally va en `Documentos\wt-consola`, rama `claude/consola-24-dic` del mundo 3D, que sale de `claude/pendientes-23-dic` y no está publicada.
- **Enfoque pedagógico (mensaje 9):** enganchar a niños de 5 a 12 años, enseñando con ejemplos de la vida diaria que se puedan comprobar y que lleven a pensar con lógica y espíritu crítico, y no con mundos ficticios.
- **Personaje (mensaje 10):** evaluar si sigue la pelota, porque el rebote aburre o marea.
- **Permiso (mensaje 11):** se puede rediseñar todo, tanto lo visual como la jugabilidad, pensando como niño y como docente.

## Guía de trabajo (24 dic, 1:45 p. m.)

Manuel aprobó la revisión 2 del rally (respuestas colgadas del puente y pistas de Colombia) y fijó este orden. Un bloque a la vez, sin publicar, sin tocar la base de datos, sin gastar y sin borrar en GitHub.

1. **Rally, cierre:** carros nuevos, estela y sonido del derrape, ambiente por pista. Después, tres arreglos suyos:
   - Tarjetas del puente: la misma letra grande en las tres, texto corto y fondo menos transparente.
   - Faro del Catatumbo: en modo tranquilo, rayos sin destellos ni parpadeo.
   - Botón «¡Súper!»: que se note cuándo está listo con algo más que el color.
   - De la revisión 1: círculos claros de la pista, árboles cercanos oscuros y de caras duras, hongo rojo y pinos del bosque, frailejones y roca en el nevado, arcos de formas distintas, flechas de curva en celular vertical, moneda sin estrella.
   - Dos muestras para la pelota (rodando sin rebotar y en patineta) para que Manuel escoja; no cambiarla antes en todo el juego.
2. **Textos por NotebookLM:** primero `docs/pedagogia/vision-pedagogica.md` y la séptima pregunta del prompt, luego español de 3.° con unos 6 ejemplos de antes y después. Solo contenidos y documentos del MEN, nunca datos de personas. NotebookLM propone y aquí se comprueba.
3. **Docente.** 4. **Coordinador.** 5. **Administrador:** tablero con número, comparación, meta y decisión; la primera vista responde «cómo crecer y avanzar el proyecto»; sin nombres de niños ni grupos muy pequeños. 6. **Familias.**
7. Las demás pistas y juegos. 8. Apartado Estudiante. 9. Lo que falte de la auditoría, la skill de videos y, de último, la copia semanal de la base (solo preparada: en el PC de Manuel, fuera de GitHub; la clave la escribe él).

**Un bloque está terminado si** no quedan fallas sin anotar, se entiende sin explicación, funciona en celular, con poca señal y con datos vacíos, ningún rol ve lo que no le toca, la persona logra lo que vino a hacer a la primera, un error dice qué hacer sin culpar ni perder lo escrito, y pasan las pruebas.

**Imprescindible para las pruebas con profes:** entrar, crear grupo, dar clase, ficha, tarea, que el niño juegue y que la familia lo vea, sin fallas ni pérdida de datos.
**Puede venir después:** las demás pistas y juegos.
