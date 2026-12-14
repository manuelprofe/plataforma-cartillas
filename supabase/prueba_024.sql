-- Prueba local de la migración 024 (partes del docente y de la familia) (psql -v ON_ERROR_STOP=1 -f supabase/prueba_024.sql sobre una base vacía).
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

-- ------------------------------------------------ Tanda 3 del docente: asistencia, notas y bitácora
select pg_temp.verificar(guardar_asistencia(pg_temp.v('grupo1')::uuid, hoy_co(),
  jsonb_build_array(jsonb_build_object('estudiante', pg_temp.v('ana'), 'estado', 'presente'),
                    jsonb_build_object('estudiante', pg_temp.v('luis'), 'estado', 'ausente'))) = 2, 'el docente marca la asistencia del día');
select pg_temp.verificar(guardar_asistencia(pg_temp.v('grupo1')::uuid, hoy_co(),
  jsonb_build_array(jsonb_build_object('estudiante', pg_temp.v('luis'), 'estado', 'excusa'))) = 1, 'corregir una marca no la duplica');
select pg_temp.verificar((select count(*) from asistencia) = 2 and (select estado from asistencia where estudiante_id = pg_temp.v('luis')::uuid) = 'excusa', 'la asistencia queda una por niño y día');
select pg_temp.debe_fallar(format('select guardar_asistencia(%L, hoy_co() + 1, ''[]'')', pg_temp.v('grupo1')), 'asistencia de una fecha futura');
select pg_temp.debe_fallar('insert into asistencia (grupo_id, estudiante_id, fecha, estado) values (' || quote_literal(pg_temp.v('grupo1')) || ', ' || quote_literal(pg_temp.v('ana')) || ', hoy_co() - 1, ''presente'')', 'nadie escribe asistencia directo en la tabla');

select pg_temp.verificar(guardar_notas(pg_temp.v('grupo1')::uuid, 1::smallint, 'Matemáticas',
  jsonb_build_array(jsonb_build_object('estudiante', pg_temp.v('ana'), 'valor', 4.5, 'observacion', 'Suma con seguridad'))) = 1, 'el docente prepara una nota del periodo');
select pg_temp.verificar(publicar_notas(pg_temp.v('grupo1')::uuid, 1::smallint) = 1, 'el docente publica las notas del periodo');
select guardar_notas(pg_temp.v('grupo1')::uuid, 1::smallint, 'Matemáticas', jsonb_build_array(jsonb_build_object('estudiante', pg_temp.v('ana'), 'valor', 4.8)));
select pg_temp.verificar((select not publicada and valor = 4.8 from notas_periodo where estudiante_id = pg_temp.v('ana')::uuid), 'cambiar una nota publicada la deja sin publicar');
select pg_temp.debe_fallar(format('select guardar_notas(%L, 1::smallint, ''Matemáticas'', jsonb_build_array(jsonb_build_object(''estudiante'', %L, ''valor'', 6)))', pg_temp.v('grupo1'), pg_temp.v('ana')), 'una nota por encima de 5.0');

insert into t select 'nota1', anotar_bitacora(pg_temp.v('ana')::uuid, 'Hoy explicó la suma a un compañero', 'Colabora')::text;
select pg_temp.verificar((select count(*) from bitacora_docente) = 1, 'el docente anota y lee su bitácora');

-- Docente Tres (mismo colegio, otro grupo) no toca el grupo de Docente Uno.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.verificar((select count(*) from bitacora_docente) = 0, 'otro docente no lee la bitácora ajena');
select pg_temp.debe_fallar(format('select guardar_asistencia(%L, hoy_co(), ''[]'')', pg_temp.v('grupo1')), 'otro docente no marca asistencia en un grupo ajeno');
select pg_temp.debe_fallar(format('select anotar_bitacora(%L, ''x'')', pg_temp.v('ana')), 'otro docente no anota en la bitácora de un niño ajeno');

-- El coordinador del colegio ve asistencia y notas, pero nunca la bitácora.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a3');
select pg_temp.verificar((select count(*) from asistencia) = 2 and (select count(*) from notas_periodo) = 1, 'el coordinador ve asistencia y notas de su colegio');
select pg_temp.verificar((select count(*) from bitacora_docente) = 0, 'el coordinador no lee la bitácora del docente');
select pg_temp.debe_fallar(format('select anotar_bitacora(%L, ''x'')', pg_temp.v('ana')), 'el coordinador no escribe en la bitácora');

