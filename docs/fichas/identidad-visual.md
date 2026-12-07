# Ficha: Identidad visual nueva de toda la plataforma

**Qué hace:** Esta propuesta unifica la identidad visual de toda la plataforma El Cuaderno de Goma bajo un sistema propio llamado Cuaderno Vivo renovado, el cual toma la claridad de tarjetas y avatares de ClassDojo, el orden por color de zona de Seesaw y los globos amables de acompañamiento de Khanmigo, aunque adaptados por completo al aula pública colombiana, al celular del docente y al proyector (`docs/plan/hoja-de-ruta-ideas.md`, `fabrica-videos/ideas-profe/referencias.md`). De esta manera se conservan los dos lenguajes visuales obligatorios del reglamento —serio y profesional para adultos y cómodo, alegre y comprensible sin saber leer para niños—, pero sobre una base compartida más cálida, luminosa y coherente entre todas las pantallas (`CLAUDE.md`, `docs/reglamento.md`).

**Para quién:** Docentes de aula, familias, estudiantes de transición a quinto de primaria, coordinadores o rectores y el dueño de la plataforma, priorizando siempre el celular del docente a 390 px de ancho y la proyección en el salón, mientras el computador queda como vista secundaria donde la Brújula del profe aprovecha el espacio derecho (`docs/plan/hoja-de-ruta-ideas.md`).

**Cómo se usa:** Desde el primer toque en el celular, cualquier persona distingue al instante su espacio gracias al color de su zona y a tres tarjetas grandes en la entrada ("Soy estudiante", "Soy profe" y "Soy familia"), cada una con su dibujo circular, su palabra clara y una línea corta de orientación (`fabrica-videos/ideas-profe/resumen.md`). El niño entra a un papel crema cálido con renglones suaves donde su pelota con cara rebota por mapas de Colombia y sus botones son grandes y hablados para que no necesite saber leer; el docente llega al panel "Hoy" en azul tinta con cuatro botones fijos abajo que cambian de color según la subzona (Hoy, Grupo, Cartillas y Más) y puede pasar al proyector con un solo toque; la familia consulta "Mi día" y el buzón en un espacio morado sereno con botones grandes y lectura en voz alta de Goma; y el directivo revisa el uso de su colegio en una zona verde institucional que respeta el escudo y los colores propios de la institución (`src/adultos/Identidad.tsx`, `docs/fichas/panel-hoy.md`).

**Qué no hace:** No copia logotipos, ilustraciones, personajes ni nombres de ClassDojo, Seesaw ni Khanmigo, ni tampoco reutiliza nombres descartados por el reglamento del proyecto (`docs/reglamento.md`). Tampoco introduce modo oscuro como vista principal porque en salones iluminados el proyector lava los fondos oscuros (`src/proyectar/proyectar.css`), ni añade tablas de posiciones, puntos negativos, accesorios sobre la pelota (`docs/fichas/pelota-del-nino.md`), librerías externas de íconos ni efectos pesados que ralenticen celulares de gama baja.

**Datos y base:** Esta ficha es únicamente de diseño visual y no requiere tablas ni migraciones nuevas en Supabase, ya que trabaja con variables CSS locales, las tipografías ya instaladas en `package.json` (`@fontsource-variable/baloo-2` y `@fontsource-variable/atkinson-hyperlegible-next`), las poses pequeñas de personajes en `public/marca/` (`src/marca.ts`), los sprites WebP de las pelotas en `public/pelota/` (`src/pelotas.ts`) y la identidad institucional del colegio ya existente en `src/adultos/Identidad.tsx`. La muestra navegable que acompaña esta ficha vive en `docs/fichas/identidad-visual-boceto.html`.

---

## 1. Paleta de color por zona y contraste WCAG AA

