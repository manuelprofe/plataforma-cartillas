-- 016: tareas del grupo y puerta de materias (28 nov 2026). Idempotente: se puede correr dos veces.
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
-- Va después de la 015.
--
-- Qué hace:
--   1. Tareas: el docente deja una misión (un juego de la cartilla) al grupo como tarea para casa,
--      con fecha de entrega opcional. El niño la ve al entrar y el docente ve quién ya la jugó
--      (sale de progreso_misiones: no guarda datos nuevos del niño).
--   2. Puerta de materias: lista_grupo devuelve también las materias del grupo, es decir, las
--      cartillas publicadas y habilitadas para el colegio del mismo grado que la cartilla del grupo.
--      Si son varias (matemáticas, español, inglés), el niño elige cuál jugar al entrar.
--      Sin esta migración todo sigue igual: el niño juega la cartilla de su grupo.

-- ---------------------------------------------------------------- 1. Tareas

create table if not exists public.tareas_grupo (
  id uuid primary key default gen_random_uuid(),
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  cartilla_id text not null references public.cartillas (id) on delete cascade,
  mision_id text not null,
  desde date not null default public.hoy_co(),
  hasta date,
  creada_por uuid references public.perfiles (id) on delete set null,
  creada timestamptz not null default now(),
  foreign key (cartilla_id, mision_id) references public.misiones (cartilla_id, mision_id) on delete cascade,
  check (hasta is null or hasta >= desde)
);
create index if not exists tareas_grupo_grupo on public.tareas_grupo (grupo_id, desde desc);

alter table public.tareas_grupo enable row level security;

-- La ven los adultos que ya ven el grupo (su docente, el coordinador del colegio, el dueño).
drop policy if exists tareas_ver on public.tareas_grupo;
create policy tareas_ver on public.tareas_grupo for select to authenticated
  using (puedo_ver_grupo(grupo_id));

revoke all on public.tareas_grupo from anon;
revoke insert, update, delete on public.tareas_grupo from authenticated;
grant select on public.tareas_grupo to authenticated;

-- El docente del grupo (o el coordinador del colegio) deja una tarea. Devuelve su id.
create or replace function public.asignar_tarea(p_grupo uuid, p_cartilla text, p_mision text, p_hasta date default null)
returns uuid
language plpgsql security definer set search_path = public as
$$
declare
  g grupos;
  nueva uuid;
begin
  select * into g from grupos where id = p_grupo;
  -- `is not true`: un adulto desactivado no tiene rol (null) y también queda fuera.
  if g.id is null or (
    (g.docente_id = auth.uid() and mi_rol() = 'docente')
    or (mi_rol() = 'coordinador' and g.colegio_id = mi_colegio())
  ) is not true then
    raise exception 'Ese grupo no es suyo';
  end if;
  if not exists (select 1 from misiones where cartilla_id = p_cartilla and mision_id = p_mision)
     or not exists (select 1 from colegio_cartillas where colegio_id = g.colegio_id and cartilla_id = p_cartilla) then
    raise exception 'Ese juego no es de una cartilla habilitada para el colegio';
  end if;
  if p_hasta is not null and p_hasta < hoy_co() then
    raise exception 'La fecha de entrega ya pasó';
  end if;
  -- La misma tarea abierta dos veces en el grupo no se repite: se le cambia la fecha.
  update tareas_grupo set hasta = p_hasta
   where grupo_id = p_grupo and cartilla_id = p_cartilla and mision_id = p_mision
     and (hasta is null or hasta >= hoy_co())
  returning id into nueva;
  if nueva is null then
    insert into tareas_grupo (grupo_id, cartilla_id, mision_id, hasta, creada_por)
    values (p_grupo, p_cartilla, p_mision, p_hasta, auth.uid())
    returning id into nueva;
  end if;
  return nueva;
end;
$$;

-- El docente quita una tarea (no borra nada de lo que jugaron los niños).
create or replace function public.quitar_tarea(p_tarea uuid)
returns void
language plpgsql security definer set search_path = public as
$$
begin
  delete from tareas_grupo t
   using grupos g
   where t.id = p_tarea and g.id = t.grupo_id
     and ((g.docente_id = auth.uid() and mi_rol() = 'docente')
          or (mi_rol() = 'coordinador' and g.colegio_id = mi_colegio()));
  if not found then
    raise exception 'Esa tarea no es de un grupo suyo';
  end if;
end;
$$;

-- Tareas vigentes de un niño que entró en este aparato (las de su grupo, hasta 7 días después de
-- la entrega). `hecha` dice si ya jugó esa misión desde que se dejó la tarea.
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
     where e.id = p_estudiante and (t.hasta is null or t.hasta >= hoy_co() - 7)
     order by t.desde desc, t.creada desc
     limit 10;
end;
$$;

revoke execute on function public.asignar_tarea(uuid, text, text, date), public.quitar_tarea(uuid), public.mis_tareas(uuid) from public, anon;
grant execute on function public.asignar_tarea(uuid, text, text, date), public.quitar_tarea(uuid), public.mis_tareas(uuid) to authenticated;

-- ---------------------------------------------------------------- 2. Materias del grupo

-- Igual que en la 004, con una columna más al final: `materias`, la cartilla del grupo primero.
drop function if exists public.lista_grupo(text);
create function public.lista_grupo(p_codigo text)
returns table (id uuid, apodo text, avatar text, grupo text, cartilla text, materias text[])
language plpgsql volatile security definer set search_path = public as
$$
#variable_conflict use_column
declare
  cod text := upper(trim(p_codigo));
  g grupos;
  lista text[];
begin
  if auth.uid() is null then
    raise exception 'Falta iniciar la sesión del dispositivo';
  end if;
  if es_adulto() then
    raise exception 'Esta entrada es para los niños';
  end if;
  if aparato_en_espera('codigo', 10) then
    raise exception 'Demasiados códigos errados en este aparato' using errcode = 'PC429';
  end if;
  select * into g from grupos where codigo = cod;
  if not found then
    perform contar_fallo('codigo');
    return;
  end if;
  select array[g.cartilla_id] || coalesce(array_agg(c.id order by c.materia, c.id), '{}')
    into lista
    from cartillas c
    join colegio_cartillas cc on cc.cartilla_id = c.id and cc.colegio_id = g.colegio_id
   where c.publicada and c.id <> g.cartilla_id
     and c.grado = (select grado from cartillas where id = g.cartilla_id);
  return query
    select e.id, e.apodo, e.avatar, g.nombre, g.cartilla_id, lista
    from estudiantes e
    where e.grupo_id = g.id and e.autorizacion is not null
    order by e.apodo;
end
$$;
revoke execute on function public.lista_grupo(text) from public, anon;
grant execute on function public.lista_grupo(text) to authenticated;

-- Comprobación: debe dar 0 tareas y ningún error.
select count(*) as tareas from public.tareas_grupo;
