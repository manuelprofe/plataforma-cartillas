# Propuesta de migración 025: refuerzo, PIAR, escala institucional, dimensiones de transición y aula multigrado

## Propósito y alcance

Esta propuesta describe la estructura de base de datos en Supabase que respaldará cinco funciones pedagógicas que hoy operan de manera local en el aparato del docente, de modo que usted pueda revisar las tablas, las columnas y las políticas de seguridad por filas antes de escribir y aplicar la migración definitiva a mano. El diseño respeta en todos los casos la jerarquía de datos de la plataforma (`colegios`, `perfiles`, `grupos` y `estudiantes`), la regla de no borrar registros pedagógicos históricos y la protección de datos de menores establecida en la Ley 1581 de 2012, por lo que del niño se referencia únicamente su identificador y su progreso, sin apellidos, documentos ni diagnósticos clínicos.

Todas las tablas propuestas deben habilitar seguridad por filas (`ROW LEVEL SECURITY`) desde el momento de su creación y apoyarse en las funciones de identidad y pertenencia ya existentes en el esquema (como `auth.uid()` y la verificación de rol y colegio sobre `perfiles`), evitando exponer filas individuales de estudiantes al rol anónimo o a perfiles de otro colegio.

---

## 1. Refuerzo y recuperación (`refuerzos_recuperacion`)

Esta tabla almacena los planes de refuerzo y recuperación que el docente acuerda con cada niño por materia y periodo, además de permitir consultar en la vista del grupo quiénes tienen un refuerzo abierto sin generar puestos ni comparaciones. Su lectura y escritura en el cliente viven aisladas en `src/adultos/apoyoEscolar.ts`, por lo que el paso a Supabase consistirá en reemplazar las llamadas a `localStorage` por consultas y funciones RPC sobre esta tabla.

### Columnas y restricciones

| Columna | Tipo y restricción | Uso |
| --- | --- | --- |
| `id` | `uuid` llave primaria, valor por defecto `gen_random_uuid()` | Identificador único del plan de refuerzo. |
| `estudiante_id` | `uuid` obligatorio, llave foránea a `estudiantes(id)` | Niño al que pertenece el refuerzo. |
| `grupo_id` | `uuid` obligatorio, llave foránea a `grupos(id)` | Grupo en el que se registra el seguimiento, útil para listar refuerzos abiertos del salón sin consultas costosas. |
| `docente_id` | `uuid` obligatorio, llave foránea a `perfiles(id)` | Docente titular que crea y actualiza el registro. |
| `materia` | `text` obligatorio, longitud entre 1 y 80 caracteres | Materia del refuerzo, tomada de la lista sugerida o escrita por el docente. |
| `periodo` | `smallint` obligatorio, con restricción entre 1 y 4 | Periodo académico al que corresponde el refuerzo. |
| `que_reforzar` | `text` obligatorio, longitud entre 1 y 140 caracteres | Frase corta que describe el aprendizaje por fortalecer. |
| `actividad_apoyo` | `text` obligatorio, longitud entre 1 y 240 caracteres | Actividad, guía o acompañamiento acordado para el niño. |
| `fecha_compromiso` | `date` obligatorio | Fecha prevista para revisar el avance del compromiso. |
| `estado` | `text` obligatorio, valor por defecto `'pendiente'`, restringido a `'pendiente'`, `'en_curso'` y `'superado'` | Estado actual del refuerzo, que evoluciona sin borrar el registro. |
| `creado_en` | `timestamptz` obligatorio, por defecto `now()` | Momento de creación del registro. |
| `actualizado_en` | `timestamptz` obligatorio, por defecto `now()` | Última actualización de estado o contenido. |

Conviene crear un índice compuesto sobre `(grupo_id, estado)` para acelerar la lista de refuerzos abiertos en la pantalla del grupo, así como un índice sobre `(estudiante_id, periodo, actualizado_en desc)` para abrir con rapidez el historial en la ficha de cada niño.

### Políticas por filas

