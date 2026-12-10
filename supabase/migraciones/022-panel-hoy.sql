-- 022: Panel del profe "Hoy" (7 dic 2026). Idempotente: se puede correr dos veces.
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
-- Va después de la 021. Ficha: docs/fichas/panel-hoy.md.
--
-- Qué hace:
--   1. estudiantes.pelota: guarda el diseño de pelota que elige el niño en su aparato
--      (futbol, basquet, voleibol, tenis, beisbol o colores) para que el docente lo vea en
--      la cuadrícula del grupo y al proyectar las pelotas del salón.
--   2. animo_diario: registra la carita de ánimo del día (contento, tranquilo o apoyo) para
--      cada niño durante el periodo, con seguridad por filas estricta para que solo la vea
--      y actualice el docente activo de ese grupo (nunca coordinadores, dueño ni familias).
--   3. estrellas y dar_estrellas: agrega los dos reconocimientos nuevos (buen_companero y
--      superacion) para que convivan con participar y colaborar sin quitar ninguna calcomanía.
--   4. Privacidad (Ley 1581 de 2012) y reglas de la 019 (nada se borra) y la 020 (cortar
--      aparatos de grupos archivados o colegios desactivados): sin borrado desde la app y
--      con validación en todas las funciones.

-- ---------------------------------------------------------------- 1. Pelota del niño

alter table public.estudiantes add column if not exists pelota text not null default 'futbol';

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'estudiantes_pelota_valida') then
    alter table public.estudiantes
      add constraint estudiantes_pelota_valida
      check (pelota in ('futbol', 'basquet', 'voleibol', 'tenis', 'beisbol', 'colores'));
  end if;
end $$;

-- Guarda el diseño de pelota elegido por un niño desde el aparato en el que entró.
-- es_mio() (020) exige que el niño y su grupo no estén archivados y que el colegio esté activo.
create or replace function public.guardar_pelota(p_estudiante uuid, p_pelota text)
returns void
language plpgsql security definer set search_path = public as
$$
begin
  if not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  if p_pelota not in ('futbol', 'basquet', 'voleibol', 'tenis', 'beisbol', 'colores') then
    raise exception 'Diseño de pelota no válido';
  end if;

  update estudiantes
     set pelota = p_pelota
   where id = p_estudiante
     and archivado_en is null;
end;
$$;

-- ---------------------------------------------------------------- 2. Ánimo diario del grupo

create table if not exists public.animo_diario (
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  fecha date not null default public.hoy_co(),
  animo text not null check (animo in ('contento', 'tranquilo', 'apoyo')),
  registrado_por uuid references public.perfiles (id) on delete set null,
  actualizado timestamptz not null default now(),
  primary key (estudiante_id, fecha)
);
create index if not exists animo_diario_grupo_fecha on public.animo_diario (grupo_id, fecha desc);

alter table public.animo_diario enable row level security;

revoke all on public.animo_diario from anon;
revoke insert, update, delete on public.animo_diario from authenticated;
grant select on public.animo_diario to authenticated;

-- Solo el docente activo de ese grupo lee las caritas de ánimo (nunca coordinador, dueño ni familia).
drop policy if exists animo_diario_docente_ver on public.animo_diario;
create policy animo_diario_docente_ver on public.animo_diario for select to authenticated
  using (
    soy_docente_de(grupo_id)
    and soy_docente_del_estudiante(estudiante_id)
  );

-- Registra o actualiza la carita de ánimo del día sin borrar registros previos (respeta la 019).
create or replace function public.registrar_animo(
  p_estudiante uuid,
  p_animo text,
  p_fecha date default null
)
returns void
language plpgsql security definer set search_path = public as
$$
declare
  v_grupo uuid;
  v_fecha date := coalesce(p_fecha, hoy_co());
begin
  if p_animo not in ('contento', 'tranquilo', 'apoyo') then
    raise exception 'Estado de ánimo no válido';
  end if;

  select e.grupo_id
    into v_grupo
    from estudiantes e
    join grupos g on g.id = e.grupo_id
   where e.id = p_estudiante
     and e.archivado_en is null
     and g.archivado_en is null
     and colegio_activo(g.colegio_id);

  if v_grupo is null or not soy_docente_de(v_grupo) then
    raise exception 'No tiene acceso a este estudiante o su grupo está archivado';
  end if;

  insert into animo_diario (estudiante_id, grupo_id, fecha, animo, registrado_por, actualizado)
  values (p_estudiante, v_grupo, v_fecha, p_animo, auth.uid(), now())
  on conflict (estudiante_id, fecha) do update
    set animo = excluded.animo,
        grupo_id = excluded.grupo_id,
        registrado_por = auth.uid(),
        actualizado = now();
