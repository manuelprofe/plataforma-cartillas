// Dibujos SVG simples para los tres tipos de uniforme escolar (ficha docs/fichas/mi-dia-y-buzon.md).
// Livianos, sin archivos externos y claros tanto para el docente como para familias y niños.

export type TipoUniforme = 'diario' | 'educacion-fisica' | 'gala';

export interface InfoUniforme {
  id: TipoUniforme;
  nombre: string;
  corto: string;
  descripcion: string;
}

export const UNIFORMES: readonly InfoUniforme[] = [
  {
    id: 'diario',
    nombre: 'Uniforme de diario',
    corto: 'Diario',
    descripcion: 'Camisa o polo escolar con pantalón o falda azul oscuro',
  },
  {
    id: 'educacion-fisica',
    nombre: 'Educación física',
    corto: 'Ed. física',
    descripcion: 'Camiseta deportiva y sudadera cómoda para moverse',
  },
  {
    id: 'gala',
    nombre: 'Uniforme de gala',
    corto: 'Gala',
    descripcion: 'Camisa blanca con corbata y chaleco o chaqueta formal',
  },
];

export const infoUniforme = (tipo: TipoUniforme): InfoUniforme =>
  UNIFORMES.find((u) => u.id === tipo) ?? UNIFORMES[0];

/** Dibujo SVG de un uniforme escolar. */
export function UniformeSvg({
  tipo,
  tamano = 56,
  className,
}: {
  tipo: TipoUniforme;
  tamano?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={tamano}
      height={tamano}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-uniforme={tipo}
    >
      {tipo === 'diario' && (
        <>
          {/* Polo / camisa escolar blanca con cuello azul y escudo */}
          <path
            d="M22 10 L11 16 L7 28 L16 31 L19 24 L19 42 L45 42 L45 24 L48 31 L57 28 L53 16 L42 10 L37 14 C34 16 30 16 27 14 Z"
            fill="#ffffff"
            stroke="#1f3866"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Cuello de polo */}
          <path
            d="M22 10 L29 19 L32 15 L35 19 L42 10"
            fill="#d9e7fa"
            stroke="#1f3866"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Botones */}
          <line x1="32" y1="15" x2="32" y2="27" stroke="#1f3866" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="32" cy="20" r="1.3" fill="#1f3866" />
          <circle cx="32" cy="24.5" r="1.3" fill="#1f3866" />
          {/* Bolsillo con pequeño escudo */}
          <rect x="36" y="22" width="6" height="6.5" rx="1.5" fill="#e8edf4" stroke="#1f3866" strokeWidth="1.5" />
          {/* Pantalón / falda azul oscuro */}
          <path
            d="M19 42 L45 42 L47 57 L35 57 L32 48 L29 57 L17 57 Z"
            fill="#28467a"
            stroke="#1f3866"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </>
      )}

      {tipo === 'educacion-fisica' && (
        <>
          {/* Camiseta deportiva con franjas de color */}
          <path
            d="M22 10 L10 16 L6 28 L15 31 L18 24 L18 40 L46 40 L46 24 L49 31 L58 28 L54 16 L42 10 C38 15 26 15 22 10 Z"
            fill="#2b6cb0"
            stroke="#1a365d"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Franja deportiva amarilla en el pecho */}
          <path d="M18 23 H46 V29 H18 Z" fill="#f4c443" />
          {/* Franja blanca fina */}
          <path d="M18 29 H46 V32 H18 Z" fill="#ffffff" />
          {/* Cuello redondo deportivo */}
          <path d="M23 10 C27 16 37 16 41 10" stroke="#f4c443" strokeWidth="2.4" strokeLinecap="round" />
          {/* Sudadera deportiva con rayas laterales */}
          <path
            d="M19 40 L45 40 L48 58 L35 58 L32 47 L29 58 L16 58 Z"
            fill="#1f3866"
            stroke="#1a365d"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <line x1="21.5" y1="42" x2="19.5" y2="56" stroke="#f4c443" strokeWidth="2" strokeLinecap="round" />
          <line x1="42.5" y1="42" x2="44.5" y2="56" stroke="#f4c443" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {tipo === 'gala' && (
        <>
          {/* Camisa blanca formal y chaqueta/chaleco de gala */}
          <path
            d="M22 10 L11 16 L7 31 L15 34 L18 24 L18 43 L46 43 L46 24 L49 34 L57 31 L53 16 L42 10 Z"
            fill="#1f3866"
            stroke="#132445"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Triángulo de camisa blanca */}
          <path d="M24 10 L32 29 L40 10 Z" fill="#ffffff" stroke="#132445" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Corbata vinotinto */}
          <path d="M30 12 L34 12 L33.2 16 L35 26 L32 29 L29 26 L30.8 16 Z" fill="#b23c5e" />
          {/* Solapas y botón dorado */}
          <path d="M22 11 L26 24 L31 28" stroke="#d9e7fa" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M42 11 L38 24 L33 28" stroke="#d9e7fa" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="32" cy="34" r="1.8" fill="#f4c443" />
          <circle cx="32" cy="39" r="1.8" fill="#f4c443" />
          {/* Insignia dorada de gala */}
          <circle cx="40" cy="24" r="2.5" fill="#f4c443" />
          {/* Pantalón / falda formal */}
          <path
            d="M19 43 L45 43 L46 58 L35 58 L32 49 L29 58 L18 58 Z"
            fill="#1b2233"
            stroke="#132445"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
