# Revisión de código: cambios desde el 21 nov 2026 (`git diff 2afdc986 HEAD`)

Fecha de la revisión: 3 dic 2026 (commit revisado: `26c3368`). Revisor: agente `revisor`.
Alcance: migraciones 014 a 019 (más 004 a 013 como contexto), `sw/sw.js`, plugin `sin-conexion` de
`vite.config.ts`, progreso del niño, entrada del niño, canciones, mundos, plataformas, cuento y
adultos (tareas, entregas, tableros, calendario, archivar, Excel, Word).
No se corrieron las pruebas del navegador (`scripts/pruebas/*.mjs`) porque hay una corrida en curso.
Todo se revisó leyendo el código y las migraciones; lo que no pude reproducir va marcado
**sin comprobar**. Lo que sí quedó comprobado con comandos: el contenido del precaché (`dist/sw.js`),
los umbrales de calcomanías de las cuatro cartillas, que los `id` de misión no se repiten entre
cartillas, la lógica de festivos y los permisos por columna de `grupos` y `estudiantes`.

Resumen: 1 grave, 8 medias, 11 menores. Van ordenados de más grave a menos grave.

## Estado de las correcciones (2 dic, noche)

- **Corregidos:** 1 (se guardan todas las materias del niño y, si la elegida no abre, vuelve a la de su
  grupo), 2 y 9 (migración 020, probada en local; la aplica Manuel), 3 (`traer` con la cartilla del
  niño y al abrir otra materia), 4 (solo suben las misiones del invitado de la cartilla cargada),
  5a (el último día del periodo entra al informe), 6 (las observaciones se borran al cerrar sesión),
  7 (lo creado durante la subida no se pierde), 8 (respuestas 206 para el audio sin conexión),
  10 (Planeador y Word fuera del precaché del niño) y el toque de las líneas de canciones (72 px).
- **5 dic:** 5b corregido sin migración: el periodo de cada misión sale de su estrella de "completar"
  (se da una sola vez, la primera), no de `actualizado`. Prueba en `informe.mjs`.
- **Pendientes:** los demás menores.

---

## GRAVE

### 1. Sin conexión, elegir una materia que no se descargó deja la app bloqueada y sin salida
- **Dónde:** `src/App.tsx:305-312` (pantalla de error `fallo`), `src/App.tsx:241-242` (qué cartillas se
  piden guardar), `src/perfiles.ts` `cartillaDe` (la materia elegida queda guardada), `src/entrada/Puerta.tsx`.
- **Qué pasa:** el service worker solo baja el paquete de la cartilla que el niño tiene elegida
  (`enUso = [cartillaId, ...perfiles.map(cartillaDe)]`), no las demás de su puerta de materias. Si el
  niño toca en la puerta una materia cuyo paquete no está guardado y no hay red, `cartilla.json` falla y
  `App` devuelve solo "No se pudo abrir la cartilla" con un botón de recargar. En ese estado no se
  renderiza `Quien` ni la puerta, así que no hay forma de cambiar de materia ni de jugador. Como
  `elegirMateria` ya guardó `materia` en `pc_perfiles_v1`, al recargar vuelve a pasar lo mismo hasta
  que haya internet: el niño queda sin poder jugar nada, ni siquiera lo que sí tiene guardado.
- **Cómo se reproduce:** niño con tarjeta cuyo grupo tiene 2 o 3 materias habilitadas del mismo grado.
  Entrar con red y jugar solo la materia del grupo, esperar a que se descargue. Pasar a modo avión,
  abrir la app, tocar otra materia en la puerta. **Sin comprobar en navegador**; sale directo de leer
  `App.tsx` y `sw.js` (con `carpetaDe` el fetch de un paquete sin guardar cae a red y falla).
- **Corrección propuesta:** (a) incluir todas las `materias` de cada niño en `fijarCartillasEnUso`
  (así las tres se bajan en segundo plano cuando hay red); (b) en la puerta, no dejar tocar una materia
  que no esté guardada si `!navigator.onLine` (se puede preguntar con `caches.match` del
  `cartilla.json` de esa materia) y decirlo con la voz de Goma; (c) la pantalla `fallo` debe ofrecer
  "Cambiar de jugador" o "Volver a mi materia", y `materia` debe volver a la del grupo si su
  `cartilla.json` no abre.

