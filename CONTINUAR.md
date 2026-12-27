# Cómo continuar

## 27 dic 2026 — SIGUE AQUÍ

La guía viva está fuera del repo: `Documentos\fabrica-videos\SEGUIR-AUDITORIA.md`, sección «TRASPASO AL PROYECTO DE CARTILLAS». Lo que sigue más abajo en este archivo es anterior y quedó como historia.

- Publicado: `2b88108e`. En la rama local `claude/auditoria-24-dic` (carpeta `wt-auditoria`) hay trabajo probado y sin publicar: sonidos reales, «Despacio» por sílabas, el inglés despacio grabado (429 frases) con las letras que se van marcando la voz grabada en español de láminas y consignas, y el mundo 3D que usa esas mismas voces. Para publicar se le pregunta a Manuel.
- Siguen las voces en español que faltan, en el orden de `pedido.py`, desde la prioridad 3 (preguntas del repaso). Cómo se graban y se ponen: `herramientas/voces/LEEME.md`.

## 25 dic (madrugada): auditoría y mejoras, seguir por aquí
- **Para retomar:** decir «Sigue con SEGUIR-AUDITORIA.md». Está en `Documentos/fabrica-videos/` y dice qué sigue, en orden, con los límites y las decisiones pendientes; el detalle técnico está en `fabrica-videos/auditoria-herramientas/NOTAS-TECNICAS.md`. Lo hallado y arreglado está en `AUDITORIA-2026-12-24.md`.
- **Dónde:** plataforma en `Documentos/wt-auditoria` (rama local `claude/auditoria-24-dic`) y mundo 3D en `Documentos/wt-consola` (rama local `claude/consola-24-dic`). Nada está publicado y no se tocó la base de datos.
- **Lo último:** dos ayudas al fallar en la plataforma y en los juegos 3D, y 36 hojas de Artística con dibujos de Gemini.
- **Sigue:** pedir a Gemini las 34 hojas de dibujos que faltan, cerrar la norma, nevado y bosque del rally, recuadro de la meta, textos por NotebookLM (Manuel arrastra los 25 archivos), voces y sonidos (esperar a que avise que renovó ElevenLabs) y las vistas de docente, coordinador, administrador y familias.

## Cierre del 23 dic (noche): videos, en `Documentos/fabrica-videos`
- **Regla de Manuel:** un solo video a la vez, hasta que el PC sea más potente.
- **Número 1 de preescolar («El osito de Nina»), `preescolar/01-uno`:** voz definitiva de ElevenLabs en `voz/` (608 créditos, no regenerar), tiempos y mezcla listos, escenas revisadas con la voz nueva. Falta dibujar: hay 38 de 3.412 cuadros en `cuadros/`.
- **Lo primero al volver: acelerar el dibujo antes de seguir** (iba para 2,5 a 4 horas). Por medir en pocos cuadros del cuarto, que son los lentos (8,5 s): 12 muestras en vez de 20, sin trazado de rayos, un proceso contra dos, dibujar una sola vez los tramos quietos y 1600x900. Mostrarle a Manuel la comparación si cambia la imagen. Si cambia la calidad, usar otra carpeta para no mezclar cuadros.
- **Para retomar:** `blender -b --factory-startup -P video.py -- cuadros 0-3411 100 20` salta los cuadros ya hechos; después unir a 24 fps con `voz/mezcla.wav`, revisar y mandárselo a Manuel. No se publica sin su visto bueno.
- **Video del 24 («La buena noticia», Lucas 2:10-11):** terminado en `prueba-1corintios13/out/lucas-2-10-celular-v2.mp4`. Manuel dijo que NO se publica el 24.
- **Lucas 2:7:** se canceló la tarea de las 7 p. m. del 23 que compartía el reel en Instagram; quedó cargado sin compartir. Falta verificar YouTube, Facebook y TikTok.
- **Después:** voz de los otros siete videos bíblicos (autorizados unos 2.500 créditos, 329 usados) y unos 100 íconos raros por cambiar.

## Dibujos en lugar de íconos y Sala nueva (23 dic, publicado con permiso de Manuel)

- El 96 % de los usos en cartillas y repasos ya sale con dibujos propios a color. Las láminas se piden en Gemini con la cuenta de El Cuaderno de Goma, se recortan con `recortar_hojas.py`, se numeran con `zonas.py` y se pintan con `colorear.py`; las escenas, números, relojes, flechas y caritas se arman con `node herramientas/fichas/escenas.mjs [muestra.png]`.
- Faltan unos 100 íconos de poco uso (los que más se repiten: `1f3b6`, `1f9d2`, `1f574`, `1f305`; el primero y el último chocan con otro dibujo en la misma pregunta). El estadio salió como podio y sigue pendiente.
- `operacion-silabas-leer.mjs` falla a veces al entrar a una misión: pasa en el mapa 2D viejo, donde la prueba cierra otro diálogo y el personaje se queda en el mapa. No afecta a los juegos de la Sala.
- Con los dibujos nuevos pasaron los 232 repasos en 390×844 y 1366×768; `juegos-todos` se corrió en matemáticas 0, español 0 e inglés 0 y 3.
- Los libretos del 24 al 31 van en la versión 3 (`fabrica-videos/guiones-biblicos/semana-24-al-31-dic-v3.md`), revisados otra vez en NotebookLM; Manuel los aprobó el 23 dic; falta el permiso para la voz.

Cada día es un hilo nuevo: escriba **/hoy** y Claude lee este archivo y el plan vivo
(`docs/plan/hoja-de-ruta-ideas.md`). Este archivo guarda lo que sirve para todo lo que viene; lo
terminado vive en git, no aquí. Las reglas permanentes están en `CLAUDE.md`.

## 23 dic: pendientes, publicados junto con lo de arriba (rama `claude/pendientes-23-dic`)
- **Fichas, aquí:** las evaluaciones arman unir, completar y verdadero o falso con el repaso del tema (el repaso sigue marcado como borrador, sujeto a revisión docente); si el dibujo de las opciones se repite, sale el número o el texto; los temas con 2 o más palabras propias ya no se rellenan con palabras ajenas. Unido en la rama local `claude/union-fichas-23-dic` con el arreglo dd641f7 (números escritos igual y hojas llenas), que sí está publicado. En la unión pasan `fichas.mjs`, `kit-semana.mjs` y `fichas-hoja.mjs`.
- **Siguen cortas (a propósito):** 5 evaluaciones completas de temas con 3 a 5 palabras (matemáticas 0 `cuantos`; inglés 0 `saludo`, `colores`, `numeros`; inglés 1 `rutina`).
- **Taller de Cuadrito:** corregido en el repo 3D (commit 360e328) y ya incluido en `public/mundo` de la rama local `claude/union-fichas-23-dic` (7d5444a). Pasan `puente-3d`, `entrada-mundo`, `golf-tienda-repaso` y `banco-3d`. Falta el permiso de Manuel para publicar.
- **Firma de Goma en las hojas impresas y en las láminas:** rescatada de `tarea-marca` en la rama local `claude/firma-hojas-23-dic` (sale de la unión). Prueba `firma-hojas.mjs`: una por hoja, sin agregar páginas. Sin publicar.
- **Voz de las láminas:** sigue suelta y sin commit en `wt-voces`; grabarla pide permiso de ElevenLabs.
- **Docente** (panel, avisos, cierre de clase y proyectar): ya estaba publicado y sus pruebas pasan; no se cambió.
- **Videos:** `fabrica-videos/fabrica/generador.py` y la skill mejorada en `fabrica-videos/skill-videos` (falta guardarla en la cuenta).

