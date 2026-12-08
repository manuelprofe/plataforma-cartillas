---
name: hoy
description: Arranca la sesión de trabajo del día. Lee CONTINUAR.md y el plan vivo (docs/plan/hoja-de-ruta-ideas.md) y sigue con lo pendiente en orden. Al cerrar, deja CONTINUAR.md al día y borra lo que ya no sirve. Úsala al inicio de cada hilo diario o cuando Manuel diga "/hoy" o "retoma".
---

# Sesión del día

Cada día es un hilo nuevo y el contexto se mantiene corto: solo se lee lo necesario.

## Al empezar

1. Fecha de hoy en Colombia: `TZ=America/Bogota date +%F`.
2. Leer `CONTINUAR.md` (sobre todo la sección del último día) y `docs/plan/hoja-de-ruta-ideas.md`. No releer
   conversaciones viejas.
3. Si Manuel pidió algo concreto, empezar por eso; si no, por lo primero pendiente de la última sección de
   `CONTINUAR.md` y, después, por la fase en curso de la hoja de ruta.
4. Decir en una línea qué se empieza y qué significa "listo". Luego trabajar.

## Durante

- Reglas de `CLAUDE.md` siempre. Lo pesado lo hacen las IAs del PC de Manuel; Claude dirige, revisa, prueba y
  publica. Todo cambio visible se prueba a 390 px.
- No aplicar migraciones ni publicar en Netlify sin permiso de Manuel.

## Al cerrar el día (o al llegar al 90 % del uso)

1. Terminar solo lo prioritario y guardar lo demás para continuar.
2. Escribir en `CONTINUAR.md` una sección corta del día: qué se hizo, qué falta y dónde está cada cosa; quitar
   de ahí lo que ya no aplique, y marcar en la hoja de ruta lo que cambió de fase.
3. Actualizar la memoria del proyecto con un resumen corto.
4. Commit y push a la rama de trabajo. Resumen a Manuel en 3 a 5 líneas.
