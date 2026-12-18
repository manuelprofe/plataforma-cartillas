-- Prueba local de la migración 029 (registro de docentes por enlace).
-- Uso, desde la raíz del repositorio (Windows, sin psql): node herramientas/prueba_bd.mjs supabase/prueba_029.sql
-- Con psql, sobre una base vacía: psql -v ON_ERROR_STOP=1 -f supabase/prueba_029.sql
-- Aplica esquema.sql y las migraciones (cada una dos veces: deben ser idempotentes) imitando lo mínimo de
-- Supabase, y comprueba el enlace de registro, el gancho de Auth y la aceptación con roles simulados.
\set ON_ERROR_STOP on

create schema auth;
create schema extensions;
do $$ begin create role anon nologin; exception when duplicate_object then null; end $$;
do $$ begin create role authenticated nologin; exception when duplicate_object then null; end $$;
do $$ begin create role supabase_auth_admin nologin; exception when duplicate_object then null; end $$;
create table auth.users (
  id uuid primary key default gen_random_uuid(),
  email text,
  email_confirmed_at timestamptz,
  raw_user_meta_data jsonb not null default '{}'::jsonb
);
create function auth.uid() returns uuid language sql stable as
$$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth, extensions to anon, authenticated;
grant execute on function auth.uid() to anon, authenticated;
-- Supabase da estos privilegios por defecto; la seguridad real son las políticas y los revoke.
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant all on sequences to anon, authenticated;
alter default privileges in schema public grant execute on functions to anon, authenticated;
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
\i supabase/migraciones/029-registro-por-enlace.sql
\i supabase/migraciones/029-registro-por-enlace.sql

-- Ids: dueño d0; coordinadores a3 (colegio uno) y a4 (colegio dos); docente a1 (uno); niño anónimo b1.
-- Docentes que se registran: e1 a e9 y ea (con correo); cada uno con lo que mandó el registro en raw_user_meta_data.
insert into auth.users (id, email, email_confirmed_at, raw_user_meta_data) values
  ('00000000-0000-0000-0000-0000000000d0', 'dueno@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000a1', 'uno@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000a3', 'coord@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000a4', 'coord2@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000b1', null, null, '{}'),
  ('00000000-0000-0000-0000-0000000000e1', 'ana@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000e2', 'sinconfirmar@x.co', null, '{}'),
  ('00000000-0000-0000-0000-0000000000e3', 'sincodigo@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000e4', 'beto@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000e5', 'lleno@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000e6', 'vencido@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000e7', 'apagado@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000e8', 'inactivo@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000e9', 'nino@x.co', now(), '{}'),
  ('00000000-0000-0000-0000-0000000000ea', 'jefe@x.co', now(), '{}');
insert into colegios (id, nombre) values
  ('10000000-0000-0000-0000-000000000001', 'Colegio Uno'),
  ('10000000-0000-0000-0000-000000000002', 'Colegio Dos');
insert into perfiles (id, colegio_id, rol, nombre, correo) values
  ('00000000-0000-0000-0000-0000000000a1', '10000000-0000-0000-0000-000000000001', 'docente', 'Docente Uno', 'uno@x.co'),
  ('00000000-0000-0000-0000-0000000000a3', '10000000-0000-0000-0000-000000000001', 'coordinador', 'Coordinador Uno', 'coord@x.co'),
  ('00000000-0000-0000-0000-0000000000a4', '10000000-0000-0000-0000-000000000002', 'coordinador', 'Coordinador Dos', 'coord2@x.co'),
  ('00000000-0000-0000-0000-0000000000d0', null, 'dueno', 'Dueño', 'dueno@x.co');

create function pg_temp.soy(u text) returns void language sql as
$$ select set_config('request.jwt.claim.sub', u, false) $$;
create function pg_temp.verificar(ok boolean, que text) returns void language plpgsql as
$$ begin if ok is not true then raise exception 'FALLA: %', que; end if; raise notice 'ok: %', que; end $$;
create function pg_temp.debe_fallar(sentencia text, que text) returns void language plpgsql as
$$ begin
  begin execute sentencia; exception when others then raise notice 'ok: % (%)', que, sqlerrm; return; end;
  raise exception 'FALLA: % no fue rechazado', que;
