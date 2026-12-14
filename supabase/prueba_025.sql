-- Prueba local de la migración 025 (refuerzo, PIAR, escala institucional, dimensiones de
-- transición y grados adicionales multigrado).
-- Uso (sobre una base vacía, desde la raíz del repositorio):
--   node herramientas/prueba_bd.mjs supabase/prueba_025.sql
-- o:
--   psql -v ON_ERROR_STOP=1 -f supabase/prueba_025.sql
-- Aplica esquema.sql, después cada migración dos veces (incluida la 025 para comprobar
-- idempotencia) y verifica restricciones, disparador y seguridad por filas con roles simulados.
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

insert into auth.users (id, email, email_confirmed_at) values
  ('00000000-0000-0000-0000-0000000000a1', 'uno@x.co', now()),
  ('00000000-0000-0000-0000-0000000000a2', 'dos@x.co', now()),
  ('00000000-0000-0000-0000-0000000000a3', 'coord@x.co', now()),
  ('00000000-0000-0000-0000-0000000000a4', 'coord2@x.co', now()),
  ('00000000-0000-0000-0000-0000000000a5', 'tres@x.co', now()),
  ('00000000-0000-0000-0000-0000000000d0', 'dueno@x.co', now()),
  ('00000000-0000-0000-0000-0000000000b1', null, null),
  ('00000000-0000-0000-0000-0000000000b2', null, null);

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

insert into invitaciones (correo, nombre, rol, colegio_id, aceptada) values
  ('uno@x.co', 'Docente Uno', 'docente', '10000000-0000-0000-0000-000000000001', now()),
  ('tres@x.co', 'Docente Tres', 'docente', '10000000-0000-0000-0000-000000000001', now()),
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
create function pg_temp.v(k text) returns text language sql as $$ select valor from t where clave = k $$;

set role authenticated;

-- ------------------------------------------------ Preparación: cartilla, grupos y niños
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
insert into cartilla_versiones (cartilla_id, version) values ('ingles-3', '2027.1');
insert into colegio_cartillas values ('10000000-0000-0000-0000-000000000001', 'ingles-3', '2027.1');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
with g as (select * from crear_grupo('Tercero A', '3°'))
insert into t select 'grupo1', id::text from g union all select 'codigo1', codigo from g;
with g as (select * from crear_grupo('Transición A', 'Preescolar'))
insert into t select 'grupo1b', id::text from g;
insert into t select 'ana', crear_estudiante(pg_temp.v('grupo1')::uuid, 'Ana', '123', 'tavi')::text;
insert into t select 'sofia', crear_estudiante(pg_temp.v('grupo1b')::uuid, 'Sofía', '456', 'mika')::text;

select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
with g as (select * from crear_grupo('Cuarto A', '4'))
insert into t select 'grupo3', id::text from g;
insert into t select 'mateo', crear_estudiante(pg_temp.v('grupo3')::uuid, 'Mateo', '789', 'bruno')::text;

-- Ana entra en el aparato anónimo b1 (tiene rol authenticated pero sin fila en perfiles).
reset role;
update estudiantes set autorizacion = hoy_co() where id = pg_temp.v('ana')::uuid;
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar(entrar_estudiante(pg_temp.v('codigo1'), pg_temp.v('ana')::uuid, '123') = 'ok', 'Ana entra en aparato anónimo');

-- ------------------------------------------------ 1. Refuerzos y recuperación
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
with r as (
  insert into refuerzos_recuperacion
    (estudiante_id, grupo_id, docente_id, materia, periodo, que_reforzar, actividad_apoyo, fecha_compromiso)
  values
    (pg_temp.v('ana')::uuid, pg_temp.v('grupo1')::uuid, '00000000-0000-0000-0000-0000000000a1',
     'Matemáticas', 1, 'Sumas llevando de dos cifras', 'Guía de 6 ejercicios con material concreto', hoy_co() + 7)
  returning id
)
insert into t select 'ref1', id::text from r;
select pg_temp.verificar((select count(*) from refuerzos_recuperacion where estado = 'pendiente') = 1,
  'docente titular crea y lee su refuerzo');

