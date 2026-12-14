-- 025: refuerzo y recuperación, ajustes razonables (PIAR), escala institucional, dimensiones
-- de transición y grados adicionales para aula multigrado (14 dic 2026).
-- Idempotente: se puede correr dos veces. Va después de la 024.
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
--
-- Ficha: docs/fichas/migracion-025-propuesta.md.
-- Qué hace:
--   1. refuerzos_recuperacion: planes de refuerzo por niño, materia y periodo; solo los lee y
--      edita el docente titular del grupo, sin borrado físico (los cierres pasan a 'superado').
--   2. ajustes_piar: ajustes razonables estrictamente privados del docente titular del grupo
--      (barrera y apoyo en el aula, sin diagnósticos médicos); ni el coordinador ni el dueño los
--      leen, y no se borran (pasan a activo = false).
--   3. escalas_colegio: umbrales mínimos de la escala institucional (Decreto 1290 / SIEE) por
--      colegio; los leen los adultos activos del colegio y el dueño, y solo los modifica el
--      coordinador del colegio o el dueño.
--   4. dimensiones_transicion: informe descriptivo de Transición por dimensión, año escolar y
--      periodo; solo lo lee y edita el docente titular del grupo, sin borrado físico.
--   5. grupo_grados_adicionales: grados extra de un salón multigrado (Escuela Nueva), con
--      disparador que impide repetir el grado principal de grupos.grado; los leen quienes ven el
--      grupo y los agregan o quitan el docente titular y el coordinador del colegio.
-- Sin acceso para anon; las políticas exigen perfil activo en perfiles (las sesiones anónimas de
-- los niños usan el rol authenticated pero no tienen perfil). No modifica ni borra tablas previas.

-- ---------------------------------------------------------------- 0. Ayudas

-- ¿El usuario es docente activo y el estudiante pertenece exactamente a ese grupo suyo?
create or replace function public.estudiante_es_de_mi_grupo(p_estudiante uuid, p_grupo uuid)
returns boolean
language sql stable security definer set search_path = public as
$$
  select mi_rol() = 'docente'
     and exists (
       select 1
         from estudiantes e
         join grupos g on g.id = e.grupo_id
        where e.id = p_estudiante
          and e.grupo_id = p_grupo
          and g.docente_id = auth.uid()
     )
$$;

-- Normaliza el texto de grupos.grado ('3', '3°', 'Transición', etc.) a los valores de multigrado.
create or replace function public.normalizar_grado_multigrado(p_grado text)
returns text
language sql immutable as
$$
  select case
    when p_grado is null then null
    when lower(trim(p_grado)) in ('preescolar', 'transicion', 'transición', '0', '0°', '0.°') then 'Preescolar'
    when lower(trim(p_grado)) ~ '^[1-5](\.?°)?$' then substring(trim(p_grado) from '^[1-5]') || '°'
    else trim(p_grado)
  end
$$;

-- Impide mover una fila ya guardada a otro estudiante o a otro grupo.
create or replace function public.impedir_reasignar_estudiante()
returns trigger
language plpgsql set search_path = public as
$$
begin
  if new.estudiante_id is distinct from old.estudiante_id then
    raise exception 'No se puede mover el registro a otro estudiante';
  end if;
  if tg_table_name in ('refuerzos_recuperacion', 'dimensiones_transicion') then
    if to_jsonb(new) ->> 'grupo_id' is distinct from to_jsonb(old) ->> 'grupo_id' then
      raise exception 'No se puede mover el registro a otro grupo';
    end if;
  end if;
  return new;
end;
$$;

-- ---------------------------------------------------------------- 1. Refuerzo y recuperación

