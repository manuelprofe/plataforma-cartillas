-- 029: registro de docentes por enlace compartido (17 dic 2026). La 026 está reservada.
-- Idempotente: se puede correr dos veces sin daño. Va después de la 019 (colegios activos) y es
-- compatible con 024, 025, 027 y 028. SOLO REDACTADA: la aplica Manuel, nadie más.
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
-- Ficha: docs/fichas/registro-por-enlace.md. Pasos de Manuel: supabase/PASOS-MANUEL.md (migración 029).
--
-- Qué hace:
--   1. Crea la tabla enlaces_registro: un enlace por colegio, con un código aleatorio de 12 letras y
--      números sin confusiones (unos 59 bits, imposible de adivinar), vencimiento, cupo máximo,
--      cuántos lo usaron, si sigue activo y quién lo creó. Tiene la seguridad por filas encendida y
--      ningún permiso para anon ni authenticated: solo se toca con las funciones de abajo.
--   2. Crea las funciones crear_enlace_registro, lista_enlaces_registro y desactivar_enlace_registro:
--      el dueño las usa en cualquier colegio y el coordinador solo en el suyo; el docente no puede.
--   3. Crea consultar_enlace_registro(código): la única función que puede llamar quien aún no tiene
--      cuenta (rol anon). Solo dice si el enlace sirve y el nombre del colegio; no distingue entre un
--      código que no existe, uno vencido, uno lleno, uno desactivado o de un colegio inactivo.
--   4. Amplía antes_de_crear_usuario (gancho "Before User Created" de Supabase Auth): además de las
--      sesiones anónimas y las invitaciones vigentes, deja crear la cuenta de quien llega con el
--      código de un enlace que sirve. El código viaja en user_metadata.codigo_registro, que el
--      registro (signUp con options.data) manda y que Auth entrega al gancho en
--      evento.user.user_metadata. Ese dato lo puede editar el propio usuario, así que NUNCA se confía
--      en él: se revalida en el servidor aquí y otra vez al confirmar el correo.
--   5. Amplía aceptar_invitacion: sin invitación, y solo con el correo ya confirmado, si el usuario
--      trae el código de un enlace que sirve en ese momento (activo, sin vencer, con cupo y de un
--      colegio activo), recibe su perfil de DOCENTE en el colegio del enlace y el enlace cuenta un uso.
--      El rol sale del enlace y siempre es 'docente'; ni el rol ni el colegio se leen de lo que mande
--      el cliente. La fila del enlace se bloquea (for update), así que dos confirmaciones a la vez no
--      pasan del cupo. Las invitaciones por correo siguen primero y no cambian.
--
-- Qué ve y puede hacer cada rol:
--   - Dueño: crea, lista y desactiva enlaces de cualquier colegio activo.
--   - Coordinador: crea, lista y desactiva solo los de su colegio.
--   - Docente, niño (sesión anónima) y anon: ninguna función de gestión; no leen la tabla.
--   - anon y authenticated: pueden llamar consultar_enlace_registro (nombre del colegio y nada más).
--   - supabase_auth_admin: ejecuta el gancho (usage en el esquema public y execute en la función).
--
-- Límites: 5 enlaces vigentes por colegio, vencimiento de 1 a 90 días y cupo de 1 a 200 docentes.
-- El cupo se gasta al CONFIRMAR el correo, no al registrarse: quien nunca confirma no ocupa lugar.
--
-- Qué NO cambia: anónimos (niños), invitaciones por correo (14 días), permisos actuales, la Edge
-- Function invitar ni la confirmación de correo, que debe seguir activada.

begin;

-- ---------------------------------------------------------------- 1. Tabla

create table if not exists public.enlaces_registro (
  id uuid primary key default gen_random_uuid(),
  colegio_id uuid not null references public.colegios (id) on delete cascade,
  -- 12 caracteres de un alfabeto de 31 sin letras que se confundan (ni I, L, O, 0 ni 1).
  codigo text not null unique check (codigo ~ '^[A-HJKMNP-Z2-9]{12}$'),
  creado_por uuid references public.perfiles (id) on delete set null,
  creado timestamptz not null default now(),
  vence timestamptz not null,
  cupo integer not null check (cupo between 1 and 500),
  usados integer not null default 0 check (usados >= 0),
  activo boolean not null default true,
  constraint enlaces_registro_vence_despues check (vence > creado),
  constraint enlaces_registro_usados_en_cupo check (usados <= cupo)
);
create index if not exists enlaces_registro_colegio on public.enlaces_registro (colegio_id, creado desc);

alter table public.enlaces_registro enable row level security;
-- Sin políticas y sin permisos: solo las funciones de esta migración (security definer) la tocan.
revoke all on table public.enlaces_registro from public, anon, authenticated;

-- ---------------------------------------------------------------- 2. Utilidades internas