update refuerzos_recuperacion set estado = 'en_curso', actualizado_en = now()
 where id = pg_temp.v('ref1')::uuid;
select pg_temp.verificar((select estado from refuerzos_recuperacion where id = pg_temp.v('ref1')::uuid) = 'en_curso',
  'docente titular actualiza el estado del refuerzo');

-- Restricciones y protección contra cruce o movimiento entre grupos.
select pg_temp.debe_fallar(
  format($$insert into refuerzos_recuperacion (estudiante_id, grupo_id, docente_id, materia, periodo, que_reforzar, actividad_apoyo, fecha_compromiso, estado)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', 'Matemáticas', 1, 'x', 'y', hoy_co(), 'borrado')$$,
    pg_temp.v('ana'), pg_temp.v('grupo1')),
  'refuerzo rechaza estado inválido');
select pg_temp.debe_fallar(
  format($$insert into refuerzos_recuperacion (estudiante_id, grupo_id, docente_id, materia, periodo, que_reforzar, actividad_apoyo, fecha_compromiso)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', 'Matemáticas', 5, 'x', 'y', hoy_co())$$,
    pg_temp.v('ana'), pg_temp.v('grupo1')),
  'refuerzo rechaza periodo fuera de 1..4');
select pg_temp.debe_fallar(
  format($$insert into refuerzos_recuperacion (estudiante_id, grupo_id, docente_id, materia, periodo, que_reforzar, actividad_apoyo, fecha_compromiso)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', '   ', 1, 'x', 'y', hoy_co())$$,
    pg_temp.v('ana'), pg_temp.v('grupo1')),
  'refuerzo rechaza materia vacía');
select pg_temp.debe_fallar(
  format($$insert into refuerzos_recuperacion (estudiante_id, grupo_id, docente_id, materia, periodo, que_reforzar, actividad_apoyo, fecha_compromiso)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', 'Matemáticas', 1, 'x', 'y', hoy_co())$$,
    pg_temp.v('ana'), pg_temp.v('grupo1b')),
  'docente no puede registrar refuerzo cruzando niño y grupo');
select pg_temp.debe_fallar(
  format($$update refuerzos_recuperacion set estudiante_id = %L where id = %L$$,
    pg_temp.v('sofia'), pg_temp.v('ref1')),
  'docente no puede mover un refuerzo a un niño de otro grupo suyo');
select pg_temp.debe_fallar(
  format($$update refuerzos_recuperacion set estudiante_id = %L, grupo_id = %L where id = %L$$,
    pg_temp.v('sofia'), pg_temp.v('grupo1b'), pg_temp.v('ref1')),
  'docente no puede reasignar un refuerzo cambiando niño y grupo');
select pg_temp.debe_fallar(
  format($$update refuerzos_recuperacion set estudiante_id = %L, grupo_id = %L where id = %L$$,
    pg_temp.v('mateo'), pg_temp.v('grupo3'), pg_temp.v('ref1')),
  'docente no puede mover un refuerzo a un niño de otro docente');
select pg_temp.debe_fallar(
  format($$delete from refuerzos_recuperacion where id = %L$$, pg_temp.v('ref1')),
  'ni el docente titular puede borrar refuerzos');

-- Otro docente (mismo colegio), otro colegio, coordinador, dueño y aparato anónimo no ven ni escriben refuerzos.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.verificar((select count(*) from refuerzos_recuperacion) = 0, 'otro docente no lee refuerzos ajenos');
select pg_temp.debe_fallar(
  format($$insert into refuerzos_recuperacion (estudiante_id, grupo_id, docente_id, materia, periodo, que_reforzar, actividad_apoyo, fecha_compromiso)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a5', 'Inglés', 1, 'x', 'y', hoy_co())$$,
    pg_temp.v('ana'), pg_temp.v('grupo1')),
  'otro docente no inserta refuerzos en grupo ajeno');
