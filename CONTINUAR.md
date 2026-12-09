# Cómo continuar

Cada día es un hilo nuevo: escriba **/hoy** y Claude lee este archivo y el plan vivo
(`docs/plan/hoja-de-ruta-ideas.md`). Este archivo guarda lo que sirve para todo lo que viene; lo
terminado vive en git, no aquí. Las reglas permanentes están en `CLAUDE.md`.

## Meta

Diciembre de 2026: los juegos de cada grado de transición a 5.° con el flujo nuevo (prompt de Claude, boceto de
Manuel en Google AI Studio, Antigravity lo pasa a la plataforma, Blender pule el arte, Claude revisa, prueba y
publica). Los juegos del niño están cerrados al público hasta terminarlos. Ya están: materiales del docente de las
18 cartillas (borradores), transición con los periodos 1 y 2 jugables, inglés 3 con el periodo 1, panel "Hoy" del
profe, Mi día y buzón de familias, tarjetas con ilustración, la pelota del niño y la malla de Artística. Plan vivo:
`docs/plan/hoja-de-ruta-ideas.md`.

## Orden nuevo (9 dic)

Google AI Studio hace el trabajo y lo sube a los repos aparte (`juegos-cuaderno-de-goma` y
`cuaderno-goma-adultos-ui`, ya agregados al proyecto); Claude revisa cada commit y lo adapta a esta rama. Gemini
hace imágenes y textos, Blender pule el arte 3D, Flow queda para los videos y NotebookLM para verificar mallas.
Orden por semanas en `docs/plan/hoja-de-ruta-ideas.md` ("Orden nuevo"). "Saltar a la respuesta" quedó publicado (cerrado al público) el 9 dic con la migración 023 aplicada. El juego
principal del niño será el 3D de AI Studio; los juegos de la plataforma aportan misiones y minijuegos. Los eventos de publicación de videos del
calendario de Manuel se borraron el 9 dic porque la serie aún no está lista.

## Datos de trabajo

- Rama `ccr-c31d414e-rt7zgq` (`main` atrasada; unirla solo con permiso). Sin `push --force`.
- Sitio https://cuadernodegoma.pages.dev (Cloudflare Pages, proyecto `cuadernodegoma`, cuenta
  elcuadernodegoma@gmail.com), desde el 25 nov 2026. **Cada push a la rama se publica solo**
  (rama de producción `ccr-c31d414e-rt7zgq`, `npm run build:cloudflare`, salida `dist`). Hacer push
  solo con trabajo probado. Netlify quedó congelado el 24 nov (sin créditos).
- Supabase `https://jpwwmzfhbdnzsvwuciqa.supabase.co`. Clave pública en `.env.example` y
  `netlify.toml`; la secreta nunca se pide en el chat. Aplicadas las migraciones hasta la 020 (la 020 aplicada por Manuel el 6 dic 2026). Manuel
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
  columna Misión); correr `materiales_a_json.py` y luego `materiales_unidad.py ingles-3`.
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

## Martes 8 dic (sesión cerrada a la 1:30 p. m. por el 90 % del uso; se retoma a las 5 p. m.)

- Publicado y probado a 390 px: personajes 3D de Manuel sin fondo en `public/marca` (7 poses, con `goma-pensar`; recorte
  con rembg u2net, isnet para "goma señala"), las 22 ilustraciones de `public/tarjetas`, y las tarjetas de Antigravity
  (091750c: Biblioteca, Sala de juegos e Informe en cuadrícula con ilustración, cristal en barras y menús, botón de Goma
  redondo y arrastrable; `src/adultos/tarjetas.ts`).
- Decisión de Manuel: juegos del niño CERRADOS al público hasta terminarlos (aviso con Goma en `src/entrada/Quien.tsx`,
  `JUEGOS_PUBLICOS = false`); vista previa con `?vista-previa=1` o `?cartilla=`. Niños con tarjeta y pruebas entran.
- Pruebas calladas (`comun.mjs`: sin voz ni sonido; `PRUEBAS_CON_VOZ=1` para oír) y con la vista previa puesta.
- Artística es materia propia (aprobada): ficha y prompts en `docs/fichas/taller-banda-artistica.md` (Taller de Cuadrito,
  Banda de Goma, Mi lienzo; obras en Proyectar solo con consentimiento de la familia); malla en
  `docs/pedagogia/pensum/artistica.md` (falta confirmar páginas de los Documentos 16 y 21 y lectura de un licenciado;
  aún no pasa por `pensum_a_json.py`). Manuel arma el boceto "Mi lienzo" en AI Studio (solo transición).
