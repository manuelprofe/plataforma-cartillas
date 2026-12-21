// El código del niño (SNJ-7K4P), escrito con un teclado propio que cambia según la casilla:
// las 3 primeras son la sigla del colegio (letras, sin I, L ni O) y las 4 últimas, los símbolos
// sin vocales que sortea el sistema. Así nunca se puede teclear un símbolo que no existe. Aquí no
// se consulta nada: la pantalla del PIN comprueba el código junto con las tres imágenes, de modo
// que un código inventado y un PIN errado responden igual.
import { useEffect, useRef, useState } from 'react';
import { sonar } from '../audio';
import { LETRAS_SIGLA, SIMBOLOS_CODIGO_NINO } from '../perfiles';
import { Icono } from './comun';

const SIGLA = 3;
const LARGO = 7;

const permitido = (c: string, posicion: number) => (posicion < SIGLA ? LETRAS_SIGLA : SIMBOLOS_CODIGO_NINO).includes(c);

export function CodigoNino({ onCodigo, onVolver }: { onCodigo: (codigo: string) => void; onVolver: () => void }) {
  const [codigo, setCodigo] = useState('');
  // Lo escrito hasta ahora, al día aunque lleguen varias teclas antes de pintar.
  const escrito = useRef('');

  const poner = (nuevo: string) => {
    escrito.current = nuevo;
    setCodigo(nuevo);
  };
  const agregar = (c: string) => {
    const t = c.toUpperCase();
    if (escrito.current.length < LARGO && permitido(t, escrito.current.length)) {
      sonar('toque');
      poner(escrito.current + t);
    }
  };
  const seguir = () => {
    if (escrito.current.length === LARGO) onCodigo(`${escrito.current.slice(0, SIGLA)}-${escrito.current.slice(SIGLA)}`);
  };

  // Teclado físico (computador o tableta con teclado).
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Backspace') poner(escrito.current.slice(0, -1));
      else if (e.key === 'Enter') seguir();
      else if (e.key.length === 1) agregar(e.key);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  });

  const teclas = [...(codigo.length < SIGLA ? LETRAS_SIGLA : SIMBOLOS_CODIGO_NINO)];
  return (
    <main className="nino nino--tarjeta">
      <div className="nino__barra">
        <button type="button" className="redondo" aria-label="Volver" onClick={onVolver}>
          <Icono nombre="atras" />
        </button>
      </div>
      <h1 className="tarjeta__titulo">Escriba el código del niño que está en su tarjeta</h1>
      <div className="tarjeta__casillas tarjeta__casillas--nino" aria-label={`Código: ${codigo.split('').join(' ') || 'vacío'}`} role="status">
        {Array.from({ length: LARGO }, (_, i) => (
          <span key={i} className="tarjeta__par">
            {i === SIGLA && <span className="tarjeta__guion" aria-hidden="true">-</span>}
            <span className={`tarjeta__casilla${i === codigo.length ? ' es-actual' : ''}`}>{codigo[i] ?? ''}</span>
          </span>
        ))}
      </div>
      <div className="teclado-codigo">
        {teclas.map((c) => (
          <button key={c} type="button" onClick={() => agregar(c)} disabled={codigo.length >= LARGO}>
            {c}
          </button>
        ))}
        <button type="button" className="teclado-codigo__borrar" aria-label="Borrar la última" onClick={() => poner(escrito.current.slice(0, -1))} disabled={!codigo}>
          <Icono nombre="borrar" tam={22} />
        </button>
      </div>
      <button type="button" className="tarjeta__seguir" disabled={codigo.length < LARGO} onClick={seguir}>
        Seguir
      </button>
    </main>
  );
}