end $$;
create function pg_temp.mensaje(sentencia text) returns text language plpgsql as
$$ begin execute sentencia; return null; exception when others then return sqlerrm; end $$;
create temp table t (clave text primary key, valor text);
grant all on t to authenticated, anon, supabase_auth_admin;
create function pg_temp.v(k text) returns text language sql as $$ select valor from t where clave = k $$;
-- Evento del gancho de Auth con el correo y lo que mandó el registro en user_metadata.
create function pg_temp.evento(correo text, meta jsonb default '{}', anonimo boolean default false) returns jsonb language sql as
$$ select jsonb_build_object('metadata', jsonb_build_object('name', 'before-user-created'),
     'user', jsonb_build_object('email', correo, 'is_anonymous', anonimo, 'user_metadata', meta)) $$;
-- Lo que mandó el registro de un usuario (se guarda como superusuario: es lo que hace Auth).
create function pg_temp.registro(u text, meta jsonb) returns void language sql as
$$ update auth.users set raw_user_meta_data = meta where id = u::uuid $$;
grant execute on all functions in schema pg_temp to public;

-- ------------------------------------------------ Tabla cerrada y permisos
select pg_temp.verificar(
  (select relrowsecurity from pg_class where oid = 'public.enlaces_registro'::regclass)
  and not has_table_privilege('anon', 'public.enlaces_registro', 'select')
  and not has_table_privilege('authenticated', 'public.enlaces_registro', 'select')
  and not has_table_privilege('authenticated', 'public.enlaces_registro', 'insert')
  and not has_table_privilege('authenticated', 'public.enlaces_registro', 'update'),
  'la tabla de enlaces tiene seguridad por filas y ningún permiso para anon ni authenticated');
select pg_temp.verificar(has_schema_privilege('supabase_auth_admin', 'public', 'usage') and has_function_privilege('supabase_auth_admin', 'public.antes_de_crear_usuario(jsonb)', 'execute'), 'supabase_auth_admin usa el esquema y ejecuta el gancho');
select pg_temp.verificar(not has_function_privilege('anon', 'public.antes_de_crear_usuario(jsonb)', 'execute') and not has_function_privilege('authenticated', 'public.antes_de_crear_usuario(jsonb)', 'execute'), 'ni anon ni authenticated ejecutan el gancho');
select pg_temp.verificar(not has_function_privilege('anon', 'public.crear_enlace_registro(uuid,integer,integer)', 'execute')
  and not has_function_privilege('anon', 'public.lista_enlaces_registro(uuid)', 'execute')
  and not has_function_privilege('anon', 'public.desactivar_enlace_registro(uuid)', 'execute')
  and not has_function_privilege('anon', 'public.aceptar_invitacion()', 'execute')
  and not has_function_privilege('anon', 'public.enlace_sirve(public.enlaces_registro)', 'execute'), 'anon no ejecuta la gestión, la aceptación ni las utilidades');
select pg_temp.verificar(has_function_privilege('anon', 'public.consultar_enlace_registro(text)', 'execute'), 'anon sí consulta si un enlace sirve');

