// Grado, materia y periodo (`/escoger`): el niño que juega sin tarjeta elige qué cartilla abrir.
// Tres pasos con tarjetas grandes; Goma dice cada pregunta y el nombre de lo que se toca. Los
// grados y materias que aún no traen juegos se ven con candado ("pronto"). Los periodos se abren
// en orden: el 1 siempre, y cada uno cuando el anterior está completo (los repasos opcionales no
// cuentan), igual que en el mapa. Los nombres y dibujos de las cartillas salen del índice.
import { useEffect, useRef, useState } from 'react';
import { decir, sonar } from '../audio';
import { cargarMaterias, rutaCartilla, type MateriaIndice } from '../cartillas';
import { periodoAbierto } from '../periodos';
import type { Progreso } from '../progreso';
import type { Mision } from '../tipos';
import { Accion, Globo, type Paquete } from './comun';
import './entrada.css';
import './puerta.css';
import './escoger.css';

const MS_ELEGIR = 420;
const GRADOS = ['Transición', 'Primero', 'Segundo', 'Tercero', 'Cuarto', 'Quinto'];
const CIFRA = ['T', '1.°', '2.°', '3.°', '4.°', '5.°'];
const MATERIAS = [
  { prefijo: 'matematicas', nombre: 'Matemáticas' },
  { prefijo: 'espanol', nombre: 'Español' },
  { prefijo: 'ingles', nombre: 'Inglés' },
];
/** Cada periodo tiene su paisaje: el barrio, el valle del río, el bosque y el páramo. */
const PERIODOS = 4;

type Paso = 'grado' | 'materia' | 'periodo';
const PREGUNTA: Record<Paso, string> = {
  grado: '¿En qué grado estás?',
  materia: '¿Qué quieres aprender hoy?',
  periodo: '¿En qué periodo vamos?',
};

interface Props {
  paquete: Paquete;
  voz: string;
  /** Progreso del niño sin tarjeta, para saber qué periodos ya abrió. */
  progreso: Progreso;
  /** Cartilla que jugó la última vez (se marca). */
  actual?: string;
  onListo: (cartilla: string, periodo: number) => void;
}

const jugables = (indice: MateriaIndice[], id: string) => indice.find((c) => c.id === id && c.juegos.length > 0);

