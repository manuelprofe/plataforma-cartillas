-- 018: misiones del periodo 2 (página 2, el valle) de inglés de transición (30 nov 2026).
-- Suma los juegos de la página 2; las de la página 1 ya estaban. No publica la cartilla.
-- Se puede volver a correr sin daño.
-- misiones:inicio (generado por herramientas/misiones_sql.py desde el paquete; no editar a mano)
insert into public.cartillas (id, titulo, materia, grado) values ('ingles-0', 'El cuaderno de Postal · Transición', 'Inglés', '0')
  on conflict (id) do update set titulo = excluded.titulo, materia = excluded.materia, grado = excluded.grado;
insert into public.misiones (cartilla_id, mision_id) values
  ('ingles-0', 'postal-hello'),
  ('ingles-0', 'postal-hello-2'),
  ('ingles-0', 'postal-hello-3'),
  ('ingles-0', 'postal-colors'),
  ('ingles-0', 'postal-colors-2'),
  ('ingles-0', 'postal-colors-3'),
  ('ingles-0', 'postal-numbers'),
  ('ingles-0', 'postal-numbers-2'),
  ('ingles-0', 'postal-numbers-3'),
  ('ingles-0', 'postal-face'),
  ('ingles-0', 'postal-face-2'),
  ('ingles-0', 'postal-face-3'),
  ('ingles-0', 'postal-toys'),
  ('ingles-0', 'postal-toys-2'),
  ('ingles-0', 'postal-toys-3'),
  ('ingles-0', 'postal-shapes'),
  ('ingles-0', 'postal-shapes-2'),
  ('ingles-0', 'postal-pozo'),
  ('ingles-0', 'postal-p2-emociones'),
  ('ingles-0', 'postal-p2-emociones-2'),
  ('ingles-0', 'postal-p2-emociones-3'),
  ('ingles-0', 'postal-p2-colores'),
  ('ingles-0', 'postal-p2-colores-2'),
  ('ingles-0', 'postal-p2-colores-3'),
  ('ingles-0', 'postal-p2-numeros'),
  ('ingles-0', 'postal-p2-numeros-2'),
  ('ingles-0', 'postal-p2-numeros-3'),
  ('ingles-0', 'postal-p2-ordenes'),
  ('ingles-0', 'postal-p2-ordenes-2'),
  ('ingles-0', 'postal-p2-ordenes-3'),
  ('ingles-0', 'postal-p2-materiales'),
  ('ingles-0', 'postal-p2-materiales-2'),
  ('ingles-0', 'postal-p2-materiales-3'),
  ('ingles-0', 'postal-p2-rio'),
  ('ingles-0', 'postal-p2-rio-2'),
  ('ingles-0', 'postal-p2-rio-3'),
  ('ingles-0', 'postal-p2-pozo')
  on conflict do nothing;
-- 37 misiones de ingles-0
-- misiones:fin

select count(*) as misiones_ingles_p2 from public.misiones where mision_id like 'postal-p2-%';
