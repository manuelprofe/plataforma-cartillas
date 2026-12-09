# Hoja de ruta (plan vivo; orden aprobado por Manuel el 6 dic, al día el 9 dic: una fase a la vez)

**Regla de diseño (Manuel, 6 dic): la experiencia principal es el celular del profe, que conecta al
proyector para dar la clase.** Todo se diseña primero para celular y para proyectar (modo `proyectar`);
el PC es secundario (ahí la Brújula ocupa el espacio de la derecha).

Origen: conversación con Manuel e IAs del PC (`fabrica-videos/ideas-profe/`: resumen, referencias,
propuesta de valor). Inspiración principal: ClassDojo (y Seesaw, Khanmigo), adaptado a Los Patios.

## Fase 0 · Seguridad (6 dic, hecho)
- Encabezados de seguridad en `public/_headers` (nosniff, marco solo propio, HSTS, permisos de micrófono y
  cámara solo para el sitio). La auditoría del 3 dic ya cubre: sin rastreadores, sin claves privadas, seguridad
  por filas (193 comprobaciones), datos mínimos del niño.

## Fase 1 · Datos y confianza (hecho, falta revisión jurídica y Android real)
- Página `/privacidad`: política de tratamiento de datos (Ley 1581 de 2012, Decreto 1377 de 2013), qué se
  guarda del niño y para qué, cómo pedir que se borre. Aviso corto en la entrada del profe y de familias.
- Autorización del acudiente (la firma el colegio al matricular; la plataforma guarda solo que existe).
- Cookies: la plataforma no usa cookies de publicidad ni de seguimiento; solo guarda la sesión y el avance en
  el aparato (necesario para funcionar). Por eso no lleva banner de cookies; se explica en `/privacidad`.
- Que la revise un abogado o la oficina jurídica de la secretaría antes de abrir a más colegios.
- Manuel: aplicar la migración 020 y probar en Android real (pendientes de la auditoría).

## Fase 2 · La pelota del niño (hecho; falta la voz Blackie y la pelota dentro de los juegos)
- Sprites WebP de los 6 diseños con cara (`fabrica-videos/visuales-ia/pelota/`), sombra, "bum", estelas que se
  desbloquean, elección guardada en el perfil, voz Blackie para frases fijas.

## Fase 3 · Familias sin colapsar el WhatsApp (hecho: Mi día y buzón, migración 021)
- "Mi día": fecha, uniforme con dibujo, horario de entrada y salida, cambios en rojo, clases con su tema si hay
  planeación, muro de novedades, Goma lo lee en voz alta. El profe configura horario y uniforme una vez.
- Buzón de familias: Goma responde lo de siempre; lo demás llega a una bandeja del profe; respuesta automática
  fuera de horario; el profe ve quién leyó cada novedad. Cada familia ve solo lo de su hijo.
- Necesita migración nueva (Manuel la aplica).

## Fase 4 · Panel del profe "Hoy" (hecho: migración 022, tarjetas con ilustración y cristal el 8 dic)
- Pantalla "Hoy": clase del día, cuadrícula del grupo con sus pelotas (lista con carita de ánimo y estelas
  "Buen compañero"/"Superación" en un toque), alertas, Brújula a la derecha en PC, Goma con un aviso por día.
- Herramientas de aula: temporizador con Goma, armar equipos, medidor de ruido (sin internet).
- Estilo: color por zona, letra redonda y grande, tarjetas con dibujo + palabra + número, 4 botones fijos.
- Menos clics: recordar correo, sesión larga en su aparato, buscador único.

## Orden nuevo (9 dic, Manuel): Google hace, Claude revisa y adapta

**Quién hace qué.** Google AI Studio programa los bocetos y los cambios, y los sube solo a los repos aparte
(`manuelprofe/juegos-cuaderno-de-goma` para el juego 3D y los juegos, `manuelprofe/cuaderno-goma-adultos-ui` para
los paneles de adultos). Claude escribe los prompts en Markdown, revisa cada commit nuevo de esos repos y adapta lo
bueno a esta rama (reglas del reglamento, contenido como datos, peso, 390 px), y publica solo con permiso. Gemini
(app y API) genera imágenes de personajes y fondos, textos en lotes y hojas de referencia; Blender pule el arte 3D
de los juegos y exporta modelos livianos (GLB o sprites WebP); Flow (Veo) queda para los videos cuando haya fórmula
final; NotebookLM verifica mallas y DBA del MEN, citas de la tesis y arma audios de capacitación para profes.
Antigravity queda de respaldo para traslados grandes en el PC.

