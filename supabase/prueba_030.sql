-- Prueba local de la migración 030 (código único por niño, aparatos del salón, renovación de
-- tarjeta con PIN obligatorio y lectura de tarjetas por docente y coordinador).
-- Uso (sobre una base vacía, desde la raíz del repositorio):
--   node herramientas/prueba_bd.mjs supabase/prueba_030.sql
-- o:
--   psql -v ON_ERROR_STOP=1 -f supabase/prueba_030.sql
-- Aplica esquema.sql, después cada migración dos veces (incluida la 030 para comprobar
-- idempotencia) y verifica unicidad entre colegios, sigla exclusiva del dueño, permisos por rol
-- (incluidos códigos/tarjetas del coordinador sin abrir PIAR, bitácora ni PIN), límite de
-- intentos, no enumeración antes de acertar el PIN, aparatos del salón (1 h o 2 h), renovación
-- que exige PIN nuevo distinto y corta sesiones, y compatibilidad con el ingreso por código de grupo.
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
\i supabase/migraciones/030-codigo-unico-por-nino.sql
\i supabase/migraciones/030-codigo-unico-por-nino.sql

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
  ('00000000-0000-0000-0000-0000000000b5', null, null);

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
create function pg_temp.sin_lectura(tabla text, que text) returns void language plpgsql as
$$
declare
  n bigint;
begin
  begin
    execute format('select count(*) from %I', tabla) into n;
  exception when insufficient_privilege then
    raise notice 'ok: % (sin privilegio: %)', que, sqlerrm;
    return;
  end;
  if n <> 0 then
    raise exception 'FALLA: % (vio % filas)', que, n;
  end if;
  raise notice 'ok: % (0 filas)', que;
end
$$;
create function pg_temp.pasar_espera(e text) returns void language sql as
$$ update estudiantes_pin set bloqueado_hasta = now() - interval '1 second' where estudiante_id = e::uuid $$;

create temp table t (clave text primary key, valor text);
grant all on t to authenticated, anon;
create function pg_temp.v(k text) returns text language sql as $$ select valor from t where clave = k $$;

set role authenticated;

-- ------------------------------------------------ Preparación: cartilla, grupos y niños
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
insert into cartilla_versiones (cartilla_id, version) values ('ingles-3', '2027.1');
insert into colegio_cartillas values
  ('10000000-0000-0000-0000-000000000001', 'ingles-3', '2027.1'),
  ('10000000-0000-0000-0000-000000000002', 'ingles-3', '2027.1');

-- Docente Uno (Colegio Uno): grupo 301 y grupo 401.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
with g as (select * from crear_grupo('301', '3°'))
insert into t select 'grupo1', id::text from g union all select 'codigo1', codigo from g;
with g as (select * from crear_grupo('401', '4°'))
insert into t select 'grupo1_cuarto', id::text from g;
insert into t select 'ana', crear_estudiante(pg_temp.v('grupo1')::uuid, 'Ana', '123', 'tavi')::text;
insert into t select 'luis', crear_estudiante(pg_temp.v('grupo1')::uuid, 'Luis', '456', 'mika')::text;
insert into t select 'sara', crear_estudiante(pg_temp.v('grupo1')::uuid, 'Sara', '789', 'bruno')::text;
insert into t select 'sin_codigo', crear_estudiante(pg_temp.v('grupo1')::uuid, 'Nico', '321', 'tavi')::text;

-- Docente Dos (Colegio Dos): también tiene un grupo '301'.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
with g as (select * from crear_grupo('301', '3°'))
insert into t select 'grupo2', id::text from g union all select 'codigo2', codigo from g;
insert into t select 'mateo', crear_estudiante(pg_temp.v('grupo2')::uuid, 'Mateo', '111', 'mika')::text;

-- Docente Tres (Colegio Uno, otro grupo).
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
with g as (select * from crear_grupo('Cuarto B', '4°'))
insert into t select 'grupo3', id::text from g;

