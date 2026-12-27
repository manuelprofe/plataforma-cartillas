# Pasos en Supabase (los hace Manuel; la clave secreta nunca pasa por el chat)

Proyecto: https://supabase.com/dashboard → proyecto `jpwwmzfhbdnzsvwuciqa`. Hacerlos en orden.

1. **SQL Editor** → New query → pegar todo `supabase/migraciones/002-esqueleto.sql` → Run.
   Debe terminar sin error (se puede volver a correr sin daño).
2. **Authentication → Users → Add user → Create new user**: su correo y contraseña, marcando
   "Auto Confirm User". Tiene que ser **antes del paso 5**.
3. **SQL Editor**: darse el rol de dueño (correo en minúsculas):
   ```sql
   insert into perfiles (id, rol, nombre, correo)
   select id, 'dueno', 'Manuel Vega', email from auth.users where email = 'su-correo@ejemplo.com';
   ```
   Debe decir "1 row". Si dice 0, el correo no coincide con el del paso 2.
4. **SQL Editor**: registrar la versión de la cartilla:
   ```sql
   insert into cartilla_versiones values ('ingles-3', '2027.1', now(), null);
   ```
   (Habilitarla para un colegio se hará desde la pantalla del dueño en la tanda 7.)
5. **Authentication → Hooks** → "Before User Created" → tipo Postgres → función
   `public.antes_de_crear_usuario` → activar. "Allow new users to sign up" queda **encendido**
   (si se apaga, los niños no pueden entrar: usan sesiones anónimas).
6. **Authentication → Sign In / Providers → Email**: comprobar que **"Confirm email" está activado**.
   Es lo que impide que alguien use un correo invitado que no es suyo.
7. **Edge Functions → Deploy a new function → Via Editor**: nombre `invitar`, pegar
   `supabase/funciones/invitar/index.ts`, dejar "Verify JWT" activado → Deploy.
8. **Authentication → URL Configuration**: Site URL `https://cuadernodegoma.pages.dev`;
   en Redirect URLs agregar `https://cuadernodegoma.pages.dev/adultos/**`.
9. **Authentication → Email Templates**: pasar al español "Invite user" y "Reset password". Los textos
   listos para pegar (con el asunto en la primera línea) están en `supabase/correos/`: `invitar.html`,
   `recuperar.html` y `confirmar.html` ("Confirm signup").
10. **Authentication → SMTP Settings**: configurar un correo propio (el de Supabase envía muy pocos
    por hora). Puede esperar hasta antes del piloto.
11. Solo si Netlify construye el sitio: en Netlify, variables `VITE_SUPABASE_URL` y
    `VITE_SUPABASE_CLAVE_PUBLICA` (valores en `.env.example`).

## Migración 004 (varias cartillas)

12. **SQL Editor** → New query → pegar todo `supabase/migraciones/004-multicartilla.sql` → Run.
    Debe terminar sin error (se puede volver a correr sin daño). Hacerlo **antes** de publicar en
    Netlify la versión que la usa: la app nueva manda un dato que la base vieja no conoce.
13. Comprobarla con esta consulta; debe dar `true`:
    ```sql
    select bool_and(cartilla_id = 'ingles-3') from grupos;
    ```
    (Si no hay grupos todavía, da vacío: también está bien.) Si algún día se vuelve a pegar la
    002, pegar después la 004 otra vez.

## Migración 005 (cambiar la cartilla de un grupo)

14. **SQL Editor** → New query → pegar todo `supabase/migraciones/005-cartilla-del-grupo.sql` → Run.
    Debe decir "Success". Sin ella, el coordinador no puede pasar un grupo a otra cartilla (solo
    hace falta cuando un colegio tenga más de una cartilla habilitada).

## Migración 009 (catálogo completo de cartillas)

15. **SQL Editor** → New query → pegar todo `supabase/migraciones/009-catalogo-cartillas.sql` → Run.
    Da de alta las 17 cartillas nuevas (matemáticas, español e inglés de transición a 5.°) **sin
    publicar**. No las publique todavía desde el modo dueño: se publican cuando su territorio 1 sea
    jugable. Comprobarla con `select count(*) from cartillas;` (debe dar 18).

