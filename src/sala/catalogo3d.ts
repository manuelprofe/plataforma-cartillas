// Catálogo de los juegos 3D que el docente puede dejar de tarea (contrato E19 + CONTRATO-028 del
// proyecto del juego 3D). Lo publica el propio juego en /mundo/juegos3d.json; aquí solo se lee,
// se valida y se filtra, sin conocer cada juego: los campos a personalizar salen de `parametros`.

/** Dirección del catálogo (el 3D vive en el mismo sitio, en /mundo/). Es el único lugar donde se escribe. */
export const URL_CATALOGO_3D = '/mundo/juegos3d.json';

/** Dirección del juego 3D dentro del sitio. */
export const URL_MUNDO_3D = '/mundo/';

export interface ParametroNumero {
  clave: string;
  etiqueta: string;
  tipo: 'numero';
  min: number;
  max: number;
  valorPorDefecto?: number;
}

export interface ParametroOpcion {
  clave: string;
  etiqueta: string;
  tipo: 'opcion';
  opciones: { valor: string; etiqueta: string }[];
  valorPorDefecto?: string;
}

export type ParametroJuego3D = ParametroNumero | ParametroOpcion;

export interface Juego3D {
  id: string;
  tipo: 'mision' | 'minijuego';
  titulo: string;
  materia: string;
  /** 0 = transición, 1..5 = primaria. */
  grado: number;
  periodo?: number;
  tema?: string;
  descripcion?: string;
  icono?: string;
  parametros: ParametroJuego3D[];
}

export type EstadoCatalogo3D =
  | { estado: 'listo'; juegos: Juego3D[] }
  /** El archivo todavía no existe (el servidor devolvió la página de la app u otro tipo de archivo). */
  | { estado: 'pronto' }
  | { estado: 'error' };

const ID_VALIDO = /^(mision|minijuego):[a-z0-9._-]{2,80}$/;

const esObjeto = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const texto = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : '');

function leerParametro(crudo: unknown): ParametroJuego3D | null {
  if (!esObjeto(crudo)) return null;
  const clave = texto(crudo.clave);
  const etiqueta = texto(crudo.etiqueta);
  // La clave viaja en el contenido de la tarea: solo letras, números y guion bajo, hasta 40 caracteres.
  if (!/^[A-Za-z0-9_]{1,40}$/.test(clave) || !etiqueta) return null;
  if (crudo.tipo === 'numero' && typeof crudo.min === 'number' && typeof crudo.max === 'number' && crudo.min <= crudo.max) {
    const def = typeof crudo.valorPorDefecto === 'number' ? Math.min(crudo.max, Math.max(crudo.min, Math.round(crudo.valorPorDefecto))) : undefined;
    return { clave, etiqueta, tipo: 'numero', min: Math.ceil(crudo.min), max: Math.floor(crudo.max), valorPorDefecto: def };
  }
  if (crudo.tipo === 'opcion' && Array.isArray(crudo.opciones)) {
    const opciones = crudo.opciones
      .filter(esObjeto)
      .map((o) => ({ valor: texto(o.valor), etiqueta: texto(o.etiqueta) }))
      .filter((o) => o.valor && o.valor.length <= 40 && o.etiqueta);
    if (!opciones.length) return null;
    const def = typeof crudo.valorPorDefecto === 'string' && opciones.some((o) => o.valor === crudo.valorPorDefecto) ? crudo.valorPorDefecto : undefined;
    return { clave, etiqueta, tipo: 'opcion', opciones, valorPorDefecto: def };
  }
  return null;
}

