-- 031: conteos de uso sin identificar a nadie (17 dic 2026).
-- Idempotente: se puede correr dos veces sin daño. Va después de la 019 (usa mi_rol y hoy_co).
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
-- Ficha: docs/fichas/indicadores-anonimos.md. Política: docs/legal/propuesta-politica-estadisticas.md.
--
-- Qué guarda: UNA fila por día, evento, cartilla, tema y opción, con un número que se incrementa.
-- No guarda usuario, colegio, grupo, estudiante, aparato, sesión, IP, hora, texto libre ni ningún
-- identificador aleatorio. El día lo pone el servidor (hoy_co), no el aparato.
--
-- Quién puede qué:
--   - Docente activo (authenticated, mi_rol() = 'docente'): suma un lote pequeño con registrar_uso.
--     La función comprueba quién llama pero NO guarda quién fue.
--   - Dueño: lee con uso_resumen, que oculta toda cifra menor de 5 («menos de 5»).
--   - Coordinador, niño y anon: nada (ni escribir ni leer). La tabla tiene RLS sin políticas.

begin;

-- ---------------------------------------------------------------- 1. Tabla agregada

create table if not exists public.uso_anonimo (
  dia      date   not null,
  evento   text   not null,
  cartilla text   not null default '',
  tema     text   not null default '',
  opcion   text   not null default '',
  total    bigint not null check (total >= 0),
  primary key (dia, evento, cartilla, tema, opcion)
);

alter table public.uso_anonimo enable row level security;
alter table public.uso_anonimo force row level security;
-- Sin políticas: nadie la toca directo, solo las funciones de abajo (security definer).
drop policy if exists uso_anonimo_nadie on public.uso_anonimo;
revoke all on public.uso_anonimo from public, anon, authenticated;

-- ---------------------------------------------------------------- 2. Lista cerrada de eventos y opciones

-- ¿Es válida esta combinación? Todo lo que no esté aquí se rechaza. «cartilla» debe existir en el
-- catálogo (o ir vacía donde es opcional); «tema» solo es libre (con forma fija) en
-- ficha_dibujos_faltantes, y en sugerencia_regla es una de cinco reglas.
create or replace function public.uso_evento_valido(p_evento text, p_cartilla text, p_tema text, p_opcion text) returns boolean
language sql stable security definer set search_path = public as
$$
  select case p_evento
    when 'ficha_dibujos_faltantes' then
      p_cartilla <> '' and exists (select 1 from cartillas where id = p_cartilla)
      and p_tema ~ '^[a-z0-9_-]{1,40}$' and p_opcion = ''
    when 'juego_abierto' then
      p_cartilla <> '' and exists (select 1 from cartillas where id = p_cartilla)
      and p_tema = '' and p_opcion in ('base', 'propio')
    when 'sugerencia_regla' then
      (p_cartilla = '' or exists (select 1 from cartillas where id = p_cartilla))
      and p_tema in ('faltan_dibujos', 'ahorrar_tinta', 'dos_por_hoja', 'numeros_nuevos', 'copia_apoyo')
      and p_opcion in ('aplicar', 'ignorar')
    when 'ficha_embudo' then
      (p_cartilla = '' or exists (select 1 from cartillas where id = p_cartilla))
      and p_tema = '' and p_opcion in ('abierta', 'descargada')
    when 'ficha_descarga' then
      p_cartilla = '' and p_tema = '' and p_opcion in ('ahorrar_tinta', 'dos_por_hoja', 'ambas', 'ninguna')
    when 'lamina_uso' then
      p_cartilla = '' and p_tema = '' and p_opcion in ('con_internet', 'sin_internet')
    else false
  end
$$;

-- ---------------------------------------------------------------- 3. Sumar un lote (solo docentes)

-- p_lote: arreglo de objetos {evento, cartilla?, tema?, opcion?, n?}, máximo 20 por llamada, n entre 1 y 50.
-- Cualquier otra llave, un tipo raro o una combinación fuera de la lista rechaza TODO el lote.
-- Tope de filas distintas por día (flujo anómalo): 3000.
create or replace function public.registrar_uso(p_lote jsonb) returns integer
language plpgsql security definer set search_path = public as
$$
declare
  v_item jsonb;
  v_n integer := 0;
  v_filas integer;