## Migración 010 (misiones de matemáticas de transición)

16. **SQL Editor** → New query → pegar todo `supabase/migraciones/010-misiones-matematicas-0.sql` → Run.
    Deja en la base las 18 misiones de la página 1 de Cuadrito (transición), para que el progreso de
    los niños se guarde cuando la cartilla se publique. No la publica.

## Migración 011 (misiones de español de transición)

17. **SQL Editor** → New query → pegar todo `supabase/migraciones/011-misiones-espanol-0.sql` → Run.
    Igual que la 010, para la página 1 de Renglón (transición). No la publica.

## Migración 012 (misiones de inglés de transición)

18. **SQL Editor** → New query → pegar todo `supabase/migraciones/012-misiones-ingles-0.sql` → Run.
    Igual que la 010, para la página 1 de Postal (inglés de transición). No la publica.

## Migración 013 (cuento nuevo de español de transición)

19. **SQL Editor** → New query → pegar todo `supabase/migraciones/013-misiones-espanol-0-cuentos.sql` → Run.
    Suma la misión del cuento "La lluvia llega" a la biblioteca de Renglón. No publica la cartilla.

## Migración 014 (planeaciones y juegos del docente en su cuenta)

20. **SQL Editor** → New query → pegar todo `supabase/migraciones/014-mis-creaciones.sql` → Run.
    Debe terminar mostrando `creaciones = 0`. Crea la tabla donde quedan las planeaciones del
    armador y los juegos que arma cada docente, para verlos en el celular y en el computador. Solo
    el docente ve las suyas. Sin ella todo sigue funcionando, pero solo en el aparato donde se crearon.

## Migración 015 (entregar la planeación al coordinador)

21. **SQL Editor** → New query → pegar todo `supabase/migraciones/015-entregas-planeacion.sql` → Run.
    Debe terminar mostrando `entregas = 0`. Con ella el docente toca "Entregar" en su planeación y el
    coordinador de su colegio la revisa en la pestaña Planeaciones (revisada o con ajustes y un comentario).

## Migración 016 (tareas del grupo y puerta de materias)

22. **SQL Editor** → New query → pegar todo `supabase/migraciones/016-tareas-y-materias.sql` → Run.
    Debe terminar mostrando `tareas = 0`. Con ella el docente deja un juego de tarea a su grupo
    (panel "Tareas para casa" del grupo, o "Dejar de tarea" en la Sala de juegos) y ve quién ya lo
    jugó; el niño lo ve con una mochila al entrar. Si el colegio tiene varias cartillas del mismo
    grado publicadas, el niño elige la materia al entrar. Sin ella todo sigue igual.

## Migración 017 (juegos del periodo 2 de transición)

23. **SQL Editor** → New query → pegar todo `supabase/migraciones/017-misiones-periodo-2-transicion.sql` → Run.
    Debe terminar mostrando `misiones_periodo_2 = 24`. Con ella la nube guarda el avance de los juegos
    del valle del río (periodo 2) de matemáticas y español de transición. Sin ella el niño igual
    juega y su avance queda en el aparato.

## Migración 018 (página 2 de inglés de transición)

24. **SQL Editor** → New query → pegar todo `supabase/migraciones/018-misiones-ingles-0-periodo-2.sql` → Run.
    Debe terminar mostrando `misiones_ingles_p2 = 19`. Con ella la nube guarda el avance de la página 2
    (el valle) de inglés de transición. Sin ella el niño igual juega y su avance queda en el aparato.

## Migración 019 (nada se borra)

25. **SQL Editor** → New query → pegar todo `supabase/migraciones/019-nada-se-borra.sql` → Run.
    Debe terminar mostrando `colegios_activos` igual a `colegios` (todos siguen activos). Con ella el
    administrador desactiva colegios en vez de borrarlos, y grupos y niños se archivan: sus datos
    quedan para los tableros. Desde la plataforma ya no se borran colegios, grupos ni niños.

