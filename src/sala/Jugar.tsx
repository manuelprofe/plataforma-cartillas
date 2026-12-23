// Juego corto (/jugar/<cartilla>/<juego>): una pregunta por pantalla, con el motor del repaso. El docente lo
// proyecta o lo prueba, y no guarda progreso; con ?nino=… lo juega el niño solo y al terminar guarda su avance.
import { useEffect, useMemo, useState } from 'react';
import type { Cartilla, Mision, Palabra } from '../tipos';
import { esIdCartilla, rutaCartilla } from '../cartillas';
import { callar, configurarVoz, decir } from '../audio';
import { Boton, Hueco } from '../adultos/base';
import { Cargando, SinRed, Telon } from '../proyectar/Telon';
import { juegoARepaso } from '../repaso/juegoARepaso';
import { Repaso, type Hablar, type MarcoProps } from '../repaso/Repaso';
import { fijarCartilla, INVITADO, perfilActivo, registrarMision } from '../progreso';
import { marcarTarea } from '../perfiles';
import { limpiarMisionEnCurso, rutaRegresoTareaHecha } from '../familia/puenteJuegos';
import type { ResultadoRepaso } from '../repaso/datos';
import { cargarJuegoPropio } from './propios';

const SALA = '/docente/juegos';

/** Con la voz grabada de la cartilla cuando existe; si no, la del aparato. */
const VOZ_CARTILLA: Hablar = {
  decir: ([primera, ...resto]) => primera && decir(primera[0], primera[1], resto.length ? () => VOZ_CARTILLA.decir(resto) : undefined),
  callar,
};

const MarcoNino = ({ children }: MarcoProps) => <div className="telon rep-nino">{children}</div>;

/** Adónde se vuelve: al tema que se estaba proyectando, a «Lo que aprendo» del niño o a la sala. */
function regreso(): { ruta: string; etiqueta: string; nino: boolean } {
  const de = new URLSearchParams(location.search).get('nino');
  if (de !== null) return { ruta: /^[a-z]+-\d\.\d$/.test(de) ? `/familia?aprendo=${de}` : '/familia', etiqueta: 'Salir', nino: true };
  try {
    const u = new URL(document.referrer);
    if (u.origin === location.origin && u.pathname.startsWith('/proyectar/')) return { ruta: u.pathname, etiqueta: 'Menú del tema', nino: false };
  } catch {
    // Se abrió directo.
  }
  return { ruta: SALA, etiqueta: 'Sala de juegos', nino: false };
}

export function Jugar({ cartillaId, juegoId }: { cartillaId: string; juegoId: string }) {
  const valida = esIdCartilla(cartillaId);
  const [cartilla, setCartilla] = useState<Cartilla | null>(null);
  const [fallo, setFallo] = useState(false);
  const [vuelve] = useState(regreso);

  useEffect(() => {
    if (!valida) return;
    let vigente = true;
    const base = rutaCartilla(cartillaId);
    fetch(`${base}cartilla.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((c: Cartilla) => {
        if (!vigente) return;
        configurarVoz(base, c.voz);
        setCartilla(c);
      })
      .catch(() => vigente && setFallo(true));
    return () => {
      vigente = false;
    };
  }, [cartillaId, valida]);

  const datos = useMemo(() => {
    for (const t of cartilla?.territorios ?? []) {
      const m = cargarJuegoPropio(juegoId, cartilla!, t) ?? t.misiones.find((x) => x.id === juegoId);
      if (m) return juegoARepaso(conPalabrasDeRepaso(m, t.misiones), { cartilla: cartillaId, idiomaVoz: cartilla!.idiomaVoz, grado: Number(cartillaId.split('-')[1]) });
    }
    return null;
  }, [cartilla, cartillaId, juegoId]);

  const marco = useMemo(() => {
    if (vuelve.nino) return MarcoNino;
    return ({ alTecla, children }: MarcoProps) => (
      <Telon titulo={datos?.nombre ?? 'Juego'} atras={vuelve} alTecla={alTecla}>
        {children}
      </Telon>
    );
  }, [datos, vuelve]);

  const [tarea] = useState(() => new URLSearchParams(location.search).get('tarea'));
  const [hecha, setHecha] = useState(false);
  const alTerminar = (r: ResultadoRepaso) => {
    if (!vuelve.nino) return;
    fijarCartilla(cartillaId);
    registrarMision(juegoId, r.total - r.aciertos);
    limpiarMisionEnCurso(perfilActivo(), juegoId);
    if (perfilActivo() !== INVITADO) marcarTarea(perfilActivo(), cartillaId, juegoId);
    setHecha(true);
  };
  const salida = vuelve.nino ? <a className={tarea && hecha ? 'rep__btn rep__btn--si' : 'rep__btn'} href={tarea && hecha ? rutaRegresoTareaHecha(tarea) : vuelve.ruta}>{tarea && hecha ? 'Tarea lista' : 'Salir'}</a> : <Boton ruta={vuelve.ruta}>{vuelve.etiqueta}</Boton>;
  if (datos) return <Repaso datos={datos} cartilla={cartillaId} marco={marco} alTerminar={alTerminar} resumenGrupo={false} salida={salida} cerrar={vuelve.nino ? vuelve.ruta : undefined} hablar={VOZ_CARTILLA} />;
  const Marco = marco;
  return (
    <Marco alTecla={() => {}}>
      {fallo ? (
        <SinRed />
      ) : !valida || cartilla ? (
        <main className="telon__cuerpo">
          <Hueco titulo="No encontramos este juego" />
          {salida}
        </main>
      ) : (
        <Cargando />
      )}
    </Marco>
  );
}

/** Un juego de repaso trae todas las palabras de los juegos que repasa. */
function conPalabrasDeRepaso(m: Mision, todas: Mision[]): Mision {
  if (!m.palabrasDe) return m;
  const vistas = new Map<string, Palabra>();
  todas.filter((o) => m.palabrasDe?.includes(o.id)).forEach((o) => o.palabras.forEach((p) => vistas.has(p.en) || vistas.set(p.en, { ...p, grupo: o.id.replace(/-\d$/, '') })));
  return { ...m, palabras: [...m.palabras, ...vistas.values()] };
}
