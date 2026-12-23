// Panel unificado del estudiante y la familia (/familia):
// Abre en la Casa del niño (aspecto infantil con tarjetas parlantes y pelota rebotando sin accesorios)
// y ofrece la tarjeta sostenida "Para la familia" hacia la zona sobria de adultos (Progreso conservado,
// Asistencia, Notas publicadas y Buzón con canal privado + chat del grupo).
import { lazy, Suspense, useEffect, useState } from 'react';
import '@fontsource/outfit/latin-400.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import { Printer, Smiley, SmileyBlank, SmileyMeh, SpeakerHigh, Stop } from '@phosphor-icons/react';
import './familia/casa.css';
import { FirmaHoja } from './marca/FirmaHoja';
import type { Cartilla, Palabra, Territorio } from './tipos';
import { activarAudio, callar, decir, sonar } from './audio';
import {
  diaDe,
  hayAvanceBorrado,
  hayRespaldoInvitado,
  INVITADO,
  perfilActivo,
  recuperarProgreso,
  useActivo,
  useProgreso,
  usarPerfil,
} from './progreso';
import { olvidarMundo } from './estadoMundo';
import { invitadoUsado, usePerfiles } from './perfiles';
import { BotonSostenido } from './BotonSostenido';
import { navegar } from './navegacion';
import { CasaEstudiante } from './familia/CasaEstudiante';
import { rutaDibujo } from './dibujoColor';

const ZonaFamilia = lazy(() => import('./familia/ZonaFamilia').then((m) => ({ default: m.ZonaFamilia })));

interface Props {
  cartilla: Cartilla;
  territorio: Territorio;
  base: string;
  onVolver: () => void;
  /** Borra el avance del dispositivo (ya confirmado por el adulto). */
  onBorrar: () => void;
  /** Enlaza al juego local del niño cuando el puente decide abrir la cartilla actual. */
  onJugar?: () => void;
  /** Enlaza a una misión local cuando el puente abre una tarea o continúa una misión a medias. */
  onAbrirMision?: (misionId: string, tareaId?: string) => void;
  /** Si el acudiente entró por la puerta "Familia", abre la zona adulta una sola vez. */
  abrirAdultoInicial?: boolean;
  /** Limpia el indicador transitorio apenas se abre la zona adulta. */
  onConsumirAdultoInicial?: () => void;
}

const MAX_PRACTICAR = 3;
const MS_BORRAR = 2000;
const veces = (n: number) => (n === 1 ? '1 vez' : `${n} veces`);
/** "a, b y c" */
const lista = (partes: string[]) =>
  partes.length < 2 ? partes.join('') : `${partes.slice(0, -1).join(', ')} y ${partes[partes.length - 1]}`;

