# Registro de docentes por enlace

Estado: redactada, pendiente de que Manuel aplique la migración 029 (la 026 sigue reservada).

## Para qué sirve

Hasta ahora un docente solo entraba por una invitación de correo que vence a los 14 días. Con el enlace de registro, cada
profe de un colegio crea su propia cuenta con un enlace compartido, y la invitación por correo sigue funcionando igual.
Es genérico: sirve para cualquier colegio, incluido el de prueba.

## Cómo funciona

1. El dueño (cualquier colegio) o el coordinador (solo el suyo) crea un enlace desde la tarjeta «Enlace de registro», con
   una duración de 7 a 90 días y un cupo de docentes. Tiene un código de 12 caracteres imposible de adivinar.
2. El docente abre `/adultos/registro?codigo=…`, escribe nombre, correo y contraseña, y acepta la política de privacidad.
3. Supabase Auth manda el correo de confirmación, que vuelve a `/adultos` (`type=signup`).
4. Al confirmar, `aceptar_invitacion()` crea el perfil de **docente** en el colegio del enlace y gasta un lugar del cupo.

## Seguridad

- El rol es siempre docente y el colegio es el del enlace: no se leen de lo que manda el navegador.
- `user_metadata.codigo_registro` lo puede editar el usuario, así que el código se revalida en el servidor dos veces: en
  el gancho al registrarse y otra vez al confirmar (por si el enlace venció, se llenó o se desactivó entre una cosa y la otra).
- El cupo se gasta al confirmar el correo, con la fila del enlace bloqueada: dos confirmaciones a la vez no pasan del cupo.
- Un aparato de niño no puede volverse docente con un código copiado.
- La tabla no tiene permisos para anon ni authenticated; la consulta pública solo dice "sirve" y el nombre del colegio, sin
  distinguir entre inexistente, vencido, lleno, desactivado o de un colegio inactivo.
- Si el correo ya tenía cuenta, Auth responde igual y la pantalla dice "si puede registrarse, le llegará un correo".
- Si la 029 no está aplicada, la tarjeta no se muestra y la pantalla pública avisa con amabilidad.

## Límite de correos

El correo incorporado de Supabase envía 2 por hora en todo el proyecto: con varios docentes registrándose a la vez hace
falta SMTP propio antes de compartir el enlace (ver `supabase/PASOS-MANUEL.md`, paso 32).

## Pruebas

`supabase/prueba_029.sql` (base), `scripts/pruebas/registro-enlace.mjs` (pantallas, con Supabase simulado).

## Sin comprobar

El gancho real de Supabase (la forma exacta del evento con `user_metadata` del registro y el mensaje de rechazo que ve el
navegador) y la carrera de dos confirmaciones simultáneas contra una base real.
