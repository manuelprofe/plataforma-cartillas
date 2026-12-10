-- 021: Mi día y buzón de familias (7 dic 2026). Idempotente: se puede correr dos veces.
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
-- Va después de la 020. Ficha: docs/fichas/mi-dia-y-buzon.md.
--
-- Qué hace:
--   1. calendario_escolar: horario de entrada y salida y uniforme por día de la semana para cada grupo
--      (el docente lo configura una sola vez).
--   2. novedades_muro y novedades_lecturas: avisos breves del docente al grupo con marca opcional de
--      cambio importante (se resalta en rojo) y confirmación de lectura por familia.
--   3. mensajes_buzon: buzón privado entre cada familia y el docente del grupo, con detección de
--      horario escolar para respuesta automática fuera de jornada.
--   4. Privacidad (Ley 1581 de 2012) y regla de la 019 (nada se borra): sin correos ni datos
--      sensibles del niño, sin archivos adjuntos, sin borrado desde la app y con seguridad por filas
--      estricta para que cada familia solo vea a su propio niño y su grupo y el docente solo sus grupos.

-- ---------------------------------------------------------------- 1. Tablas

create table if not exists public.calendario_escolar (
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  dia_semana smallint not null check (dia_semana between 1 and 7),
  hora_entrada time not null default '07:00',
  hora_salida time not null default '12:00',
  uniforme text not null default 'diario' check (uniforme in ('diario', 'educacion-fisica', 'gala')),
  actualizado timestamptz not null default now(),
  primary key (grupo_id, dia_semana),
  check (hora_salida > hora_entrada)
);

create table if not exists public.novedades_muro (
  id uuid primary key default gen_random_uuid(),
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  texto text not null check (char_length(trim(texto)) between 1 and 500),
  es_cambio boolean not null default false,
  fecha date not null default public.hoy_co(),
  creada_por uuid references public.perfiles (id) on delete set null,
  creada timestamptz not null default now(),
  archivada_en timestamptz
);
create index if not exists novedades_muro_grupo on public.novedades_muro (grupo_id, fecha desc, creada desc);

create table if not exists public.novedades_lecturas (
  novedad_id uuid not null references public.novedades_muro (id) on delete cascade,
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  leida_en timestamptz not null default now(),
  primary key (novedad_id, estudiante_id)
);
create index if not exists novedades_lecturas_estudiante on public.novedades_lecturas (estudiante_id);

create table if not exists public.mensajes_buzon (
  id uuid primary key default gen_random_uuid(),
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  mensaje text not null check (char_length(trim(mensaje)) between 1 and 800),
  estado text not null default 'pendiente' check (estado in ('pendiente', 'respondido', 'archivado')),
  fuera_horario boolean not null default false,
  respuesta_automatica text,
  respuesta text check (respuesta is null or char_length(trim(respuesta)) between 1 and 1000),
  respondido_por uuid references public.perfiles (id) on delete set null,
  creado timestamptz not null default now(),
  respondido_en timestamptz
);
create index if not exists mensajes_buzon_grupo on public.mensajes_buzon (grupo_id, creado desc);
create index if not exists mensajes_buzon_estudiante on public.mensajes_buzon (estudiante_id, creado desc);

-- ---------------------------------------------------------------- 2. Seguridad por filas

alter table public.calendario_escolar enable row level security;
alter table public.novedades_muro enable row level security;
alter table public.novedades_lecturas enable row level security;
alter table public.mensajes_buzon enable row level security;

revoke all on public.calendario_escolar, public.novedades_muro, public.novedades_lecturas, public.mensajes_buzon from anon;
revoke insert, update, delete on public.calendario_escolar, public.novedades_muro, public.novedades_lecturas, public.mensajes_buzon from authenticated;
grant select on public.calendario_escolar, public.novedades_muro, public.novedades_lecturas, public.mensajes_buzon to authenticated;

