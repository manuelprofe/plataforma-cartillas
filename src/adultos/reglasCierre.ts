// Cierre de un toque en Hoy (ficha docs/fichas/phva-organico.md): qué tema falta cerrar y a qué día
// se puede mover. Son reglas fijas sobre el plan del grupo, sin red y sin IA.
import { aMinutos, type AhoraColombia } from '../horarioEscolar';
import { claveMateria } from './base';
import { diaSemana, sumarDias } from './calendario/datos';
import { festivo } from './calendario/festivos';
import type { BloqueClase } from './horarioClases';
import type { ComoQuedo, PlanTema } from './planGrupo';

/** Más atrás no se pregunta: quien vuelve de vacaciones no debe encontrar una lista de deudas. */
const DIAS_ATRAS = 21;
const DIAS_ADELANTE = 60;
const MEDIODIA = 12 * 60;

export interface PorCerrar {
  fila: PlanTema;
  /** Fecha de la última clase del tema. */
  fecha: string;
}

const bloquesDe = (horario: BloqueClase[], fila: Pick<PlanTema, 'grupo_id' | 'cartilla_id'>) =>
  horario.filter((b) => b.grupoId === fila.grupo_id && b.materia === claveMateria(fila.cartilla_id));

/** El tema más reciente cuya última clase ya pasó y que el docente no ha cerrado, o null. */
export function temaPorCerrar(plan: PlanTema[], horario: BloqueClase[], hoy: string, ahora: AhoraColombia): PorCerrar | null {
  const desde = sumarDias(hoy, -DIAS_ATRAS);
  const yaTermino = (fila: PlanTema, fecha: string) => {
    if (fecha < hoy) return true;
    const deHoy = bloquesDe(horario, fila).filter((b) => b.dia === ahora.diaSemana);
    return ahora.minutos >= (deHoy.length ? Math.max(...deHoy.map((b) => aMinutos(b.fin))) : MEDIODIA);
  };
  return (
    plan
      .flatMap((fila) => {
        const fecha = fila.clase2 ?? fila.clase1;
        return fecha && fila.estado !== 'hecho' && fecha >= desde && fecha <= hoy && fila.ajustes?.cierre?.fecha !== fecha && yaTermino(fila, fecha)
          ? [{ fila, fecha }]
          : [];
      })
      .sort((a, b) => b.fecha.localeCompare(a.fecha) || a.fila.tema_id.localeCompare(b.fila.tema_id))[0] ?? null
  );
}

/**
 * Los días de clase después de hoy, sin festivos. Salen del horario del docente; si no lo ha
 * escrito, de los días en que ya puso clases, y si no hay, de lunes a viernes.
 */
function diasDeClase(plan: PlanTema[], fila: PlanTema, horario: BloqueClase[], hoy: string): string[] {
  const delHorario = bloquesDe(horario, fila).map((b) => b.dia - 1);
  const delPlan = plan.flatMap((p) => [p.clase1, p.clase2]).filter((f): f is string => f !== null).map(diaSemana).filter((d) => d < 5);
  const dias = new Set(delHorario.length ? delHorario : delPlan.length ? delPlan : [0, 1, 2, 3, 4]);
  return Array.from({ length: DIAS_ADELANTE }, (_, n) => sumarDias(hoy, n + 1)).filter((d) => dias.has(diaSemana(d)) && !festivo(d));
}

/** La fila con el cierre anotado. */
export function cerrar({ fila, fecha }: PorCerrar, como: ComoQuedo): PlanTema {
  return { ...fila, estado: como === 'listo' ? 'hecho' : 'en-curso', ajustes: { ...fila.ajustes, cierre: { como, fecha } } };
}

/** A medias con una sola clase suma la segunda; en los demás casos cambia de día la última. */
function ponerFecha(fila: PlanTema, como: ComoQuedo, fecha: string): PlanTema {
  if (fila.clase2 || (como === 'a-medias' && fila.clase1)) return { ...fila, clase2: fecha };
  return { ...fila, clase1: fecha, estado: 'por-hacer' };
}

export interface Movida {
  /** Día en que se retoma el tema. */
  fecha: string;
  /** Todas las filas que cambian: la del tema y las que se corren. */
  cambios: PlanTema[];
  /** Cuántas clases siguientes se corren. */
  corridas: number;
}

/**
 * Retoma el tema en la próxima clase y corre las que siguen, cada una al día de clase siguiente,
 * hasta el primer día libre. Si al correr quedara una clase 2 antes de su clase 1 (clases puestas
 * en días fuera del horario), no corre nada y usa el primer día libre. Sin dónde poner, null.
 */
export function moverCorriendo(plan: PlanTema[], fila: PlanTema, como: ComoQuedo, horario: BloqueClase[], hoy: string): Movida | null {
  const dias = diasDeClase(plan, fila, horario, hoy);
  const otras = plan.filter((p) => p.tema_id !== fila.tema_id && p.estado !== 'hecho');
  const ocupadas = new Set(otras.flatMap((p) => [p.clase1, p.clase2]));
  const libre = dias.findIndex((d) => !ocupadas.has(d));
  if (libre < 0) return null;
  const paso = new Map(dias.slice(0, libre).map((d, i) => [d, dias[i + 1]]));
  const correr = (f: string | null) => (f && paso.get(f)) ?? f;
  const corridas = otras
    .map((p) => ({ ...p, clase1: correr(p.clase1), clase2: correr(p.clase2) }))
    .filter((p, i) => p.clase1 !== otras[i].clase1 || p.clase2 !== otras[i].clase2);
  if (corridas.some((p) => p.clase1 && p.clase2 && p.clase2 < p.clase1)) {
    return { fecha: dias[libre], cambios: [ponerFecha(fila, como, dias[libre])], corridas: 0 };
  }
  return { fecha: dias[0], cambios: [ponerFecha(fila, como, dias[0]), ...corridas], corridas: libre };
}

/** En las tres primeras semanas de un periodo, el tema más reciente que quedó sin terminar en el anterior. */
export function temaRezagado(plan: PlanTema[], periodos: Record<string, { desde: string; hasta: string }>, hoy: string): PlanTema | null {
  const actual = Object.entries(periodos).find(([, p]) => p.desde <= hoy && hoy < sumarDias(p.desde, DIAS_ATRAS));
  const previo = actual && periodos[String(Number(actual[0]) - 1)];
  if (!actual || !previo) return null;
  const ultima = (f: PlanTema) => f.clase2 ?? f.clase1 ?? '';
  return (
    plan
      .filter((f) => f.estado !== 'hecho' && f.ajustes?.cierre && f.ajustes.cierre.como !== 'listo' && ultima(f) >= previo.desde && ultima(f) < actual[1].desde)
      .sort((a, b) => ultima(b).localeCompare(ultima(a)))[0] ?? null
  );
}