-- Autorizamos a los niños (excepto Sara, que queda sin autorización para probar rechazo silencioso).
reset role;
update estudiantes set autorizacion = hoy_co()
 where id in (pg_temp.v('ana')::uuid, pg_temp.v('luis')::uuid, pg_temp.v('sin_codigo')::uuid, pg_temp.v('mateo')::uuid);
set role authenticated;

-- ------------------------------------------------ 1. Unicidad entre colegios y validación de iniciales

-- Sin configurar sigla: ambos colegios ('Colegio Uno' y 'Colegio Dos') derivan el mismo prefijo
-- 'CEG' (evitando I, L, O); aun así, el índice único global impide repetir el código entre colegios.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
insert into t values ('cod_ana_0', asignar_codigo_estudiante(pg_temp.v('ana')::uuid, 'meva'));
select pg_temp.verificar(pg_temp.v('cod_ana_0') = 'CEG-301-MEVA',
  'sin sigla configurada deriva 3 letras sin caracteres confusos (CEG-301-MEVA)');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
insert into t values ('cod_mateo_0', asignar_codigo_estudiante(pg_temp.v('mateo')::uuid, 'MEVA'));
select pg_temp.verificar(pg_temp.v('cod_mateo_0') = 'CEG-301-MEVA2',
  'unicidad entre colegios: mismo prefijo, grupo e iniciales en otro colegio recibe sufijo 2');

-- Solo el dueño asigna la sigla de 3 letras (al crear el colegio o con configurar_sigla_colegio).
-- El coordinador ya no puede ponerla ni cambiarla.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.debe_fallar(
  $$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'SAN')$$,
  'coordinador no configura sigla de su propio colegio');
select pg_temp.debe_fallar(
  $$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000002', 'JBM')$$,
  'coordinador no configura sigla de otro colegio');
update colegios set sigla = 'ZZZ' where id = '10000000-0000-0000-0000-000000000001';
select pg_temp.verificar(
  (select sigla from colegios where id = '10000000-0000-0000-0000-000000000001') is null,
  'coordinador tampoco puede cambiar la sigla por update directo en colegios');

-- El dueño puede dar la sigla al crear un colegio y también configurarla en colegios existentes.
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
insert into colegios (id, nombre, sigla)
  values ('10000000-0000-0000-0000-000000000003', 'Colegio Tres', 'COL');
select pg_temp.verificar(
  (select sigla from colegios where id = '10000000-0000-0000-0000-000000000003') = 'COL',
  'dueño puede dar la sigla de 3 letras al crear el colegio');
select pg_temp.verificar(configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'san') = 'SAN',
  'dueño configura la sigla de 3 letras de Colegio Uno');
select pg_temp.debe_fallar(
  $$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'SA')$$,
  'sigla rechaza menos de 3 letras');
select pg_temp.debe_fallar(
  $$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'S4N')$$,
  'sigla rechaza números');
select pg_temp.debe_fallar(
  $$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000002', 'SAN')$$,
  'dos colegios no pueden compartir la misma sigla');
select pg_temp.verificar(configurar_sigla_colegio('10000000-0000-0000-0000-000000000002', 'JBM') = 'JBM',
  'dueño configura la sigla del segundo colegio');

-- Con sigla 'SAN' ya lista, Ana y Luis con las mismas iniciales obtienen SAN-301-MEVA y SAN-301-MEVA2.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
insert into t values ('cod_ana', asignar_codigo_estudiante(pg_temp.v('ana')::uuid, 'MEVA'));
insert into t values ('cod_luis', asignar_codigo_estudiante(pg_temp.v('luis')::uuid, 'MEVA'));
insert into t values ('cod_sara', asignar_codigo_estudiante(pg_temp.v('sara')::uuid, 'áñé'));
select pg_temp.verificar(pg_temp.v('cod_ana') = 'SAN-301-MEVA', 'Ana recibe SAN-301-MEVA');
select pg_temp.verificar(pg_temp.v('cod_luis') = 'SAN-301-MEVA2', 'Luis con mismas iniciales recibe SAN-301-MEVA2');
select pg_temp.verificar(pg_temp.v('cod_sara') = 'SAN-301-ANE', 'iniciales con tildes y ñ se normalizan');

