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
 * El siguiente día de clase libre después de hoy, sin festivos. Los días salen del horario del
 * docente; si no lo ha escrito, de los días en que ya puso clases, y si no hay, de lunes a viernes.
 */
export function siguienteEspacio(plan: PlanTema[], fila: PlanTema, horario: BloqueClase[], hoy: string): string | null {
  const ocupadas = new Set(plan.flatMap((p) => [p.clase1, p.clase2]).filter((f): f is string => f !== null));
  const delHorario = bloquesDe(horario, fila).map((b) => b.dia - 1);
  const delPlan = [...ocupadas].map(diaSemana).filter((d) => d < 5);
  const dias = new Set(delHorario.length ? delHorario : delPlan.length ? delPlan : [0, 1, 2, 3, 4]);
  for (let n = 1; n <= DIAS_ADELANTE; n++) {
    const d = sumarDias(hoy, n);
    if (dias.has(diaSemana(d)) && !festivo(d) && !ocupadas.has(d)) return d;
  }
  return null;
}

/** La fila con el cierre anotado. */
export function cerrar({ fila, fecha }: PorCerrar, como: ComoQuedo): PlanTema {
  return { ...fila, estado: como === 'listo' ? 'hecho' : 'en-curso', ajustes: { ...fila.ajustes, cierre: { como, fecha } } };
}

/** A medias con una sola clase suma la segunda; en los demás casos cambia de día la última. */
export function mover(fila: PlanTema, como: ComoQuedo, fecha: string): PlanTema {
  if (fila.clase2 || (como === 'a-medias' && fila.clase1)) return { ...fila, clase2: fecha };
  return { ...fila, clase1: fecha, estado: 'por-hacer' };
}
