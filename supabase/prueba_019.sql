-- Prueba local de la migración 019 (psql -v ON_ERROR_STOP=1 -f supabase/prueba_019.sql sobre una base vacía).
-- Prueba del esquema y sus migraciones en un Postgres local, imitando lo mínimo de Supabase.
-- Uso (sobre una base vacía, desde la raíz del repositorio):
--   psql -v ON_ERROR_STOP=1 -f supabase/prueba_local.sql
-- Aplica esquema.sql, después cada migración dos veces (deben ser idempotentes) y comprueba
-- la seguridad por filas con roles simulados (docente, coordinador, dueño, sesiones anónimas).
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

-- Datos: dos colegios; en el uno, dos docentes y un coordinador; en el dos, un docente y un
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
select pg_temp.verificar(pg_temp.v('codigo1') ~ '^[A-Z2-9]{5}$', 'código de grupo de 5 caracteres');
select pg_temp.debe_fallar('select * from estudiantes_pin', 'los PIN no son legibles');
select pg_temp.debe_fallar(format('select crear_estudiante(%L, %L, %L, %L)', pg_temp.v('grupo1'), 'Mal', '111', 'Lumi Grande'), 'personaje con formato inválido');
-- Autorización: Ana, Luis y n3 tienen; n4 y n5 todavía no.
update estudiantes set autorizacion = hoy_co() where id in (pg_temp.v('ana')::uuid, pg_temp.v('luis')::uuid, pg_temp.v('n3')::uuid);
select pg_temp.verificar((select count(autorizacion) from estudiantes) = 3, 'docente marca 3 autorizaciones con fecha');
-- ---------------------------------------------------- 019
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select count(*) from lista_grupo(pg_temp.v('codigo1'))) = 3, '019: antes de archivar, 3 caras');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select archivar_estudiante(pg_temp.v('luis')::uuid);
select pg_temp.debe_fallar('delete from estudiantes where id = ''' || pg_temp.v('ana') || '''::uuid', '019: nadie borra niños');
select pg_temp.verificar((select count(*) from estudiantes where id = pg_temp.v('ana')::uuid) = 1, '019: Ana sigue');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select count(*) from lista_grupo(pg_temp.v('codigo1'))) = 2, '019: niño archivado no sale en las caras');
select pg_temp.verificar(entrar_estudiante(pg_temp.v('codigo1'), pg_temp.v('luis')::uuid, '456') = 'no-existe', '019: niño archivado no entra');
select pg_temp.verificar(entrar_estudiante(pg_temp.v('codigo1'), pg_temp.v('ana')::uuid, '123') = 'ok', '019: Ana entra');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
select pg_temp.debe_fallar('select archivar_grupo(''' || pg_temp.v('grupo1') || '''::uuid)', '019: docente de otro colegio no archiva el grupo');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select archivar_grupo(pg_temp.v('grupo1')::uuid);
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar((select count(*) from lista_grupo(pg_temp.v('codigo1'))) = 0, '019: grupo archivado por el coordinador no deja entrar');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.verificar((select count(*) from mis_codigos()) = 0, '019: el código del grupo archivado no se imprime');
select pg_temp.verificar((select count(*) from grupos where id = pg_temp.v('grupo1')::uuid and archivado_en is not null) = 1, '019: el docente aún ve su grupo archivado');
select archivar_grupo(pg_temp.v('grupo1')::uuid, false);
select archivar_estudiante(pg_temp.v('luis')::uuid, false);
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar((select count(*) from lista_grupo(pg_temp.v('codigo1'))) = 3, '019: sacados del archivo, vuelven las 3 caras');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.debe_fallar('select cambiar_colegio_activo(''10000000-0000-0000-0000-000000000001'', false)', '019: un docente no desactiva el colegio');
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select cambiar_colegio_activo('10000000-0000-0000-0000-000000000001', false);
select pg_temp.verificar((select count(*) from colegios) = 2, '019: el dueño sigue viendo los dos colegios');
select pg_temp.debe_fallar('delete from colegios where id = ''10000000-0000-0000-0000-000000000002''', '019: el dueño ya no borra colegios');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
select pg_temp.debe_fallar('delete from grupos', '019: nadie borra grupos');
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.verificar(mi_rol() is null and (mi_perfil()->>'activo')::boolean = false and (mi_perfil()->>'colegio_activo')::boolean = false, '019: docente de colegio inactivo no entra');
select pg_temp.verificar((select count(*) from grupos) = 0, '019: y no ve sus grupos');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar(mi_rol() is null, '019: el coordinador tampoco');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b3');
select pg_temp.verificar((select count(*) from lista_grupo(pg_temp.v('codigo1'))) = 0, '019: niños de colegio inactivo no entran');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
select pg_temp.verificar(mi_rol() = 'docente', '019: el otro colegio sigue igual');
reset role;
select pg_temp.verificar((select count(*) from progreso_misiones) >= 0 and (select count(*) from estudiantes) = 5, '019: ningún dato se borró');
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select cambiar_colegio_activo('10000000-0000-0000-0000-000000000001', true);
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.verificar(mi_rol() = 'docente' and (select count(*) from grupos) = 1, '019: reactivado, todo vuelve');
