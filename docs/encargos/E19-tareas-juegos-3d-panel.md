# E19 · Panel del docente: dejar cualquier juego 3D como tarea para casa

**Empieza solo cuando E18 esté terminado** (tocan los mismos archivos de `src/sala/`). Aprobado por Manuel: la Sala de juegos tendrá dos pestañas, «Para proyectar en clase» (los juegos 2D de las cartillas, con una explicación clara de para qué sirven) y «Tareas para casa» (juegos del mundo 3D). El docente debe poder dejar como tarea **cualquier juego 3D que exista hoy y los que se agreguen después**, sin tocar el código del panel cada vez. Reglas de siempre: celular primero, 390 px sin desborde, español con redacción fluida, mínimos datos de menores (Ley 1581), no ejecutes comandos, no hagas commit ni push, no apliques migraciones.

## Cómo se sabe qué juegos 3D hay: un catálogo publicado por el mundo 3D
El proyecto del mundo 3D publicará (ronda 19 de AI Studio) un archivo `juegos3d.json` en su sitio, con esta forma, que es el **contrato** entre los dos proyectos:

```json
{ "version": 1, "base": "/mundo/", "juegos": [
  { "id": "mision:g3-n2-esp-oracion-y-partes", "tipo": "mision", "titulo": "La oración y sus partes", "materia": "Español", "grado": 3, "periodo": 2, "tema": "U5 · La oración y sus partes", "descripcion": "Frase corta para el docente", "icono": "libro" },
  { "id": "minijuego:rally-cuaderno", "tipo": "minijuego", "titulo": "Rally del Cuaderno", "materia": "Matemáticas", "grado": 2, "tema": "Sumas hasta 20", "parametros": [ { "clave": "desde", "etiqueta": "Desde", "tipo": "numero", "min": 0, "max": 100 }, { "clave": "hasta", "etiqueta": "Hasta", "tipo": "numero", "min": 0, "max": 100 }, { "clave": "retos", "etiqueta": "Número de retos", "tipo": "numero", "min": 3, "max": 12 } ] }
] }
```
`tipo` es `mision` (una de las misiones del mundo) o `minijuego` (rally, surf, vuelo de aros, pesca, bolos, piano, taller de bloques, etc.). `parametros` es opcional y describe los campos que el docente puede personalizar; el panel debe **dibujar el formulario a partir de ellos** (número, texto corto o lista de opciones) sin conocer cada juego.

## Parte A · Pestaña «Tareas para casa»
1. Decisión de Manuel: **un solo sitio**. El mundo 3D vivirá dentro del mismo sitio, en la ruta `/mundo/`, así que el catálogo está en `/mundo/juegos3d.json` (misma dirección, sin permisos extra). Pon esa ruta en una constante `URL_CATALOGO_3D` en un solo archivo de configuración; si el archivo no existe todavía (el servidor devolverá la página de la app en vez de JSON), la pestaña muestra «Pronto: los juegos 3D para dejar de tarea» y no falla. Cárgalo de forma diferida, valida que lo recibido sea JSON con `version` y `juegos`, y tolera errores de red. El acceso «Mundo 3D de Goma» del encabezado de la Sala apunta a `/mundo/`.
2. Filtros grandes por materia, grado y tipo, con tarjetas visuales (ícono, título, materia, grado, tema) y un botón «Dejar de tarea».
3. Al tocar el botón se abre una hoja con: el grupo (o varios), la fecha límite, los parámetros del juego si los tiene (por ejemplo «sumas de 1 a 20, 8 retos») y un mensaje opcional para los niños de máximo 120 caracteres. Al confirmar se crea la tarea.
4. Debajo, la lista de tareas de la clase con estado: cuántos niños ya la hicieron y cuáles faltan, reutilizando la lógica de `src/adultos/tareas.ts` y `PanelTareas.tsx`. Las tareas 2D de hoy siguen funcionando igual.

## Parte B · Guardado (borrador de migración, sin aplicar)
Las tareas viven en `tareas_grupo` (migración 024, función `asignar_tarea_juego` con `contenido jsonb` y validación `contenido_tarea_valido`). Lee esa migración y diseña cómo guardar una tarea 3D como `contenido = { "tipo": "juego3d", "juegoId": "...", "parametros": {...}, "mensaje": "..." }`. Si la validación actual no la admite, **redacta la migración `supabase/migraciones/028-tareas-juegos-3d.sql` sin aplicarla** (la aplica solo Manuel): amplía la validación, agrega una función de lectura para el niño por su código de estudiante (devuelve solo sus tareas pendientes: id, juegoId, parametros, mensaje, fecha límite) y otra para que el 3D registre el resultado en `tareas_resultados` con el mínimo de datos (aciertos, retos, fecha). Respeta las políticas de seguridad de la 024 y documenta en un comentario qué ve cada rol.

## Entrega
Registra la ruta en las pruebas de navegación existentes si corresponde. Reporta archivos tocados, qué quedó sin decidir (por ejemplo la URL del catálogo) y el contrato exacto de las dos funciones nuevas, porque AI Studio las usará.

## Parte C · Incluir el mundo 3D dentro del sitio (un solo sitio)
Crea `herramientas/incluir_mundo.mjs` (Node, sin dependencias nuevas): recibe la ruta del proyecto del mundo 3D (por defecto `../juegos-cuaderno-de-goma`), ejecuta allí `npm run build` con la variable `VITE_BASE=/mundo/`, y copia su `dist/` completo a `public/mundo/` (borrando antes el contenido anterior). Agrega el script `"mundo": "node herramientas/incluir_mundo.mjs"` al `package.json`. Revisa `public/_redirects` y `public/_headers` para que `/mundo/` sirva el `index.html` propio del 3D (los archivos existentes ya tienen prioridad sobre la regla `/*`) y que sus rutas internas no caigan en la app del docente. Verifica que la primera carga de la app principal **no** crezca (el mundo se descarga solo cuando alguien entra a `/mundo/`). No ejecutes el script; solo déjalo listo y documenta el uso en `docs/fichas/mundo-3d-en-el-mismo-sitio.md`.