with u as (
  update refuerzos_recuperacion set estado = 'superado' where id = pg_temp.v('ref1')::uuid returning 1
)
select pg_temp.verificar((select count(*) = 0 from u), 'otro docente no actualiza refuerzos ajenos');
select pg_temp.debe_fallar(format($$delete from refuerzos_recuperacion where id = %L$$, pg_temp.v('ref1')),
  'otro docente no borra refuerzos');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar((select count(*) from refuerzos_recuperacion) = 0, 'el coordinador no lee refuerzos');
select pg_temp.debe_fallar(
  format($$insert into refuerzos_recuperacion (estudiante_id, grupo_id, docente_id, materia, periodo, que_reforzar, actividad_apoyo, fecha_compromiso)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a3', 'Inglés', 1, 'x', 'y', hoy_co())$$,
    pg_temp.v('ana'), pg_temp.v('grupo1')),
  'el coordinador no escribe refuerzos');

select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.verificar((select count(*) from refuerzos_recuperacion) = 0, 'el dueño no lee refuerzos');

select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select count(*) from refuerzos_recuperacion) = 0, 'aparato anónimo no lee refuerzos');
select pg_temp.debe_fallar(
  format($$insert into refuerzos_recuperacion (estudiante_id, grupo_id, docente_id, materia, periodo, que_reforzar, actividad_apoyo, fecha_compromiso)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', 'Inglés', 1, 'x', 'y', hoy_co())$$,
    pg_temp.v('ana'), pg_temp.v('grupo1')),
  'aparato anónimo no escribe refuerzos');

-- ------------------------------------------------ 2. Ajustes razonables (PIAR)
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
with p as (
  insert into ajustes_piar (estudiante_id, docente_id, barrera, apoyo)
  values (pg_temp.v('ana')::uuid, '00000000-0000-0000-0000-0000000000a1',
          'Se distrae con instrucciones largas en el tablero',
          'Dividir la consigna en dos pasos breves con apoyo visual')
  returning id
)
insert into t select 'piar1', id::text from p;
select pg_temp.verificar((select count(*) from ajustes_piar where activo) = 1,
  'docente titular crea y lee su ajuste PIAR');

update ajustes_piar set activo = false, actualizado_en = now() where id = pg_temp.v('piar1')::uuid;
select pg_temp.verificar((select not activo from ajustes_piar where id = pg_temp.v('piar1')::uuid),
  'docente titular desactiva su ajuste PIAR sin borrarlo');

select pg_temp.debe_fallar(
  format($$insert into ajustes_piar (estudiante_id, docente_id, barrera, apoyo)
    values (%L, '00000000-0000-0000-0000-0000000000a1', '', 'Apoyo válido')$$,
    pg_temp.v('ana')),
  'PIAR rechaza barrera vacía');
select pg_temp.debe_fallar(
  format($$insert into ajustes_piar (estudiante_id, docente_id, barrera, apoyo)
    values (%L, '00000000-0000-0000-0000-0000000000a1', 'Barrera válida', repeat('a', 141))$$,
    pg_temp.v('ana')),
  'PIAR rechaza apoyo mayor a 140 caracteres');
select pg_temp.debe_fallar(
  format($$insert into ajustes_piar (estudiante_id, docente_id, barrera, apoyo)
    values (%L, '00000000-0000-0000-0000-0000000000a1', 'Barrera', 'Apoyo')$$,
    pg_temp.v('mateo')),
  'docente no puede insertar PIAR para estudiante de otro grupo');
select pg_temp.debe_fallar(
  format($$update ajustes_piar set estudiante_id = %L where id = %L$$,
    pg_temp.v('sofia'), pg_temp.v('piar1')),
  'docente no puede mover un PIAR a un estudiante de otro grupo suyo');
select pg_temp.debe_fallar(
  format($$update ajustes_piar set estudiante_id = %L where id = %L$$,
    pg_temp.v('mateo'), pg_temp.v('piar1')),
  'docente no puede mover un PIAR a un estudiante de otro docente');
