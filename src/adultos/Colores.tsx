// Elegir los colores y el modo día o noche. Se guarda en el aparato y no toca la hoja impresa.
import { OPCIONES, ponerColor, ponerModo, useGusto, type ClaveColor, type Modo } from './apariencia';
import { useTitulo } from './comun';
import { Titulo } from './Cuadros';
import { Icono, type NombreIcono } from './Icono';

const MODOS: { modo: Modo; icono: NombreIcono; nombre: string }[] = [
  { modo: 'dia', icono: 'sol', nombre: 'Día' },
  { modo: 'noche', icono: 'luna', nombre: 'Noche' },
  { modo: 'auto', icono: 'aparato', nombre: 'Automático' },
];

/** El sol o la luna de la barra: un toque cambia y ya. */
export function BotonNoche() {
  const { noche } = useGusto();
  return (
    <button type="button" className="barra__noche" aria-label={noche ? 'Pasar a modo día' : 'Pasar a modo noche'} onClick={() => ponerModo(noche ? 'dia' : 'noche')}>
      <Icono nombre={noche ? 'sol' : 'luna'} tam={26} />
    </button>
  );
}

export function ElegirColores() {
  const { modo, color, colegio } = useGusto();
  const muestras: { clave: ClaveColor; nombre: string; c1: string; c2: string }[] = [
    { clave: 'colegio', nombre: 'Mi colegio', c1: colegio?.[0] ?? OPCIONES.cielo.c1, c2: colegio?.[1] ?? OPCIONES.cielo.c2 },
    ...(Object.keys(OPCIONES) as (keyof typeof OPCIONES)[]).map((clave) => ({ clave, ...OPCIONES[clave] })),
  ];
  return (
    <div className="colores">
      <div className="colores__modos" role="group" aria-label="Día o noche">
        {MODOS.map((m) => (
          <button key={m.modo} type="button" className="colores__modo" aria-pressed={modo === m.modo} onClick={() => ponerModo(m.modo)}>
            <Icono nombre={m.icono} tam={34} />
            {m.nombre}
          </button>
        ))}
      </div>
      <div className="colores__muestras" role="group" aria-label="Colores">
        {muestras.map((m) => (
          <button key={m.clave} type="button" className="colores__muestra" aria-pressed={color === m.clave} onClick={() => ponerColor(m.clave)}>
            <span className="colores__puntos" aria-hidden="true">
              <span style={{ background: m.c1 }} />
              <span style={{ background: m.c2 }} />
            </span>
            {m.nombre}
          </button>
        ))}
      </div>
      {color === 'colegio' && !colegio && <p className="sec">Su colegio todavía no ha puesto sus colores, y el coordinador los elige en Cuenta.</p>}
    </div>
  );
}

export function PaginaColores() {
  useTitulo('Colores');
  return (
    <>
      <Titulo titulo="Colores" volver={{ ruta: '/docente/mas', etiqueta: 'Más' }} />
      <ElegirColores />
    </>
  );
}
