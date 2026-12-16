# E18 · Panel del docente: aprovechar la pantalla ancha y rehacer la Sala de juegos

Manuel revisó el panel en computador (1900 px de ancho) y le disgustó: (1) las páginas como Biblioteca dejan **más de la mitad de la pantalla en blanco**, con tarjetas apiladas a la izquierda; (2) la Sala de juegos (`/docente/juegos`, `src/sala/Sala.tsx`) es **una lista fea y difícil de leer**, y no se entiende **para qué sirve** ni en qué se diferencia del mundo 3D. Reglas de siempre: celular primero (390 px sin desborde, toques ≥ 48 px), español con redacción fluida, sin cambiar datos ni rutas, no ejecutes comandos, no hagas commit ni push, no toques `public/cartillas/juegos.json`.

## Parte A · Pantalla ancha
Revisa `src/adultos/` y `src/adultos/base.tsx` (Panel, Encabezado, TarjetaNav) y la página Biblioteca (`/docente/biblioteca`, en `Adultos.tsx` ≈ 782). En computador (≥ 1024 px) las tarjetas de sección deben **repartirse en una cuadrícula** (3 a 4 columnas, con ancho máximo de contenido razonable y centrado cuando haya poco que mostrar), con tarjetas más ricas: la ilustración grande, el título, una línea de descripción y el estado («3 temas con material»). Los encabezados «1. Qué enseñar / 2. Con qué / 3. Cómo» pasan a ser tres columnas o bandas, no tres filas casi vacías. Aplica el mismo criterio a las demás páginas con el mismo defecto (Hoy, Grupo, Planear, Mi mes, Informe): dime cuáles tocaste. En celular todo queda como hoy, en una columna.

## Parte B · Sala de juegos con sentido
Qué es hoy (confírmalo leyendo `Sala.tsx`, `Jugar.tsx`, `ArmarJuego.tsx`): los juegos de plataforma 2D de las cartillas (`juegos.json`), que el docente puede **proyectar, dejar de tarea o probar**, y un armador de juegos propios. **No** son los juegos 3D del mundo abierto, que viven en otro proyecto.

Rediséñala para que se entienda sola:
1. **Encabezado explicativo breve** arriba: «Juegos de práctica por tema: proyéctalos en clase, déjalos de tarea o pruébalos tú.» y, cerca, un acceso «Mundo 3D de Goma» (enlace externo a la URL que ya exista en el proyecto; si no hay, deja el botón preparado con una constante `URL_MUNDO_3D` vacía y lo oculta mientras esté vacía).
2. **Tarjetas visuales** en lugar de la lista: una tarjeta por juego con ícono o ilustración de su tema, nombre claro, materia y grado como etiquetas de color, y tres botones grandes («Proyectar», «Dejar de tarea», «Probar»). Nada de tablas ni texto pequeño.
3. **Filtros arriba**, visibles y grandes: materia, grado y tema, con «De mi clase actual» como primera opción cuando haya grupo.
4. **Cuadrícula** de 3 a 4 columnas en computador y una en celular; agrupa por tema con títulos claros, sin bloques plegables que oculten todo.
5. Si un juego no tiene imagen propia, usa el ícono de la materia; nunca un recuadro vacío.

## Entrega
Cambia solo los archivos necesarios (estilos y componentes del panel y de `src/sala/`). Al final reporta qué archivos tocaste, qué páginas cambiaron, y qué decisión dejaste sin tomar (por ejemplo la URL del mundo 3D).
