// Ideas para que todo el grupo participe, según los tres principios del Diseño Universal para el
// Aprendizaje (Directiva 005 de 2026 y Decreto 1421 de 2017): varias formas de comprender, de responder
// y de animarse. Son un punto de partida para la casilla «Adaptaciones» del planeador; los ajustes de
// un niño en particular van en su PIAR.
const IDEAS: Record<string, [string, string, string]> = {
  Matemáticas: [
    'Muestre la cantidad con fichas, semillas o dibujos antes de escribir el número.',
    'Acepte la respuesta armada con material, señalada o dicha en voz alta.',
    'Empiece con un caso que ya dominan y deje que escojan el siguiente.',
  ],
  Español: [
    'Lea el texto en voz alta completo y luego por partes, con los dibujos a la vista.',
    'Acepte la respuesta dicha, dibujada o actuada, y escriba usted lo que el niño le dicte.',
    'Use un ejemplo que el grupo haya traído de su casa o de su barrio.',
  ],
  Inglés: [
    'Diga cada palabra con su gesto y su dibujo, y repítala despacio.',
    'Acepte que señale o haga el gesto antes de pedirle que la diga.',
    'Practique primero en coro y en parejas, y deje la participación individual para quien quiera.',
  ],
  Artística: [
    'Haga el primer paso a la vista de todos y deje el modelo en el tablero.',
    'Ofrezca otra manera de hacerlo, como rasgar en lugar de recortar o sellar en lugar de trazar.',
    'Deje escoger el color, el material o el personaje, y muestre varios resultados distintos.',
  ],
};

export const TITULO_APOYOS = 'Para que todos participen';

/** Tres ideas cortas para el área; vacío si el área no es una de las cuatro. */
export function apoyosDe(area?: string | null): string[] {
  const ideas = area ? IDEAS[area] : undefined;
  return ideas ? [`**Comprender:** ${ideas[0]}`, `**Responder:** ${ideas[1]}`, `**Animarse:** ${ideas[2]}`] : [];
}
