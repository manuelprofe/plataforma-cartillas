# Ficha: Mi día y Buzón de familias

**Qué hace:** Esta función organiza la rutina diaria de los estudiantes y centraliza la comunicación entre el colegio y el hogar, porque permite que las familias consulten horarios, uniformes y novedades en un solo lugar sin saturar el WhatsApp del docente.

**Para quién:** Docentes y familias.

**Cómo se usa:** El docente configura el horario y el tipo de uniforme una sola vez desde su celular para que la plataforma muestre la información automáticamente cada mañana. Cuando la familia ingresa desde su dispositivo en casa, encuentra la fecha actual, el dibujo del uniforme que corresponde y las horas de entrada y salida, además de ver los temas de clase y las novedades del muro resaltadas en rojo si hay cambios recientes. Goma ayuda a los niños y adultos leyendo esta información en voz alta para que todos estén enterados. Si la familia necesita preguntar algo, utiliza el buzón donde Goma resuelve las dudas comunes de inmediato, y si el mensaje requiere atención del docente, llega a su bandeja privada para ser respondido dentro de su jornada laboral con un mensaje automático de espera si es fuera de horario.

**Qué no hace:** No permite la comunicación entre familias ni el acceso a datos de otros estudiantes, ya que cada acudiente solo ve la información de su propio hijo para proteger la privacidad. Tampoco permite el envío de archivos pesados o videos para mantener la plataforma liviana y funcional en celulares de gama baja.

**Datos y base:** Se requiere una migración nueva (que Manuel aplicará) para crear las tablas de `calendario_escolar`, `novedades_muro` y `mensajes_buzon`. En cumplimiento de la Ley 1581 de 2012, solo se guardará el registro de lectura de las novedades y el contenido de los mensajes, asegurando que no se capturen correos electrónicos ni datos sensibles de los menores, manteniendo únicamente su apodo y progreso pedagógico.

**Cómo sabemos que quedó bien:** Se comprueba que el dibujo del uniforme cambie correctamente según el día de la semana, que los textos en rojo solo aparezcan cuando el docente marca una modificación y que el docente pueda ver la lista de confirmación de lectura de cada novedad publicada en el muro. Además, se debe verificar que la respuesta automática de Goma se active correctamente fuera del horario escolar configurado.

**Estado:** Aprobada por Manuel (7 dic 2026). Programación encargada a Antigravity; migración 021 para que Manuel la aplique.