Al terminar, avisar en el chat qué pasos quedaron hechos y si alguno dio error (copiar el mensaje).

## Migración 020 (cortar los celulares de un colegio desactivado o un grupo archivado)

26. **SQL Editor** → New query → pegar todo `supabase/migraciones/020-cortar-aparatos.sql` → Run.
    Probada en local (`supabase/prueba_local.sql`, 193 comprobaciones). Con ella, desactivar un colegio
    o archivar un grupo también corta a los celulares de niños que ya habían entrado; el avance queda.

## Migración 029 (registro de docentes por enlace; la 026 sigue reservada)

27. **SQL Editor** → New query → pegar todo `supabase/migraciones/029-registro-por-enlace.sql` → Run. Debe terminar
    mostrando `enlaces_registro = 0`. Va después de la 019 y no cambia nada de lo que ya funciona: amplía el gancho del
    paso 5 y la aceptación de invitaciones. Probada en local con `supabase/prueba_029.sql` (98 comprobaciones). Para
    deshacerla, al final del archivo están las sentencias que restauran las dos funciones y borran la tabla.
28. **Authentication → Hooks → Before User Created**: no hay que cambiar nada, porque sigue siendo
    `public.antes_de_crear_usuario` (la 029 la reemplaza por dentro). Solo comprobar que sigue activado.
29. **Authentication → URL Configuration**: la Redirect URL `https://cuadernodegoma.pages.dev/adultos/**` del paso 8 ya
    cubre `/adultos`, que es donde vuelve el correo de confirmación del registro. No hay que agregar otra.
30. **Authentication → Sign In / Providers → Email**: "Confirm email" debe seguir **activado** (paso 6). Sin eso, el
    docente entraría con un correo que no es suyo.
31. **Crear el colegio y su enlace** (con el sitio ya publicado con esta versión): entrar como dueño → Colegios → crear el
    colegio de prueba (o abrirlo) → tarjeta **Enlace de registro** → elegir duración y cupo → **Crear enlace** → **Copiar
    enlace** y compartirlo con los profes (por ejemplo por el grupo de WhatsApp). Cada profe abre el enlace, escribe nombre,
    correo y contraseña, acepta la política y confirma su correo; entra como docente de ese colegio. El coordinador del
    colegio ve la misma tarjeta y puede crear otro enlace o desactivar el vigente.
32. **Límite de correos (importante para la semana de pruebas)**: según la documentación de Supabase, el correo incorporado
    (sin SMTP propio) envía como máximo **2 correos por hora en todo el proyecto**. Cada registro por enlace manda un
    correo de confirmación, así que con varios profes a la vez el tercero en adelante verá "se pidieron muchos correos
    seguidos". **Sí afecta**: antes de compartir el enlace hay que configurar el SMTP propio del paso 10 (con SMTP propio el
    límite lo fija el proyecto y se puede subir en Authentication → Rate Limits). No se propone apagar la confirmación.

## Migración 031 (conteos de uso sin identificar a nadie)

Va después de la 019 y no depende de la 029 ni de la 030. **No la aplique antes de que usted y su abogado aprueben el
párrafo de `docs/legal/propuesta-politica-estadisticas.md` y se publique en la política**, porque desde ese momento la
plataforma puede empezar a contar (y aun aplicada, no cuenta nada hasta que se active `USO_ANONIMO_ACTIVO` en `src/uso/config.ts`).

33. **SQL Editor** → New query → pegar todo `supabase/migraciones/031-uso-anonimo.sql` → Run.
    Debe terminar mostrando `uso_anonimo` con `filas = 0`. Probada en local (`supabase/prueba_031.sql`, 44 comprobaciones).
    Guarda una sola fila por día, evento, cartilla, tema y opción, con un número que se suma: nada de usuario, colegio,
    grupo, niño, aparato, IP, hora ni texto libre. Solo el dueño lee, y las cifras menores de 5 salen como «menos de 5».
    Sin ella la plataforma sigue igual y el tablero de «Uso» del dueño avisa que falta aplicarla.