El sistema abandona los grises apagados y reemplaza el fondo frío actual de adultos (`#eef1f5` en `src/adultos/base.css`) por un papel crema claro (`#faf7f0`) con cuadrícula suave de cuaderno y tarjetas blanco puro (`#ffffff`), porque así todas las zonas se sienten vivas y legibles incluso en pantallas económicas o con reflejo de luz natural (`fabrica-videos/ideas-profe/referencias.md`). Cada zona tiene un color rector propio que aparece en encabezados, botones principales y pestañas activas, mientras el rosa de Goma (`#b23c5e`, que reemplaza a los tonos `#d9547a` y `#d94f84` de `src/estilos.css` y `src/entrada/portada.css` por no cumplir contraste AA sobre papel crema) se reserva para el margen izquierdo del cuaderno, los avisos de Goma y los llamados importantes.

Todas las combinaciones de texto y fondo de la tabla siguiente cumplen como mínimo **WCAG 2.1 nivel AA (4,5:1 en texto normal y 3:1 en texto grande)** y en su mayoría alcanzan nivel AAA (7:1 o más):

| Zona o uso | Rol del color | Código HEX | Fondo de prueba | Contraste verificado | Dónde se aplica |
| --- | --- | --- | --- | --- | --- |
| Base común | Papel crema de cuaderno | `#faf7f0` | Tinta `#1b2233` | 14,83:1 (AAA) | Fondo general de entrada, profe, familia y colegio |
| Base común | Papel de tarjeta (hoja limpia) | `#ffffff` | Tinta `#1b2233` | 15,87:1 (AAA) | Tarjetas, paneles, hojas modales y formularios |
| Base común | Tinta secundaria de lectura | `#424b5e` | `#ffffff` / `#faf7f0` | 8,75:1 / 8,18:1 (AAA) | Párrafos de apoyo, descripciones y respuestas |
| Base común | Metadatos y fechas | `#576075` | `#ffffff` / `#faf7f0` | 6,30:1 / 5,88:1 (AA) | Fechas, subtítulos cortos y etiquetas discretas |
| **Zona Profe** | Azul tinta principal (Hoy) | `#1f3866` | `#ffffff` / `#faf7f0` | 11,57:1 / 10,81:1 (AAA) | Barra, títulos de Hoy, botones primarios y pestaña Hoy |
| Zona Profe | Fondo suave de Hoy | `#e9f0fb` | Tinta `#1f3866` | 10,09:1 (AAA) | Círculos de íconos, tarjeta activa y buscador enfocado |
| Zona Profe (subzona) | Verde bosque (Grupo) | `#1f6b4a` | `#ffffff` / `#e7f5ee` | 6,44:1 / 5,73:1 (AA) | Pestaña Grupo, encabezado del salón y estados guardados |
| Zona Profe (subzona) | Ámbar miel (Cartillas) | `#8f5600` | `#ffffff` / `#fff5e0` | 6,00:1 / 5,54:1 (AA) | Pestaña Cartillas, planeaciones y biblioteca |
| Zona Profe (subzona) | Morado cuaderno (Más) | `#564196` | `#ffffff` | 8,10:1 (AAA) | Pestaña Más, informes y opciones secundarias |
| **Zona Familia** | Morado casa principal | `#5b3e96` | `#ffffff` / `#faf7f0` | 8,16:1 / 7,62:1 (AAA) | Encabezado de Mi día, botones primarios y pestaña activa |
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
| **Zona Colegio** | Verde institucional directivo | `#1b5e50` | `#ffffff` / `#e6f4f0` | 7,60:1 / 6,72:1 (AAA/AA) | Panel de coordinación, uso y avance, docentes y cierre |
| **Marca y estados** | Rosa de Goma | `#b23c5e` | `#ffffff` / `#fdebf0` | 5,67:1 / 4,95:1 (AA) | Raya de margen izquierdo, globos de Goma y botón de voz |
| Marca y estados | Cambio importante / alerta | `#b42318` | `#ffffff` | 6,57:1 (AA) | Etiqueta roja en novedades urgentes (`src/familia/miDia.css`) |
| Marca y estados | Texto sobre alerta suave | `#8a1c14` | `#fef3f2` | 8,56:1 (AAA) | Avisos críticos como cambios de hora de salida |
| Marca y estados | Aviso / estela dorada | `#573c00` | `#f4c443` | 6,25:1 (AA) | Contador de estelas sobre la tarjeta del niño y avisos pendientes |

