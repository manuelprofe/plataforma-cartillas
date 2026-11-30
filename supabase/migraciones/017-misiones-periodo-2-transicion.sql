-- 017: misiones del periodo 2 de matemáticas y español de transición (30 nov 2026).
-- Suma los juegos del valle del río (periodo 2); las del periodo 1 ya estaban. No publica las cartillas.
-- Se puede volver a correr sin daño.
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
-- 17 misiones de matematicas-0
-- misiones:fin

-- misiones:inicio (generado por herramientas/misiones_sql.py desde el paquete; no editar a mano)
insert into public.cartillas (id, titulo, materia, grado) values ('espanol-0', 'El cuaderno de Renglón · Transición', 'Español', '0')
  on conflict (id) do update set titulo = excluded.titulo, materia = excluded.materia, grado = excluded.grado;
insert into public.misiones (cartilla_id, mision_id) values
  ('espanol-0', 'renglon-saludos'),
  ('espanol-0', 'renglon-saludos-2'),
  ('espanol-0', 'renglon-saludos-3'),
  ('espanol-0', 'renglon-animales'),
  ('espanol-0', 'renglon-animales-2'),
  ('espanol-0', 'renglon-animales-3'),
  ('espanol-0', 'renglon-cosas'),
  ('espanol-0', 'renglon-cosas-2'),
  ('espanol-0', 'renglon-cosas-3'),
  ('espanol-0', 'renglon-rondas'),
  ('espanol-0', 'renglon-rondas-2'),
  ('espanol-0', 'renglon-rondas-3'),
  ('espanol-0', 'renglon-nombres'),
  ('espanol-0', 'renglon-nombres-2'),
  ('espanol-0', 'renglon-nombres-3'),
  ('espanol-0', 'renglon-naturaleza'),
  ('espanol-0', 'renglon-naturaleza-2'),
  ('espanol-0', 'renglon-naturaleza-3'),
  ('espanol-0', 'renglon-pozo'),
  ('espanol-0', 'renglon-p2-rimas'),
  ('espanol-0', 'renglon-p2-rimas-2'),
  ('espanol-0', 'renglon-p2-rimas-3'),
  ('espanol-0', 'renglon-p2-adivinanzas'),
  ('espanol-0', 'renglon-p2-adivinanzas-2'),
  ('espanol-0', 'renglon-p2-palmas'),
  ('espanol-0', 'renglon-p2-palmas-2'),
  ('espanol-0', 'renglon-p2-largas'),
  ('espanol-0', 'renglon-p2-largas-2'),
  ('espanol-0', 'renglon-p2-inicial'),
  ('espanol-0', 'renglon-p2-inicial-2'),
  ('espanol-0', 'renglon-p2-inicial-3'),
  ('espanol-0', 'renglon-p2-vocales'),
  ('espanol-0', 'renglon-p2-vocales-2'),
  ('espanol-0', 'renglon-p2-vocales-3')
  on conflict do nothing;
-- 34 misiones de espanol-0
-- misiones:fin

select count(*) as misiones_periodo_2 from public.misiones where mision_id like '%-p2-%';
