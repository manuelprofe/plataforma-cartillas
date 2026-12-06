// Marca de la plataforma (El Cuaderno de Goma) para los modos de adultos, materiales y proyectar.
// Los dibujos viven en public/marca/: copias pequeñas de las poses de los personajes, al doble
// del tamaño en que se muestran. Goma acompaña; cada materia tiene su personaje.
export const NOMBRE = 'El Cuaderno de Goma';
export const MARCA = `${import.meta.env.BASE_URL}marca/`;
export const dibujo = (p) => `${MARCA}${p}.webp`;
/** Personaje de cada materia (Cuadrito en matemáticas, Renglón en español, Postal en inglés). */
export function personajeDeMateria(materia) {
    const m = (materia ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    if (m.startsWith('mate'))
        return 'cuadrito-saludar';
    if (m.startsWith('espa') || m.startsWith('lengua'))
        return 'renglon-saludar';
    if (m.startsWith('ingl'))
        return 'postal-saludar';
    return 'goma-saludar';
}