34. Para activar el conteo, después de aplicar la 031 y publicar la política: cambiar `ENCENDIDO` a `true`
    en `src/uso/config.ts` y publicar. Para apagarlo en cualquier momento basta ponerlo en `false`.

## Migración 030 (código único por niño; reemplaza al borrador 026)

Va después de la 025. **No la aplique antes de aprobar el párrafo de privacidad sobre iniciales y código** (ver
`docs/plan/coordinacion/2026-12-17-pendientes.md`); con nombres inventados se puede probar sin problema.

35. **HECHO (Manuel, 21 dic 2026): no volver a correrla.** **SQL Editor** → New query → pegar todo `supabase/migraciones/030-codigo-unico-por-nino.sql` → Run. Es idempotente y no
    borra ni reescribe datos. Probada en local con `supabase/prueba_030.sql` (111 comprobaciones). La pantalla de
    ingreso por código y las tarjetas se hacen ahora que la 030 está aplicada.

## Migración 032 (el código del niño, al azar: SIGLA-XXXX)

Corrige el diseño de la 030 con lo que decidió Manuel el 21 dic 2026: el código ya no lleva grado, grupo ni iniciales,
y el docente no escribe nada. Queda `SNJ-7K4P`: la sigla del colegio y 4 símbolos al azar sin vocales (21 símbolos,
194.481 códigos por colegio), con una lista de bloqueo de groserías y abreviaturas. **HECHO (Manuel, 21 dic 2026): ya está aplicada, no volver a correrla.** Falta fijar la sigla de cada colegio (paso 37).

36. **HECHO (Manuel, 21 dic 2026).** Antes de correrla se decidía la sigla de cada colegio (3 letras, sin I, L ni O, única). No hay que borrar nada.
    **SQL Editor** → New query → pegar todo `supabase/migraciones/032-codigo-del-nino-al-azar.sql` → Run. Es idempotente
    y no toca los códigos que ya existan. Probada en local con `supabase/prueba_032.sql` (41 comprobaciones).
37. **Fijar la sigla de cada colegio** (una sola vez; después no se cambia porque queda impresa en las tarjetas). Desde la
    plataforma, con tu sesión de dueño: al crear un colegio nuevo ahora se pide la sigla, y en la ficha de cada colegio
    ya existente aparece «Sigla de los códigos» con el campo para fijarla. Si otro colegio ya la usa, el mensaje lo dice.
38. **Dar código a los niños**: el docente abre «Imprimir QR y PIN» del grupo y toca «Dar código a N niños» (llama a
    `asignar_codigos_grupo`). Cada tarjeta sale con el QR del niño (`/t/SNJ-7K4P`) y su código. En la tarjeta de un solo
    niño hay «Renovar la tarjeta» (código y PIN nuevos; cierra sus sesiones en otros celulares).

Sin probar contra tu Supabase real (solo con Postgres local): el paso 36 en tu base, fijar siglas y dar códigos con tu sesión real, y el ingreso con el QR de
la tarjeta (`/t/SNJ-7K4P`), que necesita tu proyecto y un celular.

## Migración 033 (los datos de cada niño, solo para quien trabaja con él) — APLICADA el 26 dic 2026 (Manuel la autorizó; comprobación final: 0)

Salió de la auditoría del 24 dic 2026 (`AUDITORIA-2026-12-24.md`). Hace cuatro cosas: el dueño de la plataforma deja de leer
notas, asistencia, excusas, resultados de tareas y chat de cada niño (los ven el docente del grupo y el coordinador del
colegio); el coordinador puede asignar grupos a un docente que se registró por enlace; el ánimo del día solo se guarda con
fecha de hoy o de los últimos 31 días; y se quita un permiso de borrado masivo que nadie usa. No borra ni cambia datos.

39. Si la aprueba: **SQL Editor** → New query → pegar todo `supabase/migraciones/033-datos-del-nino-y-docentes-por-enlace.sql`
    → Run. Es idempotente. Probada en local con `supabase/prueba_033.sql` (13 comprobaciones) y con las pruebas 024 a 032
    corridas encima, todas bien.
