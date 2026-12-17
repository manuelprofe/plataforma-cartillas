# Pruebas del panel por reescribir tras el rediseño (16 dic 2026)

El rediseño (E18, E20, E20b) cambió nombres y estructura del panel. Pasan: `docente`, `adultos`, `inicio-colegio`, `fichas` y la nueva `rediseno-humo` (cada pantalla carga, sin desborde ni errores, 390 y 1600 px).

Siguen con selectores de la pantalla vieja y hay que reescribirlas contra la nueva (las funciones existen; cambiaron las clases y los textos): `panel-hoy` (tarjetas KPI, Brújula y «consejo de Goma» ahora son «Tres tiempos de la clase» y widgets), `sala`, `biblioteca`, `calendario`, `informe`, `mi-dia`, `materiales`, `plan-grupo`, `tareas-docente`, `docente-cartillas` y `armador` (esta ya fallaba antes).

Cambios de nombre conocidos: «Crear mi primer grupo» → «Crea tu primer grupo»; «Imprimir el grupo» → «Imprimir informe»; «Proyectar» pasa a la hoja de «Abrir clase» (dos toques); el grupo se abre con «Abrir» y el formulario de crear grupo va en una hoja lateral.
