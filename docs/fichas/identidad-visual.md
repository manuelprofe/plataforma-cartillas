# Ficha: Identidad visual nueva de toda la plataforma

**Qué hace:** Esta ficha define la identidad visual aprobada para toda la plataforma El Cuaderno de Goma bajo el sistema Cuaderno Vivo renovado, el cual toma la claridad de tarjetas y avatares de ClassDojo, el orden por color de zona de Seesaw y los globos amables de acompañamiento de Khanmigo, adaptados al aula pública colombiana, al celular del docente y al proyector (`docs/plan/hoja-de-ruta-ideas.md`, `fabrica-videos/ideas-profe/referencias.md`). Conserva los dos lenguajes visuales obligatorios del reglamento —serio y profesional para adultos y cómodo, alegre y comprensible sin saber leer para niños— sobre una base común de papel crema cálido (`#faf7f0`), tipografía propia (Outfit para adultos/títulos y Andika de letra escolar de un piso para niños) e íconos Phosphor en estilo dos tonos (`CLAUDE.md`, `docs/reglamento.md`).

**Para quién:** Docentes de aula, familias, estudiantes de transición a quinto de primaria, coordinadores o rectores y el dueño de la plataforma, priorizando el celular a `390 px` de ancho y la proyección en el salón, mientras el computador queda como vista secundaria donde la Brújula del profe aprovecha el espacio derecho (`docs/plan/hoja-de-ruta-ideas.md`).

**Cómo se usa:** Desde el primer toque en el celular, cualquier persona distingue su espacio gracias al color de su zona y a tres tarjetas grandes visibles en la portada ("Soy estudiante", "Soy profe" y "Soy familia"), cada una con su dibujo circular, su palabra clara y una línea corta de orientación (`fabrica-videos/ideas-profe/resumen.md`). Al tocar "Soy familia" desde la portada se conserva el reto sencillo para adultos antes de abrir los datos del niño. El estudiante entra a un papel crema cálido con renglones suaves y tipografía escolar Andika donde su pelota con cara rebota por mapas de Colombia con botones grandes y hablados; el docente llega al panel "Hoy" en azul tinta con cuatro botones fijos abajo que cambian de color según la subzona (Hoy, Grupo, Cartillas y Más) y puede pasar al proyector en un toque; la familia consulta "Mi día" y el buzón en un espacio morado sereno con botones de `56 px` y lectura en voz alta de Goma; y el directivo revisa el uso de su colegio sobre el mismo fondo crema cálido con verde institucional fijo, reservando el escudo y los colores propios del colegio únicamente para el encabezado y lo que se imprime (`src/adultos/Identidad.tsx`, `docs/fichas/panel-hoy.md`).

**Qué no hace:** No copia logotipos, ilustraciones, personajes ni nombres de ClassDojo, Seesaw ni Khanmigo, ni reutiliza nombres descartados por el reglamento del proyecto (`docs/reglamento.md`). No usa las fuentes Baloo 2, Atkinson Hyperlegible ni Lexend, porque se repiten en muchas páginas hechas con inteligencia artificial y porque su "a" minúscula es de dos pisos, distinta a la "a" escolar colombiana. Tampoco introduce modo oscuro como vista principal porque en salones iluminados el proyector lava los fondos oscuros (`src/proyectar/proyectar.css`), ni añade tablas de posiciones, puntos negativos, accesorios sobre la pelota (`docs/fichas/pelota-del-nino.md`), dibujos sueltos inconsistentes ni efectos pesados que ralenticen celulares de gama baja.

**Datos y base:** Esta ficha es únicamente de diseño visual y no requiere tablas ni migraciones nuevas en Supabase. En la plataforma trabajará con variables CSS locales, las tipografías alojadas dentro del sitio mediante `@fontsource` (`@fontsource-variable/outfit` o `@fontsource/outfit`, y `@fontsource/andika`, ambas con licencia OFL) para funcionar sin internet, los íconos de `@phosphor-icons/react` (licencia MIT, estilo dos tonos `duotone`, importando solo los íconos usados), las poses de personajes en `public/marca/` (`src/marca.ts`), los sprites WebP de las pelotas en `public/pelota/` (`src/pelotas.ts`) y la identidad institucional del colegio en `src/adultos/Identidad.tsx`. La muestra navegable que acompaña esta ficha vive en `docs/fichas/identidad-visual-boceto.html`, donde Outfit y Andika se cargan desde Google Fonts y los íconos Phosphor dos tonos van como SVG en línea.

---

## Decisiones aprobadas por Manuel (7 dic 2026)

