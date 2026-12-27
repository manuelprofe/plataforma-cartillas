import { useSyncExternalStore } from 'react';
import { alMarcar, leerMarca } from './marca';
import './palabra-que-suena.css';

/** El texto tal cual y, mientras se oye despacio, con las letras que están sonando marcadas. */
export function PalabraQueSuena({ texto }: { texto: string }) {
  const m = useSyncExternalStore(alMarcar, leerMarca);
  // Una pregunta puede decirse por pedazos (unos en español y otros en inglés): se busca dónde va el que suena.
  // Lo que va en el otro idioma está entre comillas: primero ahí, para que «a» no se marque dentro de otra palabra.
  const [todo, pedazo] = [texto.toLowerCase(), m?.texto.toLowerCase() ?? ''];
  const inicio = !m ? -1 : todo.includes(`«${pedazo}»`) ? todo.indexOf(`«${pedazo}»`) + 1 : todo.indexOf(pedazo);
  if (!m || inicio < 0) return <>{texto}</>;
  const [desde, hasta] = [inicio + m.desde, inicio + m.hasta];
  // El lector de pantalla no repite la palabra con cada letra que se marca.
  return (
    <span aria-live="off">
      {texto.slice(0, desde)}
      <mark className="suena-ahora">{texto.slice(desde, hasta)}</mark>
      {texto.slice(hasta)}
    </span>
  );
}
