-- 019: nada se borra (30 nov 2026). Idempotente: se puede correr dos veces.
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
-- Va después de la 018. Ficha: docs/fichas/archivar-y-exportar.md.
--
-- Qué hace:
--   1. Colegios: se desactivan y se reactivan (solo el dueño). Con el colegio inactivo, sus
--      adultos no entran (mi_rol y mi_colegio quedan vacíos, así que la seguridad por filas no
--      les muestra nada) y sus niños no entran con tarjeta. Los datos quedan.
--   2. Grupos y niños: se archivan en vez de borrarse. Un grupo archivado no deja entrar con su
--      código; un niño archivado no aparece en las caras del grupo. Su avance queda para los
--      tableros e informes, y se pueden sacar del archivo.
--   3. Ya no se borran desde la plataforma colegios, grupos ni niños (se quitan esas reglas).
--      Borrar de verdad (p. ej. por la Ley 1581) se hace a mano aquí, en el editor SQL.

-- ---------------------------------------------------------------- Columnas

alter table public.colegios add column if not exists activo boolean not null default true;
alter table public.grupos add column if not exists archivado_en timestamptz;
alter table public.estudiantes add column if not exists archivado_en timestamptz;
-- grupos se lee por columnas con nombre (002): la nueva también se puede leer.
grant select (archivado_en) on public.grupos to authenticated;

-- ---------------------------------------------------------------- 1. Colegio activo