-- El docente de otro colegio no ve nada.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a2');
select pg_temp.verificar((select count(*) from asistencia) + (select count(*) from notas_periodo) = 0, 'otro colegio no ve asistencia ni notas');

reset role;
set role anon;
select pg_temp.debe_fallar('select * from bitacora_docente', 'sin sesión no se lee la bitácora');
select pg_temp.debe_fallar('select * from notas_periodo', 'sin sesión no se leen las notas');
reset role;

-- ------------------------------------------------ Familia (024): es_mio, notas publicadas, chat anónimo y modo anuncios

-- El docente deja lista una nota publicada de Ana y otra sin publicar de Luis, y abre el chat.
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select pg_temp.verificar(guardar_notas(pg_temp.v('grupo1')::uuid, 1::smallint, 'Español',
  jsonb_build_array(jsonb_build_object('estudiante', pg_temp.v('luis'), 'valor', 3.5, 'observacion', 'Sigue practicando'))) = 1,
  'el docente prepara una nota de Español para Luis');
select pg_temp.verificar(publicar_notas(pg_temp.v('grupo1')::uuid, 1::smallint, 'Matemáticas') = 1, 'el docente publica solo la nota de Matemáticas');
select chat_enviar_docente(pg_temp.v('grupo1')::uuid, 'Bienvenidas las familias al chat del grupo');

-- La autorización la dio el colegio, y cada aparato entra por la puerta del niño con código y PIN.
reset role;
update estudiantes set autorizacion = hoy_co() where grupo_id = pg_temp.v('grupo1')::uuid;
set role authenticated;
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar(entrar_estudiante(pg_temp.v('codigo1'), pg_temp.v('ana')::uuid, '123') = 'ok', 'Ana entra en el aparato uno');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar(entrar_estudiante(pg_temp.v('codigo1'), pg_temp.v('luis')::uuid, '456') = 'ok', 'Luis entra en el aparato dos');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b3');

-- es_mio: cada aparato solo ve al niño que entró en él.
select pg_temp.verificar(pg_temp.mensaje(format('select * from notas_familia(%L)', pg_temp.v('ana'))) like '%no entró en este aparato%',
  'un aparato sin niños no ve notas de nadie');
select pg_temp.debe_fallar(format('select * from chat_familia(%L)', pg_temp.v('ana')), 'un aparato sin niños no lee el chat');
select pg_temp.debe_fallar(format('select * from asistencia_familia(%L, hoy_co() - 30)', pg_temp.v('ana')), 'un aparato sin niños no ve la asistencia');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar(pg_temp.mensaje(format('select * from notas_familia(%L)', pg_temp.v('luis'))) like '%no entró en este aparato%',
  'el aparato de Ana no ve las notas de Luis');
select pg_temp.debe_fallar(format('select * from chat_familia(%L)', pg_temp.v('luis')), 'el aparato de Ana no lee el chat de Luis');
select pg_temp.debe_fallar(format('select * from asistencia_familia(%L, hoy_co() - 30)', pg_temp.v('luis')), 'el aparato de Ana no ve la asistencia de Luis');
select pg_temp.verificar((select estado from asistencia_familia(pg_temp.v('ana')::uuid, hoy_co() - 30)) = 'presente', 'la familia de Ana ve su asistencia de hoy');

-- Solo las notas publicadas llegan a la familia; publicar y retirar se nota en el acto.
select pg_temp.verificar((select count(*) from notas_familia(pg_temp.v('ana')::uuid)) = 1
  and (select materia || ' ' || valor from notas_familia(pg_temp.v('ana')::uuid)) = 'Matemáticas 4.8', 'la familia de Ana ve su nota publicada');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar((select count(*) from notas_familia(pg_temp.v('luis')::uuid)) = 0, 'la nota sin publicar no llega a la familia');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select publicar_notas(pg_temp.v('grupo1')::uuid, 1::smallint, 'Español');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar((select count(*) from notas_familia(pg_temp.v('luis')::uuid)) = 1, 'al publicarla, la familia de Luis la ve');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select publicar_notas(pg_temp.v('grupo1')::uuid, 1::smallint, 'Español', false);
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar((select count(*) from notas_familia(pg_temp.v('luis')::uuid)) = 0, 'al retirarla, la familia deja de verla');
select pg_temp.verificar((select count(*) from notas_periodo) = 0, 'la familia no lee notas_periodo directo');
select pg_temp.debe_fallar($$update notas_periodo set publicada = true$$, 'la familia no publica notas por su cuenta');

