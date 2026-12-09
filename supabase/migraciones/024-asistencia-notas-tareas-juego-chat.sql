-- 024: asistencia, notas, bitácora del docente, tareas juego y chat del grupo (9 dic 2026).
-- Idempotente: se puede correr dos veces. Va después de la 023.
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
--
-- Fichas: docs/fichas/panel-estudiante-familia.md (familia) y la tanda 3 del panel docente.
-- Qué hace:
--   1. asistencia: una marca por niño y día (presente, ausente, excusa) que escribe solo el docente
--      del grupo; la familia lee solo la de su propio niño, y puede avisar que hoy no va
--      (avisos_ausencia), sin tocar la marca del docente.
--   2. notas_periodo: nota y observación por niño, materia y periodo, que el docente prepara para
--      pasarlas a Web Colegios; la familia solo las ve cuando el docente las publica.
--   3. bitacora_docente: notas privadas del docente sobre un niño; ni la familia ni el coordinador
--      la leen.
--   4. Tareas juego: tareas_grupo acepta, además de una misión, un contenido escrito por el docente
--      ({"motor": "recta", "items": ["3+4", "8-2"]}) que juega un motor de minijuego, y guarda el
--      resultado del niño en tareas_resultados.
--   5. Chat del grupo: mensajes del docente y de las familias, con un interruptor por grupo (modo
--      anuncios por defecto: solo escribe el docente); el docente puede ocultar un mensaje (queda
--      archivado, no se borra) y las familias se ven entre sí como "Una familia", sin el apodo del
--      niño. Antes de escribir, la familia acepta las normas del chat.
-- Del niño solo se guardan su apodo (ya existente) y su progreso; nada de correos, fotos ni voz.

-- ---------------------------------------------------------------- 0. Ayudas

-- ¿El usuario es el docente del grupo, o el coordinador de su colegio? (los que escriben)
create or replace function public.mando_en_grupo(p_grupo uuid) returns boolean
language sql stable security definer set search_path = public as
$$
  select exists (
    select 1 from grupos g
     where g.id = p_grupo and g.archivado_en is null
       and ((g.docente_id = auth.uid() and mi_rol() = 'docente')
            or (mi_rol() = 'coordinador' and g.colegio_id = mi_colegio()))
  )
$$;

-- ¿El usuario es exactamente el docente del grupo? (solo él ve su bitácora)
create or replace function public.soy_docente_del_grupo(p_grupo uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from grupos where id = p_grupo and docente_id = auth.uid() and mi_rol() = 'docente') $$;

-- ---------------------------------------------------------------- 1. Asistencia

create table if not exists public.asistencia (
  id uuid primary key default gen_random_uuid(),
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  fecha date not null,
  estado text not null check (estado in ('presente', 'ausente', 'excusa')),
  marcado_por uuid references public.perfiles (id) on delete set null,
  actualizado_en timestamptz not null default now(),
  unique (estudiante_id, fecha)
);
create index if not exists asistencia_grupo_fecha on public.asistencia (grupo_id, fecha desc);

create table if not exists public.avisos_ausencia (
  id uuid primary key default gen_random_uuid(),
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  fecha date not null,
  motivo text check (motivo is null or char_length(trim(motivo)) between 1 and 300),
  creado_en timestamptz not null default now(),
  unique (estudiante_id, fecha)
);
create index if not exists avisos_ausencia_grupo on public.avisos_ausencia (grupo_id, fecha desc);

-- ---------------------------------------------------------------- 2. Notas

create table if not exists public.notas_periodo (
  id uuid primary key default gen_random_uuid(),
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  periodo smallint not null check (periodo between 1 and 4),
  materia text not null check (char_length(trim(materia)) between 1 and 60),
  valor numeric(3, 1) check (valor is null or valor between 1.0 and 5.0),
  observacion text check (observacion is null or char_length(observacion) <= 600),
  publicada boolean not null default false,
  actualizado_en timestamptz not null default now(),
  unique (estudiante_id, periodo, materia)
);
create index if not exists notas_periodo_grupo on public.notas_periodo (grupo_id, periodo);