1. **Tipografía sin "a" de dos pisos para niños:** Se descartan Baloo 2, Atkinson Hyperlegible y Lexend. Quedan **Outfit** (Google Fonts, licencia OFL) para títulos, cifras y todas las pantallas del profe, la familia y el colegio, y **Andika** (SIL, licencia OFL) para todo lo que leen los niños (textos de cartillas, juegos, mapa y lo que lee Goma), porque su "a" y su "g" son de un solo piso, como en el cuaderno colombiano. En la plataforma se empaquetan localmente con `@fontsource` para operar sin internet.
2. **Íconos unificados en dos tonos:** Se usa **Phosphor Icons** (licencia MIT) en estilo dos tonos (`duotone`) teñido con el color de cada zona, en lugar de dibujos sueltos o trazos de Lucide. En la plataforma se usará `@phosphor-icons/react` importando únicamente los íconos necesarios.
3. **Fondo crema cálido en toda la plataforma:** El papel crema cálido (`#faf7f0`) se aplica en todas las zonas, incluida la Zona Colegio.
4. **"Soy familia" visible en la portada con reto:** La tarjeta "Soy familia" aparece en la portada junto a "Soy estudiante" y "Soy profe", manteniendo el reto de acceso para adultos antes de abrir datos del niño.
5. **Zona Colegio con verde fijo e identidad limitada:** Toda la Zona Colegio conserva el verde institucional fijo (`#1b5e50`). El escudo y los dos colores propios de cada colegio aparecen únicamente en la franja del encabezado y en lo que se imprime.
6. **Botones de 56 px en todo, con una sola excepción:** Todos los botones y controles interactivos miden mínimo `56 px` de alto, salvo las filas de las tablas largas del coordinador y del dueño de la plataforma, que pueden medir `48 px`.

---

## 1. Paleta de color por zona y contraste WCAG AA

El sistema abandona los grises apagados y reemplaza el fondo frío anterior de adultos (`#eef1f5` en `src/adultos/base.css`) por un papel crema cálido (`#faf7f0`) con cuadrícula suave de cuaderno y tarjetas blanco puro (`#ffffff`) en **toda la plataforma, incluida la Zona Colegio**, porque así todas las pantallas se sienten vivas y legibles incluso en celulares económicos o con reflejo de luz natural (`fabrica-videos/ideas-profe/referencias.md`). Cada zona tiene un color rector propio que aparece en encabezados, botones principales, íconos Phosphor dos tonos y pestañas activas, mientras el rosa de Goma (`#b23c5e`, que reemplaza a `#d9547a` y `#d94f84` de `src/estilos.css` y `src/entrada/portada.css` por no cumplir contraste AA sobre papel crema) se reserva para el margen izquierdo del cuaderno, los avisos de Goma y los llamados importantes.

Todas las combinaciones de texto y fondo de la tabla siguiente cumplen como mínimo **WCAG 2.1 nivel AA (4,5:1 en texto normal y 3:1 en texto grande)** y en su mayoría alcanzan nivel AAA (7:1 o más):

