// Qué paquete de código atiende cada dirección. Lo usan main.tsx (para cargar solo ese
// paquete) y vite.config.ts (para adelantar la descarga del paquete del niño en `/`).
// Sin dependencias: este archivo también lo lee la configuración de compilación.
/** Primer tramo de la ruta de cada modo de adultos. Lo demás es del niño. */
export const TRAMOS = {
    adultos: ['adultos', 'docente', 'colegio', 'plataforma'],
    proyectar: ['proyectar'],
};
export function modoDe(ruta) {
    const tramo = ruta.split('/')[1] ?? '';
    if (TRAMOS.proyectar.includes(tramo))
        return 'proyectar';
    if (TRAMOS.adultos.includes(tramo))
        return 'adultos';
    return 'estudiante';
}