-- ------------------------------------------------ Gestión: dueño, coordinador y los que no pueden
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
insert into t select 'A', (crear_enlace_registro(null, 30, 2)) ->> 'codigo';
select pg_temp.verificar(pg_temp.v('A') ~ '^[A-HJKMNP-Z2-9]{12}$', 'el coordinador crea un enlace de 12 caracteres sin confusiones');
select pg_temp.verificar((select count(*) from lista_enlaces_registro() where codigo = pg_temp.v('A') and cupo = 2 and usados = 0 and activo and vigente and colegio_id = '10000000-0000-0000-0000-000000000001') = 1, 'el coordinador ve su enlace con cupo y vigencia');
select pg_temp.verificar((select vence from lista_enlaces_registro() where codigo = pg_temp.v('A')) between now() + interval '29 days' and now() + interval '31 days', 'el enlace dura los 30 días pedidos');
select pg_temp.debe_fallar('select crear_enlace_registro(''10000000-0000-0000-0000-000000000002'', 30, 5)', 'el coordinador no crea enlaces de otro colegio');
select pg_temp.verificar(pg_temp.mensaje('select crear_enlace_registro(''10000000-0000-0000-0000-000000000001'', 30, 5)') is null, 'el coordinador puede nombrar su propio colegio');
select pg_temp.debe_fallar('select crear_enlace_registro(null, 0, 5)', 'vencimiento de 0 días');
select pg_temp.debe_fallar('select crear_enlace_registro(null, 91, 5)', 'vencimiento de 91 días');
select pg_temp.debe_fallar('select crear_enlace_registro(null, 30, 0)', 'cupo de 0');
select pg_temp.debe_fallar('select crear_enlace_registro(null, 30, 201)', 'cupo de 201');
select pg_temp.debe_fallar('select crear_enlace_registro(null, null, 5)', 'vencimiento vacío');
select pg_temp.debe_fallar('select * from enlaces_registro', 'ni el coordinador lee la tabla directo');
select pg_temp.debe_fallar('update enlaces_registro set cupo = 500', 'ni el coordinador cambia la tabla directo');
select pg_temp.debe_fallar('delete from enlaces_registro', 'ni el coordinador borra la tabla directo');
insert into t select 'idA', id::text from lista_enlaces_registro() where codigo = pg_temp.v('A');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.debe_fallar('select crear_enlace_registro(null, 30, 5)', 'el docente no crea enlaces');
select pg_temp.debe_fallar(format('select desactivar_enlace_registro(%L)', pg_temp.v('idA')), 'el docente no desactiva enlaces');
select pg_temp.verificar((select count(*) from lista_enlaces_registro()) = 0, 'el docente no ve ningún enlace');
select pg_temp.debe_fallar('select * from enlaces_registro', 'el docente no lee la tabla');

select pg_temp.soy('00000000-0000-0000-0000-0000000000a4');
select pg_temp.verificar((select count(*) from lista_enlaces_registro()) = 0, 'el coordinador de otro colegio no ve enlaces ajenos');
select pg_temp.debe_fallar(format('select desactivar_enlace_registro(%L)', pg_temp.v('idA')), 'el coordinador de otro colegio no desactiva un enlace ajeno');

select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.debe_fallar('select crear_enlace_registro(null, 30, 5)', 'un aparato de niño (sesión anónima) no crea enlaces');
select pg_temp.verificar((select count(*) from lista_enlaces_registro()) = 0, 'un aparato de niño no ve enlaces');

select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select pg_temp.debe_fallar('select crear_enlace_registro(null, 30, 5)', 'el dueño debe nombrar el colegio');
select pg_temp.debe_fallar('select crear_enlace_registro(''10000000-0000-0000-0000-0000000000ff'', 30, 5)', 'el dueño no crea enlaces de un colegio que no existe');
insert into t select 'B', (crear_enlace_registro('10000000-0000-0000-0000-000000000002', 60, 10)) ->> 'codigo';
select pg_temp.verificar((select count(*) from lista_enlaces_registro()) = 3, 'el dueño ve los enlaces de todos los colegios');
select pg_temp.verificar((select count(*) from lista_enlaces_registro('10000000-0000-0000-0000-000000000002')) = 1, 'el dueño filtra por colegio');

-- Límite de enlaces vigentes por colegio (el uno ya tiene 2).
select crear_enlace_registro('10000000-0000-0000-0000-000000000001', 5, 5);
select crear_enlace_registro('10000000-0000-0000-0000-000000000001', 5, 5);
select crear_enlace_registro('10000000-0000-0000-0000-000000000001', 5, 5);
select pg_temp.debe_fallar('select crear_enlace_registro(''10000000-0000-0000-0000-000000000001'', 5, 5)', 'no más de 5 enlaces vigentes por colegio');
reset role;
-- Se limpian los de relleno para no estorbar al resto de la prueba.
delete from enlaces_registro where colegio_id = '10000000-0000-0000-0000-000000000001' and codigo <> (select valor from t where clave = 'A');