- **Dibujos a color propios:** (el estado nuevo está arriba) dibujos en `public/fichas/dibujos/color`, pintados por código (`herramientas/fichas/colorear.py` + `colores.jsonl`), reemplazan los íconos en juegos, repasos y proyección (`src/dibujosColor.json`). Faltan por pintar los que aún salen con el ícono viejo: números, relojes, borrador, manos arriba, escenas de los cuentos y dibujos de posición.
- **Juegos cortos en formato de repaso (pedido de Manuel, 23 dic):** los 107 de `/jugar/…` y los que arma el docente se juegan con el motor de `src/repaso` (`juegoARepaso.ts` convierte cada juego con sus mismas preguntas). Con `?nino=&tarea=<id>` juega el niño desde su casa y guarda su avance. Los de caminar y saltar solo quedan en el mapa 2D viejo, que está en retiro.
- **Sala de juegos nueva:** la ruta del año por materia y grado, con los 232 repasos y los juegos de cada tema (`public/cartillas/ruta.json`, lo escribe `herramientas/indice_juegos.mjs`; dibujos escogidos en `herramientas/dibujos_ruta.json`).
- **Pruebas:** `juegos-todos.mjs <ancho> <alto> [cartilla]` juega los 107 completos y reemplaza a `juegos-solapes.mjs`; `sala.mjs` recorre las 24 rutas. Rama local `claude/dibujos-propios-23-dic`, sin publicar.

## 22 dic: trabajo autónomo, publicado con el visto bueno de Manuel
- **Casa del niño corregida:** desde el 18 dic, un niño con tarjeta de una materia sin juegos cortos (20 de las 24) no llegaba a su casa y solo veía «Los juegos están en el mundo 3D». Ya llega, con personajes prestados de la predeterminada (`prestarCartilla` en `src/cartillas.ts`; prueba `cartillas-sin-juegos.mjs`, que recorre las 24).
- **Repasos:** 232 temas y 1.858 ejercicios, para proyectar, repasar y **dejar de tarea** (ficha `repaso-tipo-cuaderno.md`, prueba `tareas-repaso.mjs`). Sin migración nueva.
- **Una sola pantalla de inicio** con Estudiante, Familia, Docente y Coordinación.
- **Interfaces:** plan de clase con una clase a la vez y guion corto en celular, trato de usted, Armar ficha abre con la recomendada, sin botones repetidos ni notas internas. `album.mjs` recorre las pantallas de adultos.
- **Fracciones** con dibujo propio (`herramientas/dibujos_fracciones.py`).
- **Cuidado:** `herramientas/materiales_unidad.py` solo regenera artística; las demás materias se pulieron en el JSON y se perderían.
- **Dudas para un docente:** tambora del Catatumbo sin fuente, Brisas del Pamplonita como bambuco o himno, «medio peso» en fracciones de 3.°, trozos que no son sílabas en Inglés 4.°, danza de Artística 1.° muy fácil.
- **Entrada al mundo 3D:** «Jugar» lleva al niño directo a su grado y la casita lo devuelve (`src/tareas/ninoPlataforma.ts` en la rama `claude/entrada-nino` del repo 3D; pruebas `entrada-mundo.mjs` y `puente-3d.mjs`). El docente y quien prueba sin tarjeta entran con `/mundo/?libre=1`. `public/mundo` trae además las rondas 23 y 24 del 3D.
- **Falta:** probar en celular y proyector reales y con niños.
- **Golf, repaso por tema y Tienda de Goma en el 3D: publicados el 22 dic** tras probarlos Manuel. Rama `claude/golf-repaso-tienda` del 3D y `repaso-proyectar` aquí. El golf reemplaza la carrera de 1.° a 5.° (`MOTORES_REEMPLAZADOS`; las tareas viejas abren por `obtenerMisionesRetiradas`). La tienda está en `src/data/tiendaGoma.ts` y pinta la pelota con `src/game/disenosPelota.ts`, sin accesorios colgantes. Pruebas: `golf-tienda-repaso.mjs` y `verificar-golf-tareas.ts`. Reporte en `fabrica-videos/REPORTE-22-dic-golf-repaso-tienda.md`.

## Cierre del 18 dic: pendientes terminados (solo en local, sin publicar)
- **Unidas en local a la rama del sitio:** `tarea-kit` (fichas sin dibujos repetidos), `tarea-indicadores` (031, interruptor `ENCENDIDO`), `tarea-codigo` (migración 030, 111 comprobaciones, sin aplicar) y `tarea-pruebas` (bocetos del Pensum). Falta la pantalla de ingreso por código y las tarjetas.
- **Pensum rediseñado** (bocetos 4 y 5): `src/pensum/PaginaPensum.tsx`, prueba `pensum.mjs`.
- **Cartillas de 1.° a 5.° sin juegos cortos:** el niño ve «los juegos están en el mundo 3D» y el docente usa los personajes de la predeterminada (prueba `cartillas-sin-juegos.mjs`). Publicar no exige juegos cortos.
- **Juegos cortos:** «Ya sé» sobre las opciones es la cuenta «Piensa», a propósito. El micrófono (di-brilla) tumba el navegador sin cabeza y se prueba a mano.
- **Pruebas viejas al día:** escoger, mundos, plataformas, contar-ordenar, saltar y goma. El mapa 2D sigue en retiro.
- **Regla nueva de Manuel:** toda oración o frase empieza en mayúscula.

## Actualización del 17 dic (noche): revisión jurídica
- **Manuel informó que un abogado colombiano (Ley 1581) y los docentes aprobaron la política de privacidad y los tres documentos** (contrato de encargado del tratamiento, aviso a acudientes y política pública). Es lo que dijo Manuel en el chat: **no está en el repositorio** (no hay un archivo del concepto del abogado). Pendiente: guardar aquí los textos aprobados (o su ubicación) y, si cambiaron respecto a `public/privacidad/index.html`, actualizar esa página.

## Meta y forma de trabajo (9 dic)

Diciembre de 2026: juegos 3D del niño y paneles de adultos con el método de Google. **AI Studio** programa en repos
aparte (`juegos-cuaderno-de-goma`, `minijuegos-cuaderno-de-goma`, `cuaderno-goma-adultos-ui`, los tres en el
proyecto), cada uno con `REGLAS.md`, `CONTEXTO.md` y un archivo de encargo que escribe Claude; Manuel solo le dice
"lee <encargo> y hazlo", AI Studio presenta su plan y programa solo tras el "aprobado", y Claude revisa, prueba a
390 px y adapta a esta rama, publicando con permiso. Todas las instrucciones para AI Studio van en archivos, nunca
como texto para pegar. Gemini hace imágenes y textos, Blender pule el arte 3D, Flow queda para los videos (enero,
cuando haya fórmula) y NotebookLM para verificar mallas. **El juego principal del niño es el 3D de AI Studio**; los
juegos viejos de la plataforma aportan misiones y minijuegos. Los juegos del niño en la plataforma siguen cerrados al
público (`?vista-previa=1`). Orden por semanas en `docs/plan/hoja-de-ruta-ideas.md` ("Orden nuevo"); la historia más
inmersiva va después de terminar docente e interfaz.

## Estado por área al cerrar el 10 dic

- **Pauta nueva de Manuel para todos los juegos (10 dic):** el niño puede ir más rápido si ya sabe, nunca se le dice
  la respuesta correcta y en inglés se usa spanglish, con consignas en español y palabras y frases señal en inglés que
  crecen poco a poco. Ya está aplicada en los minijuegos (Encargo 7) y en el juego 3D (ronda 6).