-- Validación estricta de iniciales (1 a 5 letras, nunca nombres completos ni dígitos).
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L, %L)', pg_temp.v('ana'), ''), 'rechaza iniciales vacías');
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L, %L)', pg_temp.v('ana'), '   '), 'rechaza iniciales solo espacios');
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L, %L)', pg_temp.v('ana'), 'ABCDEF'), 'rechaza más de 5 letras');
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L, %L)', pg_temp.v('ana'), 'MEV1'), 'rechaza dígitos en iniciales');
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L, %L)', pg_temp.v('ana'), 'M V'), 'rechaza espacios dentro de iniciales');
select pg_temp.verificar(asignar_codigo_estudiante(pg_temp.v('sara')::uuid, 'A') = 'SAN-301-A', 'acepta 1 letra');
select pg_temp.verificar(asignar_codigo_estudiante(pg_temp.v('sara')::uuid, 'MEVAG') = 'SAN-301-MEVAG', 'acepta 5 letras');

-- ------------------------------------------------ 2. Permisos por rol y seguridad por filas

-- Docente no configura sigla del colegio ni edita columnas protegidas directo en estudiantes.
select pg_temp.debe_fallar(
  $$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'XYZ')$$,
  'docente no cambia la sigla del colegio');
select pg_temp.debe_fallar(
  format($$update estudiantes set codigo_acceso = 'SAN-301-HACK' where id = %L$$, pg_temp.v('ana')),
  'docente no modifica codigo_acceso directo en la tabla');
select pg_temp.debe_fallar(
  format($$update estudiantes set tarjeta_version = 99 where id = %L$$, pg_temp.v('ana')),
  'docente no modifica tarjeta_version directo en la tabla');

-- Otro docente (mismo colegio) no asigna código, no renueva tarjeta ni marca aparatos en grupo ajeno.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L, %L)', pg_temp.v('ana'), 'AA'),
  'otro docente no asigna código a un niño ajeno');
select pg_temp.debe_fallar(format('select renovar_tarjeta_estudiante(%L, %L)', pg_temp.v('ana'), '987'),
  'otro docente no renueva la tarjeta de un niño ajeno');
select pg_temp.debe_fallar(
  format($$select marcar_aparato_salon('00000000-0000-0000-0000-0000000000b4', %L, true)$$, pg_temp.v('grupo1')),
  'otro docente no marca aparato del salón en grupo ajeno');

-- Coordinador y dueño no asignan códigos ni renuevan tarjetas de niños.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L, %L)', pg_temp.v('ana'), 'AA'),
  'coordinador no asigna código de un niño');
select pg_temp.debe_fallar(format('select renovar_tarjeta_estudiante(%L, %L)', pg_temp.v('ana'), '987'),
  'coordinador no renueva tarjeta de un niño');
select pg_temp.debe_fallar(
  format($$select marcar_aparato_salon('00000000-0000-0000-0000-0000000000b4', %L, true)$$, pg_temp.v('grupo1')),
  'coordinador no marca aparato del salón');

select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L, %L)', pg_temp.v('ana'), 'AA'),
  'dueño no asigna código de un niño');
select pg_temp.debe_fallar(format('select renovar_tarjeta_estudiante(%L, %L)', pg_temp.v('ana'), '987'),
  'dueño no renueva tarjeta de un niño');

-- Un adulto no puede usar entrar_por_codigo.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.debe_fallar(format('select entrar_por_codigo(%L, %L)', pg_temp.v('cod_ana'), '123'),
  'una sesión de adulto no usa entrar_por_codigo');

-- ------------------------------------------------ 3. Entrada por código único, no enumeración y límite de intentos

select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
-- Código inexistente, niño sin autorización y PIN errado responden exactamente igual: {"estado": "errado"}.
select pg_temp.verificar(
  entrar_por_codigo('ZZZ-999-NOEX', '123') = '{"estado": "errado"}'::jsonb,
  'código inexistente responde solo estado errado');
select pg_temp.verificar(
  entrar_por_codigo('SAN-301-MEVAG', '789') = '{"estado": "errado"}'::jsonb,
  'niño sin autorización responde igual que código inexistente (no revela existencia)');
