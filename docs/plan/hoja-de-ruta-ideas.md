# Hoja de ruta: ideas del 5 y 6 dic (orden aprobado por Manuel el 6 dic: una fase a la vez)

**Regla de diseño (Manuel, 6 dic): la experiencia principal es el celular del profe, que conecta al
proyector para dar la clase.** Todo se diseña primero para celular y para proyectar (modo `proyectar`);
el PC es secundario (ahí la Brújula ocupa el espacio de la derecha).

Origen: conversación con Manuel e IAs del PC (`fabrica-videos/ideas-profe/`: resumen, referencias,
propuesta de valor). Inspiración principal: ClassDojo (y Seesaw, Khanmigo), adaptado a Los Patios.

## Fase 0 · Seguridad (6 dic, hecho)
- Encabezados de seguridad en `public/_headers` (nosniff, marco solo propio, HSTS, permisos de micrófono y
  cámara solo para el sitio). La auditoría del 3 dic ya cubre: sin rastreadores, sin claves privadas, seguridad
  por filas (193 comprobaciones), datos mínimos del niño.

## Fase 1 · Datos y confianza (lun 7)
- Página `/privacidad`: política de tratamiento de datos (Ley 1581 de 2012, Decreto 1377 de 2013), qué se
  guarda del niño y para qué, cómo pedir que se borre. Aviso corto en la entrada del profe y de familias.
- Autorización del acudiente (la firma el colegio al matricular; la plataforma guarda solo que existe).
- Cookies: la plataforma no usa cookies de publicidad ni de seguimiento; solo guarda la sesión y el avance en
  el aparato (necesario para funcionar). Por eso no lleva banner de cookies; se explica en `/privacidad`.
- Que la revise un abogado o la oficina jurídica de la secretaría antes de abrir a más colegios.
- Manuel: aplicar la migración 020 y probar en Android real (pendientes de la auditoría).

## Fase 2 · La pelota del niño (lun 7 y mar 8)
- Sprites WebP de los 6 diseños con cara (`fabrica-videos/visuales-ia/pelota/`), sombra, "bum", estelas que se
  desbloquean, elección guardada en el perfil, voz Blackie para frases fijas.

## Fase 3 · Familias sin colapsar el WhatsApp (mié 9 y jue 10)
- "Mi día": fecha, uniforme con dibujo, horario de entrada y salida, cambios en rojo, clases con su tema si hay
  planeación, muro de novedades, Goma lo lee en voz alta. El profe configura horario y uniforme una vez.
- Buzón de familias: Goma responde lo de siempre; lo demás llega a una bandeja del profe; respuesta automática
  fuera de horario; el profe ve quién leyó cada novedad. Cada familia ve solo lo de su hijo.
- Necesita migración nueva (Manuel la aplica).

## Fase 4 · Panel del profe "Hoy" (vie 11 y lun 14)
- Pantalla "Hoy": clase del día, cuadrícula del grupo con sus pelotas (lista con carita de ánimo y estelas
  "Buen compañero"/"Superación" en un toque), alertas, Brújula a la derecha en PC, Goma con un aviso por día.
- Herramientas de aula: temporizador con Goma, armar equipos, medidor de ruido (sin internet).
- Estilo: color por zona, letra redonda y grande, tarjetas con dibujo + palabra + número, 4 botones fijos.
- Menos clics: recordar correo, sesión larga en su aparato, buscador único.

## Fase 5 · Juegos (15 al 30 dic)
- Mapa con el look nuevo y la pelota; plataformas de transición a 2.° con la pelota; juegos de pensar 3.° a 5.°
  (complementan las plataformas); juegos del periodo 1 por grado.

## Enero
- Portafolio con foto del cuaderno y voz (en clase con el aparato del profe; en casa con el de la familia).
- Apoyo al PIAR en la Brújula, pausas activas con Goma, cápsulas de emociones (inspiradas en Amigo Mumú y las
  series de ClassDojo, sin copiar), puente entre grados con diagnóstico, horas de descanso del profe.

Nota: esto mueve el calendario de diciembre (`calendario-diciembre.md`), que ponía los juegos de 1.° a 5.° del
7 al 30. Con este orden, los juegos por grado se comprimen al 15-30 o pasan en parte a enero.
