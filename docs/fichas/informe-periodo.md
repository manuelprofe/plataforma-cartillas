# Ficha: informe de periodo

**Qué hace:** con un toque arma el informe del periodo de un grupo, listo para imprimir o guardar en
PDF, con lo que ya registra la plataforma. Tiene dos partes:
1. **Informe del grupo** (para la comisión de evaluación o el coordinador): sin nombres de niños.
2. **Hoja de cada niño** (para la reunión de padres): media carta por niño, solo con lo suyo.

**Para quién:** docente (lo arma e imprime); familia y comisión de evaluación (lo leen en papel).

**Cómo se usa:**
1. En su grupo, botón "Informe de periodo" (también desde el avance del grupo).
2. Elige el periodo: 1, 2, 3 o 4, con sus fechas de inicio y fin. Las fechas quedan guardadas para
   el siguiente informe y se pueden corregir.
3. Ve en pantalla la vista previa. Puede escribir una observación corta para el grupo y otra para
   cada niño (opcional).
4. Toca "Imprimir el grupo" o "Imprimir hojas de los niños". Sale en hoja carta; el navegador deja
   guardarlo en PDF.

**Qué trae el informe del grupo:**
- Encabezado del colegio (escudo y colores), grupo, docente, materia, periodo y fechas.
- Participación: niños que practicaron en el periodo, de cuántos con cuenta, y promedio de días
  de práctica.
- Temas dados en clase en el periodo (del plan del grupo y de "Mi mes").
- Avance por tema: cuántos completaron al menos una misión y cuántos sin tropiezos.
- Conductas reconocidas (calcomanías por tipo) y cómo se sintieron (caritas).
- Cuántos niños necesitan refuerzo (sin nombres) y la observación del docente.

**Qué trae la hoja de cada niño (en lenguaje positivo, para la familia):**
- Apodo, grupo, periodo.
- Días que practicó y misiones que completó.
- Sus calcomanías por conducta (con el dibujo de cada una).
- Temas en los que avanza bien y temas para seguir practicando en casa, con el nombre del juego.
- La observación del docente y una línea para la firma del acudiente.

**Qué no hace:** no pone notas ni reemplaza el boletín del colegio. No compara a un niño con otros ni
muestra puestos. La hoja de un niño no muestra datos de otros. El coordinador no ve hojas por niño.
Las observaciones escritas se guardan solo en ese aparato (no suben a la cuenta en esta versión).

**Datos y base:** sin migración. Usa lo que ya existe: `dias_practica`, `progreso_misiones`,
`estrellas`, `planes_tema`, las planeaciones con fecha y la identidad del colegio. Límite conocido:
de cada misión la base guarda solo la última fecha en que se jugó; una misión hecha antes del periodo
y repetida dentro de él cuenta en este periodo.

**Cómo sabemos que quedó bien:**
- Con datos de prueba: los números del informe coinciden con el tablero del grupo para las mismas
  fechas.
- El informe del grupo cabe en una hoja carta; las hojas de los niños salen dos por carta, sin
  partir una hoja entre dos páginas.
- La hoja de un niño no tiene apodos de otros niños.
- A 390 px la vista previa se lee y se puede imprimir desde el celular.

**Estado:** borrador, 28 nov 2026.