- Ideas de pantalla de los 6 juegos en `docs/fichas/ideas-juegos/`; hojas de referencia para Blender (Gemini Neon, 39
  recortes) en `fabrica-videos/visuales-ia/referencias-blender/`.
- Paquetes para AI Studio en `fabrica-videos/para-ai-studio/`: `ingles/` (5 juegos, LEEME con prompts) y `mapa-ingles/`
  (el mapa con vecinos y misiones, sin caminos de colores; adjuntar Mundo.tsx, mapa-pagina-1.json, fondo y
  referencia-look). Manuel los prueba y manda enlace o .zip; luego Antigravity los pasa.
- Intro del canal de 15 s aprobada: `canal-youtube/para-subir/Intro del canal (YouTube|Shorts).mp4`. La Mesa NO aplica
  sola las notas de cambio (quedan en `muestras/decisiones.json`): hay que procesarlas.
- Al cerrar, Antigravity TERMINÓ "Saltar a la respuesta" (según su informe pasan tsc, build, saltar.mjs, mundos, periodos,
  estudiante, rutas 155,7 KB y gama-baja; no se volvieron a correr): diff de 14 archivos en
  `fabrica/encargos/resultado-saltar.patch`, sin commit. ANTES de publicar: al regenerar matematicas-0 se perdió la
  redacción fluida de unos 170 textos de misiones viejas (estaba solo en el cartilla.json generado, no en
  `docs/pedagogia/cartillas/matematicas-0.json`): pasar esos textos a la fuente y regenerar; agregar la etiqueta "saltar"
  en la Sala de juegos del profe; Manuel aplica la migración 023. Luego aplicar en un worktree sobre la rama, probar a
  390 px y pedir su permiso para el push. Siguen: Blender con las referencias (piedras, pelota, paisaje cafetero;
  Renglón) y el mapa con el look nuevo.
- Antigravity ya usa Gemini 4 Neon (High) por defecto; Hydrogen disponible para comparar (anotado en `reparto.md`).

## Lo vigente del 5 al 7 dic (resumen)

- Publicado: panel "Hoy" del profe (migración 022), identidad visual (`docs/fichas/identidad-visual.md`: Outfit y
  Andika con "a" de un piso, Phosphor dos tonos, fondo crema), Brújula en celular, pelota del niño (vestidor y pelota
  se cargan al entrar al mapa), Mi día y buzón de familias (migración 021, `public/goma/buzon-familias.json`, prueba
  `mi-dia.mjs`), política de privacidad 1.1 en `/privacidad/`, encabezados de seguridad en `public/_headers` y los
  textos con redacción fluida (Manuel los revisa usando la plataforma y avisa qué cambiar).
- Falla vieja conocida: `materiales.mjs` en "escuela: el guion de la ficha sale del .md" (por la reescritura de
  textos); arreglarla con Antigravity.
- Ilustraciones: se importan con `python fabrica/importar_tarjetas.py` desde `fabrica-videos/imagenes gemini`.
- Personajes que caminan (Blender): `fabrica-videos/visuales-ia/caminar/` (`bash armar.sh <cuadrito|goma|postal>`);
  falta Renglón (otro esqueleto) y vistas de espalda. Pelota: `visuales-ia/pelota/`. Voz de la pelota: Blackie
  (`iFhPOZcajR7W3sDL39qJ`), frases con ElevenLabs solo con permiso.
- Juegos de pensar 3.° a 5.° (empujar sacos): complementan las plataformas; conceptos en
  `visuales-ia/juegos-de-pensar/`, faltan nombre y fecha. Prompts de los 6 bocetos en `docs/fichas/prompts-ai-studio.md`.
- Mesa de montaje: Gemini por API (clave solo en la variable de Windows), reglas por IA en
  `fabrica/encargos/reglas-*.md`, reparto en `fabrica/encargos/reparto.md`, tablero `/ia`, Tailscale sin clave.
  Redacción en lotes: `fabrica-videos/redaccion/lotes.py` y `aplicar.py --seco` antes de `aplicar.py`.
- Tests: para tipos `npx tsc --noEmit`, nunca `tsc -b` (suelta .js en src).
- Pendiente de Manuel: Android real.

## Pendientes conocidos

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
