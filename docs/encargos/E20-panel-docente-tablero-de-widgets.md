# E20 · Panel del docente como tablero de widgets (Hoy, Sala de juegos, Biblioteca)

Reemplaza lo que E18 y E18b dejaron en la Sala. Manuel revisó tres dibujos de diseño y aprobó la dirección; **este documento es el diseño, síguelo al pie de la letra y no lo reinterpretes**. Principios que repitió: aprovechar todo el ancho (nada de media pantalla en blanco), **muy poca información en cada widget** y el detalle se abre al tocarlo, imágenes o íconos grandes, colores por materia. Reglas de siempre: celular primero (390 px sin desborde, toques de 48 px o más), español con redacción fluida, mínimos datos de menores (Ley 1581), no ejecutes comandos, no hagas commit ni push, no apliques migraciones ni toques `public/cartillas/juegos.json`. Haz las pantallas **en este orden** y reporta al terminar cada una: 1) Hoy, 2) Sala de juegos, 3) Biblioteca y las demás.

## Sistema común
- Tablero en cuadrícula de 6 columnas en computador (≥ 1280 px), 4 en tablet y 1 en celular. Los widgets ocupan 2, 3, 4 o 6 columnas; ninguno deja un vacío a su lado.
- Widget: fondo claro, borde fino, esquina de 12 px, un ícono o imagen grande, un título corto, **un dato o una línea** y como mucho un botón. Todo lo demás va detrás de un toque (hoja lateral o modal).
- Colores por materia en etiquetas, bordes y fondos suaves: Matemáticas azul, Español verde, Inglés ámbar, Artística rojo. Define los 4 en un solo lugar (tokens) y reutilízalos.
- Reutiliza `Panel`, `Encabezado` y los tokens de `src/adultos/base.tsx` y `base.css`; extiéndelos en vez de reemplazarlos.

## 1 · Hoy (`PanelHoy.tsx`, `hoy.css`)
Pensado para un profe que abre la app a las 8 de la mañana. Distribución en dos columnas en computador:
- **Columna izquierda, fija (sticky), 240 a 280 px: «Tu día».** Línea de tiempo vertical con las clases del día (hora, grupo, materia). Las ya dadas aparecen apagadas, la de ahora resaltada y cada una dice «planeación lista» o «falta planear». Al tocar una clase se abre su detalle.
- **Columna derecha, se desplaza:**
  1. **«Sigue ahora»** grande, con **muy poca información**: la etiqueta, el grupo, la materia, la hora y un solo botón grande «Abrir clase». **No muestres títulos de la planeación, ni actividades, ni el tema largo.** Al tocar la tarjeta o el botón se abre una hoja con todo el detalle: tema, planeación del día (con «Generar» o «Ver»), actividades, juego, ficha y «Proyectar».
  2. Dos widgets cuadrados, uno al lado del otro: **«Falta por hacer»** (un número grande y una línea, el detalle al tocar: ánimo sin marcar, buzón, tareas por revisar, fichas por imprimir) y **«Mi grupo»** (número de niños y avatares con iniciales).
  3. Al desplazarte: **herramientas de aula** como fila de íconos grandes (temporizador, equipos, sorteo, semáforo de ruido, calcomanías, ánimo), los **tres tiempos de la clase** (inicio, desarrollo y cierre) como tres tarjetas y las calcomanías de hoy.
- **Sin grupo creado:** un widget grande «Crea tu primer grupo» con los 4 pasos a su lado, ocupando el ancho, en vez de una tarjeta angosta.
- En celular: «Tu día» pasa a franja horizontal arriba y todo lo demás se apila en una columna.
- Buscador grande arriba, que se conserva.

### Horario semanal (nuevo, sin migración)
El horario por clases no existe hoy: solo hay hora de entrada y salida (`horarioEscolar.ts`). Crea una pantalla corta para que el docente lo escriba una vez (día, hora de inicio, hora de fin, grupo y materia; varias filas) y guárdalo **en el aparato del docente** (localStorage con llave versionada, lectura tolerante a datos dañados). Accesible desde «Tu día» («Editar horario»). Si no hay horario, «Tu día» ofrece crearlo y «Sigue ahora» usa la clase del día que ya calcula el panel.

### Planeación de hoy (nuevo, sin IA y sin migración)
Botón **«Generar planeación»** por clase: arma un documento de una página con el tema del pensum de ese grupo y periodo, el propósito, las tres fases con las actividades reales del paquete del tema (`materiales/<tema>.json`), los materiales, un juego recomendado y una ficha del armador. Se guarda por grupo, fecha y materia, también en el aparato. Si existe, el botón es «Ver planeación»; se puede editar los textos, imprimir y abrir en el proyector. Reutiliza `planGrupo.ts`, `Materiales.tsx` y la Brújula; no inventes contenido nuevo.

## 2 · Sala de juegos (`src/sala/`)
- Dos widgets grandes arriba que explican el para qué: **«Para proyectar en clase»** (juegos 2D de las cartillas) y **«Tareas para casa»** (juegos 3D, ver E19). Cada uno con su ícono, una línea y un número.
- Filtros pequeños en una fila: «De mi clase», cuatro materias y grado.
- **«Esta semana en tu clase»**: fila deslizable con los juegos del tema que ve ese grupo, y debajo la fila del **«Mundo 3D»** con un botón «Abrir el mapa» (constante de URL vacía; mientras lo esté, se oculta; ver E19 parte C).
- Tarjeta de juego (tres por fila en computador): **imagen grande** de portada (si no hay, ícono de la materia sobre el color suave), nombre, etiquetas de materia y grado y **un solo botón grande**. «Dejar de tarea», «Probar», duración y tipo se abren al tocar la tarjeta.
- Sin lista larga ni bloques plegables: muestra solo lo del grupo por defecto y el resto detrás de los filtros.

## 3 · Biblioteca y demás pantallas
- **Biblioteca** como tablero de widgets de distinto tamaño: **Pensum del año** grande (2×2, con el grado y el periodo y el número de temas con material), **Recursos** y **Estrategias** pequeños con un número, **«Continúa donde ibas»**, **Armar ficha** y **Guardados**. Se conserva el contenido actual; solo cambia la distribución.
- Aplica el mismo tablero a **Grupo, Planear, Mi mes e Informe**: ninguna pantalla debe dejar la mitad del ancho vacía a 1900 px, y todas deben seguir limpias a 390 px.

## Entrega
Cambia solo estilos y componentes del panel (y lo nuevo que pide Hoy). Reporta, por pantalla, qué archivos tocaste y qué quedó sin hacer. Yo reviso con capturas reales a 390 y 1900 px antes de aprobar.