-- Deja el código en mayúsculas y sin guiones ni espacios; null si no tiene la forma de un código.
create or replace function public.normalizar_codigo_registro(p text) returns text
language sql immutable set search_path = public as
$$
  select case
    when upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')) ~ '^[A-HJKMNP-Z2-9]{12}$'
      then upper(regexp_replace(p, '[^A-Za-z0-9]', '', 'g'))
  end
$$;

-- ¿Sirve este enlace ahora mismo? Activo, sin vencer, con cupo y de un colegio activo (019).
create or replace function public.enlace_sirve(e public.enlaces_registro) returns boolean
language sql stable security definer set search_path = public as
$$
  select e.activo and e.vence > now() and e.usados < e.cupo and colegio_activo(e.colegio_id)
$$;

revoke execute on function public.normalizar_codigo_registro(text), public.enlace_sirve(public.enlaces_registro)
  from public, anon, authenticated;

-- ---------------------------------------------------------------- 3. Gestión (dueño y coordinador)

create or replace function public.crear_enlace_registro(p_colegio uuid default null, p_dias integer default 30, p_cupo integer default 30)
returns jsonb
language plpgsql security definer set search_path = public, extensions as
$$
declare
  rol text := mi_rol();
  col uuid;
  cod text;
  nuevo enlaces_registro;
  letras constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
begin
  if rol = 'dueno' then
    col := p_colegio;
    if col is null then
      raise exception 'Falta el colegio del enlace';
    end if;
  elsif rol = 'coordinador' then
    col := mi_colegio();
    if p_colegio is not null and p_colegio <> col then
      raise exception 'El coordinador crea enlaces de su colegio';
    end if;
  else
    raise exception 'No puede crear enlaces de registro';
  end if;
  if not exists (select 1 from colegios where id = col and activo) then
    raise exception 'Ese colegio no existe o está desactivado';
  end if;
  if p_dias is null or p_dias not between 1 and 90 then
    raise exception 'El enlace puede durar de 1 a 90 días';
  end if;
  if p_cupo is null or p_cupo not between 1 and 200 then
    raise exception 'El cupo va de 1 a 200 docentes';
  end if;
  if (select count(*) from enlaces_registro e where e.colegio_id = col and enlace_sirve(e)) >= 5 then
    raise exception 'Ese colegio ya tiene 5 enlaces vigentes; desactive alguno antes de crear otro';
  end if;
  loop
    select string_agg(substr(letras, 1 + get_byte(b, i) % length(letras), 1), '')
      into cod
      from (select gen_random_bytes(12) as b) x, generate_series(0, 11) as i;
    exit when not exists (select 1 from enlaces_registro where codigo = cod);
  end loop;
  insert into enlaces_registro (colegio_id, codigo, creado_por, vence, cupo)
    values (col, cod, auth.uid(), now() + make_interval(days => p_dias), p_cupo)
    returning * into nuevo;
  return jsonb_build_object('id', nuevo.id, 'codigo', nuevo.codigo, 'vence', nuevo.vence, 'cupo', nuevo.cupo);
end
$$;

-- Los enlaces que ve cada rol: el dueño los de cualquier colegio (o uno), el coordinador los del suyo.
create or replace function public.lista_enlaces_registro(p_colegio uuid default null)
returns table (id uuid, colegio_id uuid, codigo text, creado timestamptz, vence timestamptz, cupo integer, usados integer, activo boolean, vigente boolean)
language sql stable security definer set search_path = public as
$$
  select e.id, e.colegio_id, e.codigo, e.creado, e.vence, e.cupo, e.usados, e.activo, enlace_sirve(e)
  from enlaces_registro e
  where (mi_rol() = 'dueno' and (p_colegio is null or e.colegio_id = p_colegio))
     or (mi_rol() = 'coordinador' and e.colegio_id = mi_colegio())
  order by e.creado desc
  limit 50
$$;

create or replace function public.desactivar_enlace_registro(p_id uuid) returns void
language plpgsql security definer set search_path = public as
$$
declare
  rol text := mi_rol();
begin
  if rol not in ('dueno', 'coordinador') then
    raise exception 'No puede desactivar enlaces de registro';
  end if;
  update enlaces_registro set activo = false
    where id = p_id and (rol = 'dueno' or colegio_id = mi_colegio());
  if not found then
    raise exception 'Ese enlace no existe';
  end if;
end
$$;

-- ---------------------------------------------------------------- 4. Consulta pública mínima

-- Para la pantalla /adultos/registro: ¿sirve este código y de qué colegio es? Nada más. El código
-- es lo único que protege la respuesta; con unos 59 bits no se adivina.
create or replace function public.consultar_enlace_registro(p_codigo text) returns jsonb
language plpgsql stable security definer set search_path = public as
$$
declare
  cod text := normalizar_codigo_registro(p_codigo);
  nombre_colegio text;