select pg_temp.debe_fallar(
  format($$delete from ajustes_piar where id = %L$$, pg_temp.v('piar1')),
  'ni el docente titular puede borrar PIAR');

-- Otro docente, otro colegio, coordinador, dueño y aparato anónimo: cero acceso a PIAR.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.verificar((select count(*) from ajustes_piar) = 0, 'otro docente no lee PIAR ajeno');
select pg_temp.debe_fallar(
  format($$insert into ajustes_piar (estudiante_id, docente_id, barrera, apoyo)
    values (%L, '00000000-0000-0000-0000-0000000000a5', 'x', 'y')$$, pg_temp.v('ana')),
  'otro docente no inserta PIAR ajeno');
with u as (
  update ajustes_piar set activo = true where id = pg_temp.v('piar1')::uuid returning 1
)
select pg_temp.verificar((select count(*) = 0 from u), 'otro docente no actualiza PIAR ajeno');
select pg_temp.debe_fallar(format($$delete from ajustes_piar where id = %L$$, pg_temp.v('piar1')),
  'otro docente no borra PIAR');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
select pg_temp.verificar((select count(*) from ajustes_piar) = 0, 'docente de otro colegio no lee PIAR');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar((select count(*) from ajustes_piar) = 0, 'coordinador no lee PIAR');
select pg_temp.debe_fallar(
  format($$insert into ajustes_piar (estudiante_id, docente_id, barrera, apoyo)
    values (%L, '00000000-0000-0000-0000-0000000000a3', 'x', 'y')$$, pg_temp.v('ana')),
  'coordinador no escribe PIAR');

select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.verificar((select count(*) from ajustes_piar) = 0, 'dueño no lee PIAR');

select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select count(*) from ajustes_piar) = 0, 'aparato anónimo no lee PIAR');
select pg_temp.debe_fallar(
  format($$insert into ajustes_piar (estudiante_id, docente_id, barrera, apoyo)
    values (%L, '00000000-0000-0000-0000-0000000000a1', 'x', 'y')$$, pg_temp.v('ana')),
  'aparato anónimo no escribe PIAR');

-- ------------------------------------------------ 3. Escala institucional por colegio
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
insert into escalas_colegio (colegio_id, min_basico, min_alto, min_superior, actualizado_por)
values ('10000000-0000-0000-0000-000000000001', 3.2, 4.1, 4.7, '00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar((select min_basico from escalas_colegio where colegio_id = '10000000-0000-0000-0000-000000000001') = 3.2,
  'coordinador crea la escala de su colegio');

-- Restricciones de escala rechazan cortes malos.
select pg_temp.debe_fallar(
  $$update escalas_colegio set min_basico = 1.0 where colegio_id = '10000000-0000-0000-0000-000000000001'$$,
  'escala rechaza min_basico <= 1.0');
select pg_temp.debe_fallar(
  $$update escalas_colegio set min_basico = 4.1, min_alto = 4.1 where colegio_id = '10000000-0000-0000-0000-000000000001'$$,
  'escala rechaza min_basico >= min_alto');
select pg_temp.debe_fallar(
  $$update escalas_colegio set min_alto = 4.7, min_superior = 4.7 where colegio_id = '10000000-0000-0000-0000-000000000001'$$,
  'escala rechaza min_alto >= min_superior');
select pg_temp.debe_fallar(
  $$update escalas_colegio set min_superior = 5.1 where colegio_id = '10000000-0000-0000-0000-000000000001'$$,
  'escala rechaza min_superior > 5.0');

update escalas_colegio set min_basico = 3.0, min_alto = 4.0, min_superior = 4.6, actualizado_en = now()
 where colegio_id = '10000000-0000-0000-0000-000000000001';
select pg_temp.verificar((select min_superior from escalas_colegio where colegio_id = '10000000-0000-0000-0000-000000000001') = 4.6,
  'coordinador actualiza la escala de su colegio');
