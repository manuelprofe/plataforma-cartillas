-- 023: misión "Saltar a la respuesta" en matemáticas de transición (8 dic 2026). Idempotente: se puede correr dos veces.
-- Cómo aplicarla: panel de Supabase → SQL Editor → pegar este archivo completo → Run.
-- Va después de la 022.
--
-- Qué hace:
--   Agrega la misión opcional `cuadrito-saltar` (plantilla `saltar`, periodo 1 de `matematicas-0`)
--   en `public.misiones` para que el progreso de los niños con tarjeta suba a la nube.
--   Mientras no esté aplicada, el juego guarda el avance en el aparato sin errores en consola.

-- misiones:inicio (generado por herramientas/misiones_sql.py desde el paquete; no editar a mano)
insert into public.cartillas (id, titulo, materia, grado) values ('matematicas-0', 'El cuaderno de Cuadrito · Transición', 'Matemáticas', '0')
  on conflict (id) do update set titulo = excluded.titulo, materia = excluded.materia, grado = excluded.grado;
insert into public.misiones (cartilla_id, mision_id) values
  ('matematicas-0', 'cuadrito-arriba'),
  ('matematicas-0', 'cuadrito-dentro'),
  ('matematicas-0', 'cuadrito-colores'),
  ('matematicas-0', 'cuadrito-tamano'),
  ('matematicas-0', 'cuadrito-cuantos'),
  ('matematicas-0', 'cuadrito-cuantos-2'),
  ('matematicas-0', 'cuadrito-formas'),
  ('matematicas-0', 'cuadrito-pozo'),
  ('matematicas-0', 'cuadrito-saltar'),
  ('matematicas-0', 'cuadrito-p2-valle'),
  ('matematicas-0', 'cuadrito-p2-valle-2'),
  ('matematicas-0', 'cuadrito-p2-numeros'),
  ('matematicas-0', 'cuadrito-p2-numeros-2'),
  ('matematicas-0', 'cuadrito-p2-numeros-3'),
  ('matematicas-0', 'cuadrito-p2-formas'),
  ('matematicas-0', 'cuadrito-p2-formas-2'),
  ('matematicas-0', 'cuadrito-p2-cuidado'),
  ('matematicas-0', 'cuadrito-p2-cuidado-2')
  on conflict do nothing;
-- 18 misiones de matematicas-0
-- misiones:fin

-- Comprobación: debe devolver 1 fila con cuadrito-saltar.
select cartilla_id, mision_id
  from public.misiones
 where cartilla_id = 'matematicas-0'
   and mision_id = 'cuadrito-saltar';