---

## MEDIA

### 2. Colegio desactivado o grupo archivado: los aparatos de niños ya unidos siguen funcionando, y la pantalla del dueño promete lo contrario
- **Dónde:** `supabase/migraciones/004-multicartilla.sql:96` (`registrar_mision` solo mira `es_mio`),
  `016-tareas-y-materias.sql:104` (`mis_tareas`), `019-nada-se-borra.sql:76-100` (`archivar_grupo` no
  suelta aparatos; `archivar_estudiante` sí), texto en `src/adultos/Plataforma.tsx:227-232` y cabecera de 019.
- **Qué pasa:** la 019 bloquea la entrada nueva (`lista_grupo`, `entrar_estudiante`) y los adultos
  (`mi_rol`, `mi_colegio`). Pero las filas de `sesiones_estudiante` de aparatos que ya habían entrado
  siguen vigentes: `es_mio()` da verdadero, así que esos celulares pueden seguir llamando
  `registrar_mision`, `mis_tareas` y leyendo su propio avance, y subir progreso a un colegio "desactivado"
  o a un grupo archivado. La pantalla del dueño dice "Nadie de ese colegio podrá entrar... sus niños no
  entran" y `prueba_019.sql` solo comprueba `lista_grupo`.
- **Cómo se reproduce:** niño con celular ya unido; el dueño desactiva su colegio; el niño juega una
  misión con red: `registrar_mision` responde bien y queda guardada. **Sin comprobar contra la base**,
  pero ninguna función de niño llama `colegio_activo` ni mira `archivado_en` (comprobado con `grep`).
- **Corrección:** crear `es_mio()` con las tres condiciones (niño no archivado, grupo no archivado,
  `colegio_activo`) o agregar la condición en `registrar_mision`, `mis_tareas` y en las políticas de
  `puedo_ver_estudiante` por la rama `es_mio`; en `archivar_grupo`, borrar las `sesiones_estudiante` de
  sus niños igual que hace `archivar_estudiante`. Si no se quiere cortar a los niños ya unidos, cambiar
  el texto para decirlo con verdad y agregar la prueba en `prueba_019.sql`.

### 3. Al entrar con tarjeta en un celular nuevo, el avance de la nube no se trae si la cartilla del niño no es la que estaba cargada
- **Dónde:** `src/nube.ts:121` (`traer` toma `cartillaActual()` al empezar), `src/perfiles.ts:252`
  (se llama justo después de `entrar`), `src/App.tsx:229` (`fijarCartilla` solo se llama cuando
  termina de cargar `cartilla.json`).
- **Qué pasa:** `entrarConPin` llama `nube.traer(nino.id)` antes de que `App` cargue la cartilla del
  niño; en ese momento `cartillaActual()` es la anterior (la predeterminada `ingles-3`). La consulta va con
  `cartilla_id=eq.ingles-3`, no trae nada de matemáticas o español y no se vuelve a intentar: `sincronizar`
  sale sin hacer nada si la cola está vacía (`perfiles.ts` `sincronizar`) y `traer` solo se repite para
  los niños que acaban de subir una misión. El niño ve su mapa en cero, puede repetir misiones y recién
  cuando suba una se mezcla lo de la nube. Pasa igual con cada materia nueva de la puerta (no se trae el
  avance de esa materia al elegirla).
- **Cómo se reproduce:** niño del grupo de matemáticas con avance en otro celular; en uno nuevo entrar
  con código y PIN (con red). El mapa sale vacío. El docente ve el avance bien (no se pierde en la
  base). **Sin comprobar en navegador**; sale de leer el orden de llamadas.
- **Corrección:** que `traer(estudiante, cartilla)` reciba la cartilla como argumento (la de
  `cartillaDe(nino.id)`) y que `App` la llame también cuando cambia la cartilla activa de un perfil con
  tarjeta (al cargar `cartilla.json`, después de `fijarCartilla`).