drop policy if exists calendario_ver on public.calendario_escolar;
create policy calendario_ver on public.calendario_escolar for select to authenticated
  using (
    soy_docente_de(grupo_id)
    or exists (
      select 1 from public.estudiantes e
      where e.grupo_id = calendario_escolar.grupo_id and es_mio(e.id)
    )
  );

drop policy if exists novedades_ver on public.novedades_muro;
create policy novedades_ver on public.novedades_muro for select to authenticated
  using (
    soy_docente_de(grupo_id)
    or (
      archivada_en is null
      and exists (
        select 1 from public.estudiantes e
        where e.grupo_id = novedades_muro.grupo_id and es_mio(e.id)
      )
    )
  );

drop policy if exists lecturas_ver on public.novedades_lecturas;
create policy lecturas_ver on public.novedades_lecturas for select to authenticated
  using (
    es_mio(estudiante_id)
    or soy_docente_del_estudiante(estudiante_id)
  );

drop policy if exists buzon_ver on public.mensajes_buzon;
create policy buzon_ver on public.mensajes_buzon for select to authenticated
  using (
    es_mio(estudiante_id)
    or soy_docente_de(grupo_id)
  );

-- ---------------------------------------------------------------- 3. Funciones para el docente

-- Guarda o actualiza el horario y el uniforme de cada día del grupo (sin borrar registros).
create or replace function public.guardar_calendario_escolar(p_grupo uuid, p_dias jsonb)
returns void
language plpgsql security definer set search_path = public as
$$
declare
  item jsonb;
  v_dia smallint;
  v_ent time;
  v_sal time;
  v_uni text;
begin
  if not soy_docente_de(p_grupo)
     or exists (select 1 from grupos where id = p_grupo and archivado_en is not null) then
    raise exception 'Ese grupo no es suyo o está archivado';
  end if;
  if p_dias is null or jsonb_typeof(p_dias) <> 'array' or jsonb_array_length(p_dias) = 0 then
    raise exception 'Falta indicar al menos un día del horario escolar';
  end if;

  for item in select * from jsonb_array_elements(p_dias) loop
    v_dia := (item ->> 'dia_semana')::smallint;
    v_ent := (item ->> 'hora_entrada')::time;
    v_sal := (item ->> 'hora_salida')::time;
    v_uni := item ->> 'uniforme';

    if v_dia not between 1 and 7 then
      raise exception 'Día de la semana no válido';
    end if;
    if v_sal <= v_ent then
      raise exception 'La hora de salida debe ir después de la hora de entrada';
    end if;
    if v_uni not in ('diario', 'educacion-fisica', 'gala') then
      raise exception 'Uniforme no válido';
    end if;

    insert into calendario_escolar (grupo_id, dia_semana, hora_entrada, hora_salida, uniforme, actualizado)
    values (p_grupo, v_dia, v_ent, v_sal, v_uni, now())
    on conflict (grupo_id, dia_semana) do update
      set hora_entrada = excluded.hora_entrada,
          hora_salida = excluded.hora_salida,
          uniforme = excluded.uniforme,
          actualizado = now();
  end loop;
end;
$$;

-- Publica una novedad en el muro del grupo. Devuelve su identificador.
create or replace function public.publicar_novedad(
  p_grupo uuid,
  p_texto text,
  p_es_cambio boolean default false,
  p_fecha date default null
)
returns uuid
language plpgsql security definer set search_path = public as
$$
declare
  v_texto text := trim(coalesce(p_texto, ''));
  nueva uuid;
begin
  if not soy_docente_de(p_grupo)
     or exists (select 1 from grupos where id = p_grupo and archivado_en is not null) then
    raise exception 'Ese grupo no es suyo o está archivado';
  end if;
  if char_length(v_texto) < 1 or char_length(v_texto) > 500 then
    raise exception 'Escriba una novedad de máximo 500 caracteres';
  end if;

  insert into novedades_muro (grupo_id, texto, es_cambio, fecha, creada_por)
  values (p_grupo, v_texto, coalesce(p_es_cambio, false), coalesce(p_fecha, hoy_co()), auth.uid())
  returning id into nueva;
  return nueva;
