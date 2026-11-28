// Puerta de materias (`/materias`): el niño cuyo grupo tiene varias cartillas (matemáticas,
// español, inglés) elige con cuál jugar. Una tarjeta grande por materia con su guía; tocarla
// dice el nombre de la materia y entra. Si el docente dejó tarea en una materia, su tarjeta
// lleva la mochila. Los nombres y los dibujos salen del índice de cartillas, no del código.
import { useEffect, useRef, useState } from 'react';
import { decir, sonar } from '../audio';
import { cargarMaterias, rutaCartilla, type MateriaIndice } from '../cartillas';
import { Globo, type Paquete } from './comun';
import './entrada.css';
import './puerta.css';
import { IconoExtra } from './IconoExtra';

const MS_ELEGIR = 420;

interface Props {
  paquete: Paquete;
  /** Ids de las cartillas entre las que elige, la de su grupo primero. */
  materias: string[];
  /** La que está jugando ahora (se marca). */
  actual?: string;
  /** Cuántas tareas pendientes hay en cada cartilla. */
  tareas: Record<string, number>;
  voz: string;
  onElegir: (cartilla: string) => void;
}

export function Puerta({ paquete, materias, actual, tareas, voz, onElegir }: Props) {
  const [indice, setIndice] = useState<MateriaIndice[] | null>(null);
  const [elegida, setElegida] = useState<string | null>(null);
  const espera = useRef<number | undefined>(undefined);
  useEffect(() => {
    paquete.hablar('entrada-materia');
    cargarMaterias()
      .then(setIndice)
      .catch(() => setIndice([]));
    return () => clearTimeout(espera.current);
    // Solo al entrar a la pantalla.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const elegir = (id: string, nombre: string) => {
    if (elegida) return;
    sonar('toque');
    if (nombre) decir(nombre, voz);
    setElegida(id);
    espera.current = window.setTimeout(() => onElegir(id), MS_ELEGIR);
  };

  return (
    <main className="nino nino--puerta">
      <Globo paquete={paquete} clave="entrada-materia" />
      <div className={`elegir-materia${elegida ? ' elegir-materia--eligiendo' : ''}`} aria-busy={!indice}>
        {indice &&
          materias.map((id) => {
            const m = indice.find((x) => x.id === id);
            const n = tareas[id] ?? 0;
            const nombre = m?.materia ?? '';
            return (
              <button key={id} type="button" className={`materia${elegida === id ? ' materia--elegida' : ''}${actual === id ? ' materia--actual' : ''}`} aria-label={nombre || undefined} onClick={() => elegir(id, nombre)}>
                {m?.portada && <img className="materia__guia" src={rutaCartilla(id) + m.portada} alt="" width="112" height="105" draggable={false} />}
                <span className="materia__nombre">{nombre}</span>
                {n > 0 && (
                  <span className="materia__tarea" aria-label="Tarea">
                    <IconoExtra nombre="mochila" tam={26} />
                    {n > 1 && <b>{n}</b>}
                  </span>
                )}
              </button>
            );
          })}
      </div>
    </main>
  );
}
