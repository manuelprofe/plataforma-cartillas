// Aviso claro y visible para registros docentes guardados sin internet (asistencia y notas).
// Escucha navigator.onLine y los eventos online/offline, muestra cuántos registros faltan por subir,
// explica que se enviarán solos al volver la señal y ofrece el botón «Subir ahora» desactivado sin red.
import { useState, useSyncExternalStore } from 'react';
import { Boton } from './base';
import { Icono } from './Icono';
import { subirRegistro } from './registro';

function suscribirConexion(cambio: () => void): () => void {
  window.addEventListener('online', cambio);
  window.addEventListener('offline', cambio);
  return () => {
    window.removeEventListener('online', cambio);
    window.removeEventListener('offline', cambio);
  };
}

function leerEnLinea(): boolean {
  return typeof navigator === 'undefined' ? true : navigator.onLine;
}

export function useEnLineaRegistro(): boolean {
  return useSyncExternalStore(suscribirConexion, leerEnLinea, () => true);
}

export function AvisoColaRegistro({
  tipo,
  cantidad,
  ocultar = false,
  alSubir,
}: {
  tipo: 'asistencia' | 'notas';
  cantidad: number;
  ocultar?: boolean;
  alSubir?: () => void;
}) {
  const enLinea = useEnLineaRegistro();
  const [subiendo, setSubiendo] = useState(false);

  if (ocultar || cantidad <= 0) return null;

  const esNotas = tipo === 'notas';
  const sujeto = esNotas
    ? cantidad === 1
      ? '1 planilla de notas guardada'
      : `${cantidad} planillas de notas guardadas`
    : cantidad === 1
      ? '1 registro de asistencia guardado'
      : `${cantidad} registros de asistencia guardados`;
  const verboEnvio = esNotas
    ? cantidad === 1
      ? 'se enviará sola'
      : 'se enviarán solas'
    : cantidad === 1
      ? 'se enviará solo'
      : 'se enviarán solos';
  const pronombre = esNotas
    ? cantidad === 1
      ? 'enviarla'
      : 'enviarlas'
    : cantidad === 1
      ? 'enviarlo'
      : 'enviarlos';

  const intentarSubir = async () => {
    if (!enLinea || subiendo) return;
    setSubiendo(true);
    try {
      await subirRegistro();
      alSubir?.();
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <div className="aviso-cola no-imprimir" role="status" aria-live="polite">
      <span className="aviso-cola__ico" aria-hidden="true">
        <Icono nombre={enLinea ? 'subir' : 'sinRed'} tam={24} />
      </span>
      <div className="aviso-cola__cuerpo">
        <div className="aviso-cola__cabeza">
          <strong className="aviso-cola__titulo">Guardado en este celular, falta subir</strong>
          <span className="aviso-cola__cuenta">
            {cantidad} {cantidad === 1 ? 'pendiente' : 'pendientes'}
          </span>
        </div>
        <p className="aviso-cola__texto">
          Tiene {sujeto} en este celular y {verboEnvio} en cuanto vuelva la señal
          {enLinea
            ? `, aunque ya tiene conexión y puede ${pronombre} de una vez si prefiere.`
            : ', mientras tanto el botón quedará desactivado hasta que recupere la conexión.'}
        </p>
      </div>
      <div className="aviso-cola__accion">
        <Boton
          variante="secundario"
          icono="subir"
          disabled={!enLinea || subiendo}
          onClick={() => void intentarSubir()}
        >
          {subiendo ? 'Subiendo…' : 'Subir ahora'}
        </Boton>
      </div>
    </div>
  );
}
