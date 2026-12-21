-- 032 · El código del niño, al azar y sin pistas (corrige el diseño de la 030)
--
-- Manuel decidió (21 dic 2026) que el código del niño ya no dependa de nombres ni de iniciales:
--   · Formato SIGLA-XXXX, por ejemplo SNJ-7K4P. Nadie escribe iniciales y el docente nunca ve
--     sufijos tipo MEVA2 ni siglas tipo SAN2.
--   · La sigla del colegio (3 letras, sin I, L ni O) la fija una sola vez la administración de la
--     plataforma; es única y ya no se deriva del nombre. Si otro colegio la tiene, el mensaje lo dice.
--   · Las 4 letras o números las genera el sistema al azar con 21 símbolos sin vocales
--     (C D F G H J K M N P Q R T V W X 3 4 6 7 9): 194.481 códigos por colegio. Sin vocales no se
--     forman palabras; aun así una lista de bloqueo (abreviaturas y groserías colombianas, también
--     con números por letras: 3=E, 4=A, 6=G, 7=T, 9=G) descarta lo que pueda ofender y se vuelve a
--     sortear. La unicidad en toda la base (índice de la 030) se mantiene.
--
-- Qué hace: (0) formatos; (1) groserías; (2) sigla del colegio; (3) generador de códigos;
-- (4) asignar, renovar y cambiar de grupo sin iniciales. No borra datos ni toca los códigos que
-- ya existan (si alguno quedó con el formato viejo de la 030, sigue entrando).
-- Idempotente. Va después de la 030. APLICADA por Manuel el 21 dic 2026 (no volver a correrla).

-- ---------------------------------------------------------------- 0. Formatos

-- La sigla no lleva I, L ni O (se confunden con 1 y 0). NOT VALID: no revisa siglas ya puestas,
-- solo las que se escriban de ahora en adelante.
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'colegios_sigla_sin_confusas') then
    alter table public.colegios add constraint colegios_sigla_sin_confusas
      check (sigla is null or sigla !~ '[ILO]') not valid;
  end if;
end $$;

-- El código nuevo es SIGLA-XXXX; se acepta también el formato de la 030 por si ya hay códigos.
alter table public.estudiantes drop constraint if exists estudiantes_codigo_acceso_formato;
alter table public.estudiantes add constraint estudiantes_codigo_acceso_formato
  check (
    codigo_acceso is null
    or codigo_acceso ~ '^[A-Z]{3}-[CDFGHJKMNPQRTVWX34679]{4}$'
    or codigo_acceso ~ '^[A-Z]{3}-[A-Z0-9]{1,6}-[A-Z]{1,5}[2-9A-HJ-KM-NP-Z]{0,3}$'
  );

-- ---------------------------------------------------------------- 1. Lista de bloqueo

-- ¿Las 4 letras o números pueden leerse como una grosería o una abreviatura ofensiva?
-- Se revisa como subcadena, tal cual y con los números leídos como letras (3=E, 4=A, 6=G, 7=T, 9=G).
create or replace function public.codigo_ofensivo(p_parte text)
returns boolean
language sql immutable as
$$
  select exists (
    select 1
      from unnest(array[
        'HP', 'HPT', 'HPTA', 'HDP', 'HDPT', 'HJP', 'HJPT', 'CTM', 'CTMR', 'MK', 'MRD', 'GVN',
        'GNV', 'PT', 'PTA', 'PTO', 'PNDJ', 'CBRN', 'CGR', 'KK', 'VRG', 'JPT', 'LPM', 'MRC',
        'PENE', 'CAGA', 'CACA', 'KAKA', 'PEPA', 'TETA', 'GAY',
        '666', '69'
      ]) as palabra
     where position(palabra in upper(coalesce(p_parte, ''))) > 0
        or position(palabra in translate(upper(coalesce(p_parte, '')), '34679', 'EAGTG')) > 0
  )
$$;

-- ---------------------------------------------------------------- 2. Sigla del colegio

-- La sigla ya no se deriva del nombre: dos colegios de nombre parecido darían la misma.
create or replace function public.sigla_para_colegio(p_colegio uuid)
returns text
language plpgsql stable security definer set search_path = public as
$$
declare
  v_sigla text;
begin
  select sigla into v_sigla from public.colegios where id = p_colegio;
  if not found then
    raise exception 'Ese colegio no existe';
  end if;
  if v_sigla is null then
    raise exception 'Este colegio todavía no tiene sigla: la administración de la plataforma la fija una sola vez';
  end if;
  return v_sigla;
end;
$$;

