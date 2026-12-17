// Tarjeta de un solo aviso: Aplicar, Ignorar o no volver a mostrarlo.
import { useState } from 'react';
import { avisoActivo, avisoAplicado, avisoIgnorado, avisoNunca, type Aviso, type ReglaAviso } from './avisos';
import { Boton } from './base';
import { Icono } from './Icono';

/** Recibe los avisos en orden de importancia (los que no aplican, como false) y muestra el primero activo. */
export function AvisoUtil({ avisos }: { avisos: (Aviso | false | null | undefined)[] }) {
  const [vistos, setVistos] = useState<ReglaAviso[]>([]);
  // Al responder uno no salta otro detrás: en esta visita ya se usó el turno.
  if (vistos.length) return null;
  const aviso = avisos.find((a): a is Aviso => Boolean(a) && avisoActivo((a as Aviso).regla));
  if (!aviso) return null;
  const responder = (f: (r: ReglaAviso) => void) => {
    f(aviso.regla);
    setVistos([aviso.regla]);
  };
  return (
    <aside className="aviso-util no-imprimir" role="note" data-regla={aviso.regla}>
      <p className="aviso-util__texto">
        <Icono nombre="estrella" />
        {aviso.texto}
      </p>
      <div className="aviso-util__botones">
        <Boton variante="primario" onClick={() => { responder(avisoAplicado); aviso.aplicar(); }}>
          {aviso.boton}
        </Boton>
        <Boton onClick={() => responder(avisoIgnorado)}>Ignorar</Boton>
        <Boton variante="texto" onClick={() => responder(avisoNunca)}>No volver a mostrar</Boton>
      </div>
    </aside>
  );
}