Cuando un colegio cargue su escudo y sus dos colores propios en `src/adultos/Identidad.tsx`, esos dos colores se mostrarán únicamente en la franja institucional de su encabezado y en las hojas imprimibles, manteniendo el cálculo de contraste automático para elegir texto blanco o tinta `#182236` sin comprometer la legibilidad.

---

## 2. Tipografía y tamaños mínimos

La plataforma ya incluye localmente ambas familias tipográficas sin depender de internet en `package.json`, así que la nueva identidad consolida su reparto en todas las zonas para evitar mezclas incoherentes entre el modo del niño (`src/estilos.css`) y los modos de adultos (`src/adultos/base.css` y `docs/fichas/panel-hoy-boceto.html`):

- **Baloo 2 (`--f-marca`, pesos 600, 700 y 800):** Se usa para la marca El Cuaderno de Goma, todos los títulos de pantalla y tarjeta (`h1`, `h2`, `h3`), las cifras grandes de resumen, los botones de navegación, el código del grupo, toda la interfaz del niño y todo el telón de proyectar, porque su trazo redondeado y firme recuerda el estilo cercano de ClassDojo y se lee bien desde los puestos traseros del salón.
- **Atkinson Hyperlegible Next (`--f-texto`, pesos 400, 600 y 700):** Se usa para toda la lectura de adultos y familias —párrafos, instrucciones, mensajes del buzón, formularios, alertas, planeaciones y etiquetas de campo—, ya que está diseñada para distinguir sin confusión letras parecidas (`I`, `l`, `1`, `O`, `0`) incluso con baja visión o pantallas pequeñas (`src/adultos/base.css`).

| Elemento | Familia | Peso | Tamaño mínimo en celular (390 px) | Interlineado | Regla de uso |
| --- | --- | --- | --- | --- | --- |
| Título principal (`h1`) | Baloo 2 | 800 | 28 px (32 px en portada y PC) | 1,10 | Siempre acompañado del margen rosado de Goma en adultos |
| Título de panel o tarjeta (`h2`) | Baloo 2 | 700 | 20 px | 1,20 | Color de la zona activa |
| Cifras clave (KPI, reloj, código) | Baloo 2 | 800 | 26 px a 36 px | 1,00 | Siempre con `font-variant-numeric: tabular-nums` |
| Texto de lectura (adultos y familias) | Atkinson Hyperlegible Next | 400 / 600 | **17 px** (antes 16 px en `base.css`) | 1,45 | Máximo 62 a 68 caracteres por línea en PC |
| Botones principales | Baloo 2 o Atkinson | 700 | 16 px (18 px en niños) | 1,15 | Nunca en mayúsculas sostenidas ni texto cortado |
| Etiquetas, fechas y metadatos | Atkinson Hyperlegible Next | 600 | **14 px** (mínimo absoluto; 13 px solo en insignias numéricas o pie de pestaña) | 1,30 | Nunca bajar de 13 px en ningún elemento legible |
| Interfaz del niño | Baloo 2 | 700 / 800 | **18 px** en palabras de apoyo | 1,15 | Siempre acompañada de dibujo y audio opcional |
| Telón al proyectar | Baloo 2 | 700 / 800 | `clamp(22px, 3.6vh, 32px)` base y hasta `19vh` en palabra clave | 1,10 a 1,25 | Legible a 6 metros en salón iluminado (`src/proyectar/proyectar.css`) |

---

## 3. Tarjetas con dibujo, palabra y número

Inspiradas en la claridad inmediata de ClassDojo y en las tarjetas de un paso de Khanmigo (`fabrica-videos/ideas-profe/referencias.md`), todas las tarjetas comparten una estructura limpia: fondo blanco `#ffffff`, borde suave de `1,5 px`, radio de `16 px` a `20 px` y una sombra ligera teñida de tinta (`--capa-1` o `--capa-2`) para despegarlas del papel crema sin ruido visual. Según su función, se usan cinco formatos fijos:

