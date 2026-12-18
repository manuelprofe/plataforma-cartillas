// Datos para los avisos de Armar ficha: qué se imprimió hace poco, qué tema quedó a medias y si el
// grupo tiene apoyos abiertos. Todo sale del aparato o del plan del grupo, sin IA.
import { cargarApoyoEnNube, leerPiarNino, leerRefuerzosAbiertosGrupo } from '../../adultos/apoyoEscolar';
import { sumarDias } from '../../adultos/calendario/datos';
import { cargarGrupos, cargarNinos, cartillaDeGrupo, hoyCo } from '../../adultos/docente';
import { cargarPlan } from '../../adultos/planGrupo';
import { buscarDibujoParaPalabra } from './generador';
import type { ContextoTema, TipoFichaId } from './tipos';

const LLAVE_HECHAS = 'pc_fichas_hechas_v1';
const MAX_HECHAS = 60;

export const claveFicha = (cartilla: string, tema: string, tipo: TipoFichaId, semilla: number) => `${cartilla}|${tema}|${tipo}|${semilla}`;

/** Las fichas impresas o descargadas en los últimos 7 días en este aparato. */
export function fichasRecientes(): Record<string, string> {
  try {
    const todas = JSON.parse(localStorage.getItem(LLAVE_HECHAS) ?? '{}') as Record<string, string>;
    const desde = sumarDias(hoyCo(), -6);
    return Object.fromEntries(Object.entries(todas).filter(([, fecha]) => typeof fecha === 'string' && fecha >= desde));
  } catch {
    return {};
  }
}

export function anotarFichaHecha(clave: string) {
  try {
    const lista = Object.entries({ ...fichasRecientes(), [clave]: hoyCo() }).slice(-MAX_HECHAS);
    localStorage.setItem(LLAVE_HECHAS, JSON.stringify(Object.fromEntries(lista)));
  } catch {
    // Sin almacenamiento solo se pierde el aviso de ficha repetida.
  }
}

const VISUALES: TipoFichaId[] = ['relacionar', 'silaba-inicial', 'vocabulario-ingles'];
const MIN_DIBUJOS = 4;

/** En Transición y 1.°, una ficha de mirar dibujos necesita al menos 4 dibujos propios del tema. */
export function faltanDibujos(contexto: ContextoTema, tipo: TipoFichaId): boolean {
  return contexto.grado <= 1 && VISUALES.includes(tipo) && contexto.palabras.filter((p) => buscarDibujoParaPalabra(p.en, p.es)).length < MIN_DIBUJOS;
}

export interface DatosGrupoFicha {
  /** Id del tema más reciente que quedó a medias o no se dio. */
  aMedias: string | null;
  /** Algún niño del grupo tiene un refuerzo abierto o un ajuste registrado. No dice quién ni cuál. */
  conApoyos: boolean;
}

/** Lo que se sabe de los grupos que llevan esta cartilla. */
export async function datosGrupoFicha(cartilla: string): Promise<DatosGrupoFicha> {
  const grupos = (await cargarGrupos()).filter((g) => cartillaDeGrupo(g) === cartilla);
  const planes = (await Promise.all(grupos.map((g) => cargarPlan(g.id, cartilla).catch(() => [])))).flat();
  const pendientes = planes
    .filter((p) => p.estado !== 'hecho' && p.ajustes?.cierre && p.ajustes.cierre.como !== 'listo')
    .sort((a, b) => b.ajustes!.cierre!.fecha.localeCompare(a.ajustes!.cierre!.fecha));
  // Sin señal se usa lo que ya está en el aparato.
  await cargarApoyoEnNube().catch(() => undefined);
  const apoyos = await Promise.all(
    grupos.map(async (g) => {
      const ids = (await cargarNinos(g.id).catch(() => [])).filter((n) => !n.archivado_en).map((n) => n.id);
      return leerRefuerzosAbiertosGrupo(g.id, ids).length > 0 || ids.some((id) => leerPiarNino(id).length > 0);
    }),
  );
  return { aMedias: pendientes[0]?.tema_id ?? null, conApoyos: apoyos.some(Boolean) };
}
