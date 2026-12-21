-- 030: APLICADA por Manuel en Supabase (21 dic 2026; no volver a correrla) (reemplaza al borrador 026) — código único por niño entre todos los colegios, aparatos del salón
-- y renovación de tarjeta con cierre de sesiones (14 dic 2026).
-- Idempotente: se puede correr dos veces. Va después de la 025.
-- Cómo se aplicó: panel de Supabase → SQL Editor → pegar este
-- archivo completo → Run.
--
-- Decisiones de Manuel (9 y 14 dic 2026) y ficha docs/fichas/panel-estudiante-familia.md.
-- Qué hace:
--   1. Código único por niño entre todos los colegios (p. ej. SAN-301-MEVA): usa 3 letras del
--      colegio (colegios.sigla, asignada solo por el dueño al crear el colegio o justo después,
--      o derivada sin reescribir datos existentes), el grado y grupo (grupos.clave_grupo, o
--      derivado de grado y nombre) y de 1 a 5 iniciales escritas por el docente
--      (estudiantes.iniciales; nunca nombres completos, Ley 1581). Un índice único global en
--      estudiantes.codigo_acceso y un sufijo sin caracteres confusos (MEVA2, MEVA3...) impiden
--      duplicados entre colegios.
--   2. Cambio de grado o grupo (cambiar_grupo_estudiante) y lectura de tarjetas
--      (tarjetas_estudiantes): actualiza grupo_id y genera el nuevo código manteniendo el mismo
--      estudiantes.id para conservar el historial. Además del docente del grupo, el coordinador
--      del colegio puede ver los códigos y las tarjetas de todos los niños de su colegio
--      (incluidos los que promueve de grado), sin cambiar permisos de PIAR, bitácora ni otras
--      tablas previas y sin exponer imágenes (PIN).
--   3. Entrada por código único y PIN de tres imágenes (entrar_por_codigo): usa el mismo límite
--      de intentos por aparato (15 por hora en intentos_aparato) y las esperas progresivas del
--      PIN, sin revelar si un código existe antes de acertar el PIN.
--   4. Aparatos del salón (aparatos_salon y marcar_aparato_salon): el docente marca un aparato
--      anónimo como compartido del salón eligiendo duración de 1 h o 2 h (1 h por defecto); al
--      entrar en él la sesión no se recuerda (expira en la duración elegida y limpia el perfil
--      anterior del aparato).
--   5. Renovación de tarjeta (renovar_tarjeta_estudiante): el docente genera siempre un código
--      nuevo y un PIN nuevo (obligatorio y distinto del anterior), sube tarjeta_version y cierra
--      las sesiones recordadas del niño en todos los demás aparatos.
--   6. Compatibilidad total: no borra ni reescribe datos existentes; lista_grupo y
--      entrar_estudiante por código de grupo siguen funcionando igual con la aplicación actual.
-- Sin acceso para anon; seguridad por filas estricta en todas las tablas y funciones.

-- ---------------------------------------------------------------- 0. Columnas y tabla nueva

-- Sigla opcional de 3 letras por colegio (ej. SAN, JBM). Null en colegios previos hasta configurarla.
alter table public.colegios add column if not exists sigla text;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'colegios_sigla_formato') then
    alter table public.colegios add constraint colegios_sigla_formato
      check (sigla is null or sigla ~ '^[A-Z]{3}$');
  end if;
end $$;
create unique index if not exists colegios_sigla_unica
  on public.colegios (sigla) where sigla is not null;

-- Clave corta opcional del grupo para el código del niño (ej. 301, 3A).
alter table public.grupos add column if not exists clave_grupo text;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'grupos_clave_grupo_formato') then
    alter table public.grupos add constraint grupos_clave_grupo_formato
      check (clave_grupo is null or clave_grupo ~ '^[A-Z0-9]{1,6}$');
  end if;
end $$;
-- grupos se lee por columnas con nombre (002, 019): la nueva también se puede leer.
grant select (clave_grupo) on public.grupos to authenticated;