La lectura (`SELECT`), la inserción (`INSERT`) y la actualización (`UPDATE`) deben quedar restringidas exclusivamente al docente titular del grupo, verificando tanto que `docente_id = auth.uid()` como que el estudiante pertenezca al `grupo_id` asignado a ese mismo docente en la tabla `grupos`. No se habilita política de borrado (`DELETE`), porque los refuerzos que culminan pasan al estado `'superado'` y permanecen como trazabilidad pedagógica. Ni las familias ni el rol anónimo acceden a esta tabla, y si en el futuro la coordinación necesita conocer cuántos refuerzos abiertos existen por grupo, ese resumen deberá exponerse únicamente como cifra agregada mediante una función `SECURITY DEFINER`, jamás como lista con apodos.

---

## 2. Ajustes razonables — PIAR (`ajustes_piar`)

Esta tabla guarda de forma estrictamente privada los ajustes razonables que el docente aplica en el aula para remover barreras de aprendizaje, en concordancia con el enfoque inclusivo y con el principio de minimización de datos de menores. Por diseño, la tabla acepta únicamente la descripción breve de la barrera y del apoyo aplicado en clase, y prohíbe de manera explícita registrar diagnósticos médicos o nombres de condiciones, ya que esos datos son sensibles y no corresponden a esta plataforma.

### Columnas y restricciones

| Columna | Tipo y restricción | Uso |
| --- | --- | --- |
| `id` | `uuid` llave primaria, valor por defecto `gen_random_uuid()` | Identificador único del ajuste razonable. |
| `estudiante_id` | `uuid` obligatorio, llave foránea a `estudiantes(id)` | Niño para quien se aplica el ajuste en el aula. |
| `docente_id` | `uuid` obligatorio, llave foránea a `perfiles(id)` | Docente que registra y consulta el ajuste. |
| `barrera` | `text` obligatorio, longitud entre 1 y 140 caracteres | Frase breve que describe la barrera para el aprendizaje o la participación. |
| `apoyo` | `text` obligatorio, longitud entre 1 y 140 caracteres | Frase breve que describe el apoyo concreto aplicado en el salón. |
| `activo` | `boolean` obligatorio, valor por defecto `true` | Permite marcar un ajuste como inactivo cuando ya no se requiere, sin borrar el historial. |
| `creado_en` | `timestamptz` obligatorio, por defecto `now()` | Momento de registro inicial. |
| `actualizado_en` | `timestamptz` obligatorio, por defecto `now()` | Momento de la última edición de la barrera o el apoyo. |

Se recomienda crear un índice sobre `(estudiante_id, activo, actualizado_en desc)` para consultar al instante los ajustes vigentes en la ficha del niño.

### Políticas por filas

Esta tabla requiere el nivel más estricto de aislamiento dentro del esquema, por lo que las políticas de `SELECT`, `INSERT` y `UPDATE` deben autorizar únicamente al docente autenticado cuando se cumplan dos condiciones simultáneas: que `docente_id = auth.uid()` y que `estudiante_id` corresponda a un grupo cuyo `docente_id` actual sea el mismo `auth.uid()`. No debe existir política de `DELETE`, de modo que ningún ajuste se elimine físicamente, sino que se edite o pase a `activo = false`. El coordinador, el dueño de la plataforma, las familias y el rol anónimo no tienen ningún permiso de lectura sobre `ajustes_piar`, y ninguna función RPC orientada al informe de familia o a documentos imprimibles debe consultar esta tabla.

---

## 3. Rangos de la escala institucional por colegio (`escalas_colegio`)

El módulo `src/adultos/escala.ts` aplica por defecto la escala nacional del Decreto 1290 de 2009 (Bajo de 1,0 a 2,9; Básico de 3,0 a 3,9; Alto de 4,0 a 4,5; Superior de 4,6 a 5,0), aunque permite ajustar los tres umbrales mínimos cuando el Sistema Institucional de Evaluación de Estudiantes (SIEE) de un colegio define cortes distintos. Guardar esos tres mínimos por colegio asegura que todos los docentes de la misma institución compartan automáticamente los mismos rangos sin tener que reconfigurarlos en cada aparato.

### Columnas y restricciones

