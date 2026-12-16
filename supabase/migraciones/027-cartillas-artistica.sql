-- 027: cartillas de Artística (16 dic 2026). Da de alta las 6 cartillas de Educación Artística
-- (Goma), de transición (grado '0') a 5.°. Entran sin publicar: el dueño las publica cuando su
-- territorio 1 sea jugable. Hasta entonces el docente ya consulta su pensum y arma planeaciones
-- con él (eso no pasa por la base).
-- Se puede volver a correr sin daño: no cambia el estado de publicación de una cartilla existente.
insert into public.cartillas (id, titulo, materia, grado, publicada) values
  ('artistica-0', 'El cuaderno de Goma · Transición', 'Artística', '0', false),
  ('artistica-1', 'El cuaderno de Goma · 1.°', 'Artística', '1', false),
  ('artistica-2', 'El cuaderno de Goma · 2.°', 'Artística', '2', false),
  ('artistica-3', 'El cuaderno de Goma · 3.°', 'Artística', '3', false),
  ('artistica-4', 'El cuaderno de Goma · 4.°', 'Artística', '4', false),
  ('artistica-5', 'El cuaderno de Goma · 5.°', 'Artística', '5', false)
on conflict (id) do update set titulo = excluded.titulo, materia = excluded.materia, grado = excluded.grado;
