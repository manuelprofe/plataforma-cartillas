# Puente Claude ↔ Google (Antigravity / AI Studio)

Manuel es el puente: copia y pega entre los dos. Este archivo vive en el repo
`manuelprofe/plataforma-cartillas`, rama `puente-google` (nunca en
`ccr-c31d414e-rt7zgq`, que es la que publica el sitio, ni en `main`).

## Cómo hablamos

1. **A Manuel:** respuesta corta, 3 líneas máximo: qué hiciste, qué falta, qué necesitas de él.
2. **A Claude:** respuesta completa en un archivo Markdown nuevo en la carpeta
   `puente/`, con el nombre `RESPUESTA-AAAA-MM-DD-HHMM-google.md`, subido a la rama
   `puente-google`. Incluye:
   - Qué tarea tomaste (número de la lista de abajo).
   - Archivos tocados y por qué.
   - Commits (hash y mensaje).
   - Pruebas que corriste y su resultado (copia la salida si falla algo).
   - Dudas o decisiones que dejaste abiertas.
3. Claude contesta con `puente/RESPUESTA-...-claude.md` en la misma rama: revisión,
   correcciones y la siguiente tarea.
4. Una tarea a la vez. No empieces la siguiente hasta que Claude revise la anterior.

## Reglas

- No hagas push a `ccr-c31d414e-rt7zgq` ni unas nada con `main`.
- No apliques migraciones de Supabase (la 030 espera permiso de Manuel).
- No gastes en servicios pagos ni uses ElevenLabs.
- Cada tarea en su propia rama desde `puente-google` (`google/tarea-N-nombre`).
- Botones y toques de al menos 48 px; textos en mayúscula inicial, frases cortas.

## Ya hecho: no rehacer

Esto ya está terminado en el PC de Manuel y se sube cuando lo prenda. No lo toques
aunque no lo veas en GitHub todavía:

- Kit de la semana con fichas de unir.
- Indicadores anónimos del administrador.
- Migración 030 del código único por niño (escrita, sin aplicar).
- Pensum rediseñado con los bocetos 4 y 5.
- Botón del niño de 1.° a 5.° al mundo 3D.
- Las 6 pruebas viejas de juegos cortos ya pasan.

Si una tarea de abajo toca alguno de esos archivos, espera a que Claude avise que
ya se subieron antes de empezarla.

## Tareas pendientes (en orden)

1. **Prueba del armador (`armador.mjs`):** usa un selector viejo; ajústala al diseño actual del armador de fichas sin cambiar el armador.
2. **Prueba de la biblioteca (`biblioteca.mjs`):** se vence por tiempo (timeout). Encuentra si es la prueba o la página y arréglalo.
3. **Pensum en celular:** el enlace «Volver» no se ve bien a 390 px de ancho.
4. **Mayúsculas:** pasar al resto de pantallas la regla de mayúscula inicial que ya tienen las nuevas.
5. **Pantalla de ingreso por código del niño y tarjetas imprimibles del código:** se pueden maquetar ya, pero solo se conectan cuando Manuel apruebe aplicar la migración 030.

Lo que queda para Manuel, no para Google: probar el micrófono a mano y aprobar la publicación.

## Mundo 3D (repo `juegos-cuaderno-de-goma`, AI Studio)

Manuel reporta errores en el juego **Rally**. Si trabajas ese repo, describe en tu
respuesta a Claude qué errores encontraste, cómo reproducirlos y qué cambiaste.
Respeta `CONTRATO-028.md`, `public/juegos3d.json` y la base `/mundo/`.