### 4. El avance del invitado se sube con la cartilla equivocada al unirlo a un niño con tarjeta
- **Dónde:** `src/progreso.ts:300-303` (`encolar` pone `cartilla: cartillaId`, la cartilla cargada) y
  `src/progreso.ts:590-594` (`sumarInvitadoA` encola todas las misiones del invitado con ese valor).
- **Qué pasa:** el invitado puede haber jugado misiones de varias cartillas (elige grado y materia). Al
  responder "Sí, lo recorrí yo", todas se encolan con la cartilla del niño. Las que son de otra cartilla
  fallan en `registrar_mision` ("Esa misión no existe" o "no es de una cartilla habilitada"): el error
  no es de red, cada envío se reintenta 5 veces y se descarta (`nube.ts` `MAX_INTENTOS`). El avance
  queda mezclado en el blob local del niño pero nunca llega a la base, y `Unir` muestra 0 faroles.
- **Cómo se reproduce:** invitado juega una misión de `matematicas-0`; un niño del grupo de `ingles-3`
  entra y responde "Sí". **Sin comprobar**; ambos valores salen del código.
- **Corrección:** guardar en cada envío su cartilla real. Para el invitado, resolverla con el índice de
  misiones por cartilla (`cargarMaterias`) o llevar `cartilla` dentro de `RegistroMision`. Mientras
  tanto, `sumarInvitadoA` debería encolar solo las misiones de la cartilla activa.

### 5. El informe de periodo pierde datos: el último día del periodo y las misiones repetidas
- **Dónde:** `src/adultos/tablero/Informe.tsx:60-63` (`rango('actualizado')`, `rango('creado')`),
  `supabase/migraciones/004-multicartilla.sql` (`actualizado = hoy_co()` en cada repetición).
- **Qué pasa:** (a) `progreso_misiones.actualizado` y `estrellas.creado` son `timestamptz`. Un filtro
  `lte.2026-04-15` equivale a "hasta las 00:00 del 15", así que todo lo hecho el último día del periodo
  se queda fuera del informe (solo `dias_practica.fecha`, que es `date`, está bien). (b) Cada vez que el
  niño repite una misión, `actualizado` salta a la fecha de la repetición: el informe del periodo 1
  impreso en junio no muestra una misión que se hizo en marzo y se repitió en mayo, y el periodo 2 la
  cuenta como si fuera nueva. Es lo que se imprime para la comisión de evaluación y las familias.
- **Cómo se reproduce:** dar una estrella de participar el 15 de abril con el periodo 1 hasta el 15 de
  abril; abrir el informe: no aparece. **Sin comprobar en el navegador**; el tipo de columna sale de
  `supabase/esquema.sql:78` y la semántica de `lte` con fecha es la de PostgREST.
- **Corrección:** para (a) usar `lt.${día siguiente de hasta}` en las columnas `timestamptz`. Para (b) las
  misiones del periodo deben salir de las estrellas `completar` (su `creado` no cambia) o de una columna
  nueva `primera date`, no de `actualizado`.

### 6. Las observaciones del docente sobre cada niño quedan en el navegador sin dueño y sin borrarse al salir
- **Dónde:** `src/adultos/tablero/Informe.tsx:29` y `:156-160` (`cuaderno.observaciones`), contra
  `src/adultos/docente.ts:113-123` (lo demás sí se borra con `alCerrarSesion`).
- **Qué pasa:** el texto libre que el docente escribe de cada niño (clave por `id` del estudiante) vive
  indefinido en `localStorage`, no lleva `uid`, no se limpia al cerrar sesión y no se sube a ninguna parte.
  En un computador compartido del colegio queda legible para quien abra el informe del mismo grupo; al
  cambiar de aparato se pierde. Es dato de un menor (Ley 1581 y regla 7 de CLAUDE.md).
- **Cómo se reproduce:** escribir una observación, cerrar sesión, entrar con otra cuenta o inspeccionar
  `localStorage`. **Sin comprobar** más allá de la lectura del código.
- **Corrección:** guardar por `uid` y borrar en `alCerrarSesion`, como `pc_docente_lectura_v1`; o dejarlas
  solo en memoria hasta imprimir; o subirlas a una tabla del docente (migración nueva con RLS como la 014).

