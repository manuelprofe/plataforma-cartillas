# Encargo E04 · ¿El docente ajusta su malla y trabaja sin conexión?

Para: Antigravity, **solo lectura**. No modifiques ningún archivo del repo; el informe va a `docs/revision/2026-12-docente-malla-y-conexion.md`.

## Preguntas

1. **Malla:** ¿qué puede cambiar hoy el docente de su malla curricular (reordenar unidades, mover temas de periodo, agregar o quitar un tema, cambiar fechas, editar desempeños)? Responde con la ruta, el componente (`src/adultos/`, `src/pensum/`, `src/armador/`) y dónde se guarda cada cambio (aparato, `planes_tema`, `creaciones_docente`).
2. **Conexión:** ¿qué pantallas del panel del docente (Hoy, Grupo, Planear, Proyectar, Biblioteca, Calificar, asistencia, notas) abren y guardan sin conexión? Revisa `sw/`, `src/sinConexion.ts`, `src/adultos/AvisoColaRegistro.tsx` y `nubeCreaciones.ts`, e indica qué se cachea, qué queda en cola y qué falla en silencio.
3. **Rural y multigrado:** ¿el flujo de un docente con un solo grupo de varios grados funciona sin las otras pantallas? (`Multigrado.tsx`).

## Criterio de aceptación

- Una tabla por pregunta con «sí / parcial / no» y el archivo y línea que lo prueba; nada afirmado de memoria.
- Una lista corta de brechas ordenada por daño al docente (perder trabajo es lo más grave).
- Sin código nuevo ni cambios; sin commit.
