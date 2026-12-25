// Las comillas del español son las angulares («…»), y dentro de ellas van las altas (“…”). Los textos
// de las cartillas se escribieron con las rectas del teclado: aquí se ponen bien al cargarlos, sin
// tocar lo guardado. Lo que trae marcas de HTML se deja igual, porque ahí son parte del código.
export function comillas(t: string): string {
  if (!t.includes('"') || t.includes('<') || t.includes('="')) return t;
  return t.replace(/"([^"]+)"/g, (_, dentro: string) => `«${dentro.replace(/«/g, '“').replace(/»/g, '”')}»`);
}

/** Lee un JSON de la cartilla con las comillas ya puestas en todos sus textos. */
export async function jsonConComillas<T>(r: Response): Promise<T> {
  return JSON.parse(await r.text(), (_, v: unknown) => (typeof v === 'string' ? comillas(v) : v)) as T;
}