select pg_temp.debe_fallar(
  $$insert into escalas_colegio (colegio_id) values ('10000000-0000-0000-0000-000000000002')$$,
  'coordinador no crea escala en otro colegio');
select pg_temp.debe_fallar(
  $$delete from escalas_colegio where colegio_id = '10000000-0000-0000-0000-000000000001'$$,
  'coordinador no borra la escala');

-- Docente del mismo colegio lee la escala, pero no la edita.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.verificar((select count(*) from escalas_colegio) = 1, 'docente lee la escala de su colegio');
with u as (
  update escalas_colegio set min_basico = 2.5 where colegio_id = '10000000-0000-0000-0000-000000000001' returning 1
)
select pg_temp.verificar((select count(*) = 0 from u), 'docente no actualiza la escala institucional');
select pg_temp.debe_fallar(
  $$insert into escalas_colegio (colegio_id) values ('10000000-0000-0000-0000-000000000002')$$,
  'docente no crea escalas');

-- Otro colegio y aparato anónimo no ven la escala de Colegio Uno.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a4');
select pg_temp.verificar((select count(*) from escalas_colegio) = 0, 'coordinador de otro colegio no ve escala ajena');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select count(*) from escalas_colegio) = 0, 'aparato anónimo no ve escalas');

-- Dueño sí ve y puede crear la escala de Colegio Dos.
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
insert into escalas_colegio (colegio_id, actualizado_por)
values ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000d0');
select pg_temp.verificar((select count(*) from escalas_colegio) = 2, 'dueño lee y configura escalas de colegios');

-- ------------------------------------------------ 4. Dimensiones de transición
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
with d as (
  insert into dimensiones_transicion
    (estudiante_id, grupo_id, docente_id, ano_escolar, periodo, dimension, frases, texto_libre)
  values
    (pg_temp.v('sofia')::uuid, pg_temp.v('grupo1b')::uuid, '00000000-0000-0000-0000-0000000000a1',
     2026, 1, 'cognitiva', array['cog_clasifica'], 'Clasifica figuras por color y tamaño')
  returning id
)
insert into t select 'dim1', id::text from d;
select pg_temp.verificar((select count(*) from dimensiones_transicion) = 1,
  'docente titular registra y lee dimensión de transición');

-- Upsert idempotente por (estudiante_id, ano_escolar, periodo, dimension).
insert into dimensiones_transicion
  (estudiante_id, grupo_id, docente_id, ano_escolar, periodo, dimension, frases, texto_libre, publicada)
values
  (pg_temp.v('sofia')::uuid, pg_temp.v('grupo1b')::uuid, '00000000-0000-0000-0000-0000000000a1',
   2026, 1, 'cognitiva', array['cog_clasifica', 'cog_cuenta'], 'Cuenta hasta diez con apoyo', true)
on conflict (estudiante_id, ano_escolar, periodo, dimension) do update
  set frases = excluded.frases, texto_libre = excluded.texto_libre,
      publicada = excluded.publicada, actualizado_en = now();
select pg_temp.verificar(
  (select count(*) from dimensiones_transicion) = 1
  and (select publicada and cardinality(frases) = 2 from dimensiones_transicion where id = pg_temp.v('dim1')::uuid),
  'upsert de dimensión actualiza sin duplicar');

-- Restricciones y protección contra mover fila a otro estudiante/grupo.
select pg_temp.debe_fallar(
  format($$insert into dimensiones_transicion (estudiante_id, grupo_id, docente_id, ano_escolar, periodo, dimension)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', 2026, 1, 'musical')$$,
    pg_temp.v('sofia'), pg_temp.v('grupo1b')),
  'dimensiones rechaza dimensión fuera de las 6 permitidas');
select pg_temp.debe_fallar(
  format($$insert into dimensiones_transicion (estudiante_id, grupo_id, docente_id, ano_escolar, periodo, dimension)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', 2020, 1, 'etica')$$,
    pg_temp.v('sofia'), pg_temp.v('grupo1b')),
  'dimensiones rechaza año escolar fuera de 2024..2100');