end;
$$;

-- ---------------------------------------------------------------- 3. Estelas nuevas (Buen compañero y Superación)

-- Amplía la restricción de motivos en estrellas de manera idempotente.
do $$
declare
  v_con text;
begin
  for v_con in
    select conname
      from pg_constraint
     where conrelid = 'public.estrellas'::regclass
       and contype = 'c'
       and pg_get_constraintdef(oid) ilike '%motivo%'
  loop
    execute format('alter table public.estrellas drop constraint %I', v_con);
  end loop;

  alter table public.estrellas
    add constraint estrellas_motivo_check
    check (
      motivo in (
        'participar',
        'completar',
        'pronunciar',
        'colaborar',
        'mejorar',
        'autoevaluar',
        'buen_companero',
        'superacion'
      )
    );
end $$;

create or replace function public.valor_estrellas(motivo text) returns int
language sql immutable as
$$
  select case
    when motivo in (
      'participar',
      'completar',
      'pronunciar',
      'colaborar',
      'mejorar',
      'autoevaluar',
      'buen_companero',
      'superacion'
    ) then 1
  end
$$;

-- Conviven las cuatro estelas del docente: participar, colaborar, buen_companero y superacion
-- (además de pronunciar como respaldo por misión). Respeta la 019 y la 020: rechaza niños o
-- grupos archivados y colegios inactivos.
create or replace function public.dar_estrellas(
  p_estudiantes uuid[],
  p_cartilla text,
  p_motivo text,
  p_accion uuid,
  p_mision text default null
)
returns int
language plpgsql security definer set search_path = public as
$$
declare
  cant int := valor_estrellas(p_motivo);
  nuevas int;
begin
  if p_motivo not in ('participar', 'colaborar', 'pronunciar', 'buen_companero', 'superacion') then
    raise exception 'Ese reconocimiento no lo da el docente';
  end if;
  if p_accion is null or cardinality(p_estudiantes) not between 1 and 60 then
    raise exception 'Faltan los niños o el identificador de la acción';
  end if;
  if p_motivo = 'pronunciar' and not exists (select 1 from misiones where cartilla_id = p_cartilla and mision_id = p_mision) then
    raise exception 'Pronunciar se da por una misión de la cartilla';
  end if;
  if exists (
    select 1
      from unnest(p_estudiantes) u(e)
     where not soy_docente_del_estudiante(u.e)
        or not exists (
          select 1
            from estudiantes est
            join grupos g on g.id = est.grupo_id
           where est.id = u.e
             and est.archivado_en is null
             and g.archivado_en is null
             and colegio_activo(g.colegio_id)
        )
  ) then
    raise exception 'No tienes acceso a uno de estos estudiantes';
  end if;

  insert into estrellas (estudiante_id, cartilla_id, motivo, cantidad, mision_id, otorgada_por, accion)
    select distinct e, p_cartilla, p_motivo, cant, p_mision, auth.uid(), p_accion
      from unnest(p_estudiantes) e
     where p_motivo <> 'pronunciar'
        or not exists (
          select 1 from estrellas s
           where s.estudiante_id = e
             and s.cartilla_id = p_cartilla
             and s.mision_id = p_mision
             and s.motivo = 'pronunciar'
        )
  on conflict (accion, estudiante_id) where accion is not null do nothing;

  get diagnostics nuevas = row_count;
  return nuevas * cant;
end;
$$;

-- ---------------------------------------------------------------- 4. Permisos

revoke execute on function
  public.guardar_pelota(uuid, text),
  public.registrar_animo(uuid, text, date),
  public.dar_estrellas(uuid[], text, text, uuid, text)
from public, anon;

grant execute on function
  public.guardar_pelota(uuid, text),
  public.registrar_animo(uuid, text, date),
  public.dar_estrellas(uuid[], text, text, uuid, text)
to authenticated;

-- Comprobación: debe dar 0 ánimos y ningún error.
select count(*) as animos from public.animo_diario;