end;
$$;

-- Archiva una novedad sin borrarla (respeta la migración 019).
create or replace function public.archivar_novedad(p_novedad uuid)
returns void
language plpgsql security definer set search_path = public as
$$
begin
  update novedades_muro n
     set archivada_en = coalesce(n.archivada_en, now())
    from grupos g
   where n.id = p_novedad
     and g.id = n.grupo_id
     and soy_docente_de(g.id)
     and g.archivado_en is null;
  if not found then
    raise exception 'Esa novedad no es de un grupo suyo';
  end if;
end;
$$;

-- El docente responde un mensaje privado del buzón de uno de sus grupos.
create or replace function public.responder_mensaje_buzon(p_mensaje uuid, p_respuesta text)
returns void
language plpgsql security definer set search_path = public as
$$
declare
  v_resp text := trim(coalesce(p_respuesta, ''));
begin
  if char_length(v_resp) < 1 or char_length(v_resp) > 1000 then
    raise exception 'Escriba una respuesta de máximo 1000 caracteres';
  end if;

  update mensajes_buzon m
     set respuesta = v_resp,
         estado = 'respondido',
         respondido_por = auth.uid(),
         respondido_en = now()
    from grupos g
   where m.id = p_mensaje
     and g.id = m.grupo_id
     and soy_docente_de(g.id)
     and g.archivado_en is null;

  if not found then
    raise exception 'Ese mensaje no es de un grupo suyo';
  end if;
end;
$$;

-- ---------------------------------------------------------------- 4. Funciones para la familia

-- Helper interno: nombre del día ISO (1=lunes..7=domingo) en español de Colombia.
create or replace function public.nombre_dia_co(p_dia smallint)
returns text
language sql immutable as
$$
  select case p_dia
    when 1 then 'lunes'
    when 2 then 'martes'
    when 3 then 'miércoles'
    when 4 then 'jueves'
    when 5 then 'viernes'
    when 6 then 'sábado'
    else 'domingo'
  end
$$;

-- Helper interno: hora legible en formato de 12 horas en español de Colombia.
create or replace function public.hora_co_texto(p_hora time)
returns text
language sql immutable as
$$
  select
    case
      when extract(hour from p_hora)::int = 0 then '12:' || lpad(extract(minute from p_hora)::int::text, 2, '0') || ' a. m.'
      when extract(hour from p_hora)::int < 12 then extract(hour from p_hora)::int::text || ':' || lpad(extract(minute from p_hora)::int::text, 2, '0') || ' a. m.'
      when extract(hour from p_hora)::int = 12 then '12:' || lpad(extract(minute from p_hora)::int::text, 2, '0') || ' p. m.'
      else (extract(hour from p_hora)::int - 12)::text || ':' || lpad(extract(minute from p_hora)::int::text, 2, '0') || ' p. m.'
    end
$$;