select pg_temp.verificar(
  entrar_por_codigo(pg_temp.v('cod_ana'), '999') = '{"estado": "errado"}'::jsonb,
  'código existente con PIN errado responde exactamente igual');

-- 4 fallos más sobre Ana (total 5): sigue respondiendo 'errado' sin delatar bloqueo antes de acertar el PIN.
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana'), '999') = '{"estado": "errado"}'::jsonb, 'fallo 2 de Ana');
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana'), '999') = '{"estado": "errado"}'::jsonb, 'fallo 3 de Ana');
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana'), '999') = '{"estado": "errado"}'::jsonb, 'fallo 4 de Ana');
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana'), '999') = '{"estado": "errado"}'::jsonb, 'fallo 5 de Ana activa espera sin revelarla');
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana'), '000') = '{"estado": "errado"}'::jsonb,
  'durante la espera un PIN errado sigue respondiendo errado (no revela existencia)');
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana'), '123') = '{"estado": "descanso"}'::jsonb,
  'al acertar el PIN durante la espera sí responde descanso y no abre sesión');
select pg_temp.verificar(not es_mio(pg_temp.v('ana')::uuid), 'en descanso no queda sesión activa');

-- Al vencer la espera, Ana entra correctamente por código único y PIN.
reset role;
select pg_temp.pasar_espera(pg_temp.v('ana'));
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar(
  (entrar_por_codigo(pg_temp.v('cod_ana'), '123') ->> 'estado') = 'ok',
  'Ana entra en aparato b1 con su código único y PIN');
select pg_temp.verificar(
  es_mio(pg_temp.v('ana')::uuid),
  'aparato b1 tiene sesión activa de Ana tras entrar por código único');
-- Ana registra una misión para comprobar después que su historial sigue unido a su id al pasar de grado.
select pg_temp.verificar(registrar_mision(pg_temp.v('ana')::uuid, 'ingles-3', 'bosque-school', 0) > 0,
  'Ana registra progreso de misión entrando por código único');

-- Límite por aparato (15 fallos por hora) en aparato anónimo b3.
select pg_temp.soy('00000000-0000-0000-0000-0000000000b3');
select pg_temp.verificar(
  (select bool_and((entrar_por_codigo('ZZZ-999-XXXX', '000') ->> 'estado') = 'errado')
     from generate_series(1, 15)),
  'aparato b3 acumula 15 intentos fallidos en la ventana de 1 hora');
select pg_temp.verificar(
  entrar_por_codigo(pg_temp.v('cod_ana'), '123') = '{"estado": "descanso"}'::jsonb,
  'al superar 15 fallos por hora el aparato entra en descanso incluso con código y PIN válidos');

-- ------------------------------------------------ 4. Aparato «del salón» (sesión no recordada)

-- Primero Ana entra en b4 (todavía no marcado como del salón) y se recuerda su sesión.
select pg_temp.soy('00000000-0000-0000-0000-0000000000b4');
select pg_temp.verificar(
  (entrar_por_codigo(pg_temp.v('cod_ana'), '123') ->> 'recordar')::boolean = true,
  'en aparato normal la sesión se recuerda');
select pg_temp.verificar(
  es_mio(pg_temp.v('ana')::uuid),
  'aparato normal b4 queda con sesión activa de Ana');

-- Docente Uno marca b4 como aparato del salón sin indicar duración: queda en 1 hora por defecto
-- y se borra la sesión recordada de inmediato. Rechaza cualquier duración distinta de 1 o 2.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select marcar_aparato_salon('00000000-0000-0000-0000-0000000000b4', pg_temp.v('grupo1')::uuid, true, 'Tableta 1');
select pg_temp.verificar((select count(*) from aparatos_salon where activo) = 1,
  'docente ve su aparato del salón');
select pg_temp.verificar(
  (select duracion_horas from aparatos_salon where usuario_id = '00000000-0000-0000-0000-0000000000b4') = 1,
  'aparato del salón usa 1 hora por defecto');