1. **Tarjeta de entrada por rol (portada):** Diseño horizontal de alto generoso (`>= 84 px`) con un círculo ilustrado de `56 px` en el color suave de la zona (pelota para estudiante, cuaderno/tablero para profe, casa con corazón para familia), el título grande en Baloo 2 ("Soy estudiante", "Soy profe", "Soy familia"), una línea de subtítulo concreto y una flecha discreta a la derecha.
2. **Tarjeta resumen con dibujo, palabra y número (alertas y colegio):** Rejilla de dos columnas en celular con un ícono dentro de una pastilla circular o redondeada de `46 px` en color suave, un número grande tabular (`26 px` en Baloo 2) y una o dos palabras claras debajo (por ejemplo: `3` Tareas por revisar, `2` Mensajes nuevos, `18` Ánimo marcado, `9` Estelas hoy). Al tocarla lleva directo a resolver esa alerta.
3. **Tarjeta de niño en cuadrícula (Grupo del profe):** Tarjeta vertical de mínimo `106 px` de alto con la pelota con cara del niño al centro (`54 px`), su apodo legible en una línea debajo, el conteo discreto de estelas del día en la esquina superior izquierda (pastilla dorada `#f4c443`) y la carita de ánimo en la esquina superior derecha (visible solo en el celular del profe, oculta al proyectar).
4. **Tarjeta de herramienta de aula o rutina ("Mi día"):** En el panel del profe, las herramientas sin internet (Temporizador con Goma, Armar equipos y Medidor de ruido) se presentan como tarjetas cuadradas de un solo toque con círculo de color e ícono claro; en la vista de la familia, la rutina del día combina el dibujo SVG del uniforme (`src/UniformeSvg.tsx`) en un recuadro suave con el horario en pastilla resaltada y la lista de clases con el personaje de cada materia.
5. **Tarjeta de clase o novedad:** Lleva una franja superior o izquierda de `4 px` con el color de la zona (o rojo `#b42318` cuando es un cambio importante de horario o uniforme) y agrupa el texto breve con una acción directa de `56 px`.

---

## 4. Iconos

Se mantiene la arquitectura liviana actual de `src/adultos/Icono.tsx` —trazos SVG en línea tomados de Lucide bajo licencia ISC, incluidos solo los necesarios sin instalar la librería entera—, pero se unifican sus reglas visuales para darles la presencia amable y reconocible de Seesaw y ClassDojo:

- **Tamaño y trazo:** En botones y filas de adultos pasan de `20 px` y trazo `1,75` a **`22 px` y trazo `2`** con remates y uniones redondeadas (`stroke-linecap="round"`, `stroke-linejoin="round"`), porque así no se desdibujan en celulares de baja resolución. En pestañas inferiores miden `24 px` y en el telón de proyectar entre `28 px` y `32 px`.
- **Contenedor circular o redondeado:** Cuando un ícono encabeza una tarjeta de entrada, una alerta o una herramienta de aula, nunca va suelto; vive dentro de un círculo o cuadrado redondeado (`44 px` a `56 px`) relleno con el tono suave de su zona y el trazo en el tono principal de esa misma zona.
- **Dibujos específicos del contexto escolar:** Los tres uniformes escolares (diario, educación física y gala) siguen dibujándose con SVG propios livianos (`src/UniformeSvg.tsx`), y las caritas de ánimo (Contento, Tranquilo y Necesita apoyo) usan tres formas distintas además del color (sonrisa verde, expresión serena ámbar y gesto acompañado rosa de Goma) para no depender nunca del color como única señal (`src/adultos/base.css`).

---

## 5. Botones de 56 px

El reglamento pide un mínimo táctil de `48 px` (`docs/reglamento.md`), pero la experiencia real de las vistas recientes (`src/adultos/miDia.css` y `src/familia/miDia.css`) demostró que en el aula en movimiento y en celulares de familias con poca práctica digital conviene subir el estándar principal a **`56 px` de alto mínimo** (`--toque-primario: 56px`).

