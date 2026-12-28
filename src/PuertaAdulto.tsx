// La puerta de la familia sin gestos escondidos: pregunta el año de nacimiento, que cualquier adulto sabe de
// memoria aunque no lea bien. No se guarda ni sale del aparato; solo evita que el niño entre por curiosidad.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X } from '@phosphor-icons/react';
import { activarAudio, sonar } from './audio';
import './puerta-adulto.css';

const MAYORIA = 18;

export function esAdulto(texto: string, hoy = new Date().getFullYear()) {
  const ano = Number(texto);
  return /^\d{4}$/.test(texto) && ano >= hoy - 110 && ano <= hoy - MAYORIA;
}

export function PuertaAdulto({ titulo = 'Para la familia', onListo, onCerrar }: { titulo?: string; onListo: () => void; onCerrar: () => void }) {
  const [ano, setAno] = useState('');
  const [no, setNo] = useState(false);
  const caja = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = caja.current;
    d?.showModal();
    return () => d?.close();
  }, []);

  const probar = (e: FormEvent) => {
    e.preventDefault();
    activarAudio();
    if (esAdulto(ano)) {
      sonar('acierto');
      onListo();
      return;
    }
    sonar('toque');
    setAno('');
    setNo(true);
  };

  return (
    <dialog
      ref={caja}
      className="puerta-adulto"
      aria-labelledby="puerta-adulto-titulo"
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
    >
      <form onSubmit={probar} noValidate>
        <button type="button" className="puerta-adulto__cerrar" aria-label="Cerrar" onClick={onCerrar}>
          <X size={24} weight="bold" aria-hidden="true" />
        </button>
        <h2 id="puerta-adulto-titulo">{titulo}</h2>
        <label htmlFor="puerta-adulto-ano">¿En qué año nació usted?</label>
        <input
          id="puerta-adulto-ano"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          value={ano}
          onChange={(e) => {
            setAno(e.target.value.replace(/\D/g, ''));
            setNo(false);
          }}
        />
        <p role="status">{no ? 'Esta parte la abre un adulto de la casa.' : 'No guardamos este dato.'}</p>
        <button type="submit" className="puerta-adulto__entrar" disabled={ano.length < 4}>
          Entrar
        </button>
      </form>
    </dialog>
  );
}