-- ------------------------------------------------ Sin sesión: solo consultar
set role anon;
select pg_temp.debe_fallar('select crear_enlace_registro(null, 30, 5)', 'sin sesión no se crean enlaces');
select pg_temp.debe_fallar('select * from lista_enlaces_registro()', 'sin sesión no se listan enlaces');
select pg_temp.debe_fallar('select aceptar_invitacion()', 'sin sesión no se acepta nada');
select pg_temp.debe_fallar('select * from enlaces_registro', 'sin sesión no se lee la tabla');
select pg_temp.verificar(consultar_enlace_registro(pg_temp.v('A')) = '{"sirve": true, "colegio": "Colegio Uno"}'::jsonb, 'quien abre el enlace sabe que sirve y el nombre del colegio, nada más');
select pg_temp.verificar(consultar_enlace_registro(lower(substr(pg_temp.v('A'), 1, 4) || '-' || substr(pg_temp.v('A'), 5, 4) || ' ' || substr(pg_temp.v('A'), 9))) ->> 'sirve' = 'true', 'el código se acepta en minúsculas y con guiones o espacios');
select pg_temp.verificar(consultar_enlace_registro('AAAAAAAAAAAA') = '{"sirve": false}'::jsonb, 'un código que no existe no sirve');
select pg_temp.verificar(consultar_enlace_registro('corto') = '{"sirve": false}'::jsonb and consultar_enlace_registro('') = '{"sirve": false}'::jsonb and consultar_enlace_registro(null) = '{"sirve": false}'::jsonb, 'códigos mal formados, vacíos o nulos no sirven');
select pg_temp.verificar(consultar_enlace_registro('%'' or 1=1 --') = '{"sirve": false}'::jsonb, 'un texto con comillas no sirve ni rompe');
reset role;

-- ------------------------------------------------ Gancho de Auth (como lo ejecuta Supabase)
set role supabase_auth_admin;
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento(null, '{}', true)) = '{}', 'el gancho sigue dejando crear sesiones anónimas');
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('intruso@x.co')) -> 'error' ->> 'http_code' = '403', 'sin invitación ni código el gancho rechaza');
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('ana@x.co', jsonb_build_object('codigo_registro', pg_temp.v('A')))) = '{}', 'con el código de un enlace que sirve el gancho deja crear');
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('ana@x.co', jsonb_build_object('codigo_registro', lower(pg_temp.v('A'))))) = '{}', 'el gancho acepta el código en minúsculas');
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('ana@x.co', jsonb_build_object('codigo_registro', 'AAAAAAAAAAAA'))) -> 'error' ->> 'http_code' = '403', 'código falso: rechaza');
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('ana@x.co', '"texto suelto"')) -> 'error' ->> 'http_code' = '403', 'user_metadata que no es un objeto: rechaza sin romper');
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('ana@x.co', jsonb_build_object('codigo_registro', jsonb_build_array(pg_temp.v('A'))))) -> 'error' ->> 'http_code' = '403', 'código que no es texto: rechaza');
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('ana@x.co', jsonb_build_object('codigo_registro', pg_temp.v('A')), true)) -> 'error' ->> 'http_code' = '403', 'una sesión anónima con correo no pasa por el enlace');
select pg_temp.verificar(antes_de_crear_usuario('{"user": {"email": "ana@x.co", "is_anonymous": false}}') -> 'error' ->> 'http_code' = '403', 'sin user_metadata en el evento: rechaza');
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('ana@x.co', jsonb_build_object('codigo_registro', pg_temp.v('A'), 'rol', 'coordinador'))) = '{}', 'pedir otro rol no estorba al gancho (el rol se ignora después)');
reset role;
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.debe_fallar('select antes_de_crear_usuario(''{"user": {"email": "x@y.co"}}'')', 'el navegador no ejecuta el gancho');
reset role;

