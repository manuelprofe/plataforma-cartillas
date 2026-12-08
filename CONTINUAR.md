# Cómo continuar

Cada día es una sesión nueva: escriba **/hoy** y Claude lee solo el plan del día
(`docs/plan/dias/AAAA-MM-DD.md`). Este archivo guarda lo que sirve para todo lo que viene; lo
terminado vive en git, no aquí. Las reglas permanentes están en `CLAUDE.md`.

## Meta

Diciembre de 2026 (orden de Manuel, 1 dic): del 2 al 4 dic cerrar la plataforma (deudas, pruebas
rotas, revisión, auditoría, Android real; unir con main solo con su permiso). Del 7 al 30 dic, los
juegos del periodo 1 de 1.° a 5.°, grado por grado (matemáticas, español, inglés). Ya están: los
materiales del docente de las 18 cartillas en sus 4 periodos (borradores), transición con los
periodos 1 y 2 jugables e inglés 3 con el periodo 1. Para enero: periodos 3 y 4 de transición y 2 a
4 de los demás grados. Lunes a viernes, 6 h al día. Plan: `docs/plan/calendario-diciembre.md`.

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
- Calendario: `herramientas/calendario.py` genera el plan y los archivos de cada día
  (`--sin-pisar` no sobrescribe los días ya editados). Los detalles de cada bloque están en
  `herramientas/calendario_detalle.py`.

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

## Panel Hoy e identidad visual nueva (7 dic madrugada; sesión cerrada y PC apagado)