-- Código único global por niño, iniciales (1 a 5 letras, nunca nombre completo) y versión de tarjeta.
alter table public.estudiantes add column if not exists iniciales text;
alter table public.estudiantes add column if not exists codigo_acceso text;
alter table public.estudiantes add column if not exists tarjeta_version int not null default 1;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'estudiantes_iniciales_formato') then
    alter table public.estudiantes add constraint estudiantes_iniciales_formato
      check (iniciales is null or iniciales ~ '^[A-Z]{1,5}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'estudiantes_codigo_acceso_formato') then
    alter table public.estudiantes add constraint estudiantes_codigo_acceso_formato
      check (codigo_acceso is null or codigo_acceso ~ '^[A-Z]{3}-[A-Z0-9]{1,6}-[A-Z]{1,5}[2-9A-HJ-KM-NP-Z]{0,3}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'estudiantes_tarjeta_version_positiva') then
    alter table public.estudiantes add constraint estudiantes_tarjeta_version_positiva
      check (tarjeta_version >= 1);
  end if;
end $$;
create unique index if not exists estudiantes_codigo_acceso_unico
  on public.estudiantes (codigo_acceso) where codigo_acceso is not null;

-- Control de recordatorio, expiración y versión de tarjeta en sesiones_estudiante.
alter table public.sesiones_estudiante add column if not exists recordar boolean not null default true;
alter table public.sesiones_estudiante add column if not exists expira_en timestamptz;
alter table public.sesiones_estudiante add column if not exists tarjeta_version int not null default 1;

-- Aparatos marcados por el docente como compartidos del salón (no recuerdan sesión; 1 h o 2 h).
create table if not exists public.aparatos_salon (
  usuario_id uuid primary key references auth.users (id) on delete cascade,
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  marcado_por uuid references public.perfiles (id) on delete set null,
  etiqueta text check (etiqueta is null or char_length(trim(etiqueta)) between 1 and 60),
  duracion_horas smallint not null default 1,
  activo boolean not null default true,
  marcado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
alter table public.aparatos_salon add column if not exists duracion_horas smallint not null default 1;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'aparatos_salon_duracion_horas_valida') then
    alter table public.aparatos_salon add constraint aparatos_salon_duracion_horas_valida
      check (duracion_horas in (1, 2));
  end if;
end $$;
create index if not exists aparatos_salon_grupo
  on public.aparatos_salon (grupo_id) where activo;

-- ---------------------------------------------------------------- 1. Ayudas de formato y generación

-- Limpia tildes y espacios para validar iniciales de 1 a 5 letras mayúsculas.
create or replace function public.normalizar_iniciales(p_iniciales text)
returns text
language sql immutable as
$$
  select upper(translate(trim(coalesce(p_iniciales, '')), 'áéíóúüñÁÉÍÓÚÜÑ', 'AEIOUUNAEIOUUN'))
$$;

-- Devuelve la sigla de 3 letras del colegio. Si aún no fue configurada, la deriva del nombre
-- evitando caracteres confusos (I, L, O) sin modificar la fila de colegios.
create or replace function public.sigla_para_colegio(p_colegio uuid)
returns text
language plpgsql stable security definer set search_path = public as
$$
declare
  v_sigla text;
  v_nombre text;
  v_limpio text;
begin
  select sigla, nombre into v_sigla, v_nombre from public.colegios where id = p_colegio;
  if not found then
    raise exception 'Ese colegio no existe';
  end if;
  if v_sigla is not null then
    return v_sigla;
  end if;
  v_limpio := regexp_replace(
    upper(translate(coalesce(v_nombre, ''), 'áéíóúüñÁÉÍÓÚÜÑ', 'AEIOUUNAEIOUUN')),
    '[^A-HJ-KM-NP-Z]',
    '',
    'g'
  );
  return rpad(left(v_limpio, 3), 3, 'X');
end;
$$;

-- Devuelve el segmento de grado y grupo (ej. 301 o 3A). Usa grupos.clave_grupo si existe;
-- si no, lo deriva de grupos.grado y grupos.nombre sin reescribir datos previos.
create or replace function public.segmento_para_grupo(p_grupo uuid)
returns text
language plpgsql stable security definer set search_path = public as
$$
declare
  v_clave text;
  v_grado text;
  v_nombre text;
  v_nombre_limpio text;
  v_prefijo_grado text;
  v_ultimo_token text;
begin
  select clave_grupo, grado, nombre into v_clave, v_grado, v_nombre
    from public.grupos where id = p_grupo;
  if not found then
    raise exception 'Ese grupo no existe';
  end if;
  if v_clave is not null then
    return v_clave;
  end if;

  v_nombre_limpio := regexp_replace(
    upper(translate(coalesce(v_nombre, ''), 'áéíóúüñÁÉÍÓÚÜÑ', 'AEIOUUNAEIOUUN')),
    '[^A-Z0-9]',
    '',
    'g'
  );
  -- Si el nombre del grupo ya es corto y empieza por dígito (ej. '301', '3A', '3-A').
  if v_nombre_limpio ~ '^[0-9][A-Z0-9]{0,5}$' then
    return v_nombre_limpio;
  end if;

  if lower(trim(coalesce(v_grado, ''))) in ('preescolar', 'transicion', 'transición', '0', '0°', '0.°') then
    v_prefijo_grado := 'T';
  else
    v_prefijo_grado := coalesce(substring(trim(coalesce(v_grado, '')) from '^[0-9]{1,2}'), 'G');
  end if;

  v_ultimo_token := regexp_replace(
    upper(translate(coalesce(substring(trim(coalesce(v_nombre, '')) from '([^[:space:]-]+)$'), ''), 'áéíóúüñÁÉÍÓÚÜÑ', 'AEIOUUNAEIOUUN')),
    '[^A-Z0-9]',
    '',
    'g'
  );

  if char_length(v_ultimo_token) between 1 and 3
     and left(v_ultimo_token, char_length(v_prefijo_grado)) <> v_prefijo_grado then
    return left(v_prefijo_grado || v_ultimo_token, 6);
  end if;

  if char_length(v_ultimo_token) between 1 and 6 and v_ultimo_token ~ '^[0-9]' then
    return v_ultimo_token;
  end if;

  return left(v_prefijo_grado, 6);
end;
$$;

-- Genera un código único entre todos los colegios para un grupo y unas iniciales dadas.
-- Los sufijos de desempate evitan caracteres confusos (sin 0, 1, I, L, O) y arrancan en 2 (MEVA2).
create or replace function public.generar_codigo_estudiante(
  p_grupo uuid,
  p_iniciales text,
  p_estudiante_excluir uuid default null,
  p_evitar_codigo text default null
)
returns text
language plpgsql volatile security definer set search_path = public as
$$
declare
  v_ini text := normalizar_iniciales(p_iniciales);
  v_colegio uuid;
  v_base text;
  v_cand text;
  v_alfabeto constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  v_len int := length(v_alfabeto);
  i int;
  j int;
begin
  if v_ini !~ '^[A-Z]{1,5}$' then
    raise exception 'Las iniciales deben tener entre 1 y 5 letras';
  end if;

  select colegio_id into v_colegio from public.grupos where id = p_grupo;
  if not found then
    raise exception 'Ese grupo no existe';
  end if;

  v_base := sigla_para_colegio(v_colegio) || '-' || segmento_para_grupo(p_grupo) || '-' || v_ini;

  -- Serializa generaciones concurrentes con el mismo prefijo para evitar colisiones.
  perform pg_advisory_xact_lock(hashtext('codigo_estudiante:' || v_base));

  -- 1) Sin sufijo (ej. SAN-301-MEVA), salvo que se pida uno distinto al actual.
  if p_evitar_codigo is distinct from v_base
     and not exists (
       select 1 from public.estudiantes
        where codigo_acceso = v_base
          and (p_estudiante_excluir is null or id <> p_estudiante_excluir)
     ) then
    return v_base;
  end if;

  -- 2) Sufijo de 1 carácter sin confusos: 2..9, A..Z (sin I, L, O).
  for i in 1..v_len loop
    v_cand := v_base || substr(v_alfabeto, i, 1);
    if p_evitar_codigo is distinct from v_cand
       and not exists (
         select 1 from public.estudiantes
          where codigo_acceso = v_cand
            and (p_estudiante_excluir is null or id <> p_estudiante_excluir)
       ) then
      return v_cand;
    end if;
  end loop;

  -- 3) Sufijo de 2 caracteres sin confusos como respaldo.
  for i in 1..v_len loop
    for j in 1..v_len loop
      v_cand := v_base || substr(v_alfabeto, i, 1) || substr(v_alfabeto, j, 1);
      if p_evitar_codigo is distinct from v_cand
         and not exists (
           select 1 from public.estudiantes
            where codigo_acceso = v_cand
              and (p_estudiante_excluir is null or id <> p_estudiante_excluir)
         ) then
        return v_cand;
      end if;
    end loop;
  end loop;

  raise exception 'No fue posible generar un código único para esas iniciales';