-- ---------------------------------------------------------------- 3. Bitácora privada

create table if not exists public.bitacora_docente (
  id uuid primary key default gen_random_uuid(),
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  docente_id uuid not null references public.perfiles (id) on delete cascade,
  etiqueta text check (etiqueta is null or char_length(trim(etiqueta)) between 1 and 40),
  texto text not null check (char_length(trim(texto)) between 1 and 1000),
  creado_en timestamptz not null default now()
);
create index if not exists bitacora_docente_estudiante on public.bitacora_docente (estudiante_id, creado_en desc);

-- ---------------------------------------------------------------- 4. Tareas juego

alter table public.tareas_grupo add column if not exists titulo text;
alter table public.tareas_grupo add column if not exists contenido jsonb;
alter table public.tareas_grupo alter column cartilla_id drop not null;
alter table public.tareas_grupo alter column mision_id drop not null;
alter table public.tareas_grupo drop constraint if exists tareas_grupo_mision_o_contenido;
alter table public.tareas_grupo add constraint tareas_grupo_mision_o_contenido check (
  (mision_id is not null and cartilla_id is not null and contenido is null)
  or (mision_id is null and contenido is not null and titulo is not null)
);
alter table public.tareas_grupo drop constraint if exists tareas_grupo_titulo_corto;
alter table public.tareas_grupo add constraint tareas_grupo_titulo_corto
  check (titulo is null or char_length(trim(titulo)) between 1 and 80);

-- El contenido solo puede traer motor, enunciado e ítems (nada de datos de niños), y es pequeño.
create or replace function public.contenido_tarea_valido(c jsonb) returns boolean
language sql immutable as
$$
  select c is not null
     and jsonb_typeof(c) = 'object'
     and not exists (select 1 from jsonb_object_keys(c) k where k not in ('motor', 'enunciado', 'items'))
     and jsonb_typeof(c -> 'motor') = 'string'
     and (c ->> 'motor') ~ '^[a-z0-9-]{2,30}$'
     and jsonb_typeof(c -> 'items') = 'array'
     and jsonb_array_length(c -> 'items') between 1 and 30
     and (c -> 'enunciado' is null or (jsonb_typeof(c -> 'enunciado') = 'string' and char_length(c ->> 'enunciado') <= 200))
     and octet_length(c::text) <= 6000
$$;

alter table public.tareas_grupo drop constraint if exists tareas_grupo_contenido_valido;
alter table public.tareas_grupo add constraint tareas_grupo_contenido_valido
  check (contenido is null or contenido_tarea_valido(contenido));

create table if not exists public.tareas_resultados (
  tarea_id uuid not null references public.tareas_grupo (id) on delete cascade,
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  aciertos smallint not null check (aciertos >= 0),
  total smallint not null check (total between 1 and 30 and aciertos <= total),
  veces smallint not null default 1,
  hecha_en timestamptz not null default now(),
  primary key (tarea_id, estudiante_id)
);

-- ---------------------------------------------------------------- 5. Chat del grupo

create table if not exists public.chat_grupo_ajustes (
  grupo_id uuid primary key references public.grupos (id) on delete cascade,
  familias_escriben boolean not null default false,
  actualizado_en timestamptz not null default now()
);

create table if not exists public.chat_normas_aceptadas (
  estudiante_id uuid primary key references public.estudiantes (id) on delete cascade,
  aceptado_en timestamptz not null default now()
);

create table if not exists public.chat_grupo (
  id uuid primary key default gen_random_uuid(),
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  autor text not null check (autor in ('docente', 'familia')),
  estudiante_id uuid references public.estudiantes (id) on delete cascade,
  docente_id uuid references public.perfiles (id) on delete set null,
  mensaje text not null check (char_length(trim(mensaje)) between 1 and 500),
  oculto boolean not null default false,
  oculto_por uuid references public.perfiles (id) on delete set null,
  creado timestamptz not null default now(),
  check ((autor = 'familia') = (estudiante_id is not null))
);
create index if not exists chat_grupo_grupo on public.chat_grupo (grupo_id, creado desc);

