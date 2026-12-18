-- Prueba local de la migración 031 (conteos de uso sin identificar a nadie).
-- Uso, desde la raíz del repositorio: node herramientas/prueba_bd.mjs supabase/prueba_031.sql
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

\i supabase/migraciones/031-uso-anonimo.sql
\i supabase/migraciones/031-uso-anonimo.sql

create function pg_temp.soy(u text) returns void language sql as
$$ select set_config('request.jwt.claim.sub', u, false) $$;
create function pg_temp.verificar(ok boolean, que text) returns void language plpgsql as
$$ begin if ok is not true then raise exception 'FALLA: %', que; end if; raise notice 'ok: %', que; end $$;
create function pg_temp.debe_fallar(sentencia text, que text) returns void language plpgsql as
$$ begin
  begin execute sentencia; exception when others then raise notice 'ok: % (%)', que, sqlerrm; return; end;
  raise exception 'FALLA: % no fue rechazado', que;
end $$;

-- ------------------------------------------------ La tabla no tiene ninguna columna que identifique
select pg_temp.verificar((select string_agg(column_name, ',' order by column_name) from information_schema.columns
  where table_schema = 'public' and table_name = 'uso_anonimo') = 'cartilla,dia,evento,opcion,tema,total',
  '031: la tabla solo tiene dia, evento, cartilla, tema, opcion y total');
select pg_temp.verificar((select relrowsecurity and relforcerowsecurity from pg_class where oid = 'public.uso_anonimo'::regclass), '031: RLS activa y forzada');
select pg_temp.verificar((select count(*) from pg_policies where tablename = 'uso_anonimo') = 0, '031: ninguna política: cerrada a todos');

-- ------------------------------------------------ Docente suma
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.verificar(registrar_uso('[
  {"evento":"ficha_dibujos_faltantes","cartilla":"ingles-3","tema":"colors"},
  {"evento":"ficha_dibujos_faltantes","cartilla":"ingles-3","tema":"colors","n":6},
  {"evento":"juego_abierto","cartilla":"ingles-3","opcion":"base","n":5},
  {"evento":"sugerencia_regla","tema":"ahorrar_tinta","opcion":"aplicar","n":3},
  {"evento":"ficha_embudo","opcion":"abierta","n":2},
  {"evento":"ficha_descarga","opcion":"ambas"},
  {"evento":"lamina_uso","opcion":"sin_internet","n":7}
]'::jsonb) = 7, '031: un docente suma un lote válido');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
select registrar_uso('[{"evento":"ficha_dibujos_faltantes","cartilla":"ingles-3","tema":"colors","n":2}]'::jsonb);
select registrar_uso('[{"evento":"ficha_dibujos_faltantes","cartilla":"ingles-3","tema":"colors","n":2}]'::jsonb);

-- Rechazos (todo el lote)
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"inventado","cartilla":"ingles-3"}]')$$, '031: evento fuera de la lista');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"otra"}]')$$, '031: opción fuera de la lista');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"juego_abierto","cartilla":"no-existe","opcion":"base"}]')$$, '031: cartilla que no existe');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"ficha_dibujos_faltantes","cartilla":"ingles-3","tema":"Ana Perez, 3A"}]')$$, '031: texto libre en tema');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet","usuario":"x"}]')$$, '031: llave de más (usuario)');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet","hora":"10:00"}]')$$, '031: llave de más (hora)');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet","n":51}]')$$, '031: n mayor al tope');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet","n":0}]')$$, '031: n cero');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet","n":-3}]')$$, '031: n negativo');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet","n":"7"}]')$$, '031: n como texto');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","cartilla":"ingles-3","opcion":"sin_internet"}]')$$, '031: cartilla donde no corresponde');
select pg_temp.debe_fallar($$select registrar_uso('[]')$$, '031: lote vacío');
select pg_temp.debe_fallar($$select registrar_uso('{"evento":"lamina_uso"}')$$, '031: lote que no es arreglo');
select pg_temp.debe_fallar($$select registrar_uso(null)$$, '031: lote nulo');
select pg_temp.debe_fallar(format('select registrar_uso(%L)', (select jsonb_agg('{"evento":"lamina_uso","opcion":"sin_internet"}'::jsonb) from generate_series(1, 21))), '031: más de 20 conteos por llamada');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet"},{"evento":"inventado"}]')$$, '031: un conteo malo rechaza todo el lote');