end;
$$;

-- ---------------------------------------------------------------- 2. Configuración y gestión

-- Configura la sigla de 3 letras del colegio (solo el dueño; también puede darla al crear el colegio).
create or replace function public.configurar_sigla_colegio(p_colegio uuid, p_sigla text)
returns text
language plpgsql security definer set search_path = public as
$$
declare
  v_sigla text := upper(translate(trim(coalesce(p_sigla, '')), 'áéíóúüñÁÉÍÓÚÜÑ', 'AEIOUUNAEIOUUN'));
begin
  if mi_rol() is distinct from 'dueno' then
    raise exception 'Solo la administración de la plataforma configura la sigla del colegio';
  end if;
  if v_sigla !~ '^[A-Z]{3}$' then
    raise exception 'La sigla del colegio debe tener exactamente 3 letras';
  end if;
  update public.colegios set sigla = v_sigla where id = p_colegio;
  if not found then
    raise exception 'Ese colegio no existe';
  end if;
  return v_sigla;
end;
$$;

-- Configura la clave corta de grado y grupo (ej. 301, 3A). Solo docente titular o coordinador.
create or replace function public.configurar_clave_grupo(p_grupo uuid, p_clave text)
returns text
language plpgsql security definer set search_path = public as
$$
declare
  v_clave text := regexp_replace(
    upper(translate(trim(coalesce(p_clave, '')), 'áéíóúüñÁÉÍÓÚÜÑ', 'AEIOUUNAEIOUUN')),
    '[^A-Z0-9]',
    '',
    'g'
  );