select pg_temp.debe_fallar(
  format($$select marcar_aparato_salon('00000000-0000-0000-0000-0000000000b4', %L, true, 'Tableta 1', 0)$$, pg_temp.v('grupo1')),
  'aparato del salón rechaza duración de 0 horas');
select pg_temp.debe_fallar(
  format($$select marcar_aparato_salon('00000000-0000-0000-0000-0000000000b4', %L, true, 'Tableta 1', 3)$$, pg_temp.v('grupo1')),
  'aparato del salón rechaza duración de 3 horas');
select pg_temp.debe_fallar(
  format($$select marcar_aparato_salon('00000000-0000-0000-0000-0000000000b4', %L, true, 'Tableta 1', null)$$, pg_temp.v('grupo1')),
  'aparato del salón rechaza duración nula');
select pg_temp.debe_fallar(
  format($$select marcar_aparato_salon('00000000-0000-0000-0000-0000000000a1', %L, true)$$, pg_temp.v('grupo1')),
  'no se puede marcar una cuenta de adulto como aparato del salón');
select pg_temp.debe_fallar(
  format($$insert into aparatos_salon (usuario_id, grupo_id) values ('00000000-0000-0000-0000-0000000000b5', %L)$$, pg_temp.v('grupo1')),
  'nadie inserta directo en aparatos_salon');

-- Otro docente no puede ver ni sobrescribir el aparato del salón de Docente Uno.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.verificar((select count(*) from aparatos_salon) = 0, 'otro docente no ve aparatos del salón ajenos');
select pg_temp.debe_fallar(
  format($$select marcar_aparato_salon('00000000-0000-0000-0000-0000000000b4', %L, false)$$, pg_temp.v('grupo3')),
  'otro docente no puede desmarcar un aparato del salón ajeno');

-- En b4 (del salón, 1 hora): la sesión previa de Ana ya fue cortada; al volver a entrar no se recuerda,
-- expira en ~1 hora y cuando entra Luis en la misma tableta, limpia a Ana.
select pg_temp.soy('00000000-0000-0000-0000-0000000000b4');
select pg_temp.verificar(es_aparato_salon(), 'el aparato del salón reconoce su propio estado');
select pg_temp.verificar(not es_mio(pg_temp.v('ana')::uuid),
  'marcar el aparato como del salón corta las sesiones recordadas previas');
insert into t values ('res_salon_1h', entrar_por_codigo(pg_temp.v('cod_ana'), '123')::text);
select pg_temp.verificar(
  (pg_temp.v('res_salon_1h')::jsonb ->> 'recordar')::boolean = false
  and (pg_temp.v('res_salon_1h')::jsonb ->> 'duracion_horas')::int = 1,
  'en aparato del salón (1 h) Ana entra sin recordar sesión y con duración de 1 hora');
select pg_temp.verificar(
  es_mio(pg_temp.v('ana')::uuid),
  'en aparato del salón Ana queda con sesión temporal activa');
reset role;
select pg_temp.verificar(
  (select expira_en between now() + interval '50 minutes' and now() + interval '70 minutes'
     from sesiones_estudiante
    where usuario_id = '00000000-0000-0000-0000-0000000000b4'
      and estudiante_id = pg_temp.v('ana')::uuid),
  'la sesión temporal con duración por defecto expira en 1 hora');
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000b4');
select pg_temp.verificar(
  (entrar_por_codigo(pg_temp.v('cod_luis'), '456') ->> 'recordar')::boolean = false,
  'en aparato del salón Luis entra sin recordar sesión');
select pg_temp.verificar(
  es_mio(pg_temp.v('luis')::uuid)
  and not es_mio(pg_temp.v('ana')::uuid),
  'al entrar Luis en el aparato del salón se suelta al estudiante anterior');

-- Docente Uno cambia la duración del aparato del salón a 2 horas; la nueva sesión expira en ~2 horas.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select marcar_aparato_salon('00000000-0000-0000-0000-0000000000b4', pg_temp.v('grupo1')::uuid, true, 'Tableta 1', 2);
select pg_temp.verificar(
  (select duracion_horas from aparatos_salon where usuario_id = '00000000-0000-0000-0000-0000000000b4') = 2,
  'docente puede elegir duración de 2 horas para aparato del salón');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b4');
