# Auditoría de actividades sin lámina ni hoja imprimible (Transición a 5.°)

**Fecha:** 14 de diciembre de 2026  
**Alcance:** las 18 cartillas vigentes en `public/cartillas/` (Matemáticas, Español e Inglés de transición a 5.°), el estado de Artística, las 14 plantillas de actividades del armador (`src/armador/actividades.json`), los 362 planeadores de tema (`planeador-1` y `planeador-2`), el telón de proyección (`src/proyectar/Proyectar.tsx`) y las actividades sin internet propuestas en guías, pensum y biblioteca.

---

## 1. Resumen ejecutivo

Al revisar cada cartilla, cada unidad del pensum y cada actividad propuesta al docente, el diagnóstico muestra una base de materiales mucho más completa en los paquetes por tema de lo que el código dejaba aprovechar, aunque persisten vacíos concretos en cuatro frentes. Por un lado, las 18 cartillas de Matemáticas, Español e Inglés cuentan hoy con **144 unidades de pensum** y **181 temas con materiales listos** (1.813 documentos en total), de manera que todas las unidades del pensum de esas tres materias tienen al menos un tema con guía, dos planeadores, láminas, dos fichas, decir en parejas, prueba, hoja de caritas y nota para la casa; sin embargo, **Artística** (materia propia desde el 8 de diciembre de 2026) no tiene todavía pensum, cartillas ni materiales en ninguno de los 6 grados de transición a 5.°, y en **Inglés 3.°** existe un desfase curricular completo en el periodo 1 porque el pensum trata sobre salud, síntomas y números del 100 al 1.000, mientras que los temas publicados cubren útiles, colores, números del 1 al 10, cuerpo, familia y la hora.

Por otro lado, en el **armador de planeaciones**, ninguna de las 14 actividades generaba hasta hoy una hoja imprimible o proyectable propia: **6 actividades (42,9 %)** no enlazaban absolutamente a ningún material (`usa: null`), **7 actividades (50,0 %)** remitían únicamente a las láminas generales del tema sin producir los cartones de bingo, las fichas recortables de memoria, las tarjetas de relevos o los precios de la tienda que ellas mismas piden, y **1 actividad (7,1 %)** (*Juego proyectado*) terminaba enlazando también a las láminas porque `armar.ts` no resolvía juegos ni hojas propias. A esto se sumaban dos errores de código que dejaban vacías casi todas las planeaciones armadas: `Armador.tsx` solo cargaba los temas con láminas cuando la cartilla coincidía con la activa en `materiales`, de modo que al elegir cualquiera de las otras 17 cartillas el docente solo podía planear desde el pensum sin palabras ni láminas, y `armar.ts` leía `p.es` para Matemáticas y Español cuando los 125 temas de esas dos materias guardan la palabra en `p.en` y dejan `p.es` vacío, lo que imprimía comas vacías en lugar del vocabulario del tema.

Finalmente, al revisar los **362 planeadores de tema** y las **actividades sin internet**, se detectó que **14 de las 18 cartillas (77,8 %)** carecen de juegos interactivos en `public/cartillas/juegos.json`, aunque los 178 planeadores de Clase 2 generados por `materiales_unidad.py` proponen un momento de «Juego proyectado» sin enlace a ningún recurso; además, esos mismos 178 planeadores omiten el enlace a la lista de cotejo del reto en el momento de observación, las 178 guías proponen **534 juegos de aula sin pantalla** que aparecen solo como viñetas de texto sin hoja asociada, y la sección de **Estrategias para el aula** de la Biblioteca (`public/biblioteca/estrategias.json`) está completamente vacía.

---

## 2. Cifras por cartilla: pensum, DBA, materiales y juegos

La tabla siguiente reúne las cifras medidas directamente sobre `public/cartillas/catalogo.json`, los 18 `pensum.json`, los 18 `materiales/indice.json` y `public/cartillas/juegos.json`.