select pg_temp.debe_fallar(
  format($$insert into dimensiones_transicion (estudiante_id, grupo_id, docente_id, ano_escolar, periodo, dimension, texto_libre)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', 2026, 2, 'etica', repeat('a', 121))$$,
    pg_temp.v('sofia'), pg_temp.v('grupo1b')),
  'dimensiones rechaza texto_libre mayor a 120 caracteres');
select pg_temp.debe_fallar(
  format($$insert into dimensiones_transicion (estudiante_id, grupo_id, docente_id, ano_escolar, periodo, dimension)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', 2026, 1, 'corporal')$$,
    pg_temp.v('ana'), pg_temp.v('grupo1b')),
  'docente no puede insertar dimensión cruzando estudiante y grupo');
select pg_temp.debe_fallar(
  format($$update dimensiones_transicion set estudiante_id = %L where id = %L$$,
    pg_temp.v('ana'), pg_temp.v('dim1')),
  'docente no puede mover una dimensión a un niño de otro grupo');
select pg_temp.debe_fallar(
  format($$delete from dimensiones_transicion where id = %L$$, pg_temp.v('dim1')),
  'ni el docente titular puede borrar dimensiones');

-- Otro docente, coordinador, dueño y aparato anónimo no ven ni escriben dimensiones.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.verificar((select count(*) from dimensiones_transicion) = 0, 'otro docente no lee dimensiones ajenas');
select pg_temp.debe_fallar(
  format($$insert into dimensiones_transicion (estudiante_id, grupo_id, docente_id, ano_escolar, periodo, dimension)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a5', 2026, 2, 'etica')$$,
    pg_temp.v('sofia'), pg_temp.v('grupo1b')),
  'otro docente no escribe dimensiones en grupo ajeno');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar((select count(*) from dimensiones_transicion) = 0, 'coordinador no lee dimensiones');
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.verificar((select count(*) from dimensiones_transicion) = 0, 'dueño no lee dimensiones');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select count(*) from dimensiones_transicion) = 0, 'aparato anónimo no lee dimensiones');
select pg_temp.debe_fallar(
  format($$insert into dimensiones_transicion (estudiante_id, grupo_id, docente_id, ano_escolar, periodo, dimension)
    values (%L, %L, '00000000-0000-0000-0000-0000000000a1', 2026, 2, 'etica')$$,
    pg_temp.v('sofia'), pg_temp.v('grupo1b')),
  'aparato anónimo no escribe dimensiones');

-- ------------------------------------------------ 5. Grados adicionales (aula multigrado)
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
insert into grupo_grados_adicionales (grupo_id, grado) values (pg_temp.v('grupo1')::uuid, '4°');
select pg_temp.verificar((select count(*) from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid) = 1,
  'docente titular agrega y lee un grado adicional');

-- Restricciones y disparador contra grados inválidos, duplicados o iguales al grado principal.
select pg_temp.debe_fallar(
  format($$insert into grupo_grados_adicionales (grupo_id, grado) values (%L, '6°')$$, pg_temp.v('grupo1')),
  'grados adicionales rechaza grado fuera de Preescolar..5°');
select pg_temp.debe_fallar(
  format($$insert into grupo_grados_adicionales (grupo_id, grado) values (%L, '4')$$, pg_temp.v('grupo1')),
  'grados adicionales rechaza grado sin formato normalizado');
select pg_temp.debe_fallar(
  format($$insert into grupo_grados_adicionales (grupo_id, grado) values (%L, '4°')$$, pg_temp.v('grupo1')),
  'grados adicionales rechaza grado duplicado');
select pg_temp.debe_fallar(
  format($$insert into grupo_grados_adicionales (grupo_id, grado) values (%L, '3°')$$, pg_temp.v('grupo1')),
  'disparador rechaza grado adicional igual al grado principal (3°)');
select pg_temp.debe_fallar(
  format($$insert into grupo_grados_adicionales (grupo_id, grado) values (%L, 'Preescolar')$$, pg_temp.v('grupo1b')),
  'disparador rechaza grado adicional igual al grado principal (Preescolar)');

