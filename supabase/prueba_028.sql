-- Prueba local de las migraciones 027 (Artística) y 028 (tareas con juegos 3D).
-- Uso, desde la raíz del repositorio: node herramientas/prueba_bd.mjs supabase/prueba_028.sql
\set ON_ERROR_STOP on

create schema auth;
create schema extensions;
do $$ begin create role anon nologin; exception when duplicate_object then null; end $$;
do $$ begin create role authenticated nologin; exception when duplicate_object then null; end $$;
do $$ begin create role supabase_auth_admin nologin; exception when duplicate_object then null; end $$;
create table auth.users (
  id uuid primary key default gen_random_uuid(),
  email text,
  email_confirmed_at timestamptz
);
create function auth.uid() returns uuid language sql stable as
$$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth, extensions to anon, authenticated;
grant execute on function auth.uid() to anon, authenticated;
-- Supabase da estos privilegios por defecto; la seguridad real son las políticas.
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant all on sequences to anon, authenticated;
grant usage on schema public to anon, authenticated;

\i supabase/esquema.sql
\i supabase/migraciones/002-esqueleto.sql
\i supabase/migraciones/002-esqueleto.sql
\i supabase/migraciones/003-ajustes.sql
\i supabase/migraciones/003-ajustes.sql
\i supabase/migraciones/004-multicartilla.sql
\i supabase/migraciones/004-multicartilla.sql
\i supabase/migraciones/005-cartilla-del-grupo.sql
\i supabase/migraciones/005-cartilla-del-grupo.sql
\i supabase/migraciones/008-identidad-colegio.sql
\i supabase/migraciones/008-identidad-colegio.sql
\i supabase/migraciones/014-mis-creaciones.sql
\i supabase/migraciones/014-mis-creaciones.sql
\i supabase/migraciones/015-entregas-planeacion.sql
\i supabase/migraciones/015-entregas-planeacion.sql
\i supabase/migraciones/016-tareas-y-materias.sql
\i supabase/migraciones/016-tareas-y-materias.sql
\i supabase/migraciones/019-nada-se-borra.sql
\i supabase/migraciones/019-nada-se-borra.sql
\i supabase/migraciones/020-cortar-aparatos.sql
\i supabase/migraciones/020-cortar-aparatos.sql
\i supabase/migraciones/021-mi-dia-y-buzon.sql
\i supabase/migraciones/021-mi-dia-y-buzon.sql
\i supabase/migraciones/022-panel-hoy.sql
\i supabase/migraciones/022-panel-hoy.sql
\i supabase/migraciones/023-mision-saltar.sql
\i supabase/migraciones/023-mision-saltar.sql
\i supabase/migraciones/024-asistencia-notas-tareas-juego-chat.sql
\i supabase/migraciones/024-asistencia-notas-tareas-juego-chat.sql
\i supabase/migraciones/025-refuerzo-y-ajustes-razonables.sql
\i supabase/migraciones/025-refuerzo-y-ajustes-razonables.sql
\i supabase/migraciones/027-cartillas-artistica.sql
\i supabase/migraciones/027-cartillas-artistica.sql
\i supabase/migraciones/028-tareas-juegos-3d.sql
\i supabase/migraciones/028-tareas-juegos-3d.sql
-- coordinador; el dueño; tres aparatos anónimos; dos adultos que llegan por invitación.
insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-0000-0000-0000000000a1', 'uno@x.co', now()),
  ('00000000-0000-0000-0000-0000000000a2', 'dos@x.co', now()),
  ('00000000-0000-0000-0000-0000000000a3', 'coord@x.co', now()),
  ('00000000-0000-0000-0000-0000000000a4', 'coord2@x.co', now()),
  ('00000000-0000-0000-0000-0000000000a5', 'tres@x.co', now()),
  ('00000000-0000-0000-0000-0000000000d0', 'dueno@x.co', now()),
  ('00000000-0000-0000-0000-0000000000b1', null, null),
  ('00000000-0000-0000-0000-0000000000b2', null, null),
  ('00000000-0000-0000-0000-0000000000b3', null, null),
  ('00000000-0000-0000-0000-0000000000b4', null, null),
  ('00000000-0000-0000-0000-0000000000b5', null, null),
  ('00000000-0000-0000-0000-0000000000b6', null, null),
  ('00000000-0000-0000-0000-0000000000b7', null, null),
  ('00000000-0000-0000-0000-0000000000b8', null, null),
  ('00000000-0000-0000-0000-0000000000c1', 'nueva@x.co', now()),
  ('00000000-0000-0000-0000-0000000000c2', 'sinconfirmar@x.co', null);
insert into colegios (id, nombre) values
  ('10000000-0000-0000-0000-000000000001', 'Colegio Uno'),
  ('10000000-0000-0000-0000-000000000002', 'Colegio Dos');
