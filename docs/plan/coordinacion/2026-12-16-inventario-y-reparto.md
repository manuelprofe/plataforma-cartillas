# Inventario y reparto de las cuatro prioridades (16 dic 2026, coordinación; versión 2)

**Alcance (corrección de Manuel, 16 dic):** la plataforma va de preescolar a quinto y los juegos ya están bastante avanzados, así que lo que se termina ahora son cuatro cosas: **(1) las funciones del apartado docente, (2) las misiones para los niños, (3) el generador de guías y (4) el generador de videos**. El puente con el juego 3D, el código único y lo demás se mantienen en pausa, sin trabajo nuevo, hasta cerrar estas cuatro.

«Lista» significa que existe y se probó, «a medias» que existe pero falta una pieza que se nombra, y «falta» que no existe. Lo que consta solo por un informe anterior y no se volvió a correr hoy lleva (informe).

## 1. Apartado docente (urbano, rural y multigrado)

| # | Función | Estado | Evidencia y lo que falta |
| --- | --- | --- | --- |
| D1 | Consultar la malla de transición a 5.° | A medias | 18 `pensum.json` (144 unidades, 130 DBA). **Artística no tiene malla** y **inglés 3.° periodo 1 no coincide con el pensum** (E02 y E03). |
| D2 | Ajustar la malla | Por verificar | Puede armar el mes y mover clases (Mi mes, plan por grupo), pero no hay evidencia de que edite el contenido de la malla (E04). |
| D3 | Planear clases con material proyectable e imprimible | Lista, sin publicar | Armador con 14 actividades y hojas propias, en 4 commits locales que esperan «publica». |
| D4 | Crear y asignar tareas | A medias | Con motores de minijuego plano funciona (migración 024, `PanelTareas`); la prueba `tareas-docente` falla por diseño viejo (E01). |
| D5 | Ver avance, asistencia y notas | Lista en código | Avance del grupo, asistencia, notas y escala del Decreto 1290 (informe); `docente`, `panel-hoy` y `adultos` fallan por diseño viejo (E01). |
| D6 | Apoyar a quien lo necesita (refuerzo, PIAR) | Lista en código, sin comprobar | Migración 025 aplicada; **falta que Manuel registre un PIAR de ensayo con cuenta real** y lo abra desde otro aparato. |
| D7 | Aula multigrado | Lista en código, sin comprobar | `Multigrado.tsx` con la migración 025; sin prueba con cuenta real. |
| D8 | Trabajar con mala o ninguna conexión | A medias | Cola sin señal y service worker (informe); **el panel del docente sin conexión no se ha medido** (E04). |
| D9 | Cada función probada de punta a punta | A medias | 8 de las pruebas fallan por buscar el diseño anterior; sin ellas no se puede afirmar «probado» (E01). |

## 2. Misiones para los niños

| # | Función | Estado | Evidencia y lo que falta |
| --- | --- | --- | --- |
| M1 | Misiones por grado y materia en el juego 3D | A medias | 25 archivos en `juegos-cuaderno-de-goma/src/data/misiones/`, con cerca de 12 misiones por grado y materia, pero **primero de inglés tiene 4, transición de inglés 7 y transición de matemáticas 9** (conteo aproximado por archivo, E05). |
| M2 | Misiones de las cartillas de la plataforma | A medias | Periodos 1 y 2 de transición en las tres materias y periodo 1 de inglés 3.°; **las 14 cartillas restantes no tienen juegos** (`juegos.json`). |
| M3 | Alineación con el pensum y los DBA | Por medir | Cada misión debería citar su unidad o DBA; no hay un informe que cruce misiones con pensum (E05). |
| M4 | Misiones de Artística | Falta | Existen misiones 3D de Artística sin pensum que las respalde, de modo que primero va E03. |
| M5 | Registro del avance en la base | A medias | `registrar_mision` solo acepta misiones dadas de alta en la tabla `misiones`; cada lote nuevo necesita su migración (la aplica Manuel). |
| M6 | Pautas de Manuel (acelerar si sabe, no regalar la respuesta, spanglish) | Lista en minijuegos y 3D (informe) | Se vuelve a exigir en todo encargo de misiones. |

## 3. Generador de guías (aclaración de Manuel, 16 dic: las guías que los docentes hacen para que los niños vean los temas)

| # | Función | Estado | Evidencia y lo que falta |
| --- | --- | --- | --- |
| G1 | **Armador de fichas o guías de trabajo para el niño**: el docente elige tema, tipo y opciones, ve la hoja en vivo y la imprime o baja en PDF | **Falta** | La ficha `docs/fichas/armador-fichas.md` está aprobada desde el 13 dic, pero en `src/` no hay ninguna pantalla ni plantilla de fichas (solo el armador de planeaciones, `src/armador/`). Es el trabajo grande de esta prioridad (E07). |
| G2 | Material por tema ya generado (guía, planeadores, láminas, fichas 1 y 2, decir, prueba, caritas, nota para la casa) | Lista | `materiales_unidad.py` genera 181 temas y 1.813 documentos; sirve de base y de contenido para el armador. |
| G3 | Armador de planeaciones con hojas por actividad | Lista, sin publicar | Incluido en los 4 commits locales. |
| G4 | Salidas: pantalla, impresión, PDF y Word | A medias | Planeador en pantalla, impresión y Word; el PDF de la ficha y la hoja «una por niño» no existen aún (E06 audita las salidas actuales). |
| G5 | Contenido del que depende | A medias | Textos inventados y claves dudosas por revisar con docentes, 534 juegos de aula sin hoja, Biblioteca de estrategias vacía, Artística sin materiales y las imágenes en blanco y negro que genera Manuel en Gemini. |

