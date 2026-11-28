// Botones redondos del mapa del niño: cambiar de materia y abrir la tarea de esta materia.
// Se cargan aparte (solo los ven los niños con varias materias o con tarea), para que la
// primera carga siga liviana.
import './botones-mapa.css';
import { IconoExtra } from './IconoExtra';

export function BotonesMapa({ materias, tareaEnOtra, tareaIcono, alMaterias, alTarea }: { materias: boolean; tareaEnOtra: boolean; tareaIcono?: string; alMaterias: () => void; alTarea: () => void }) {
  return (
    <>
      {materias && (
        <button type="button" className="boton-mapa boton-mapa--materias" aria-label="Cambiar de materia" onClick={alMaterias}>
          <span>
            <IconoExtra nombre="materias" tam={30} />
            {tareaEnOtra && <i className="boton-mapa__punto" />}
          </span>
        </button>
      )}
      {tareaIcono !== undefined && (
        <button type="button" className="boton-mapa boton-mapa--tarea" style={materias ? undefined : { top: 'max(8px, env(safe-area-inset-top))' }} aria-label="Tarea" onClick={alTarea}>
          <span>
            <img src={tareaIcono} alt="" width="40" height="40" draggable={false} />
            <i className="boton-mapa__mochila">
              <IconoExtra nombre="mochila" tam={18} />
            </i>
          </span>
        </button>
      )}
    </>
  );
}
