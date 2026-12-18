// Lista cerrada de eventos y opciones. Es la misma que valida la base (`uso_evento_valido`, migración 031):
// lo que no esté aquí no se cuenta. Nunca se agrega usuario, colegio, grupo, niño, aparato, hora ni texto libre.

export const REGLAS_USO = ['faltan_dibujos', 'ahorrar_tinta', 'dos_por_hoja', 'numeros_nuevos', 'copia_apoyo'] as const;
export type ReglaUso = (typeof REGLAS_USO)[number];

/** Datos que acepta cada evento (todo lo demás se ignora). */
export interface DatosUso {
  /** Una ficha se armó sin dibujo para una palabra o tema: sirve para decidir qué dibujos producir primero. */
  ficha_dibujos_faltantes: { cartilla: string; tema: string };
  /** Un docente abrió un juego, de la cartilla (base) o hecho por él en el armador (propio). */
  juego_abierto: { cartilla: string; opcion: 'base' | 'propio' };
  /** El docente aplicó o ignoró una sugerencia del motor de reglas de «Armar ficha». */
  sugerencia_regla: { tema: ReglaUso; opcion: 'aplicar' | 'ignorar'; cartilla?: string };
  /** Se abrió «Armar ficha» o se llegó a descargarla. */
  ficha_embudo: { opcion: 'abierta' | 'descargada'; cartilla?: string };
  /** Cómo se descargó: con ahorro de tinta, dos por hoja, ambas o ninguna. */
  ficha_descarga: { opcion: 'ahorrar_tinta' | 'dos_por_hoja' | 'ambas' | 'ninguna' };
  /** Una lámina proyectada, con o sin internet. */
  lamina_uso: { opcion: 'con_internet' | 'sin_internet' };
}
export type EventoUso = keyof DatosUso;

export interface ConteoUso {
  evento: EventoUso;
  cartilla: string;
  tema: string;
  opcion: string;
}

/** Opciones permitidas por evento y si lleva cartilla (si, no, o a veces). */
export const REGLAS_EVENTO: Record<EventoUso, { cartilla: 'si' | 'no' | 'a-veces'; tema: 'libre' | 'regla' | 'no'; opciones: readonly string[] }> = {
  ficha_dibujos_faltantes: { cartilla: 'si', tema: 'libre', opciones: [''] },
  juego_abierto: { cartilla: 'si', tema: 'no', opciones: ['base', 'propio'] },
  sugerencia_regla: { cartilla: 'a-veces', tema: 'regla', opciones: ['aplicar', 'ignorar'] },
  ficha_embudo: { cartilla: 'a-veces', tema: 'no', opciones: ['abierta', 'descargada'] },
  ficha_descarga: { cartilla: 'no', tema: 'no', opciones: ['ahorrar_tinta', 'dos_por_hoja', 'ambas', 'ninguna'] },
  lamina_uso: { cartilla: 'no', tema: 'no', opciones: ['con_internet', 'sin_internet'] },
};

const FORMA = /^[a-z0-9_-]{1,40}$/;

/** Convierte lo que llega en un conteo permitido, o null si no lo es (se descarta sin avisar). */
export function conteoValido(evento: string, datos: unknown): ConteoUso | null {
  const regla = (REGLAS_EVENTO as Record<string, (typeof REGLAS_EVENTO)[EventoUso] | undefined>)[evento];
  if (!regla || typeof datos !== 'object' || datos === null) return null;
  const d = datos as Record<string, unknown>;
  const texto = (v: unknown) => (typeof v === 'string' ? v : '');
  const cartilla = texto(d.cartilla);
  const tema = texto(d.tema);
  const opcion = texto(d.opcion);
  if (regla.cartilla === 'no' ? cartilla !== '' : regla.cartilla === 'si' ? !FORMA.test(cartilla) : cartilla !== '' && !FORMA.test(cartilla)) return null;
  if (regla.tema === 'no' ? tema !== '' : regla.tema === 'regla' ? !(REGLAS_USO as readonly string[]).includes(tema) : !FORMA.test(tema)) return null;
  if (!regla.opciones.includes(opcion)) return null;
  return { evento: evento as EventoUso, cartilla, tema, opcion };
}