### 7. `sincronizarCreaciones` puede borrar una planeación recién creada
- **Dónde:** `src/adultos/nubeCreaciones.ts:104` (`const locales = f.leer()`) y `:131` (`f.poner([...])`).
- **Qué pasa:** se toma una foto de la lista local, se hacen las subidas una por una (`await subirUna`) y al
  final se reemplaza **toda** la lista local con esa foto. Si el docente crea o edita una planeación
  mientras corren las subidas, esa creación no está en `resultado` y desaparece del aparato (y nunca
  llegó a la nube). También, si la lectura de la nube vuelve incompleta, lo marcado `nube: true` se
  descarta como "borrado en otro aparato" (`:121`).
- **Cómo se reproduce:** tener 2 o más planeaciones sin subir, abrir el armador (dispara la sincronización)
  y guardar una planeación nueva en los segundos que dura. **Sin comprobar.**
- **Corrección:** al final, volver a leer `f.leer()` y mezclar por `id` solo lo que cambió, en vez de
  reemplazar; y no descartar un registro `nube: true` ausente de la nube sin una segunda comprobación.

### 8. Canciones del niño: el audio por `HTMLAudioElement` no recibe respuestas 206 del trabajador sin conexión
- **Dónde:** `sw/sw.js:303-322` (`cachePrimero` devuelve el 200 completo guardado), `src/materiales/Cancion.tsx:40`
  (`new Audio(url)`), `src/canciones/Canciones.tsx`.
- **Qué pasa:** un `<audio>` pide los bytes con `Range`. El worker responde con la copia completa y status
  200. Safari/iOS exige 206 para reproducir medios servidos por un worker; en Chrome suele sonar, pero el
  `currentTime` (tocar una línea de la letra, "Desde el inicio") puede no responder. La voz de los juegos
  usa `fetch` y `decodeAudioData`, que no tienen este problema; las canciones son lo único que lo sufre.
- **Cómo se reproduce:** iPhone o iPad con la app instalada, paquete de `ingles-3` ya guardado, abrir
  Canciones y tocar play con la red cortada. **Sin comprobar** (no hay dispositivo Apple a mano).
- **Corrección:** en `cachePrimero`, si la petición trae `Range` y es audio, responder 206 con
  `blob.slice` y `Content-Range` (el patrón de Workbox `rangeRequests`).

### 9. Los adultos de un colegio desactivado, o un docente desactivado, siguen escribiendo en sus creaciones y entregas
- **Dónde:** `supabase/migraciones/014-mis-creaciones.sql:20-21` (`es_adulto()` no mira `activo` ni
  `colegio_activo`), `015-entregas-planeacion.sql:43` (`entregar_planeacion` lee `perfiles ... and activo` sin
  `colegio_activo`) y `:27-29` (`entregas_ver` deja leer lo propio sin `mi_rol()`).
- **Qué pasa:** la 002 y la 019 prometen que un adulto desactivado "queda fuera de todas las políticas". Las
  de 014 y 015 se quedan por fuera: puede seguir leyendo y escribiendo `creaciones_docente`, entregando
  planeaciones a un colegio inactivo y leyendo sus entregas (con los comentarios del coordinador). Solo
  toca datos propios, no hay fuga entre colegios.
- **Corrección:** usar `mi_rol() = 'docente'` (o `mi_rol() is not null`) en lugar de `es_adulto()` en la
  política de 014, y `mi_rol()` y `mi_colegio()` en `entregar_planeacion`. Se pueden sumar al final de la 019.

---

## MENOR

### 10. El precaché del niño incluye código de adultos
`vite.config.ts:72`: la lista de exclusión es `Adultos|Proyectar|base|Material`. `dist/sw.js` también
precachea `assets/Planeador-*.js` y `.css` (95 kB), `word-*.js` (10 kB) y `propios-*.js` (5 kB), que son del
docente. No pasa de 2 MB (el armazón completo suma unos 0,8 MB) pero contradice el comentario del plugin y
gasta datos del celular del niño. Corrección: invertir la lógica (lista blanca de los chunks del niño) o
agregar `Planeador|word|propios` a la exclusión.

