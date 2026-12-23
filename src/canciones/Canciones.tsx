// Canciones del niño (`/canciones`, ficha docs/fichas/canciones-nino.md): la lista de canciones de
// su cartilla y el reproductor con la letra siempre a la vista. La línea que suena se enciende y
// las palabras en inglés van destacadas. Las canciones y sus letras vienen del paquete
// (`cartilla.canciones`), nunca del código; el trabajador sin conexión las guarda con la cartilla.
// No guarda nada del niño: solo reproduce.
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { sonar, callar } from '../audio';
import { Accion } from '../entrada/comun';
import { resaltar, useCancion } from '../materiales/Cancion';
import type { LineaLetra } from '../materiales/datos';
import type { CancionCartilla } from '../tipos';
import '../entrada/entrada.css';
import './canciones.css';
import { rutaDibujo } from '../dibujoColor';

interface Letra {
  ingles: string[];
  lineas: LineaLetra[];
}

interface Props {
  canciones: CancionCartilla[];
  /** Carpeta de la cartilla, con barra final. */
  base: string;
  onVolver: () => void;
}

export function Canciones({ canciones, base, onVolver }: Props) {
  const [elegida, setElegida] = useState<CancionCartilla | null>(canciones.length === 1 ? canciones[0] : null);
  useEffect(() => callar, []);
  if (elegida) return <Reproductor cancion={elegida} base={base} onVolver={canciones.length > 1 ? () => setElegida(null) : onVolver} />;
  return (
    <main className="nino canciones">
      <div className="canciones__lista">
        {canciones.map((c) => (
          <button key={c.id} type="button" className="cancion-tarjeta" aria-label={c.titulo} onClick={() => (sonar('toque'), setElegida(c))}>
            <img src={rutaDibujo(base, c.icono)} alt="" width="88" height="88" draggable={false} />
            <span className="cancion-tarjeta__titulo">{c.titulo}</span>
            <span className="cancion-tarjeta__nota" aria-hidden="true">
              <Nota />
            </span>
          </button>
        ))}
      </div>
      <Accion icono="atras" tipo="tarjeta" className="accion--bajo" onClick={onVolver}>
        Volver
      </Accion>
    </main>
  );
}

function Reproductor({ cancion, base, onVolver }: { cancion: CancionCartilla; base: string; onVolver: () => void }) {
  const [letra, setLetra] = useState<Letra | null>(null);
  const [fallo, setFallo] = useState(false);
  useEffect(() => {
    let vivo = true;
    fetch(base + cancion.letra)
      .then((r) => (r.ok ? (r.json() as Promise<Letra>) : Promise.reject(new Error(String(r.status)))))
      .then((l) => vivo && setLetra(l))
      .catch(() => vivo && setFallo(true));
    return () => {
      vivo = false;
    };
  }, [base, cancion.letra]);
  return (
    <main className="nino canciones canciones--sonando">
      <header className="canciones__cabeza">
        <img src={rutaDibujo(base, cancion.icono)} alt="" width="56" height="56" draggable={false} />
        <h1>{cancion.titulo}</h1>
      </header>
      {letra ? <Sonando cancion={cancion} base={base} letra={letra} /> : <p className="canciones__espera">{fallo ? 'Esta canción necesita internet la primera vez.' : ''}</p>}
      <Accion icono="atras" tipo="tarjeta" className="accion--bajo" onClick={onVolver}>
        Volver
      </Accion>
    </main>
  );
}

const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Sonando({ cancion, base, letra }: { cancion: CancionCartilla; base: string; letra: Letra }) {
  const c = useCancion(cancion.audio, letra.lineas, base);
  const caja = useRef<HTMLOListElement>(null);
  // La línea que suena queda a la vista, en el primer tercio de la caja.
  useEffect(() => {
    const k = caja.current;
    const li = k?.querySelector<HTMLElement>('[aria-current="true"]')?.parentElement;
    if (!k || !li || !c.sonando) return;
    k.scrollTo({ top: li.offsetTop - k.clientHeight / 3, behavior: reducido() ? 'auto' : 'smooth' });
  }, [c.activo, c.sonando]);
  return (
    <>
      <ol className="canto-nino" ref={caja} aria-label="Letra de la canción">
        {letra.lineas.map((l, i) => (
          <Fragment key={i}>
            {(i === 0 || letra.lineas[i - 1].seccion !== l.seccion) && <li className="canto-nino__seccion" aria-hidden="true" />}
            <li>
              <button
                type="button"
                className={`canto-nino__linea${i === c.activo ? ' canto-nino__linea--suena' : ''}`}
                aria-current={i === c.activo ? 'true' : undefined}
                onClick={() => c.ir(i)}
              >
                {resaltar(l.texto, letra.ingles)}
              </button>
            </li>
          </Fragment>
        ))}
      </ol>
      <div className="canciones__mando">
        <button type="button" className="mando mando--grande" aria-label={c.sonando ? 'Pausar' : 'Cantar'} onClick={c.alternar}>
          {c.sonando ? <Pausa /> : <Reproducir />}
        </button>
        <button type="button" className="mando" aria-label="Desde el inicio" onClick={c.desdeInicio}>
          <Inicio />
        </button>
        <button type="button" className="mando" aria-label="Despacio" aria-pressed={c.despacio} onClick={c.alternarDespacio}>
          <Tortuga />
        </button>
      </div>
    </>
  );
}

// Dibujos de los botones (sin texto: el niño no necesita leer).
const svg = (hijos: ReactNode, tam = 36) => (
  <svg viewBox="0 0 24 24" width={tam} height={tam} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {hijos}
  </svg>
);
const Reproducir = () => svg(<path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z" fill="currentColor" />, 44);
const Pausa = () => svg(<><rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" /><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" /></>, 44);
const Inicio = () => svg(<><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></>);
const Tortuga = () => svg(<><path d="M4 15c0-4 3.5-7 8-7s8 3 8 7z" /><path d="M20 13h1.5a1.5 1.5 0 0 0 0-3H20" /><path d="M7 15v3M17 15v3" /><path d="M9 11l3 4 3-4" /></>);
const Nota = () => svg(<><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" fill="currentColor" /><circle cx="18" cy="16" r="3" fill="currentColor" /></>, 28);