- **Plataforma (esta rama, todo publicado el 10 dic):** coordinador con la segunda vuelta del inicio (b43085f: avisos
  compactos, máximo tres a la vista y Cierre fuera de la barra del celular); docente tanda 3 (b44e7ca, unida en
  5a0d409: asistencia con historial y resumen por periodo, notas para Web Colegios y bitácora privada por niño); y el
  panel del estudiante y la familia (a0c0fbb, unido en 635b46b: portada con "Estudiante y familia" y "Soy profe",
  bienvenida de Goma, casa del niño y zona "Para la familia"). La **migración 024** ya la aplicó Manuel (prueba de la
  parte docente en `supabase/prueba_024.sql`). Las 7 pruebas viejas ya entran por la casa del niño (13 dic, hechas por
  OpenCode y revisadas por Claude); los dos huecos de `mi-dia.mjs` quedaron cerrados (vuelve a tocar "Confirmar lectura" y ya no tolera 404), y al hacerlo se vio que la familia no llegaba a ese botón, por lo que "Para la familia" ganó la pestaña "Mi día". El tope de peso de la portada en `rutas.mjs` subió a 180 KB (pesa 177) y
  Manuel decidió que se baja otra vez de 165 KB en el aligerado final. La parte de familia de la 024 ya está en `supabase/prueba_024.sql` (58 comprobaciones en verde). **Falta:** escribir la migración siguiente del **código único por niño** (COLEGIO-GRADOGRUPO-INICIALES
  con PIN, aparato "del salón" y renovar tarjeta cierra sesiones; detalle en la memoria panel-estudiante-familia).
- **Minijuegos 3D** (`minijuegos-cuaderno-de-goma`): hechos y probados hasta el Encargo 9 (de8aafb: Bolos, Rally, Surf y
  Pesca, sin timón fijo ni podio); el Encargo 10 (Taller de Cuadrito, becea6f) está solo en plan, y siguen los borradores
  11 y 12 en `ai-studio/juegos/`. **Falta:** medir Rally, Pesca y Linterna en Android real.
- **Juego 3D principal** (`juegos-cuaderno-de-goma`): rondas 5 a 9 hechas (1.° cargado, ciudad abierta, Entrega 1);
  la **ronda 10** (67fc20d: arreglos de la ciudad y Entrega 2) está aprobada y sin programar: Manuel sincroniza AI Studio
  y dice "lee ENCARGO.md y hazlo". Después 2.° a 5.° y medir en Android barato.
- **Pendiente de Manuel:** lanzar la ronda 10, probar en Android real y la revisión jurídica de la privacidad.

## Cierre del 16 dic (noche, coordinación) — lo más reciente

- **Publicado (con permiso de Manuel, `da1cad5`):** armador de fichas tanda 2a (14 tipos, 2 por hoja, encabezado) con **264 dibujos** (216 siluetas nuevas), correcciones E16 de Artística, materiales por materia para NotebookLM, encargos E16 a E20b y la migración 028 **solo redactada**. Verificado en vivo (200). La prueba `armador.mjs` ya fallaba antes (selector viejo).
- **Rediseño del panel docente: PUBLICADO (`530395e`, con permiso de Manuel).** Hoy (con «Tu día», «Sigue ahora» y widgets), Sala, Biblioteca, Grupo, Planear, Mi mes, Informe, Ayuda, Cuenta, Mi día y Más. Pasan `docente`, `adultos`, `inicio-colegio`, `fichas` y la nueva `rediseno-humo` (390 y 1600 px, sin desborde ni errores). **Quedan por reescribir 11 pruebas con selectores viejos** (lista en `scripts/pruebas/PENDIENTES-rediseno.md`): las funciones existen, cambiaron clases y textos. Falta revisar a ojo en celular real Hoy con horario creado, la planeación del día y Mi día con grupo. Incluye la llave `pc_nino_activo_v1` para el 3D.
- **Migración 028 (tareas 3D):** redactada en `supabase/migraciones/028-tareas-juegos-3d.sql` (identifica por id de estudiante, exige sesión `authenticated`); **la aplica Manuel cuando quiera: el rediseño ya está publicado**. Contrato para el 3D en `juegos-cuaderno-de-goma/CONTRATO-028.md`. La 026 (código único) y la 027 (Artística, `publicada=false`) siguen sin cambios.
- **Mundo 3D:** AI Studio entregó la ronda 19 (`74a5e3f`, sin revisar) y **se quedó sin cupo**; rondas 20 (carros en la ciudad y texturas, plan aprobado) y 21 (cuenta regresiva, anunciador y voz de Goma, plan aprobado) sin empezar. Los 20 audios de voz (Goma/Betty y anunciador/Mauricio) ya están subidos (`61c35a9`). Pendientes del 3D: revisar `74a5e3f`, correcciones de carros, quitar la excepción del verificador de voces.
- **Capítulo 2 (fabrica-videos):** `fabrica/cap2_poses.py` renderizó `fabrica/muestras/cap2-poses.mp4` (171 s). Manuel pidió corregir dos cosas: (1) personajes que no mueven la boca ni gesticulan en las poses de gesto, (2) **Cuadrito cambia de aspecto** (las poses de gesto en .jpeg tienen textura de fieltro y otra proporción que las p-cuadrito-*.png lisas). Plan: usar solo `p-<personaje>-{base,hablar,o,parpadeo}` (diseño único) y gesticular por código (inclinación, rebote y balanceo al ritmo de la voz, brazos no) o pedir a Manuel poses de gesto con el mismo diseño liso.
- **Pendientes de Manuel:** borrar la clave de ElevenLabs expuesta; aplicar la 028 cuando se publique el rediseño; sincronizar el repo 3D cuando Google tenga cupo y decir «lee ENCARGO-ronda20 y la 21».

### Para Manuel: créditos, ideas y cosas sin hacer (cierre del 16 dic)

- **ElevenLabs (cuenta de 121.000 créditos):** hoy se generaron las 199 voces de los vecinos del 3D, una por personaje (unos 5.200 créditos, ya aprobadas) y las 20 frases cortas de Goma y el anunciador (cuenta regresiva y ánimo; el costo es pequeño, unos cientos de créditos, sin medir exacto). **Nada más se generó sin permiso.** Sin hacer y sin presupuestar todavía: voces de misiones nuevas del 3D y las canciones del Piano de Goma; antes de cada tanda se estima el costo y se pide permiso.
- **Propuestas de arte para Blender y el 3D:** se eligió la **paleta B «Sol del Valle»** como oficial; los **carros modernos** (sedán, SUV, pickup, taxi, bus escolar, moto, 3 colores, sin marcas, hasta 2.500 triángulos) quedaron **aprobados** en la galería del 3D; se hicieron 7 **texturas suaves** (`public/texturas/` del repo 3D) y **no se usó Blender** (todo salió por código). Quedan por hacer en Blender, si se quiere: pulir esos modelos en `.glb` y probar nuevas propuestas de diseño. Correcciones pendientes de carros: pickup con platón largo, bus escolar más alto con ventanas continuas, vidrios gris azulado y taxi más grande (ya están en `ENCARGO-ronda20.md`).
- **Sesión de Google (Antigravity y AI Studio) sin cupo:** hay que esperar cupo para la ronda 19 (revisar `74a5e3f`) y las rondas 20 y 21 (planes ya aprobados).

## Coordinación del 16 dic (mañana)

- **Modo de trabajo:** Claude es coordinador (planea, reparte, revisa a 390 px y aprueba, sin programar ni producir contenido). El inventario por rol con su estado está en `docs/plan/coordinacion/2026-12-16-inventario-y-reparto.md` y los encargos en `docs/encargos/` (E01 pruebas al día, E02 inglés 3.° periodo 1, E03 Artística).
- **Prioridades (corrección de Manuel, 16 dic):** la plataforma va de preescolar a quinto y los juegos están bastante avanzados; lo que se termina ahora es (1) funciones del apartado docente, (2) misiones para los niños, (3) generador de guías y (4) generador de videos. El inventario y el reparto están en el archivo de arriba (versión 2); encargos E01 a E06 en `docs/encargos/` y ficha `docs/fichas/generador-de-videos.md`. El puente con el juego 3D (`docs/fichas/puente-juego-3d.md`, `URL_JUEGO_3D = null`) queda en pausa, y **la serie de videos queda quieta por orden de Manuel (16 dic)**: no se renderiza, no se gastan voces y el capítulo 2 y la fórmula siguen sin decidir.
- **Código único y privacidad (16 dic, decisión de Manuel):** coordinación no ve directamente la bitácora ni el PIAR, solo puede solicitarlos (función por crear, con ficha y migración); la rama `borrador-codigo-unico` sigue sin subir. La revisión de privacidad está en `docs/revision/2026-12-16-revision-privacidad.md`: la política del 6 dic no menciona asistencia, notas, bitácora, PIAR ni buzón, y faltan los datos del responsable.
- **Sin permiso de Manuel no se hace:** publicar los 4 commits locales, unir con `main`, aplicar migraciones (026 y 027) ni gastar dinero (ElevenLabs, renders en la nube).

