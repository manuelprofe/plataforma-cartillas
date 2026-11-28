# Ficha: tareas del grupo y puerta de materias

## A. Tareas del grupo
**Qué hace:** el docente deja un juego de la cartilla como tarea para casa; el niño la ve al
entrar y el docente ve quién ya la jugó.

**Para quién:** docente (la deja y la sigue) y niño (la juega en casa).

**Cómo se usa:**
1. Docente: en la Sala de juegos, botón "Dejar de tarea" en cada juego, o en su grupo, botón
   "Dejar una tarea". Elige el grupo y, si quiere, la fecha de entrega.
2. Niño: al entrar ve una mochila con el dibujo del juego. La toca y juega. Si la tarea es de
   otra materia, la mochila aparece en esa materia de la puerta.
3. Docente: en su grupo, panel "Tareas": cada tarea con "12 de 25 ya la jugaron" y, al abrirla,
   quién sí y quién todavía no. Puede quitar una tarea.

**Qué no hace:** no pone nota, no castiga al que no la hizo, no se muestra a otros niños ni a la
familia de otros. Los juegos que arma el docente (Mis juegos) no se pueden dejar de tarea todavía,
porque no guardan avance del niño.

**Datos y base:** migración 016 (tabla `tareas_grupo`, funciones `asignar_tarea`,
`quitar_tarea`, `mis_tareas`). Quién la jugó sale del progreso que ya existe: no se guarda nada
nuevo del niño. La aplica Manuel.

**Cómo sabemos que quedó bien:**
- Prueba de la base: otro docente no ve ni deja tareas en un grupo ajeno; el aparato del niño
  solo ve las tareas de su grupo; una tarea jugada sale hecha. (Ya pasa en local.)
- En el navegador a 390 px: el docente deja una tarea, el niño ve la mochila, la juega y la
  mochila se va; el docente ve "1 de N".
- Sin la migración aplicada, todo sigue funcionando como hoy (sin tareas).

## B. Puerta de materias
**Qué hace:** si el grupo tiene varias cartillas publicadas del mismo grado (matemáticas,
español, inglés), el niño elige con cuál jugar al entrar.

**Para quién:** niño.

**Cómo se usa:** después del PIN aparecen tarjetas grandes con el guía de cada materia
(Cuadrito, Renglón, Postal o Goma). Al tocar una, se oye su nombre y entra a su mundo. En el
mapa hay un botón para volver a la puerta. Con una sola materia no aparece la puerta.

**Qué no hace:** el docente no elige materias a mano: salen solas de las cartillas publicadas y
habilitadas para el colegio con el grado del grupo.

**Datos y base:** la misma migración 016 (`lista_grupo` devuelve las materias).

**Cómo sabemos que quedó bien:** a 390 px, un niño con 2 materias ve la puerta, entra a una,
vuelve y entra a la otra, sin perder calcomanías ni avance; sin conexión sigue entrando a las
materias que ya abrió.

**Estado:** aprobada por Manuel y programada el 28 nov 2026. Falta aplicar la migración 016 (paso 22 de `supabase/PASOS-MANUEL.md`).