-- ¿El colegio de este perfil está activo? El dueño no tiene colegio: siempre sí.
create or replace function public.colegio_activo(c uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select c is null or exists (select 1 from colegios where id = c and activo) $$;

create or replace function public.mi_rol() returns text
language sql stable security definer set search_path = public as
$$ select rol from perfiles where id = auth.uid() and activo and colegio_activo(colegio_id) $$;

create or replace function public.mi_colegio() returns uuid
language sql stable security definer set search_path = public as
$$ select colegio_id from perfiles where id = auth.uid() and activo and colegio_activo(colegio_id) $$;

-- La app lee 'activo' para dejar entrar; 'colegio_activo' le dice por qué no.
create or replace function public.mi_perfil() returns jsonb
language sql stable security definer set search_path = public as
$$
  select jsonb_build_object('rol', rol, 'nombre', nombre, 'colegio_id', colegio_id,
                            'activo', activo and colegio_activo(colegio_id),
                            'colegio_activo', colegio_activo(colegio_id))
  from perfiles where id = auth.uid()
$$;

create or replace function public.cambiar_colegio_activo(p_colegio uuid, p_activo boolean) returns void
language plpgsql security definer set search_path = public as
$$
begin
  if mi_rol() is distinct from 'dueno' then
    raise exception 'Solo la administración de la plataforma activa o desactiva colegios';
  end if;
  update colegios set activo = p_activo where id = p_colegio;
  if not found then
    raise exception 'Ese colegio no existe';
  end if;
end
$$;
revoke execute on function public.cambiar_colegio_activo(uuid, boolean) from public, anon;
grant execute on function public.cambiar_colegio_activo(uuid, boolean) to authenticated;

-- El dueño crea y edita colegios, pero ya no los borra.
drop policy if exists colegios_dueno on public.colegios;
drop policy if exists colegios_crear on public.colegios;
drop policy if exists colegios_editar on public.colegios;
create policy colegios_crear on public.colegios for insert to authenticated
  with check (mi_rol() = 'dueno');
create policy colegios_editar on public.colegios for update to authenticated
  using (mi_rol() = 'dueno') with check (mi_rol() = 'dueno');

-- ---------------------------------------------------------------- 2. Archivar grupos y niños

-- Su docente o el coordinador del colegio. p_archivar = false lo saca del archivo.
create or replace function public.archivar_grupo(p_grupo uuid, p_archivar boolean default true) returns void
language plpgsql security definer set search_path = public as
$$
begin
  if not (soy_docente_de(p_grupo)
          or exists (select 1 from grupos where id = p_grupo and mi_rol() = 'coordinador' and colegio_id = mi_colegio())) then
    raise exception 'Solo su docente o el coordinador archivan este grupo';
  end if;
  update grupos set archivado_en = case when p_archivar then coalesce(archivado_en, now()) end where id = p_grupo;
end
$$;

-- Solo su docente (es quien ve las filas del niño).
create or replace function public.archivar_estudiante(p_estudiante uuid, p_archivar boolean default true) returns void
language plpgsql security definer set search_path = public as
$$
begin
  if not soy_docente_del_estudiante(p_estudiante) then
    raise exception 'Solo su docente archiva a este niño';
  end if;
  update estudiantes set archivado_en = case when p_archivar then coalesce(archivado_en, now()) end where id = p_estudiante;
  -- Los aparatos donde había entrado lo sueltan: ya no sube nada nuevo.
  if p_archivar then
    delete from sesiones_estudiante where estudiante_id = p_estudiante;
  end if;
end
$$;
revoke execute on function public.archivar_grupo(uuid, boolean), public.archivar_estudiante(uuid, boolean) from public, anon;
grant execute on function public.archivar_grupo(uuid, boolean), public.archivar_estudiante(uuid, boolean) to authenticated;

-- Ya no se borran colegios, grupos ni niños desde la plataforma.
drop policy if exists grupos_borrar on public.grupos;
drop policy if exists estudiantes_borrar on public.estudiantes;
revoke delete on public.colegios, public.grupos, public.estudiantes from authenticated;

-- Los códigos de los grupos del docente: solo los activos (los archivados no se imprimen).
create or replace function public.mis_codigos() returns table (grupo_id uuid, codigo text)
language sql stable security definer set search_path = public as
$$ select g.id, g.codigo from grupos g where g.docente_id = auth.uid() and mi_rol() = 'docente' and g.archivado_en is null $$;

-- ---------------------------------------------------------------- 3. Entrada del niño

-- Igual que en la 016, sin grupos archivados, sin colegios inactivos y sin niños archivados.
create or replace function public.lista_grupo(p_codigo text)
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
  select * into g from grupos where codigo = cod and archivado_en is null and colegio_activo(colegio_id);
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
    where e.grupo_id = g.id and e.autorizacion is not null and e.archivado_en is null
    order by e.apodo;
end
$$;
revoke execute on function public.lista_grupo(text) from public, anon;
grant execute on function public.lista_grupo(text) to authenticated;

-- Igual que en la 002, con las mismas tres condiciones.
create or replace function public.entrar_estudiante(p_codigo text, p_estudiante uuid, p_pin text) returns text
language plpgsql security definer set search_path = public, extensions as
$$
declare
  reg estudiantes_pin;
  esperas_nuevas int;
begin
  if auth.uid() is null then
    raise exception 'Falta iniciar la sesión del dispositivo';
  end if;
  if es_adulto() then
    raise exception 'Esta entrada es para los niños';
  end if;
  -- 15 PIN errados por hora en un aparato, sumando todos los niños: descanso para el aparato.
  if aparato_en_espera('pin', 15) then
    return 'descanso';
  end if;
  select p.* into reg
    from estudiantes_pin p
    join estudiantes e on e.id = p.estudiante_id
    join grupos g on g.id = e.grupo_id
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
      update estudiantes_pin set intentos_fallidos = intentos_fallidos + 1 where estudiante_id = p_estudiante;
      return 'errado';
    end if;
    esperas_nuevas := reg.esperas + 1;
    update estudiantes_pin
      set intentos_fallidos = 0,
          esperas = esperas_nuevas,
          bloqueado_hasta = now() + case esperas_nuevas
            when 1 then interval '5 minutes' when 2 then interval '15 minutes' when 3 then interval '1 hour'
            else interval '100 years' end
      where estudiante_id = p_estudiante;
    return case when esperas_nuevas >= 4 then 'ayuda' else 'descanso' end;
  end if;
  update estudiantes_pin set intentos_fallidos = 0, esperas = 0, bloqueado_hasta = null
    where estudiante_id = p_estudiante;
  insert into sesiones_estudiante (usuario_id, estudiante_id)
    values (auth.uid(), p_estudiante)
    on conflict (usuario_id, estudiante_id) do update set creado = hoy_co();
  return 'ok';
end
$$;

-- Comprobación: debe dar los colegios activos y ningún error.
select count(*) filter (where activo) as colegios_activos, count(*) as colegios from public.colegios;
