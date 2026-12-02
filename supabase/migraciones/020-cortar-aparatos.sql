-- 020: un colegio desactivado o un grupo archivado también cortan a los celulares de niños que
-- ya habían entrado (revisión del 3 dic 2026, hallazgo 2). Idempotente: se puede correr dos veces.
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run. Va después de la 019.
--
-- Qué hace:
--   1. es_mio (la llave del aparato del niño) exige además que el niño y su grupo no estén
--      archivados y que su colegio esté activo. Así registrar_mision, mis_tareas y la lectura de
--      su avance se cierran para esos celulares. Nada se borra: el avance queda para los tableros.
--   2. Archivar un grupo suelta los aparatos de sus niños (como ya pasaba al archivar un niño).
--      Si el grupo sale del archivo, cada niño vuelve a entrar con su código y su PIN.
--   3. Un adulto desactivado, o de un colegio desactivado, ya no usa sus creaciones (014) ni
--      entrega planeaciones (015).

create or replace function public.es_mio(e uuid) returns boolean
language sql stable security definer set search_path = public as
$$
  select exists (
    select 1
    from sesiones_estudiante s
    join estudiantes n on n.id = s.estudiante_id
    join grupos g on g.id = n.grupo_id
    where s.usuario_id = auth.uid() and s.estudiante_id = e
      and n.archivado_en is null and g.archivado_en is null and colegio_activo(g.colegio_id)
  )
$$;

create or replace function public.archivar_grupo(p_grupo uuid, p_archivar boolean default true) returns void
language plpgsql security definer set search_path = public as
$$
begin
  if not (soy_docente_de(p_grupo)
          or exists (select 1 from grupos where id = p_grupo and mi_rol() = 'coordinador' and colegio_id = mi_colegio())) then
    raise exception 'Solo su docente o el coordinador archivan este grupo';
  end if;
  update grupos set archivado_en = case when p_archivar then coalesce(archivado_en, now()) end where id = p_grupo;
  -- Los aparatos de sus niños los sueltan: ya no sube nada nuevo.
  if p_archivar then
    delete from sesiones_estudiante where estudiante_id in (select id from estudiantes where grupo_id = p_grupo);
  end if;
end
$$;
revoke execute on function public.archivar_grupo(uuid, boolean) from public, anon;
grant execute on function public.archivar_grupo(uuid, boolean) to authenticated;

-- 3. Un adulto desactivado, o de un colegio desactivado, tampoco usa sus creaciones ni entrega
--    planeaciones (hallazgo 9). mi_rol() ya mira las dos cosas.
drop policy if exists creaciones_propias on public.creaciones_docente;
create policy creaciones_propias on public.creaciones_docente for all to authenticated
  using (docente_id = auth.uid() and mi_rol() is not null)
  with check (docente_id = auth.uid() and mi_rol() is not null);

drop policy if exists entregas_ver on public.entregas_planeacion;
create policy entregas_ver on public.entregas_planeacion for select to authenticated
  using ((docente_id = auth.uid() and mi_rol() is not null) or (mi_rol() = 'coordinador' and colegio_id = mi_colegio()));

create or replace function public.entregar_planeacion(p_id text, p_titulo text, p_datos jsonb)
returns void
language plpgsql security definer set search_path = public as
$$
declare
  yo perfiles%rowtype;
begin
  select * into yo from perfiles where id = auth.uid() and activo and colegio_activo(colegio_id);
  if yo.id is null or yo.rol <> 'docente' or yo.colegio_id is null then
    raise exception 'Solo un docente con colegio entrega planeaciones';
  end if;
  insert into entregas_planeacion (docente_id, planeacion_id, colegio_id, docente_nombre, titulo, datos)
  values (yo.id, p_id, yo.colegio_id, yo.nombre, p_titulo, p_datos)
  on conflict (docente_id, planeacion_id) do update
    set titulo = excluded.titulo, datos = excluded.datos, docente_nombre = excluded.docente_nombre,
        colegio_id = excluded.colegio_id, entregada = now(), estado = 'por-revisar',
        comentario = null, revisada = null, revisada_por = null;
end;
$$;
