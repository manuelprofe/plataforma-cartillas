-- 028: tareas con juegos 3D (16 dic 2026).
-- Idempotente: se puede correr dos veces sin daño. Va después de la 024 (y es compatible con 025 y 027).
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
-- Ficha: docs/fichas/migracion-028-tareas-3d.md.
--
-- Qué hace:
--   1. Amplía contenido_tarea_valido(jsonb) para aceptar tareas 3D (motor = 'juego3d') con juegoId,
--      parametros opcionales (hasta 10 llaves con valores número, texto corto <= 40 o booleano) y
--      mensaje opcional (<= 120 caracteres), sin items y manteniendo el tope de 6000 bytes y las
--      reglas vigentes para las tareas juego anteriores (que usan items).
--   2. Crea asignar_tarea_juego3d(p_grupo, p_titulo, p_contenido, p_hasta) para que el docente del
--      grupo (o el coordinador de su colegio) deje una tarea 3D con las mismas comprobaciones que
--      asignar_tarea_juego.
--   3. Crea tareas_3d_pendientes(p_estudiante) para que el niño consulte únicamente sus tareas 3D
--      vigentes (no vencidas) y aún no hechas, sin exponer datos de otros niños ni datos personales.
--   4. Crea registrar_resultado_tarea3d(p_tarea, p_estudiante, p_aciertos, p_total) para guardar el
--      avance mínimo en tareas_resultados sumando veces y conservando el mejor resultado.
--
-- Identificación del niño (opción más restrictiva vigente):
--   La migración 026 (código único por estudiante, rama borrador-codigo-unico) aún no está aplicada
--   en esta rama. Por eso las funciones del niño usan el mecanismo actual de la plataforma: sesión
--   anónima de Supabase (rol authenticated sin perfil de adulto) validada mediante es_mio(p_estudiante),
--   que exige que el niño haya entrado en el aparato con código de grupo y PIN, que ni el niño ni su
--   grupo estén archivados y que el colegio esté activo.
--
-- Qué ve y puede hacer cada rol:
--   - Docente (authenticated, rol = 'docente'): lee tareas_grupo y tareas_resultados de sus propios
--     grupos (políticas RLS tareas_ver y resultados_ver); crea tareas 3D en sus grupos activos con
--     asignar_tarea_juego3d; no puede llamar a tareas_3d_pendientes ni a registrar_resultado_tarea3d
--     porque no tiene sesión de estudiante (es_mio devuelve false).
--   - Coordinador (authenticated, rol = 'coordinador'): lee tareas_grupo y tareas_resultados de los
--     grupos de su colegio (puedo_ver_grupo); puede asignar tareas 3D en grupos activos de su colegio
--     con asignar_tarea_juego3d (igual que asignar_tarea_juego); no accede a funciones de niño.
--   - Dueño (authenticated, rol = 'dueno'): lee tareas_grupo y tareas_resultados por puedo_ver_grupo;
--     no asigna tareas (mando_en_grupo es false) ni usa funciones de niño.
--   - Niño (authenticated en sesión anónima sin fila en perfiles, validado en sesiones_estudiante):
--     no lee tareas_grupo ni tareas_resultados directamente por RLS; solo lee sus propias tareas 3D
--     pendientes con tareas_3d_pendientes y registra su propio resultado con registrar_resultado_tarea3d.
--   - Anon (rol anon, sin sesión): sin acceso de lectura, escritura ni ejecución sobre ninguna tabla
--     o función de esta migración.

begin;

-- ---------------------------------------------------------------- 1. Validación de contenido