insert into t values ('res_salon_2h', entrar_por_codigo(pg_temp.v('cod_luis'), '456')::text);
select pg_temp.verificar(
  (pg_temp.v('res_salon_2h')::jsonb ->> 'recordar')::boolean = false
  and (pg_temp.v('res_salon_2h')::jsonb ->> 'duracion_horas')::int = 2,
  'en aparato del salón (2 h) Luis entra con duración de 2 horas');
reset role;
select pg_temp.verificar(
  (select expira_en between now() + interval '110 minutes' and now() + interval '130 minutes'
     from sesiones_estudiante
    where usuario_id = '00000000-0000-0000-0000-0000000000b4'
      and estudiante_id = pg_temp.v('luis')::uuid),
  'la sesión temporal configurada a 2 horas expira en 2 horas');

-- Al vencer la sesión temporal del salón, es_mio devuelve false.
update sesiones_estudiante set expira_en = now() - interval '1 minute'
 where usuario_id = '00000000-0000-0000-0000-0000000000b4';
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000b4');
select pg_temp.verificar(not es_mio(pg_temp.v('luis')::uuid),
  'la sesión temporal del aparato del salón caduca sola');

-- ------------------------------------------------ 5. Renovación de tarjeta corta sesiones en otros aparatos

-- Ana entra en b2 además de b1 (dos celulares recordados).
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar((entrar_por_codigo(pg_temp.v('cod_ana'), '123') ->> 'estado') = 'ok',
  'Ana también entra en aparato b2');
select pg_temp.verificar(es_mio(pg_temp.v('ana')::uuid), 'b2 tiene sesión activa de Ana');

-- Docente Uno no puede renovar sin PIN nuevo, con el mismo PIN ni sin iniciales.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.debe_fallar(
  format('select renovar_tarjeta_estudiante(%L)', pg_temp.v('ana')),
  'renovar tarjeta sin pasar PIN nuevo es rechazado');
select pg_temp.debe_fallar(
  format('select renovar_tarjeta_estudiante(%L, null)', pg_temp.v('ana')),
  'renovar tarjeta con PIN nulo es rechazado');
select pg_temp.debe_fallar(
  format('select renovar_tarjeta_estudiante(%L, %L)', pg_temp.v('ana'), '123'),
  'renovar tarjeta con el mismo PIN anterior es rechazado');
select pg_temp.debe_fallar(
  format('select renovar_tarjeta_estudiante(%L, %L)', pg_temp.v('sin_codigo'), '654'),
  'renovar tarjeta sin iniciales para generar código nuevo es rechazado');

-- Docente Uno renueva la tarjeta de Ana (nuevo código y nuevo PIN '987' distinto del anterior).
insert into t values ('cod_ana_nuevo', renovar_tarjeta_estudiante(pg_temp.v('ana')::uuid, '987'));
select pg_temp.verificar(
  pg_temp.v('cod_ana_nuevo') is not null
  and pg_temp.v('cod_ana_nuevo') <> pg_temp.v('cod_ana')
  and pg_temp.v('cod_ana_nuevo') <> pg_temp.v('cod_luis'),
  'renovar tarjeta genera un código nuevo único distinto al anterior');

-- Ambas sesiones recordadas (b1 y b2) quedaron cortadas de inmediato.
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar(not es_mio(pg_temp.v('ana')::uuid), 'renovar tarjeta corta la sesión recordada en b1');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar(not es_mio(pg_temp.v('ana')::uuid), 'renovar tarjeta corta la sesión recordada en b2');

-- El código anterior y el PIN anterior ya no sirven; el código nuevo con el PIN nuevo sí.
select pg_temp.verificar(
  entrar_por_codigo(pg_temp.v('cod_ana'), '987') = '{"estado": "errado"}'::jsonb,
  'el código anterior deja de funcionar tras renovar');
select pg_temp.verificar(
  entrar_por_codigo(pg_temp.v('cod_ana_nuevo'), '123') = '{"estado": "errado"}'::jsonb,
  'el PIN anterior deja de funcionar tras renovar');
