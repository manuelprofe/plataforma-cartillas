-- Prueba de la migración 033 en un Postgres local, después de TODAS las migraciones. Uso, desde la raíz:
--   node herramientas/prueba_bd.mjs supabase/prueba_033.sql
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

alter table auth.users add column if not exists raw_user_meta_data jsonb;
\i supabase/esquema.sql
\i supabase/migraciones/002-esqueleto.sql
\i supabase/migraciones/003-ajustes.sql
\i supabase/migraciones/004-multicartilla.sql
\i supabase/migraciones/005-cartilla-del-grupo.sql
\i supabase/migraciones/006-nombre-cuaderno-de-goma.sql
\i supabase/migraciones/007-calcomanias.sql
\i supabase/migraciones/008-identidad-colegio.sql
\i supabase/migraciones/009-catalogo-cartillas.sql
\i supabase/migraciones/010-misiones-matematicas-0.sql
\i supabase/migraciones/011-misiones-espanol-0.sql
\i supabase/migraciones/012-misiones-ingles-0.sql
\i supabase/migraciones/013-misiones-espanol-0-cuentos.sql
\i supabase/migraciones/014-mis-creaciones.sql
\i supabase/migraciones/015-entregas-planeacion.sql
\i supabase/migraciones/016-tareas-y-materias.sql
\i supabase/migraciones/017-misiones-periodo-2-transicion.sql
\i supabase/migraciones/018-misiones-ingles-0-periodo-2.sql
\i supabase/migraciones/019-nada-se-borra.sql
\i supabase/migraciones/020-cortar-aparatos.sql
\i supabase/migraciones/021-mi-dia-y-buzon.sql
\i supabase/migraciones/022-panel-hoy.sql
\i supabase/migraciones/023-mision-saltar.sql
\i supabase/migraciones/024-asistencia-notas-tareas-juego-chat.sql
\i supabase/migraciones/025-refuerzo-y-ajustes-razonables.sql
\i supabase/migraciones/027-cartillas-artistica.sql
\i supabase/migraciones/028-tareas-juegos-3d.sql
\i supabase/migraciones/029-registro-por-enlace.sql
\i supabase/migraciones/030-codigo-unico-por-nino.sql
\i supabase/migraciones/031-uso-anonimo.sql
\i supabase/migraciones/032-codigo-del-nino-al-azar.sql
\i supabase/migraciones/033-datos-del-nino-y-docentes-por-enlace.sql
\i supabase/migraciones/033-datos-del-nino-y-docentes-por-enlace.sql

insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@x.co', now()), ('00000000-0000-0000-0000-0000000000a2', 'b@x.co', now()),
  ('00000000-0000-0000-0000-0000000000a3', 'co@x.co', now()), ('00000000-0000-0000-0000-0000000000a4', 'co2@x.co', now()),
  ('00000000-0000-0000-0000-0000000000d0', 'du@x.co', now()), ('00000000-0000-0000-0000-0000000000b1', null, null);
insert into colegios (id, nombre) values ('10000000-0000-0000-0000-000000000001', 'Uno'), ('10000000-0000-0000-0000-000000000002', 'Dos');
insert into perfiles (id, colegio_id, rol, nombre, correo) values
  ('00000000-0000-0000-0000-0000000000a1', '10000000-0000-0000-0000-000000000001', 'docente', 'A', 'a@x.co'),
  ('00000000-0000-0000-0000-0000000000a3', '10000000-0000-0000-0000-000000000001', 'coordinador', 'Co', 'co@x.co'),
  ('00000000-0000-0000-0000-0000000000a4', '10000000-0000-0000-0000-000000000002', 'coordinador', 'Co2', 'co2@x.co'),
  ('00000000-0000-0000-0000-0000000000d0', null, 'dueno', 'D', 'du@x.co');
insert into grupos (id, colegio_id, docente_id, nombre, grado, codigo) values
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1', '3A', '3', 'ABCDE');
insert into estudiantes (id, grupo_id, apodo, avatar, autorizacion) values
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'Sofi', 'mika', current_date);
insert into sesiones_estudiante (usuario_id, estudiante_id) values ('00000000-0000-0000-0000-0000000000b1', '30000000-0000-0000-0000-000000000001');

