# Pruebas del panel por reescribir tras el rediseño (16 dic 2026)

El rediseño (E18, E20, E20b) cambió nombres y estructura del panel. Pasan: `docente`, `adultos`, `inicio-colegio`, `fichas` y la nueva `rediseno-humo` (cada pantalla carga, sin desborde ni errores, 390 y 1600 px).

Siguen con selectores de la pantalla vieja y hay que reescribirlas contra la nueva (las funciones existen; cambiaron las clases y los textos): `panel-hoy` (tarjetas KPI, Brújula y «consejo de Goma» ahora son «Tres tiempos de la clase» y widgets), `sala`, `biblioteca`, `calendario`, `informe`, `mi-dia`, `materiales`, `plan-grupo`, `tareas-docente`, `docente-cartillas` y `armador` (esta ya fallaba antes).

Cambios de nombre conocidos: «Crear mi primer grupo» → «Crea tu primer grupo»; «Imprimir el grupo» → «Imprimir informe»; «Proyectar» pasa a la hoja de «Abrir clase» (dos toques); el grupo se abre con «Abrir» y el formulario de crear grupo va en una hoja lateral.


## Al día el 17 dic (noche)
Ya pasan: `panel-hoy`, `mi-dia`, `plan-grupo`, `calendario`, `docente`, `rutas`, `adultos` y `accesibilidad-adultos`. Siguen con selectores viejos: `sala` (busca `.sala-juego`, que ahora es de la pantalla de jugar), `biblioteca`, `informe`, `materiales`, `docente-cartillas`, `tareas-docente` y `armador`; y los juegos `saltar`, `goma`, `plataformas`, `contar-ordenar` y `escoger`.
Hallazgo: en celular (<1024 px) Mi mes no ofrece poner fecha a una planeación «Sin fecha» (solo está en la vista ancha).

## Al día el 23 dic
Las 14 que quedaban en la lista ya pasan: `sala`, `biblioteca`, `informe`, `materiales`, `docente-cartillas`, `tareas-docente`, `armador`, `calendario`, `panel-hoy`, `saltar`, `goma`, `plataformas`, `contar-ordenar` y `escoger`. El hallazgo de Mi mes en celular está resuelto: «Sin fecha» abre una hoja lateral y `calendario` lo comprueba a 390 px. `contar-ordenar` puede agotar la espera si corre junto con otras cuatro; sola pasa.