-- También detecta coincidencia cuando grupos.grado fue guardado sin símbolo ° ('4' vs '4°').
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.debe_fallar(
  format($$insert into grupo_grados_adicionales (grupo_id, grado) values (%L, '4°')$$, pg_temp.v('grupo3')),
  'disparador rechaza grado adicional equivalente al principal sin ° (4 vs 4°)');
select pg_temp.verificar((select count(*) from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid) = 0,
  'otro docente no lee grados adicionales ajenos');
select pg_temp.debe_fallar(
  format($$insert into grupo_grados_adicionales (grupo_id, grado) values (%L, '5°')$$, pg_temp.v('grupo1')),
  'otro docente no agrega grados adicionales en grupo ajeno');
with d as (
  delete from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid returning 1
)
select pg_temp.verificar((select count(*) = 0 from d), 'otro docente no borra grados adicionales ajenos');

-- Coordinador del mismo colegio puede leer, agregar y quitar grados adicionales.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar((select count(*) from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid) = 1,
  'coordinador lee grados adicionales de su colegio');
insert into grupo_grados_adicionales (grupo_id, grado) values (pg_temp.v('grupo1')::uuid, '5°');
delete from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid and grado = '5°';
select pg_temp.verificar((select count(*) from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid) = 1,
  'coordinador agrega y quita grados adicionales en su colegio');

-- Dueño lee pero no modifica grados adicionales.
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.verificar((select count(*) from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid) = 1,
  'dueño lee grados adicionales');
select pg_temp.debe_fallar(
  format($$insert into grupo_grados_adicionales (grupo_id, grado) values (%L, '2°')$$, pg_temp.v('grupo1')),
  'dueño no inserta grados adicionales');
with d as (
  delete from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid returning 1
)
select pg_temp.verificar((select count(*) = 0 from d), 'dueño no borra grados adicionales');

-- Aparato anónimo y otro colegio no ven ni escriben grados adicionales.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a4');
select pg_temp.verificar((select count(*) from grupo_grados_adicionales) = 0, 'coordinador de otro colegio no ve grados adicionales');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select count(*) from grupo_grados_adicionales) = 0, 'aparato anónimo no ve grados adicionales');
select pg_temp.debe_fallar(
  format($$insert into grupo_grados_adicionales (grupo_id, grado) values (%L, '2°')$$, pg_temp.v('grupo1')),
  'aparato anónimo no agrega grados adicionales');

-- Docente titular puede desactivar (borrar) su grado adicional.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
delete from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid and grado = '4°';
select pg_temp.verificar((select count(*) from grupo_grados_adicionales where grupo_id = pg_temp.v('grupo1')::uuid) = 0,
  'docente titular quita su grado adicional');

-- ------------------------------------------------ 6. Rol anon sin ningún acceso
reset role;
set role anon;
select pg_temp.debe_fallar('select * from refuerzos_recuperacion', 'anon no lee refuerzos_recuperacion');
select pg_temp.debe_fallar('select * from ajustes_piar', 'anon no lee ajustes_piar');
select pg_temp.debe_fallar('select * from escalas_colegio', 'anon no lee escalas_colegio');
select pg_temp.debe_fallar('select * from dimensiones_transicion', 'anon no lee dimensiones_transicion');
select pg_temp.debe_fallar('select * from grupo_grados_adicionales', 'anon no lee grupo_grados_adicionales');
select pg_temp.debe_fallar(
  format($$insert into ajustes_piar (estudiante_id, docente_id, barrera, apoyo)
    values (%L, '00000000-0000-0000-0000-0000000000a1', 'x', 'y')$$, pg_temp.v('ana')),
  'anon no escribe ajustes_piar');
select pg_temp.debe_fallar(
  $$insert into escalas_colegio (colegio_id) values ('10000000-0000-0000-0000-000000000001')$$,
  'anon no escribe escalas_colegio');
reset role;

\echo 'PRUEBA 025: TODAS PASARON'