-- ---------------------------------------------------------------- 6. Seguridad por filas

alter table public.asistencia enable row level security;
alter table public.avisos_ausencia enable row level security;
alter table public.notas_periodo enable row level security;
alter table public.bitacora_docente enable row level security;
alter table public.tareas_resultados enable row level security;
alter table public.chat_grupo_ajustes enable row level security;
alter table public.chat_normas_aceptadas enable row level security;
alter table public.chat_grupo enable row level security;

revoke all on public.asistencia, public.avisos_ausencia, public.notas_periodo, public.bitacora_docente,
  public.tareas_resultados, public.chat_grupo_ajustes, public.chat_normas_aceptadas, public.chat_grupo from anon;
revoke insert, update, delete on public.asistencia, public.avisos_ausencia, public.notas_periodo, public.bitacora_docente,
  public.tareas_resultados, public.chat_grupo_ajustes, public.chat_normas_aceptadas, public.chat_grupo from authenticated;
grant select on public.asistencia, public.avisos_ausencia, public.notas_periodo, public.bitacora_docente,
  public.tareas_resultados, public.chat_grupo_ajustes, public.chat_grupo to authenticated;

-- Los adultos que ya ven el grupo leen directo; la familia lee solo por las funciones de abajo.
drop policy if exists asistencia_ver on public.asistencia;
create policy asistencia_ver on public.asistencia for select to authenticated using (puedo_ver_grupo(grupo_id));
drop policy if exists avisos_ausencia_ver on public.avisos_ausencia;
create policy avisos_ausencia_ver on public.avisos_ausencia for select to authenticated using (puedo_ver_grupo(grupo_id));
drop policy if exists notas_ver on public.notas_periodo;
create policy notas_ver on public.notas_periodo for select to authenticated using (puedo_ver_grupo(grupo_id));
drop policy if exists bitacora_ver on public.bitacora_docente;
create policy bitacora_ver on public.bitacora_docente for select to authenticated
  using (docente_id = auth.uid() and soy_docente_del_grupo(grupo_id));
drop policy if exists resultados_ver on public.tareas_resultados;
create policy resultados_ver on public.tareas_resultados for select to authenticated
  using (exists (select 1 from tareas_grupo t where t.id = tarea_id and puedo_ver_grupo(t.grupo_id)));
drop policy if exists chat_ajustes_ver on public.chat_grupo_ajustes;
create policy chat_ajustes_ver on public.chat_grupo_ajustes for select to authenticated using (puedo_ver_grupo(grupo_id));
drop policy if exists chat_ver on public.chat_grupo;
create policy chat_ver on public.chat_grupo for select to authenticated using (puedo_ver_grupo(grupo_id));

-- ---------------------------------------------------------------- 7. Funciones del docente

-- Marca la asistencia de un día: p_marcas = [{"estudiante": "<uuid>", "estado": "presente"}, ...].
-- Devuelve cuántas marcas guardó. Solo niños activos del grupo; fechas hasta hoy.
create or replace function public.guardar_asistencia(p_grupo uuid, p_fecha date, p_marcas jsonb)
returns int
language plpgsql security definer set search_path = public as
$$
declare
  m jsonb;
  n int := 0;
begin
  if not mando_en_grupo(p_grupo) then
    raise exception 'Ese grupo no es suyo';
  end if;
  if p_fecha is null or p_fecha > hoy_co() then
    raise exception 'La asistencia no puede ser de una fecha futura';
  end if;
  for m in select * from jsonb_array_elements(coalesce(p_marcas, '[]'::jsonb)) loop
    if not exists (select 1 from estudiantes e where e.id = (m ->> 'estudiante')::uuid
                     and e.grupo_id = p_grupo and e.archivado_en is null) then
      raise exception 'Hay un niño que no es de este grupo';
    end if;
    insert into asistencia (grupo_id, estudiante_id, fecha, estado, marcado_por)
    values (p_grupo, (m ->> 'estudiante')::uuid, p_fecha, m ->> 'estado', auth.uid())
    on conflict (estudiante_id, fecha) do update
      set estado = excluded.estado, marcado_por = excluded.marcado_por, actualizado_en = now();
    n := n + 1;
  end loop;
  return n;
