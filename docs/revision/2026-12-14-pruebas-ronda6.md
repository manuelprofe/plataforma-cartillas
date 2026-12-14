# Pruebas que fallan desde la ronda 6 (`e92de9e`)

La ronda 6 de AI Studio movió botones de «Hoy», «Grupo» y «Más», y las pruebas de adultos todavía los buscaban en su lugar anterior.

| Prueba | Qué falla | Tipo | Estado |
| --- | --- | --- | --- |
| `docente.mjs` | Proyectar, dar calcomanías, «Salir», «Agregar niños» y los archivados | Cambio de lugar | Prueba al día, sin bajar exigencias |
| `docente.mjs` | El nombre del tema en «Hoy» medía 24 px de alto | Error real | Corregido en `hoy.css` |
| `docente.mjs` | «Hoy» ya no tiene acceso a un toque para imprimir la lista (`docs/diseno/esqueleto.md`) | Regresión real | **En rojo**, falta decidir |
| `panel-hoy.mjs` | La Brújula del profe es ahora un desplegable y la prueba busca el botón anterior | Cambio de lugar | Sin tocar |
| `adultos.mjs` | «Salir» pasó a vivir dentro de «Cuenta» | Cambio de lugar | Sin tocar |

`panel-hoy.mjs` y `adultos.mjs` se detienen en la primera espera agotada, así que puede haber más fallas detrás.

Las pruebas usan un puerto fijo (4319 en `scripts/pruebas/comun.mjs`) y aceptan un servidor que ya esté abierto, de modo que dos sesiones probando a la vez se mezclan los resultados.