### 11. Toques de menos de 72 px en el modo niño
- `src/juegos/plataformas/plataformas.css:24-28` `.pl-reiniciar` 48 px (queda pegado al ✕ de salir de 48 px,
  y un toque errado reinicia el nivel).
- `src/juegos/cuento/cuento.css:10-14` `.cuento__repasar` 56 px.
- `src/estilos.css:1341-1344` `.letrero__lugar` 56 px (carteles del mapa de inglés).
- `src/canciones/canciones.css:94` `.canto-nino__linea` `min-height: 56px`.
Corrección: llevarlos a 72 px (el área de toque puede crecer con un `::after` sin cambiar el dibujo).

### 12. Texto de la zona de la familia que solo vale para inglés
`src/Familia.tsx:178`: "Usted no necesita saber inglés: él o ella le enseña." se muestra también con
matemáticas y español. Corrección: sacarlo del paquete (`ayudas`) o ponerlo solo cuando `idiomaVoz` sea inglés.

### 13. Cuento: la pregunta siguiente puede arrancar mientras se repasa el cuento
`src/juegos/cuento/Cuento.tsx:146`: al acertar se agenda `luego(siguientePregunta, 1500)`. Si en esos 1,5 s el niño
toca 📖 ("Ver el cuento otra vez"), el temporizador lo saca del repaso y lo manda a la pregunta siguiente. En
las preguntas de ordenar, el vaciado del orden equivocado depende de que termine la voz de ayuda
(`decirAyuda(..., despues)`, `Cuento.tsx` `fallar`): si otra voz la interrumpe, el orden fallado queda a la vista.
Corrección: cancelar el temporizador en `repasar`, y vaciar `orden` con un temporizador propio, no con la voz.

### 14. Escoger: "Volver" no cancela la elección que está en marcha
`src/entrada/Escoger.tsx:84-87` (`atras`) no hace `clearTimeout(espera.current)`. Quien toca un periodo y enseguida
"Volver" (en los 420 ms) igual entra al mapa (`onListo`), y en el paso de materia salta al periodo.
Corrección: limpiar el temporizador y `tocado` en `atras`.

### 15. Camino: el temporizador del paseo del héroe sigue después de salir de la pantalla
`src/mundos/Camino.tsx:105-108`: `window.setTimeout(() => { setCaminando(false); abrir(i); }, ms)` no se
cancela al desmontar. Si el niño toca una parada lejana (hasta 1,4 s) y enseguida "Cambiar de jugador", la
misión se abre cuando ya terminó la cortina, ya con otra pantalla o perfil. **Sin comprobar.** Corrección:
guardar el temporizador en un ref y limpiarlo en el cleanup. La misma revisión vale para `mundos/Biblioteca.tsx`.

### 16. Plataformas: "↺" durante el chapuzón deja el velo azul
`src/juegos/plataformas/Plataformas.tsx:149-153` y `:249`: `reiniciar` cancela todos los temporizadores,
incluido el que apaga `splash`; si se toca ↺ en los ~0,8 s del chapuzón, el velo `.pl-rescate` queda hasta el
siguiente chapuzón. Es solo cosmético (`pointer-events: none`). Corrección: `setSplash(false)` y vaciar
`destellos` dentro de `reiniciar`.