end;
$$;

-- Guarda notas de una materia y periodo: p_notas = [{"estudiante": "<uuid>", "valor": 4.5, "observacion": "..."}].
-- Al cambiar una nota publicada vuelve a quedar sin publicar, para que el docente la revise.
create or replace function public.guardar_notas(p_grupo uuid, p_periodo smallint, p_materia text, p_notas jsonb)
returns int
language plpgsql security definer set search_path = public as
$$
declare
  m jsonb;
  n int := 0;
begin
  if not mando_en_grupo(p_grupo) then
    raise exception 'Ese grupo no es suyo';
  end if;
  for m in select * from jsonb_array_elements(coalesce(p_notas, '[]'::jsonb)) loop
    if not exists (select 1 from estudiantes e where e.id = (m ->> 'estudiante')::uuid
                     and e.grupo_id = p_grupo and e.archivado_en is null) then
      raise exception 'Hay un niño que no es de este grupo';
    end if;
    insert into notas_periodo (grupo_id, estudiante_id, periodo, materia, valor, observacion)
    values (p_grupo, (m ->> 'estudiante')::uuid, p_periodo, trim(p_materia),
            nullif(m ->> 'valor', '')::numeric, nullif(trim(coalesce(m ->> 'observacion', '')), ''))
    on conflict (estudiante_id, periodo, materia) do update
      set valor = excluded.valor, observacion = excluded.observacion,
          publicada = false, actualizado_en = now();
    n := n + 1;
  end loop;
  return n;
end;
$$;

-- Publica (o retira) para las familias las notas de un periodo, de una materia o de todas.
create or replace function public.publicar_notas(p_grupo uuid, p_periodo smallint, p_materia text default null, p_publicar boolean default true)
returns int
language plpgsql security definer set search_path = public as
$$
declare
  n int;
begin
  if not mando_en_grupo(p_grupo) then
    raise exception 'Ese grupo no es suyo';
  end if;
  update notas_periodo set publicada = p_publicar, actualizado_en = now()
   where grupo_id = p_grupo and periodo = p_periodo and (p_materia is null or materia = trim(p_materia));
  get diagnostics n = row_count;
  return n;
end;
$$;

-- Anota en la bitácora privada (solo el docente del grupo, nunca el coordinador).
create or replace function public.anotar_bitacora(p_estudiante uuid, p_texto text, p_etiqueta text default null)
returns uuid
language plpgsql security definer set search_path = public as
$$
declare
  v_grupo uuid;
  nueva uuid;
begin
  select grupo_id into v_grupo from estudiantes where id = p_estudiante and archivado_en is null;
  if v_grupo is null or not soy_docente_del_grupo(v_grupo) then
    raise exception 'Ese niño no es de un grupo suyo';
  end if;
  insert into bitacora_docente (grupo_id, estudiante_id, docente_id, etiqueta, texto)
  values (v_grupo, p_estudiante, auth.uid(), nullif(trim(coalesce(p_etiqueta, '')), ''), trim(p_texto))
  returning id into nueva;
  return nueva;
end;
$$;

-- Deja una tarea juego escrita por el docente (sumas, restas, lecturas) y devuelve su id.
create or replace function public.asignar_tarea_juego(p_grupo uuid, p_titulo text, p_contenido jsonb, p_hasta date default null)
returns uuid
language plpgsql security definer set search_path = public as
$$
declare
  nueva uuid;
begin
  if not mando_en_grupo(p_grupo) then
    raise exception 'Ese grupo no es suyo';
  end if;
  if not contenido_tarea_valido(p_contenido) then
    raise exception 'La tarea solo puede llevar motor, enunciado e ítems, y máximo 30 ítems';
  end if;
  if p_hasta is not null and p_hasta < hoy_co() then
    raise exception 'La fecha de entrega ya pasó';
  end if;
  insert into tareas_grupo (grupo_id, titulo, contenido, hasta, creada_por)
  values (p_grupo, trim(p_titulo), p_contenido, p_hasta, auth.uid())
  returning id into nueva;
  return nueva;