- Publicado (último 44b2c9e, 43 pruebas en verde; materiales.mjs falla desde antes en "escuela: el guion de la
  ficha sale del .md", probablemente por la reescritura de textos: arreglarlo con Antigravity):
  - Panel "Hoy" del profe (ficha `docs/fichas/panel-hoy.md`), migración 022 ya aplicada por Manuel: caritas,
    estelas Buen compañero y Superación, pelota del niño en la base. Menú Hoy, Grupo, Cartillas y Más.
  - Identidad visual aprobada (`docs/fichas/identidad-visual.md` y su boceto): Outfit y Andika (la "a" de un piso,
    regla de Manuel), íconos Phosphor dos tonos, color por zona, fondo crema, "Soy familia" visible en la portada.
  - Brújula también en el celular y pantallas de adultos a todo el ancho en computador.
  - 19 ilustraciones 3D de tarjetas (Manuel en Gemini) en `public/tarjetas/`; se importan con
    `python fabrica/importar_tarjetas.py` desde `fabrica-videos/imagenes gemini`.
- Hecho el 8 dic: las tarjetas (encargo de Antigravity) y las imágenes que faltaban (ver la sección del 8 dic).
- Juegos de AI Studio: código en `fabrica-videos/juegos-ai-studio/cuadernodegoma-juegos` (repo
  manuelprofe/cuadernodegoma-juegos), en pausa por decisión de Manuel hasta terminar la interfaz; la "postal" que
  llama a Gemini no se pasa.

## Pelota, Mi día y juegos de AI Studio (6 y 7 dic noche)

- Textos: los 2.381 textos con redacción fluida quedaron publicados sin revisión previa, porque Manuel los revisa
  mientras usa la plataforma y avisa qué cambiar (esos cambios se encargan a las IAs).
- Pelota (0a81f0b y 3fd47a9): auditada en la página publicada y con las pruebas en verde; el vestidor y la pelota
  se cargan al entrar al mapa, así que la portada pesa 148 KB. Pendientes: frases de Blackie (ElevenLabs con permiso)
  y la pelota dentro de los juegos.
- Mi día y buzón de familias (372da50, ficha aprobada el 7 dic): migración 021 ya aplicada por Manuel; prueba
  `scripts/pruebas/mi-dia.mjs`. Preguntas fijas de Goma en `public/goma/buzon-familias.json` (sin IA externa).
  Los correos de Supabase (paso 9) también quedaron pegados.
- Juegos con Google AI Studio: prompts en `docs/fichas/prompts-ai-studio.md` (6 juegos, con contexto del proyecto).
  Manuel ya hizo los 6 bocetos; falta que los descargue en .zip a `Documentos/fabrica-videos/juegos-ai-studio`
  (el enlace de AI Studio pide su sesión de Google). Luego Antigravity los pasa a la plataforma, los dibujos se
  rehacen en Blender y Claude revisa y prueba (regla en `fabrica-videos/fabrica/encargos/reparto.md`).
- Siguiente en el orden de fases: los juegos de AI Studio y después el boceto de la pantalla "Hoy".

## Redacción fluida y Mesa con Gemini (6 dic tarde; sesión cerrada al 90 % del uso)
Regla de Manuel: nada de frases cortas con punto seguido, unir con conectores (está en `docs/reglamento.md`).
- Hecho y publicado: política de privacidad 1.1, toda la interfaz del profe y la familia (unos 105 textos),
  correos de `supabase/correos/` y 275 textos de cartillas y juegos.
- En curso en el PC de Manuel (sin gastar tokens de Claude): `fabrica-videos/redaccion/lotes.py`, Antigravity
  desde el principio y Gemini (`api:gemini-3.5-flash --al-reves`) desde el final; 49 lotes de 2.777 textos,
  cada lote queda en `redaccion/lotes/NNN.json` (26 listos al cerrar).
- Para terminar: si faltan lotes, volver a correr `python lotes.py antigravity` (salta los hechos); luego
  `python aplicar.py --seco` (revisión automática y muestras), mirar muestras, `python aplicar.py`,
  `npm run build`, pruebas `estudiante`, `materiales`, `mundos`, `familia`, y publicar.
  No se tocan: los `parrafos` del cuento (efecto literario) ni las frases con voz grabada de ingles-3.
- Tests: para tipos usar `npx tsc --noEmit`, nunca `tsc -b` (suelta .js en src y rompe la compilación).
- Mesa: Gemini por API (clave solo en la variable de Windows), reglas por IA en `fabrica/encargos/reglas-*.md`,
  prevención de fallos y reparto en `fabrica/encargos/reparto.md`, tablero /ia con cerebro animado,
  Tailscale entra sin clave, acceso directo "Mesa de montaje" en el escritorio.
- Sigue: Fase 2, la pelota del niño (`docs/plan/hoja-de-ruta-ideas.md`), encargada a Antigravity; Claude verifica.
  Manuel prueba en su Android cuando termine lo de redacción; el documento del piloto queda para después.

## Actualización visual (5 dic; sesión cerrada a las 12:50)

- Regla de Manuel: antes de que se acabe el contexto, los créditos o la sesión, y al cerrar un hilo,
  dejar esta sección al día (qué se hizo, qué falta, dónde está) para no releer la conversación.
- Look aprobado (5 dic): personajes 3D "estilo película" de Antigravity como guía, construidos en
  Blender para que caminen. Referencias: `fabrica-videos/visuales-ia/personajes/propuesta-3d-*.png`.
- Caminado listo y aprobado por Manuel (Cuadrito con lentes, Goma con rosita roja y boca abierta, cejas en relieve, boca cálida, manos con dedos) para Cuadrito, Goma y Postal: `fabrica-videos/visuales-ia/caminar/`
  (`personaje_camina.py`, se usa con `bash armar.sh <cuadrito|goma|postal>`; sale `r-<n>/` sin
  sombra, `s-<n>/` con sombra, `<n>-camina.gif`, 8 cuadros, vistas `se` y `so`).
- Siguiente paso: Renglón (gusano, necesita otro esqueleto), vistas de espalda (`ne`, `no`) para los mapas,
  mapas y misiones con el look nuevo, paisajes río, bosque y páramo. Tablero de juegos de pensar:
  conceptos en `visuales-ia/juegos-de-pensar/` (Manuel prefiere los colores del A).
- Decisión de Manuel (5 dic, tarde): el niño mueve **una pelota que rebota** (cara y voz de niño, sin accesorios,
  estelas desbloqueables y "bum" al rebotar; versión 2 espera aprobación y permiso para la voz en
  ElevenLabs); los personajes quedan como guías. Ficha y muestra: `docs/fichas/pelota-del-nino.md` (esperan
  su aprobación). Render: `fabrica-videos/visuales-ia/pelota/` (`pelota.py`, luego `python sombra.py`).
- Al cerrar (5 dic, 2 p. m.) esperan respuesta de Manuel: nada de la pelota (voz elegida: Blackie,
  `iFhPOZcajR7W3sDL39qJ`); las 4 preguntas de `docs/fichas/juegos-de-pensar.md`.
- Hoja de ruta propuesta (5 dic noche; pelota v2 aprobada): lun 7 prueba Android y la pelota en la
  plataforma (dibujos, sombra, "bum", estelas, elección en el perfil); mar 8 y mié 9 mapa con el look
  nuevo, guías en 3D y Renglón; jue 10 y vie 11 plataformas de transición a 2.° con la pelota; 14 al 18
  juegos de pensar 3.° a 5.°; 21 al 30 juegos del periodo 1 por grado, con estelas de premio. Juegos de
  rebote: saltar a la respuesta, recta numérica, contar rebotes, sílabas. Manuel no ha confirmado la hoja. Juegos de pensar: complementan las plataformas (6 dic); faltan nombre y fecha.
- 6 dic: ideas del panel del profe y de familias (inspiración ClassDojo) y plan por fases en
  `docs/plan/hoja-de-ruta-ideas.md` (orden aprobado el 6 dic; una fase a la vez).
  Encabezados de seguridad agregados en `public/_headers`. Política de privacidad publicada en
  `/privacidad/` (página estática `public/privacidad/index.html`; el service worker la deja pasar a la red).
- Nada de esto está en la plataforma todavía: subirlo solo con permiso de Manuel.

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

Territorios 2 a 4 de cada cartilla; cinemática C del puente (`docs/cinematicas/guiones.md`); mapa
ronda 2 (`docs/diseno/ronda-2-mapa.md`); voces de vecinos y héroes; medición antes y después del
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