-- ------------------------------------------------ Confirmación: el perfil nace del enlace, nunca del cliente
-- Ana se registra con el código A y de paso intenta pedir rol de coordinador y otro colegio.
select pg_temp.registro('00000000-0000-0000-0000-0000000000e1', jsonb_build_object('codigo_registro', lower(pg_temp.v('A')), 'nombre', '  Ana   Profe  ', 'rol', 'coordinador', 'colegio_id', '10000000-0000-0000-0000-000000000002', 'role', 'dueno'));
select pg_temp.registro('00000000-0000-0000-0000-0000000000e2', jsonb_build_object('codigo_registro', pg_temp.v('A'), 'nombre', 'Sin Confirmar'));
select pg_temp.registro('00000000-0000-0000-0000-0000000000e3', jsonb_build_object('nombre', 'Sin Codigo'));
select pg_temp.registro('00000000-0000-0000-0000-0000000000e4', jsonb_build_object('codigo_registro', pg_temp.v('A'), 'nombre', ''));
select pg_temp.registro('00000000-0000-0000-0000-0000000000e5', jsonb_build_object('codigo_registro', pg_temp.v('A'), 'nombre', 'Llegó Tarde'));
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000e2');
select pg_temp.verificar(aceptar_invitacion() is null and mi_rol() is null, 'sin correo confirmado no hay perfil, aunque traiga un código bueno');
select pg_temp.soy('00000000-0000-0000-0000-0000000000e3');
select pg_temp.verificar(aceptar_invitacion() is null, 'con correo confirmado pero sin código ni invitación no hay perfil');
select pg_temp.soy('00000000-0000-0000-0000-0000000000e1');
select pg_temp.verificar(aceptar_invitacion() = 'docente', 'Ana confirma su correo y recibe el rol docente');
select pg_temp.verificar(mi_rol() = 'docente' and mi_colegio() = '10000000-0000-0000-0000-000000000001', 'aunque pidió coordinador y otro colegio, queda docente del colegio del enlace');
select pg_temp.verificar((select nombre from perfiles where id = auth.uid()) = 'Ana   Profe' and (select correo from perfiles where id = auth.uid()) = 'ana@x.co', 'el perfil guarda el nombre recortado y el correo en minúsculas');
select pg_temp.verificar(aceptar_invitacion() = 'docente' and (select count(*) from perfiles where lower(correo) = 'ana@x.co') = 1, 'aceptar de nuevo no duplica el perfil');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar((select usados from lista_enlaces_registro() where codigo = pg_temp.v('A')) = 1, 'el enlace cuenta un uso, no dos');
select pg_temp.soy('00000000-0000-0000-0000-0000000000e1');
select pg_temp.debe_fallar($$update perfiles set rol = 'coordinador' where id = auth.uid()$$, 'el docente no se sube el rol');
select pg_temp.debe_fallar($$update perfiles set colegio_id = '10000000-0000-0000-0000-000000000002' where id = auth.uid()$$, 'el docente no cambia de colegio');
select pg_temp.debe_fallar($$insert into perfiles (id, rol, nombre) values (gen_random_uuid(), 'dueno', 'X')$$, 'nadie se inserta un perfil a mano');
select pg_temp.debe_fallar('select crear_enlace_registro(null, 30, 5)', 'quien se registró por enlace no crea enlaces');

-- Beto no escribió nombre: se usa la parte del correo antes de la arroba. Llena el cupo (2).
select pg_temp.soy('00000000-0000-0000-0000-0000000000e4');
select pg_temp.verificar(aceptar_invitacion() = 'docente', 'Beto confirma su correo');
select pg_temp.verificar((select nombre from perfiles where id = auth.uid()) = 'beto', 'sin nombre se usa la parte del correo; Beto llena el cupo');
-- Cupo lleno: la tercera persona no entra.
select pg_temp.soy('00000000-0000-0000-0000-0000000000e5');
select pg_temp.verificar(aceptar_invitacion() is null and mi_rol() is null, 'con el cupo lleno no se crea el perfil');
reset role;
select pg_temp.verificar((select usados from enlaces_registro where codigo = pg_temp.v('A')) = 2, 'los usados nunca pasan del cupo');
select pg_temp.verificar(not exists (select 1 from perfiles where id = '00000000-0000-0000-0000-0000000000e5'), 'quien llegó con el cupo lleno no tiene perfil');
set role anon;
select pg_temp.verificar(consultar_enlace_registro(pg_temp.v('A')) = '{"sirve": false}'::jsonb, 'un enlace lleno ya no sirve');
reset role;
set role supabase_auth_admin;
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('otra@x.co', jsonb_build_object('codigo_registro', pg_temp.v('A')))) -> 'error' ->> 'http_code' = '403', 'el gancho rechaza un enlace lleno');
reset role;