| Zona o uso | Rol del color | Código HEX | Fondo de prueba | Contraste verificado | Dónde se aplica |
| --- | --- | --- | --- | --- | --- |
| Base común | Papel crema cálido | `#faf7f0` | Tinta `#1b2233` | 14,83:1 (AAA) | Fondo general de entrada, profe, familia y colegio |
| Base común | Papel de tarjeta (hoja limpia) | `#ffffff` | Tinta `#1b2233` | 15,87:1 (AAA) | Tarjetas, paneles, hojas modales y formularios |
| Base común | Tinta secundaria de lectura | `#424b5e` | `#ffffff` / `#faf7f0` | 8,75:1 / 8,18:1 (AAA) | Párrafos de apoyo, descripciones y respuestas |
| Base común | Metadatos y fechas | `#576075` | `#ffffff` / `#faf7f0` | 6,30:1 / 5,88:1 (AA) | Fechas, subtítulos cortos y etiquetas discretas |
| **Zona Profe** | Azul tinta principal (Hoy) | `#1f3866` | `#ffffff` / `#faf7f0` | 11,57:1 / 10,81:1 (AAA) | Barra, títulos de Hoy, botones primarios, íconos y pestaña Hoy |
| Zona Profe | Fondo suave de Hoy | `#e9f0fb` | Tinta `#1f3866` | 10,09:1 (AAA) | Círculos de íconos, tarjeta activa y buscador enfocado |
| Zona Profe (subzona) | Verde bosque (Grupo) | `#1f6b4a` | `#ffffff` / `#e7f5ee` | 6,44:1 / 5,73:1 (AA) | Pestaña Grupo, encabezado del salón y estados guardados |
| Zona Profe (subzona) | Ámbar miel (Cartillas) | `#8f5600` | `#ffffff` / `#fff5e0` | 6,00:1 / 5,54:1 (AA) | Pestaña Cartillas, planeaciones y biblioteca |
| Zona Profe (subzona) | Morado cuaderno (Más) | `#564196` | `#ffffff` | 8,10:1 (AAA) | Pestaña Más, informes y opciones secundarias |
| **Zona Familia** | Morado casa principal | `#5b3e96` | `#ffffff` / `#faf7f0` | 8,16:1 / 7,62:1 (AAA) | Encabezado de Mi día, botones primarios, íconos y pestaña activa |
| Zona Familia | Morado suave de apoyo | `#f2edfc` | `#5b3e96` | 7,11:1 (AAA) | Círculos de íconos, pestañas inactivas y selector de días |
| **Zona Niño** | Papel crema con renglones | `#fbf6ec` | Grafito `#1f2433` | 14,50:1 (AAA) | Fondo del inicio, selector de pelota y mapas (`src/estilos.css`) |
| Zona Niño | Dorado juego (acción principal) | `#ffcf3a` | Grafito `#1f2433` | 10,48:1 (AAA) | Botón jugar, nodo siguiente y sello de misión (nunca texto blanco encima) |
| Zona Niño | Menta vivo (acción táctil) | `#19c6b1` | Grafito `#1f2433` | 7,18:1 (AAA) | Botones positivos y acentos interactivos del niño |
| Zona Niño | Menta profundo (texto y foco) | `#0e7c6d` | `#ffffff` | 5,09:1 (AA) | Anillo de foco `:focus-visible` y etiquetas sobre blanco |
| Materias (Niño/Profe) | Cuadrito (Matemáticas) | `#1d64b8` | `#ffffff` | 5,89:1 (AA) | Tarjetas, insignias y filtros de Matemáticas |
| Materias (Niño/Profe) | Renglón (Español) | `#1e7544` | `#ffffff` | 5,70:1 (AA) | Tarjetas, insignias y filtros de Español |
| Materias (Niño/Profe) | Postal (Inglés) | `#945800` | `#ffffff` | 5,75:1 (AA) | Tarjetas, insignias y filtros de Inglés |
| **Zona Proyectar** | Crema telón antideslumbrante | `#fff8ec` | Tinta `#182236` | 15,06:1 (AAA) | Fondo completo del telón de aula (`src/proyectar/proyectar.css`) |
| Zona Proyectar | Marco de noche | `#182236` | `#ffffff` / `#ffcf3a` | 15,90:1 / 10,78:1 (AAA) | Cabecera superior del proyector y foco de línea cantada |
| **Zona Colegio** | Verde institucional fijo | `#1b5e50` | `#ffffff` / `#e6f4f0` | 7,60:1 / 6,72:1 (AAA/AA) | Panel de coordinación, uso y avance, tablas, botones e íconos |
| **Marca y estados** | Rosa de Goma | `#b23c5e` | `#ffffff` / `#fdebf0` | 5,67:1 / 4,95:1 (AA) | Raya de margen izquierdo, globos de Goma y botón de voz |
| Marca y estados | Cambio importante / alerta | `#b42318` | `#ffffff` | 6,57:1 (AA) | Etiqueta roja en novedades urgentes (`src/familia/miDia.css`) |
| Marca y estados | Texto sobre alerta suave | `#8a1c14` | `#fef3f2` | 8,56:1 (AAA) | Avisos críticos como cambios de hora de salida |
| Marca y estados | Aviso / estela dorada | `#573c00` | `#f4c443` | 6,25:1 (AA) | Contador de estelas sobre la tarjeta del niño y avisos pendientes |

En la **Zona Colegio**, toda la interfaz mantiene siempre el fondo crema cálido `#faf7f0` y el verde institucional fijo `#1b5e50`. Cuando un colegio cargue su escudo y sus dos colores propios en `src/adultos/Identidad.tsx`, esos dos colores y el escudo se mostrarán **únicamente en la franja del encabezado y en lo que se imprime** (informes, circulares y tarjetas), manteniendo el cálculo de contraste automático para elegir texto blanco o tinta `#182236` sin comprometer la legibilidad.

---

## 2. Tipografía, tamaños, pesos e interlineado

