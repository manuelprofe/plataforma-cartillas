// Portada de una cartilla, como un libro: lomo, esquinas redondeadas, el personaje de la materia y el grado en grande.
import { claveMateria } from './base';
import { dibujo, personajeDeMateria } from '../marca';
import './portada.css';

export interface DatosPortada {
  id: string;
  materia: string;
  gradoNombre: string;
  guia?: string;
  unidades?: number;
}

export function PortadaCartilla({ datos, activa, alTocar }: { datos: DatosPortada; activa?: boolean; alTocar?: () => void }) {
  const clave = claveMateria(datos.materia);
  return (
    <button
      type="button"
      className={`portada${activa ? ' portada--activa' : ''}`}
      data-materia={clave}
      aria-pressed={Boolean(activa)}
      aria-label={`${datos.materia}, ${datos.gradoNombre}`}
      onClick={alTocar}
    >
      <span className="portada__libro">
        <span className="portada__lomo" aria-hidden="true" />
        <span className="portada__cara">
          <span className="portada__materia">{datos.materia}</span>
          <img className="portada__personaje" src={dibujo(personajeDeMateria(datos.materia))} alt="" width="84" height="84" loading="lazy" />
          <span className={`portada__grado${datos.gradoNombre.length > 4 ? ' portada__grado--largo' : ''}`}>{datos.gradoNombre}</span>
          <span className="portada__marca">El Cuaderno de Goma</span>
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