select pg_temp.verificar(
  (entrar_por_codigo(pg_temp.v('cod_ana_nuevo'), '987') ->> 'estado') = 'ok',
  'el código nuevo y el PIN nuevo abren sesión');
select pg_temp.verificar(
  es_mio(pg_temp.v('ana')::uuid),
  'b2 tiene sesión activa de Ana con el código y PIN nuevos');

-- ------------------------------------------------ 6. Paso de grado cambia el código y conserva el historial

select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
insert into t values ('cod_ana_4', cambiar_grupo_estudiante(pg_temp.v('ana')::uuid, pg_temp.v('grupo1_cuarto')::uuid));
select pg_temp.verificar(pg_temp.v('cod_ana_4') = 'SAN-401-MEVA',
  'al pasar a 401 el código de Ana cambia a SAN-401-MEVA');
select pg_temp.verificar(
  (select count(*) from progreso_misiones where estudiante_id = pg_temp.v('ana')::uuid) = 1,
  'el historial de progreso sigue unido al id interno del niño tras cambiar de grado');

-- Docente Uno guarda un registro privado en PIAR y en bitácora para comprobar que el coordinador
-- sigue sin verlos aunque vea códigos y tarjetas de su colegio.
-- En bitacora_docente (migración 024) authenticated no tiene INSERT directo; se escribe con anotar_bitacora().
insert into ajustes_piar (estudiante_id, docente_id, barrera, apoyo)
  values (pg_temp.v('luis')::uuid, '00000000-0000-0000-0000-0000000000a1', 'Ruido', 'Sentar adelante');
select pg_temp.verificar(
  anotar_bitacora(pg_temp.v('luis')::uuid, 'Nota privada') is not null,
  'docente anota en su bitácora privada con anotar_bitacora');

-- Docente Uno ve sus propias tarjetas y no ve PINs.
select pg_temp.verificar(
  (select count(*) from tarjetas_estudiantes()) = 4
  and (select codigo_acceso from tarjetas_estudiantes(pg_temp.v('grupo1')::uuid) where estudiante_id = pg_temp.v('luis')::uuid) = pg_temp.v('cod_luis'),
  'docente ve las tarjetas y códigos de sus grupos');
select pg_temp.sin_lectura('estudiantes_pin', 'docente no lee estudiantes_pin');

-- Coordinador promueve a Ana a un grupo de otro docente del mismo colegio y recibe su código nuevo,
-- ve los códigos y tarjetas de todos los niños de su colegio, pero nunca de otro colegio ni PIAR/bitácora/PIN.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.debe_fallar(
  format('select cambiar_grupo_estudiante(%L, %L)', pg_temp.v('ana'), pg_temp.v('grupo2')),
  'coordinador no puede pasar un estudiante a otro colegio');
insert into t values ('cod_ana_prom', cambiar_grupo_estudiante(pg_temp.v('ana')::uuid, pg_temp.v('grupo3')::uuid));
select pg_temp.verificar(
  pg_temp.v('cod_ana_prom') = 'SAN-4B-MEVA',
  'coordinador promueve entre grupos de su colegio y recibe el nuevo código del niño');
select pg_temp.verificar(
  (select count(*) from tarjetas_estudiantes()) = 4
  and (select codigo_acceso from tarjetas_estudiantes(pg_temp.v('grupo3')::uuid) where estudiante_id = pg_temp.v('ana')::uuid) = 'SAN-4B-MEVA'
  and (select codigo_acceso from tarjetas_estudiantes(pg_temp.v('grupo1')::uuid) where estudiante_id = pg_temp.v('luis')::uuid) = pg_temp.v('cod_luis'),
  'coordinador ve códigos y tarjetas de todos los niños de su colegio incluidos los promovidos');
select pg_temp.verificar(
  (select count(*) from tarjetas_estudiantes(pg_temp.v('grupo2')::uuid)) = 0,
  'coordinador no ve tarjetas de un grupo de otro colegio');
select pg_temp.sin_lectura('ajustes_piar',
  'coordinador sigue sin ver ajustes PIAR (025 intacta)');
