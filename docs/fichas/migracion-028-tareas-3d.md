# Ficha: Migración 028 — tareas con juegos 3D

**Estado:** borrador listo para revisión y aplicación manual por Manuel (sin aplicar; no toca `src/`).  
**Archivo SQL:** [028-tareas-juegos-3d.sql](file:///C:/Users/Admin/Documents/plataforma-cartillas/supabase/migraciones/028-tareas-juegos-3d.sql)

## Qué hace

Esta migración amplía la estructura de tareas creada en la 016 y la 024 para que un docente pueda dejar cualquier misión o minijuego del mundo 3D como tarea del grupo, sin romper las tareas de misión ni las tareas juego anteriores que usan `items`. Para lograrlo, extiende la función de validación `contenido_tarea_valido(jsonb)` y añade tres funciones `SECURITY DEFINER` que cubren la asignación, la consulta de tareas pendientes del niño y el registro de resultados en `tareas_resultados`, manteniendo en todo momento el tope de 6000 bytes y la prohibición de guardar datos personales de menores (Ley 1581 de 2012).

### Formato de contenido para `motor = 'juego3d'`

```json
{
  "motor": "juego3d",
  "juegoId": "mision:g1-p1-mat-01",
  "parametros": { "rondas": 5, "nivel": "suave", "pistas": true },
  "mensaje": "Practica contando hasta 10 con calma."
}
```

- `motor` debe ser exactamente `'juego3d'`, y el objeto no puede incluir la llave `items` ni ninguna llave distinta de `motor`, `juegoId`, `parametros` y `mensaje`.
- `juegoId` es obligatorio y debe cumplir `^(mision|minijuego):[a-z0-9._-]{2,80}$`.
- `parametros` es opcional y, cuando existe, debe ser un objeto JSON de máximo 10 llaves (cada llave de 1 a 40 caracteres) cuyos valores sean únicamente números, booleanos o textos cortos de hasta 40 caracteres.
- `mensaje` es opcional y admite hasta 120 caracteres.
- Las tareas cuyo `motor` es distinto de `'juego3d'` conservan exactamente las mismas reglas de la migración 024 (`motor`, `enunciado` e `items`).

### Funciones nuevas

1. **`asignar_tarea_juego3d(p_grupo uuid, p_titulo text, p_contenido jsonb, p_hasta date default null) returns uuid`**: comprueba `mando_en_grupo(p_grupo)`, valida que el título tenga entre 1 y 80 caracteres, exige que `p_contenido` tenga `motor = 'juego3d'` y pase `contenido_tarea_valido`, y verifica que `p_hasta` no sea una fecha pasada según `hoy_co()`. Inserta en `tareas_grupo` y devuelve el `id` de la tarea.
2. **`tareas_3d_pendientes(p_estudiante uuid)`**: verifica `es_mio(p_estudiante)` y devuelve únicamente las tareas 3D de su grupo que no están vencidas (`hasta is null or hasta >= hoy_co()`) y aún no tienen fila en `tareas_resultados` para ese niño, retornando `id`, `titulo`, `juego_id`, `parametros` (siempre como objeto JSON, `{}` si se omitió), `mensaje` y `hasta`, sin exponer datos de otros niños ni información personal.
3. **`registrar_resultado_tarea3d(p_tarea uuid, p_estudiante uuid, p_aciertos int, p_total int) returns void`**: comprueba `es_mio(p_estudiante)`, valida que `p_total` esté entre 1 y 30 y que `p_aciertos` esté entre 0 y `p_total`, verifica que `p_tarea` sea una tarea `juego3d` del grupo del niño y realiza un `upsert` en `tareas_resultados` que suma `veces` en cada intento y conserva el mejor desempeño sin violar nunca `aciertos <= total`.

## Qué ve y puede hacer cada rol

| Rol | Tablas directas (`tareas_grupo`, `tareas_resultados`) | Funciones de la 028 |
| --- | --- | --- |
| **Docente** (`authenticated`, `rol = 'docente'`) | Lee solo las de sus propios grupos (RLS `puedo_ver_grupo`); sin escritura directa. | Puede crear tareas 3D en sus grupos activos con `asignar_tarea_juego3d`. No puede ejecutar las funciones del niño porque `es_mio` devuelve `false`. |
| **Coordinador** (`authenticated`, `rol = 'coordinador'`) | Lee las de todos los grupos de su colegio (RLS `puedo_ver_grupo`); sin escritura directa. | Puede asignar tareas 3D en grupos activos de su colegio con `asignar_tarea_juego3d` (mismo criterio de `mando_en_grupo` que `asignar_tarea_juego`). No accede a funciones del niño. |
| **Dueño** (`authenticated`, `rol = 'dueno'`) | Lee por `puedo_ver_grupo`; sin escritura directa. | No asigna tareas (`mando_en_grupo` es `false`) ni ejecuta funciones del niño. |
| **Niño** (`authenticated` en sesión anónima validada en `sesiones_estudiante`) | Sin lectura ni escritura directa (RLS bloquea todas las filas). | Consulta solo sus tareas 3D pendientes con `tareas_3d_pendientes(p_estudiante)` y registra solo su propio resultado con `registrar_resultado_tarea3d`. Si se archiva al niño o al grupo, o se desactiva el colegio, `es_mio` revoca el acceso en el acto. |
| **Anon** (`anon`, sin sesión) | Sin ningún permiso (`revoke all`). | Sin permiso de ejecución sobre ninguna función de esta migración. |

## Cómo probarla

La migración es idempotente y se ejecuta dentro de una transacción (`begin` ... `commit`), por lo que puede aplicarse dos veces seguidas sobre una base local con el mismo esquema de `supabase/prueba_024.sql` (o en una base de pruebas de Supabase) y comprobar lo siguiente:

1. **Idempotencia y compatibilidad**: ejecutar `028-tareas-juegos-3d.sql` dos veces seguidas y confirmar que termina sin error y con `tareas_3d = 0`, además de verificar que una tarea anterior con `{"motor": "recta", "items": ["3+4"]}` sigue siendo aceptada por `asignar_tarea_juego`.
2. **Validación de `contenido_tarea_valido`**: comprobar que se acepta `{"motor": "juego3d", "juegoId": "minijuego:bolos-silabas", "parametros": {"rondas": 5, "tema": "vocales", "ayuda": true}, "mensaje": "Juega despacio"}`, y que se rechazan casos inválidos como un `juegoId` sin prefijo `mision:`/`minijuego:`, presencia de `items`, más de 10 llaves en `parametros`, un texto de más de 40 caracteres o un objeto anidado dentro de `parametros`, un `mensaje` de más de 120 caracteres o una fecha `p_hasta` anterior a `hoy_co()`.
3. **Aislamiento entre roles**: con un docente del grupo, asignar una tarea 3D y comprobar que devuelve un `uuid`, mientras que otro docente del mismo colegio o de otro colegio recibe el error `'Ese grupo no es suyo'`, y el rol `anon` falla al intentar ejecutar cualquiera de las funciones.
4. **Flujo del niño**: con un aparato anónimo (`authenticated`) donde Ana entró con `entrar_estudiante`, llamar a `tareas_3d_pendientes(ana)` y confirmar que aparece la tarea vigente; comprobar que una tarea con `hasta < hoy_co()` no aparece, que el aparato de Ana no puede consultar ni registrar resultados para Luis, y que tras llamar a `registrar_resultado_tarea3d(tarea, ana, 4, 5)` la tarea deja de figurar como pendiente y queda en `tareas_resultados` con `veces = 1`. Al repetir el registro con `(5, 5)`, `veces` sube a `2` y `aciertos` sube a `5`; al repetir después con `(2, 5)`, `veces` sube a `3` y `aciertos` se mantiene en `5`.
5. **Reversión**: si se requiere deshacerla, al final de [028-tareas-juegos-3d.sql](file:///C:/Users/Admin/Documents/plataforma-cartillas/supabase/migraciones/028-tareas-juegos-3d.sql) queda comentado el bloque SQL exacto para eliminar las funciones nuevas y restaurar `contenido_tarea_valido`.

## Preguntas abiertas sobre la identificación del niño

Al redactar esta migración, la migración 026 (`borrador-codigo-unico`, con el código único por estudiante) aún no está aplicada ni incorporada en esta rama, por lo que no existe ninguna columna de código único en `estudiantes` ni una función de entrada por código individual en el esquema actual. Siguiendo la regla de no inventar estructuras y elegir la opción más restrictiva, `tareas_3d_pendientes` y `registrar_resultado_tarea3d` identifican al estudiante mediante `(p_estudiante uuid)` respaldado por `es_mio(p_estudiante)` sobre la sesión anónima `authenticated` que ya exige código de grupo y PIN, manteniendo bloqueado al rol `anon`.

Conviene definir antes de conectar el mundo 3D:

1. **¿El mundo 3D en `/mundo/` compartirá la sesión anónima de Supabase de la plataforma?** Si vive en el mismo origen (`cuadernodegoma.pages.dev/mundo/`), el navegador ya tiene la sesión `authenticated` y el `estudiante_id`, por lo que estas firmas funcionan sin exponer nada a `anon`.
2. **Cuando se aplique la migración 026 (código único por niño), ¿debe mantenerse `es_mio(p_estudiante)` o añadirse una entrada por código único?** Si la 026 sigue creando una fila en `sesiones_estudiante` (en sesión `authenticated`) después de verificar el código único y el PIN, la 028 no necesita ningún cambio; en cambio, si se quisiera consultar tareas desde un cliente sin sesión previa, habría que diseñar explícitamente un mecanismo de verificación (por ejemplo, código único + PIN o token de sesión de corta duración) para no abrir `tareas_resultados` ni las tareas del grupo a consultas no autenticadas.
