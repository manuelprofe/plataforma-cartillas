# Plataforma de cartillas

Plataforma web **El Cuaderno de Goma**, donde viven cartillas interactivas por materia y grado, de transición a
5.°: matemáticas, español, inglés y artística (materia propia desde el 8 dic 2026). Nació del trabajo de grado de
Manuel Vega en la I.E. Jorge Barco Mora (Los Patios, Norte de Santander: municipio propio del área metropolitana de
Cúcuta, no es Cúcuta) con la cartilla de inglés de 3.°, que después cambió de identidad. El piloto en aula está
previsto para el próximo año escolar. Sitio: https://cuadernodegoma.pages.dev (cada push a la rama de trabajo se
publica solo).

## Para quién se construye

| Modo | Quién | Qué hace |
| --- | --- | --- |
| Estudiante | Niños de 5 a 9 años | Recorre un mapa interactivo, juega misiones de 3 a 5 minutos, practica voz, gana estrellas |
| Docente | Profesor de aula | Planea con materiales por tema, proyecta juegos de aula, da estrellas, sigue el avance |
| Coordinador | Directivo del colegio | Ve uso y avance por grado y grupo, administra docentes y grupos |
| Dueño | Manuel | Crea colegios y publica cartillas |

Jerarquía de datos: colegio → docentes → grupos → estudiantes.

Dos lenguajes visuales: los modos de adultos (dueño, coordinador o rector, docente, zona de la
familia) son serios y profesionales, con clase y altura; el modo estudiante es hecho para niños,
cómodo, que los identifique y les dé ganas de volver.

## Reglas que no se negocian

1. **Contenido separado del motor.** Una cartilla es un paquete de datos (textos, imágenes,
   audio, video). Los juegos son plantillas que reciben ese contenido. Nunca se escribe
   vocabulario o preguntas dentro del código de un juego.
2. **Primero audio e imagen, después texto.** Todo debe poder usarse sin saber leer
   (preescolar). El texto acompaña, no es requisito.
3. **Celular primero.** Táctil, objetivos de toque de 48 px o más, fluido en gama baja.
   Se adapta a tableta y computador.
4. **Liviano y sin conexión.** Primera carga por debajo de 2 MB. Imágenes en WebP o AVIF al
   tamaño en que se muestran. El sitio anterior descargaba 53 MB; eso no se repite.
5. **Las calcomanías reconocen conductas, no solo aciertos.** Participar 10, completar una misión
   15, pronunciar 10, trabajo colaborativo 15, corregir y mejorar 15, autoevaluarse 10.
   Complementa la nota institucional, no la reemplaza. Nunca se quitan.
6. **El error es parte del juego.** Sin pantallas de "perdiste", sin tablas de posiciones que
   expongan al que va despacio. La práctica de voz es privada y premia el intento.
7. **Datos de menores, lo mínimo.** Nombre o apodo y progreso. Sin correo del niño, sin
   guardar grabaciones de voz. Aplica la Ley 1581 de 2012.
8. **Nada técnico a la vista del niño.** Sin nombres de variables, modos internos ni paneles
   de exportación en el modo estudiante.
9. **Alternativa análoga.** Todo material de clase debe poder imprimirse.

## Universo de El Cuaderno de Goma

Un cuaderno escolar que cobra vida en paisajes de Norte de Santander (escuela, valle del río, bosque de montaña y
páramo de Santurbán, uno por periodo, con el cuidado de la naturaleza en los diálogos). Goma (un borrador) es la guía
general; Cuadrito acompaña matemáticas, Renglón español y Postal inglés; los héroes Garabato y los vecinos a crayón
encargan misiones. El niño juega con su propia pelota que rebota ("bum"), con estelas que se desbloquean. Cada
materia tiene su mundo: inglés el mapa con misiones, matemáticas plataformas de lado, español la biblioteca de
cuentos, y cada juego tiene 4 niveles, uno por periodo. Prohibido en contenido nuevo: English Adventure Quest,
Englishland, Lumi, Pixie, Cosmo, Nova, Astro, Nebu, Mission Stars y la metáfora de la luz (derechos con la
universidad). Personajes 3D aprobados en `public/marca/`; biblia de estilo en `docs/fichas/identidad-visual.md`.

Marco teórico vigente (el de la tesis): Bruner, Ausubel, Vygotsky, Ryan y Deci, Krashen, Kapp.

## Cómo se trabaja aquí

- Las reglas fijas están en `docs/reglamento.md`. Toda función nueva empieza con una ficha en
  `docs/fichas/` que Manuel aprueba antes de programar.
- El idioma del proyecto es español: interfaz, comentarios y mensajes de commit.
  El contenido de inglés va en inglés.
- Redacción fluida: no encadenar frases cortas con punto seguido; unir las ideas con conectores
  (regla de Manuel, detalle en `docs/reglamento.md`).
- El equipo de agentes está en `.claude/agents/`. El flujo normal es
  líder → diseñador o pedagogo → desarrollador → revisor → auditor. Un solo agente de código
  a la vez sobre los mismos archivos; las reglas de orden y costo están en `lider.md`.
- Claude con Opus es el orquestador: dirige, revisa, prueba y publica, pero no hace el trabajo pesado. Lo pesado
  lo hacen las IAs del PC de Manuel (Antigravity con Gemini 4 Neon para código, Gemini por API para textos y
  referencias, gemma3:4b para borradores, Blender para 3D), registrado en la bitácora `/ia` de la Mesa de montaje.
  Los juegos nuevos nacen como boceto en Google AI Studio (Manuel) y Antigravity los pasa a la plataforma. Los
  agentes de `.claude/agents/` (Sonnet y Haiku) quedan para cuando el PC esté apagado.
- Las skills están en `.claude/skills/`. Antes de instalar una skill externa se lee completa.
- Cada día es un hilo nuevo que empieza con `/hoy`: lee `CONTINUAR.md` y el plan vivo
  (`docs/plan/hoja-de-ruta-ideas.md`). Al cerrar, lo terminado sale de `CONTINUAR.md` (queda en git).
- Todo cambio visible se comprueba en un navegador a 390 px de ancho antes de darlo por hecho.
- Los juegos del niño están cerrados al público hasta terminarlos (`JUEGOS_PUBLICOS` en `src/entrada/Quien.tsx`);
  vista previa con `?vista-previa=1`. El juego 3D de AI Studio vive en `manuelprofe/juegos-cuaderno-de-goma`.