- **Botón principal de acción (`56 px`):** Relleno en el color de la zona activa (`#1f3866` en profe, `#5b3e96` en familia, `#1b5e50` en colegio), texto blanco en negrita (`16 px`), radio de `14 px` y ligera elevación inferior.
- **Botón secundario (`56 px`):** Fondo blanco `#ffffff`, borde de `1,5 px` en tinta suave y texto principal `#1b2233`, ideal para acciones paralelas como "Ver planeador" o "Armar otra vez".
- **Botón de Goma / voz (`56 px`):** Fondo rosa suave `#fdebf0` con borde de `2 px` en `#b23c5e` y texto `#8c2443` (pasa a fondo `#b23c5e` con texto blanco cuando está reproduciendo audio), reservado para "Escuchar Mi día en voz alta" y ayudas directas de Goma.
- **Botón del niño (`64 px` a `88 px`):** Bordes muy redondeados (`24 px` o círculo completo), dorado `#ffcf3a` o menta `#19c6b1` con texto grafito `#1f2433` y base táctil en relieve (`box-shadow` sólido de `5 px` o `6 px` que se hunde al tocar).
- **Botón del proyector (`64 px` a `72 px` en pantalla grande, `56 px` en celular vertical):** Alto contraste, ícono grande y separación mínima de `12 px` entre controles (`src/proyectar/proyectar.css`).
- **Excepción controlada:** Solo los chips de filtro secundarios y enlaces discretos de pie de página pueden bajar hasta `48 px` de área táctil, nunca menos.

---

## 6. Ilustraciones, las pelotas y Goma

La identidad visual descansa en el elenco oficial de El Cuaderno de Goma (`docs/reglamento.md`, `src/marca.ts`, `docs/fichas/pelota-del-nino.md`), con un papel claro para cada personaje para no saturar las pantallas:

- **Goma (`public/marca/goma-saludar.webp`, `goma-senalar.webp`, `goma-celebrar.webp`):** Es la anfitriona transversal de toda la plataforma. Aparece saludando en la entrada y en la marca de la barra superior (`28 px`), señalando en los estados vacíos y en un **único globo diario por pantalla** en el panel del profe y en el buzón de familias (estilo Khanmigo, con botón para cerrar o escuchar), y celebrando en el temporizador de aula o al terminar una misión. Su color rosa marca siempre la raya vertical izquierda de los títulos de página.
- **La pelota del niño (`public/pelota/` y `src/pelotas.ts`):** Representa al estudiante en toda la plataforma mediante sus 6 diseños con cara amable y sombra en el piso (`futbol`, `basquet`, `voleibol`, `tenis`, `beisbol` y `colores`), sin accesorios (`docs/fichas/pelota-del-nino.md`) y acompañada de estelas desbloqueables (`numeros`, `signos`, `utiles` y `colores`), sonido "bum" y voz infantil Blackie en las pantallas del niño. Aparece en cuatro lugares:
  1. **Inicio y mapa del niño:** Rebotando sobre el camino ilustrado con paisajes de Colombia (Norte de Santander: montañas, páramo de Santurbán, río Pamplonita y cafetales) y en su selector visual sin lectura.
  2. **Cuadrícula del grupo del profe:** En versión compacta de `54 px` con sombra sutil, permitiendo identificar al niño de un vistazo y premiarlo en un toque.
  3. **Hoja rápida del estudiante y equipos:** Como retrato alegre junto al apodo del niño.
  4. **Vista al proyectar:** En formato grande dentro de la vista "Pelotas del salón", mostrando únicamente la pelota, el apodo y las estelas positivas del día, jamás caritas de ánimo ni pendientes.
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

Cuando Manuel apruebe esta ficha y termine el encargo actual sobre el panel "Hoy", la aplicación de la identidad nueva se puede hacer por fases sin mezclar el paquete del niño con el de adultos ni superar el tope de 2 MB en la primera carga (`src/main.tsx`, `docs/reglamento.md`). El mapa de archivos reales del repositorio queda así:

