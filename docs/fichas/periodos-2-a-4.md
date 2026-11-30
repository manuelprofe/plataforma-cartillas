# Ficha: periodos 2 a 4 en el mundo del niño

**Qué hace:** hoy cada cartilla trae solo los juegos del periodo 1. Los periodos 2, 3 y 4 se ven
cerrados y dicen "Pronto". Con esto, cada cartilla trae los juegos de los cuatro periodos. El
niño los recorre seguidos en su camino (matemáticas) o en su biblioteca (español), con sus
materiales del docente.

**Para quién:** niño (juega), docente (proyecta, deja de tarea y planea con los materiales) y
familia (ve el avance).

**Cómo se usa:**
1. **Niño:** el mapa 1 es del periodo 1, el mapa 2 del periodo 2, y así hasta el 4. Al terminar los
   juegos de un mapa se abre el siguiente, con una pequeña celebración del guía. **Cada mapa sube
   la dificultad** de los juegos, porque el niño ya avanzó (más objetos, más rondas, menos
   ayudas, números o palabras más grandes). Los juegos opcionales no hacen falta
   para pasar. Las Mission Stars nunca abren periodos.
2. **Docente:** en la Sala de juegos aparecen los juegos de todos los periodos, filtrables por
   periodo. Los puede proyectar o dejar de tarea; una tarea se abre aunque el periodo del niño
   esté cerrado. En Planear aparecen los materiales de cada tema de los cuatro periodos.
3. **Orden de los contenidos:** cada tema dice de qué viene y qué prepara, de transición a 5.°.
   Así el periodo 1 de un grado puede empezar con una evaluación diagnóstica de lo del grado
   anterior.

**Qué no hace:**
- No obliga a ir al ritmo del calendario escolar: el niño avanza a su paso. El docente que quiera
  adelantar a un niño le deja la tarea.
- No quita nada de lo que el niño ya ganó.
- No repite mapas: cada periodo tiene **su propio mapa**, diseñado en Canva, distinto del
  anterior (pedido de Manuel, 28 nov).

**Datos y base:**
- Los juegos de cada periodo van en el paquete de la cartilla (`cartilla.json`, un territorio
  por periodo) y los materiales en `materiales/`, como hoy.
- Para que la base acepte el avance de los juegos nuevos, hace falta una migración (017) que
  sume sus misiones a la tabla `misiones`. Es igual a las 010 a 013 y la aplica Manuel.
- No se guarda nada nuevo del niño.

**Orden de trabajo:**
1. Transición: matemáticas y español, periodos 2, 3 y 4.
2. Transición: inglés.
3. Luego 1.°, 2.°, 3.°, 4.° y 5.°, cada grado con sus cuatro periodos.

**Cómo sabemos que quedó bien:**
- A 390 px: un niño que termina el periodo 1 ve abrirse el periodo 2 y puede jugarlo, y sus
  calcomanías y avance siguen ahí.
- El docente ve los juegos y materiales del periodo 2 en la Sala y en Planear.
- Las pruebas de siempre pasan y la portada del niño sigue por debajo de 160 KB.
- Ningún "Pronto" ni "Aquí irá" en transición.

**Estado:** periodo 2 de transición (matemáticas y español) hecho el 30 nov. Aprobada por Manuel el 28 nov 2026, con sus ajustes: un mapa propio por periodo, hecho en Canva, ninguno parecido al anterior, y dificultad creciente en todos los juegos.
