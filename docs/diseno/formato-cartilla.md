# Formato de una cartilla

Para docentes que escriben contenido y para quien programa. Regla 1: el contenido va separado del
motor. Los juegos son plantillas que leen datos; nunca se escribe vocabulario ni preguntas en el
código. Crear una cartilla es llenar datos.

## El paquete

Cada cartilla vive en `public/cartillas/<id>/`. El id es `<materia>-<grado>`: `matematicas-1`,
`espanol-3`, `ingles-0` (0 es transición). Son 18: transición a 5.° en matemáticas, español e
inglés. El catálogo (`public/cartillas/catalogo.json`) y el `pensum.json` de cada una los escribe
`herramientas/pensum_a_json.py`.

| Carpeta o archivo | Qué trae | Quién lo usa |
| --- | --- | --- |
| `cartilla.json` | Todo lo que juega el niño | Niño |
| `materiales/` | `indice.json` y un JSON por tema: guía, clases, láminas, fichas, reto, caritas, nota para la casa | Docente (Planear, Proyectar) |
| `biblioteca/recursos.json` | Videos y lecturas | Docente (Biblioteca) |
| `pensum.json` | DBA y desempeños por unidad | Armador y Biblioteca |
| `canciones/` | `<tema>.mp3` y `<tema>.letra.json` (segundo en que empieza cada línea) | Niño, docente y telón |
| `iconos/`, `personajes/`, `fondos/`, `voz/`, `mundo/`, `pagina/` | Dibujos, voces grabadas y el mapa | Niño |

## cartilla.json

- `id`, `titulo`, `materia`, `grado`.
- `idiomaVoz` (las palabras que se aprenden: `en-US`, `es-CO`) e `idiomaHistoria` (lo que dice el guía).
- `heroes`, `estelas`, `accesorios`: el personaje del niño y lo que gana para vestirlo.
- `ayudas`: frases que dicen los juegos (`memoria-pista1`, `contar-otra-vez`…).
- `imagenes`: `portada` y `fiesta` (el guía al saludar y al celebrar).
- `territorios`: uno por periodo, cada uno con sus `misiones`, personajes y escenas.
- `vista`: `{ "tipo": "camino" }` (matemáticas) o `{ "tipo": "biblioteca" }` (español), con una etapa por periodo. Sin `vista`, el mapa de inglés.
- `canciones`: `id`, `titulo`, `icono`, `audio`, `letra`. Sin canciones, el niño no ve ese botón.

Cada misión trae `id` único, `titulo`, `icono` y `plantilla`. Plantillas que el motor conoce:
`escucha-toca`, `escucha-atrapa`, `di-brilla`, `memoria`, `contar-toca`, `ordenar`, `operacion`,
`silabas`, `plataformas` y `cuento` (los campos de cada una, en `src/tipos.ts`).

Sin conexión: cada archivo que nombra `cartilla.json` (imágenes, audio, letras de canciones) se
guarda en el celular con la cartilla. Los videos no.

## Dónde se escribe el contenido

- Juegos del niño: `docs/pedagogia/cartillas/<id>.json` (periodo 1) y `<id>.p2.json`, `.p3.json`,
  `.p4.json`. `python -I herramientas/cartilla_desde_molde.py docs/pedagogia/cartillas/<id>.json`
  los vuelve `cartilla.json` sobre la geometría del mapa de inglés 3.
- Materiales del docente: `docs/pedagogia/materiales/<id>.py` (solo datos) y
  `python -I herramientas/materiales_unidad.py <id>`. Los bloques `guion`, `clave`, `casillas` y
  `momento` salen con `"solo": "docente"`: nunca se proyectan ni van en la hoja del niño.

## Crear una cartilla nueva

1. `python -I herramientas/nueva_cartilla.py <id>`: copia como borrador el periodo 1 de la misma
   materia en transición, con el id, título y grado del catálogo; arma el `cartilla.json` y lo revisa.
2. Reemplazar en `docs/pedagogia/cartillas/<id>.json` las palabras, iconos, zonas (misiones),
   encargos y escenas por las del grado, y volver a correr `cartilla_desde_molde.py`.
3. `python -I herramientas/validar_cartilla.py <id>`. Errores: faltan campos, misiones
   repetidas, plantilla desconocida o un archivo nombrado que no existe. Avisos: sin materiales,
   sin pensum, sin biblioteca o sin canciones.
4. Vista previa sin publicar: `npm run build` y abrir `/?cartilla=<id>`. En el navegador:
   `node scripts/pruebas/cartilla-nueva.mjs <id>` (mapa de inglés) o `mundos.mjs`,
   `plataformas.mjs` y `cuento.mjs` (camino y biblioteca).
5. Para que el niño con cuenta guarde su avance, las misiones van a la tabla `misiones`:
   `herramientas/misiones_sql.py` escribe la migración y Manuel la aplica.

Ojo: con `cartilla.json`, `npm run build` la pone en `juegos.json` y aparece en "Jugar" (grado y
materia). No subir una cartilla con el contenido de borrador: cada push a la rama se publica.