export function Escoger({ paquete, voz, progreso, actual, onListo }: Props) {
  const [indice, setIndice] = useState<MateriaIndice[] | null>(null);
  const [paso, setPaso] = useState<Paso>('grado');
  const [grado, setGrado] = useState<number | null>(null);
  const [cartilla, setCartilla] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [tocado, setTocado] = useState<string | null>(null);
  const espera = useRef<number | undefined>(undefined);
  const decirlo = (texto: string) => decir(texto, voz);

  useEffect(() => {
    cargarMaterias()
      .then(setIndice)
      .catch(() => setIndice([]));
    return () => clearTimeout(espera.current);
  }, []);
  useEffect(() => {
    setAviso(null);
    setTocado(null);
    decirlo(PREGUNTA[paso]);
    // Cada vez que cambia el paso.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paso]);

  /** Marca lo tocado, dice su nombre y sigue tras un momento. */
  const elegir = (clave: string, nombre: string, seguir: () => void) => {
    if (tocado) return;
    sonar('toque');
    decirlo(nombre);
    setTocado(clave);
    espera.current = window.setTimeout(seguir, MS_ELEGIR);
  };
  const cerrado = (texto: string) => {
    sonar('toque');
    setAviso(texto);
    decirlo(texto);
  };
  const atras = () => {
    sonar('toque');
    setPaso(paso === 'periodo' ? 'materia' : 'grado');
  };

  const actualIdx = indice?.find((c) => c.id === actual);
  const info = cartilla && indice ? jugables(indice, cartilla) : undefined;
  const abierto = info ? periodoAbierto(info.juegos.map((j) => ({ id: j.id, periodo: j.periodo, opcional: j.opcional }) as Mision), progreso) : 1;
  const texto = aviso ?? PREGUNTA[paso];

  return (
    <main className={`nino nino--escoger escoger--${paso}`}>
      <Globo paquete={paquete} texto={texto} alTocar={() => decirlo(texto)} />
      <ol className="escoger__pasos" aria-label="Pasos">
        {(['grado', 'materia', 'periodo'] as Paso[]).map((p, i) => (
          <li key={p} className={p === paso ? 'es-actual' : ''} aria-current={p === paso ? 'step' : undefined}>
            {i + 1}
          </li>
        ))}
      </ol>

      {paso === 'grado' && (
        <div className={`escoger__rejilla${tocado ? ' es-eligiendo' : ''}`} aria-busy={!indice}>
          {indice &&
            GRADOS.map((nombre, g) => {
              const hay = MATERIAS.some((m) => jugables(indice, `${m.prefijo}-${g}`));
              return (
                <button
                  key={g}
                  type="button"
                  className={`grado${hay ? '' : ' es-cerrado'}${tocado === `g${g}` ? ' es-elegido' : ''}${actualIdx?.grado === g ? ' es-actual' : ''}`}
                  aria-label={hay ? nombre : `${nombre}, pronto`}
                  onClick={() =>
                    hay
                      ? elegir(`g${g}`, nombre, () => {
                          setGrado(g);
                          setPaso('materia');
                        })
                      : cerrado(`${nombre} llega muy pronto. Elige otro grado.`)
                  }
                >
                  <span className="grado__cifra">{CIFRA[g]}</span>
                  <span className="grado__nombre">{nombre}</span>
                  {!hay && <Candado />}
                </button>
              );
            })}
        </div>
      )}

      {paso === 'materia' && indice && grado !== null && (
        <div className={`elegir-materia${tocado ? ' elegir-materia--eligiendo' : ''}`}>
          {MATERIAS.map(({ prefijo, nombre }) => {
            const id = `${prefijo}-${grado}`;
            const m = jugables(indice, id);
            return (
              <button
                key={id}
                type="button"
                className={`materia${m ? '' : ' es-cerrado'}${tocado === id ? ' materia--elegida' : ''}${actual === id ? ' materia--actual' : ''}`}
                aria-label={m ? m.materia : `${nombre}, pronto`}
                onClick={() =>
                  m
                    ? elegir(id, m.materia, () => {
                        setCartilla(id);
                        setPaso('periodo');
                      })
                    : cerrado(`${nombre} de ${GRADOS[grado].toLowerCase()} llega muy pronto.`)
                }
              >
                {m?.portada ? <img className="materia__guia" src={rutaCartilla(id) + m.portada} alt="" width="112" height="105" draggable={false} /> : <span className="materia__guia materia__guia--vacia" />}
                <span className="materia__nombre">{m?.materia ?? nombre}</span>
                {!m && <Candado />}
              </button>
            );
          })}
        </div>
      )}

      {paso === 'periodo' && info && (
        <div className={`escoger__rejilla escoger__rejilla--periodos${tocado ? ' es-eligiendo' : ''}`}>
          {Array.from({ length: PERIODOS }, (_, k) => k + 1).map((p) => {
            const abre = p <= abierto;
            const hay = info.juegos.some((j) => j.periodo === p);
            return (
              <button
                key={p}
                type="button"
                className={`periodo${abre ? '' : ' es-cerrado'}${tocado === `p${p}` ? ' es-elegido' : ''}`}
                aria-label={abre ? `Periodo ${p}` : `Periodo ${p}, cerrado`}
                onClick={() =>
                  abre
                    ? elegir(`p${p}`, `Periodo ${p}`, () => onListo(info.id, p))
                    : cerrado(hay ? `El periodo ${p} se abre cuando termines el periodo ${p - 1}.` : `El periodo ${p} llega muy pronto.`)
                }
              >
                <img src={`/portada/mapa-${p}.webp`} alt="" width="540" height="675" draggable={false} />
                <span className="periodo__nombre">Periodo {p}</span>
                {!abre && <Candado />}
              </button>
            );
          })}
        </div>
      )}

      {paso !== 'grado' && (
        <Accion icono="atras" tipo="tarjeta" className="accion--bajo escoger__atras" onClick={atras}>
          Volver
        </Accion>
      )}
    </main>
  );
}

function Candado() {
  return (
    <span className="candado" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    </span>
  );
}