export function Familia(props: Props) {
  const [modo, setModo] = useState<'casa' | 'adulto'>(() => (props.abrirAdultoInicial ? 'adulto' : 'casa'));
  const activo = useActivo();
  const perfiles = usePerfiles();

  useEffect(() => {
    if (!props.abrirAdultoInicial) return;
    setModo('adulto');
    props.onConsumirAdultoInicial?.();
    // Solo cuando se solicita abrir la zona de adultos desde la entrada.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.abrirAdultoInicial]);

  const ninos = [
    ...perfiles.map((p) => ({ id: p.id, apodo: p.apodo, avatar: p.avatar })),
    ...(invitadoUsado() || !perfiles.length || hayRespaldoInvitado()
      ? [{ id: INVITADO, apodo: 'Sin tarjeta', avatar: undefined }]
      : []),
  ];

  const primero = ninos[0]?.id;
  const enLista = ninos.some((n) => n.id === activo);
  useEffect(() => {
    if (!enLista && primero) {
      usarPerfil(primero);
      olvidarMundo();
    }
  }, [enLista, primero]);

  const cambiarNino = (id: string) => {
    if (id === perfilActivo()) return;
    usarPerfil(id);
    olvidarMundo();
  };

  const apodoActual = ninos.find((n) => n.id === activo)?.apodo ?? 'Sin tarjeta';

  const abrirJuegoLocal = () => {
    if (props.onJugar) props.onJugar();
    else navegar('/mapa');
  };

  const abrirMisionLocal = (misionId: string, tareaId?: string) => {
    if (props.onAbrirMision) props.onAbrirMision(misionId, tareaId);
    else navegar(`/mision/${encodeURIComponent(misionId)}`);
  };

  if (modo === 'adulto') {
    return (
      <Suspense fallback={<div className="zfamilia" aria-busy="true" />}>
        <ZonaFamilia
          estudianteId={activo}
          apodo={apodoActual}
          cartillaId={props.cartilla.id}
          idiomaVoz={props.cartilla.idiomaHistoria}
          ninos={ninos.map((n) => ({ id: n.id, apodo: n.apodo }))}
          onCambiarNino={cambiarNino}
          onVolverACasa={() => setModo('casa')}
          onNinoQuitado={() => {
            setModo('casa');
            olvidarMundo();
            props.onVolver();
          }}
          renderProgreso={() => <ResumenProgreso {...props} />}
        />
      </Suspense>
    );
  }

  return (
    <CasaEstudiante
      cartilla={props.cartilla}
      territorio={props.territorio}
      onVolver={props.onVolver}
      onJugar={abrirJuegoLocal}
      onAbrirMision={abrirMisionLocal}
      onAbrirFamilia={() => setModo('adulto')}
    />
  );
}

function ResumenProgreso({ cartilla, territorio, base, onVolver, onBorrar }: Props) {
  const progreso = useProgreso();
  const activo = useActivo();
  const [leyendo, setLeyendo] = useState(false);
  const [borrar, setBorrar] = useState(false);

  useEffect(() => callar, []);

  const imagenDe = (avatar?: string) =>
    base + (cartilla.heroes.find((h) => h.id === avatar)?.imagen ?? cartilla.imagenes?.portada ?? '');

  const hechas = territorio.misiones.filter((m) => progreso.misiones[m.id]);
  const principales = territorio.misiones.filter((m) => !m.opcional);
  const completas = principales.filter((m) => progreso.misiones[m.id]).length;

  // Días de práctica de los últimos siete (contando hoy).
  const haceUnaSemana = new Date();
  haceUnaSemana.setDate(haceUnaSemana.getDate() - 6);
  const dias = (progreso.dias ?? []).filter((d) => d >= diaDe(haceUnaSemana)).length;

  // Lo que ya reconoce, por tema: palabras de misiones completas que no están por repasar.
  const porRepasar = new Set(progreso.repasar.map((p) => p.en));
  const temas = new Map<string, Palabra[]>();
  for (const m of hechas) {
    const tema = m.familia?.tema ?? '';
    const palabras = temas.get(tema) ?? [];
    m.palabras.forEach((p) => !porRepasar.has(p.en) && !palabras.some((q) => q.en === p.en) && palabras.push(p));
    temas.set(tema, palabras);
  }
  const reconoce = [...temas].filter(([, palabras]) => palabras.length);

  const repetidas = hechas.filter((m) => progreso.misiones[m.id].veces > 1);
  const mejoradas = repetidas.filter((m) => progreso.misiones[m.id].mejoras);
  const superadas = (progreso.superadas ?? []).filter((en) => !porRepasar.has(en));
  const practicar = progreso.repasar.slice(0, MAX_PRACTICAR);

  const sentir = [3, 2, 1].map((valor) => hechas.filter((m) => progreso.misiones[m.id].autoeval === valor).length);
  const NOMBRE_CARA = ['contento', 'tranquilo', 'pensativo'] as const;

  // La idea para hacer juntos: la del tema con más palabras por practicar; si no hay, la del último tema jugado.
  const conIdea = territorio.misiones.filter((m) => m.familia);
  const pendientes = (m: (typeof conIdea)[number]) => m.palabras.filter((p) => porRepasar.has(p.en)).length;
  const ultima = [...progreso.registro].reverse().find((e) => conIdea.some((m) => m.id === e.mision))?.mision;
  const deLaIdea =
    [...conIdea].sort((a, b) => pendientes(b) - pendientes(a)).find((m) => pendientes(m) > 0) ??
    conIdea.find((m) => m.id === ultima) ??
    hechas.find((m) => m.familia);

  // Las mismas frases se muestran y se leen en voz alta.
  const frases = {
    avance: `${territorio.nombre}: terminó ${completas} de ${principales.length} actividades y ya tiene ${progreso.estrellas} ${progreso.estrellas === 1 ? 'calcomanía' : 'calcomanías'}.`,
    vecinos: progreso.ayudados.length
      ? `Ayudó a ${progreso.ayudados.length === 1 ? '1 vecino' : `${progreso.ayudados.length} vecinos`}.`
      : '',
    dias: dias ? `Esta semana practicó ${dias === 1 ? '1 día' : `${dias} días`}.` : '',
    repaso: repetidas.length
      ? `Volvió a jugar ${lista(repetidas.map((m) => `"${m.titulo}"`))}${mejoradas.length ? ' y le fue mejor que la primera vez' : ''}.`
      : '',
    superadas: superadas.length ? `Ahora ya le ${superadas.length === 1 ? 'sale' : 'salen'}: ${lista(superadas)}.` : '',
    sentirVoz: `Al terminar las actividades dijo que se sintió ${lista(sentir.map((n, i) => (n ? `${NOMBRE_CARA[i]} ${veces(n)}` : '')).filter(Boolean))}.`,
    preguntar: sentir[2] > sentir[0] ? 'Si quiere, pregúntele qué le pareció difícil.' : '',
    cierre: 'Usted no necesita saber inglés, porque él o ella le enseña, y con cinco minutos basta.',
    nota: 'Las calcomanías reconocen el esfuerzo en el cuaderno; no son la nota.',
  };
  const hayCaritas = sentir.some(Boolean);

  const leer = () => {
    activarAudio();
    sonar('toque');
    if (leyendo) {
      callar();
      setLeyendo(false);
      return;
    }
    const texto = [
      frases.avance,
      frases.vecinos,
      frases.dias,
      ...reconoce.map(([tema, palabras]) => `${tema ? `De ${tema}, ya` : 'Ya'} reconoce ${lista(palabras.map((p) => p.es))}.`),
      frases.repaso,
      frases.superadas,
      practicar.length ? `Para seguir practicando: ${lista(practicar.map((p) => p.es))}.` : 'Por ahora no hay palabras pendientes.',
      hayCaritas ? frases.sentirVoz : '',
      frases.preguntar,
      deLaIdea?.familia ? `Una idea para hacer juntos, si tienen un ratico. ${deLaIdea.familia.idea} ${frases.cierre}` : '',
      frases.nota,
    ]
      .filter(Boolean)
      .join(' ');
    setLeyendo(true);
    decir(texto, cartilla.idiomaHistoria, () => setLeyendo(false));
  };

  const oir = (p: Palabra) => {
    activarAudio();
    sonar('toque');
    setLeyendo(false);
    decir(p.en, cartilla.idiomaVoz);
  };

  const ficha = (p: Palabra) => (
    <li key={p.en}>
      <img
        src={rutaDibujo(base, p.icono)}
        alt=""
        width="36"
        height="36"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <span>
        <strong lang="en">{p.en}</strong> <small>{p.es}</small>
      </span>
      <button type="button" className="familia__oir" onClick={() => oir(p)} aria-label={`Oír ${p.en}`}>
        <SpeakerHigh size={22} weight="duotone" aria-hidden="true" />
      </button>
    </li>
  );

  return (
    <div className="familia">
      <div className="familia__hoja">
        <p className="familia__imprimir-solo">
          {cartilla.titulo} · {cartilla.materia}, grado {cartilla.grado} ·{' '}
          {new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>

        <header className="familia__cabeza">
          <h1>Lo que practicó en {cartilla.materia.toLowerCase()}</h1>
        </header>

        {hechas.length === 0 ? (
          <div className="zfamilia__card">
            <p>
              Todavía no hay actividades completas en esta cartilla, pero apenas termine la primera podrá consultar aquí las palabras practicadas, los repasos y una idea sencilla para compartir en casa.
            </p>
          </div>
        ) : (
          <div className="familia__resumen">
            <div className="familia__resumen-principal">
              <button
                type="button"
                className="familia__boton familia__boton--claro"
                onClick={leer}
                aria-pressed={leyendo}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
              >
                {leyendo ? (
                  <>
                    <Stop size={20} weight="duotone" aria-hidden="true" />
                    <span>Detener lectura</span>
                  </>
                ) : (
                  <>
                    <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
                    <span>Escuchar este resumen</span>
                  </>
                )}
              </button>
              <p>
                {frases.avance} {frases.vecinos} {frases.dias}
              </p>

              <h2>Ya las reconoce</h2>
              {reconoce.map(([tema, palabras]) => (
                <section key={tema}>
                  {tema && <h3>De {tema}</h3>}
                  <ul className="familia__chips">{palabras.map(ficha)}</ul>
                </section>
              ))}
            </div>

            <div className="familia__resumen-lado">
              {(frases.repaso || frases.superadas) && (
                <section className="familia__bloque">
                  <h2>Repasó por su cuenta</h2>
                  <p>
                    {frases.repaso} {frases.superadas}
                  </p>
                </section>
              )}

              <section className="familia__bloque">
                <h2>Para seguir practicando</h2>
                {practicar.length ? (
                  <>
                    <p>
                      Son palabras que todavía está aprendiendo, así que puede tocar el botón de sonido para oírlas y pedirle que las repita con usted.
                    </p>
                    <ul className="familia__lista">{practicar.map(ficha)}</ul>
                  </>
                ) : (
                  <p>Por ahora no hay palabras pendientes.</p>
                )}
              </section>

              {hayCaritas && (
                <section className="familia__bloque">
                  <h2>Cómo se sintió</h2>
                  <p style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                    {sentir[0] > 0 && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Smiley size={22} weight="duotone" aria-hidden="true" /> Contento: {veces(sentir[0])}
                      </span>
                    )}
                    {sentir[1] > 0 && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <SmileyMeh size={22} weight="duotone" aria-hidden="true" /> Tranquilo: {veces(sentir[1])}
                      </span>
                    )}
                    {sentir[2] > 0 && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <SmileyBlank size={22} weight="duotone" aria-hidden="true" /> Pensativo: {veces(sentir[2])}
                      </span>
                    )}
                  </p>
                  {frases.preguntar && <p>{frases.preguntar}</p>}
                </section>
              )}

              {deLaIdea?.familia && (
                <section className="familia__bloque">
                  <h2>Una idea para hacer juntos, si tienen un ratico</h2>
                  <p>
                    {deLaIdea.familia.idea} {frases.cierre}
                  </p>
                </section>
              )}

              <p className="familia__nota">{frases.nota}</p>

              <div className="familia__imprimir-solo">
                <p>Observaciones de la familia:</p>
                <div className="familia__renglon" />
                <p>Observaciones de la docente:</p>
                <div className="familia__renglon" />
              </div>
              <FirmaHoja />

              <button
                type="button"
                className="familia__boton"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                onClick={() => {
                  activarAudio();
                  sonar('toque');
                  window.print();
                }}
              >
                <Printer size={20} weight="duotone" aria-hidden="true" />
                <span>Imprimir</span>
              </button>
            </div>
          </div>
        )}

        {hayAvanceBorrado() && (
          <button
            type="button"
            className="familia__boton familia__boton--claro"
            onClick={() => {
              activarAudio();
              sonar('acierto');
              recuperarProgreso();
              onVolver();
            }}
          >
            Recuperar el avance que se borró
          </button>
        )}

        {activo === INVITADO && (hechas.length > 0 || progreso.heroe) && (
          <button
            type="button"
            className="enlace familia__borrar"
            onClick={() => {
              activarAudio();
              sonar('toque');
              setBorrar(true);
            }}
          >
            Empezar de nuevo: borrar el avance de «Sin tarjeta»
          </button>
        )}

        <p className="familia__adultos">
          <button
            type="button"
            className="enlace"
            onClick={() => {
              activarAudio();
              sonar('toque');
              navegar('/adultos');
            }}
          >
            ¿Es docente o directivo? Entrar
          </button>
        </p>
      </div>

      {borrar && (
        <div className="familia__confirmar" role="alertdialog" aria-label="Borrar el avance">
          <div>
            <p className="familia__quien">
              <img
                src={imagenDe(progreso.heroe)}
                alt=""
                width="48"
                height="48"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <strong>Sin tarjeta</strong>
            </p>
            <p>
              ¿Borrar el avance de «Sin tarjeta» en este dispositivo? Se quitan las calcomanías, el álbum y las preferencias guardadas, aunque los niños con tarjeta no se tocan y durante 7 días se puede recuperar desde esta misma pantalla.
            </p>
            <BotonSostenido
              ms={MS_BORRAR}
              className="familia__boton familia__boton--peligro"
              onListo={() => {
                activarAudio();
                sonar('toque');
                onBorrar();
              }}
            >
              Borrar (mantenga presionado 2 segundos)
            </BotonSostenido>
            <button
              type="button"
              className="familia__boton familia__boton--claro"
              onClick={() => {
                activarAudio();
                sonar('toque');
                setBorrar(false);
              }}
            >
              No borrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