-- Devuelve todo lo que la familia necesita en "Mi día" y "Buzón" para un niño de este aparato.
create or replace function public.mi_dia_familia(p_estudiante uuid, p_fecha date default null)
returns jsonb
language plpgsql stable security definer set search_path = public as
$$
declare
  v_fecha date := coalesce(p_fecha, hoy_co());
  v_dia smallint := extract(isodow from v_fecha)::smallint;
  v_grupo uuid;
  v_grupo_nombre text;
  v_cartilla text;
  v_cal jsonb;
  v_hoy jsonb;
  v_temas jsonb;
  v_novedades jsonb;
  v_mensajes jsonb;
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;

  select g.id, g.nombre, g.cartilla_id
    into v_grupo, v_grupo_nombre, v_cartilla
    from estudiantes e
    join grupos g on g.id = e.grupo_id
   where e.id = p_estudiante;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'dia_semana', c.dia_semana,
        'hora_entrada', to_char(c.hora_entrada, 'HH24:MI'),
        'hora_salida', to_char(c.hora_salida, 'HH24:MI'),
        'uniforme', c.uniforme
      )
      order by c.dia_semana
    ),
    '[]'::jsonb
  )
    into v_cal
    from calendario_escolar c
   where c.grupo_id = v_grupo;

  select jsonb_build_object(
    'dia_semana', c.dia_semana,
    'hora_entrada', to_char(c.hora_entrada, 'HH24:MI'),
    'hora_salida', to_char(c.hora_salida, 'HH24:MI'),
    'uniforme', c.uniforme
  )
    into v_hoy
    from calendario_escolar c
   where c.grupo_id = v_grupo and c.dia_semana = v_dia;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'cartilla_id', p.cartilla_id,
        'tema_id', p.tema_id,
        'clase1', p.clase1,
        'clase2', p.clase2,
        'estado', p.estado
      )
      order by coalesce(p.clase1, p.clase2, v_fecha)
    ),
    '[]'::jsonb
  )
    into v_temas
    from planes_tema p
   where p.grupo_id = v_grupo
     and (p.clase1 = v_fecha or p.clase2 = v_fecha or p.estado = 'en-curso');

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', n.id,
        'texto', n.texto,
        'es_cambio', n.es_cambio,
        'fecha', n.fecha,
        'creada', n.creada,
        'leida', (l.leida_en is not null),
        'leida_en', l.leida_en
      )
      order by n.fecha desc, n.creada desc
    ),
    '[]'::jsonb
  )
    into v_novedades
    from (
      select id, texto, es_cambio, fecha, creada
        from novedades_muro
       where grupo_id = v_grupo and archivada_en is null
       order by fecha desc, creada desc
       limit 20
    ) n
    left join novedades_lecturas l
      on l.novedad_id = n.id and l.estudiante_id = p_estudiante;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', m.id,
        'mensaje', m.mensaje,
        'estado', m.estado,
        'fuera_horario', m.fuera_horario,
        'respuesta_automatica', m.respuesta_automatica,
        'respuesta', m.respuesta,
        'creado', m.creado,
        'respondido_en', m.respondido_en
      )
      order by m.creado desc
    ),
    '[]'::jsonb
  )
    into v_mensajes
    from (
      select id, mensaje, estado, fuera_horario, respuesta_automatica, respuesta, creado, respondido_en
        from mensajes_buzon
       where estudiante_id = p_estudiante and estado <> 'archivado'
       order by creado desc
       limit 20
    ) m;

  return jsonb_build_object(
    'fecha', v_fecha,
    'dia_semana', v_dia,
    'grupo', v_grupo_nombre,
    'cartilla_id', v_cartilla,
    'calendario', v_cal,
    'hoy', v_hoy,
    'temas', v_temas,
    'novedades', v_novedades,
    'mensajes', v_mensajes
  );
end;
$$;

-- Confirma que la familia de este niño leyó una novedad de su grupo.
create or replace function public.marcar_novedad_leida(p_novedad uuid, p_estudiante uuid)
returns void
language plpgsql security definer set search_path = public as
$$
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;

  if not exists (
    select 1
      from novedades_muro n
      join estudiantes e on e.grupo_id = n.grupo_id
     where n.id = p_novedad
       and n.archivada_en is null
       and e.id = p_estudiante
  ) then
    raise exception 'Esa novedad no corresponde a su grupo';
  end if;

  insert into novedades_lecturas (novedad_id, estudiante_id)
  values (p_novedad, p_estudiante)
  on conflict (novedad_id, estudiante_id) do nothing;
end;
$$;