/** Valida el JSON recibido y descarta con calma las entradas que no cumplan el contrato. */
export function leerCatalogo3D(crudo: unknown): Juego3D[] | null {
  if (!esObjeto(crudo) || typeof crudo.version !== 'number' || !Array.isArray(crudo.juegos)) return null;
  const juegos: Juego3D[] = [];
  for (const j of crudo.juegos) {
    if (!esObjeto(j)) continue;
    const id = texto(j.id);
    const titulo = texto(j.titulo);
    if (!ID_VALIDO.test(id) || !titulo || titulo.length > 80) continue;
    const grado = typeof j.grado === 'number' && Number.isInteger(j.grado) && j.grado >= 0 && j.grado <= 5 ? j.grado : null;
    if (grado === null) continue;
    juegos.push({
      id,
      tipo: j.tipo === 'minijuego' ? 'minijuego' : 'mision',
      titulo,
      materia: texto(j.materia) || 'Otras',
      grado,
      periodo: typeof j.periodo === 'number' ? j.periodo : undefined,
      tema: texto(j.tema) || undefined,
      descripcion: texto(j.descripcion) || undefined,
      icono: texto(j.icono) || undefined,
      parametros: (Array.isArray(j.parametros) ? j.parametros : []).map(leerParametro).filter((p): p is ParametroJuego3D => p !== null).slice(0, 10),
    });
  }
  return juegos;
}

let enCurso: Promise<EstadoCatalogo3D> | null = null;

/**
 * Carga el catálogo aparte del paquete principal. Nunca lanza: devuelve el estado para pintarlo.
 * Si la pantalla se vuelve a montar, reutiliza la misma petición; solo un fallo o `forzar` pide otra.
 */
export function cargarCatalogo3D(forzar = false): Promise<EstadoCatalogo3D> {
  if (!enCurso || forzar) {
    enCurso = pedirCatalogo3D().then((r) => {
      if (r.estado === 'error') enCurso = null;
      return r;
    });
  }
  return enCurso;
}

async function pedirCatalogo3D(): Promise<EstadoCatalogo3D> {
  let res: Response;
  try {
    res = await fetch(URL_CATALOGO_3D, { cache: 'no-cache', headers: { Accept: 'application/json' } });
  } catch {
    return { estado: 'error' };
  }
  if (res.status === 404) return { estado: 'pronto' };
  if (!res.ok) return { estado: 'error' };
  // Sin el archivo, el servidor responde con la página de la app (HTML): eso es "todavía no está".
  if (!/json/i.test(res.headers.get('content-type') ?? '')) {
    const cuerpo = await res.text().catch(() => '');
    try {
      const juegos = leerCatalogo3D(JSON.parse(cuerpo));
      return juegos ? { estado: 'listo', juegos } : { estado: 'pronto' };
    } catch {
      return { estado: 'pronto' };
    }
  }
  try {
    const juegos = leerCatalogo3D(await res.json());
    return juegos ? { estado: 'listo', juegos } : { estado: 'pronto' };
  } catch {
    return { estado: 'pronto' };
  }
}

/** Comprueba los valores escritos por el docente. Devuelve errores por clave y los parámetros ya numéricos. */
export function validarParametros(
  definidos: ParametroJuego3D[],
  valores: Record<string, string>,
): { errores: Record<string, string>; parametros: Record<string, number | string> } {
  const errores: Record<string, string> = {};
  const parametros: Record<string, number | string> = {};
  for (const p of definidos) {
    const v = (valores[p.clave] ?? '').trim();
    if (p.tipo === 'numero') {
      const n = Number(v);
      if (!v || !Number.isInteger(n)) errores[p.clave] = 'Escriba un número entero.';
      else if (n < p.min || n > p.max) errores[p.clave] = `Debe estar entre ${p.min} y ${p.max}.`;
      else parametros[p.clave] = n;
    } else if (!p.opciones.some((o) => o.valor === v)) {
      errores[p.clave] = 'Elija una opción.';
    } else {
      parametros[p.clave] = v;
    }
  }
  const desde = parametros.desde;
  const hasta = parametros.hasta;
  if (typeof desde === 'number' && typeof hasta === 'number' && desde > hasta && !errores.desde && !errores.hasta) {
    errores.desde = '«Desde» no puede ser mayor que «Hasta».';
  }
  return { errores, parametros };
}