create table if not exists public.refuerzos_recuperacion (
  id uuid primary key default gen_random_uuid(),
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  docente_id uuid not null references public.perfiles (id) on delete cascade,
  materia text not null check (char_length(trim(materia)) >= 1 and char_length(materia) <= 80),
  periodo smallint not null check (periodo between 1 and 4),
  que_reforzar text not null check (char_length(trim(que_reforzar)) >= 1 and char_length(que_reforzar) <= 140),
  actividad_apoyo text not null check (char_length(trim(actividad_apoyo)) >= 1 and char_length(actividad_apoyo) <= 240),
  fecha_compromiso date not null,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'en_curso', 'superado')),
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create index if not exists refuerzos_recuperacion_grupo_estado
  on public.refuerzos_recuperacion (grupo_id, estado);
create index if not exists refuerzos_recuperacion_estudiante_historial
  on public.refuerzos_recuperacion (estudiante_id, periodo, actualizado_en desc);

drop trigger if exists refuerzos_recuperacion_no_mover on public.refuerzos_recuperacion;
create trigger refuerzos_recuperacion_no_mover
  before update on public.refuerzos_recuperacion
  for each row execute function public.impedir_reasignar_estudiante();

-- ---------------------------------------------------------------- 2. Ajustes razonables (PIAR)