-- Envía un mensaje privado al docente del grupo. Si está fuera del horario escolar configurado,
-- guarda y devuelve una respuesta automática indicando cuándo le contestarán.
create or replace function public.enviar_mensaje_buzon(p_estudiante uuid, p_mensaje text)
returns jsonb
language plpgsql security definer set search_path = public as
$$
declare
  v_texto text := trim(coalesce(p_mensaje, ''));
  v_grupo uuid;
  v_ahora timestamp := now() at time zone 'America/Bogota';
  v_dia smallint := extract(isodow from v_ahora)::smallint;
  v_hora time := v_ahora::time;
  v_tiene_cal boolean;
  v_hoy calendario_escolar;
  v_sig calendario_escolar;
  v_offset int;
  v_cand smallint;
  v_fuera boolean := false;
  v_auto text := null;
  v_cuando text := null;
  v_nuevo mensajes_buzon;
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  if char_length(v_texto) < 1 or char_length(v_texto) > 800 then
    raise exception 'Escriba un mensaje de máximo 800 caracteres';
  end if;

  select grupo_id into v_grupo from estudiantes where id = p_estudiante;
  select exists (select 1 from calendario_escolar where grupo_id = v_grupo) into v_tiene_cal;

  if v_tiene_cal then
    select * into v_hoy from calendario_escolar where grupo_id = v_grupo and dia_semana = v_dia;
    if found and v_hora >= v_hoy.hora_entrada and v_hora <= v_hoy.hora_salida then
      v_fuera := false;
    else
      v_fuera := true;
      if found and v_hora < v_hoy.hora_entrada then
        v_cuando := 'hoy desde las ' || hora_co_texto(v_hoy.hora_entrada);
      else
        for v_offset in 1..7 loop
          v_cand := ((v_dia - 1 + v_offset) % 7) + 1;
          select * into v_sig from calendario_escolar where grupo_id = v_grupo and dia_semana = v_cand;
          if found then
            if v_offset = 1 then
              v_cuando := 'mañana ' || nombre_dia_co(v_cand) || ' desde las ' || hora_co_texto(v_sig.hora_entrada);
            else
              v_cuando := 'el ' || nombre_dia_co(v_cand) || ' desde las ' || hora_co_texto(v_sig.hora_entrada);
            end if;
            exit;
          end if;
        end loop;
      end if;
      v_cuando := coalesce(v_cuando, 'en la próxima jornada escolar');
      v_auto := 'Su mensaje ya quedó en la bandeja privada del docente, pero en este momento estamos fuera del horario escolar, así que le responderán ' || v_cuando || case when right(v_cuando, 1) = '.' then '' else '.' end;
    end if;
  end if;

  insert into mensajes_buzon (grupo_id, estudiante_id, mensaje, estado, fuera_horario, respuesta_automatica)
  values (v_grupo, p_estudiante, v_texto, 'pendiente', v_fuera, v_auto)
  returning * into v_nuevo;

  return jsonb_build_object(
    'id', v_nuevo.id,
    'mensaje', v_nuevo.mensaje,
    'estado', v_nuevo.estado,
    'fuera_horario', v_nuevo.fuera_horario,
    'respuesta_automatica', v_nuevo.respuesta_automatica,
    'respuesta', v_nuevo.respuesta,
    'creado', v_nuevo.creado,
    'respondido_en', v_nuevo.respondido_en
  );
end;
$$;

revoke execute on function
  public.guardar_calendario_escolar(uuid, jsonb),
  public.publicar_novedad(uuid, text, boolean, date),
  public.archivar_novedad(uuid),
  public.responder_mensaje_buzon(uuid, text),
  public.mi_dia_familia(uuid, date),
  public.marcar_novedad_leida(uuid, uuid),
  public.enviar_mensaje_buzon(uuid, text)
from public, anon;

grant execute on function
  public.guardar_calendario_escolar(uuid, jsonb),
  public.publicar_novedad(uuid, text, boolean, date),
  public.archivar_novedad(uuid),
  public.responder_mensaje_buzon(uuid, text),
  public.mi_dia_familia(uuid, date),
  public.marcar_novedad_leida(uuid, uuid),
  public.enviar_mensaje_buzon(uuid, text)
to authenticated;

-- Comprobación: debe dar 0 horarios y ningún error.
select count(*) as horarios from public.calendario_escolar;
