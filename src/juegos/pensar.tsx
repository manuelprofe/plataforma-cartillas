// Tiempo para pensar: al abrirse cada pregunta, la pregunta queda a la vista y las respuestas esperan unos
// segundos. En Transición son 5 y van bajando con el grado (5, 4, 4, 3, 3, 2). Quien ya sabe, toca "Ya sé".
import { useEffect, useState } from 'react';
import { cartillaActual } from '../progreso';
import './pensar.css';

const SEGUNDOS_POR_GRADO = [5, 4, 4, 3, 3, 2];

export function segundosParaPensar(): number {
  const g = Number(cartillaActual().split('-').pop());
  return SEGUNDOS_POR_GRADO[Number.isFinite(g) ? Math.min(Math.max(g, 0), 5) : 0];
}

/** `pensando` es verdadero mientras corre la cuenta; cambia `clave` con cada pregunta nueva. */
export function usePensar(clave: unknown) {
  const [total] = useState(segundosParaPensar);
  const [restante, setRestante] = useState(total);
  useEffect(() => {
    setRestante(total);
    const t = window.setInterval(() => setRestante((r) => (r <= 1 ? (window.clearInterval(t), 0) : r - 1)), 1000);
    return () => window.clearInterval(t);
  }, [clave, total]);
  return { pensando: restante > 0, restante, total, saltar: () => setRestante(0) };
}

export function CuentaPensar({ p }: { p: ReturnType<typeof usePensar> }) {
  if (!p.pensando) return null;
  return (
    <div className="pensar" role="status" aria-live="polite">
      <span className="pensar__aro" style={{ ['--dur' as string]: `${p.total}s` }} key={p.total}>
        <b>{p.restante}</b>
      </span>
      <span className="pensar__txt">¡Piensa!</span>
      <button type="button" className="pensar__ya" onClick={p.saltar}>Ya sé</button>
    </div>
  );
}
