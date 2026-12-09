# Ficha: Panel del estudiante y la familia

**Qué hace:** Reúne en una sola casa todo lo que el niño y su familia necesitan del colegio, de manera que el estudiante entra a jugar, hacer sus tareas juego y ver sus logros, mientras la familia sigue el progreso, revisa las tareas que dejó la profe, consulta el horario y el uniforme, conversa con la profe por el buzón y conoce lo que el niño aprende en el periodo, siempre desde el punto de vista del estudiante y nunca con la mirada del docente.

**Para quién:** Niños de transición a 5.° y sus familias, con dos caras de un mismo panel que se reconocen por la forma de entrar.

- **Cara del niño** (Soy estudiante, con su tarjeta o PIN): letra Andika, íconos grandes que suenan al tocarlos, nada que exija leer, la pelota del niño sin accesorios rebotando en la portada del panel, sin estrellas, sin puntajes y sin pantallas de perder.
- **Cara de la familia** (Soy familia, con la invitación que ya genera el panel docente): el estilo sobrio de adultos (Outfit, fondo crema, verde del colegio), con un poco más de texto, pero tan corto como sea posible.

**Cómo se usa:** La entrada muestra tarjetas en cuadrícula con ícono grande y palabra corta, como miniaturas de videos, y cada tarjeta abre su sección:

1. **Jugar:** abre el juego 3D principal (plaza y mundos) en el punto donde el niño quedó.
2. **Tareas:** las tareas juego que dejó la profe, con la fecha para cuando son y un sello de "hecha" cuando el niño la termina; el niño la juega con el motor de minijuego que le corresponde (sumas en recta numérica, sílabas que se atrapan, lectura con preguntas, etc.), y la familia ve qué tarea hizo y cómo le fue, explicado en palabras sencillas y sin notas.
3. **Mis logros:** calcomanías, estelas desbloqueadas y la pelota con sus colores y diseños, para que el niño vea lo que ha ganado y la familia lo celebre con él.
4. **Mi día:** el horario de hoy, el dibujo del uniforme que toca y las novedades del muro, tal como ya funciona desde la migración 021, ahora dentro de este panel.
5. **Buzón:** conserva el canal privado familia–profe que ya existe y agrega el **chat del grupo**, donde la profe publica y decide con un interruptor si todas las familias pueden escribir o si solo ella escribe (modo anuncios, que viene encendido por defecto).
6. **Lo que aprendo:** el pensum del periodo contado al niño ("Este periodo aprendo a contar hasta 20 y a leer palabras con m"), con lo que ya practicó marcado, y para la familia la misma lista con una idea para reforzar en casa.
7. **Videos:** los capítulos de la serie del canal que acompañan cada tema, cuando estén publicados, abiertos dentro del panel y sin publicidad.
8. **Progreso** (solo en la cara de la familia): el resumen que ya existe en `src/Familia.tsx`, mejorado con lo que hizo en tareas y en el 3D.
9. **Asistencia** (solo familia): los días que el niño fue y faltó en el periodo, leídos del historial de asistencia que guarda el panel docente, con un botón "Avisar que hoy no va" que le llega a la profe por el buzón privado, de manera que la excusa quede registrada sin pasar por WhatsApp.
10. **Notas** (solo familia): las notas del periodo por materia cuando la profe las publica, con la misma escala del colegio y la observación del informe, porque son las mismas que la profe prepara para Web Colegios; el niño no ve números, sino sus calcomanías y lo que ya aprendió.

**Qué no hace:** No muestra datos de otros niños ni compara a un niño con otro, no tiene tablas de posiciones y al niño no le muestra notas ni faltas, porque las calcomanías complementan la nota institucional sin reemplazarla y esa información es para la familia. En el chat del grupo los niños no escriben texto libre (solo pueden mandar una carita o una calcomanía de saludo), las familias no se escriben en privado entre ellas, nadie envía fotos ni archivos pesados, y la profe puede ocultar un mensaje, que queda archivado y no se borra. Tampoco crea las tareas juego, que se arman en el panel docente, ni programa los motores, que vienen de los minijuegos 3D.

**Datos y base:** Hace falta una migración nueva (la siguiente libre, probablemente la 024, que Claude escribe y Manuel aplica) para tres cosas: guardar el contenido de cada tarea juego como datos (por ejemplo `{"motor": "recta", "items": ["3+4", "8-2"]}`) y el resultado del niño, crear los mensajes del chat del grupo con su interruptor por grupo, y marcar los mensajes ocultados por la profe; la asistencia y las notas no llevan tablas propias, porque se leen de las mismas que prepara el panel docente en su tanda 3, y la familia solo puede leer las de su propio hijo. Siguiendo la Ley 1581 de 2012, del niño solo se guardan su apodo y su progreso, de la familia solo la invitación aceptada, no se guardan grabaciones de voz y el chat del grupo exige que la familia haya aceptado el consentimiento antes de escribir.

**Cómo se reparte el trabajo:** AI Studio arma las pantallas en el repo `cuaderno-goma-adultos-ui` con su propio encargo `encargos/estudiante.md`, porque su `src/` es idéntico al de la plataforma y ahí ya viven la familia, Mi día y el buzón; primero presenta su plan, Manuel y Claude lo pulen y solo entonces programa. La creación de tareas juego en el panel docente va por el hilo del panel docente y los motores por el hilo de los minijuegos 3D, y este panel se conecta a ambos con el mismo formato de datos de la tarea.

**Cómo sabemos que quedó bien:** Un niño de transición entra, oye cada tarjeta y llega a su tarea sin leer nada; una tarea "3+4, 8-2" escrita por la profe aparece como juego en el celular del niño y su resultado llega al panel docente y a la familia; con el interruptor apagado ninguna familia puede escribir en el chat del grupo y con él encendido sí; una familia nunca ve el nombre ni el avance de otro niño; y todo se comprueba a 390 px en un celular barato, con la primera carga del panel por debajo de 2 MB.

**Estado:** Propuesta de Claude (9 dic 2026), esperando la aprobación de Manuel.
