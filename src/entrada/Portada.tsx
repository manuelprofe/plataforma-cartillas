// Portada de un aparato nuevo: los mapas de los cuatro periodos pasan despacio al fondo, Goma
// saluda y hay dos puertas, "Soy estudiante" y "Soy profe o coordinador". Sin movimiento si el
// aparato pide menos movimiento (portada.css).
import { Accion, type Paquete } from './comun';
import './portada.css';

export function Portada({ paquete, onEstudiante, onAdulto }: { paquete: Paquete; onEstudiante: () => void; onAdulto: () => void }) {
  return (
    <main className="portada">
      {/* Al fondo pasan despacio los mapas de los cuatro periodos: barrio, valle, bosque y páramo. */}
      <div className="portada__fondo" aria-hidden="true">
        <div className="portada__cinta">
          {[1, 2, 3, 4, 1, 2, 3, 4].map((n, i) => (
            <img key={i} src={`/portada/mapa-${n}.webp`} alt="" width="540" height="675" decoding="async" draggable={false} onLoad={(e) => e.currentTarget.classList.add('es-lista')} />
          ))}
        </div>
        <div className="portada__velo" />
      </div>

      <div className="portada__contenido">
        <img className="portada__goma" src={paquete.base + paquete.lumi} alt="" width="280" height="263" draggable={false} />
        <h1 className="portada__titulo">{paquete.titulo}</h1>
        <p className="portada__lema">Cartillas vivas de matemáticas, español e inglés, de transición a quinto.</p>
        <div className="portada__puertas">
          <Accion icono="jugar" tipo="jugar" className="soy-estudiante" onClick={onEstudiante}>
            Soy estudiante
          </Accion>
          <Accion icono="profe" tipo="tarjeta" className="soy-adulto" onClick={onAdulto}>
            Soy profe o coordinador
          </Accion>
        </div>
      </div>
    </main>
  );
}
