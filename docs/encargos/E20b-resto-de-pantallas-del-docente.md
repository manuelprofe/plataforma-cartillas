# E20b · El resto de las pantallas del docente, con el mismo tablero y mucha menos letra

Continúa el E20 (que hace Hoy, Sala de juegos y Biblioteca; mismos principios y mismo sistema de widgets). Manuel revisó las capturas reales de todas las pantallas y pidió que se adapten al nuevo estilo **mostrando mucha menos información**: «tanta letra no hace que nada se comprenda». Reglas de redacción para todo el panel: **título de widget de 1 a 4 palabras, descripción de 10 palabras o menos, un solo número o dato grande por widget**, y todo lo demás detrás de un toque (hoja o modal). Imágenes e íconos grandes, colores por materia (azul Matemáticas, verde Español, ámbar Inglés, rojo Artística). Mismas reglas de siempre: 390 px sin desborde, toques de 48 px o más, español con redacción fluida, no ejecutes comandos, no hagas commit ni push, no apliques migraciones. Reutiliza los widgets que creaste en el E20 y no dupliques estilos.

## Defectos que se ven hoy (capturas a 1600 px)
Cuadros angostos a la izquierda con media pantalla vacía (Grupo, Mi día, Mi mes, Informe, Cuenta), mucho texto corrido (Ayuda, Planear, avisos de «todavía no tienes…»), selectores como filas de botones pequeños y listas largas en vez de tarjetas.

## Pantalla por pantalla
1. **Grupo** (`/docente/grupos`): cada grupo es un **widget grande** (grado y nombre, número de niños, el código del grupo como dato grande y un botón «Abrir»). Un widget «+ Crear grupo» con el mismo tamaño y estilo abre un modal pequeño con el formulario (se quita la columna de formulario a la derecha). **Sin grupos:** un widget ancho con 3 pasos en íconos (Crear, Agregar niños, Imprimir tarjetas) y un solo botón.
2. **Planear** (`/docente/planear`): selectores visuales: la **materia** como 4 fichas grandes con ícono y color, el **grado** como una fila de números (T, 1 a 5) y el **periodo** como 4 fichas. Los **temas** pasan de lista de filas a una **cuadrícula de tarjetas** (ícono, nombre del tema, «2 clases»). A la derecha, dos widgets: «Armar planeación» y «Armar ficha», solo con título y un botón.
3. **Armar ficha** (`/docente/fichas`): mantiene sus tres zonas, pero los pasos se numeran con un indicador (1 Tema, 2 Tipo, 3 Opciones); el **tipo de ficha** es una cuadrícula de tarjetas con ícono y nombre corto (la descripción de una línea solo al tocar o pasar el cursor), y la vista previa de la hoja es el widget principal y más grande.
4. **Mi día y buzón** (`/docente/mi-dia`): cuatro widgets: **Horario** (mini semana), **Uniforme**, **Buzón** (número de mensajes pendientes) y **Novedades**. Sin grupos: los mismos cuatro en estado de ejemplo apagado con el botón «Crear grupo».
5. **Mi mes** (`/docente/calendario`): el **calendario del mes** como widget principal ancho (cuadrícula con puntos de color por materia) y, a su lado, widgets pequeños: «Hoy», «Próximas clases» (tres como máximo) y «Fechas del colegio». Sin grupos: calendario vacío con el botón «Crear grupo».
6. **Informe** (`/docente/informe`): fila de 4 widgets con número grande (niños activos, juegos jugados, estrellas, promedio), una gráfica simple de barras por materia y un botón «Imprimir informe». Sin grupos: la misma disposición apagada con una línea y un botón.
7. **Ayuda** (`/docente/ayuda`): widgets grandes con ícono y título: **Guía rápida (PDF)**, **Empezar en 4 pasos**, **Si pasa esto en el salón** (cuatro tarjetas con ícono y solo el título del problema; la solución se abre al tocar) y **Contacto**. Sin párrafos largos en la vista principal.
8. **Cuenta** (`/docente/cuenta`): widgets: **Perfil** (avatar con iniciales, nombre, rol), **Entrar más rápido** (interruptor con una línea), **Sesión** (estado y «Salir»). Etiquetas cortas.
9. **Menú «Más»** (`/docente/mas`, solo celular): cuadrícula de 2 columnas con íconos grandes y etiqueta corta en vez de lista.

## Estados vacíos (todas las pantallas)
Un widget ancho con una imagen o ícono grande, una sola línea y un botón principal. Nunca un cuadro angosto flotando en una pantalla vacía.

## Entrega
Cambia solo estilos y componentes del panel. Reporta por pantalla qué archivos tocaste y qué quedó sin hacer. Yo reviso con capturas reales a 390 y 1600 px, con y sin grupo creado, antes de aprobar.