-- Solo el dueño de la plataforma fija la sigla, una sola vez: queda impresa en las tarjetas.
-- Dice con claridad si otro colegio ya la usa.
create or replace function public.configurar_sigla_colegio(p_colegio uuid, p_sigla text)
returns text
language plpgsql security definer set search_path = public as
$$
declare
  v_sigla text := upper(translate(trim(coalesce(p_sigla, '')), 'áéíóúüñÁÉÍÓÚÜÑ', 'AEIOUUNAEIOUUN'));
  v_actual text;
  v_otro text;
begin
  if mi_rol() is distinct from 'dueno' then
    raise exception 'Solo la administración de la plataforma configura la sigla del colegio';
  end if;
  if v_sigla !~ '^[A-Z]{3}$' then
    raise exception 'La sigla del colegio debe tener exactamente 3 letras';
  end if;
  if v_sigla ~ '[ILO]' then
    raise exception 'La sigla no puede llevar I, L ni O porque se confunden con el 1 y el 0';
  end if;

  select sigla into v_actual from public.colegios where id = p_colegio for update;
  if not found then
    raise exception 'Ese colegio no existe';
  end if;
  if v_actual is not null and v_actual <> v_sigla then
    raise exception 'Este colegio ya tiene su sigla (%) y no se cambia porque está impresa en las tarjetas', v_actual;
  end if;

  select nombre into v_otro from public.colegios where sigla = v_sigla and id <> p_colegio;
  if found then
    raise exception 'La sigla % ya la usa el colegio «%». Escoge otra', v_sigla, v_otro;
  end if;

  update public.colegios set sigla = v_sigla where id = p_colegio;
  return v_sigla;
end;
$$;

-- ---------------------------------------------------------------- 3. Generador

-- Un código único entre todos los colegios: SIGLA-XXXX con 4 símbolos al azar.
-- Mantiene la firma de la 030; las iniciales (p_iniciales) ya no se usan.
create or replace function public.generar_codigo_estudiante(
  p_grupo uuid,
  p_iniciales text,
  p_estudiante_excluir uuid default null,
  p_evitar_codigo text default null
)
returns text
language plpgsql volatile security definer set search_path = public, extensions as
$$
declare
  v_colegio uuid;
  v_sigla text;
  v_alfabeto constant text := 'CDFGHJKMNPQRTVWX34679';
  v_bytes bytea;
  v_parte text;
  v_cand text;
  i int;
  intento int;
begin
  select colegio_id into v_colegio from public.grupos where id = p_grupo;
  if not found then
    raise exception 'Ese grupo no existe';
  end if;
  v_sigla := sigla_para_colegio(v_colegio);

  -- Serializa generaciones del mismo colegio; el índice único sigue siendo la garantía final.
  perform pg_advisory_xact_lock(hashtext('codigo_estudiante:' || v_sigla));

  for intento in 1..500 loop
    v_bytes := gen_random_bytes(4);
    v_parte := '';
    for i in 0..3 loop
      v_parte := v_parte || substr(v_alfabeto, (get_byte(v_bytes, i) % 21) + 1, 1);
    end loop;
    v_cand := v_sigla || '-' || v_parte;
    if not codigo_ofensivo(v_parte)
       and p_evitar_codigo is distinct from v_cand
       and not exists (
         select 1 from public.estudiantes
          where codigo_acceso = v_cand
            and (p_estudiante_excluir is null or id <> p_estudiante_excluir)
       ) then
      return v_cand;
    end if;
  end loop;

  raise exception 'No fue posible generar un código único; avisa a la administración de la plataforma';
end;
$$;

-- ---------------------------------------------------------------- 4. Asignar, renovar, cambiar de grupo

-- Ya no se escriben iniciales: se retira la versión de la 030 y queda una que solo pide al niño.
drop function if exists public.asignar_codigo_estudiante(uuid, text);

-- Da su código al niño (o devuelve el que ya tiene). Lo hace su docente.
create or replace function public.asignar_codigo_estudiante(p_estudiante uuid)
returns text
language plpgsql security definer set search_path = public as
$$
declare
  v_grupo uuid;
  v_codigo text;
begin
  if not soy_docente_del_estudiante(p_estudiante) then
    raise exception 'Solo su docente asigna el código de este niño';
  end if;

  select e.grupo_id, e.codigo_acceso into v_grupo, v_codigo
    from public.estudiantes e
    join public.grupos g on g.id = e.grupo_id
   where e.id = p_estudiante
     and e.archivado_en is null
     and g.archivado_en is null
     and colegio_activo(g.colegio_id)
   for update of e;
  if not found then
    raise exception 'El estudiante o su grupo está archivado';
  end if;

  if v_codigo is null then
    v_codigo := generar_codigo_estudiante(v_grupo, null, p_estudiante);
    update public.estudiantes set codigo_acceso = v_codigo where id = p_estudiante;
  end if;
  return v_codigo;
