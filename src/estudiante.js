import { jsx as _jsx } from "react/jsx-runtime";
// Paquete del niño: el juego de siempre, con sus estilos. La sala de juegos del docente
// (/jugar/…) usa las mismas plantillas y estilos, sin mapa ni perfiles.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './estilos.css';
import { App } from './App';
import { Jugar } from './sala/Jugar';
export function montar(raiz) {
    const sala = location.pathname.startsWith('/jugar/');
    createRoot(raiz).render(_jsx(StrictMode, { children: sala ? _jsx(Jugar, { ruta: location.pathname }) : _jsx(App, {}) }));
}
