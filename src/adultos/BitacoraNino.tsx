// Bitácora privada por niño (propuesta 19, migración 024): observaciones cortas con etiqueta
// opcional que solo ve el docente. Nunca se editan ni se borran y jamás se muestran a la familia,
// al coordinador ni en el proyector.
import { useState, type FormEvent } from 'react';
import './registro.css';
import { Boton } from './base';
import { textoAccion, useCarga } from './comun';
import { fechaCorta } from './docenteComun';
import { Icono } from './Icono';
import {
  anotarBitacoraNino,
  cargarBitacoraEstudiantes,
  ETIQUETAS_BITACORA,
  type NotaBitacora,
} from './registro';

export function BitacoraNino({
  estudianteId,
  apodo,
  compacta = false,
}: {
  estudianteId: string;
  apodo: string;
  compacta?: boolean;
}) {
  const carga = useCarga(() => cargarBitacoraEstudiantes([estudianteId]), `bitacora-${estudianteId}`);
  const [etiqueta, setEtiqueta] = useState<string | null>(null);
  const [texto, setTexto] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [locales, setLocales] = useState<NotaBitacora[]>([]);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null);

  const notas = [...locales, ...(carga.datos?.notas ?? [])].filter(
    (nota, idx, arr) =>
      arr.findIndex((x) => x.creado_en === nota.creado_en && x.texto === nota.texto) === idx,
  );
  const falta024 = carga.datos?.activoEnNube === false;

  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    const limpio = texto.trim();
    if (!limpio) {
      setAviso({ ok: false, texto: 'Escriba una línea corta antes de guardar.' });
      return;
    }
    setGuardando(true);
    setAviso(null);
    try {
      const res = await anotarBitacoraNino(estudianteId, limpio, etiqueta);
      setLocales((prev) => [res.nota, ...prev]);
      setTexto('');
      setEtiqueta(null);
      if (res.falta024) {
        setAviso({
          ok: true,
          texto: 'Guardada en este aparato (la bitácora en la nube se activa con la próxima actualización).',
        });
      } else if (res.enNube) {
        setAviso({ ok: true, texto: 'Observación guardada en su bitácora privada.' });
      } else {
        setAviso({
          ok: true,
          texto: 'Sin señal: quedó guardada en este aparato y sube sola al volver internet.',
        });
      }
    } catch (falla) {
      setAviso({ ok: false, texto: textoAccion(falla) });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="bitacora" aria-label={`Bitácora privada de ${apodo}`}>
      <div className="bitacora__cabeza">
        <span className="bitacora__titulo">
          <Icono nombre="marcador" tam={18} />
          Anotar observación
        </span>
        <span className="bitacora__privado">
          <Icono nombre="ojoTachado" tam={16} />
          Solo usted la ve
        </span>
      </div>

      {falta024 && (
        <p className="meta" role="status">
          La bitácora en la nube se activa con la próxima actualización; mientras tanto sus notas quedan en este aparato.
        </p>
      )}

      <form className="bitacora__form" onSubmit={guardar} noValidate>
        <div className="reg-chips" role="group" aria-label="Etiqueta rápida opcional">
          {ETIQUETAS_BITACORA.map((et) => (
            <button
              key={et}
              type="button"
              className="reg-chip"
              aria-pressed={etiqueta === et}
              onClick={() => setEtiqueta((prev) => (prev === et ? null : et))}
            >
              {et}
            </button>
          ))}
        </div>

        <div className="bitacora__entrada">
          <input
            type="text"
            value={texto}
            maxLength={240}
            placeholder={`Escriba una línea sobre ${apodo}…`}
            aria-label={`Observación privada sobre ${apodo}`}
            onChange={(e) => setTexto(e.target.value)}
          />
          <Boton variante="primario" tipo="submit" disabled={guardando || !texto.trim()}>
            {guardando ? 'Guardando…' : 'Guardar'}
          </Boton>
        </div>

        {aviso && (
          <p
            className={`mensaje ${aviso.ok ? 'mensaje--ok' : 'mensaje--error'}`}
            role={aviso.ok ? 'status' : 'alert'}
          >
            {aviso.texto}
          </p>
        )}
      </form>

      {notas.length > 0 ? (
        <ul className="bitacora__lista">
          {(compacta ? notas.slice(0, 4) : notas).map((n, i) => (
            <li key={`${n.creado_en}-${i}`} className="bitacora__item">
              <div className="bitacora__item-meta">
                <span>{fechaCorta(n.creado_en.slice(0, 10))}</span>
                <span>
                  {n.etiqueta && <span className="bitacora__tag">{n.etiqueta}</span>}{' '}
                  {n.pendiente && <span className="reg-insignia reg-insignia--aviso">Por subir</span>}
                </span>
              </div>
              <p>{n.texto}</p>
            </li>
          ))}
        </ul>
      ) : (
        !carga.cargando && (
          <p className="meta">
            Todavía no hay observaciones para {apodo}. Las anotaciones no se editan ni se borran y nunca salen en el proyector ni a las familias.
          </p>
        )
      )}
    </section>
  );
}