insert into perfiles (id, colegio_id, rol, nombre, correo) values
  ('00000000-0000-0000-0000-0000000000a1', '10000000-0000-0000-0000-000000000001', 'docente', 'Docente Uno', 'uno@x.co'),
  ('00000000-0000-0000-0000-0000000000a5', '10000000-0000-0000-0000-000000000001', 'docente', 'Docente Tres', 'tres@x.co'),
  ('00000000-0000-0000-0000-0000000000a2', '10000000-0000-0000-0000-000000000002', 'docente', 'Docente Dos', 'dos@x.co'),
  ('00000000-0000-0000-0000-0000000000a3', '10000000-0000-0000-0000-000000000001', 'coordinador', 'Coordinador Uno', 'coord@x.co'),
  ('00000000-0000-0000-0000-0000000000a4', '10000000-0000-0000-0000-000000000002', 'coordinador', 'Coordinador Dos', 'coord2@x.co'),
  ('00000000-0000-0000-0000-0000000000d0', null, 'dueno', 'Dueño', 'dueno@x.co');
-- Docente Uno y Docente Dos llegaron por invitación (aceptada); Docente Tres se creó por fuera.
insert into invitaciones (correo, nombre, rol, colegio_id, aceptada) values
  ('uno@x.co', 'Docente Uno', 'docente', '10000000-0000-0000-0000-000000000001', now()),
  ('dos@x.co', 'Docente Dos', 'docente', '10000000-0000-0000-0000-000000000002', now());

create function pg_temp.soy(u text) returns void language sql as
$$ select set_config('request.jwt.claim.sub', u, false) $$;
create function pg_temp.verificar(ok boolean, que text) returns void language plpgsql as
$$ begin if ok is not true then raise exception 'FALLA: %', que; end if; raise notice 'ok: %', que; end $$;
create function pg_temp.debe_fallar(sentencia text, que text) returns void language plpgsql as
$$ begin
  begin execute sentencia; exception when others then raise notice 'ok: % (%)', que, sqlerrm; return; end;
  raise exception 'FALLA: % no fue rechazado', que;
end $$;

create temp table t (clave text primary key, valor text);
grant all on t to authenticated, anon;
-- Mensaje de error de una sentencia (o null si no falla).
create function pg_temp.mensaje(sentencia text) returns text language plpgsql as
$$ begin execute sentencia; return null; exception when others then return sqlerrm; end $$;
-- Vence la espera del PIN de un niño (como si pasara el tiempo). Se llama sin rol simulado.
create function pg_temp.pasar_espera(e text) returns void language sql as
$$ update estudiantes_pin set bloqueado_hasta = now() - interval '1 second' where estudiante_id = e::uuid $$;
create function pg_temp.v(k text) returns text language sql as $$ select valor from t where clave = k $$;

-- Las misiones del paquete las cargó la migración.
select pg_temp.verificar((select count(*) from misiones where cartilla_id = 'ingles-3') >= 17, 'la migración carga las misiones del paquete');

set role authenticated;

-- ------------------------------------------------ El dueño habilita la cartilla y deja invitaciones
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
insert into cartilla_versiones (cartilla_id, version) values ('ingles-3', '2027.1');
insert into colegio_cartillas values ('10000000-0000-0000-0000-000000000001', 'ingles-3', '2027.1');
select invitar('profe@x.co', 'Profe del dueño', 'docente', '10000000-0000-0000-0000-000000000001');
select invitar('jefe@x.co', 'Jefe', 'coordinador', '10000000-0000-0000-0000-000000000001');

-- ------------------------------------------------ Docente Uno arma su grupo
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
with g as (select * from crear_grupo('Tercero A', '3')) insert into t select 'grupo1', id::text from g union all select 'codigo1_api', codigo from g;
select pg_temp.verificar(pg_temp.v('codigo1_api') is not null, 'crear_grupo sí devuelve el código al docente del grupo');
insert into t select 'codigo1', codigo from mis_codigos() where grupo_id = pg_temp.v('grupo1')::uuid;
select pg_temp.debe_fallar('select codigo from grupos', 'ni el docente lee grupos.codigo directo (usa mis_codigos)');
select pg_temp.debe_fallar('select * from lista_grupo(''AAAAA'')', 'una sesión de adulto no usa lista_grupo');
insert into t select 'ana', crear_estudiante(pg_temp.v('grupo1')::uuid, 'Ana', '123', 'tavi')::text;
insert into t select 'luis', crear_estudiante(pg_temp.v('grupo1')::uuid, 'Luis', '456', 'mika')::text;
insert into t select 'n' || i, crear_estudiante(pg_temp.v('grupo1')::uuid, 'Niño ' || i, '111', 'bruno')::text from generate_series(3, 5) i;
select pg_temp.verificar((select count(*) from estudiantes) = 5, 'docente ve a sus 5 estudiantes');