end;
$$;

-- Prende o apaga que las familias escriban en el chat del grupo (apagado = modo anuncios).
create or replace function public.chat_ajustar(p_grupo uuid, p_familias_escriben boolean)
returns void
language plpgsql security definer set search_path = public as
$$
begin
  if not mando_en_grupo(p_grupo) then
    raise exception 'Ese grupo no es suyo';
  end if;
  insert into chat_grupo_ajustes (grupo_id, familias_escriben) values (p_grupo, p_familias_escriben)
  on conflict (grupo_id) do update set familias_escriben = excluded.familias_escriben, actualizado_en = now();
end;
$$;

create or replace function public.chat_enviar_docente(p_grupo uuid, p_mensaje text)
returns uuid
language plpgsql security definer set search_path = public as
$$
declare
  nueva uuid;
begin
  if not mando_en_grupo(p_grupo) then
    raise exception 'Ese grupo no es suyo';
  end if;
  insert into chat_grupo (grupo_id, autor, docente_id, mensaje)
  values (p_grupo, 'docente', auth.uid(), trim(p_mensaje))
  returning id into nueva;
  return nueva;
end;
$$;

-- Oculta (o vuelve a mostrar) un mensaje; nunca se borra.
create or replace function public.chat_ocultar(p_mensaje uuid, p_oculto boolean default true)
returns void
language plpgsql security definer set search_path = public as
$$
declare
  v_grupo uuid;
begin
  select grupo_id into v_grupo from chat_grupo where id = p_mensaje;
  if v_grupo is null or not mando_en_grupo(v_grupo) then
    raise exception 'Ese mensaje no es de un grupo suyo';
  end if;
  update chat_grupo set oculto = p_oculto, oculto_por = case when p_oculto then auth.uid() end
   where id = p_mensaje;
end;
$$;

-- ---------------------------------------------------------------- 8. Funciones de la familia
-- Todas exigen que el niño haya entrado en este aparato (es_mio) y solo devuelven lo suyo.

create or replace function public.asistencia_familia(p_estudiante uuid, p_desde date, p_hasta date default null)
returns table (fecha date, estado text)
language plpgsql stable security definer set search_path = public as
$$
#variable_conflict use_column
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  return query
    select a.fecha, a.estado from asistencia a
     where a.estudiante_id = p_estudiante and a.fecha >= p_desde and a.fecha <= coalesce(p_hasta, hoy_co())
     order by a.fecha;
end;
$$;

-- Avisa al docente que el niño no va a ir (hoy o un día próximo); también deja el aviso en el buzón.
create or replace function public.avisar_ausencia(p_estudiante uuid, p_fecha date default null, p_motivo text default null)
returns void
language plpgsql security definer set search_path = public as
$$
declare
  v_grupo uuid;
  v_fecha date := coalesce(p_fecha, hoy_co());
  v_motivo text := nullif(trim(coalesce(p_motivo, '')), '');
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  if v_fecha < hoy_co() or v_fecha > hoy_co() + 14 then
    raise exception 'El aviso es para hoy o para los próximos 14 días';
  end if;
  select grupo_id into v_grupo from estudiantes where id = p_estudiante;
  insert into avisos_ausencia (grupo_id, estudiante_id, fecha, motivo)
  values (v_grupo, p_estudiante, v_fecha, v_motivo)
  on conflict (estudiante_id, fecha) do update set motivo = excluded.motivo, creado_en = now();
  perform enviar_mensaje_buzon(p_estudiante,
    'Aviso de la familia: el ' || to_char(v_fecha, 'DD/MM') || ' no asistirá a clase'
    || coalesce(', porque ' || v_motivo, '') || '.');
end;
$$;

