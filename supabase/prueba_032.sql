-- Prueba local de la migración 032 (código del niño al azar: SIGLA-XXXX, sigla única fijada por el dueño,
-- lista de bloqueo de groserías, asignar/renovar/cambiar de grupo sin iniciales).
-- Uso, desde la raíz del repositorio: node herramientas/prueba_bd.mjs supabase/prueba_032.sql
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
\i supabase/migraciones/032-codigo-del-nino-al-azar.sql
\i supabase/migraciones/032-codigo-del-nino-al-azar.sql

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


create function pg_temp.falla_con(sentencia text, texto text, que text) returns void language plpgsql as
$$ begin
  begin execute sentencia; exception when others then
    if position(texto in sqlerrm) = 0 then raise exception 'FALLA: % (mensaje: %)', que, sqlerrm; end if;
    raise notice 'ok: % (%)', que, sqlerrm; return;
  end;
  raise exception 'FALLA: % no fue rechazado', que;
end $$;

-- ------------------------------------------------ 1. Sin sigla no hay códigos; la sigla la fija solo el dueño

select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.falla_con(format('select asignar_codigo_estudiante(%L)', pg_temp.v('ana')),
  'todavía no tiene sigla', 'sin sigla del colegio no se asigna código (no se deriva del nombre)');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.debe_fallar($$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'SNJ')$$,
  'el coordinador no fija la sigla');

select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.verificar(configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'snj') = 'SNJ',
  'el dueño fija la sigla SNJ del Colegio Uno');
select pg_temp.falla_con($$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000002', 'SNJ')$$,
  'ya la usa', 'sigla repetida: mensaje claro de que otro colegio ya la usa');
select pg_temp.falla_con($$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000002', 'SIN')$$,
  'I, L ni O', 'la sigla no lleva I');
select pg_temp.falla_con($$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000002', 'ABO')$$,
  'I, L ni O', 'la sigla no lleva O');
select pg_temp.falla_con($$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000002', 'LUZ')$$,
  'I, L ni O', 'la sigla no lleva L');
select pg_temp.falla_con($$select configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'BCD')$$,
  'ya tiene su sigla', 'la sigla se fija una sola vez (está impresa en las tarjetas)');
select pg_temp.verificar(configurar_sigla_colegio('10000000-0000-0000-0000-000000000001', 'SNJ') = 'SNJ',
  'repetir la misma sigla del mismo colegio no estorba');
select pg_temp.verificar(configurar_sigla_colegio('10000000-0000-0000-0000-000000000002', 'BCD') = 'BCD',
  'el dueño fija la sigla del Colegio Dos');
select pg_temp.debe_fallar($$insert into colegios (id, nombre, sigla) values ('10000000-0000-0000-0000-000000000009', 'Colegio Nueve', 'SOL')$$,
  'una sigla con O tampoco entra por insert directo');

-- ------------------------------------------------ 2. Asignar códigos: SIGLA-XXXX al azar

select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
insert into t values ('cod_ana', asignar_codigo_estudiante(pg_temp.v('ana')::uuid));
select pg_temp.verificar(pg_temp.v('cod_ana') ~ '^SNJ-[CDFGHJKMNPQRTVWX34679]{4}$',
  'el código de Ana es SNJ-XXXX con el alfabeto sin vocales');
select pg_temp.verificar(asignar_codigo_estudiante(pg_temp.v('ana')::uuid) = pg_temp.v('cod_ana'),
  'asignar de nuevo devuelve el mismo código (no lo cambia)');
select pg_temp.verificar(asignar_codigos_grupo(pg_temp.v('grupo1')::uuid) = 3,
  'asignar_codigos_grupo da código a los 3 niños que faltaban');
select pg_temp.verificar(asignar_codigos_grupo(pg_temp.v('grupo1')::uuid) = 0,
  'y una segunda vez no cambia nada');
select pg_temp.verificar(
  (select count(distinct codigo_acceso) from estudiantes where grupo_id = pg_temp.v('grupo1')::uuid) = 4,
  'los 4 niños del grupo tienen código distinto');
select pg_temp.verificar(
  (select bool_and(codigo_acceso ~ '^SNJ-[CDFGHJKMNPQRTVWX34679]{4}$') from estudiantes where grupo_id = pg_temp.v('grupo1')::uuid),
  'todos con el formato SIGLA-XXXX, sin iniciales ni sufijos');
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L)', pg_temp.v('mateo')),
  'otro docente no asigna código al niño de otro colegio');
select pg_temp.debe_fallar(format('select asignar_codigos_grupo(%L)', pg_temp.v('grupo2')),
  'otro docente no asigna códigos a un grupo ajeno');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
insert into t values ('cod_mateo', asignar_codigo_estudiante(pg_temp.v('mateo')::uuid));
select pg_temp.verificar(pg_temp.v('cod_mateo') ~ '^BCD-[CDFGHJKMNPQRTVWX34679]{4}$',
  'el código de Mateo lleva la sigla de su colegio (BCD)');

-- ------------------------------------------------ 3. Lista de bloqueo y reparto del azar