-- ------------------------------------------------ 027: Artística entra sin publicar
reset role;
select pg_temp.verificar((select count(*) from cartillas where id like 'artistica-%') = 6, '027: entran las 6 cartillas de Artística');
select pg_temp.verificar((select count(*) from cartillas where id like 'artistica-%' and publicada) = 0, '027: ninguna queda publicada');

-- ------------------------------------------------ 028: el docente deja la tarea
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
insert into t select 'tarea', asignar_tarea_juego3d(pg_temp.v('grupo1')::uuid, 'Contando en el cafetal',
  '{"motor":"juego3d","juegoId":"mision:transicion-n2-mat-numeros-1-al-10","parametros":{"desde":1,"hasta":6,"retos":4},"mensaje":"A jugar"}', hoy_co())::text;
select pg_temp.verificar(pg_temp.v('tarea') is not null, '028: el docente deja una tarea 3D');
select pg_temp.verificar(contenido_tarea_valido('{"motor":"memoria","items":["sol"]}'), '028: las tareas de juego anteriores siguen siendo válidas');
select pg_temp.debe_fallar(format('select asignar_tarea_juego3d(%L, ''x'', ''{"motor":"juego3d","juegoId":"otra:cosa"}'')', pg_temp.v('grupo1')), '028: juegoId con forma inválida');
select pg_temp.debe_fallar(format('select asignar_tarea_juego3d(%L, ''x'', ''{"motor":"juego3d","juegoId":"mision:abc","nino":"Ana"}'')', pg_temp.v('grupo1')), '028: llaves de más en el contenido');
select pg_temp.debe_fallar(format('select asignar_tarea_juego3d(%L, ''x'', ''{"motor":"juego3d","juegoId":"mision:abc"}'', hoy_co() - 1)', pg_temp.v('grupo1')), '028: fecha pasada');
select pg_temp.debe_fallar(format('select * from tareas_3d_pendientes(%L)', pg_temp.v('ana')), '028: el docente no usa la función del niño');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.debe_fallar(format('select asignar_tarea_juego3d(%L, ''x'', ''{"motor":"juego3d","juegoId":"mision:abc"}'')', pg_temp.v('grupo1')), '028: otro docente no deja tareas en grupo ajeno');

-- ------------------------------------------------ 028: el niño la ve, la hace y el docente ve el resultado
reset role;
update estudiantes set autorizacion = hoy_co() where grupo_id = pg_temp.v('grupo1')::uuid;
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.debe_fallar(format('select * from tareas_3d_pendientes(%L)', pg_temp.v('ana')), '028: un aparato sin el niño no ve tareas');
select pg_temp.verificar(entrar_estudiante(pg_temp.v('codigo1'), pg_temp.v('ana')::uuid, '123') = 'ok', 'Ana entra en su aparato');
select pg_temp.verificar((select juego_id || ' ' || (parametros ->> 'hasta') || ' ' || mensaje from tareas_3d_pendientes(pg_temp.v('ana')::uuid)) = 'mision:transicion-n2-mat-numeros-1-al-10 6 A jugar', '028: Ana ve su tarea con juego, parámetros y mensaje');
select pg_temp.debe_fallar(format('select * from tareas_3d_pendientes(%L)', pg_temp.v('luis')), '028: el aparato de Ana no ve las tareas de Luis');
select pg_temp.debe_fallar(format('select registrar_resultado_tarea3d(%L, %L, 2, 4)', pg_temp.v('tarea'), pg_temp.v('luis')), '028: Ana no registra por Luis');
select pg_temp.debe_fallar(format('select registrar_resultado_tarea3d(%L, %L, 5, 4)', pg_temp.v('tarea'), pg_temp.v('ana')), '028: más aciertos que total');
select registrar_resultado_tarea3d(pg_temp.v('tarea')::uuid, pg_temp.v('ana')::uuid, 3, 4);
select registrar_resultado_tarea3d(pg_temp.v('tarea')::uuid, pg_temp.v('ana')::uuid, 1, 4);
select pg_temp.verificar((select count(*) from tareas_3d_pendientes(pg_temp.v('ana')::uuid)) = 0, '028: hecha, deja de estar pendiente');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.verificar((select aciertos = 3 and total = 4 and veces = 2 from tareas_resultados where tarea_id = pg_temp.v('tarea')::uuid), '028: el docente ve el mejor resultado y las veces');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
select pg_temp.verificar((select count(*) from tareas_resultados) = 0, '028: otro colegio no ve resultados');
reset role;
set role anon;
select pg_temp.debe_fallar(format('select * from tareas_3d_pendientes(%L)', pg_temp.v('ana')), '028: sin sesión no hay tareas');
reset role;
