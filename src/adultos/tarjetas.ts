// Ilustraciones 3D de tarjetas en public/tarjetas/<nombre>.webp (384 px, fondo crema).
// Solo se piden los archivos declarados en esta lista para evitar 404 y errores en consola;
// cualquier nombre fuera de la lista cae limpiamente en su ícono Phosphor dos tonos.
export const TARJETAS_EXISTENTES = [
  'biblioteca',
  'juegos',
  'informe',
  'pensum',
  'historia',
  'recursos',
  'actividades',
  'fundamentos',
  'grupo',
  'cartillas',
  'planear',
  'proyectar',
  'mi-dia',
  'buzon',
  'tareas',
  'temporizador',
  'equipos',
  'ruido',
  'mi-mes',
  'colegio',
  'cuenta',
  'ayuda',
] as const;

export type NombreTarjeta = (typeof TARJETAS_EXISTENTES)[number];

const DISPONIBLES = new Set<string>(TARJETAS_EXISTENTES);

/** URL de la ilustración 3D si existe en public/tarjetas/, o null para usar el ícono Phosphor. */
export function ilustracionTarjeta(nombre?: string | null): string | null {
  if (!nombre || !DISPONIBLES.has(nombre)) return null;
  return `${import.meta.env.BASE_URL}tarjetas/${nombre}.webp`;
}