create table if not exists public.ajustes_piar (
  id uuid primary key default gen_random_uuid(),
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  docente_id uuid not null references public.perfiles (id) on delete cascade,
  barrera text not null check (char_length(trim(barrera)) >= 1 and char_length(barrera) <= 140),
  apoyo text not null check (char_length(trim(apoyo)) >= 1 and char_length(apoyo) <= 140),
  activo boolean not null default true,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create index if not exists ajustes_piar_estudiante_vigentes
  on public.ajustes_piar (estudiante_id, activo, actualizado_en desc);

drop trigger if exists ajustes_piar_no_mover on public.ajustes_piar;
create trigger ajustes_piar_no_mover
  before update on public.ajustes_piar
  for each row execute function public.impedir_reasignar_estudiante();

-- ---------------------------------------------------------------- 3. Escala institucional por colegio

create table if not exists public.escalas_colegio (
  colegio_id uuid primary key references public.colegios (id) on delete cascade,
  min_basico numeric(2, 1) not null default 3.0,
  min_alto numeric(2, 1) not null default 4.0,
  min_superior numeric(2, 1) not null default 4.6,
  actualizado_por uuid references public.perfiles (id) on delete set null,
  actualizado_en timestamptz not null default now(),
  constraint escalas_colegio_rangos_validos check (
    min_basico > 1.0
    and min_basico < min_alto
    and min_alto < min_superior
    and min_superior <= 5.0
  )
);

-- ---------------------------------------------------------------- 4. Dimensiones de transición

create table if not exists public.dimensiones_transicion (
  id uuid primary key default gen_random_uuid(),
  estudiante_id uuid not null references public.estudiantes (id) on delete cascade,
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  docente_id uuid not null references public.perfiles (id) on delete cascade,
  ano_escolar smallint not null check (ano_escolar between 2024 and 2100),
  periodo smallint not null check (periodo between 1 and 4),
  dimension text not null check (
    dimension in ('cognitiva', 'comunicativa', 'corporal', 'socioafectiva', 'estetica', 'etica')
  ),
  frases text[] not null default '{}',
  texto_libre text not null default '' check (char_length(texto_libre) <= 120),
  publicada boolean not null default false,
  actualizado_en timestamptz not null default now(),
  unique (estudiante_id, ano_escolar, periodo, dimension)
);
create index if not exists dimensiones_transicion_grupo_periodo
  on public.dimensiones_transicion (grupo_id, ano_escolar, periodo);

drop trigger if exists dimensiones_transicion_no_mover on public.dimensiones_transicion;
create trigger dimensiones_transicion_no_mover
  before update on public.dimensiones_transicion
  for each row execute function public.impedir_reasignar_estudiante();

-- ---------------------------------------------------------------- 5. Grados adicionales (multigrado)

create table if not exists public.grupo_grados_adicionales (
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  grado text not null check (grado in ('Preescolar', '1°', '2°', '3°', '4°', '5°')),
  creado_en timestamptz not null default now(),
  primary key (grupo_id, grado)
);

-- Rechaza registrar como grado adicional el mismo grado que ya ocupa grupos.grado.
create or replace function public.validar_grado_adicional()
returns trigger
language plpgsql security definer set search_path = public as
$$
declare
  v_grado_base text;
begin
  select grado into v_grado_base from public.grupos where id = new.grupo_id;
  if v_grado_base is not null and normalizar_grado_multigrado(v_grado_base) = new.grado then
    raise exception 'El grado adicional no puede ser igual al grado principal del grupo';
  end if;
  return new;
end;
$$;

drop trigger if exists grupo_grados_adicionales_validar on public.grupo_grados_adicionales;
create trigger grupo_grados_adicionales_validar
  before insert or update on public.grupo_grados_adicionales
  for each row execute function public.validar_grado_adicional();

-- ---------------------------------------------------------------- 6. Seguridad por filas y permisos

alter table public.refuerzos_recuperacion enable row level security;
alter table public.ajustes_piar enable row level security;
alter table public.escalas_colegio enable row level security;
alter table public.dimensiones_transicion enable row level security;
alter table public.grupo_grados_adicionales enable row level security;

revoke all on
  public.refuerzos_recuperacion,
  public.ajustes_piar,
  public.escalas_colegio,
  public.dimensiones_transicion,
  public.grupo_grados_adicionales
from anon, authenticated;

grant select, insert, update on
  public.refuerzos_recuperacion,
  public.ajustes_piar,
  public.escalas_colegio,
  public.dimensiones_transicion
to authenticated;

grant select, insert, delete on public.grupo_grados_adicionales to authenticated;

-- 6.1 refuerzos_recuperacion: solo docente titular del grupo, sin borrado.
drop policy if exists refuerzos_recuperacion_ver on public.refuerzos_recuperacion;
create policy refuerzos_recuperacion_ver on public.refuerzos_recuperacion
  for select to authenticated
  using (docente_id = auth.uid() and estudiante_es_de_mi_grupo(estudiante_id, grupo_id));

drop policy if exists refuerzos_recuperacion_crear on public.refuerzos_recuperacion;
create policy refuerzos_recuperacion_crear on public.refuerzos_recuperacion
  for insert to authenticated
  with check (docente_id = auth.uid() and estudiante_es_de_mi_grupo(estudiante_id, grupo_id));

drop policy if exists refuerzos_recuperacion_editar on public.refuerzos_recuperacion;
create policy refuerzos_recuperacion_editar on public.refuerzos_recuperacion
  for update to authenticated
  using (docente_id = auth.uid() and estudiante_es_de_mi_grupo(estudiante_id, grupo_id))
  with check (docente_id = auth.uid() and estudiante_es_de_mi_grupo(estudiante_id, grupo_id));

-- 6.2 ajustes_piar: estrictamente privado del docente titular del grupo, sin borrado.
drop policy if exists ajustes_piar_ver on public.ajustes_piar;
create policy ajustes_piar_ver on public.ajustes_piar
  for select to authenticated
  using (docente_id = auth.uid() and soy_docente_del_estudiante(estudiante_id));

drop policy if exists ajustes_piar_crear on public.ajustes_piar;
create policy ajustes_piar_crear on public.ajustes_piar
  for insert to authenticated
  with check (docente_id = auth.uid() and soy_docente_del_estudiante(estudiante_id));

drop policy if exists ajustes_piar_editar on public.ajustes_piar;
create policy ajustes_piar_editar on public.ajustes_piar
  for update to authenticated
  using (docente_id = auth.uid() and soy_docente_del_estudiante(estudiante_id))
  with check (docente_id = auth.uid() and soy_docente_del_estudiante(estudiante_id));

-- 6.3 escalas_colegio: lectura para adultos activos del colegio y dueño; escritura solo coordinador del colegio o dueño.
drop policy if exists escalas_colegio_ver on public.escalas_colegio;
create policy escalas_colegio_ver on public.escalas_colegio
  for select to authenticated
  using (mi_rol() = 'dueno' or (mi_rol() is not null and colegio_id = mi_colegio()));

drop policy if exists escalas_colegio_crear on public.escalas_colegio;
create policy escalas_colegio_crear on public.escalas_colegio
  for insert to authenticated
  with check (
    (mi_rol() = 'dueno' or (mi_rol() = 'coordinador' and colegio_id = mi_colegio()))
    and (actualizado_por is null or actualizado_por = auth.uid())
  );

drop policy if exists escalas_colegio_editar on public.escalas_colegio;
create policy escalas_colegio_editar on public.escalas_colegio
  for update to authenticated
  using (mi_rol() = 'dueno' or (mi_rol() = 'coordinador' and colegio_id = mi_colegio()))
  with check (
    (mi_rol() = 'dueno' or (mi_rol() = 'coordinador' and colegio_id = mi_colegio()))
    and (actualizado_por is null or actualizado_por = auth.uid())
  );

-- 6.4 dimensiones_transicion: solo docente titular del grupo, sin borrado.
drop policy if exists dimensiones_transicion_ver on public.dimensiones_transicion;
create policy dimensiones_transicion_ver on public.dimensiones_transicion
  for select to authenticated
  using (docente_id = auth.uid() and estudiante_es_de_mi_grupo(estudiante_id, grupo_id));

drop policy if exists dimensiones_transicion_crear on public.dimensiones_transicion;
create policy dimensiones_transicion_crear on public.dimensiones_transicion
  for insert to authenticated
  with check (docente_id = auth.uid() and estudiante_es_de_mi_grupo(estudiante_id, grupo_id));

drop policy if exists dimensiones_transicion_editar on public.dimensiones_transicion;
create policy dimensiones_transicion_editar on public.dimensiones_transicion
  for update to authenticated
  using (docente_id = auth.uid() and estudiante_es_de_mi_grupo(estudiante_id, grupo_id))
  with check (docente_id = auth.uid() and estudiante_es_de_mi_grupo(estudiante_id, grupo_id));

-- 6.5 grupo_grados_adicionales: lectura para quienes ven el grupo; agregar/quitar solo docente titular y coordinador del colegio.
drop policy if exists grupo_grados_adicionales_ver on public.grupo_grados_adicionales;
create policy grupo_grados_adicionales_ver on public.grupo_grados_adicionales
  for select to authenticated
  using (puedo_ver_grupo(grupo_id));

drop policy if exists grupo_grados_adicionales_crear on public.grupo_grados_adicionales;
create policy grupo_grados_adicionales_crear on public.grupo_grados_adicionales
  for insert to authenticated
  with check (mando_en_grupo(grupo_id));

drop policy if exists grupo_grados_adicionales_borrar on public.grupo_grados_adicionales;
create policy grupo_grados_adicionales_borrar on public.grupo_grados_adicionales
  for delete to authenticated
  using (mando_en_grupo(grupo_id));

-- ---------------------------------------------------------------- 7. Permisos de funciones

revoke execute on function
  public.estudiante_es_de_mi_grupo(uuid, uuid),
  public.normalizar_grado_multigrado(text),
  public.impedir_reasignar_estudiante(),
  public.validar_grado_adicional()
from public, anon;

grant execute on function
  public.estudiante_es_de_mi_grupo(uuid, uuid),
  public.normalizar_grado_multigrado(text)
to authenticated;

-- Comprobación: debe dar 0 filas en todas las tablas nuevas y ningún error.
select
  (select count(*) from public.refuerzos_recuperacion) as refuerzos,
  (select count(*) from public.ajustes_piar) as ajustes_piar,
  (select count(*) from public.escalas_colegio) as escalas,
  (select count(*) from public.dimensiones_transicion) as dimensiones,
  (select count(*) from public.grupo_grados_adicionales) as grados_adicionales;