### 17. Sin conexión no hay índice de materias ni mapas de la portada hasta haberlos visto una vez con red
`public/cartillas/juegos.json` y `public/portada/mapa-*.webp` no están en el armazón ni en una carpeta de
cartilla, así que el worker los trata como "red primero" y no los guarda (`sw.js` `redPrimero`). El índice se
guarda en `localStorage` (`src/cartillas.ts`) solo después de la primera carga con red. Un niño sin tarjeta en un
celular que instaló la app pero nunca llegó a "Escoger" con red ve todos los grados con candado ("llega muy
pronto", `Escoger.tsx`) y, en `Escoger.tsx:180` y `Portada.tsx:14`, sin dibujo. Corrección: agregar
`cartillas/juegos.json` y `portada/` al armazón en `vite.config.ts` (pesan unos 340 kB, `portada/` también se
puede dejar solo como opcional).

### 18. Frases del guía escritas dentro del código
Regla 1 (contenido fuera del motor): `src/mundos/Camino.tsx:94` ("Esta parada todavía duerme..."),
`Camino.tsx` saludo inicial, `src/mundos/comun.tsx:139` ("¡Se abrió un camino nuevo!"),
`src/entrada/Escoger.tsx:29` (`PREGUNTA` y avisos "llega muy pronto"), `src/Mundo.tsx:1076` (`fraseDeColores`).
El paquete ya tiene `ayudas` con voz grabada para eso. Hoy esas frases se dicen con la voz del aparato.

### 19. Tareas y entregas: detalles menores
- `supabase/migraciones/016-tareas-y-materias.sql:115`: una tarea sin fecha de entrega se muestra siempre al niño
  (hasta 10); solo desaparece cuando el docente la quita.
- `016:112` y `src/adultos/tareas.ts` (`slice(0, 10)` sobre un `timestamptz` en UTC): una misión terminada entre
  las 7 pm y medianoche de Colombia cuenta como hecha de la tarea dejada al día siguiente.
- `src/adultos/tareas.ts` / `PanelTareas.tsx`: ofrece juegos de cartillas no habilitadas para el colegio (salen de
  `juegos.json`); `asignar_tarea` los rechaza con un error y el docente solo ve el mensaje.
- `src/adultos/entregas.ts:48`: `entregasColegio()` trae el `datos` (hasta 20 kB) de todas las entregas, sin
  límite, también para abrir una sola; `PanelEntregas.tsx:61` agrupa "Por docente" por nombre, no por id.
- `revisar_planeacion` no comprueba que lo revisado sea lo que se entregó: si el docente vuelve a entregar
  mientras el coordinador tiene abierta la revisión, la marca de "revisada" cae sobre contenido nuevo.

### 20. Excel: números en los nombres
`src/adultos/tablero/excel.ts:17-22` (`valor()`): una celda que parezca número se escribe como número, así que
un apodo o grupo como "007" o "5,1" sale como 7 o 5,1. No hay inyección de fórmulas (todo texto va como
`inlineStr`). Corrección: no convertir la primera columna de las tablas.

---

## Lo que está bien (sin hallazgos)
- **Seguridad por filas de 014, 015 y 016:** cada docente solo ve lo suyo; el coordinador solo su colegio
  (`entregas_ver`, `revisar_planeacion`, `asignar_tarea`, `quitar_tarea` comprueban colegio y rol); `mis_tareas`
  exige `es_mio`; todas las funciones `security definer` fijan `search_path`; los `revoke`/`grant` dejan a `anon`
  fuera. No encontré lectura ni escritura entre colegios, grupos o aparatos distintos.
- **019:** `colegios_ver` sigue dejando ver todo al dueño después de quitar `colegios_dueno`; los permisos por
  columna de `grupos` y `estudiantes` permiten leer `archivado_en` y no escribirlo; `cifras_grupos` conserva el
  mínimo de 5 niños con autorización.
- **Trabajador sin conexión:** la verificación por huella, la copia desde el caché anterior, la instalación que
  falla entera si algo que antes funcionaba no se puede bajar y la limpieza solo con una ventana abierta son
  correctas. Salvo el punto 1, 8, 10 y 17, no vi caché que no se renueve.
- **Progreso:** `mezclarNube` nunca quita nada y la cola solo suelta un envío cuando el servidor respondió;
  `registrar_mision` es idempotente por `p_envio`; los `id` de misión no se repiten entre las cuatro cartillas
  actuales; los umbrales de estelas y piezas (8, 18, 28 y 1 a 30) son alcanzables con una calcomanía por conducta.
- **Juegos nuevos:** `Ordenar`, `Operacion`, `Silabas`, `ContarToca`, `Plataformas` y `Cuento` limpian sus
  temporizadores y llaman `callar()` al desmontar; no hay dependencia de `hover`; el motor de plataformas tiene su
  prueba por búsqueda en anchura. Canciones detiene el audio al volver y al salir.
- **Adultos:** los festivos de Colombia (Ley Emiliani, Pascua, traslados al lunes) están bien calculados; el
  Word y el Excel escapan el XML; el saneado de `Biblioteca.tsx` es seguro; "Mi mes" tiene alternativa táctil
  ("Mover a") al arrastre.
