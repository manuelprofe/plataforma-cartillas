// Calcomanías: reemplazan las estrellas de la tesis (biblia de Cuaderno Vivo, 24 nov 2026).
// Cada conducta da una calcomanía con su propio dibujo; se cuentan por tipo, sin puntos.
// Son de la plataforma, no de una cartilla: viven en public/calcomanias/.
import { useEffect, useState } from 'react';
import { Eye, Flag, HandWaving, Medal, Sparkle, SpeakerHigh, UsersThree } from '@phosphor-icons/react';
import type { Conducta } from './progreso';

type Tipo = Exclude<Conducta, 'anterior'>;

export const CALCOMANIAS: Record<Tipo, { nombre: string; dibujo: string }> = {
  participar: { nombre: 'Mano levantada', dibujo: 'participar' },
  completar: { nombre: 'Bandera', dibujo: 'completar' },
  pronunciar: { nombre: 'Lo dije en voz alta', dibujo: 'pronunciar' },
  colaborar: { nombre: 'Trabajo en equipo', dibujo: 'colaborar' },
  mejorar: { nombre: 'Goma: corregí y mejoré', dibujo: 'mejorar' },
  autoevaluar: { nombre: 'Espejo: pensé en lo que aprendí', dibujo: 'autoevaluar' },
  buen_companero: { nombre: 'Buen compañero', dibujo: 'colaborar' },
  superacion: { nombre: 'Superación', dibujo: 'mejorar' },
};

export const imagenCalcomania = (tipo: Conducta) =>
  `${import.meta.env.BASE_URL}calcomanias/${CALCOMANIAS[tipo === 'anterior' ? 'completar' : tipo].dibujo}.webp`;

function RespaldoCalcomania({ tipo, alto, className }: { tipo: Conducta; alto: number; className?: string }) {
  const props = { size: alto, weight: 'duotone' as const, 'aria-hidden': true as const, className: className ?? 'calcomania' };
  switch (tipo) {
    case 'participar':
      return <HandWaving {...props} />;
    case 'completar':
      return <Flag {...props} />;
    case 'pronunciar':
      return <SpeakerHigh {...props} />;
    case 'colaborar':
    case 'buen_companero':
      return <UsersThree {...props} />;
    case 'mejorar':
    case 'superacion':
      return <Sparkle {...props} />;
    case 'autoevaluar':
      return <Eye {...props} />;
    default:
      return <Medal {...props} />;
  }
}

/** Dibujo de una calcomanía. Sin `tipo`, la de terminar misión, que representa a todas. */
export function Calcomania({ tipo = 'completar', alto = 32, className }: { tipo?: Conducta; alto?: number; className?: string }) {
  const [rota, setRota] = useState(false);
  useEffect(() => {
    setRota(false);
  }, [tipo]);
  if (rota) return <RespaldoCalcomania tipo={tipo} alto={alto} className={className} />;
  return (
    <img
      className={className ?? 'calcomania'}
      src={imagenCalcomania(tipo)}
      alt=""
      height={alto}
      style={{ height: alto, width: 'auto' }}
      draggable={false}
      onError={() => setRota(true)}
    />
  );
}