## Cierre del 14 dic, noche

- **Commits locales sin publicar** en `ccr-c31d414e-rt7zgq`, a la espera de que Manuel diga «publica»: selector de materia y
  grado en «Proyectar» y en «Hoy», «Cartillas» pasa a «Planear» con el armador a la vista, y hojas imprimibles y
  proyectables para las 14 actividades del armador. Compila, informe y accesibilidad pasan, y docente falla como antes.
- **Contenido por redactar** (detalle en `docs/revision/2026-12-14-actividades-sin-material.md`): Artística no tiene nada,
  el periodo 1 de inglés 3.° no coincide con el pensum, 14 cartillas no tienen juegos interactivos, faltan plantillas
  concretas y `public/biblioteca/estrategias.json` está vacío.
- **Código único:** la rama local `borrador-codigo-unico` ya incorpora las decisiones de Manuel (sigla solo del dueño,
  renovar cambia código e imágenes, salón de 1 o 2 horas, coordinación ve tarjetas), con 111 comprobaciones en verde.
  Falta saber si coordinación debe leer además la bitácora y el PIAR (su mensaje llegó cortado).

## Cierre del 14 dic (docente, coordinador y niño, en el PC)

- **Docente y coordinador, ya publicados:** escala del Decreto 1290, informe de transición, aviso «falta subir», aula
  multigrado, refuerzo y PIAR, conectados a las tablas de la migración 025 (commit 115687a), que Manuel ya aplicó. Falta
  que Manuel lo compruebe con una cuenta real registrando un PIAR de ensayo y abriéndolo desde otro aparato.
- **Pruebas por poner al día:** docente, panel-hoy, adultos, materiales, plan-grupo, docente-cartillas, inicio-colegio y
  tareas-docente fallaban ya antes de estos cambios porque buscan el diseño anterior a e92de9e.
- **Código único por niño:** borrador de la migración 026 con su prueba (82 comprobaciones en verde) en la rama **local**
  `borrador-codigo-unico` del PC, sin subir ni aplicar. Antes de seguir, Manuel debe decidir quién asigna la sigla del
  colegio, si renovar la tarjeta cambia el código impreso, cuánto dura la sesión en el aparato del salón (quedó en 2 horas)
  y si coordinación puede ver las tarjetas al promover de grado. Después falta la pantalla de ingreso y las tarjetas.
- **Juego 3D:** el arreglo de la ronda 10 está en main de juegos-cuaderno-de-goma (d18a110); falta probar la ronda 11 (los
  9 minijuegos dentro de la ciudad).
- **Android real:** Manuel confirmó el 14 dic que lo publicado hasta entonces funciona bien en su Android de gama baja.
- **Cómo delegar:** Antigravity (`agy --mode accept-edits --add-dir <repo>`) funcionó bien; Gemini Neon por OpenCode se colgó.

## Cierre del 13 dic (noche)

- **Videos:** fórmula de Manuel en prueba (intro muy animada que plantea el problema y desarrollo en 2D). En el PC, `fabrica-videos/fabrica/boca.py` sincroniza la boca con Rhubarb (`fabrica-videos/herramientas/rhubarb`) y `motor3d.py` ya lo usa; la muestra del cap 2 está en la Mesa `/muestras` sin aprobar. La intro en Blender espera las 5 imágenes de Manuel en el escritorio, "Cuaderno de Goma - Imagenes/6 Video capítulo 2".
- **Juegos:** AI Studio programa y OpenCode solo revisa (`fabrica-videos/revision-juegos/REVISION.md`, solo lectura, aportó poco). La ronda 10 del juego 3D está aprobada y sin programar, así que Manuel debe decirle a AI Studio "lee ENCARGO.md y hazlo"; el Encargo 10 de minijuegos (Taller de Cuadrito) está en plan.
- **Gemini gratuito:** `gemini-3.8-flash` solo permite 20 peticiones al día, de modo que para encargos largos se usa Nemotron.

## Datos de trabajo

- Rama `ccr-c31d414e-rt7zgq` (`main` atrasada; unirla solo con permiso). Sin `push --force`.
- Sitio https://cuadernodegoma.pages.dev (Cloudflare Pages, proyecto `cuadernodegoma`, cuenta
  elcuadernodegoma@gmail.com), desde el 25 nov 2026. **Cada push a la rama se publica solo**
  (rama de producción `ccr-c31d414e-rt7zgq`, `npm run build:cloudflare`, salida `dist`). Hacer push
  solo con trabajo probado. Netlify quedó congelado el 24 nov (sin créditos).
- Supabase `https://jpwwmzfhbdnzsvwuciqa.supabase.co`. Clave pública en `.env.example` y
  `netlify.toml`; la secreta nunca se pide en el chat. Aplicadas las migraciones hasta la 024 (Manuel la corrió el 10 dic, 7:20 p. m.). Manuel
  aplica las nuevas siguiendo `supabase/PASOS-MANUEL.md`. Prueba local: `supabase/prueba_local.sql`
  (correr una copia sin las líneas `create role`).
- ElevenLabs: secreto del entorno (`ELEVENLABS_API_KEY=proxy-injected`); 40.000 créditos al mes.
  Usar Kokoro para borradores y ElevenLabs solo para guías y frases clave.
- Agentes en `.claude/agents/` (Sonnet/Haiku); Opus orquesta. Si no tienen cupo, Opus lo hace.
- En el PC de Manuel (Windows): repo en `Documentos/plataforma-cartillas`; Playwright global
  (`npm i -g playwright`), LibreOffice en su carpeta y `pdftotext` de Git sirven a las pruebas de
  PDF y Word (`paginasPdf`, `textoPdf`, `aPdf`, `PYTHON` en `scripts/pruebas/comun.mjs`). Base de
  datos sin instalar Postgres: `npm i --no-save embedded-postgres pg` y
  `node herramientas/prueba_bd.mjs supabase/prueba_local.sql` (186 comprobaciones, 1 dic) o
  `supabase/prueba_019.sql`. Ollama local (gemma3:4b, qwen2.5:7b) para borradores de texto.
- Pruebas: copiar `.env.example` a `.env` (sin él fallan las de adultos), `npm run build`, luego
  `node scripts/pruebas/<nombre>.mjs` (estudiante, docente, biblioteca, materiales, rutas, adultos,
  multicartilla, docente-cartillas, plan-grupo…). `gama-baja.mjs` mide las plantillas en un celular
  barato emulado (CPU 4x, 4G lenta): el 27 nov todas por debajo de 50 ms por toque y la portada en 206 KB.

## Mapa del código (dónde está cada cosa)

- **Cartilla como datos:** `public/cartillas/<id>/` (`cartilla.json`, `materiales/`,
  `biblioteca/`, `canciones/`, `voz/`, `personajes/`). La ruta sale de `rutaCartilla(id)` en
  `src/cartillas.ts`. El estudiante juega la cartilla de su grupo (`cartillaDe` en
  `src/perfiles.ts`, viene de `lista_grupo`); el invitado usa la predeterminada `ingles-3`. El
  docente ve Planear, Biblioteca y Proyectar de la cartilla elegida (`base()` y
  `elegirCartillaMateriales` en `src/materiales/datos.ts`; selector en `src/adultos/ElegirCartilla.tsx`
  solo si sus grupos tienen cartillas distintas). El service worker baja solo las cartillas del aparato.