Se descartan **Baloo 2**, **Atkinson Hyperlegible** y **Lexend** por dos razones: aparecen repetidas en muchas páginas generadas con inteligencia artificial y dibujan la "a" minúscula de dos pisos, mientras que en Colombia los docentes enseñan a leer y escribir la "a" como un círculo con un palito a la derecha. En su lugar, la plataforma usa dos familias con licencia abierta **SIL OFL**, alojadas localmente dentro del sitio con **`@fontsource`** para que funcionen sin internet (en el boceto HTML se cargan desde Google Fonts):

- **Outfit (`--f-ui`, Google Fonts, licencia OFL, paquete `@fontsource-variable/outfit` o `@fontsource/outfit`, pesos `400`, `500`, `600`, `700` y `800`):** Se usa para la marca El Cuaderno de Goma, todos los títulos, todas las cifras y todas las pantallas del profe, la familia y el colegio (textos de lectura, formularios, alertas, botones, tablas, navegación, pestañas y controles del proyector). Es geométrica, clara, limpia y mantiene una "a" de un solo piso en sus títulos e interfaz.
- **Andika (`--f-nino`, SIL, licencia OFL, paquete `@fontsource/andika`, pesos `400` y `700`):** Se usa para **todo lo que leen los niños**: textos de las cartillas, juegos, nombres de materias y territorios en el mapa, etiquetas del selector de pelota, consignas proyectadas para el salón, apodos en el telón y todo lo que lee o dice Goma al niño. Fue diseñada específicamente para alfabetización inicial y tiene tanto la **"a"** como la **"g"** minúsculas de un solo piso, exactamente como en el cuaderno escolar colombiano.

| Uso o elemento | Familia | Peso | Tamaño en celular (390 px) | Tamaño en PC o proyector | Interlineado | Regla de aplicación |
| --- | --- | --- | --- | --- | --- | --- |
| Marca y título de portada (`h1`) | Outfit | `800` | `30 px` | `34 px` | `1,08` | Color rosa de Goma `#b23c5e` en portada |
| Título principal de pantalla (`h1`) | Outfit | `800` | `28 px` | `32 px` | `1,10` | Siempre acompañado del margen rosado de Goma en adultos |
| Título de panel o tarjeta (`h2`) | Outfit | `700` | `20 px` | `22 px` | `1,20` | Color de la zona activa |
| Subtítulo o nombre de clase (`h3`) | Outfit | `700` | `18 px` | `19 px` | `1,25` | Tinta principal `#1b2233` o color de zona |
| Cifras clave (KPI, reloj, código) | Outfit | `800` | `26 px` a `36 px` | `32 px` a `54 px` | `1,00` | Siempre con `font-variant-numeric: tabular-nums` |
| Texto de lectura (profe, familia y colegio) | Outfit | `400` / `500` (`600` énfasis) | **`17 px`** | `17 px` | `1,48` | Máximo 62 a 68 caracteres por línea en PC |
| Botones principales y secundarios (adultos) | Outfit | `600` / `700` | `16 px` | `16 px` | `1,15` | Alto mínimo `56 px`, nunca mayúsculas sostenidas |
| Filas de tablas largas (coordinador y dueño) | Outfit | `500` / `600` | `15 px` | `15 px` | `1,30` | Alto mínimo `48 px` (única excepción de altura) |
| Etiquetas, fechas, pestañas y metadatos | Outfit | `500` / `600` | **`14 px`** (`13 px` solo insignias o pie de pestaña) | `14 px` | `1,32` | Nunca bajar de `13 px` en ningún elemento legible |
| Textos de cartillas y juegos del niño | Andika | `400` (`700` palabra clave) | **`18 px`** a `20 px` | `20 px` a `22 px` | `1,50` | Palabras cortas, voz opcional y dibujos claros |
| Mapa del niño, materias y globo de Goma | Andika | `400` / `700` | **`16 px`** en globo y etiquetas; **`18 px`** en saludo | `18 px` a `20 px` | `1,38` | "a" y "g" de un piso; acompañado de audio |
| Botón principal del niño ("Jugar") | Andika | `700` | **`22 px`** | `24 px` | `1,15` | Alto `64 px` a `88 px`, grafito `#1f2433` sobre dorado `#ffcf3a` |
| Lámina y consigna del telón al proyectar | Andika | `700` (`400` apoyo) | `38 px` palabra / `20 px` apoyo | `clamp(24px, 3.8vh, 34px)` y hasta `19vh` en palabra clave | `1,15` a `1,30` | Lo que leen los niños a 6 metros; controles y reloj van en Outfit |

---

## 3. Tarjetas con dibujo, palabra y número

