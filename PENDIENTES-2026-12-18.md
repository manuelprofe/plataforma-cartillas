# Pendientes del 18 de diciembre de 2026

Todo lo de esta sesión está en commits locales de la rama `ccr-c31d414e-rt7zgq`; no se publicó nada, no se unió con `main`, no se aplicó ninguna migración y no se gastó dinero.

## Qué quedó hecho
| Tarea | Commits y ramas |
|---|---|
| Kit de la semana y fichas de unir | `542d560` en `tarea-kit`, unida en local |
| Indicadores anónimos (031) | `cd3933d` en `tarea-indicadores`, unida en local |
| Código único por niño (migración 030, 111 comprobaciones, sin aplicar) | `08b5814` en `tarea-codigo`, unida en local; paso 35 en `supabase/PASOS-MANUEL.md` |
| Bocetos del Pensum | `tarea-pruebas`, unida en local |
| Pensum rediseñado (bocetos 4 y 5) y mayúsculas | `32baf57`, `f5fd650`; prueba `pensum.mjs` |
| Pruebas viejas al día (escoger, mundos, plataformas, contar-ordenar, saltar, goma) | `ff9fcbe` |
| Cartillas de 1.° a 5.° sin juegos cortos, Proyectar sin letra cortada y escáner de respuestas montadas | `c6e81d7`; pruebas `cartillas-sin-juegos.mjs` y `juegos-solapes.mjs` |
| Cierre en `CONTINUAR.md` | `ca6fcd5` |

Pruebas que pasan: kit-semana, fichas, fichas-hoja, uso-anonimo, prueba_031 (44), prueba_030 (111), pensum, escoger, mundos, plataformas, contar-ordenar, saltar, goma, rutas, puente-3d y cartillas-sin-juegos. El escáner recorrió 107 juegos cortos a 360 y 1366 px sin hallar respuestas montadas.

## Qué falta
1. **Código único:** la pantalla de ingreso por código y las tarjetas, después de que Manuel aplique la 030 y apruebe el párrafo de privacidad sobre iniciales y código.
2. **`armador.mjs`:** sigue fallando por un selector viejo («Armar mi planeación»).
3. **`biblioteca.mjs`:** dio un error de tiempo de espera; falta ver si es del Pensum nuevo o ya fallaba.
4. **Pensum a 390 px:** no se ve el enlace de volver a «Biblioteca», aunque la prueba de toque pasó.
5. **Micrófono (di-brilla):** se prueba a mano; el navegador sin pantalla se cae.
6. **Mayúsculas:** regla de Manuel (primera palabra de cada oración o párrafo), aplicada solo al Pensum; falta revisar el resto de la plataforma.
7. **Docente con 1.° a 5.°:** el cambio de `cargarPaquete` solo lo cubre `tsc`; la prueba no llegó a pedir el paquete.
8. **Publicar:** pedir permiso a Manuel y hacer `git push origin ccr-c31d414e-rt7zgq`.

## Desde dónde sigue la próxima sesión
- Repo `C:\Users\Admin\Documents\plataforma-cartillas`, rama `ccr-c31d414e-rt7zgq`, con todo guardado.
- Pruebas: `npm run build` y luego `PUERTO=43xx node scripts/pruebas/<prueba>.mjs`. Hay un Postgres huérfano en el puerto 54329 (de `wt-registro`); para la base usar `PUERTO_BD=543xx`.
- La otra sesión «Plataforma cartillas pendientes» pidió no unir ramas a medias: avisarle de lo unido.
- Sin hacer por decisión de Manuel: correo de Supabase y colegio Testeadores; sin ElevenLabs ni migraciones.