begin
  -- Solo un docente activo de un colegio activo; no se guarda quién fue.
  if mi_rol() is distinct from 'docente' then
    raise exception 'Solo los docentes suman estadísticas de uso' using errcode = '42501';
  end if;
  if p_lote is null or jsonb_typeof(p_lote) <> 'array' or jsonb_array_length(p_lote) not between 1 and 20 then
    raise exception 'El lote debe tener de 1 a 20 conteos';
  end if;
  for v_item in select * from jsonb_array_elements(p_lote) loop
    if jsonb_typeof(v_item) <> 'object'
       or exists (select 1 from jsonb_object_keys(v_item) k where k not in ('evento', 'cartilla', 'tema', 'opcion', 'n'))
       or jsonb_typeof(v_item -> 'evento') is distinct from 'string'
       or coalesce(jsonb_typeof(v_item -> 'cartilla'), 'string') <> 'string'
       or coalesce(jsonb_typeof(v_item -> 'tema'), 'string') <> 'string'
       or coalesce(jsonb_typeof(v_item -> 'opcion'), 'string') <> 'string'
       or coalesce(jsonb_typeof(v_item -> 'n'), 'number') <> 'number'
       or coalesce((v_item ->> 'n') !~ '^[0-9]{1,2}$', false)
       or coalesce((v_item ->> 'n')::int, 1) not between 1 and 50
       or not uso_evento_valido(v_item ->> 'evento', coalesce(v_item ->> 'cartilla', ''), coalesce(v_item ->> 'tema', ''), coalesce(v_item ->> 'opcion', ''))
    then
      raise exception 'Conteo no permitido';
    end if;
    v_n := v_n + 1;
  end loop;

  select count(*) into v_filas from uso_anonimo where dia = hoy_co();
  if v_filas > 3000 then
    raise exception 'Demasiadas filas distintas hoy';
  end if;

  insert into uso_anonimo (dia, evento, cartilla, tema, opcion, total)
  select hoy_co(), e.evento, e.cartilla, e.tema, e.opcion, sum(e.n)
    from (
      select x ->> 'evento' as evento,
             coalesce(x ->> 'cartilla', '') as cartilla,
             coalesce(x ->> 'tema', '') as tema,
             coalesce(x ->> 'opcion', '') as opcion,
             coalesce((x ->> 'n')::int, 1) as n
        from jsonb_array_elements(p_lote) x
    ) e
   group by e.evento, e.cartilla, e.tema, e.opcion
  on conflict (dia, evento, cartilla, tema, opcion) do update set total = uso_anonimo.total + excluded.total;
  return v_n;
end
$$;

-- ---------------------------------------------------------------- 4. Leer (solo el dueño, sin cifras menores de 5)

-- Suma los días del rango (por defecto, los últimos 30). Devuelve «total» nulo con «oculto» verdadero
-- cuando la suma es menor de 5: con pocos docentes un conteo pequeño podría señalar a alguien.
create or replace function public.uso_resumen(p_desde date default null, p_hasta date default null)
returns table (evento text, cartilla text, tema text, opcion text, total bigint, oculto boolean)
language plpgsql stable security definer set search_path = public as
$$
begin
  if mi_rol() is distinct from 'dueno' then
    raise exception 'Solo el dueño ve las estadísticas de uso' using errcode = '42501';
  end if;
  return query
    select u.evento, u.cartilla, u.tema, u.opcion,
           case when sum(u.total) < 5 then null else sum(u.total)::bigint end,
           sum(u.total) < 5
      from uso_anonimo u
     where u.dia between coalesce(p_desde, hoy_co() - 29) and coalesce(p_hasta, hoy_co())
     group by u.evento, u.cartilla, u.tema, u.opcion
     order by 1, 5 desc nulls last, 2, 3, 4;
end
$$;

-- ---------------------------------------------------------------- 5. Permisos

revoke execute on function
  public.uso_evento_valido(text, text, text, text),
  public.registrar_uso(jsonb),
  public.uso_resumen(date, date)
from public, anon;

-- uso_evento_valido es interna: no se expone a nadie.
revoke execute on function public.uso_evento_valido(text, text, text, text) from authenticated;
grant execute on function public.registrar_uso(jsonb), public.uso_resumen(date, date) to authenticated;

select 'uso_anonimo' as tabla, count(*) as filas from public.uso_anonimo;

commit;