Inspiradas en la claridad inmediata de ClassDojo y en las tarjetas de un paso de Khanmigo (`fabrica-videos/ideas-profe/referencias.md`), todas las tarjetas comparten una estructura limpia: fondo blanco `#ffffff`, borde suave de `1,5 px`, radio de `16 px` a `20 px` y una sombra ligera teñida de tinta (`--capa-1` o `--capa-2`) para despegarlas del papel crema sin ruido visual. Según su función, se usan cinco formatos fijos:

1. **Tarjeta de entrada por rol (portada):** Las tres puertas principales van siempre visibles en la portada ("Soy estudiante", "Soy profe" y "Soy familia"), con alto generoso (`>= 88 px`), círculo ilustrado de `58 px` en el color suave de su zona (pelota para estudiante, ícono Phosphor dos tonos de tablero para profe y casa para familia), título claro y una línea de subtítulo concreto. Al tocar **"Soy familia"** se abre el reto sencillo de adultos antes de mostrar cualquier dato del niño.
2. **Tarjeta resumen con dibujo, palabra y número (alertas y colegio):** Rejilla de dos columnas en celular con un ícono Phosphor dos tonos dentro de una pastilla redondeada de `46 px` en el tono suave de la zona, un número grande tabular (`26 px` en Outfit `800`) y una o dos palabras claras debajo (por ejemplo: `3` Tareas pendientes, `2` Buzón familias, `9` Ánimo marcado, `15` Estelas de hoy). Al tocarla lleva directo a resolver esa alerta.
3. **Tarjeta de niño en cuadrícula (Grupo del profe):** Tarjeta vertical de mínimo `112 px` de alto con la pelota con cara del niño al centro (`54 px`), su apodo legible debajo, el conteo discreto de estelas del día en la esquina superior izquierda (pastilla dorada `#f4c443`) y la carita de ánimo en la esquina superior derecha (visible solo en el celular del profe, oculta al proyectar).
4. **Tarjeta de herramienta de aula o rutina ("Mi día"):** En el panel del profe, las herramientas sin internet (Reloj con Goma, Armar equipos y Medidor de ruido) se presentan como tarjetas de un toque con círculo suave e ícono Phosphor dos tonos en azul profe; en la vista de la familia, la rutina del día combina el dibujo SVG del uniforme (`src/UniformeSvg.tsx`) en un recuadro suave con el horario en pastilla resaltada y la lista de clases con el personaje de cada materia.
5. **Tarjeta de clase, novedad o resumen de colegio:** Lleva una franja superior o izquierda de `4 px` con el color de la zona (o rojo `#b42318` cuando es un cambio importante de horario o uniforme) y agrupa el texto breve con acciones directas de `56 px`.

---

## 4. Íconos (Phosphor Icons estilo dos tonos)

Para lograr un trazo cálido, consistente y reconocible en toda la plataforma —sin mezclar dibujos sueltos ni depender de trazos finos de Lucide—, se adopta **Phosphor Icons** (licencia MIT) en estilo **dos tonos (`duotone`)**, donde cada ícono combina el trazo limpio en el color principal de la zona con un relleno suave interno al `20 %` de opacidad del mismo color:

- **En la plataforma React:** Se instalará el paquete **`@phosphor-icons/react`** importando únicamente los íconos usados en cada pantalla (por ejemplo `Chalkboard`, `House`, `Buildings`, `ProjectorScreen`, `Users`, `BookOpen`, `DotsThreeCircle`, `MagnifyingGlass`, `FileText`, `EnvelopeSimple`, `Smiley`, `Star`, `Timer`, `Microphone`, `SpeakerHigh`, `Play`, `CheckCircle`, `EyeSlash`, `LockSimple`, `Printer`, `CaretRight`), siempre con la propiedad `weight="duotone"` para aprovechar tree-shaking y no engordar el paquete inicial.
- **En el boceto HTML:** Se incrustan como SVG en línea (`viewBox="0 0 256 256"`) copiando los trazos de Phosphor dos tonos (`opacity="0.2"` en la capa interior y trazo de `16` con remates redondeados en `currentColor`) para abrirse sin servidor ni pasos de compilación.
- **Tamaños y color por zona:** `22 px` en botones y filas, `24 px` en tarjetas KPI y pestañas inferiores del profe, `28 px` en portada y botones del niño, y `28 px` a `32 px` en el telón de proyectar. Cada ícono hereda el color de su zona (`#1f3866` Hoy, `#1f6b4a` Grupo, `#8f5600` Cartillas, `#564196` Más, `#5b3e96` Familia, `#1b5e50` Colegio, `#b23c5e` Goma).
- **Contenedor circular o redondeado:** Cuando un ícono encabeza una tarjeta de entrada, una alerta o una herramienta de aula, vive dentro de un círculo o cuadrado redondeado (`44 px` a `58 px`) relleno con el tono suave de su zona.
- **Dibujos específicos del contexto escolar:** Los tres uniformes escolares (diario, educación física y gala) siguen dibujándose con SVG propios livianos (`src/UniformeSvg.tsx`), y las caritas de ánimo (Contento, Tranquilo y Necesita apoyo) conservan tres formas faciales distintas además del color para no depender nunca del color como única señal (`src/adultos/base.css`).