**Juego principal (9 dic, Manuel).** El juego del niño que queda es el 3D de AI Studio (React + Three.js); de los
juegos anteriores de la plataforma (mapa de inglés, plataformas, cuentos, saltar) se adaptan al 3D las misiones ya
hechas y los minijuegos que valgan la pena, mejorados.

**Minijuegos 3D que enganchen (9 dic, Manuel).** Los minijuegos dejan de ser planos y pasan a escenas 3D en primera
o tercera persona: lanzar la pelota para atrapar sílabas y palabras (inspirado en los juegos de resortera, sin
destruir nada), avioncito de papel que atraviesa aros con respuestas, y después carrera de carriles, bolos, pesca en
el río, linterna en el bosque, canasta de sílabas, balsa por el río y bloques para pensar. Prompt en la carpeta del
proyecto `ai-studio/prompt-minijuegos-3d-lanzar-y-naves.md`.

**Orden de trabajo.**
1. Semana del 9 al 11 dic, cerrar lo que está a medias: "Saltar a la respuesta" (Manuel aplica la migración 023
   y da permiso de publicar), las 5 correcciones del panel docente en AI Studio y luego unir los paneles a la rama,
   cargar `misiones-todas.md` de transición en el juego 3D y medir el 3D en un Android barato.
2. Semana del 14 al 18 dic, pasar los juegos por Blender (personajes, pelota y paisajes del periodo 1 en modelos
   livianos) y adaptar en AI Studio los demás juegos (los 5 de inglés, el mapa con vecinos, plataformas de
   transición a 2.° con la pelota); ficha y maqueta del panel administrador con sedes.
3. Del 21 al 30 dic, periodo 1 de 1.° a 5.° dentro del juego 3D con misiones del pensum, revisando mallas con
   NotebookLM, y Artística ("Mi lienzo") en AI Studio.
4. Enero, videos con Flow cuando la fórmula esté aprobada (la serie no se publica hasta entonces; los recordatorios
   del calendario se borraron el 9 dic), portafolio y lo de la sección Enero.

## Fase 5 · Juegos (en curso desde el 8 dic; juegos cerrados al público hasta terminarlos)
- Flujo: prompt de Claude, boceto de Manuel en Google AI Studio, Antigravity lo pasa a la plataforma, Blender pule el
  arte con las referencias de `fabrica-videos/visuales-ia/referencias-blender/`, Claude revisa, prueba y publica.
- "Saltar a la respuesta" (matemáticas, transición a 2.°): hecho por Antigravity, falta recuperar textos, probar y
  publicar con la migración 023.
- Juego 3D de AI Studio (`manuelprofe/juegos-cuaderno-de-goma`): niveles por periodo y misiones sacadas del pensum de
  las cuatro materias (prompts en la carpeta del proyecto `ai-studio/`); falta medirlo en Android barato.
- Inglés: mejorar los 5 juegos y el mapa con vecinos y misiones sin caminos de colores (paquetes en
  `fabrica-videos/para-ai-studio/`).
- Artística (materia propia): Mi lienzo, Taller de Cuadrito y Banda de Goma (`docs/fichas/taller-banda-artistica.md`).
- Después: plataformas de transición a 2.° con la pelota, juegos de pensar 3.° a 5.° y el periodo 1 de cada grado.

## Enero
- Historia más inmersiva (9 dic, Manuel), DESPUÉS de terminar la interfaz y todo lo del docente: un contexto mayor
  que los niños entiendan (por qué existe el cuaderno, qué pasa en cada paisaje y por qué ayudan a los vecinos), sin
  nada de la idea anterior de Englishland.
- Portafolio con foto del cuaderno y voz (en clase con el aparato del profe; en casa con el de la familia).
- Apoyo al PIAR en la Brújula, pausas activas con Goma, cápsulas de emociones (inspiradas en Amigo Mumú y las
  series de ClassDojo, sin copiar), puente entre grados con diagnóstico, horas de descanso del profe.
