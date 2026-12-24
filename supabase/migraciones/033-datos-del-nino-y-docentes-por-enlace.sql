-- Migración 033 (REDACTADA, SIN APLICAR: la aplica Manuel cuando la apruebe). Va después de la 032.
-- Sale de la auditoría del 24 de diciembre de 2026 y corrige cuatro puntos, sin tocar datos:
--
-- 1. El dueño de la plataforma dejaba de ver solo cifras sumadas: desde la 024 podía leer fila por fila la
--    asistencia, las notas con su observación, las excusas (que a veces cuentan algo de salud), los resultados
--    de tareas y el chat de todos los grupos, porque esas políticas usan puedo_ver_grupo(), que lo incluye.
--    La 002 y la política de privacidad dicen lo contrario. Siguen leyendo el docente del grupo y su coordinador.
-- 2. El coordinador no podía darle un grupo a un docente registrado por enlace (029): docente_asignable()
--    exigía una invitación por correo. El perfil solo lo crean aceptar_invitacion() y el dueño, así que basta con
--    que sea un docente activo del colegio.
-- 3. registrar_animo() aceptaba cualquier fecha (por ejemplo 2099): ahora, hoy o los 31 días anteriores.
-- 4. TRUNCATE no respeta las políticas por fila. La API no lo ofrece, pero nadie lo necesita: se quita.
--
-- Es idempotente. Prueba: supabase/prueba_033.sql.

begin;

-- 1. Adultos que trabajan con el grupo: su docente y el coordinador de su colegio. Nunca el dueño.
create or replace function public.trabajo_con_grupo(g uuid) returns boolean
language sql stable security definer set search_path = public as
$$
  select exists (
    select 1 from grupos
     where id = g
       and ((docente_id = auth.uid() and mi_rol() = 'docente')
            or (mi_rol() = 'coordinador' and colegio_id = mi_colegio()))
  )
$$;
revoke execute on function public.trabajo_con_grupo(uuid) from public, anon;
grant execute on function public.trabajo_con_grupo(uuid) to authenticated;

drop policy if exists asistencia_ver on public.asistencia;
create policy asistencia_ver on public.asistencia for select to authenticated using (trabajo_con_grupo(grupo_id));
drop policy if exists avisos_ausencia_ver on public.avisos_ausencia;
create policy avisos_ausencia_ver on public.avisos_ausencia for select to authenticated using (trabajo_con_grupo(grupo_id));
drop policy if exists notas_ver on public.notas_periodo;
create policy notas_ver on public.notas_periodo for select to authenticated using (trabajo_con_grupo(grupo_id));
drop policy if exists resultados_ver on public.tareas_resultados;
create policy resultados_ver on public.tareas_resultados for select to authenticated
  using (exists (select 1 from tareas_grupo t where t.id = tarea_id and trabajo_con_grupo(t.grupo_id)));
drop policy if exists chat_ver on public.chat_grupo;
create policy chat_ver on public.chat_grupo for select to authenticated using (trabajo_con_grupo(grupo_id));

-- 2. Docente asignable: activo y del colegio, haya llegado por invitación o por enlace.
create or replace function public.docente_asignable(d uuid, c uuid) returns boolean
language sql stable security definer set search_path = public as
$$
  select exists (
    select 1 from perfiles p
     where p.id = d and p.colegio_id = c and p.rol = 'docente' and p.activo
  )
$$;

-- 3. La fecha del estado de ánimo, cercana. Un disparador evita repetir aquí toda la función de la 022.
create or replace function public.validar_fecha_animo() returns trigger
language plpgsql set search_path = public as
$$
begin
  if new.fecha > hoy_co() or new.fecha < hoy_co() - 31 then
    raise exception 'El ánimo se registra para hoy o para los 31 días anteriores';
  end if;
  return new;
end;
$$;
revoke execute on function public.validar_fecha_animo() from public, anon, authenticated;
drop trigger if exists animo_fecha_cercana on public.animo_diario;
create trigger animo_fecha_cercana before insert or update on public.animo_diario
  for each row execute function public.validar_fecha_animo();

-- 4. Sin TRUNCATE para nadie que entre por la API.
revoke truncate on all tables in schema public from anon, authenticated;
alter default privileges in schema public revoke truncate on tables from anon, authenticated;

commit;

-- Comprobación: debe dar 0.
select count(*) as politicas_con_dueno
  from pg_policies
 where schemaname = 'public' and qual like '%puedo_ver_grupo%'
   and tablename in ('asistencia', 'avisos_ausencia', 'notas_periodo', 'tareas_resultados', 'chat_grupo');