---

## 5. Botones de 56 px (y excepción única de 48 px)

El estándar táctil aprobado en toda la plataforma es **`56 px` de alto mínimo** (`--toque: 56px`), porque facilita el uso con una sola mano en el aula en movimiento y da seguridad a familias con poca práctica digital (`src/adultos/miDia.css`, `src/familia/miDia.css`):

- **Botón principal de acción (`56 px`):** Relleno en el color de la zona activa (`#1f3866` en profe, `#1f6b4a` en grupo, `#5b3e96` en familia, `#1b5e50` en colegio), texto blanco en Outfit `700` (`16 px`), radio de `14 px` y ligera elevación inferior.
- **Botón secundario y de texto (`56 px`):** Fondo blanco `#ffffff` con borde de `1,5 px` en tinta suave (o sin fondo en acciones discretas de barra), texto `#1b2233` y área táctil completa de `56 px`.
- **Controles de filtro, pestañas, cierres de hoja y avisos (`56 px`):** Chips de filtro del grupo, pestañas de familia y proyector, botón de cerrar hoja (`56 × 56 px`), acción del globo de Goma y botón "Deshacer" del aviso flotante mantienen al menos `56 px` de alto.
- **Botón de Goma / voz (`56 px`):** Fondo rosa suave `#fdebf0` con borde de `2 px` en `#b23c5e` y texto `#8c2443` (pasa a fondo `#b23c5e` con texto blanco cuando está leyendo en voz alta).
- **Botón del niño (`64 px` a `88 px`):** Bordes muy redondeados (`24 px` o círculo completo), dorado `#ffcf3a` o menta `#19c6b1` con texto grafito `#1f2433` en Andika `700` y base táctil en relieve (`box-shadow` sólido de `5 px` o `6 px` que se hunde al tocar).
- **Botón del proyector (`64 px` a `72 px` en pantalla grande, `56 px` mínimo en barra y celular vertical):** Alto contraste, ícono Phosphor grande y separación mínima de `12 px` entre controles (`src/proyectar/proyectar.css`).
- **Única excepción controlada (`48 px`):** Solo las **filas de las tablas largas del coordinador (Zona Colegio) y del dueño de la plataforma** pueden bajar a **`48 px`** de alto mínimo (`--fila-tabla: 48px`) para mostrar varios grados o colegios sin perder comodidad táctil. Ningún otro botón baja de `56 px`.

---

## 6. Ilustraciones, las pelotas y Goma

La identidad visual descansa en el elenco oficial de El Cuaderno de Goma (`docs/reglamento.md`, `src/marca.ts`, `docs/fichas/pelota-del-nino.md`), con un papel claro para cada personaje para no saturar las pantallas:

- **Goma (`public/marca/goma-saludar.webp`, `goma-senalar.webp`, `goma-celebrar.webp`):** Es la anfitriona transversal de toda la plataforma. Aparece saludando en la entrada y en la marca de la barra superior (`28 px`), señalando en los estados vacíos y en un **único globo diario por pantalla** en el panel del profe y en el buzón de familias (con botón de `56 px` para cerrar o escuchar), y celebrando en el temporizador de aula o al terminar una misión. Su color rosa marca siempre la raya vertical izquierda de los títulos de página. Todo lo que Goma le dice o lee al niño se muestra en **Andika**.
- **La pelota del niño (`public/pelota/` y `src/pelotas.ts`):** Representa al estudiante en toda la plataforma mediante sus 6 diseños con cara amable y sombra en el piso (`futbol`, `basquet`, `voleibol`, `tenis`, `beisbol` y `colores`), sin accesorios (`docs/fichas/pelota-del-nino.md`) y acompañada de estelas desbloqueables (`numeros`, `signos`, `utiles` y `colores`), sonido "bum" y voz infantil Blackie en las pantallas del niño. Aparece en cuatro lugares:
  1. **Inicio y mapa del niño:** Rebotando sobre el camino ilustrado con paisajes de Colombia (Norte de Santander: montañas, páramo de Santurbán, río Pamplonita y cafetales) y en su selector visual sin lectura.
  2. **Cuadrícula del grupo del profe:** En versión compacta de `54 px` con sombra sutil, permitiendo identificar al niño de un vistazo y premiarlo en un toque.
  3. **Hoja rápida del estudiante y equipos:** Como retrato alegre junto al apodo del niño.
  4. **Vista al proyectar:** En formato grande dentro de la vista "Pelotas del salón", mostrando únicamente la pelota, el apodo en Andika y las estelas positivas del día, jamás caritas de ánimo ni pendientes.