- **Estudiante:** `src/estudiante.tsx`, `src/Mundo.tsx` (mapa y movimiento), `src/juegos/`
  (plantillas: EscuchaToca, EscuchaAtrapa, Memoria, DiBrilla, ContarToca, Ordenar, Operacion y
  Silabas; leen `contar`, `ordenar`, `operacion` y `silabas` de la misión, tipos en
  `src/tipos.ts`, ejemplos de contenido en `scripts/pruebas/contar-ordenar.mjs` y
  `operacion-silabas-leer.mjs`. DiBrilla sirve en español: con la voz `es-*` usa `palabra.es`, y
  con `leer: true` la palabra se ve escrita desde el principio para leerla en voz alta), `src/progreso.ts`, `src/nube.ts`,
  `src/entrada/` (tarjeta, código, QR, clave de dibujos), `src/sinConexion.ts`.
- **Adultos:** `src/adultos/Adultos.tsx` (rutas por rol), `PanelDocente.tsx`, `Materiales.tsx`
  (Planear), `Biblioteca.tsx`, `Colegio.tsx` (coordinador; Uso y avance es un tablero por grado
  con cifras de `cifras_grupos`, imprimible en una hoja), `Plataforma.tsx` (dueño),
  componentes base en `base.tsx` y `comun.tsx`.
- **Plan por grupo (27 nov):** fechas de la clase 1 y 2 de cada tema en `planes_tema` (migración 002, sin
  migración nueva). Datos en `src/adultos/planGrupo.ts` (`proximaClase`, `farolClase`), pantallas en
  `src/adultos/FechasPlan.tsx` (plan del grupo en Planear y fechas en el plan del tema). Inicio del docente
  muestra la próxima clase del primer grupo. Falta: que el coordinador vea el tema de cada grupo en Uso y avance.
- **Proyectar:** `src/proyectar/Proyectar.tsx`.
- **Sala de juegos y armador de juegos (27 nov):** pestaña Juegos del docente (`src/sala/Sala.tsx`, `ArmarJuego.tsx`).
  El índice `public/cartillas/juegos.json` lo escribe `herramientas/indice_juegos.mjs` en cada `npm run build`.
  Cada juego abre en `/jugar/<cartilla>/<juego>` con el paquete del niño (`src/sala/Jugar.tsx`) y el perfil
  `PRUEBA` de `progreso.ts`, que no guarda ni sube nada. Juegos propios: plantillas de palabras
  (`src/sala/propios.ts`). Planeaciones y juegos suben a la cuenta del docente con
  `src/adultos/nubeCreaciones.ts` (tabla `creaciones_docente`, migración 014). Entregas al coordinador (migración 015): `src/adultos/entregas.ts`, botón en la planeación
  (`EntregarPlan` en `src/armador/Armador.tsx`) y pestaña Planeaciones del coordinador (`src/adultos/PanelEntregas.tsx`);
  prueba `scripts/pruebas/entregas.mjs`. Planear muestra todo el pensum
  (ficha del tema en `/docente/planear/tema/<cartilla>/<unidad>`). Prueba: `scripts/pruebas/sala.mjs`.
- **Materiales del docente por tema (28 nov):** `herramientas/materiales_unidad.py <cartilla>` vuelve
  `docs/pedagogia/materiales/<cartilla>.py` (solo datos) en `public/cartillas/<cartilla>/materiales/`:
  guía, clase 1 y 2, láminas, 2 fichas, decir, reto, caritas y nota para la casa por tema. Sin audio
  grabado: suenan con la voz del aparato (`tts:es-CO:`; inglés pone `VOZ_PALABRAS = "en-US"`).
  **29 nov: las 18 cartillas (transición a 5.°, mate, español e inglés) tienen materiales de los 4
  periodos**: un tema por unidad (inglés 2 por unidad), cada uno con "viene de" y "prepara para" el
  grado vecino; las pruebas del periodo 1 sirven de diagnóstico del grado anterior. Los escribieron
  agentes Sonnet a partir de `docs/pedagogia/materiales/REGLAS-AGENTES.md`: borrador para
  revisión de docentes. Archivos `-b.py` / `-p234.py` traen la segunda mitad y el principal los une.
  Inglés 3 usa `MEZCLAR = True`: conserva escuela, colores y numeros (hechos a mano) y la canción de
  cuerpo. Iconos: `herramientas/iconos_faltantes.py <cartilla>` baja los Twemoji que falten.
  La ficha de cada unidad del pensum (Planear → Temas del año) abre sus materiales aunque sean de
  otra cartilla. Prueba: `scripts/pruebas/materiales-grados.mjs [cartilla…]`.
  Inglés 3 escuela/colores/numeros (29 nov): caritas en la sección "## 8. Hoja de caritas" de su .md,
  contornos para colorear en `iconos/contorno-*.svg` y sus juegos en Proyectar (`misiones` sale de la
  columna Misión). Desde el 24 dic los de matemáticas, español e inglés se corrigen a mano en
  `public/cartillas/<cartilla>/materiales/*.json`: esos dos generadores se niegan a pisarlos sin `--forzar`.
  Pendiente de contenido: revisar con docentes los textos inventados (cuentos, nombres de
  lugar por periodo, leyendas) y las claves que los agentes marcaron dudosas (mate 4: geometría y
  datos). Después: mapas por periodo (Canva) y juegos de los periodos 2 a 4 (ficha aprobada).
- **Tareas y puerta de materias (28 nov, migración 016, ficha `docs/fichas/tareas-y-materias.md`):**
  docente en `src/adultos/tareas.ts` y `PanelTareas.tsx` (panel del grupo) más "Dejar de tarea" en la
  Sala; niño en `src/entrada/Puerta.tsx` (pantalla `/materias`), `materiasDe`/`tareasDe`/`traerTareas`
  en `src/perfiles.ts` y botones del mapa en `src/App.tsx`. Sin la 016 todo se calla. Pruebas:
  `puerta-tareas.mjs` y `tareas-docente.mjs`.
- **Base de datos:** `supabase/migraciones/` (002 esqueleto, 003 ajustes),
  `supabase/funciones/invitar/`. `registrar_mision` está en 002 (línea ~854).
- **Pensum (25 nov):** mallas fuente en `docs/pedagogia/pensum/*.md` (copia en la carpeta del proyecto,
  `contenidos/`). `python3 herramientas/pensum_a_json.py` escribe `public/cartillas/<materia>-<grado>/pensum.json`
  (grado 0 = transición) y `public/cartillas/catalogo.json`. Lo leen el armador (materia, grado, tema → DBA y
  desempeños) y la Biblioteca (`/docente/biblioteca/pensum`); código en `src/pensum/`. Migración 009 (aplicada) da de alta las 17 sin publicar.
- **Cartillas nuevas jugables (paso 2):** el contenido de cada una vive en `docs/pedagogia/cartillas/<id>.json`
  y `python3 -I herramientas/cartilla_desde_molde.py <ese json>` la arma sobre la página 1 de `ingles-3`
  (misma geometría, ids nuevos, escenas propias, iconos SVG compuestos con Twemoji). Listas: `matematicas-0`
  (periodo 1, U1 y U2), `espanol-0` (periodo 1, U1 a U3) e `ingles-0` (Postal, periodo 1, voz en-US, escenas bilingües; `"conservarEscenas": true`); prueba: `node scripts/pruebas/cartilla-nueva.mjs <id>`. Voz del navegador hasta correr `generar_voz.py`. Vista previa sin publicar:
  `/?cartilla=<id>` (invitado). Falta para publicarla: su `materiales/indice.json` y `biblioteca/` (el docente
  de un grupo con esa cartilla los pide) y la migración de misiones (010, 011 y 012, pendientes de Manuel).
  Siguen: 1.° (matemáticas, español, inglés), luego 2.° y así hasta 5.°.