begin
  if not mando_en_grupo(p_grupo) then
    raise exception 'No tienes acceso a este grupo';
  end if;
  if v_clave !~ '^[A-Z0-9]{1,6}$' then
    raise exception 'La clave del grupo debe tener entre 1 y 6 letras o números';
  end if;
  update public.grupos set clave_grupo = v_clave where id = p_grupo;
  return v_clave;
end;
$$;

-- Asigna o actualiza el código único de un niño a partir de las iniciales escritas por su docente.
create or replace function public.asignar_codigo_estudiante(p_estudiante uuid, p_iniciales text)
returns text
language plpgsql security definer set search_path = public as
$$
declare
  v_ini text := normalizar_iniciales(p_iniciales);
  v_grupo uuid;
  v_codigo text;
begin
  if not soy_docente_del_estudiante(p_estudiante) then
    raise exception 'Solo su docente asigna el código de este niño';
  end if;
  if v_ini !~ '^[A-Z]{1,5}$' then
    raise exception 'Las iniciales deben tener entre 1 y 5 letras';
  end if;

  select e.grupo_id into v_grupo
    from public.estudiantes e
    join public.grupos g on g.id = e.grupo_id
   where e.id = p_estudiante
     and e.archivado_en is null
     and g.archivado_en is null
     and colegio_activo(g.colegio_id);
  if not found then
    raise exception 'El estudiante o su grupo está archivado';
  end if;

  v_codigo := generar_codigo_estudiante(v_grupo, v_ini, p_estudiante);
  update public.estudiantes
     set iniciales = v_ini,
         codigo_acceso = v_codigo
   where id = p_estudiante;
  return v_codigo;
end;
$$;

-- Renueva la tarjeta de un niño: cambia siempre el código y el PIN (obligatorio y distinto
-- del anterior), sube tarjeta_version y cierra las sesiones recordadas en todos los demás aparatos.
drop function if exists public.renovar_tarjeta_estudiante(uuid, text, text);
create or replace function public.renovar_tarjeta_estudiante(
  p_estudiante uuid,
  p_nuevo_pin text,
  p_iniciales text default null
)
returns text
language plpgsql security definer set search_path = public, extensions as
$$
declare
  v_est record;
  v_ini text;
  v_codigo text;
begin
  if not soy_docente_del_estudiante(p_estudiante) then
    raise exception 'Solo su docente renueva la tarjeta de este niño';
  end if;
  if p_nuevo_pin is null or p_nuevo_pin !~ '^[0-9]{3}$' then
    raise exception 'Al renovar la tarjeta debes indicar un PIN nuevo de tres imágenes';
  end if;

  select e.id, e.grupo_id, e.iniciales, e.codigo_acceso, p.pin_hash
    into v_est
    from public.estudiantes e
    join public.estudiantes_pin p on p.estudiante_id = e.id
    join public.grupos g on g.id = e.grupo_id
   where e.id = p_estudiante
     and e.archivado_en is null
     and g.archivado_en is null
     and colegio_activo(g.colegio_id)
   for update of e, p;
  if not found then
    raise exception 'El estudiante o su grupo está archivado';
  end if;

  if v_est.pin_hash = crypt(p_nuevo_pin, v_est.pin_hash) then
    raise exception 'El PIN nuevo debe ser distinto del anterior';
  end if;

  if p_iniciales is not null then
    v_ini := normalizar_iniciales(p_iniciales);
    if v_ini !~ '^[A-Z]{1,5}$' then
      raise exception 'Las iniciales deben tener entre 1 y 5 letras';
    end if;
  else
    v_ini := v_est.iniciales;
  end if;

  if v_ini is null then
    raise exception 'Faltan las iniciales del niño para generar el código nuevo';
  end if;

  v_codigo := generar_codigo_estudiante(v_est.grupo_id, v_ini, p_estudiante, v_est.codigo_acceso);

  update public.estudiantes
     set iniciales = v_ini,
         codigo_acceso = v_codigo,
         tarjeta_version = tarjeta_version + 1
   where id = p_estudiante;

  update public.estudiantes_pin
     set pin_hash = crypt(p_nuevo_pin, gen_salt('bf')),
         intentos_fallidos = 0,
         esperas = 0,
         bloqueado_hasta = null
   where estudiante_id = p_estudiante;

  -- Cierra las sesiones recordadas en todos los aparatos donde había entrado el niño.
  delete from public.sesiones_estudiante where estudiante_id = p_estudiante;

  return v_codigo;
end;
$$;

