# Ficha: nada se borra (desactivar, archivar y descargar en Excel)

**Por qué:** los datos de uso y avance alimentan los tableros y los gráficos históricos con los que
el colegio y la plataforma toman decisiones. Si algo se borra, su historia desaparece de los
gráficos. Manuel (30 nov): "si se desactiva algo o se borra algo, igualmente los datos tienen que
quedar guardados". Eligió **desactivar** los colegios, no borrarlos.

**Qué hace:**

1. **Colegio: desactivar y reactivar** (administrador, en Colegios). Un colegio desactivado:
   - nadie de ese colegio entra (docentes y coordinador ven "Su colegio no está activo");
   - sus niños no pueden entrar con tarjeta (juegan sin tarjeta, sin guardar en la cuenta);
   - sus datos siguen y cuentan en el tablero del administrador, marcados "inactivo".
   - Se reactiva con un toque y todo vuelve como estaba.
2. **Grupo: archivar en vez de borrar** (docente, en su grupo; también el coordinador).
   - Sale de las listas del docente y de las tarjetas; los niños ya no entran con ese código.
   - Se ve en "Grupos archivados" con su avance de solo lectura e informe de periodo.
   - Se puede sacar del archivo.
3. **Niño: archivar en vez de retirar** (docente). Hoy "retirar" borra su progreso y calcomanías;
   pasa a archivarlo: sale del grupo, sus datos quedan para los gráficos e informes del periodo.
4. **Tableros:** cada tablero (docente, coordinador, administrador) tiene un interruptor
   "Solo lo activo / Todo, con lo archivado". Por defecto, solo lo activo.
5. **Descargar en Excel** en cada tablero: un archivo .xlsx con las mismas cifras de la pantalla
   (una hoja por tabla: por grupo, por tema, por semana). Sin nombres de niños en el del
   coordinador y del administrador; el docente sí ve los apodos de su grupo.
6. **Foto mensual del avance** (después, en una segunda migración): el primer día de cada mes la
   base guarda un resumen por colegio, grado y grupo (niños activos, misiones, días de práctica,
   calcomanías), para ver tendencias de un año a otro aunque cambien los grupos.

**Qué no hace:** no borra nada de forma definitiva desde la plataforma. Borrar de verdad (por
ejemplo, si una familia lo pide por la Ley 1581) se hace a mano en Supabase, con Manuel.

**Datos y base:** migración 019 (Manuel la corre):
- `colegios.activo boolean default true`; `grupos.archivado_en timestamptz`; `estudiantes.archivado_en timestamptz`.
- Funciones `desactivar_colegio`, `reactivar_colegio` (solo dueño), `archivar_grupo`,
  `desarchivar_grupo`, `archivar_estudiante` (su docente o el coordinador).
- Reglas de entrada: perfiles de un colegio inactivo no pasan `mi_perfil`; códigos de grupos
  archivados y niños archivados no entran.
- Se quitan los botones que borran (grupo y niño). Las tareas, planeaciones y juegos propios siguen
  pudiéndose quitar: son del docente, no datos de avance de los niños.
- El Excel no necesita migración (se arma en el navegador con lo que ya muestra el tablero).

**Cómo se comprueba:** pruebas con Supabase simulado: colegio inactivo no entra y reactivado sí;
grupo archivado no aparece en la lista ni deja entrar con su código y sí aparece en "Todo";
el Excel descarga y abre con las mismas cifras. A 390 px y en computador.
