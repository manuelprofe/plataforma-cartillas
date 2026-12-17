// Portada de una cartilla, como un libro: lomo, esquinas redondeadas, el personaje de la materia y el grado en grande.
import { claveMateria } from './base';
import { MARCA } from '../marca';
import './portada.css';

export interface DatosPortada {
  id: string;
  materia: string;
  gradoNombre: string;
  guia?: string;
  unidades?: number;
}

/** Cada grado tiene su color, igual en todas las materias: así se reconoce el grado de un vistazo. */
const COLOR_GRADO = ['#e0457b', '#12a594', '#e2b100', '#2fa84f', '#1a8fd1', '#7c4dd6'];
const gradoDe = (d: DatosPortada) => Math.max(0, Math.min(5, Number(/-(\d)$/.exec(d.id)?.[1] ?? 0)));

export function PortadaCartilla({ datos, activa, alTocar }: { datos: DatosPortada; activa?: boolean; alTocar?: () => void }) {
  const clave = claveMateria(datos.materia);
  const colorGrado = COLOR_GRADO[gradoDe(datos)];
  return (
    <button
      type="button"
      className={`portada${activa ? ' portada--activa' : ''}`}
      data-materia={clave}
      style={{ ['--grado-color' as string]: colorGrado }}
      aria-pressed={Boolean(activa)}
      aria-label={`${datos.materia}, ${datos.gradoNombre}`}
      onClick={alTocar}
    >
      <span className="portada__libro">
        <span className="portada__lomo" aria-hidden="true" />
        <span className="portada__cinta" aria-hidden="true" />
        <span className="portada__cara" style={{ backgroundImage: `url(${MARCA}portadas/${clave}.webp)` }}>
          <span className={`portada__grado${datos.gradoNombre.length > 4 ? ' portada__grado--largo' : ''}`}>{datos.gradoNombre}</span>
        </span>
        <span className="portada__hojas" aria-hidden="true" />
      </span>
      {datos.unidades ? <span className="portada__pie">{datos.unidades} unidades</span> : null}
    </button>
  );
}

export function EstantePortadas({ children }: { children: React.ReactNode }) {
  return <div className="estante-portadas" role="group" aria-label="Cartillas">{children}</div>;
}