| Pantalla o zona | Archivos a actualizar después | Cambios principales previstos |
| --- | --- | --- |
| **Tokens base y cascarón de adultos** | `src/adultos/base.css`, `src/adultos/base.tsx`, `src/adultos/Icono.tsx` | Cambiar `--a-fondo` a `#faf7f0`, subir `--t-texto` a `17 px`, usar Baloo 2 en `h1/h2/h3`, llevar `--toque` principal a `56 px`, añadir tokens de color por zona (`data-zona`) y ajustar íconos a `22 px` con trazo `2`. |
| **Portada y entrada unificada** | `src/entrada/Portada.tsx`, `src/entrada/portada.css`, `src/entrada/Quien.tsx`, `src/entrada/entrada.css`, `src/adultos/Adultos.tsx` | Mostrar las tres puertas con tarjetas ilustradas ("Soy estudiante", "Soy profe", "Soy familia") con subtítulo claro, reemplazar `#d94f84` por `#b23c5e` AA y añadir la columna de ayuda con Goma en PC en la entrada de adultos (`fabrica-videos/ideas-profe/resumen.md`). |
| **Inicio del niño, mapa y pelota** | `src/estilos.css`, `src/pelota.css`, `src/Pelota.tsx`, `src/ElegirHeroe.tsx` [POR CONFIRMAR si los estilos del mapa y selector viven todos en `src/estilos.css` y `src/pelota.css`] | Alinear colores de materias (Cuadrito, Renglón, Postal), asegurar contraste AA en títulos con `#b23c5e`, mantener botones táctiles de `64 px` a `88 px` y verificar la pausa limpia en `prefers-reduced-motion`. |
| **Hoy y Grupo del profe** | `src/adultos/PanelDocente.tsx`, `src/adultos/docente.css`, `src/adultos/goma/Goma.tsx`, `src/adultos/goma/goma.css` | Aplicar la paleta de subzonas (Hoy azul, Grupo verde, Cartillas ámbar, Más morado), unificar las tarjetas KPI con dibujo + palabra + número, redondear el globo único de Goma y asegurar botones de `56 px` en la hoja rápida de ánimo y estelas. |
| **Mi día y buzón (Profe y Familia)** | `src/adultos/PanelMiDia.tsx`, `src/adultos/miDia.css`, `src/Familia.tsx`, `src/familia/pestanas.css`, `src/familia/VistaMiDiaBuzon.tsx`, `src/familia/miDia.css` | Aplicar la zona morada `#5b3e96` y el papel crema `#faf7f0` en la vista de familias, subir el texto base a `17 px` con Atkinson Hyperlegible, mantener todos los botones en `56 px` y sumar botón de voz en el reto de entrada de familias (`fabrica-videos/ideas-profe/resumen.md`). |
| **Vista al proyectar (Telón)** | `src/proyectar/Proyectar.tsx`, `src/proyectar/proyectar.css` | Afinar el marco `#182236` sobre telón `#fff8ec`, unificar las tarjetas con ícono circular de `56 px`, incorporar la vista proyectable segura de pelotas del salón sin caritas de ánimo y mantener botones de `56 px` a `72 px`. |
| **Zona Colegio (Coordinación)** | `src/adultos/Colegio.tsx`, `src/adultos/Identidad.tsx`, `src/adultos/base.css` | Activar el acento verde institucional `#1b5e50` en el cascarón `/colegio`, presentar las cifras por grado como tarjetas con dibujo + palabra + número y ajustar `tintaSobre()` en `Identidad.tsx` a luminancia WCAG AA. |

---

## Cómo sabemos que quedó bien

Se comprueba abriendo `docs/fichas/identidad-visual-boceto.html` con doble clic en un computador y también en un celular real a `390 px` de ancho, verificando que las seis pestañas (Entrada, Niño, Hoy del profe, Grupo del profe, Mi día de la familia y Proyectar) se ven completas sin desplazamiento horizontal y sin depender de internet ni librerías externas. Además se confirma que cada zona se reconoce al instante por su color con contraste mínimo WCAG AA, que todos los botones principales miden al menos `56 px` de alto, que Baloo 2 y Atkinson Hyperlegible cumplen sus papeles con texto base de al menos `17 px`, que el modo "Reducir movimiento" detiene rebotes y flotaciones manteniendo clara la interacción, y que la vista al proyectar oculta por completo las caritas de ánimo y las alertas privadas.

**Estado:** Borrador.