-- ------------------------------------------------ Vencido
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
insert into t select 'C', (crear_enlace_registro(null, 7, 5)) ->> 'codigo';
reset role;
select pg_temp.registro('00000000-0000-0000-0000-0000000000e6', jsonb_build_object('codigo_registro', pg_temp.v('C'), 'nombre', 'Vencida'));
set role supabase_auth_admin;
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('vencido@x.co', jsonb_build_object('codigo_registro', pg_temp.v('C')))) = '{}', 'el enlace C sirve mientras no venza');
reset role;
-- Pasa el tiempo: el enlace vence entre el registro y la confirmación.
update enlaces_registro set creado = now() - interval '10 days', vence = now() - interval '1 day' where codigo = pg_temp.v('C');
set role supabase_auth_admin;
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('vencido@x.co', jsonb_build_object('codigo_registro', pg_temp.v('C')))) -> 'error' ->> 'http_code' = '403', 'el gancho rechaza un enlace vencido');
reset role;
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000e6');
select pg_temp.verificar(aceptar_invitacion() is null and mi_rol() is null, 'enlace vencido entre el registro y la confirmación: no hay perfil');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar((select vigente from lista_enlaces_registro() where codigo = pg_temp.v('C')) = false and (select activo from lista_enlaces_registro() where codigo = pg_temp.v('C')), 'la lista marca el enlace como no vigente');
reset role;
set role anon;
select pg_temp.verificar(consultar_enlace_registro(pg_temp.v('C')) = '{"sirve": false}'::jsonb, 'un enlace vencido no sirve');
reset role;

-- ------------------------------------------------ Desactivado entre el registro y la confirmación
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
insert into t select 'D', (crear_enlace_registro(null, 30, 5)) ->> 'codigo';
reset role;
select pg_temp.registro('00000000-0000-0000-0000-0000000000e7', jsonb_build_object('codigo_registro', pg_temp.v('D'), 'nombre', 'Apagada'));
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select desactivar_enlace_registro(id) from lista_enlaces_registro() where codigo = pg_temp.v('D');
select desactivar_enlace_registro(id) from lista_enlaces_registro() where codigo = pg_temp.v('D');
select pg_temp.verificar((select not activo from lista_enlaces_registro() where codigo = pg_temp.v('D')), 'el coordinador desactiva un enlace (y repetirlo no falla)');
select pg_temp.debe_fallar('select desactivar_enlace_registro(gen_random_uuid())', 'desactivar un enlace que no existe avisa');
select pg_temp.soy('00000000-0000-0000-0000-0000000000e7');
select pg_temp.verificar(aceptar_invitacion() is null and mi_rol() is null, 'enlace desactivado entre el registro y la confirmación: no hay perfil');
reset role;
set role anon;
select pg_temp.verificar(consultar_enlace_registro(pg_temp.v('D')) = '{"sirve": false}'::jsonb, 'un enlace desactivado no sirve');
reset role;
set role supabase_auth_admin;
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('apagado@x.co', jsonb_build_object('codigo_registro', pg_temp.v('D')))) -> 'error' ->> 'http_code' = '403', 'el gancho rechaza un enlace desactivado');
reset role;

-- ------------------------------------------------ Colegio inactivo
select pg_temp.registro('00000000-0000-0000-0000-0000000000e8', jsonb_build_object('codigo_registro', pg_temp.v('B'), 'nombre', 'Del Dos'));
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select cambiar_colegio_activo('10000000-0000-0000-0000-000000000002', false);
select pg_temp.debe_fallar('select crear_enlace_registro(''10000000-0000-0000-0000-000000000002'', 30, 5)', 'no se crean enlaces para un colegio inactivo');
reset role;
set role anon;
select pg_temp.verificar(consultar_enlace_registro(pg_temp.v('B')) = '{"sirve": false}'::jsonb, 'el enlace de un colegio inactivo no sirve');
reset role;
set role supabase_auth_admin;
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('inactivo@x.co', jsonb_build_object('codigo_registro', pg_temp.v('B')))) -> 'error' ->> 'http_code' = '403', 'el gancho rechaza el enlace de un colegio inactivo');
reset role;
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000e8');
select pg_temp.verificar(aceptar_invitacion() is null and mi_rol() is null, 'colegio inactivo: no hay perfil');
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select cambiar_colegio_activo('10000000-0000-0000-0000-000000000002', true);
select pg_temp.soy('00000000-0000-0000-0000-0000000000e8');
select pg_temp.verificar(aceptar_invitacion() = 'docente', 'reactivado el colegio, la docente confirma');
select pg_temp.verificar(mi_colegio() = '10000000-0000-0000-0000-000000000002', 'y entra al colegio dos');
reset role;
select pg_temp.verificar((select usados from enlaces_registro where codigo = pg_temp.v('B')) = 1, 'el enlace del colegio dos cuenta su uso');