| Columna | Tipo y restricción | Uso |
| --- | --- | --- |
| `colegio_id` | `uuid` llave primaria y llave foránea a `colegios(id)` | Garantiza una única configuración de escala vigente por institución educativa. |
| `min_basico` | `numeric(2,1)` obligatorio, por defecto `3.0` | Nota mínima del desempeño Básico. |
| `min_alto` | `numeric(2,1)` obligatorio, por defecto `4.0` | Nota mínima del desempeño Alto. |
| `min_superior` | `numeric(2,1)` obligatorio, por defecto `4.6` | Nota mínima del desempeño Superior. |
| `actualizado_por` | `uuid` opcional, llave foránea a `perfiles(id)` | Persona de coordinación o administración que realizó el último ajuste. |
| `actualizado_en` | `timestamptz` obligatorio, por defecto `now()` | Fecha y hora del último cambio en la escala. |

Una restricción `CHECK` a nivel de tabla debe exigir que `min_basico > 1.0`, que `min_basico < min_alto`, que `min_alto < min_superior` y que `min_superior <= 5.0`, de manera que los cuatro intervalos sean siempre continuos en pasos de décimas y nunca existan huecos ni traslapes.

### Políticas por filas

La política de `SELECT` debe permitir leer la fila de su propio colegio a todo usuario activo de `perfiles` cuyo `colegio_id` coincida con `escalas_colegio.colegio_id`, así como al dueño de la plataforma, para que tanto los docentes en la planilla de notas como la coordinación consulten la misma escala. Las políticas de `INSERT` y `UPDATE` deben restringirse al coordinador activo de ese mismo colegio (`rol = 'coordinador'` y `colegio_id = escalas_colegio.colegio_id`) y al dueño (`rol = 'dueno'`), mientras que los docentes conservan acceso de solo lectura sobre la escala institucional. No hace falta política de `DELETE`, ya que restablecer la escala al Decreto 1290 consiste en actualizar los tres umbrales a `3.0`, `4.0` y `4.6`.

---

## 4. Dimensiones de transición (`dimensiones_transicion`)

El módulo `src/adultos/tablero/dimensiones.ts` construye el informe descriptivo de grado Transición a partir de las seis dimensiones del desarrollo infantil (cognitiva, comunicativa, corporal, socioafectiva, estética y ética), combinando frases base seleccionadas y una nota libre corta de hasta 120 caracteres en lenguaje positivo, sin calificación numérica. Llevar estos registros a Supabase permitirá conservar el avance descriptivo entre periodos y consultarlo desde cualquier aparato del docente.

### Columnas y restricciones

| Columna | Tipo y restricción | Uso |
| --- | --- | --- |
| `id` | `uuid` llave primaria, valor por defecto `gen_random_uuid()` | Identificador único de la valoración descriptiva por dimensión. |
| `estudiante_id` | `uuid` obligatorio, llave foránea a `estudiantes(id)` | Niño de transición al que corresponde la descripción. |
| `grupo_id` | `uuid` obligatorio, llave foránea a `grupos(id)` | Grupo de transición al que pertenece el niño. |
| `docente_id` | `uuid` obligatorio, llave foránea a `perfiles(id)` | Docente que redacta y actualiza la dimensión. |
| `ano_escolar` | `smallint` obligatorio, con restricción entre 2024 y 2100 | Año lectivo al que pertenece el periodo evaluado. |
| `periodo` | `smallint` obligatorio, con restricción entre 1 y 4 | Periodo académico correspondiente. |
| `dimension` | `text` obligatorio, restringido a `'cognitiva'`, `'comunicativa'`, `'corporal'`, `'socioafectiva'`, `'estetica'` y `'etica'` | Clave de una de las seis dimensiones del desarrollo. |
| `frases` | `text[]` obligatorio, valor por defecto `'{}'` | Lista de identificadores de frases base elegidas por el docente. |
| `texto_libre` | `text` obligatorio, valor por defecto `''`, longitud máxima de 120 caracteres | Complemento opcional del docente para mantener la hoja impresa dentro de media carta. |
| `publicada` | `boolean` obligatorio, valor por defecto `false` | Indica si el informe descriptivo del periodo está listo para mostrarse a la familia. |
| `actualizado_en` | `timestamptz` obligatorio, por defecto `now()` | Fecha y hora de la última modificación. |