-- Pasa a un niño a otro grupo o grado del mismo colegio: su id interno y todo su historial quedan
-- intactos y su código de acceso se regenera con el grado y grupo nuevos.
-- Lo hace su docente (si ambos grupos son suyos) o el coordinador del colegio.
create or replace function public.cambiar_grupo_estudiante(
  p_estudiante uuid,
  p_grupo_nuevo uuid,
  p_iniciales text default null
)
returns text
language plpgsql security definer set search_path = public as
$$
declare
  v_est record;
  v_colegio_nuevo uuid;
  v_ini text;
  v_codigo text;
begin
  select e.id, e.grupo_id, e.iniciales, g.colegio_id as colegio_actual
    into v_est
    from public.estudiantes e
    join public.grupos g on g.id = e.grupo_id
   where e.id = p_estudiante
     and e.archivado_en is null
     and colegio_activo(g.colegio_id)
   for update of e;
  if not found then
    raise exception 'Ese estudiante no está disponible para cambio de grupo';
  end if;

  select colegio_id into v_colegio_nuevo
    from public.grupos
   where id = p_grupo_nuevo
     and archivado_en is null
     and colegio_activo(colegio_id);
  if not found then
    raise exception 'El grupo destino no existe o está archivado';
  end if;

  if v_est.colegio_actual is distinct from v_colegio_nuevo then
    raise exception 'No se puede pasar un estudiante a otro colegio';
  end if;

  if not (
    (soy_docente_del_estudiante(p_estudiante) and soy_docente_de(p_grupo_nuevo))
    or (mi_rol() = 'coordinador' and v_est.colegio_actual = mi_colegio())
  ) then
    raise exception 'No tienes permiso para cambiar de grupo a este estudiante';
  end if;

  if p_iniciales is not null then
    v_ini := normalizar_iniciales(p_iniciales);
    if v_ini !~ '^[A-Z]{1,5}$' then
      raise exception 'Las iniciales deben tener entre 1 y 5 letras';
    end if;
  else
    v_ini := v_est.iniciales;
  end if;

  if v_ini is not null then
    v_codigo := generar_codigo_estudiante(p_grupo_nuevo, v_ini, p_estudiante);
  end if;

  update public.estudiantes
     set grupo_id = p_grupo_nuevo,
         iniciales = v_ini,
         codigo_acceso = v_codigo
   where id = p_estudiante;

  -- Tanto el docente del grupo destino como el coordinador del colegio reciben el código nuevo.
  return v_codigo;
end;
$$;

-- Códigos y tarjetas de los niños activos: los ven el docente de cada grupo y el coordinador
-- de todo su colegio (nunca otro colegio, ni el dueño, ni sesiones anónimas; nunca expone PIN).
create or replace function public.tarjetas_estudiantes(p_grupo uuid default null)
returns table (
  estudiante_id uuid,
  grupo_id uuid,
  grupo_nombre text,
  grado text,
  apodo text,
  avatar text,
  iniciales text,
  codigo_acceso text,
  tarjeta_version int,
  autorizado boolean
)
language sql stable security definer set search_path = public as
$$
  select
    e.id as estudiante_id,
    g.id as grupo_id,
    g.nombre as grupo_nombre,
    g.grado,
    e.apodo,
    e.avatar,
    e.iniciales,
    e.codigo_acceso,
    e.tarjeta_version,
    (e.autorizacion is not null) as autorizado
  from public.estudiantes e
  join public.grupos g on g.id = e.grupo_id
  where e.archivado_en is null
    and g.archivado_en is null
    and colegio_activo(g.colegio_id)
    and (p_grupo is null or g.id = p_grupo)
    and (
      (mi_rol() = 'docente' and g.docente_id = auth.uid())
      or (mi_rol() = 'coordinador' and g.colegio_id = mi_colegio())
    )
  order by g.grado, g.nombre, e.apodo
$$;

-- ---------------------------------------------------------------- 3. Aparatos del salón

-- Duración en horas (1 o 2) si el aparato actual está marcado como del salón; null si no.
create or replace function public.duracion_aparato_salon()
returns int
language sql stable security definer set search_path = public as
$$
  select a.duracion_horas::int
    from public.aparatos_salon a
    join public.grupos g on g.id = a.grupo_id
   where a.usuario_id = auth.uid()
     and a.activo
     and g.archivado_en is null
     and colegio_activo(g.colegio_id)
   limit 1
$$;

-- ¿El aparato actual (sesión anónima) está marcado como del salón?
create or replace function public.es_aparato_salon()
returns boolean
language sql stable security definer set search_path = public as
$$
  select public.duracion_aparato_salon() is not null
$$;

-- El docente del grupo marca (o desmarca) un aparato anónimo como «del salón» eligiendo
-- duración de sesión de 1 hora (por defecto) o 2 horas.
-- Al marcarlo como del salón, se borran de inmediato las sesiones recordadas en ese aparato.
drop function if exists public.marcar_aparato_salon(uuid, uuid, boolean, text);
create or replace function public.marcar_aparato_salon(
  p_usuario_id uuid,
  p_grupo uuid,
  p_es_salon boolean default true,
  p_etiqueta text default null,
  p_duracion_horas int default 1
)
returns void
language plpgsql security definer set search_path = public as
$$
declare
  v_etiq text := nullif(trim(coalesce(p_etiqueta, '')), '');
