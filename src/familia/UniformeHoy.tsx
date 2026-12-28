// El uniforme que toca, en una franja: el niño lo ve en su casa sin leer y la familia lo ve al abrir su zona.
import { useEffect, useState } from 'react';
import { CalendarDots, CaretRight } from '@phosphor-icons/react';
import { ahoraColombia, formatearHoraCo, NOMBRE_DIA, proximoDiaEscolar, type DatosMiDiaFamilia } from '../horarioEscolar';
import { infoUniforme, UniformeSvg, type TipoUniforme } from '../UniformeSvg';
import { leerMiDiaEnCache, miDia } from './datosFamilia';

export interface UniformeQueToca {
  tipo: TipoUniforme;
  /** «Hoy» o «El lunes». */
  cuando: string;
  nombre: string;
  entrada: string;
}

function queToca(datos: DatosMiDiaFamilia | null | undefined): UniformeQueToca | null {
  if (!datos?.calendario?.length) return null;
  // El día sale del reloj, no de lo guardado: sin internet, lo último visto puede ser de ayer.
  const hoy = ahoraColombia().diaSemana;
  const deHoy = datos.calendario.find((c) => c.dia_semana === hoy);
  const fila = deHoy ?? proximoDiaEscolar(datos.calendario, hoy);
  if (!fila) return null;
  return {
    tipo: fila.uniforme,
    cuando: deHoy ? 'Hoy' : `El ${(NOMBRE_DIA[fila.dia_semana] ?? '').toLowerCase()}`,
    nombre: infoUniforme(fila.uniforme).nombre,
    entrada: formatearHoraCo(fila.hora_entrada),
  };
}

export function useUniforme(estudianteId: string, cartillaId: string): UniformeQueToca | null {
  const [toca, setToca] = useState(() => queToca(leerMiDiaEnCache(estudianteId)?.datos));
  useEffect(() => {
    let vivo = true;
    setToca(queToca(leerMiDiaEnCache(estudianteId)?.datos));
    miDia(estudianteId, cartillaId)
      .then((res) => vivo && setToca(queToca(res.datos)))
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, [estudianteId, cartillaId]);
  return toca;
}

export function FranjaUniforme({ toca, elegida, onClick }: { toca: UniformeQueToca | null; elegida: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`casa__midia${elegida ? ' casa__tarjeta--seleccionada' : ''}`} onClick={onClick}>
      <span className="casa__midia-ico" aria-hidden="true">
        {toca ? <UniformeSvg tipo={toca.tipo} tamano={56} /> : <CalendarDots size={40} weight="duotone" />}
      </span>
      <span className="casa__midia-txt">
        <span className="casa__midia-cuando">{toca ? toca.cuando : 'Mi día'}</span>
        <span className="casa__midia-nombre">{toca ? toca.nombre : 'Uniforme y horario'}</span>
      </span>
      <CaretRight size={24} weight="bold" aria-hidden="true" />
    </button>
  );
}