- **Cuadrito, Renglón y Postal (`src/marca.ts`):** Funcionan como distintivo ilustrado de cada materia —Cuadrito en matemáticas, Renglón en español y Postal en inglés— dentro de las tarjetas de cartillas, el selector de materias del niño, las clases del día en "Mi día" y la cabecera del planeador.
- **Héroes Garabato (`docs/reglamento.md`: Coco, Nube y Rulo):** Se reservan como vecinos y acompañantes de cuentos, láminas y cápsulas de emociones, sin reemplazar nunca a la pelota como avatar del niño ni a Goma como guía principal.

---

## 7. Movimiento suave y respeto a "reducir movimiento"

El movimiento aporta calidez y confirmación táctil, pero debe mantenerse liviano para celulares Android de gama baja y respetar siempre la preferencia del sistema (`prefers-reduced-motion: reduce`), continuando las buenas prácticas ya presentes en `src/adultos/base.css`, `src/adultos/docente.css`, `src/pelota.css` y `src/estilos.css`:

- **Propiedades permitidas:** Únicamente `transform` y `opacity` (y `background-color` o `border-color` en estados de toque), evitando animar anchos, altos o sombras pesadas que obliguen a repintar la pantalla.
- **Ritmos definidos:** Respuesta táctil al pulsar (`120 ms`, `scale(0.97)`), cambio de pestaña o borde activo (`180 ms`, curva `cubic-bezier(0.2, 0.7, 0.2, 1)`), entrada suave de hojas inferiores y vistas (`240 ms`, desplazamiento de `10 px` a `16 px`), rebote breve al entregar una estela (`420 ms`) y respiración quieta de la pelota en reposo (`2,4 s` con la sombra fija en el piso, según `src/pelota.css`).
- **Comportamiento con "reducir movimiento":** Dentro de `@media (prefers-reduced-motion: reduce)` se apagan todas las animaciones continuas (flotación de Goma, cinta de mapas de portada, respiración y rebote continuo de la pelota, pulsos de nodo siguiente y entradas con desplazamiento) y las transiciones bajan a `0 ms`. Las únicas señales visuales que se conservan activas por accesibilidad son el llenado progresivo del botón sostenido (porque es la única pista de que se está manteniendo presionado, como advierte `src/estilos.css`) y el anillo quieto visible cuando el micrófono está escuchando.

---

## 8. Qué archivos habría que cambiar después pantalla por pantalla

Cuando termine el encargo paralelo sobre el panel "Hoy", la aplicación de esta identidad aprobada se ejecutará por fases sin mezclar el paquete del niño con el de adultos ni superar el tope de 2 MB en la primera carga (`src/main.tsx`, `docs/reglamento.md`). El mapa de archivos reales del repositorio queda así:

