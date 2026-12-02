// Botones redondos del mapa del niño: cambiar de materia, abrir la tarea de esta materia y
// escuchar las canciones. Se cargan aparte (solo los ven los niños con varias materias, con tarea
// o con canciones en su cartilla), para que la primera carga siga liviana. Van en columna a la
// derecha, debajo del botón de cambiar de jugador, en el orden en que aparecen.
import './botones-mapa.css';
import { IconoExtra } from './IconoExtra';

interface Props {
  materias: boolean;
  tareaEnOtra: boolean;
  tareaIcono?: string;
  canciones?: boolean;
  alMaterias: () => void;
  alTarea: () => void;
  alCanciones?: () => void;
}

const fila = (n: number) => ({ top: `calc(max(8px, env(safe-area-inset-top)) + ${n * 76}px)` });

export function BotonesMapa({ materias, tareaEnOtra, tareaIcono, canciones, alMaterias, alTarea, alCanciones }: Props) {
  let n = 0;
  return (
    <>
      {materias && (
        <button type="button" className="boton-mapa boton-mapa--materias" style={fila(n++)} aria-label="Cambiar de materia" onClick={alMaterias}>
          <span>
            <IconoExtra nombre="materias" tam={30} />
            {tareaEnOtra && <i className="boton-mapa__punto" />}
          </span>
        </button>
      )}
      {tareaIcono !== undefined && (
        <button type="button" className="boton-mapa boton-mapa--tarea" style={fila(n++)} aria-label="Tarea" onClick={alTarea}>
          <span>
            <img src={tareaIcono} alt="" width="40" height="40" draggable={false} />
            <i className="boton-mapa__mochila">
              <IconoExtra nombre="mochila" tam={18} />
            </i>
          </span>
        </button>
      )}
      {canciones && alCanciones && (
        <button type="button" className="boton-mapa boton-mapa--canciones" style={fila(n++)} aria-label="Canciones" onClick={alCanciones}>
          <span>
            <IconoExtra nombre="nota" tam={30} />
          </span>
        </button>
      )}
    </>
  );
}