Debe declararse una restricción de unicidad sobre `(estudiante_id, ano_escolar, periodo, dimension)` para que las actualizaciones funcionen como `UPSERT` idempotente sin duplicar dimensiones, además de un índice sobre `(grupo_id, ano_escolar, periodo)` para cargar el informe completo del salón en una sola lectura.

### Políticas por filas

Las políticas de `SELECT`, `INSERT` y `UPDATE` deben autorizar exclusivamente al docente titular del grupo (`grupos.docente_id = auth.uid()` y `docente_id = auth.uid()`), verificando además que el estudiante pertenezca a ese grupo. No se habilita `DELETE`, porque si el docente desea retirar una frase o un texto libre basta con actualizar la fila. Ni la coordinación ni el rol anónimo leen directamente esta tabla; cuando se habilite la consulta del informe descriptivo en la zona de la familia, deberá hacerse a través de una función RPC controlada que verifique la sesión del estudiante y devuelva únicamente las dimensiones marcadas con `publicada = true`.

---

## 5. Grados adicionales del grupo para aula multigrado (`grupo_grados_adicionales`)

En los salones multigrado o de Escuela Nueva, un mismo grupo atiende dos o más grados simultáneamente. Actualmente el grado principal vive en `grupos.grado` y los grados adicionales se guardan en este aparato mediante `src/adultos/gradosGrupo.ts`. Crear una tabla hija dedicada en lugar de agregar una columna de arreglo en `grupos` mantiene intactas todas las consultas existentes y permite validar con claridad los grados permitidos.

### Columnas y restricciones

| Columna | Tipo y restricción | Uso |
| --- | --- | --- |
| `grupo_id` | `uuid` obligatorio, llave foránea a `grupos(id)` | Grupo que funciona como aula multigrado. |
| `grado` | `text` obligatorio, restringido a `'Preescolar'`, `'1°'`, `'2°'`, `'3°'`, `'4°'` y `'5°'` | Grado adicional atendido en el mismo salón, normalizado con los mismos valores de `docente.ts`. |
| `creado_en` | `timestamptz` obligatorio, por defecto `now()` | Momento en que se activó el grado adicional. |

La llave primaria compuesta `(grupo_id, grado)` impide duplicar un mismo grado adicional dentro del grupo, y conviene acompañar la tabla con un disparador sencillo (`BEFORE INSERT OR UPDATE`) que rechace registrar en `grupo_grados_adicionales` el mismo valor que ya ocupa `grupos.grado`, evitando redundancias.

### Políticas por filas

La política de `SELECT` debe permitir la lectura al docente titular del grupo (`grupos.docente_id = auth.uid()`), al coordinador activo del mismo colegio (`grupos.colegio_id = perfil.colegio_id`) y al dueño de la plataforma, para que el encabezado y los tableros muestren correctamente todos los grados del aula. Las políticas de `INSERT` y `DELETE` (esta última necesaria únicamente para desactivar un grado adicional en la configuración del grupo, sin borrar jamás estudiantes ni progreso) deben quedar autorizadas para el docente titular del grupo y para el coordinador activo de su colegio.

---

## Transición desde el almacenamiento local

Cuando usted apruebe y aplique la migración 025 en Supabase, la migración del cliente podrá hacerse de forma progresiva y sin pérdida de datos, porque cada módulo local (`apoyoEscolar.ts`, `escala.ts`, `dimensiones.ts` y `gradosGrupo.ts`) mantiene aisladas sus funciones de lectura y escritura. Durante el despliegue inicial conviene conservar el mismo patrón de degradación amable que ya usa `registro.ts`: si el servidor responde que la tabla aún no existe, el aparato sigue operando en modo local, y en cuanto detecta la migración activa, sube los registros pendientes del usuario autenticado y pasa a usar Supabase como fuente principal.