| Cartilla | Unidades pensum | DBA en pensum | Temas con materiales listos | Materiales totales | Temas con juegos enlazados | Juegos en `juegos.json` | Momentos de `planeador-2` sin enlace a juego | Vacíos o desfases detectados |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `matematicas-0` | 8 | 4 | 13 | 130 | 4 / 13 | 18 (P1–P2) | 13 | P3–P4 (8 temas, u5–u8) sin juegos; juegos de P2 sin enlazar en `numeros`. |
| `matematicas-1` | 8 | 10 | 8 | 80 | 0 / 8 | 0 | 8 | 0 juegos interactivos; 8 «Juego proyectado» y 8 listas de cotejo sin enlace. |
| `matematicas-2` | 8 | 11 | 8 | 80 | 0 / 8 | 0 | 8 | 0 juegos interactivos; 8 «Juego proyectado» y 8 listas de cotejo sin enlace. |
| `matematicas-3` | 8 | 11 | 8 | 80 | 0 / 8 | 0 | 8 | 0 juegos interactivos; 8 «Juego proyectado» y 8 listas de cotejo sin enlace. |
| `matematicas-4` | 8 | 11 | 8 | 80 | 0 / 8 | 0 | 8 | 0 juegos interactivos; 8 «Juego proyectado» y 8 listas de cotejo sin enlace. |
| `matematicas-5` | 8 | 12 | 8 | 80 | 0 / 8 | 0 | 8 | 0 juegos interactivos; 8 «Juego proyectado» y 8 listas de cotejo sin enlace. |
| `espanol-0` | 12 | 6 | 12 | 120 | 3 / 12 | 34 (P1–P2) | 12 | P3–P4 (6 temas, u7–u12) sin juegos; 15 juegos de P2 sin enlazar en `indice.json`. |
| `espanol-1` | 12 | 8 | 12 | 120 | 0 / 12 | 0 | 12 | 0 juegos interactivos; 12 «Juego proyectado» y 12 listas de cotejo sin enlace. |
| `espanol-2` | 12 | 8 | 12 | 120 | 0 / 12 | 0 | 12 | 0 juegos interactivos; 12 «Juego proyectado» y 12 listas de cotejo sin enlace. |
| `espanol-3` | 12 | 8 | 12 | 120 | 0 / 12 | 0 | 12 | 0 juegos interactivos; 12 «Juego proyectado» y 12 listas de cotejo sin enlace. |
| `espanol-4` | 12 | 8 | 12 | 120 | 0 / 12 | 0 | 12 | 0 juegos interactivos; 12 «Juego proyectado» y 12 listas de cotejo sin enlace. |
| `espanol-5` | 12 | 8 | 12 | 120 | 0 / 12 | 0 | 12 | 0 juegos interactivos; 12 «Juego proyectado» y 12 listas de cotejo sin enlace. |
| `ingles-0` | 4 | 4 | 12 | 120 | 6 / 12 | 37 (P1–P2) | 12 | P3–P4 (4 temas) sin juegos; 19 juegos de P2 sin enlazar en `indice.json`. |
| `ingles-1` | 4 | 5 | 8 | 80 | 0 / 8 | 0 | 8 | 0 juegos interactivos; 8 «Juego proyectado» y 8 listas de cotejo sin enlace. |
| `ingles-2` | 4 | 4 | 8 | 80 | 0 / 8 | 0 | 8 | 0 juegos interactivos; 8 «Juego proyectado» y 8 listas de cotejo sin enlace. |
| `ingles-3` | 4 | 4 | 12 | 123 | 6 / 12 | 18 (P1) | 9 | **P1 del pensum («Cuido mi salud», síntomas, dengue/zika, 100–1000) sin temas**; 3 temas manuales sin `unidad` ni `referentes` en planeadores; P2–P4 sin juegos. |
| `ingles-4` | 4 | 4 | 8 | 80 | 0 / 8 | 0 | 8 | 0 juegos interactivos; 8 «Juego proyectado» y 8 listas de cotejo sin enlace. |
| `ingles-5` | 4 | 4 | 8 | 80 | 0 / 8 | 0 | 8 | 0 juegos interactivos; 8 «Juego proyectado» y 8 listas de cotejo sin enlace. |
| **Artística (0.°–5.°)** | **0** | **0** | **0** | **0** | **0** | **0** | — | **6 cartillas inexistentes** (sin pensum, sin DBA/orientaciones, sin temas ni materiales). |
| **Total (18 cartillas)** | **144** | **130** | **181** | **1.813** | **19 / 181** | **107** | **178** | **14 cartillas sin juegos; 1 unidad sin contenido alineado (`ingles-3` P1); 6 grados de Artística sin paquete.** |

---

## 3. Auditoría actividad por actividad en el Armador

Las 14 actividades definidas en `src/armador/actividades.json` se clasifican en tres grupos según el material que enlazaban antes de la corrección en código:

| # | Id | Actividad | Fase | `usa` antes | Qué pide en clase | Qué entregaba antes | Brecha detectada |
| ---: | --- | --- | --- | --- | --- | --- | --- |
| 1 | `escalera` | La escalera | Desarrollo | `laminas` | 6 a 10 láminas por peldaño y proyección de la escalera | Solo enlace a `laminas` | Faltaba una hoja ordenada de peldaños recortables y pantalla dedicada. |
| 2 | `bingo` | Bingo de láminas | Desarrollo | `laminas` | Cartones 3 × 3 distintos por pareja | Solo enlace a `laminas` | **Sin cartones de bingo imprimibles (A y B)** ni proyección de cartón. |
| 3 | `memoria` | Memoria | Desarrollo | `laminas` | 12 fichas recortables (6 parejas) | Solo enlace a `laminas` | **Sin hoja recortable de 6 parejas duplicadas**. |
| 4 | `simon` | Simón dice | Inicio | `null` | Órdenes proyectadas con lámina o láminas en pared | **Nada** | Sin lámina proyectable ni tarjetas de órdenes imprimibles. |
| 5 | `relevos` | Carrera de relevos | Desarrollo | `laminas` | Tarjetas boca abajo en una mesa | Solo enlace a `laminas` | Sin tarjetas recortables compactas para mesa. |
| 6 | `mimica` | Mímica | Desarrollo | `laminas` | Tarjetas con dibujo en una bolsa | Solo enlace a `laminas` | Sin tarjetas recortables para bolsa ni pantalla de turno. |
| 7 | `ordena` | Ordena la fila | Desarrollo | `null` | Tarjetas grandes desordenadas para ordenar en fila | **Nada** | **Sin tarjetas recortables ni pantalla de tarjetas desordenadas**. |
| 8 | `proyectado` | Juego proyectado | Desarrollo | `juego` | Juego interactivo proyectado o reemplazo con las mismas palabras | Solo enlace a `laminas` | En 14 cartillas no hay juego interactivo y tampoco ofrecía baraja proyectable ni hoja de respaldo. |
| 9 | `tingo` | Tingo tingo tango | Desarrollo | `laminas` | Tarjetas o láminas al azar con audio | Solo enlace a `laminas` | Sin tarjetas recortables ni guía de ronda imprimible. |
| 10 | `tienda` | La tienda | Desarrollo | `laminas` | Productos con precio y registro de compras | Solo enlace a `laminas` | **Sin tarjetas de productos ni tabla imprimible de precios y vueltas**. |
| 11 | `veoveo` | Veo veo | Inicio | `null` | Escena con objetos del tema para observar y adivinar | **Nada** | **Sin lámina-escena imprimible ni proyectable**. |
| 12 | `golosa` | La golosa | Desarrollo | `null` | Casillas con las palabras del tema en secuencia | **Nada** | **Sin tablero de golosa imprimible ni proyectable**. |
| 13 | `telefono` | Teléfono roto | Cierre | `null` | Tarjetas con una palabra o frase corta y audio final | **Nada** | **Sin tarjetas recortables ni pantalla de verificación**. |
| 14 | `stop` | Stop (Basta) | Desarrollo (2.°+) | `null` | Hoja con columnas por pareja y banco de palabras | **Nada** | **Sin hoja de columnas imprimible ni proyección de cierre**. |

Además de esas brechas individuales, el armador presentaba dos fallos transversales que afectaban a todas las materias: al cambiar de cartilla en `Armador.tsx`, los temas con láminas desaparecían si no coincidían con `cartillaMateriales()` (lo que empujaba al docente a armar clases vacías desde `pensum`), y al armar clases de Matemáticas o Español, `palabrasDe()` en `armar.ts` buscaba `p.es` en lugar de `p.es || p.en`, dejando vacíos los huecos `{palabras}` en todos los pasos.

---

## 4. Auditoría de los planeadores y de las actividades sin internet

En los **362 planeadores de tema** (`planeador-1` y `planeador-2` de los 181 temas), la cobertura base de guías, láminas, fichas 1 y 2, actividad de decir, prueba, caritas y nota para la casa es sólida, puesto que los 181 temas tienen todas esas ranuras en estado `listo` y sin bloques `hueco` pendientes. Sin embargo, al revisar momento por momento aparecen cuatro vacíos recurrentes:

1. **Momento «Juego proyectado» en Clase 2 (178 de 181 temas):** los planeadores generados por `materiales_unidad.py` proponen un juego de la Sala y una alternativa sin proyector, pero el bloque no incluye ningún enlace en `enlaces`; en 14 cartillas ni siquiera existe el juego en `juegos.json`, de modo que el docente quedaba sin botón para proyectar ni hoja de respaldo.
2. **Momento «Observación de hacer» en Clase 2 (178 de 181 temas):** pide usar la «Lista de cotejo del reto», que ya existe dentro del documento `prueba`, pero el momento no enlazaba a `prueba`.
3. **Referentes faltantes en los 3 temas manuales de `ingles-3`:** `escuela`, `colores` y `numeros` (6 planeadores) no tienen campo `referentes` (DBA, EBC ni desempeños) ni `unidad` en `indice.json`, porque `herramientas/materiales_a_json.py` todavía no los toma del pensum.
4. **Actividades sin internet fuera del planeador:** las 178 guías proponen **534 juegos de aula sin pantalla** (`juegosAula`, 3 por tema) únicamente como texto en viñetas; el pensum incluye **72 descripciones `analogo`** (48 de Matemáticas y 24 de Inglés) con materiales concretos e imprimibles específicos (como tabla del 100, tiras de fracciones, reloj de cartón, mapa del barrio o tabla de encuesta) que todavía no tienen plantilla dedicada; y `public/biblioteca/estrategias.json` está vacío (`0` estrategias cargadas), de modo que la sección «3. Cómo: Estrategias para el aula» de la Biblioteca muestra un estado vacío.

---

## 5. Temas del pensum y DBA sin recurso o con desfase

Al cruzar las **144 unidades del pensum** con los **181 temas publicados**, todas las unidades de Matemáticas (48/48), Español (72/72) e Inglés 0.°, 1.°, 2.°, 4.° y 5.° (20/20) tienen al menos un tema con materiales listos y DBA mapeados. Los vacíos reales a nivel de pensum y DBA se concentran en tres puntos:

- **Artística (Transición a 5.°, 6 grados completos):** no existe pensum, ni tabla de orientaciones/DBA, ni cartillas, ni láminas, ni fichas en `public/cartillas/`.
- **Inglés 3.°, Periodo 1 (`p1`, «Cuido mi salud y la de mi familia», DBA 1 y 4):** el pensum exige vocabulario de enfermedades y síntomas (*cold, flu, fever, cough, headache, stomachache, sore throat, dengue, zika, sick, tired*), números del 100 al 1.000 y consejos con *should / shouldn't*, pero los 6 temas asignados al periodo 1 en `ingles-3/materiales/indice.json` son útiles escolares, colores, números del 1 al 10, cara y cuerpo, saludos y familia, y la hora. Por tanto, el contenido propio del periodo 1 del pensum de 3.° (salud, síntomas y 100–1.000) no tiene todavía tema ni materiales.
- **Cobertura de juegos interactivos por periodo y grado:** de las 144 unidades del pensum, solo las unidades de periodos 1 y 2 de `matematicas-0`, `espanol-0` e `ingles-0`, más el periodo 1 de `ingles-3`, cuentan con juegos en `juegos.json`; los periodos 3 y 4 de transición y la totalidad de 1.°, 2.°, 4.° y 5.° (más Matemáticas 3.° y Español 3.°) no tienen aún juegos interactivos construidos.

---

## 6. Qué quedó resuelto en el código

Sin inventar vocabulario, preguntas ni textos pedagógicos dentro del código, se resolvieron las brechas estructurales en seis archivos para que cada actividad propuesta cuente con una hoja lista para imprimir y proyectar a partir del contenido real de cada cartilla:

- **Generador de hojas por actividad (`src/armador/hojaActividad.ts`):** crea un documento `Material` imprimible y proyectable para cada una de las 14 actividades de `actividades.json` usando únicamente las palabras, imágenes, apoyos visuales, cantidades, audio y consignas que ya existen en el tema de la cartilla. Según la mecánica de cada actividad, produce cartones A y B de 3 × 3 para *Bingo de láminas*, fichas recortables por parejas para *Memoria*, peldaños recortables para *La escalera*, tarjetas desordenadas para *Ordena la fila*, tarjetas de productos con tabla de precios y vueltas para *La tienda*, escena visual sin etiquetas para *Veo veo*, casillas para *La golosa*, tabla de rondas con banco de vocabulario para *Stop*, tarjetas recortables para *Carrera de relevos*, *Mímica*, *Tingo tingo tango* y *Teléfono roto*, láminas de apoyo para *Simón dice*, y baraja proyectable con hoja de respaldo para *Juego proyectado*. Todas incluyen una impresión limpia para los niños (ocultando guion, notas del docente y duplicados) y otra con la guía completa para el docente.
- **Resolución dinámica en `src/materiales/datos.ts`:** `cargarMaterial` reconoce los identificadores `<tema>-act-<actividad>` y construye la hoja al vuelo con el tema cargado, de modo que funciona tanto en la vista de materiales e impresión (`/docente/temas/:tema/:material`) como en el telón de proyección (`/proyectar/:tema/:material`).
- **Correcciones en el Armador (`src/armador/armar.ts` y `src/armador/Armador.tsx`):** se corrigió `palabrasDe()` para usar `p.es || p.en` en Matemáticas y Español (eliminando las comas vacías en las 12 cartillas en español), se enlazó cada actividad armada a su propia hoja imprimible y proyectable (además de las láminas y la hoja de caritas en el cierre), se cargaron los temas con láminas de cualquiera de las 18 cartillas mediante `indiceDe(id)` en lugar de limitar la lista a `cartillaMateriales()`, y se conectaron las planeaciones armadas desde unidades del pensum con los temas listos de esa misma unidad cuando existen.
- **Enlaces de respaldo en `src/materiales/Planeador.tsx` y acceso directo en `src/adultos/Materiales.tsx`:** el planeador muestra botones directos de **Imprimir** y **Proyectar** para cada hoja generada, completa en pantalla los enlaces omitidos en los 178 planeadores de Clase 2 cuando un momento nombra la lista de cotejo del reto, el juego proyectado o tarjetas del tema, y añade en la vista de cada tema listo el panel «Hojas listas para juegos de aula» para abrir, imprimir o proyectar cualquiera de las actividades directamente desde el tema.
- **Proyección de tableros, tarjetas y tablas (`src/proyectar/Proyectar.tsx` y `src/proyectar/proyectar.css`):** el telón ahora proyecta también bloques `imagenes` y `tabla` (siempre excluyendo lo marcado como `solo: "docente"`) con diseño adaptable a proyector y celular de 390 px, y evita mostrar «Suena:» vacío cuando una palabra en español no trae guía fonética.

---

## 7. Contenido que todavía hace falta redactar

Las correcciones en código aseguran que ninguna actividad quede sin hoja ni pantalla proyectable en las 18 cartillas actuales, pero existen vacíos puramente de contenido que requieren redacción pedagógica (no deben resolverse inventando texto desde el motor):

1. **Artística de Transición a 5.° (6 cartillas completas):** redactar el pensum, los referentes (orientaciones del MEN), los temas, las láminas, las fichas, las pruebas y las guías de `artistica-0` a `artistica-5`, e incorporarlas en `public/cartillas/catalogo.json` y `src/pensum/datos.ts`.
2. **Inglés 3.°, Periodo 1 (`ingles-3`, unidad `p1` «Cuido mi salud y la de mi familia»):** redactar los temas de enfermedades y síntomas (*cold, flu, fever, cough, headache, stomachache, sore throat, dengue, zika, sick, tired*), consejos con *should / shouldn't* y números del 100 al 1.000 para alinear el periodo 1 con el pensum y los DBA 1 y 4; además, asignar `unidad` y `referentes` (DBA, EBC y desempeños) en `herramientas/materiales_a_json.py` para los tres temas manuales (`escuela`, `colores` y `numeros`).
3. **Juegos interactivos de aula y hogar (`public/cartillas/juegos.json` y paquetes de cartilla):** producir los juegos interactivos para las **14 cartillas que hoy tienen 0 juegos** (`matematicas-1` a `5`, `espanol-1` a `5`, `ingles-1`, `ingles-2`, `ingles-4` e `ingles-5`), completar los periodos 3 y 4 de `matematicas-0`, `espanol-0` e `ingles-0`, completar los periodos 2 a 4 de `ingles-3`, y enlazar en `materiales/indice.json` los juegos del periodo 2 que ya existen en `juegos.json` para transición (`matematicas-0`, `espanol-0` e `ingles-0`).
4. **Estrategias transversales de la Biblioteca (`public/biblioteca/estrategias.json`):** redactar y cargar el paquete de estrategias en las tres fases de Bruner (enactiva, icónica y simbólica) para que la sección «3. Cómo: Estrategias para el aula» deje de mostrarse vacía.
5. **Materiales concretos e imprimibles específicos del pensum (`analogo`) y `juegosAula`:** si Manuel desea plantillas dedicadas más allá de las hojas generadas con el vocabulario del tema, quedan por diseñar e ilustrar piezas específicas citadas en el pensum como la tabla del 100, el reloj de cartón recortable, las tiras de fracciones, el tablero de batalla naval, los billetes didácticos y las plantillas de encuestas y mapas del barrio.