begin
  if cod is not null then
    select c.nombre into nombre_colegio
      from enlaces_registro e join colegios c on c.id = e.colegio_id
      where e.codigo = cod and enlace_sirve(e);
  end if;
  if nombre_colegio is null then
    return jsonb_build_object('sirve', false);
  end if;
  return jsonb_build_object('sirve', true, 'colegio', nombre_colegio);
end
$$;

-- ---------------------------------------------------------------- 5. Gancho de Auth y aceptación

-- Gancho "Before User Created" de Supabase Auth (Authentication → Hooks). El evento trae
-- {"metadata": {...}, "user": {"email", "is_anonymous", "user_metadata": {...}, ...}}. Deja crear:
--   a) sesiones anónimas (los niños), b) correos con invitación vigente (14 días) y
--   c) correos que llegan con el código de un enlace de registro que sirve ahora.
-- No gasta cupo (eso pasa al confirmar el correo) y no revela por qué rechaza.
create or replace function public.antes_de_crear_usuario(evento jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as
$$
declare
  v_correo text := lower(nullif(trim(evento -> 'user' ->> 'email'), ''));
  v_anonimo boolean := coalesce((evento -> 'user' ->> 'is_anonymous')::boolean, false);
  v_meta jsonb := evento -> 'user' -> 'user_metadata';
  -- Solo vale si el código viaja como texto (no como lista ni número).
  v_codigo text := case when jsonb_typeof(v_meta -> 'codigo_registro') = 'string'
                        then normalizar_codigo_registro(v_meta ->> 'codigo_registro') end;
begin
  if v_anonimo and v_correo is null then
    return '{}'::jsonb;
  end if;
  if v_correo is not null and exists (
    select 1 from invitaciones where correo = v_correo and aceptada is null and creado > now() - interval '14 days'
  ) then
    return '{}'::jsonb;
  end if;
  if v_correo is not null and not v_anonimo and v_codigo is not null and exists (
    select 1 from enlaces_registro e where e.codigo = v_codigo and enlace_sirve(e)
  ) then
    return '{}'::jsonb;
  end if;
  return jsonb_build_object('error', jsonb_build_object('http_code', 403, 'message', 'Para crear una cuenta hace falta una invitación o un enlace de registro vigente'));
end
$$;

-- Quien entra con el enlace del correo (correo confirmado) recibe su perfil si tiene una invitación
-- vigente (14 días) o, si no, si trae el código de un enlace de registro que sirve. Devuelve el rol,
-- o null si no hay invitación, enlace ni perfil activo.
create or replace function public.aceptar_invitacion() returns text
language plpgsql security definer set search_path = public as
$$
declare
  usuario record;
  inv invitaciones;
  enl enlaces_registro;
  v_codigo text;
  v_nombre text;
begin
  if exists (select 1 from perfiles where id = auth.uid()) then
    return mi_rol();
  end if;
  select id, email, email_confirmed_at, raw_user_meta_data into usuario from auth.users where id = auth.uid();
  if usuario.email is null or usuario.email_confirmed_at is null then
    return null;
  end if;
  select * into inv from invitaciones
    where correo = lower(usuario.email) and aceptada is null and creado > now() - interval '14 days'
    for update;
  if found then
    insert into perfiles (id, colegio_id, rol, nombre, correo)
      values (usuario.id, inv.colegio_id, inv.rol, inv.nombre, lower(usuario.email));
    update invitaciones set aceptada = now() where id = inv.id;
    return inv.rol;
  end if;

  -- Registro por enlace. Un aparato de niño (sesión anónima con estudiante) nunca llega aquí.
  if exists (select 1 from sesiones_estudiante where usuario_id = usuario.id) then
    return null;
  end if;
  if jsonb_typeof(usuario.raw_user_meta_data -> 'codigo_registro') = 'string' then
    v_codigo := normalizar_codigo_registro(usuario.raw_user_meta_data ->> 'codigo_registro');
  end if;
  if v_codigo is null then
    return null;
  end if;
  -- Se bloquea la fila del enlace: el cupo se revisa y se gasta sin carreras.
  select * into enl from enlaces_registro where codigo = v_codigo for update;
  if not found or not enlace_sirve(enl) then
    return null;
  end if;
  -- Otra llamada del mismo usuario pudo crear el perfil mientras esperaba el bloqueo.
  if exists (select 1 from perfiles where id = usuario.id) then
    return mi_rol();
  end if;
  v_nombre := left(btrim(regexp_replace(coalesce(usuario.raw_user_meta_data ->> 'nombre', ''), '[[:cntrl:]]', '', 'g')), 80);
  if v_nombre = '' then
    v_nombre := left(split_part(lower(usuario.email), '@', 1), 80);
  end if;
  -- El rol es siempre docente y el colegio es el del enlace: nada de eso viene del cliente.
  insert into perfiles (id, colegio_id, rol, nombre, correo)
    values (usuario.id, enl.colegio_id, 'docente', v_nombre, lower(usuario.email));
  update enlaces_registro set usados = usados + 1 where id = enl.id;
  return 'docente';
end
$$;

-- ---------------------------------------------------------------- 6. Permisos

-- Las funciones nuevas nacen ejecutables por anon en Supabase: se cierran y se abre solo lo debido.
revoke execute on function
  public.crear_enlace_registro(uuid, integer, integer),
  public.lista_enlaces_registro(uuid),
  public.desactivar_enlace_registro(uuid),
  public.consultar_enlace_registro(text)
  from public, anon, authenticated;
grant execute on function
  public.crear_enlace_registro(uuid, integer, integer),
  public.lista_enlaces_registro(uuid),
  public.desactivar_enlace_registro(uuid)
  to authenticated;
-- La pantalla de registro la abre alguien sin cuenta (anon) o con la sesión de otra persona.
grant execute on function public.consultar_enlace_registro(text) to anon, authenticated;

-- aceptar_invitacion sigue como estaba: la llama el adulto con sesión, nunca anon.
revoke execute on function public.aceptar_invitacion() from public, anon;
grant execute on function public.aceptar_invitacion() to authenticated;

-- El gancho lo ejecuta solo Supabase Auth, que necesita usar el esquema public y ejecutar la función.
revoke execute on function public.antes_de_crear_usuario(jsonb) from public, anon, authenticated;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'supabase_auth_admin') then
    grant usage on schema public to supabase_auth_admin;
    grant execute on function public.antes_de_crear_usuario(jsonb) to supabase_auth_admin;
  end if;