-- Sin acceso directo a la tabla ni a la función interna
select pg_temp.debe_fallar('select * from uso_anonimo', '031: el docente no lee la tabla directo');
select pg_temp.debe_fallar($$insert into uso_anonimo values (current_date, 'lamina_uso', '', '', 'sin_internet', 1)$$, '031: el docente no escribe la tabla directo');
select pg_temp.debe_fallar($$select * from uso_resumen()$$, '031: el docente no lee el resumen');
select pg_temp.debe_fallar($$select uso_evento_valido('lamina_uso', '', '', 'sin_internet')$$, '031: la validación interna no es pública');

-- Coordinador y niño: nada
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet"}]')$$, '031: el coordinador no suma');
select pg_temp.debe_fallar($$select * from uso_resumen()$$, '031: el coordinador no lee');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet"}]')$$, '031: un aparato de niño no suma');
select pg_temp.debe_fallar($$select * from uso_resumen()$$, '031: un aparato de niño no lee');

-- anon
reset role;
set role anon;
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet"}]')$$, '031: anon no suma');
select pg_temp.debe_fallar($$select * from uso_resumen()$$, '031: anon no lee');
select pg_temp.debe_fallar('select * from uso_anonimo', '031: anon no lee la tabla');
reset role;

-- Un docente desactivado no suma
update perfiles set activo = false where id = '00000000-0000-0000-0000-0000000000a5';
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet"}]')$$, '031: un docente desactivado no suma');

-- ------------------------------------------------ Dueño lee, sin cifras menores de 5
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.verificar((select total from uso_resumen() where evento = 'ficha_dibujos_faltantes' and tema = 'colors') = 11, '031: las llamadas se suman (1 + 6 + 2 + 2 = 11)');
select pg_temp.verificar((select total from uso_resumen() where evento = 'juego_abierto') = 5, '031: una cifra de exactamente 5 se muestra');
select pg_temp.verificar((select oculto and total is null from uso_resumen() where evento = 'ficha_descarga'), '031: una cifra de 1 sale oculta y sin número');
select pg_temp.verificar((select oculto and total is null from uso_resumen() where evento = 'ficha_embudo'), '031: una cifra de 2 sale oculta y sin número');
select pg_temp.verificar((select oculto and total is null from uso_resumen() where evento = 'sugerencia_regla'), '031: una cifra de 3 sale oculta y sin número');
select pg_temp.verificar((select total = 7 and not oculto from uso_resumen() where evento = 'lamina_uso'), '031: una cifra de 7 se muestra');
select pg_temp.verificar((select count(*) from uso_resumen(current_date + 5, current_date + 9)) = 0, '031: un rango sin datos devuelve vacío');
select pg_temp.debe_fallar($$select * from uso_anonimo$$, '031: ni el dueño lee la tabla directo');
select pg_temp.debe_fallar($$insert into uso_anonimo values (current_date, 'lamina_uso', '', '', 'sin_internet', 1)$$, '031: ni el dueño escribe la tabla directo');
select pg_temp.debe_fallar($$select registrar_uso('[{"evento":"lamina_uso","opcion":"sin_internet"}]')$$, '031: el dueño no suma');

-- Una sola fila por día, evento, cartilla, tema y opción
reset role;
select pg_temp.verificar((select count(*) from uso_anonimo) = 6, '031: solo 6 filas: se incrementa, no se repite');
select pg_temp.verificar((select count(*) from uso_anonimo where dia <> hoy_co()) = 0, '031: el día lo pone el servidor');