end;
$$;

-- Da código a todos los niños activos del grupo que aún no lo tienen; devuelve cuántos.
create or replace function public.asignar_codigos_grupo(p_grupo uuid)
returns int
language plpgsql security definer set search_path = public as
$$
declare
  v_n int := 0;
  e record;
begin
  if not mando_en_grupo(p_grupo) then
    raise exception 'No tienes acceso a este grupo';
  end if;
  if not exists (
    select 1 from public.grupos g
     where g.id = p_grupo and g.archivado_en is null and colegio_activo(g.colegio_id)
  ) then
    raise exception 'El grupo está archivado';
  end if;

  for e in
    select id from public.estudiantes
     where grupo_id = p_grupo and archivado_en is null and codigo_acceso is null
     order by apodo, id
  loop
    update public.estudiantes
       set codigo_acceso = generar_codigo_estudiante(p_grupo, null, e.id)
     where id = e.id;
    v_n := v_n + 1;
  end loop;
  return v_n;
end;
$$;

-- Renueva la tarjeta: código nuevo (distinto del anterior) y PIN nuevo (distinto del anterior),
-- sube tarjeta_version y cierra las sesiones recordadas. p_iniciales se conserva solo por
-- compatibilidad con la firma de la 030 y se ignora.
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
  v_codigo text;
begin
  if not soy_docente_del_estudiante(p_estudiante) then
    raise exception 'Solo su docente renueva la tarjeta de este niño';
  end if;
  if p_nuevo_pin is null or p_nuevo_pin !~ '^[0-9]{3}$' then
    raise exception 'Al renovar la tarjeta debes indicar un PIN nuevo de tres imágenes';
  end if;

  select e.id, e.grupo_id, e.codigo_acceso, p.pin_hash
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

  v_codigo := generar_codigo_estudiante(v_est.grupo_id, null, p_estudiante, v_est.codigo_acceso);

  update public.estudiantes
     set codigo_acceso = v_codigo,
         tarjeta_version = tarjeta_version + 1
   where id = p_estudiante;

  update public.estudiantes_pin
     set pin_hash = crypt(p_nuevo_pin, gen_salt('bf')),
         intentos_fallidos = 0,
         esperas = 0,
         bloqueado_hasta = null
   where estudiante_id = p_estudiante;

  delete from public.sesiones_estudiante where estudiante_id = p_estudiante;

  return v_codigo;
end;
$$;

-- Pasa a un niño a otro grupo del mismo colegio. El código no lleva grupo ni grado: sigue siendo
-- el mismo y la tarjeta impresa sigue sirviendo. Si aún no tenía código, se lo da.
-- p_iniciales se conserva solo por compatibilidad con la firma de la 030 y se ignora.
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
  v_codigo text;
begin
  select e.id, e.grupo_id, e.codigo_acceso, g.colegio_id as colegio_actual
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

  v_codigo := v_est.codigo_acceso;
  if v_codigo is null then
    v_codigo := generar_codigo_estudiante(p_grupo_nuevo, null, p_estudiante);
  end if;

  update public.estudiantes
     set grupo_id = p_grupo_nuevo,
         codigo_acceso = v_codigo
   where id = p_estudiante;

  return v_codigo;
end;
$$;

-- ---------------------------------------------------------------- 5. Permisos

-- Funciones internas: solo las llaman las funciones security definer de esta migración.
revoke execute on function
  public.codigo_ofensivo(text),
  public.sigla_para_colegio(uuid),
  public.generar_codigo_estudiante(uuid, text, uuid, text)
from public, anon, authenticated;

-- Funciones públicas para sesiones autenticadas (nunca anon).
revoke execute on function
  public.configurar_sigla_colegio(uuid, text),
  public.asignar_codigo_estudiante(uuid),
  public.asignar_codigos_grupo(uuid),
  public.renovar_tarjeta_estudiante(uuid, text, text),
  public.cambiar_grupo_estudiante(uuid, uuid, text)
from public, anon;

grant execute on function
  public.configurar_sigla_colegio(uuid, text),
  public.asignar_codigo_estudiante(uuid),
  public.asignar_codigos_grupo(uuid),
  public.renovar_tarjeta_estudiante(uuid, text, text),
  public.cambiar_grupo_estudiante(uuid, uuid, text)
to authenticated;

-- Comprobación: colegios sin sigla (no pueden dar códigos hasta que el dueño se la fije)
-- y niños sin código. No altera filas.
select
  (select count(*) from public.colegios where sigla is null) as colegios_sin_sigla,
  (select count(*) from public.estudiantes where codigo_acceso is null and archivado_en is null) as ninos_sin_codigo;