begin
  if not soy_docente_de(p_grupo) then
    raise exception 'Solo el docente del grupo marca aparatos del salón';
  end if;
  if p_duracion_horas is null or p_duracion_horas not in (1, 2) then
    raise exception 'La sesión en un aparato del salón solo puede durar 1 o 2 horas';
  end if;
  if not exists (
    select 1 from public.grupos
     where id = p_grupo and archivado_en is null and colegio_activo(colegio_id)
  ) then
    raise exception 'Ese grupo está archivado';
  end if;
  if p_usuario_id is null
     or not exists (
       select 1 from auth.users u
        where u.id = p_usuario_id
          and coalesce(u.email, '') = ''
          and not exists (select 1 from public.perfiles p where p.id = u.id)
     ) then
    raise exception 'Solo se puede marcar un aparato anónimo como del salón';
  end if;
  if v_etiq is not null and char_length(v_etiq) > 60 then
    raise exception 'La etiqueta del aparato es muy larga';
  end if;

  if exists (
    select 1
      from public.aparatos_salon a
      join public.grupos g on g.id = a.grupo_id
     where a.usuario_id = p_usuario_id
       and g.archivado_en is null
       and not soy_docente_de(a.grupo_id)
  ) then
    raise exception 'Ese aparato ya está marcado por otro docente';
  end if;

  insert into public.aparatos_salon (
    usuario_id, grupo_id, marcado_por, etiqueta, duracion_horas, activo, marcado_en, actualizado_en
  )
  values (
    p_usuario_id, p_grupo, auth.uid(), v_etiq, p_duracion_horas::smallint, coalesce(p_es_salon, true), now(), now()
  )
  on conflict (usuario_id) do update
    set grupo_id = excluded.grupo_id,
        marcado_por = auth.uid(),
        etiqueta = coalesce(excluded.etiqueta, aparatos_salon.etiqueta),
        duracion_horas = excluded.duracion_horas,
        activo = excluded.activo,
        actualizado_en = now();

  if coalesce(p_es_salon, true) then
    delete from public.sesiones_estudiante where usuario_id = p_usuario_id;
  end if;
end;
$$;

-- ---------------------------------------------------------------- 4. Sesión activa y entrada

-- Extiende es_mio (020): exige además que la sesión no haya expirado (aparato del salón)
-- y que coincida con la versión vigente de la tarjeta del niño.
create or replace function public.es_mio(e uuid) returns boolean
language sql stable security definer set search_path = public as
$$
  select exists (
    select 1
    from public.sesiones_estudiante s
    join public.estudiantes n on n.id = s.estudiante_id
    join public.grupos g on g.id = n.grupo_id
    where s.usuario_id = auth.uid() and s.estudiante_id = e
      and n.archivado_en is null and g.archivado_en is null and colegio_activo(g.colegio_id)
      and (s.expira_en is null or s.expira_en > now())
      and s.tarjeta_version = n.tarjeta_version
  )
$$;

-- Entrada por código único del niño + PIN de tres imágenes.
-- Comparte el límite por aparato (15 fallos por hora en intentos_aparato, tipo 'pin') y las
-- esperas crecientes del PIN. Antes de acertar el PIN nunca revela si el código existe:
-- tanto un código inexistente como un PIN errado responden {"estado": "errado"}.
create or replace function public.entrar_por_codigo(p_codigo text, p_pin text)
returns jsonb
language plpgsql security definer set search_path = public, extensions as
$$
declare
  v_cod text := upper(trim(coalesce(p_codigo, '')));
  reg record;
  esperas_nuevas int;
  v_horas_salon int;
  v_salon boolean;
  lista text[];