- **Un juego propio por materia (26 nov, Manuel):** inglés conserva el mapa con misiones; matemáticas y
  español tienen juego propio, uno para transición a 2.° y otro más exigente para 3.° a 5.°; todo juego
  lleva 4 niveles (uno por periodo). Matemáticas (transición a 2.°): plantilla `plataformas`
  (`src/juegos/plataformas/`: `motor.ts` por casillas y turnos, mapa de letras en el contenido; carga
  aparte y el trabajador sin conexión la guarda). Prototipo: misión 1 de `matematicas-0` (5 niveles).
  Pruebas: `node --experimental-strip-types scripts/pruebas/plataformas-motor.mjs <id>` (cada nivel se
  termina y las cajas hacen falta) y `.../plataformas.mjs <id>` (navegador). Español (transición a 2.°):
  plantilla `cuento` (`src/juegos/cuento/`: páginas narradas con dibujo y texto, luego preguntas
  elegir/ordenar; se puede volver a ver el cuento). Prototipo: misión 1 de `espanol-0` ("El pollito
  perdido"). Prueba: `node scripts/pruebas/cuento.mjs <id>`. Mundo propio por materia
  (pedido de Manuel, 26 nov): `cartilla.vista` = `{tipo: 'camino' | 'biblioteca', etapas}` (una etapa
  por periodo) elige `src/mundos/Camino.tsx` (matemáticas: paradas de lado, en orden) o
  `src/mundos/Biblioteca.tsx` (español: un estante por tema, un libro por misión); sin `vista`, el mapa
  de siempre (inglés). `matematicas-0` quedó con 7 misiones de plataformas/contar + repaso; `espanol-0`
  con dos cuentos. Prueba: `node scripts/pruebas/mundos.mjs`.
- **Herramientas de contenido:** `herramientas/` (voces, letras sincronizadas,
  `materiales_a_json.py`, `importar/`).
- **Documentos de diseño y pedagogía:** `docs/diseno/esqueleto.md` (tandas 5 y 6 en §8),
  `docs/pedagogia/` (materiales, canciones, catálogo de interfaces).

## Canciones del niño y cartillas nuevas (2 dic)
- `/canciones` (ficha `docs/fichas/canciones-nino.md`): botón con nota musical en el mapa si
  `cartilla.canciones` existe (inglés 3 trae 3). `src/canciones/Canciones.tsx`; prueba `canciones.mjs`.
- Formato de cartilla: `docs/diseno/formato-cartilla.md`. `herramientas/nueva_cartilla.py <id>` crea
  el borrador (copia transición de la materia) y `validar_cartilla.py <id>` revisa el paquete.
  `cartilla_desde_molde.py` ya no hereda las canciones del molde.

## Revisión y auditoría (2–3 dic)
- Hallazgos y su estado: `docs/revision/2026-12-03-hallazgos.md`; auditoría: `docs/revision/2026-12-03-auditoria.md`
  (repetible con `node scripts/pruebas/auditoria.mjs`). Migración 020 aplicada por Manuel el 2 dic.
- Rama unida con main el 2 dic. 5 dic: contraste y teclado de adultos medidos y cerrados
  (`scripts/pruebas/accesibilidad-adultos.mjs`; rosa de Goma `--a-goma` ahora #b23c5e) y hallazgo 5b
  corregido (el informe toma el periodo de la estrella de "completar"). Falta: Android real (Manuel).
- Guía docente: `herramientas/guia-docentes/guia.html` (3 hojas, con lo nuevo de diciembre);
  `node herramientas/guia-docentes/pdf.mjs` escribe `public/guias/guia-docentes.pdf`.
- IA local: llamar a Ollama solo con `fabrica-videos/fabrica/ia_local.py --tarea "…"`; queda en la
  bitácora que Manuel ve en la Mesa de montaje (`/ia`).

## Pendientes conocidos

- Útil de días anteriores: pruebas calladas (`PRUEBAS_CON_VOZ=1` para oír); tipos con `npx tsc --noEmit` (nunca
  `tsc -b`); falla vieja de `materiales.mjs` en "escuela: el guion de la ficha sale del .md"; Artística con ficha en
  `docs/fichas/taller-banda-artistica.md` y malla en `docs/pedagogia/pensum/artistica.md` (falta confirmar páginas de
  los Documentos 16 y 21); referencias para Blender en `fabrica-videos/visuales-ia/referencias-blender/`; Mesa de
  montaje con Gemini por API y reparto en `fabrica/encargos/reparto.md`; voz de la pelota Blackie
  (`iFhPOZcajR7W3sDL39qJ`), con ElevenLabs solo con permiso.

- Lista de pendientes revisada con Manuel el 1 dic: Mesa de montaje desde el celular (en su PC),
  foto mensual del avance, ver un grupo archivado, revisión docente de los materiales, voces de
  ElevenLabs en los juegos nuevos, tema por grupo y tendencia de 8 semanas para el coordinador.
- Identidad **El Cuaderno de Goma** (Goma, Cuadrito, Renglón, Postal, Garabato) reemplaza a
  English Adventure Quest. No agregar contenido con Lumi, Pixie, Cosmo, Nova
  ni la metáfora de la luz.
- Una cartilla nueva (matemáticas, español) necesita: sus misiones en la tabla `misiones`
  (`herramientas/misiones_sql.py`) para que `registrar_mision` las acepte, y palabras en el
  territorio si su mapa trae luciérnagas (`Mundo.tsx` reparte palabras del territorio).
- Videos de la Biblioteca: se ven incrustados de YouTube (miniatura y, al tocarla, el reproductor
  de youtube-nocookie; suman vistas al canal). Para cambiar uno por un capítulo propio basta con
  poner su enlace (watch, youtu.be o shorts) en `biblioteca/recursos.json`, campo `videos`.
- Voz (revisado el 25 nov): la plataforma no graba ni guarda audio; el navegador convierte la voz
  en texto. Donde el aparato tiene el modelo local se usa (`processLocally`); si no, Chrome envía
  el audio a su servicio en línea para transcribirlo. Conviene decirlo en el aviso a las familias.

## Para después de diciembre (sin fecha)

Territorios 2 a 4 de cada cartilla; voces de vecinos y héroes; medición antes y después del
piloto; confirmar el estándar MEN citado en `docs/pedagogia/canciones-bosque.md`.

## Tableros con gráficos (27 nov)
- `src/adultos/tablero/`: `graficos.tsx` (Cifra, Barras, Columnas, Alertas en HTML/CSS, una tinta #1f3866 y su paso claro #7590c2), `vivo.ts` (relee cada minuto con la pestaña visible), `AvanceGrupo.tsx` (docente, /docente/grupos/:g/avance), `ResumenColegio.tsx` (arriba de Uso y avance del coordinador), `TableroDueno.tsx` (/plataforma/tablero). Sin migración: usan progreso_misiones, estrellas, dias_practica, cifras_grupos y entregas_planeacion.
- Menú del docente: en computador muestra todo (Biblioteca, Proyectar, Registro, Ayuda, Cuenta) y no "Más"; en celular: Inicio, Grupos, Planear, Juegos, Biblioteca, Más. `Seccion.solo` y `Seccion.activaEn` en base.tsx.
- Prueba: scripts/pruebas/tableros.mjs.
- Pendiente posible: tendencia de 8 semanas para el coordinador (necesita una función nueva en la base).

## Mi mes (27 nov)
- `src/adultos/calendario/`: `MiMes.tsx` (/docente/calendario[/AAAA-MM], y `HoyEnMiMes` en Inicio), `datos.ts` (clases de planes_tema por grupo, armar el mes con temas del pensum "u<id>-<n>", mover clases), `festivos.ts` (festivos de Colombia, Ley Emiliani), `calendario.css`.
- Las planeaciones guardan `fecha` dentro de sus datos (`ponerFechaPlan` en armar.ts). nubeCreaciones sube un cambio local sin `nube` aunque ya exista en la nube.
- Prueba: scripts/pruebas/calendario.mjs. No usar `@page` en CSS de adultos: se aplica a todo lo que se imprime.
- Sigue (elegido por Manuel): frase diaria de Goma en Inicio y "Goma guía" (árbol de diálogos en JSON, sin IA).

## Goma acompaña (27 nov)
- `public/goma/guia.json`: frases y tips del día (`frases`), temas y árbol de preguntas (`nodos`: pregunta, respuesta, siguientes 1-3, palabras, pantallas, ir). Se amplía sin programar; scripts/pruebas/goma.mjs revisa que no haya ramas rotas.
- `src/adultos/goma/Goma.tsx`: `FraseDelDia` (Inicio del docente) y `GomaGuia` (botón flotante "Pregúntale a Goma" en todo el panel del docente; buscador sin tildes con raíz simple; sugerencias según la ruta). Sin IA (Manuel: IA solo si hay ingresos).

## Informe de periodo (28 nov, publicado)

- /docente/grupos/:g/informe (`src/adultos/tablero/Informe.tsx`, ficha `docs/fichas/informe-periodo.md`). Botones en el grupo y en Avance.
- Dos impresiones: el grupo (sin nombres, 1 hoja carta) y una hoja por niño para la familia (2 por hoja).
- Fechas de los periodos y observaciones quedan en el aparato (localStorage). Sin migración.
- Prueba: `scripts/pruebas/informe.mjs`.

## Mapas pintados (29 nov)
- Página 1 con fondo pintado (lápiz de color + acuarela, Canva media MAHcVXETzQk): `herramientas/pintar_pagina_sobre.py fondo.png color.webp lapiz.webp` pinta los caminos (marcador, punteado blanco, puntos en las puntas) y saca las dos versiones al 87,5 %. `construir_pagina.py` tiene los caminos, lugares, misiones y piezas recalcados sobre ese dibujo (`FONDO_PINTADO = True`: no siembra árboles). Después: `cartilla_desde_molde.py` para matematicas-0, espanol-0 e ingles-0.
- Mapas 2 a 4 aprobados por Manuel (valle MAHcVSd_IsY, bosque MAHcVWpg_L0, páramo MAHcVuw7uqQ, ya sin caminos). Para bajarlos en grande: create-design con la imagen + export PNG. Falta calcar sus caminos y lugares cuando se hagan los juegos de los periodos 2 a 4.

## Periodos 2 a 4 en los mundos propios (30 nov)
- Contenido: `docs/pedagogia/cartillas/<id>.p<N>.json` (territorio, bienvenida, zonas, palabras, iconos). `cartilla_desde_molde.py` lo vuelve un territorio más (solo camino y biblioteca; el mapa de inglés aún no). Ids de zona `cuadrito-p2-*` / `renglon-p2-*`.
- Motor: `src/periodos.ts` une los territorios en uno (cada misión con `periodo`); un periodo abre cuando el anterior está completo sin contar opcionales; el guía celebra una vez (`vistas: periodo-N`). Letrero del periodo con su paisaje (`fondos/periodo-N.webp`, recorte del mapa pintado) en `Camino.tsx` y `Biblioteca.tsx`.
- Listo: transición matemáticas (9 juegos) y español (15), periodo 2 (valle del río). Migración 017 escrita (Manuel la aplica). Garza propia: `herramientas/twemoji/garza.svg` (pieza `"e": "garza"`).
- Pruebas: `periodos.mjs`, `abrir-periodo.mjs <id> <N>`, `plataformas.mjs <id> --todas --periodo N`, `cuento.mjs <id> --todas --periodo N`.
- Inglés (mapa de siempre): cada periodo es una página. `herramientas/paginas/<mapa>.py` trae la geometría calcada (caminos, lugares, misiones de molde `valle-<lugar>`, vecinos, letreros); `construir_pagina.cargar()` la usa y `pintar_pagina_sobre.py fondo color lapiz herramientas/paginas/valle.py` pinta los caminos. El `.p2.json` de inglés lleva `"pagina": "valle"`, zonas con las claves de los lugares, `bienvenida`, `paso` (lo que dice la puerta de la página anterior al abrirse) y escenas de vecinos (sus ids pasan a `caro-p2`…). Motor: `App.tsx` (página que se ve, `paginasAbiertas`/`antesDePagina` en `src/periodos.ts`), `Mundo.tsx` (`onPasarPagina`, escena `bienvenida`) y `src/PestanasPagina.tsx`. Prueba: `paginas.mjs`.
- Listo también: inglés de transición página 2 (19 juegos). Migración 018 escrita (Manuel la aplica).
- Sigue: periodo 3 de transición (mapa 3, el bosque: calcar `herramientas/paginas/bosque.py`; matemáticas y español con `.p3.json` y `fondos/periodo-3.webp`), luego el periodo 4 (páramo), luego 1.° a 5.°.

## Portada y puertas (30 nov)
- Aparato nuevo (sin `pc_soy_v1` ni progreso) abre la portada `src/entrada/Quien.tsx` + `portada.css`:
  mapas de `public/portada/mapa-1..4.webp` desfilando al fondo, Goma y dos puertas (Soy estudiante /
  Soy profe o coordinador). Elegir estudiante queda en `pc_soy_v1`. Sin animación con movimiento reducido.
- Adultos: `/adultos` es la puerta de colegios (docente, coordinador); el dueño entra solo por
  `/adultos/administrador` (y cada puerta rechaza la cuenta del otro lado). Sin sesión, `/plataforma` lleva ahí.
- Pruebas: `comun.mjs` abre cada contexto como aparato de estudiante salvo `newContext({ portada: true })`;
  `scripts/pruebas/portada.mjs`.
- Skill UI UX Pro Max instalada en `.claude/skills/ui-ux-pro-max/` (para paneles de adultos y portada).
- Sin tarjeta, "Jugar" pasa por `/escoger` (`src/entrada/Escoger.tsx`): grado → materia → periodo. Grados y
  materias sin juegos con candado; periodos en orden (`periodoAbierto` sobre `juegos.json`, que ahora trae
  `periodo` y `opcional`). La cartilla elegida queda en `pc_invitado_cartilla_v1`; el periodo abre su página
  (inglés) o lleva la vista allí (`periodoVisto` en Camino y Biblioteca). Con `?cartilla=` se salta.
  Prueba: `scripts/pruebas/escoger.mjs`. La portada (`Portada.tsx`) se carga aparte.
- Íconos de la app y del enlace con Goma (`public/iconos-app/`, `public/marca/compartir.jpg`, og:image).

## Nada se borra (30 nov; migración 019 aplicada por Manuel el 1 dic)
- `supabase/migraciones/019-nada-se-borra.sql` (prueba local: `supabase/prueba_019.sql`, 22 comprobaciones). Colegios con
  `activo` (solo el dueño, `cambiar_colegio_activo`), `grupos.archivado_en` y `estudiantes.archivado_en`
  (`archivar_grupo`, `archivar_estudiante`); ya no se borran colegios, grupos ni niños.
- App: el docente archiva niños (en vez de "Retirar") y grupos, y los saca del archivo; el dueño desactiva y
  reactiva colegios en su ficha; el coordinador elige si incluir grupos archivados; "Descargar en Excel" en los
  tres tableros (`src/adultos/tablero/excel.ts`, .xlsx sin librería). Todo lee con respaldo si la 019 aún no está.
- Pendiente de la ficha: foto mensual del avance (otra migración) y ver el avance de un grupo archivado sin sacarlo.

## Estado al 16 de diciembre (tarde) — publicación grande en preparación (nada subido)

Manuel pidió una sola publicación grande al final. Lo preparado y SIN commit ni push:
- **Artística, 6 grados:** `pensum.json` ×6 + catálogo (E11), materiales generados con `materiales_unidad.py` (8 temas y 80 materiales por grado; archivos en `docs/pedagogia/materiales/artistica-N.py` y `-N-b.py`, unidos con `run_path`), íconos Twemoji bajados (Manuel autorizó bajar los que pidan estos grados). Las `misiones` van vacías (no hay juegos de Artística todavía). Cambié un ícono de cerveza inventado por Gemini (3.°, ficha del horizonte).
- **Migración `supabase/migraciones/027-cartillas-artistica.sql`:** escrita, NO aplicada; la aplica Manuel justo antes del push.
- **Política de privacidad v2:** completa (servidores EE. UU. este, conservación 3 años, acudiente lo verifica el coordinador del colegio) y ya pasada a `public/privacidad/index.html` (E14).
- **Falta antes de publicar:** revisar Artística a 390 px dentro de la app (seleccionando la cartilla), E12 (inglés 3.° P1 a la cartilla), E07 (armador de fichas), correr toda la tanda de pruebas, restaurar `public/cartillas/juegos.json` (lo toca el build) y pedir el "publica" de Manuel.
- **Pensum (desde el 24 dic):** las mallas de `docs/pedagogia/pensum/*.md` son la fuente; se corre `pensum_a_json.py` y después `referentes_a_materiales.py` (pone DBA, estándares y formación integral en planeadores y guías). Los dos tienen `--comprobar`, y no hay que deshacer nada con `git checkout`.
- Mundo 3D: Manuel subió las rondas 12–15 (198 misiones); compila, tipos bien, 390 px sin errores.
- Videos e imágenes: en pausa por decisión de Manuel.

## Cierre del 16 dic (noche): armador de fichas y primer día del docente

- **Armador de fichas rehecho**: papel carta/oficio/A4, vertical/horizontal, 1 o 2 fichas por hoja, cantidad que llena la hoja sola (o fija con «Quitar/Agregar»), vista previa y PDF salen del mismo dibujo en canvas (`hoja.ts`, `pdf.ts`, `VistaHoja.tsx`). La clave del mosaico lleva muestra de color. 268 dibujos (4 saludos nuevos para «Hello», «Goodbye», «My name is», «Good morning»). Prueba nueva: `scripts/pruebas/fichas-hoja.mjs`.
- PDF de ejemplo en `docs/fichas/ejemplos-pdf/` y en el Escritorio, en «2 Fichas imprimibles\ejemplos nuevos».
- **Privacidad**: el servidor está en la costa oeste de EE. UU. (región West), corregido en el borrador v2 y en `public/privacidad/index.html`.
- Textos del primer día del docente: «Mi día» (antes «Tu día»), paso 4 apunta a «Más › Armar ficha», aviso de coordinación más claro.
- Pruebas que ya fallaban antes de estos cambios (no son de esta tanda): `panel-hoy` (tarjeta Brújula), `mi-dia`, `plan-grupo` (timeouts) y contraste/Tab de los días vacíos de `/docente/calendario` en `accesibilidad-adultos`.
- **Pendiente**: no existe aún el registro por enlace del colegio «Testeadores»; hoy el acceso es por invitación (`/adultos/invitacion`, vence en 14 días). Hay en el árbol un `dibujos.json` con una clave «frases» y 4 SVG sin versionar que no son de esta sesión y el código no usa.
- Puente con el juego 3D: sigue para mañana.

## Cierre 16–17 dic 2026 (sesión «Armador de fichas improvements»)
- Cada push a `ccr-c31d414e-rt7zgq` se publica solo en cuadernodegoma.pages.dev.
- Armador: papel/orientación/1-2 por hoja, vista previa grande con zoom, mosaicos con diseño, clave con mancha de acuarela, sopa de letras, laberinto, ordena las letras, multiplicar y dividir. El selector de tema usa los 232 temas con material, agrupados por unidad; «Armar fichas de este tema» en la Biblioteca llega con el tema elegido.
- Biblioteca: «Recursos por tema» de las 24 cartillas (compacto, con video y descripción: `public/biblioteca/videos.json`, tabla en `docs/revision/2026-12-16-videos-por-tema.md`), estrategias (`estrategias.json`), «Láminas y fichas» (`laminas.json`, hechas en Canva), portadas de cartilla con color por grado.
- Pendiente: abecedario, rimas y origami de Canva sin exportar; juegos con tiempo por grado (idea de Manuel: pregunta en pantalla y ~5 s en preescolar, menos en grados altos); más tipos de ficha por tema (fracciones, área, comprensión lectora).

## Cierre del 17 dic 2026 (sesión «Armador de fichas improvements»)
Todo lo de abajo está subido a `ccr-c31d414e-rt7zgq` (se publica solo en cuadernodegoma.pages.dev). Sin merge con main, sin migraciones, sin gastos nuevos.
- **Voces:** cartillas matematicas-0, espanol-0, ingles-0 (e ingles-3 ya estaba) grabadas con ElevenLabs en `public/cartillas/<id>/voz/`; voz de la interfaz: 268 frases en `public/voz-ui/` (índice `indice.json`, lo lee `src/audio.ts` antes de la voz del navegador). Generadores: `herramientas/generar_voz.py` y `herramientas/generar_voz_interfaz.py`; los corre Manuel con `grabar-voces.ps1` / `grabar-voces-interfaz.ps1` (la clave se escribe solo en su terminal; NO buscarla ni imprimirla). Las frases con el nombre del niño siguen con la voz del navegador.
- **Falta de voz:** las láminas NO tienen audio (1.912 palabras de 232 temas; ~15–20 mil créditos; además hay que poner botón de bocina en la lámina de Biblioteca y Proyectar). Espera orden de Manuel. Cancionero (37 canciones) no implementado.
- **Tiempo para pensar:** `src/juegos/pensar.tsx` + `pensar.css`; 5 s en Transición, 4/4/3/3/2 hasta 5.º, botón «Ya sé». Está en saltar, operación, retos de puertas (plataformas) y escucha-toca. Faltan los demás juegos (memoria, ordenar, contar-toca, di-brilla, escucha-atrapa, sílabas).
- **Kit de la semana:** guía rehecha (franja del docente + calcomanías Canva + tarjetas). Falta ver el video "Útiles escolares" que no aparece en la guía y mirar las páginas 2–3.
- **Fichas de unir (regla general, memoria `fichas-unir-puntos-separados`):** puntos separados, columna izquierda pegada al borde y su punto pegado al dibujo, simétricas, sin espacios vacíos. Hechas relacionar, sílaba inicial, vocabulario inglés. No revisadas: unir-puntos, secuencias, la variante de contar.
- **Láminas de colorear:** de 4 a 78 (`public/fichas/dibujos/laminas`, `src/armador/fichas/dibujos.json`), tomadas de «2 Fichas imprimibles\objetos». Las `ficha-*.png` ya estaban en el repo.
- **Pantallas del niño:** Postal/guía sin achatar y 30 % más grande en `.jugar`; elegir pelota en 2 columnas; cierre de misión más grande; videos para repasar con buscador. El mapa 2D (`Mundo.tsx`, ruta `/mapa`) está OBSOLETO: lo reemplaza el mundo 3D; no pulirlo.
- **Panel docente/coordinador:** pulido CSS delegado a Antigravity (`agy`, solo `src/adultos/base.css`), revisado y subido.
- **Pruebas:** pasan fichas, fichas-hoja, estudiante. Fallan por selectores viejos (antes de esta tanda): armador («Armar mi planeación»), escoger (`.nino--escoger .grado`), contar-ordenar (espera el mapa 2D, borrarla o reescribirla); familia-ninos sin salida. Más las ya anotadas arriba (panel-hoy, mi-dia, plan-grupo, calendario).
- **Otros pendientes:** mundo 3D conectado a los juegos (otro día); migraciones 026/027 las aplica Manuel; borrar la llave de ElevenLabs que se expuso y crear otra; 14 cartillas sin juegos; texto de periodo del mapa tapado por el botón de música (menor); textos legales aprobados por abogado (no hay copia en el repo).
- Regla de cuidado: nunca correr `npx tsc -b` (ensucia `src/` con .js); usar `npx tsc --noEmit -p tsconfig.json`.