## 4. Generador de videos (EN PAUSA por orden de Manuel, 16 dic: la serie queda quieta)

| # | Función | Estado | Evidencia y lo que falta |
| --- | --- | --- | --- |
| V1 | Fábrica y Mesa de montaje | Lista | `fabrica-videos/fabrica/` con voces, motor, Rhubarb (boca), revisión en la Mesa y salida con video más Short a −14 LUFS, desde el PC y el celular. |
| V2 | Guiones | A medias | Solo 9 capítulos de matemáticas de transición (números 2 a 10) escritos a mano en `capitulos.py`; **no hay generador de guion a partir de las cartillas** para otros grados ni materias. |
| V3 | Capítulos renderizados y aprobados | Falta | Solo el capítulo 2 está renderizado (tres versiones) y **ninguna aprobada**; los capítulos 3 a 10 no se han renderizado. |
| V4 | Fórmula de la serie | Por aprobar | Intro «wow» corta más desarrollo largo en 2D: recomendada, sin aprobar; la intro en Blender espera las 5 imágenes que genera Manuel. |
| V5 | Voces | Lista para el cap 2 | ElevenLabs cuesta créditos: solo con permiso de Manuel y sin repetir las ya pagadas. |
| V6 | Publicación | Bloqueada | La serie no se publica hasta aprobar la fórmula; el canal tiene la intro en `canal-youtube/para-subir/`. |

## Orden de trabajo recomendado

Las cuatro prioridades se hacen en este orden, pero las tareas de contenido (Gemini y NotebookLM) corren en paralelo con las de código (Antigravity) porque escriben en archivos distintos; nunca dos IAs de código sobre los mismos archivos.

1. **Docente**: E01 pruebas al día, luego E04 verificación de D2 y D8, y publicar los 4 commits en cuanto Manuel diga «publica».
2. **Misiones**: E05 auditoría de cobertura contra el pensum; después se reparten los lotes de misiones faltantes por grado y materia, una IA por lote, y cada lote lleva su migración.
3. **Guías**: E07 programa el Armador de fichas por tandas (primero los tipos en negrilla de la ficha), E06 audita las salidas que ya existen, y E02 y E03 desbloquean el contenido de la malla.
4. **Videos**: ficha del generador (`docs/fichas/generador-de-videos.md`); se programa solo cuando Manuel apruebe la fórmula y el capítulo 2.

## Reparto

| Encargo | A quién | Escribe en | Estado |
| --- | --- | --- | --- |
| E01 Pruebas al día (8 pruebas) | Antigravity (yo corro las pruebas y le paso los fallos) | `scripts/pruebas/` | Pruebas corriendo |
| E02 Inglés 3.° periodo 1 (salud) | Gemini, luego NotebookLM | `docs/pedagogia/materiales/borradores/` | Escrito |
| E03 Artística: malla de transición a 5.° | Gemini, luego NotebookLM | `docs/pedagogia/pensum/artistica.md` | Escrito |
| E04 ¿El profe ajusta la malla? ¿Funciona sin conexión? | Antigravity, solo lectura | ninguno (informe en `docs/revision/`) | Escrito |
| E05 Cobertura de misiones frente al pensum | Antigravity, solo lectura | `docs/revision/` | Escrito |
| E06 Salidas del generador de guías | Antigravity, solo lectura | `docs/revision/` | Escrito |
| E07 Armador de fichas, tanda 1 | Antigravity (después de E01) | `src/armador/fichas/` (carpeta nueva) y enlaces mínimos | Escrito, espera a que termine E01 |
| Generador de videos, ficha | Coordinación (borrador) y Manuel (aprueba) | `docs/fichas/generador-de-videos.md` | Borrador |
| Puente con el juego 3D (ficha) | Pausado | `docs/fichas/puente-juego-3d.md` | En pausa por decisión de Manuel |

## Lo que solo puede decidir o hacer Manuel

- Decir «publica» para los 4 commits locales, sin lo cual los docentes no ven lo nuevo de Planear.
- Confirmar que las «guías» son el Armador de fichas de la ficha del 13 dic (lo más cercano a lo que describió).
- Aprobar o rechazar la fórmula de videos y el capítulo 2 en la Mesa (`/muestras`).
- Dar el visto bueno para lanzar E02 y E03 a Gemini, y aplicar las migraciones de misiones cuando las haya.
- Probar con cuenta real el PIAR y el multigrado.
