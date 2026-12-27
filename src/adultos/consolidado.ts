// Cuentas del consolidado de notas (/docente/notas): promedios, faltantes, cambios de nivel y
// ausencias. Son funciones puras sobre lo que ya leyeron registro.ts y escala.ts.
// Una nota que falta nunca cuenta como cero: el promedio dice con cuántas notas se calculó.
import type { Nino } from './docente';
import { desempenoDe, type Desempeno, type EscalaDesempeno, type NivelDesempeno } from './escala';
import { MATERIAS_SUGERIDAS, type FilaAsistencia, type FilaNotaPeriodo, type RangoPeriodo } from './registro';

export const PERIODOS = [1, 2, 3, 4] as const;

export interface Promedio {
  valor: number;
  /** Con cuántas notas se calculó. */
  de: number;
}

/** Promedio simple con una décima, o null si no hay ninguna nota. */
export function promediar(valores: readonly number[]): Promedio | null {
  if (!valores.length) return null;
  // Se suma en décimas enteras para que 3,95 no baje a 3,9 por el error de los decimales.
  const suma = valores.reduce((s, v) => s + Math.round(v * 10), 0);
  return { valor: Math.round(suma / valores.length) / 10, de: valores.length };
}

/** El último periodo que ya empezó: en vacaciones interesa el que se acaba de cerrar. */
export function periodoDeNotas(periodos: Record<string, RangoPeriodo>, hoy: string): number {
  return [...PERIODOS].reverse().find((n) => periodos[String(n)]?.desde <= hoy) ?? 1;
}

export type BuscarNota = (nino: string, materia: string, periodo: number) => FilaNotaPeriodo | undefined;

export function buscadorDeNotas(notas: readonly FilaNotaPeriodo[]): BuscarNota {
  const mapa = new Map(notas.map((n) => [`${n.estudiante_id}|${n.materia}|${n.periodo}`, n]));
  return (nino, materia, periodo) => mapa.get(`${nino}|${materia}|${periodo}`);
}

/** Materias que ya tienen alguna nota, más la del grupo, en el orden de siempre y las propias al final. */
export function materiasConNotas(notas: readonly FilaNotaPeriodo[], materiaDelGrupo: string): string[] {
  const usadas = new Set([materiaDelGrupo, ...notas.map((n) => n.materia)]);
  const conocidas: string[] = MATERIAS_SUGERIDAS.filter((m) => usadas.has(m));
  return [...conocidas, ...[...usadas].filter((m) => !conocidas.includes(m)).sort((a, b) => a.localeCompare(b, 'es'))];
}

export interface ResumenMateria {
  materia: string;
  promedio: Promedio | null;
  faltan: number;
  niveles: Record<NivelDesempeno, number>;
}

/** Cómo va el grupo en una materia y un periodo. */
export function resumirMateria(ninos: readonly Nino[], buscar: BuscarNota, materia: string, periodo: number, escala: EscalaDesempeno): ResumenMateria {
  const niveles: Record<NivelDesempeno, number> = { superior: 0, alto: 0, basico: 0, bajo: 0 };
  const valores: number[] = [];
  for (const n of ninos) {
    const nota = buscar(n.id, materia, periodo);
    if (!nota) continue;
    valores.push(nota.valor);
    const d = desempenoDe(nota.valor, escala);
    if (d) niveles[d.nivel]++;
  }
  return { materia, promedio: promediar(valores), faltan: ninos.length - valores.length, niveles };
}

export interface AsistenciaNino {
  ausencias: number;
  excusas: number;
  /** Días con ausencia o excusa, del más reciente al más antiguo. */
  dias: { fecha: string; estado: 'ausente' | 'excusa' }[];
}

export interface AsistenciaPeriodo {
  /** Días en que se tomó asistencia. */
  diasTomados: number;
  de: (nino: string) => AsistenciaNino;
}

/** Ausencias y excusas de cada niño entre dos fechas. */
export function asistenciaEntre(filas: readonly FilaAsistencia[], rango: RangoPeriodo): AsistenciaPeriodo {
  const porNino = new Map<string, AsistenciaNino>();
  const dias = new Set<string>();
  for (const f of [...filas].sort((a, b) => b.fecha.localeCompare(a.fecha))) {
    if (f.fecha < rango.desde || f.fecha > rango.hasta) continue;
    dias.add(f.fecha);
    if (f.estado === 'presente') continue;
    const a = porNino.get(f.estudiante_id) ?? { ausencias: 0, excusas: 0, dias: [] };
    if (f.estado === 'ausente') a.ausencias++;
    else a.excusas++;
    a.dias.push({ fecha: f.fecha, estado: f.estado });
    porNino.set(f.estudiante_id, a);
  }
  return { diasTomados: dias.size, de: (nino) => porNino.get(nino) ?? { ausencias: 0, excusas: 0, dias: [] } };
}

export interface BajaDeNivel {
  materia: string;
  desde: Desempeno;
  hasta: Desempeno;
}

const ORDEN: Record<NivelDesempeno, number> = { bajo: 0, basico: 1, alto: 2, superior: 3 };

/** Materias en las que el niño quedó en un nivel más bajo que en su nota anterior del año. */
export function bajasDeNivel(nino: string, materias: readonly string[], periodo: number, buscar: BuscarNota, escala: EscalaDesempeno): BajaDeNivel[] {
  return materias.flatMap((materia) => {
    const ahora = desempenoDe(buscar(nino, materia, periodo)?.valor, escala);
    const previo = [...PERIODOS].reverse().find((p) => p < periodo && buscar(nino, materia, p));
    const antes = previo ? desempenoDe(buscar(nino, materia, previo)?.valor, escala) : null;
    return ahora && antes && ORDEN[ahora.nivel] < ORDEN[antes.nivel] ? [{ materia, desde: antes, hasta: ahora }] : [];
  });
}

/** Faltar mucho: tres días o más, y al menos uno de cada diez en que se tomó asistencia. */
export const faltaMucho = (a: AsistenciaNino, diasTomados: number) => a.dias.length >= 3 && a.dias.length * 10 >= diasTomados;