select pg_temp.sin_lectura('bitacora_docente',
  'coordinador sigue sin ver bitácora del docente (024 intacta)');
select pg_temp.sin_lectura('estudiantes',
  'coordinador sigue sin leer la tabla estudiantes directo');
select pg_temp.sin_lectura('estudiantes_pin',
  'coordinador sigue sin poder leer las imágenes (PIN)');

-- Coordinador de otro colegio no ve ningún código de Colegio Uno.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a4');
select pg_temp.verificar(
  (select count(*) from tarjetas_estudiantes()) = 1
  and (select count(*) from tarjetas_estudiantes() where estudiante_id = pg_temp.v('mateo')::uuid) = 1
  and (select count(*) from tarjetas_estudiantes() where estudiante_id = pg_temp.v('ana')::uuid) = 0,
  'coordinador de otro colegio solo ve tarjetas de su colegio y nunca códigos de Colegio Uno');
select pg_temp.verificar(
  (select count(*) from tarjetas_estudiantes(pg_temp.v('grupo1')::uuid)) = 0,
  'coordinador de otro colegio recibe 0 filas al pedir un grupo de Colegio Uno');

-- Dueño y sesiones anónimas tampoco ven códigos ni tarjetas por tarjetas_estudiantes.
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.verificar((select count(*) from tarjetas_estudiantes()) = 0,
  'dueño no ve tarjetas individuales de niños');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select count(*) from tarjetas_estudiantes()) = 0,
  'sesión anónima de niño no ve tarjetas por tarjetas_estudiantes');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.verificar(
  (select codigo_acceso from estudiantes where id = pg_temp.v('ana')::uuid) = 'SAN-4B-MEVA'
  and (select codigo_acceso from tarjetas_estudiantes(pg_temp.v('grupo3')::uuid) where estudiante_id = pg_temp.v('ana')::uuid) = 'SAN-4B-MEVA',
  'el docente destino ve el nuevo código generado para Cuarto B (SAN-4B-MEVA)');

-- ------------------------------------------------ 7. Compatibilidad con el ingreso actual por código de grupo

select pg_temp.soy('00000000-0000-0000-0000-0000000000b5');
select pg_temp.verificar(
  (select count(*) from lista_grupo(pg_temp.v('codigo1'))) = 2,
  'lista_grupo sigue listando a los niños autorizados del grupo (Luis y Nico)');
select pg_temp.verificar(
  entrar_estudiante(pg_temp.v('codigo1'), pg_temp.v('sin_codigo')::uuid, '321') = 'ok',
  'un niño sin código único sigue entrando normalmente con código de grupo y PIN');
select pg_temp.verificar(
  es_mio(pg_temp.v('sin_codigo')::uuid),
  'b5 queda con sesión activa del niño que entró por código de grupo');
select pg_temp.verificar(
  registrar_mision(pg_temp.v('sin_codigo')::uuid, 'ingles-3', 'bosque-colors', 1) > 0,
  'un niño que entró por código de grupo registra misiones normalmente');

-- ------------------------------------------------ 8. Rol anon sin ningún acceso

reset role;
set role anon;
select pg_temp.debe_fallar('select * from aparatos_salon', 'anon no lee aparatos_salon');
select pg_temp.debe_fallar(
  format('select entrar_por_codigo(%L, %L)', 'SAN-301-MEVA2', '456'),
  'anon no ejecuta entrar_por_codigo');
select pg_temp.debe_fallar(
  format('select asignar_codigo_estudiante(%L, %L)', pg_temp.v('luis'), 'AA'),
  'anon no ejecuta asignar_codigo_estudiante');
select pg_temp.debe_fallar(
  format('select renovar_tarjeta_estudiante(%L, %L)', pg_temp.v('luis'), '987'),
  'anon no ejecuta renovar_tarjeta_estudiante');
select pg_temp.debe_fallar(
  'select * from tarjetas_estudiantes()',
  'anon no ejecuta tarjetas_estudiantes');
select pg_temp.debe_fallar(
  $$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'ABC')$$,
  'anon no ejecuta configurar_sigla_colegio');
reset role;

\echo 'PRUEBA 030: TODAS PASARON'