-- ------------------------------------------------ Un aparato de niño nunca se vuelve docente
insert into grupos (colegio_id, docente_id, nombre, grado, codigo) values ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a1', 'Tercero', '3', 'ZZZZZ');
insert into estudiantes (grupo_id, apodo, avatar) select id, 'Nino', 'tavi' from grupos where codigo = 'ZZZZZ';
insert into sesiones_estudiante (usuario_id, estudiante_id) select '00000000-0000-0000-0000-0000000000e9', id from estudiantes where apodo = 'Nino';
select pg_temp.registro('00000000-0000-0000-0000-0000000000e9', jsonb_build_object('codigo_registro', pg_temp.v('A'), 'nombre', 'Niño'));
update enlaces_registro set cupo = 10 where codigo = pg_temp.v('A');
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000e9');
select pg_temp.verificar(aceptar_invitacion() is null and mi_rol() is null, 'una sesión de niño con un código copiado no recibe perfil de adulto');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar(aceptar_invitacion() is null and mi_rol() is null, 'una sesión anónima sin correo no recibe rol');
-- Quien ya tiene perfil no gasta cupo ni cambia de colegio aunque traiga otro código.
reset role;
select pg_temp.registro('00000000-0000-0000-0000-0000000000a1', jsonb_build_object('codigo_registro', pg_temp.v('B')));
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.verificar(aceptar_invitacion() = 'docente' and mi_colegio() = '10000000-0000-0000-0000-000000000001', 'quien ya tiene perfil sigue en su colegio');
reset role;
select pg_temp.verificar((select usados from enlaces_registro where codigo = pg_temp.v('B')) = 1, 'y no gasta cupo del otro enlace');

-- ------------------------------------------------ Las invitaciones por correo siguen igual y van primero
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.debe_fallar($$select invitar('x@x.co', 'X', 'coordinador')$$, 'el coordinador sigue sin invitar coordinadores');
select pg_temp.soy('00000000-0000-0000-0000-0000000000d0');
select invitar('jefe@x.co', 'Jefe', 'coordinador', '10000000-0000-0000-0000-000000000001');
reset role;
select pg_temp.registro('00000000-0000-0000-0000-0000000000ea', jsonb_build_object('codigo_registro', pg_temp.v('A'), 'nombre', 'Otro Nombre'));
set role supabase_auth_admin;
select pg_temp.verificar(antes_de_crear_usuario(pg_temp.evento('Jefe@x.co')) = '{}', 'el gancho sigue dejando crear a quien tiene invitación');
reset role;
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000ea');
select pg_temp.verificar(aceptar_invitacion() = 'coordinador', 'con invitación y código a la vez gana la invitación (rol coordinador)');
select pg_temp.verificar((select nombre from perfiles where id = auth.uid()) = 'Jefe', 'y el nombre es el de la invitación');
reset role;
select pg_temp.verificar((select usados from enlaces_registro where codigo = pg_temp.v('A')) = 2, 'y el enlace no gasta cupo');
select pg_temp.verificar((select aceptada is not null from invitaciones where correo = 'jefe@x.co'), 'la invitación queda aceptada');

-- ------------------------------------------------ Lo demás sigue igual
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000e1');
select pg_temp.verificar((select count(*) from invitaciones) = 0, 'la docente nueva no ve invitaciones');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar((select count(*) from perfiles where colegio_id = '10000000-0000-0000-0000-000000000001' and rol = 'docente') >= 3, 'el coordinador ve a los docentes que entraron por enlace');
reset role;
