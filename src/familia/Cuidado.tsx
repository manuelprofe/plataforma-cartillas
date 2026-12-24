// Cuidado del niño: la pausa acordada en familia, a quién pedirle ayuda y dónde reportar.
// Los canales se comprobaron en sus páginas oficiales el 24 de diciembre de 2026.
import { useEffect, useRef, useState } from 'react';
import { ChatsCircle, EnvelopeSimple, HandHeart, HourglassMedium, Phone, ShieldCheck, SpeakerHigh } from '@phosphor-icons/react';
import { activarAudio, callar, decir, sonar } from '../audio';
import { dibujo } from '../marca';
import { INVITADO } from '../progreso';
import { OPCIONES_PAUSA, acordarPausa, minutosJugadosHoy, pausaAcordada, seguirOtroRato } from '../tiempoJuego';

const PAUSA = 'Ya jugaste un buen rato. Estira los brazos, toma agua y mira por la ventana.';
const AYUDA_NINO = 'Cuéntaselo hoy a un adulto en quien confíes: alguien de tu casa o tu profe. No es tu culpa y te van a ayudar.';

/** Sube la página lo justo para que lo que se acaba de abrir quede a la vista. */
const mostrar = (e: HTMLElement | null) =>
  e?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

/** En la casa del niño, después de un rato seguido de juego. */
export function AvisoPausa({ perfil, idioma, onDescansar, onSeguir }: { perfil: string; idioma: string; onDescansar: () => void; onSeguir: () => void }) {
  const cerrar = (seguir: () => void) => {
    activarAudio();
    callar();
    sonar('toque');
    seguirOtroRato(perfil);
    seguir();
  };
  return (
    <section className="casa__aviso-goma casa__pausa" role="status" aria-live="polite">
      <img className="casa__aviso-goma-img" src={dibujo('goma-senalar')} alt="" width="80" height="103" />
      <div className="casa__aviso-goma-txt">
        <strong>¡Hora de una pausa!</strong>
        <p>{PAUSA}</p>
        <div className="casa__aviso-acciones">
          <button type="button" className="btn-nino-principal" onClick={() => cerrar(onDescansar)}>
            Descansar
          </button>
          <button type="button" className="btn-nino-suave" onClick={() => cerrar(onSeguir)}>
            Seguir un rato más
          </button>
          <button type="button" className="casa__btn-icono" aria-label="Escuchar a Goma" onClick={() => (activarAudio(), decir(PAUSA, idioma))}>
            <SpeakerHigh size={24} weight="duotone" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

/** Al pie de la casa del niño: qué hacer si algo lo hizo sentir mal. */
export function AyudaNino({ idioma }: { idioma: string }) {
  const [abierta, setAbierta] = useState(false);
  const seccion = useRef<HTMLElement>(null);
  useEffect(() => {
    if (abierta) mostrar(seccion.current);
  }, [abierta]);
  return (
    <section ref={seccion} className="casa__ayuda" aria-label="Pedir ayuda">
      <button
        type="button"
        className="casa__ayuda-boton"
        aria-expanded={abierta}
        onClick={() => {
          activarAudio();
          sonar('toque');
          if (abierta) callar();
          else decir(`¿Algo te hizo sentir mal? ${AYUDA_NINO}`, idioma);
          setAbierta(!abierta);
        }}
      >
        <HandHeart size={28} weight="duotone" aria-hidden="true" />
        <span>¿Algo te hizo sentir mal?</span>
      </button>
      {abierta && (
        <div className="casa__ayuda-texto" role="status">
          <p>{AYUDA_NINO}</p>
          <p>
            También puedes llamar gratis al{' '}
            <a href="tel:141">
              <Phone size={20} weight="duotone" aria-hidden="true" /> 141
            </a>
            , de día o de noche.
          </p>
        </div>
      )}
    </section>
  );
}

/** En «Para la familia»: cada cuánto proponer una pausa y cuánto ha jugado hoy en este aparato. */
export function PausaAcordada({ perfil, apodo }: { perfil: string; apodo: string }) {
  const [minutos, setMinutos] = useState(() => pausaAcordada(perfil));
  if (perfil === INVITADO) return null;
  const hoy = minutosJugadosHoy(perfil);
  return (
    <section className="zfamilia__card" aria-label="Pausa de juego">
      <div className="zfamilia__preferencia-info">
        <span className="zfamilia__preferencia-ico" aria-hidden="true">
          <HourglassMedium size={24} weight="duotone" />
        </span>
        <div style={{ minWidth: 0 }}>
          <h2>Pausa de juego</h2>
          <p>
            Acuerden juntos cada cuánto descansar. Goma propone la pausa cuando el niño termina un juego, sin cortarlo ni quitarle nada.
          </p>
          <p className="zfamilia__hoy">
            {hoy ? `Hoy ${apodo} ha jugado ${hoy === 1 ? '1 minuto' : `${hoy} minutos`} en este aparato.` : `Hoy ${apodo} no ha jugado en este aparato.`}
          </p>
        </div>
      </div>
      <div className="zfamilia__opciones" role="group" aria-label="Cada cuánto proponer una pausa">
        {OPCIONES_PAUSA.map((m) => (
          <button
            key={m}
            type="button"
            className={`zfamilia__toggle${minutos === m ? ' zfamilia__toggle--activo' : ''}`}
            aria-pressed={minutos === m}
            onClick={() => {
              activarAudio();
              sonar('toque');
              acordarPausa(perfil, m);
              setMinutos(m);
            }}
          >
            {m ? `${m} minutos` : 'Sin pausas'}
          </button>
        ))}
      </div>
    </section>
  );
}

/** Al pie de «Para la familia», en todas las pestañas: a quién llamar y dónde quejarse. */
export function AyudaFamilia({ onBuzon }: { onBuzon: () => void }) {
  return (
    <details className="zfamilia__card zfamilia__ayuda" onToggle={(e) => e.currentTarget.open && mostrar(e.currentTarget)}>
      <summary>
        <ShieldCheck size={24} weight="duotone" aria-hidden="true" />
        <span>Pedir ayuda o reportar</span>
      </summary>
      <ul>
        <li>
          <a className="zfamilia__toggle" href="tel:141">
            <Phone size={20} weight="duotone" aria-hidden="true" />
            <span>Llamar al 141</span>
          </a>
          <p>Si un niño está en peligro o lo tratan mal. Es la línea gratuita del ICBF y atiende las 24 horas.</p>
        </li>
        <li>
          <a className="zfamilia__toggle" href="https://teprotejocolombia.org/" target="_blank" rel="noopener noreferrer">
            <ShieldCheck size={20} weight="duotone" aria-hidden="true" />
            <span>Abrir Te Protejo</span>
          </a>
          <p>Si alguien lo molesta por internet o vio algo que no es para niños. Se puede reportar sin dar el nombre.</p>
        </li>
        <li>
          <button type="button" className="zfamilia__toggle" onClick={onBuzon}>
            <ChatsCircle size={20} weight="duotone" aria-hidden="true" />
            <span>Escribir a la profe</span>
          </button>
          <p>Si es algo que pasó en el salón o con una tarea.</p>
        </li>
        <li>
          <a className="zfamilia__toggle" href="mailto:elcuadernodegoma@gmail.com">
            <EnvelopeSimple size={20} weight="duotone" aria-hidden="true" />
            <span>Escribirnos</span>
          </a>
          <p>Si algo de esta plataforma no le parece bien, o si quiere ver, corregir o borrar los datos del niño.</p>
        </li>
      </ul>
    </details>
  );
}
