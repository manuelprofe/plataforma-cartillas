// Las dos puertas del repaso: el telón (/proyectar/:tema/repaso) y el niño (/repasar/:cartilla/:tema).
import { useEffect, useMemo, useState } from 'react';
import { esIdCartilla } from '../cartillas';
import { Boton, Hueco } from '../adultos/base';
import { Cargando, SinRed, Telon } from '../proyectar/Telon';
import { marcarVista } from '../progreso';
import { cargarRepaso, vistaRepaso, type Repaso as Datos } from './datos';
import { Repaso, type MarcoProps } from './Repaso';

function useRepaso(cartilla: string, tema: string) {
  const [estado, setEstado] = useState<{ datos?: Datos | null; error?: boolean }>({});
  useEffect(() => {
    let vivo = true;
    setEstado({});
    cargarRepaso(cartilla, tema).then(
      (datos) => vivo && setEstado({ datos }),
      () => vivo && setEstado({ error: true }),
    );
    return () => {
      vivo = false;
    };
  }, [cartilla, tema]);
  return estado;
}

export function RepasoTelon({ cartilla, etiqueta, tema }: { cartilla: string; etiqueta: string; tema: string }) {
  const { datos, error } = useRepaso(cartilla, tema);
  const menu = `/proyectar/${encodeURIComponent(tema)}`;
  const marco = useMemo(() => {
    const atras = { ruta: menu, etiqueta: 'Menú del tema' };
    return ({ alTecla, children }: MarcoProps) => (
      <Telon titulo="Repaso" sub={[etiqueta, datos?.nombre].filter(Boolean).join(' · ')} atras={atras} alTecla={alTecla}>
        {children}
      </Telon>
    );
  }, [menu, etiqueta, datos?.nombre]);
  if (datos) return <Repaso datos={datos} cartilla={cartilla} marco={marco} resumenGrupo salida={<Boton ruta={menu}>Menú del tema</Boton>} />;
  return (
    <Telon titulo="Repaso" sub={etiqueta} atras={{ ruta: menu, etiqueta: 'Menú del tema' }}>
      {error ? (
        <SinRed />
      ) : datos === null ? (
        <main className="telon__cuerpo">
          <Hueco titulo="Aquí irá el repaso de este tema" />
        </main>
      ) : (
        <Cargando />
      )}
    </Telon>
  );
}

const MarcoNino = ({ children }: MarcoProps) => <div className="telon rep-nino">{children}</div>;

/** Si llegó desde «Lo que aprendo», vuelve ahí mismo, a su materia y su periodo. */
const volver = () => {
  const de = new URLSearchParams(location.search).get('de');
  return de && /^[a-z]+-\d\.\d$/.test(de) ? `/familia?aprendo=${de}` : '/familia?aprendo=1';
};

export function RepasoNino({ cartilla, tema }: { cartilla: string; tema: string }) {
  const valida = esIdCartilla(cartilla);
  const { datos, error } = useRepaso(valida ? cartilla : '', tema);
  const salir = (
    <a className="rep__btn" href={volver()}>
      Salir
    </a>
  );
  if (datos) return <Repaso datos={datos} cartilla={cartilla} marco={MarcoNino} alTerminar={() => marcarVista(vistaRepaso(cartilla, tema))} salida={salir} cerrar={volver()} />;
  return (
    <div className="telon rep-nino">
      {error ? (
        <SinRed />
      ) : datos === null ? (
        <main className="telon__cuerpo">
          <Hueco titulo="Aquí irá este repaso" />
          {salir}
        </main>
      ) : (
        <Cargando />
      )}
    </div>
  );
}
