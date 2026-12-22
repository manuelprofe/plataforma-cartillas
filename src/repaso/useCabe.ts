import { useLayoutEffect, useRef } from 'react';

/**
 * Encoge el contenido (variable --z, que el CSS aplica a los hijos) hasta que quepa sin bajar ni salirse.
 * Se vuelve a medir cuando cambia `clave` o el tamaño de la pantalla.
 */
export function useCabe<T extends HTMLElement>(clave: string) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ajustar = () => {
      for (let z = 1; z >= 0.6; z -= 0.05) {
        el.style.setProperty('--z', z.toFixed(2));
        if (el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1) break;
      }
    };
    ajustar();
    // La letra del niño puede llegar después de la primera medida.
    document.fonts?.ready.then(ajustar, () => {});
    const mira = new ResizeObserver(ajustar);
    mira.observe(el);
    return () => mira.disconnect();
  }, [clave]);
  return ref;
}
