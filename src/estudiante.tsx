// Paquete del niño: el juego de siempre, con sus estilos. La sala de juegos del docente
// (/jugar/…) usa las mismas plantillas y estilos, sin mapa ni perfiles.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/andika/latin-400.css';
import '@fontsource/andika/latin-700.css';
import './estilos.css';
import { App } from './App';

export function montar(raiz: HTMLElement) {
  if (location.pathname.startsWith('/jugar/')) {
    void import('./sala/Jugar').then(({ Jugar }) => {
      createRoot(raiz).render(
        <StrictMode>
          <Jugar ruta={location.pathname} />
        </StrictMode>,
      );
    });
    return;
  }
  createRoot(raiz).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
