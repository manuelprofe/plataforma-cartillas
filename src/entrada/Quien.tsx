// "¿Quién va a jugar?" (`/`): la portada del celular de la familia (esqueleto.md §1.3, boceto 01).
// Sin niños con tarjeta: Lumi, "Jugar sin tarjeta" y "Tengo una tarjeta". Con niños: una cara
// por niño, la del invitado ("Sin tarjeta") y "Otro niño con tarjeta". El pie es la puerta del
// adulto (sostener 3 s), como siempre.
// La primera vez en un aparato sin niños ni avance se pregunta antes quién entra: el estudiante
// sigue a esta portada y el profe o coordinador va a la entrada de los adultos (/adultos). La
// respuesta queda en el aparato; el pie deja volver a esa pregunta.
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BotonSostenido } from '../BotonSostenido';
import { sonar } from '../audio';
import type { PerfilNino } from '../perfiles';
import { progresoDe } from '../progreso';
import type { DisenoPelota } from '../pelotas';
import { Accion, Disco, Globo, Icono, type Paquete } from './comun';
import './entrada.css';

// La portada se ve una sola vez por aparato: se carga aparte para no pesar en cada visita.
const Portada = lazy(() => import('./Portada').then((m) => ({ default: m.Portada })));

const MS_PUERTA_FAMILIA = 3000;
const MS_ELEGIR = 320;
const LLAVE_SOY = 'pc_soy_v1';
const LLAVE_PROGRESO = 'pc_progreso_v4';

/** ¿Hay que preguntar quién entra? Solo si nadie eligió ni jugó en este aparato. */
function preguntarQuien(): boolean {
  try {
    return !localStorage.getItem(LLAVE_SOY) && !localStorage.getItem(LLAVE_PROGRESO);
  } catch {
    return false;
  }
}

function recordarSoy(valor: 'estudiante' | 'adulto' | null) {
  try {
    if (valor) localStorage.setItem(LLAVE_SOY, valor);
    else localStorage.removeItem(LLAVE_SOY);
  } catch {
    /* sin almacenamiento: se vuelve a preguntar la próxima vez */
  }
}

const irAAdultos = () => {
  sonar('toque');
  recordarSoy('adulto');
  location.assign('/adultos');
};

interface Props {
  paquete: Paquete;
  perfiles: PerfilNino[];
  /** Personaje del invitado, si ya eligió. */
  heroeInvitado?: string;
  /** Pelota del invitado, si ya la eligió. */
  pelotaInvitado?: DisenoPelota;
  onPerfil: (perfil: PerfilNino) => void;
  onInvitado: () => void;
  onTarjeta: () => void;
  onFamilia: () => void;
}

export function Quien({ paquete, perfiles, heroeInvitado, pelotaInvitado, onPerfil, onInvitado, onTarjeta, onFamilia }: Props) {
  const [elegido, setElegido] = useState<string | null>(null);
  const [pista, setPista] = useState(false);
  const [preguntar, setPreguntar] = useState(() => !perfiles.length && preguntarQuien());
  const espera = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (preguntar) return;
    paquete.hablar('entrada-quien');
    return () => clearTimeout(espera.current);
    // Solo al entrar a la pantalla (o al elegir "Soy estudiante").
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preguntar]);

  const elegir = (id: string, luego: () => void) => {
    if (elegido) return;
    sonar('toque');
    setElegido(id);
    espera.current = window.setTimeout(luego, MS_ELEGIR);
  };
  const apodo = perfiles.find((p) => p.id === elegido)?.apodo;

  const pie = (
    <>
      <BotonSostenido ms={MS_PUERTA_FAMILIA} className="pie-familia" onListo={onFamilia} onCorto={() => setPista(true)}>
        Para la familia
      </BotonSostenido>
      <p className="pie-familia__pista" role="status">
        {pista ? 'Mantenga presionado 3 segundos.' : ''}
      </p>
      <button type="button" className="pie-adulto" onClick={irAAdultos}>
        Soy profe o coordinador
      </button>
    </>
  );

  if (preguntar) {
    const elegirEstudiante = () => {
      sonar('fiesta');
      recordarSoy('estudiante');
      setPreguntar(false);
    };
    return (
      <Suspense fallback={<main className="nino" aria-busy="true" />}>
        <Portada paquete={paquete} onEstudiante={elegirEstudiante} onAdulto={irAAdultos} onFamilia={onFamilia} />
      </Suspense>
    );
  }

  if (!perfiles.length) {
    return (
      <main className="nino nino--quien">
        <div className="nino__centro">
          <img className="nino__lumi" src={paquete.base + paquete.lumi} alt="" width="280" height="263" draggable={false} />
          <h1 className="nino__titulo">{paquete.titulo}</h1>
          <Globo paquete={paquete} clave="entrada-quien" imagen={undefined} />
        </div>
        <div className="nino__abajo">
          <Accion icono="jugar" tipo="jugar" className="jugar-invitado" onClick={() => (sonar('fiesta'), onInvitado())}>
            Jugar sin tarjeta
          </Accion>
          <Accion icono="tarjeta" tipo="tarjeta" onClick={onTarjeta}>
            Tengo una tarjeta
          </Accion>
        </div>
        {pie}
      </main>
    );
  }

  return (
    <main className="nino nino--quien">
      <Globo paquete={paquete} clave={elegido ? undefined : 'entrada-quien'} texto={elegido ? `¡Hola${apodo ? `, ${apodo}` : ''}!` : undefined} imagen={elegido ? paquete.lumiFiesta : undefined} />
      <div className={`rejilla${elegido ? ' rejilla--eligiendo' : ''}`}>
        {perfiles.map((p) => (
          <button key={p.id} type="button" className={`cara${elegido === p.id ? ' cara--elegida' : ''}`} onClick={() => elegir(p.id, () => onPerfil(p))}>
            <Disco paquete={paquete} avatar={p.avatar} pelota={progresoDe(p.id).pelota} />
            <span className="cara__apodo">{p.apodo}</span>
          </button>
        ))}
        <button type="button" className={`cara cara--invitado jugar-invitado${elegido === 'invitado' ? ' cara--elegida' : ''}`} onClick={() => elegir('invitado', onInvitado)}>
          <Disco paquete={paquete} avatar={heroeInvitado} pelota={pelotaInvitado} />
          <span className="cara__apodo">Sin tarjeta</span>
        </button>
      </div>
      <button type="button" className="accion accion--tarjeta accion--otro" onClick={() => (sonar('toque'), onTarjeta())}>
        <span className="accion__ico">
          <Icono nombre="mas" tam={28} />
        </span>
        <span>Otro niño con tarjeta</span>
      </button>
      {pie}
    </main>
  );
}