-- Notas publicadas del niño, con su observación.
create or replace function public.notas_familia(p_estudiante uuid)
returns table (periodo smallint, materia text, valor numeric, observacion text)
language plpgsql stable security definer set search_path = public as
$$
#variable_conflict use_column
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  return query
    select n.periodo, n.materia, n.valor, n.observacion from notas_periodo n
     where n.estudiante_id = p_estudiante and n.publicada
     order by n.periodo, n.materia;
end;
$$;

-- Tareas vigentes: ahora mis_tareas deja solo las de misión; las tareas juego salen aparte.
create or replace function public.mis_tareas(p_estudiante uuid)
returns table (id uuid, cartilla text, mision text, desde date, hasta date, hecha boolean)
language plpgsql stable security definer set search_path = public as
$$
#variable_conflict use_column
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  return query
    select t.id, t.cartilla_id, t.mision_id, t.desde, t.hasta,
           exists (
             select 1 from progreso_misiones pm
              where pm.estudiante_id = p_estudiante and pm.cartilla_id = t.cartilla_id
                and pm.mision_id = t.mision_id and pm.actualizado >= t.desde
           )
      from tareas_grupo t join estudiantes e on e.grupo_id = t.grupo_id
     where e.id = p_estudiante and t.mision_id is not null
       and (t.hasta is null or t.hasta >= hoy_co() - 7)
     order by t.desde desc, t.creada desc
     limit 10;
end;
$$;

create or replace function public.mis_tareas_juego(p_estudiante uuid)
returns table (id uuid, titulo text, contenido jsonb, desde date, hasta date, hecha boolean, aciertos smallint, total smallint)
language plpgsql stable security definer set search_path = public as
$$
#variable_conflict use_column
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  return query
    select t.id, t.titulo, t.contenido, t.desde, t.hasta, r.tarea_id is not null, r.aciertos, r.total
      from tareas_grupo t
      join estudiantes e on e.grupo_id = t.grupo_id
      left join tareas_resultados r on r.tarea_id = t.id and r.estudiante_id = p_estudiante
     where e.id = p_estudiante and t.contenido is not null
       and (t.hasta is null or t.hasta >= hoy_co() - 7)
     order by t.desde desc, t.creada desc
     limit 10;
end;
$$;

-- Guarda cómo le fue al niño en una tarea juego; si la repite, se queda con el mejor resultado.
create or replace function public.guardar_resultado_tarea(p_estudiante uuid, p_tarea uuid, p_aciertos smallint, p_total smallint)
returns void
language plpgsql security definer set search_path = public as
$$
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  if not exists (select 1 from tareas_grupo t join estudiantes e on e.grupo_id = t.grupo_id
                  where t.id = p_tarea and e.id = p_estudiante and t.contenido is not null) then
    raise exception 'Esa tarea no es de su grupo';
  end if;
  insert into tareas_resultados (tarea_id, estudiante_id, aciertos, total)
  values (p_tarea, p_estudiante, p_aciertos, p_total)
  on conflict (tarea_id, estudiante_id) do update
    set aciertos = greatest(tareas_resultados.aciertos, excluded.aciertos),
        total = excluded.total, veces = tareas_resultados.veces + 1, hecha_en = now();
end;
$$;

-- Chat del grupo visto por la familia: los últimos 50 mensajes visibles, sin apodos de otros niños.
create or replace function public.chat_familia(p_estudiante uuid, p_antes timestamptz default null)
returns table (id uuid, autor text, mio boolean, mensaje text, creado timestamptz, familias_escriben boolean, normas_aceptadas boolean)
language plpgsql stable security definer set search_path = public as
$$
#variable_conflict use_column
declare
  v_grupo uuid;
  v_escriben boolean;
  v_normas boolean;
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  select grupo_id into v_grupo from estudiantes where id = p_estudiante;
  select coalesce((select familias_escriben from chat_grupo_ajustes where grupo_id = v_grupo), false) into v_escriben;
  select exists (select 1 from chat_normas_aceptadas where estudiante_id = p_estudiante) into v_normas;
  return query
    select c.id,
           case when c.autor = 'docente' then 'El docente'
                when c.estudiante_id = p_estudiante then 'Ustedes'
                else 'Una familia' end,
           c.estudiante_id = p_estudiante,
           c.mensaje, c.creado, v_escriben, v_normas
      from chat_grupo c
     where c.grupo_id = v_grupo and not c.oculto and (p_antes is null or c.creado < p_antes)
     order by c.creado desc
     limit 50;