begin
  if auth.uid() is null then
    raise exception 'Falta iniciar la sesión del dispositivo';
  end if;
  if es_adulto() then
    raise exception 'Esta entrada es para los niños';
  end if;
  if aparato_en_espera('pin', 15) then
    return jsonb_build_object('estado', 'descanso');
  end if;
  if v_cod = '' or coalesce(p_pin, '') !~ '^[0-9]{3}$' then
    perform contar_fallo('pin');
    return jsonb_build_object('estado', 'errado');
  end if;

  select p.estudiante_id, p.pin_hash, p.intentos_fallidos, p.esperas, p.bloqueado_hasta,
         e.apodo, e.avatar, e.tarjeta_version,
         g.nombre as grupo_nombre, g.cartilla_id, g.colegio_id
    into reg
    from public.estudiantes e
    join public.estudiantes_pin p on p.estudiante_id = e.id
    join public.grupos g on g.id = e.grupo_id
   where e.codigo_acceso = v_cod
     and e.autorizacion is not null
     and e.archivado_en is null
     and g.archivado_en is null
     and colegio_activo(g.colegio_id)
   for update of p;

  if not found then
    perform contar_fallo('pin');
    return jsonb_build_object('estado', 'errado');
  end if;

  -- Verifica el PIN antes de revelar estados internos ('ayuda' o 'descanso' del niño).
  if reg.pin_hash <> crypt(p_pin, reg.pin_hash) then
    perform contar_fallo('pin');
    if reg.esperas < 4 and (reg.bloqueado_hasta is null or reg.bloqueado_hasta <= now()) then
      if reg.intentos_fallidos + 1 < 5 then
        update public.estudiantes_pin
           set intentos_fallidos = intentos_fallidos + 1
         where estudiante_id = reg.estudiante_id;
      else
        esperas_nuevas := reg.esperas + 1;
        update public.estudiantes_pin
           set intentos_fallidos = 0,
               esperas = esperas_nuevas,
               bloqueado_hasta = now() + case esperas_nuevas
                 when 1 then interval '5 minutes'
                 when 2 then interval '15 minutes'
                 when 3 then interval '1 hour'
                 else interval '100 years' end
         where estudiante_id = reg.estudiante_id;
      end if;
    end if;
    return jsonb_build_object('estado', 'errado');
  end if;

  -- El PIN coincide: ahora sí se puede informar si el niño debe esperar o pedir ayuda al docente.
  if reg.esperas >= 4 then
    return jsonb_build_object('estado', 'ayuda');
  end if;
  if reg.bloqueado_hasta is not null and reg.bloqueado_hasta > now() then
    return jsonb_build_object('estado', 'descanso');
  end if;

  update public.estudiantes_pin
     set intentos_fallidos = 0, esperas = 0, bloqueado_hasta = null
   where estudiante_id = reg.estudiante_id;

  v_horas_salon := duracion_aparato_salon();
  v_salon := v_horas_salon is not null;
  if v_salon then
    -- En aparato del salón nunca se acumulan ni se recuerdan perfiles anteriores.
    delete from public.sesiones_estudiante where usuario_id = auth.uid();
    insert into public.sesiones_estudiante (usuario_id, estudiante_id, creado, recordar, expira_en, tarjeta_version)
    values (auth.uid(), reg.estudiante_id, hoy_co(), false, now() + make_interval(hours => v_horas_salon), reg.tarjeta_version);
  else
    insert into public.sesiones_estudiante (usuario_id, estudiante_id, creado, recordar, expira_en, tarjeta_version)
    values (auth.uid(), reg.estudiante_id, hoy_co(), true, null, reg.tarjeta_version)
    on conflict (usuario_id, estudiante_id) do update
      set creado = hoy_co(),
          recordar = true,
          expira_en = null,
          tarjeta_version = excluded.tarjeta_version;
  end if;

  select array[reg.cartilla_id] || coalesce(array_agg(c.id order by c.materia, c.id), '{}')
    into lista
    from public.cartillas c
    join public.colegio_cartillas cc on cc.cartilla_id = c.id and cc.colegio_id = reg.colegio_id
   where c.publicada and c.id <> reg.cartilla_id
     and c.grado = (select grado from public.cartillas where id = reg.cartilla_id);

  return jsonb_build_object(
    'estado', 'ok',
    'estudiante_id', reg.estudiante_id,
    'apodo', reg.apodo,
    'avatar', reg.avatar,
    'grupo', reg.grupo_nombre,
    'cartilla', reg.cartilla_id,
    'materias', lista,
    'recordar', not v_salon,
    'duracion_horas', v_horas_salon
  );
end;
$$;

-- Compatibilidad con la entrada actual por código de grupo (019): mantiene firma y respuestas
-- idénticas, pero guarda tarjeta_version y respeta aparatos marcados como del salón.
create or replace function public.entrar_estudiante(p_codigo text, p_estudiante uuid, p_pin text) returns text
language plpgsql security definer set search_path = public, extensions as
$$
declare
  reg estudiantes_pin;
  v_version int;
  esperas_nuevas int;
  v_horas_salon int;