| Pantalla o zona | Archivos a actualizar después | Cambios principales previstos |
| --- | --- | --- |
| **Dependencias de fuentes e íconos** | `package.json`, `src/main.tsx` | Retirar `@fontsource-variable/baloo-2` y `@fontsource-variable/atkinson-hyperlegible-next`; instalar `@fontsource-variable/outfit` (o `@fontsource/outfit`), `@fontsource/andika` y `@phosphor-icons/react` (importación selectiva). |
| **Tokens base y cascarón de adultos** | `src/adultos/base.css`, `src/adultos/base.tsx`, `src/adultos/Icono.tsx` | Fijar `--a-fondo: #faf7f0` en toda la plataforma (incluido colegio), usar **Outfit** con texto base de `17 px`, establecer `--toque: 56px` en todos los botones y `--fila-tabla: 48px` solo para tablas largas de coordinador y dueño, añadir tokens `data-zona` y migrar `Icono.tsx` a `@phosphor-icons/react` con `weight="duotone"`. |
| **Portada y entrada unificada** | `src/entrada/Portada.tsx`, `src/entrada/portada.css`, `src/entrada/Quien.tsx`, `src/entrada/entrada.css`, `src/adultos/Adultos.tsx` | Dejar visibles en la portada las tres tarjetas ("Soy estudiante", "Soy profe", "Soy familia") con íconos Phosphor dos tonos, conservar el reto de adultos al pulsar "Soy familia" antes de abrir datos, usar Outfit en portada y Andika en textos del niño, reemplazar `#d94f84` por `#b23c5e` AA y añadir la columna de ayuda con Goma en PC (`fabrica-videos/ideas-profe/resumen.md`). |
| **Inicio del niño, mapa y pelota** | `src/estilos.css`, `src/pelota.css`, `src/Pelota.tsx`, `src/ElegirHeroe.tsx` [POR CONFIRMAR si los estilos del mapa y selector viven todos en `src/estilos.css` y `src/pelota.css`] | Aplicar **Andika** en todo lo que lee el niño (cartillas, juegos, mapa y globos de Goma), alinear colores de materias (Cuadrito, Renglón, Postal), asegurar contraste AA con `#b23c5e`, mantener botones táctiles de `64 px` a `88 px` e íconos Phosphor dos tonos, y verificar la pausa limpia en `prefers-reduced-motion`. |
| **Hoy y Grupo del profe** | `src/adultos/PanelDocente.tsx`, `src/adultos/docente.css`, `src/adultos/goma/Goma.tsx`, `src/adultos/goma/goma.css` | Aplicar Outfit y la paleta de subzonas (Hoy azul, Grupo verde, Cartillas ámbar, Más morado), unificar las tarjetas KPI con íconos Phosphor dos tonos + palabra + número, redondear el globo único de Goma y asegurar `56 px` en todos los botones, chips de filtro y controles de la hoja rápida. |
| **Mi día y buzón (Profe y Familia)** | `src/adultos/PanelMiDia.tsx`, `src/adultos/miDia.css`, `src/Familia.tsx`, `src/familia/pestanas.css`, `src/familia/VistaMiDiaBuzon.tsx`, `src/familia/miDia.css` | Aplicar Outfit, la zona morada `#5b3e96` y el papel crema `#faf7f0` en la vista de familias, mantener el reto de adultos antes de abrir datos (con botón de voz de Goma), asegurar `56 px` en todos los botones y usar Phosphor dos tonos en tarjetas de avance y buzón. |
| **Vista al proyectar (Telón)** | `src/proyectar/Proyectar.tsx`, `src/proyectar/proyectar.css` | Usar Outfit en controles y reloj y **Andika** en palabras de láminas, consignas y apodos proyectados; afinar el marco `#182236` sobre telón `#fff8ec`, incorporar la vista proyectable segura de pelotas del salón sin caritas de ánimo y mantener botones de `56 px` a `72 px`. |
| **Zona Colegio y Dueño** | `src/adultos/Colegio.tsx`, `src/adultos/Identidad.tsx`, `src/adultos/base.css` [POR CONFIRMAR ruta exacta de pantallas del dueño] | Mantener fondo crema `#faf7f0` y verde institucional fijo `#1b5e50` en toda la Zona Colegio, restringir el escudo y colores propios de cada colegio únicamente al encabezado y a las hojas imprimibles, usar filas de `48 px` solo en tablas largas de coordinador y dueño, y ajustar `tintaSobre()` en `Identidad.tsx` a luminancia WCAG AA. |

---

## Cómo sabemos que quedó bien

Se comprueba abriendo `docs/fichas/identidad-visual-boceto.html` en un computador y a `390 px` de ancho, verificando que las siete pestañas (**Entrada**, **Niño y mapa**, **Hoy del profe**, **Grupo del profe**, **Mi día de la familia**, **Proyectar** y **Colegio**) se ven completas sin desplazamiento horizontal. Además se confirma que **Outfit** rige títulos, cifras y pantallas de adultos mientras **Andika** (con "a" y "g" de un solo piso) rige todo lo que leen los niños y lo que lee Goma; que todos los íconos de interfaz siguen **Phosphor Icons** en estilo dos tonos con el color de cada zona; que el fondo crema cálido `#faf7f0` cubre toda la plataforma incluida la Zona Colegio; que "Soy familia" aparece en la portada junto a estudiante y profe y pide el reto antes de abrir datos; que la Zona Colegio mantiene su verde fijo dejando el escudo y colores propios del colegio solo en el encabezado y en la vista imprimible; que todos los botones miden al menos `56 px` salvo las filas de `48 px` en la tabla larga del coordinador; que "Reducir movimiento" detiene rebotes y flotaciones; y que la vista al proyectar oculta por completo las caritas de ánimo y el buzón.

**Estado:** Aprobada por Manuel (7 dic 2026).
