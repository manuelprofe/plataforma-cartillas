// Pestañas del cuaderno en el mapa de inglés: una por página abierta (cada periodo es una página).
// El niño vuelve a una página anterior tocando su pestaña; la que se ve sobresale.
import './pestanas.css';

interface Props {
  total: number;
  actual: number;
  onElegir: (k: number) => void;
}

export function PestanasPagina({ total, actual, onElegir }: Props) {
  return (
    <nav className="pestanas" aria-label="Páginas del cuaderno">
      {Array.from({ length: total }, (_, k) => (
        <button
          key={k}
          type="button"
          className={`pestanas__una pestanas__una--${k + 1}${k === actual ? ' es-actual' : ''}`}
          aria-label={`Página ${k + 1}`}
          aria-current={k === actual ? 'page' : undefined}
          onClick={() => k !== actual && onElegir(k)}
        >
          {k + 1}
        </button>
      ))}
    </nav>
  );
}
