// Piezas de las pantallas del docente, con el estilo del pensum que aprobó Manuel: título liviano y cuadros
// grandes con un ícono de línea y una palabra. La guía está en la skill «pantallas-cuaderno-de-goma».
import type { ReactNode } from 'react';
import './ciclo.css';
import { Enlace } from './base';
import type { GrupoDoc } from './docente';
import { colorDeGrupo, elegirGrupo, type ColorGrupo } from './grupoElegido';
import { Icono, type NombreIcono } from './Icono';

export function PuntoGrupo({ color }: { color: ColorGrupo }) {
  return <span className="grupo-punto" data-grupo-color={color} aria-hidden="true" />;
}

export function Titulo({ titulo, sobre, volver, fin }: { titulo: string; sobre?: ReactNode; volver?: { ruta: string; etiqueta: string }; fin?: ReactNode }) {
  return (
    <header className="titulo">
      {volver && (
        <Enlace ruta={volver.ruta} className="titulo__volver" nombre={`Volver a ${volver.etiqueta}`}>
          <Icono nombre="volver" tam={26} />
        </Enlace>
      )}
      <div className="titulo__texto">
        {sobre && <p className="titulo__sobre">{sobre}</p>}
        <h1>{titulo}</h1>
      </div>
      {fin}
    </header>
  );
}

export function Cuadros({ nombre, children, seis = false }: { nombre: string; children: ReactNode; seis?: boolean }) {
  return (
    <nav className={seis ? 'cuadros cuadros--seis' : 'cuadros'} aria-label={nombre}>
      {children}
    </nav>
  );
}

export function Cuadro({
  icono,
  titulo,
  detalle,
  ruta,
  alTocar,
  solo,
}: {
  icono: NombreIcono;
  titulo: string;
  detalle?: string;
  ruta?: string;
  alTocar?: () => void;
  solo?: 'celular' | 'computador';
}) {
  const dentro = (
    <>
      <span className="cuadro__disco" aria-hidden="true">
        <Icono nombre={icono} tam={60} />
      </span>
      <span className="cuadro__titulo">{titulo}</span>
      {detalle && <span className="cuadro__detalle">{detalle}</span>}
    </>
  );
  const clase = solo ? `cuadro cuadro--${solo}` : 'cuadro';
  return ruta ? (
    <Enlace ruta={ruta} className={clase}>
      {dentro}
    </Enlace>
  ) : (
    <button type="button" className={clase} onClick={alTocar}>
      {dentro}
    </button>
  );
}

/** Elegir con cuál grupo se trabaja; con un solo grupo no aparece. */
export function ElegirGrupo({ grupos, actual }: { grupos: GrupoDoc[]; actual: GrupoDoc | null }) {
  if (grupos.length < 2) return null;
  return (
    <div className="ciclo-grupos" role="group" aria-label="Elegir grupo activo">
      {grupos.map((g) => (
        <button key={g.id} type="button" className="hoy-chip" aria-pressed={actual?.id === g.id} onClick={() => elegirGrupo(g)}>
          <PuntoGrupo color={colorDeGrupo(g.id, grupos)} />
          <span>{g.nombre}</span>
        </button>
      ))}
    </div>
  );
}
