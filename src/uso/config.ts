// Interruptor del conteo de uso sin identificar a nadie (migración 031).
// Mientras sea `false`, `contarUso` no hace nada: no guarda, no envía, no escucha. Se pasa a `true`
// solo cuando (1) la 031 esté aplicada en Supabase y (2) el párrafo de estadísticas esté aprobado
// y publicado en la política de privacidad (docs/legal/propuesta-politica-estadisticas.md).
const ENCENDIDO = false;
// La variable de prueba solo la usa scripts/pruebas/uso-anonimo.mjs (servidor de desarrollo); en producción no existe.
export const USO_ANONIMO_ACTIVO: boolean = ENCENDIDO || import.meta.env.VITE_USO_ANONIMO_PRUEBA === '1';
