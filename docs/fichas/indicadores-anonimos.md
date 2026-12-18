# Indicadores anónimos del administrador (migración 031)

Estado: construido en la rama `tarea-indicadores` y **apagado** (`USO_ANONIMO_ACTIVO = false` en `src/uso/config.ts`). Manuel aprobó los
indicadores el 17 de diciembre de 2026 con una condición: que la política de privacidad los cubra. La política publicada no menciona
estadísticas, así que solo se permiten **conteos sumados que no identifican a nadie**, y el párrafo para la política está en
`docs/legal/propuesta-politica-estadisticas.md` (pendiente de Manuel y su abogado).

## Qué se guarda y qué no

Una fila por **día, evento, cartilla, tema y opción**, con un número que se incrementa. El día lo pone el servidor. No hay usuario, colegio,
grupo, estudiante, aparato, sesión, IP, hora, texto libre ni identificador aleatorio. Solo acciones del docente en sus herramientas; nada del
niño ni de la familia, y nunca bitácora, PIAR, notas ni asistencia. Los eventos y opciones son una lista cerrada que valida la base
(`uso_evento_valido`) y que repite el cliente (`src/uso/tipos.ts`).

Límite honesto: la petición que sube el conteo lleva la sesión del docente (la base la necesita para comprobar que es docente), así que los
registros de red de Supabase podrían ver que alguien envió un lote; la tabla no guarda quién. Si Manuel quiere cerrar también ese hueco, habría
que enviar por una función sin sesión y se perdería la verificación de docente.

## Eventos

| Evento | Cartilla | Tema | Opción | Indicador |
|---|---|---|---|---|
| `ficha_dibujos_faltantes` | obligatoria | tema (forma `[a-z0-9_-]`) | — | Dibujos que faltan por tema |
| `juego_abierto` | obligatoria | — | `base`, `propio` | Demanda de juegos por cartilla |
| `sugerencia_regla` | opcional | `faltan_dibujos`, `ahorrar_tinta`, `dos_por_hoja`, `numeros_nuevos`, `copia_apoyo` | `aplicar`, `ignorar` | Sugerencias aplicadas o ignoradas |
| `ficha_embudo` | opcional | — | `abierta`, `descargada` | Fichas abiertas frente a descargadas |
| `ficha_descarga` | — | — | `ahorrar_tinta`, `dos_por_hoja`, `ambas`, `ninguna` | Ahorro de tinta y dos por hoja |
| `lamina_uso` | — | — | `con_internet`, `sin_internet` | Láminas sin internet |

No se hace la retención semanal de docentes (exige seguir a cada persona) ni el embudo por sesión.

## Puntos de conexión pendientes (se conectan al unir las ramas)

Esta rama no toca los archivos que editan otros agentes. Cada punto es una línea `contarUso(...)` con `import { contarUso } from '../uso';`
(ajustar la ruta relativa). Nunca se llama desde el área del niño ni de la familia. Las líneas de código de referencia son de la base de esta rama.

| Archivo | Función o lugar | Línea a agregar |
|---|---|---|
| `src/armador/fichas/ArmadorFichas.tsx` | `ArmadorFichas`, al montar con una ficha armada (`useEffect` de una sola vez) | `contarUso('ficha_embudo', { opcion: 'abierta', cartilla })` |
| `src/armador/fichas/ArmadorFichas.tsx` | `bajarPdf` (~l. 516), después de `descargarPdfFicha` | `contarUso('ficha_embudo', { opcion: 'descargada', cartilla })` y `contarUso('ficha_descarga', { opcion: opciones.ahorrarTinta ? (dosPorHoja ? 'ambas' : 'ahorrar_tinta') : (dosPorHoja ? 'dos_por_hoja' : 'ninguna') })` |
| `src/armador/fichas/ArmadorFichas.tsx` | el mismo gesto en la impresión directa (`prepararImpresion`, ~l. 497) | las mismas dos líneas |
| `src/armador/fichas/ArmadorFichas.tsx` | donde se detecta un dibujo faltante al generar la ficha (regla `faltan_dibujos` del motor) | `contarUso('ficha_dibujos_faltantes', { cartilla, tema: idTema })` |
| `src/armador/fichas/ArmadorFichas.tsx` | botones Aplicar e Ignorar de las sugerencias del motor PHVA (rama `phva-organico`) | `contarUso('sugerencia_regla', { tema: regla, opcion: 'aplicar' })` (o `'ignorar'`) |
| `src/sala/Jugar.tsx` | `Jugar`, cuando la cartilla carga (`setCartilla`, ~l. 30) | `contarUso('juego_abierto', { cartilla: cartillaId, opcion: 'base' })` |
| `src/sala/ArmarJuego.tsx` o `src/sala/Jugar.tsx` | al abrir un juego propio (`propios.ts`) | `contarUso('juego_abierto', { cartilla: cartillaId, opcion: 'propio' })` |
| `src/juegos/` (juegos proyectables, rama `phva-organico`) | al abrir un juego proyectable | `contarUso('juego_abierto', { cartilla, opcion: 'base' })` |
| `src/proyectar/Proyectar.tsx` | `Pieza` (~l. 438), cuando una lámina se muestra (`setEstado({ material... })`), con la lámina guía sin conexión de la rama de láminas | `contarUso('lamina_uso', { opcion: navigator.onLine ? 'con_internet' : 'sin_internet' })` |
| `src/adultos/Colegio.tsx`, `src/adultos/PanelTareas.tsx` | no hay indicador previsto | — |

Mientras `USO_ANONIMO_ACTIVO` sea `false`, todas estas líneas no hacen nada, así que se pueden unir antes de aprobar la política.

## Para activar

1. Manuel y su abogado aprueban el párrafo y se publica en `public/privacidad/index.html`.
2. Manuel aplica `supabase/migraciones/031-uso-anonimo.sql` (pasos 31 y 32 de `supabase/PASOS-MANUEL.md`).
3. Se cambia `ENCENDIDO` a `true` en `src/uso/config.ts` (de ahí sale `USO_ANONIMO_ACTIVO`).
El tablero está en `/plataforma/uso` (sección «Uso» de la zona del dueño).

## Pruebas

`supabase/prueba_031.sql` (44 comprobaciones; se corre con una copia de `herramientas/prueba_bd.mjs` en otro puerto) y
`scripts/pruebas/uso-anonimo.mjs`, que intercepta la red y falla si sale algún campo no permitido.