-- Amplía la validación de tareas_grupo.contenido sin romper las tareas existentes (que usan items).
-- Para motor = 'juego3d':
--   - Solo se admiten las llaves: motor, juegoId, parametros, mensaje (sin items ni datos de niños).
--   - juegoId obligatorio con formato ^(mision|minijuego):[a-z0-9._-]{2,80}$.
--   - parametros opcional: objeto JSON con máximo 10 llaves y valores únicamente de tipo número,
--     booleano o texto corto (<= 40 caracteres); cada llave entre 1 y 40 caracteres.
--   - mensaje opcional: texto de hasta 120 caracteres.
--   - Tamaño total del JSON <= 6000 bytes.
create or replace function public.contenido_tarea_valido(c jsonb) returns boolean
language sql immutable as
$$
  select c is not null
     and jsonb_typeof(c) = 'object'
     and octet_length(c::text) <= 6000
     and jsonb_typeof(c -> 'motor') = 'string'
     and (
       case
         when (c ->> 'motor') = 'juego3d' then
           not exists (
             select 1
               from jsonb_object_keys(c) k
              where k not in ('motor', 'juegoId', 'parametros', 'mensaje')
           )
           and not (c ? 'items')
           and jsonb_typeof(c -> 'juegoId') = 'string'
           and (c ->> 'juegoId') ~ '^(mision|minijuego):[a-z0-9._-]{2,80}$'
           and (
             not (c ? 'parametros')
             or (
               jsonb_typeof(c -> 'parametros') = 'object'
               and (select count(*) from jsonb_object_keys(c -> 'parametros')) <= 10
               and not exists (
                 select 1
                   from jsonb_each(c -> 'parametros') p(clave, valor)
                  where char_length(p.clave) not between 1 and 40
                     or not (
                       jsonb_typeof(p.valor) in ('number', 'boolean')
                       or (
                         jsonb_typeof(p.valor) = 'string'
                         and char_length(p.valor #>> '{}') <= 40
                       )
                     )
               )
             )
           )
           and (
             not (c ? 'mensaje')
             or (
               jsonb_typeof(c -> 'mensaje') = 'string'
               and char_length(c ->> 'mensaje') <= 120
             )
           )
         else
           (c ->> 'motor') ~ '^[a-z0-9-]{2,30}$'
           and not exists (
             select 1
               from jsonb_object_keys(c) k
              where k not in ('motor', 'enunciado', 'items')
           )
           and jsonb_typeof(c -> 'items') = 'array'
           and jsonb_array_length(c -> 'items') between 1 and 30
           and (
             c -> 'enunciado' is null
             or (
               jsonb_typeof(c -> 'enunciado') = 'string'
               and char_length(c ->> 'enunciado') <= 200
             )
           )
       end
     )
$$;

-- Reafirma la restricción CHECK en tareas_grupo por si no existiera (idempotente).
alter table public.tareas_grupo drop constraint if exists tareas_grupo_contenido_valido;
alter table public.tareas_grupo add constraint tareas_grupo_contenido_valido
  check (contenido is null or public.contenido_tarea_valido(contenido));

-- Índice parcial para consultar con rapidez las tareas 3D vigentes de un grupo.
create index if not exists tareas_grupo_juego3d_grupo
  on public.tareas_grupo (grupo_id, hasta)
  where contenido is not null and (contenido ->> 'motor') = 'juego3d';

-- ---------------------------------------------------------------- 2. Función del docente

-- Deja una tarea de juego 3D para un grupo activo y devuelve su id.
-- Mismas comprobaciones de pertenencia y fecha que asignar_tarea_juego (024).
create or replace function public.asignar_tarea_juego3d(
  p_grupo uuid,
  p_titulo text,
  p_contenido jsonb,
  p_hasta date default null
)
returns uuid
language plpgsql security definer set search_path = public as
$$
declare
  nueva uuid;
begin
  if not mando_en_grupo(p_grupo) then
    raise exception 'Ese grupo no es suyo';
  end if;
  if p_titulo is null or char_length(trim(p_titulo)) not between 1 and 80 then
    raise exception 'El título debe tener entre 1 y 80 caracteres';
  end if;
  if p_contenido is null
     or (p_contenido ->> 'motor') is distinct from 'juego3d'
     or not contenido_tarea_valido(p_contenido) then
    raise exception 'El contenido no corresponde a una tarea 3D válida';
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

-- ---------------------------------------------------------------- 3. Funciones del niño

-- Devuelve solo las tareas 3D vigentes (no vencidas) y aún no hechas del estudiante autenticado
-- en este aparato. No expone datos de otros niños ni información personal.
create or replace function public.tareas_3d_pendientes(p_estudiante uuid)
returns table (
  id uuid,
  titulo text,
  juego_id text,
  parametros jsonb,
  mensaje text,
  hasta date
)
language plpgsql stable security definer set search_path = public as
$$
#variable_conflict use_column
begin
  if p_estudiante is null or not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;

  return query
    select t.id,
           t.titulo,
           t.contenido ->> 'juegoId',
           coalesce(t.contenido -> 'parametros', '{}'::jsonb),
           t.contenido ->> 'mensaje',
           t.hasta
      from tareas_grupo t
      join estudiantes e on e.grupo_id = t.grupo_id
     where e.id = p_estudiante
       and t.contenido is not null
       and (t.contenido ->> 'motor') = 'juego3d'
       and (t.hasta is null or t.hasta >= hoy_co())
       and not exists (
         select 1
           from tareas_resultados r
          where r.tarea_id = t.id
            and r.estudiante_id = p_estudiante
       )
     order by t.hasta asc nulls last, t.desde desc, t.creada desc
     limit 20;
end;
$$;

-- Registra o actualiza el resultado mínimo de un niño en una tarea 3D de su grupo.
-- Suma veces en cada intento y conserva el mejor resultado respetando aciertos <= total.
create or replace function public.registrar_resultado_tarea3d(
  p_tarea uuid,
  p_estudiante uuid,
  p_aciertos int,
  p_total int
)
returns void
language plpgsql security definer set search_path = public as
$$
begin
  if p_estudiante is null or not es_mio(p_estudiante) then
    raise exception 'Ese estudiante no entró en este aparato';
  end if;
  if p_total is null or p_total not between 1 and 30 then
    raise exception 'El total debe estar entre 1 y 30';
  end if;
  if p_aciertos is null or p_aciertos < 0 or p_aciertos > p_total then
    raise exception 'Los aciertos deben estar entre 0 y el total';
  end if;
  if p_tarea is null or not exists (
    select 1
      from tareas_grupo t
      join estudiantes e on e.grupo_id = t.grupo_id
     where t.id = p_tarea
       and e.id = p_estudiante
       and t.contenido is not null
       and (t.contenido ->> 'motor') = 'juego3d'
  ) then
    raise exception 'Esa tarea 3D no corresponde a su grupo';
  end if;

  insert into tareas_resultados (tarea_id, estudiante_id, aciertos, total)
  values (p_tarea, p_estudiante, p_aciertos::smallint, p_total::smallint)
  on conflict (tarea_id, estudiante_id) do update
    set aciertos = case
          when excluded.aciertos * tareas_resultados.total >= tareas_resultados.aciertos * excluded.total
            then excluded.aciertos
          else tareas_resultados.aciertos
        end,
        total = case
          when excluded.aciertos * tareas_resultados.total >= tareas_resultados.aciertos * excluded.total
            then excluded.total
          else tareas_resultados.total
        end,
        veces = least(tareas_resultados.veces + 1, 32767)::smallint,
        hecha_en = now();
end;
$$;

-- ---------------------------------------------------------------- 4. Seguridad por filas y permisos

-- Reafirma RLS y revocación a anon en las tablas implicadas (ya activadas en 016 y 024).
alter table public.tareas_grupo enable row level security;
alter table public.tareas_resultados enable row level security;

revoke all on public.tareas_grupo, public.tareas_resultados from anon;

-- Permisos de ejecución: nada para public ni anon; solo authenticated.
revoke execute on function
  public.contenido_tarea_valido(jsonb),
  public.asignar_tarea_juego3d(uuid, text, jsonb, date),
  public.tareas_3d_pendientes(uuid),
  public.registrar_resultado_tarea3d(uuid, uuid, int, int)
from public, anon;

grant execute on function
  public.contenido_tarea_valido(jsonb),
  public.asignar_tarea_juego3d(uuid, text, jsonb, date),
  public.tareas_3d_pendientes(uuid),
  public.registrar_resultado_tarea3d(uuid, uuid, int, int)
to authenticated;

commit;

-- Comprobación: debe dar 0 tareas 3D al aplicarla por primera vez y ningún error.
select count(*) as tareas_3d
  from public.tareas_grupo
 where contenido is not null
   and (contenido ->> 'motor') = 'juego3d';

-- ---------------------------------------------------------------- 5. Cómo deshacer esta migración
-- Ejecutar manualmente solo si se necesita revertir la 028.
-- Antes de restaurar contenido_tarea_valido, verificar si ya existen filas con motor = 'juego3d'
-- en tareas_grupo (si existen, deberán retirarse o migrarse primero para que la restricción CHECK
-- no falle en futuras escrituras).
--
-- begin;
--
-- drop function if exists public.registrar_resultado_tarea3d(uuid, uuid, int, int);
-- drop function if exists public.tareas_3d_pendientes(uuid);
-- drop function if exists public.asignar_tarea_juego3d(uuid, text, jsonb, date);
-- drop index if exists public.tareas_grupo_juego3d_grupo;
--
-- create or replace function public.contenido_tarea_valido(c jsonb) returns boolean
-- language sql immutable as
-- $$
--   select c is not null
--      and jsonb_typeof(c) = 'object'
--      and not exists (select 1 from jsonb_object_keys(c) k where k not in ('motor', 'enunciado', 'items'))
--      and jsonb_typeof(c -> 'motor') = 'string'
--      and (c ->> 'motor') ~ '^[a-z0-9-]{2,30}$'
--      and jsonb_typeof(c -> 'items') = 'array'
--      and jsonb_array_length(c -> 'items') between 1 and 30
--      and (c -> 'enunciado' is null or (jsonb_typeof(c -> 'enunciado') = 'string' and char_length(c ->> 'enunciado') <= 200))
--      and octet_length(c::text) <= 6000
-- $$;
--
-- alter table public.tareas_grupo drop constraint if exists tareas_grupo_contenido_valido;
-- alter table public.tareas_grupo add constraint tareas_grupo_contenido_valido
--   check (contenido is null or public.contenido_tarea_valido(contenido));
--
-- commit;