begin
  if auth.uid() is null then
    raise exception 'Falta iniciar la sesión del dispositivo';
  end if;
  if es_adulto() then
    raise exception 'Esta entrada es para los niños';
  end if;
  if aparato_en_espera('pin', 15) then
    return 'descanso';
  end if;
  select p.estudiante_id, p.pin_hash, p.intentos_fallidos, p.bloqueado_hasta, p.esperas, e.tarjeta_version
    into reg.estudiante_id, reg.pin_hash, reg.intentos_fallidos, reg.bloqueado_hasta, reg.esperas, v_version
    from public.estudiantes_pin p
    join public.estudiantes e on e.id = p.estudiante_id
    join public.grupos g on g.id = e.grupo_id
    where e.id = p_estudiante and g.codigo = upper(trim(p_codigo)) and e.autorizacion is not null
      and e.archivado_en is null and g.archivado_en is null and colegio_activo(g.colegio_id)
    for update of p;
  if not found then
    return 'no-existe';
  end if;
  if reg.esperas >= 4 then
    return 'ayuda';
  end if;
  if reg.bloqueado_hasta is not null and reg.bloqueado_hasta > now() then
    return 'descanso';
  end if;
  if reg.pin_hash <> crypt(p_pin, reg.pin_hash) then
    perform contar_fallo('pin');
    if reg.intentos_fallidos + 1 < 5 then
      update public.estudiantes_pin set intentos_fallidos = intentos_fallidos + 1 where estudiante_id = p_estudiante;
      return 'errado';
    end if;
    esperas_nuevas := reg.esperas + 1;
    update public.estudiantes_pin
      set intentos_fallidos = 0,
          esperas = esperas_nuevas,
          bloqueado_hasta = now() + case esperas_nuevas
            when 1 then interval '5 minutes' when 2 then interval '15 minutes' when 3 then interval '1 hour'
            else interval '100 years' end
      where estudiante_id = p_estudiante;
    return case when esperas_nuevas >= 4 then 'ayuda' else 'descanso' end;
  end if;
  update public.estudiantes_pin set intentos_fallidos = 0, esperas = 0, bloqueado_hasta = null
    where estudiante_id = p_estudiante;

  v_horas_salon := duracion_aparato_salon();
  if v_horas_salon is not null then
    delete from public.sesiones_estudiante where usuario_id = auth.uid();
    insert into public.sesiones_estudiante (usuario_id, estudiante_id, creado, recordar, expira_en, tarjeta_version)
      values (auth.uid(), p_estudiante, hoy_co(), false, now() + make_interval(hours => v_horas_salon), v_version);
  else
    insert into public.sesiones_estudiante (usuario_id, estudiante_id, creado, recordar, expira_en, tarjeta_version)
      values (auth.uid(), p_estudiante, hoy_co(), true, null, v_version)
      on conflict (usuario_id, estudiante_id) do update
        set creado = hoy_co(),
            recordar = true,
            expira_en = null,
            tarjeta_version = excluded.tarjeta_version;
  end if;
  return 'ok';
end
$$;

-- ---------------------------------------------------------------- 5. Seguridad por filas y permisos

alter table public.aparatos_salon enable row level security;

revoke all on public.aparatos_salon from anon, authenticated;
grant select on public.aparatos_salon to authenticated;

drop policy if exists aparatos_salon_ver on public.aparatos_salon;
create policy aparatos_salon_ver on public.aparatos_salon
  for select to authenticated
  using (
    soy_docente_de(grupo_id)
    or (usuario_id = auth.uid() and not es_adulto())
  );

-- Funciones internas: solo las llaman las funciones security definer de esta migración.
revoke execute on function
  public.sigla_para_colegio(uuid),
  public.segmento_para_grupo(uuid),
  public.generar_codigo_estudiante(uuid, text, uuid, text),
  public.duracion_aparato_salon()
from public, anon, authenticated;

-- Funciones públicas para sesiones autenticadas (nunca anon).
revoke execute on function
  public.normalizar_iniciales(text),
  public.configurar_sigla_colegio(uuid, text),
  public.configurar_clave_grupo(uuid, text),
  public.asignar_codigo_estudiante(uuid, text),
  public.renovar_tarjeta_estudiante(uuid, text, text),
  public.cambiar_grupo_estudiante(uuid, uuid, text),
  public.tarjetas_estudiantes(uuid),
  public.es_aparato_salon(),
  public.marcar_aparato_salon(uuid, uuid, boolean, text, int),
  public.es_mio(uuid),
  public.entrar_por_codigo(text, text),
  public.entrar_estudiante(text, uuid, text)
from public, anon;

grant execute on function
  public.normalizar_iniciales(text),
  public.configurar_sigla_colegio(uuid, text),
  public.configurar_clave_grupo(uuid, text),
  public.asignar_codigo_estudiante(uuid, text),
  public.renovar_tarjeta_estudiante(uuid, text, text),
  public.cambiar_grupo_estudiante(uuid, uuid, text),
  public.tarjetas_estudiantes(uuid),
  public.es_aparato_salon(),
  public.marcar_aparato_salon(uuid, uuid, boolean, text, int),
  public.es_mio(uuid),
  public.entrar_por_codigo(text, text),
  public.entrar_estudiante(text, uuid, text)
to authenticated;

-- Comprobación: debe dar 0 aparatos del salón y ningún error, sin alterar filas existentes.
select
  (select count(*) from public.estudiantes where codigo_acceso is not null) as estudiantes_con_codigo,
  (select count(*) from public.aparatos_salon) as aparatos_salon;