reset role;
select pg_temp.verificar(codigo_ofensivo('HPTA') and codigo_ofensivo('XHPT') and codigo_ofensivo('CTM3') and codigo_ofensivo('MK3D')
  and codigo_ofensivo('9PT3'), 'se bloquean abreviaturas como HP, HPT, CTM, MK y PT como subcadena');
select pg_temp.verificar(codigo_ofensivo('HP74') and codigo_ofensivo('C464') and codigo_ofensivo('P3N3') and codigo_ofensivo('9666'),
  'se bloquean también con números por letras (HP74 = HPTA, C464 = CAGA, P3N3 = PENE, 666)');
select pg_temp.verificar(not codigo_ofensivo('7K4P') and not codigo_ofensivo('3DV9') and not codigo_ofensivo('QRNX'),
  'códigos corrientes no se bloquean');
select pg_temp.verificar(
  (select count(*) filter (where codigo_ofensivo(a || b || c || d)) * 100.0 / count(*)
     from regexp_split_to_table('CDFGHJKMNPQRTVWX34679', '') a,
          regexp_split_to_table('CDFGHJKMNPQRTVWX34679', '') b,
          regexp_split_to_table('CDFGHJKMNPQRTVWX34679', '') c,
          regexp_split_to_table('CDFGHJKMNPQRTVWX34679', '') d) < 15,
  'la lista bloquea menos del 15 % de los 194.481 códigos posibles (queda de sobra)');
select pg_temp.verificar(
  (select count(*) = 3000 and bool_and(c ~ '^SNJ-[CDFGHJKMNPQRTVWX34679]{4}$' and not codigo_ofensivo(substr(c, 5)))
     from (select generar_codigo_estudiante(pg_temp.v('grupo1')::uuid, null) c from generate_series(1, 3000)) x),
  '3000 códigos sorteados: todos con el formato y ninguno ofensivo');
select pg_temp.verificar(
  (select count(distinct c) > 2900 from (select generar_codigo_estudiante(pg_temp.v('grupo1')::uuid, null) c from generate_series(1, 3000)) x),
  'el sorteo reparte: casi no se repiten entre 3000 sorteos');
select pg_temp.debe_fallar($$update estudiantes set codigo_acceso = 'SNJ-AEIO' where id = (select id from estudiantes limit 1)$$,
  'la base rechaza un código con vocales o formato raro');
select pg_temp.debe_fallar(format('update estudiantes set codigo_acceso = %L where id = %L', pg_temp.v('cod_ana'), pg_temp.v('luis')),
  'el índice único global impide repetir un código');
set role authenticated;

-- ------------------------------------------------ 4. Entrar con el código nuevo

select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar(entrar_por_codigo('SNJ-ZZZZ', '123') = '{"estado": "errado"}'::jsonb, 'código inexistente: errado');
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana'), '999') = '{"estado": "errado"}'::jsonb, 'PIN errado: errado');
select pg_temp.verificar(entrar_por_codigo(lower(pg_temp.v('cod_ana')), '123') ->> 'estado' = 'ok',
  'Ana entra con su código (en minúscula también) y su PIN');
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana'), '123') ->> 'apodo' = 'Ana', 'y la respuesta trae su apodo');

-- ------------------------------------------------ 5. Renovar y cambiar de grupo

select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
insert into t values ('cod_ana_2', renovar_tarjeta_estudiante(pg_temp.v('ana')::uuid, '987'));
select pg_temp.verificar(pg_temp.v('cod_ana_2') ~ '^SNJ-[CDFGHJKMNPQRTVWX34679]{4}$' and pg_temp.v('cod_ana_2') <> pg_temp.v('cod_ana'),
  'renovar da un código nuevo y distinto, sin pedir iniciales');
select pg_temp.verificar((select tarjeta_version from estudiantes where id = pg_temp.v('ana')::uuid) = 2, 'sube la versión de la tarjeta');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana'), '123') = '{"estado": "errado"}'::jsonb, 'el código viejo ya no entra');
select pg_temp.verificar(entrar_por_codigo(pg_temp.v('cod_ana_2'), '987') ->> 'estado' = 'ok', 'el código nuevo con el PIN nuevo sí');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.verificar(cambiar_grupo_estudiante(pg_temp.v('ana')::uuid, pg_temp.v('grupo1_cuarto')::uuid) = pg_temp.v('cod_ana_2'),
  'cambiar de grupo conserva el código (la tarjeta impresa sigue sirviendo)');
select pg_temp.verificar((select grupo_id from estudiantes where id = pg_temp.v('ana')::uuid) = pg_temp.v('grupo1_cuarto')::uuid,
  'y el niño quedó en el grupo nuevo');
select pg_temp.debe_fallar(format('select cambiar_grupo_estudiante(%L, %L)', pg_temp.v('ana'), pg_temp.v('grupo2')),
  'no se pasa un niño a un grupo de otro colegio');

-- ------------------------------------------------ 6. Permisos

reset role;
set role anon;
select pg_temp.debe_fallar(format('select asignar_codigo_estudiante(%L)', pg_temp.v('ana')), 'anónimo no asigna códigos');
select pg_temp.debe_fallar($$select generar_codigo_estudiante('00000000-0000-0000-0000-000000000000', null)$$, 'nadie llama al generador desde fuera');
reset role;

do $$ begin raise notice 'PASARON todas las comprobaciones de la 032'; end $$;