end $$;

commit;

-- Comprobación: debe dar 0 enlaces al aplicarla por primera vez y ningún error.
select count(*) as enlaces_registro from public.enlaces_registro;

-- ---------------------------------------------------------------- 7. Cómo deshacer esta migración
-- Ejecutar manualmente solo si se necesita revertir la 029. Los docentes que ya se registraron por
-- enlace conservan su perfil (no se toca); lo que se pierde es la tabla de enlaces y su historial.
-- Antes, en Authentication → Hooks, el gancho sigue siendo public.antes_de_crear_usuario: no hay que
-- cambiarlo, porque abajo se restaura su definición de la 002 (invitaciones y anónimos solamente).
--
-- begin;
--
-- create or replace function public.antes_de_crear_usuario(evento jsonb) returns jsonb
-- language plpgsql stable security definer set search_path = public as
-- $$
-- declare
--   v_correo text := lower(nullif(trim(evento -> 'user' ->> 'email'), ''));
-- begin
--   if coalesce((evento -> 'user' ->> 'is_anonymous')::boolean, false) and v_correo is null then
--     return '{}'::jsonb;
--   end if;
--   if v_correo is not null and exists (
--     select 1 from invitaciones where correo = v_correo and aceptada is null and creado > now() - interval '14 days'
--   ) then
--     return '{}'::jsonb;
--   end if;
--   return jsonb_build_object('error', jsonb_build_object('http_code', 403, 'message', 'Para crear una cuenta hace falta una invitación'));
-- end
-- $$;
--
-- create or replace function public.aceptar_invitacion() returns text
-- language plpgsql security definer set search_path = public as
-- $$
-- declare
--   usuario record;
--   inv invitaciones;
-- begin
--   if exists (select 1 from perfiles where id = auth.uid()) then
--     return mi_rol();
--   end if;
--   select id, email, email_confirmed_at into usuario from auth.users where id = auth.uid();
--   if usuario.email is null or usuario.email_confirmed_at is null then
--     return null;
--   end if;
--   select * into inv from invitaciones
--     where correo = lower(usuario.email) and aceptada is null and creado > now() - interval '14 days'
--     for update;
--   if not found then
--     return null;
--   end if;
--   insert into perfiles (id, colegio_id, rol, nombre, correo)
--     values (usuario.id, inv.colegio_id, inv.rol, inv.nombre, lower(usuario.email));
--   update invitaciones set aceptada = now() where id = inv.id;
--   return inv.rol;
-- end
-- $$;
--
-- drop function if exists public.consultar_enlace_registro(text);
-- drop function if exists public.desactivar_enlace_registro(uuid);
-- drop function if exists public.lista_enlaces_registro(uuid);
-- drop function if exists public.crear_enlace_registro(uuid, integer, integer);
-- drop function if exists public.enlace_sirve(public.enlaces_registro);
-- drop function if exists public.normalizar_codigo_registro(text);
-- drop table if exists public.enlaces_registro;
--
-- commit;