end;
$$;

create or replace function public.chat_aceptar_normas(p_estudiante uuid)
returns void
language plpgsql security definer set search_path = public as
$$
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  insert into chat_normas_aceptadas (estudiante_id) values (p_estudiante) on conflict do nothing;
end;
$$;

create or replace function public.chat_enviar_familia(p_estudiante uuid, p_mensaje text)
returns uuid
language plpgsql security definer set search_path = public as
$$
declare
  v_grupo uuid;
  nueva uuid;
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  select grupo_id into v_grupo from estudiantes where id = p_estudiante;
  if not coalesce((select familias_escriben from chat_grupo_ajustes where grupo_id = v_grupo), false) then
    raise exception 'Por ahora solo el docente escribe en el chat del grupo';
  end if;
  if not exists (select 1 from chat_normas_aceptadas where estudiante_id = p_estudiante) then
    raise exception 'Antes de escribir, acepte las normas del chat';
  end if;
  if (select count(*) from chat_grupo where estudiante_id = p_estudiante and creado > now() - interval '1 minute') >= 3 then
    raise exception 'Espere un momento antes de enviar otro mensaje';
  end if;
  insert into chat_grupo (grupo_id, autor, estudiante_id, mensaje)
  values (v_grupo, 'familia', p_estudiante, trim(p_mensaje))
  returning id into nueva;
  return nueva;
end;
$$;

-- ---------------------------------------------------------------- 9. Permisos

revoke execute on function
  public.mando_en_grupo(uuid),
  public.soy_docente_del_grupo(uuid),
  public.guardar_asistencia(uuid, date, jsonb),
  public.guardar_notas(uuid, smallint, text, jsonb),
  public.publicar_notas(uuid, smallint, text, boolean),
  public.anotar_bitacora(uuid, text, text),
  public.asignar_tarea_juego(uuid, text, jsonb, date),
  public.chat_ajustar(uuid, boolean),
  public.chat_enviar_docente(uuid, text),
  public.chat_ocultar(uuid, boolean),
  public.asistencia_familia(uuid, date, date),
  public.avisar_ausencia(uuid, date, text),
  public.notas_familia(uuid),
  public.mis_tareas(uuid),
  public.mis_tareas_juego(uuid),
  public.guardar_resultado_tarea(uuid, uuid, smallint, smallint),
  public.chat_familia(uuid, timestamptz),
  public.chat_aceptar_normas(uuid),
  public.chat_enviar_familia(uuid, text)
from public, anon;

grant execute on function
  public.mando_en_grupo(uuid),
  public.soy_docente_del_grupo(uuid),
  public.guardar_asistencia(uuid, date, jsonb),
  public.guardar_notas(uuid, smallint, text, jsonb),
  public.publicar_notas(uuid, smallint, text, boolean),
  public.anotar_bitacora(uuid, text, text),
  public.asignar_tarea_juego(uuid, text, jsonb, date),
  public.chat_ajustar(uuid, boolean),
  public.chat_enviar_docente(uuid, text),
  public.chat_ocultar(uuid, boolean),
  public.asistencia_familia(uuid, date, date),
  public.avisar_ausencia(uuid, date, text),
  public.notas_familia(uuid),
  public.mis_tareas(uuid),
  public.mis_tareas_juego(uuid),
  public.guardar_resultado_tarea(uuid, uuid, smallint, smallint),
  public.chat_familia(uuid, timestamptz),
  public.chat_aceptar_normas(uuid),
  public.chat_enviar_familia(uuid, text)
to authenticated;

-- Comprobación: debe dar 0 marcas de asistencia y ningún error.
select count(*) as marcas_asistencia from public.asistencia;
