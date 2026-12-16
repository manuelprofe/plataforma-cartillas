# Revisión de privacidad (16 dic 2026, coordinación)

Revisión técnica y documental de la política de privacidad frente a lo que la plataforma guarda hoy. **No es concepto jurídico**: Manuel la dio por aprobada como revisión del coordinador el 16 dic, y la política sigue siendo un borrador legal que conviene que un abogado lea cuando se abra a más colegios.

## Lo que está bien

- **Acceso al PIAR y a la bitácora del docente:** las políticas de la base (`ajustes_piar_ver` y `bitacora_ver`, migraciones 024 y 025) dejan leer solo al docente titular del grupo; ni el coordinador ni el dueño pueden verlos. Coincide con la decisión de Manuel del 16 dic (coordinación no los ve directamente).
- **Datos del niño:** apodo, personaje, grupo, huella del PIN, progreso, calcomanías y días de práctica; sin correo, foto, voz ni ubicación, como pide la regla 7.
- **Sin cookies de publicidad ni rastreadores**, y transmisión internacional declarada (Supabase y Cloudflare).

## Lo que la política no dice y ya ocurre

La política y la página `/privacidad` son del 6 dic; desde entonces entraron las migraciones 021, 024 y 025. Ninguna de estas palabras aparece en la política: *asistencia*, *notas*, *bitácora*, *PIAR*, *refuerzo*, *buzón* ni *mensajes*.

1. **Asistencia y notas por periodo** de cada niño (migración 024).
2. **Bitácora privada del docente** sobre un niño (024) y **PIAR o ajustes razonables** (025): son datos de **barrera de aprendizaje o condición del niño**, que la ley trata con más cuidado (datos sensibles, artículo 5 de la Ley 1581). La migración dice «sin diagnósticos médicos», pero eso se hace cumplir con una advertencia visible en la pantalla y con el texto de la política.
3. **Buzón de familias y chat** (021 y 024): las familias sí escriben mensajes, lo que contradice la frase «la plataforma no pide datos a las familias».
4. **Voz**: la política menciona que no se guarda, pero el reconocimiento de Chrome puede enviar el audio al servicio de Google (ya anotado en `CONTINUAR.md`); conviene decirlo expresamente.
5. **Responsable del tratamiento:** en el borrador `docs/legal/politica-privacidad.md` siguen los campos `[POR CONFIRMAR]` (nombre o NIT, domicilio, teléfono, encargado de reclamos). Antes de abrir a más colegios deben tener datos reales.
6. **Conservación:** «mientras permanezca activo el colegio y hasta que se solicite la eliminación» no fija un plazo; conviene un plazo (por ejemplo, años de conservación escolar) y cómo se archiva.

## Decisión de Manuel sobre acceso (16 dic)

Coordinación **no puede ver** la bitácora ni el PIAR directamente; **puede solicitarlos**. Hoy esa solicitud **no existe** en la aplicación ni en la base: es una función nueva (solicitud del coordinador, aviso al docente titular, y que el docente decida compartir) que necesita ficha y migración. Hasta entonces el código único (rama local `borrador-codigo-unico`, migración 026) sigue sin subir.

## Qué se hace con esto

- **E09 (Gemini, borrador):** actualizar el texto de la política con los puntos 1 a 4 y 6, sin inventar datos del responsable; el resultado queda como borrador en `docs/legal/`, no se publica.
- **Manuel:** completar los datos del punto 5 (nombre o NIT, domicilio, teléfono, encargado).
- **Después:** ficha de «solicitar acceso a bitácora y PIAR» para el coordinador.