-- Chat anónimo y modo anuncios: por defecto solo escribe el docente.
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select bool_and(not familias_escriben) from chat_familia(pg_temp.v('ana')::uuid)), 'el chat arranca en modo anuncios');
select pg_temp.verificar(pg_temp.mensaje(format('select chat_enviar_familia(%L, ''Hola'')', pg_temp.v('ana'))) like '%solo el docente escribe%',
  'en modo anuncios la familia no escribe');
select pg_temp.verificar((select autor from chat_familia(pg_temp.v('ana')::uuid)) = 'El docente', 'la familia lee el anuncio del docente');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select chat_ajustar(pg_temp.v('grupo1')::uuid, true);
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.verificar((select bool_and(familias_escriben) from chat_familia(pg_temp.v('ana')::uuid)), 'la familia ve que el docente abrió el chat');
select pg_temp.verificar(pg_temp.mensaje(format('select chat_enviar_familia(%L, ''Hola'')', pg_temp.v('ana'))) like '%acepte las normas%',
  'sin aceptar las normas la familia no escribe');
select chat_aceptar_normas(pg_temp.v('ana')::uuid);
select pg_temp.verificar(chat_enviar_familia(pg_temp.v('ana')::uuid, 'Gracias por el aviso de la cita') is not null, 'con las normas aceptadas la familia escribe');
select pg_temp.verificar((select count(*) from chat_familia(pg_temp.v('ana')::uuid) where mio and autor = 'Ustedes') = 1, 'la familia ve su mensaje como "Ustedes"');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar((select autor from chat_familia(pg_temp.v('luis')::uuid) where mensaje = 'Gracias por el aviso de la cita') = 'Una familia',
  'otra familia ve el mensaje sin el apodo del niño');
select pg_temp.verificar((select not mio from chat_familia(pg_temp.v('luis')::uuid) where mensaje = 'Gracias por el aviso de la cita'), 'el mensaje ajeno no sale como propio');

-- El docente oculta un mensaje (queda archivado) y otro docente no puede ocultarlo.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
insert into t select 'msg_ana', id::text from chat_grupo where autor = 'familia' and not oculto;
select pg_temp.soy('00000000-0000-0000-0000-0000000000a5');
select pg_temp.debe_fallar(format('select chat_ocultar(%L)', pg_temp.v('msg_ana')), 'otro docente no oculta un mensaje ajeno');
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select chat_ocultar(pg_temp.v('msg_ana')::uuid);
select pg_temp.verificar((select count(*) from chat_grupo where oculto) = 1, 'ocultar archiva el mensaje y no lo borra');
select pg_temp.soy('00000000-0000-0000-0000-0000000000b2');
select pg_temp.verificar((select count(*) from chat_familia(pg_temp.v('luis')::uuid)) = 1
  and not exists (select 1 from chat_familia(pg_temp.v('luis')::uuid) where mensaje = 'Gracias por el aviso de la cita'),
  'el mensaje oculto ya no llega a la familia');

-- De vuelta al modo anuncios, la familia deja de escribir y tampoco escribe en la tabla.
select pg_temp.soy('00000000-0000-0000-0000-0000000000a1');
select chat_ajustar(pg_temp.v('grupo1')::uuid, false);
select pg_temp.soy('00000000-0000-0000-0000-0000000000b1');
select pg_temp.debe_fallar(format('select chat_enviar_familia(%L, ''Otra vez'')', pg_temp.v('ana')), 'al volver al modo anuncios la familia ya no escribe');
select pg_temp.debe_fallar(format($$insert into chat_grupo (grupo_id, autor, estudiante_id, mensaje) values (%L, 'familia', %L, 'x')$$,
  pg_temp.v('grupo1'), pg_temp.v('ana')), 'la familia no escribe en la tabla del chat directo');
select pg_temp.verificar((select count(*) from bitacora_docente) = 0, 'la familia no lee la bitácora del docente');

reset role;
set role anon;
select pg_temp.debe_fallar(format('select * from notas_familia(%L)', pg_temp.v('ana')), 'sin sesión no se ejecutan las funciones de la familia');
select pg_temp.debe_fallar(format('select * from chat_familia(%L)', pg_temp.v('ana')), 'sin sesión no se lee el chat de la familia');
reset role;
\echo 'PRUEBA 024 (docente y familia): TODAS PASARON'