create function pg_temp.soy(u text) returns void language sql as $$ select set_config('request.jwt.claim.sub', u, false) $$;
create function pg_temp.igual(que text, a bigint, b bigint) returns void language plpgsql as
$$ begin if a is distinct from b then raise exception 'FALLA %: % y se esperaba %', que, a, b; end if; raise notice 'ok: %', que; end $$;
create function pg_temp.niega(que text, orden text) returns void language plpgsql as
$$ begin begin execute orden; exception when others then raise notice 'ok: % (%)', que, sqlerrm; return; end; raise exception 'FALLA %: se permitió', que; end $$;
create function pg_temp.filas() returns bigint language sql as
$$ select (select count(*) from notas_periodo) + (select count(*) from asistencia) + (select count(*) from avisos_ausencia) + (select count(*) from chat_grupo) + (select count(*) from tareas_resultados) $$;

set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select guardar_notas('20000000-0000-0000-0000-000000000001', 1::smallint, 'ingles', '[{"estudiante":"30000000-0000-0000-0000-000000000001","valor":2.1,"observacion":"x"}]');
select guardar_asistencia('20000000-0000-0000-0000-000000000001', hoy_co(), '[{"estudiante":"30000000-0000-0000-0000-000000000001","estado":"ausente"}]');
select chat_enviar_docente('20000000-0000-0000-0000-000000000001', 'Mañana cartulina');
select asignar_tarea_juego('20000000-0000-0000-0000-000000000001', 'T', '{"motor":"escoger","items":[{"a":1}]}');
select registrar_animo('30000000-0000-0000-0000-000000000001', 'contento');
select pg_temp.niega('ánimo en 2099', $$select registrar_animo('30000000-0000-0000-0000-000000000001', 'contento', '2099-01-01')$$);
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select avisar_ausencia('30000000-0000-0000-0000-000000000001', null, 'cita médica');
select guardar_resultado_tarea('30000000-0000-0000-0000-000000000001', (select id from mis_tareas_juego('30000000-0000-0000-0000-000000000001')), 1::smallint, 1::smallint);
select pg_temp.igual('la familia no lee las tablas', pg_temp.filas(), 0);
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.igual('el docente lee lo de su grupo', pg_temp.filas(), 5);
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.igual('el coordinador del colegio lee', pg_temp.filas(), 5);
select pg_temp.soy('00000000-0000-0000-0000-0000000000a4');
select pg_temp.igual('el coordinador de otro colegio no', pg_temp.filas(), 0);
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.igual('el dueño ya no lee datos de cada niño', pg_temp.filas(), 0);
select pg_temp.igual('el dueño sigue viendo los grupos', (select count(id) from grupos), 1);
select pg_temp.igual('el dueño sigue con sus cifras', (select count(*) from cifras_grupos('10000000-0000-0000-0000-000000000001')), 1);
select pg_temp.niega('nadie vacía tablas', 'truncate notas_periodo');

-- Docente que entra por enlace.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
create temp table enl as select crear_enlace_registro(null, 30, 5) ->> 'codigo' as codigo;
reset role;
update auth.users set raw_user_meta_data = jsonb_build_object('codigo_registro', (select codigo from enl), 'nombre', 'Enlace') where id = '00000000-0000-0000-0000-0000000000a2';
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
select aceptar_invitacion();
select pg_temp.soy('00000000-0000-0000-0000-0000000000a4');
select pg_temp.niega('otro colegio no se lo asigna', $$select crear_grupo('9Z', '5', '00000000-0000-0000-0000-0000000000a2')$$);
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select crear_grupo('5A', '5', '00000000-0000-0000-0000-0000000000a2');
select pg_temp.igual('el coordinador le crea grupo al docente por enlace', (select count(id) from grupos where docente_id = '00000000-0000-0000-0000-0000000000a2'), 1);
update grupos set docente_id = '00000000-0000-0000-0000-0000000000a2' where id = '20000000-0000-0000-0000-000000000001';
select pg_temp.igual('y le pasa un grupo que ya existía', (select count(id) from grupos where docente_id = '00000000-0000-0000-0000-0000000000a2'), 2);
update perfiles set activo = false where id = '00000000-0000-0000-0000-0000000000a2';
select pg_temp.niega('a uno desactivado no', $$select crear_grupo('5B', '5', '00000000-0000-0000-0000-0000000000a2')$$);
reset role;
