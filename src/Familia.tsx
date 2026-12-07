// Resumen para la familia: una página tranquila para el adulto, que también se imprime.
// Abre con lo logrado y cierra con una sugerencia. Sin notas, porcentajes ni comparaciones:
// lo que falta se nombra como "para seguir practicando" (pedagogía, ronda 1, sección 4).
// Todo sale del progreso y del paquete de la cartilla. Aquí viven también "Empezar de nuevo",
// los niños guardados en este celular y la entrada discreta de los adultos (esqueleto.md §1.4).
// Se entra con un reto que un niño que no lee no resuelve.
import { lazy, Suspense, useEffect, useState } from 'react';
import '@fontsource/outfit/latin-400.css';
import '@fontsource/outfit/latin-500.css';
import '@fontsource/outfit/latin-600.css';
import '@fontsource/outfit/latin-700.css';
import '@fontsource/outfit/latin-800.css';
import './familia/pestanas.css';
import type { Cartilla, Palabra, Territorio } from './tipos';
import { callar, decir, sonar } from './audio';
import { diaDe, hayAvanceBorrado, hayRespaldoInvitado, INVITADO, perfilActivo, recuperarProgreso, useActivo, useProgreso, usarPerfil } from './progreso';
import { olvidarMundo } from './estadoMundo';
import { invitadoUsado, quitarPerfil, usePerfiles } from './perfiles';
import { BotonSostenido } from './BotonSostenido';
import { navegar } from './navegacion';

const VistaMiDiaBuzon = lazy(() =>
  import('./familia/VistaMiDiaBuzon').then((m) => ({ default: m.VistaMiDiaBuzon })),
);

type PestanaFamilia = 'resumen' | 'mi-dia' | 'buzon';

interface Props {
  cartilla: Cartilla;
  territorio: Territorio;
  base: string;
  onVolver: () => void;
  /** Borra el avance del dispositivo (ya confirmado por el adulto). */
  onBorrar: () => void;
}

const MAX_PRACTICAR = 3;
const MS_BORRAR = 2000;
const veces = (n: number) => (n === 1 ? '1 vez' : `${n} veces`);
/** "a, b y c" */
const lista = (partes: string[]) => (partes.length < 2 ? partes.join('') : `${partes.slice(0, -1).join(', ')} y ${partes[partes.length - 1]}`);

const UNIDADES = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
const VEINTI = ['', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const DECENAS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
/** 21 a 99 sin decenas exactas, en letras. */
const enLetras = (n: number) => (n < 30 ? VEINTI[n - 20] : `${DECENAS[Math.floor(n / 10)]} y ${UNIDADES[n % 10]}`);
const azar = () => {
  let n = 0;
  while (n % 10 === 0) n = 21 + Math.floor(Math.random() * 79);
  return n;
};

/** Reto para adultos: "Toque el número veintisiete". Al fallar, otro número; sin castigo. */
function Reto({ onBien, onVolver }: { onBien: () => void; onVolver: () => void }) {
  const nuevo = () => {
    const n = azar();
    // Distractores que se parecen: las cifras al revés y vecinos.
    const otros = new Set<number>();
    for (const c of [(n % 10) * 10 + Math.floor(n / 10), n + 10, n - 10, n + 1, n - 1, n + 11]) if (c !== n && c > 10 && c < 100 && otros.size < 3) otros.add(c);
    return { n, opciones: [n, ...otros].sort(() => Math.random() - 0.5) };
  };
  const [reto, setReto] = useState(nuevo);
  const [otraVez, setOtraVez] = useState(false);
  return (
    <div className="familia">
      <div className="familia__hoja familia__reto">
        <header className="familia__cabeza">
          <h1>Para la familia</h1>
          <button type="button" className="familia__boton" onClick={onVolver}>
            Volver al juego
          </button>
        </header>
        <p>Esta parte es para los adultos.</p>
        <p className="familia__privacidad">
          Así cuidamos los datos de su hijo o hija: <a href="/privacidad/">política de privacidad</a>.
        </p>
        <p className="familia__pregunta" aria-live="polite">
          {otraVez ? 'Probemos con otro. ' : ''}Toque el número <strong>{enLetras(reto.n)}</strong>.
        </p>
        <div className="familia__numeros">
          {reto.opciones.map((o) => (
            <button
              key={o}
              type="button"
              className="familia__numero"
              onClick={() => {
                if (o === reto.n) onBien();
                else {
                  setOtraVez(true);
                  setReto(nuevo());
                }
              }}
            >
              {o}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Familia(props: Props) {
  const [abierta, setAbierta] = useState(false);
  return abierta ? <Resumen {...props} /> : <Reto onBien={() => setAbierta(true)} onVolver={props.onVolver} />;
}

function Resumen({ cartilla, territorio, base, onVolver, onBorrar }: Props) {
  const progreso = useProgreso();
  const activo = useActivo();
  const perfiles = usePerfiles();
  const [leyendo, setLeyendo] = useState(false);
  const [pestana, setPestana] = useState<PestanaFamilia>('resumen');
  const [borrar, setBorrar] = useState(false);
  const [aviso, setAviso] = useState('');
  // Niño con juego sin subir que el adulto quiere quitar igual (pide confirmación).
  const [descartando, setDescartando] = useState<string | null>(null);
  const [confirmarDescarte, setConfirmarDescarte] = useState(false);
  useEffect(() => callar, []);
  /** Cambia el niño que se ve; el mundo del mapa también se olvida para que el otro no herede posición ni brillos. */
  const cambiarNino = (id: string) => {
    if (id === perfilActivo()) return;
    usarPerfil(id);
    olvidarMundo();
  };
  // Niños de este celular: los de tarjeta y el invitado, si ya jugó.
  const ninos = [...perfiles.map((p) => ({ id: p.id, apodo: p.apodo, avatar: p.avatar })), ...(invitadoUsado() || !perfiles.length || hayRespaldoInvitado() ? [{ id: INVITADO, apodo: 'Sin tarjeta', avatar: undefined }] : [])];
  // Se muestra siempre el resumen de un niño de la lista (el invitado vacío no aparece en ella).
  const primero = ninos[0]?.id;
  const enLista = ninos.some((n) => n.id === activo);
  useEffect(() => {
    if (!enLista && primero) cambiarNino(primero);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enLista, primero]);
  const imagenDe = (avatar?: string) => base + (cartilla.heroes.find((h) => h.id === avatar)?.imagen ?? cartilla.imagenes?.portada ?? '');
  const quitar = (id: string, descartar = false) => {
    setAviso('');
    setDescartando(null);
    const activoAntes = perfilActivo();
    void quitarPerfil(id, descartar).then((r) => {
      if (r === 'pendiente') {
        setDescartando(id);
        setAviso('Ese niño tiene juego sin subir, así que conéctese a internet y vuelva a intentarlo para no perderlo; además, para subirlo, el niño debe volver a entrar con su tarjeta y tener internet.');
      } else if (activoAntes === id) olvidarMundo();
    });
  };
  const nombreDescartando = perfiles.find((p) => p.id === descartando)?.apodo;

  const hechas = territorio.misiones.filter((m) => progreso.misiones[m.id]);
  const faroles = territorio.misiones.filter((m) => !m.opcional);
  const encendidos = faroles.filter((m) => progreso.misiones[m.id]).length;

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
  const CARAS = ['😄', '🙂', '🤔'];
  const NOMBRE_CARA = ['contento', 'tranquilo', 'pensativo'];

  // La idea para hacer juntos: la del tema con más palabras por practicar; si no hay, la del último tema jugado.
  const conIdea = territorio.misiones.filter((m) => m.familia);
  const pendientes = (m: (typeof conIdea)[number]) => m.palabras.filter((p) => porRepasar.has(p.en)).length;
  const ultima = [...progreso.registro].reverse().find((e) => conIdea.some((m) => m.id === e.mision))?.mision;
  const deLaIdea = [...conIdea].sort((a, b) => pendientes(b) - pendientes(a)).find((m) => pendientes(m) > 0) ?? conIdea.find((m) => m.id === ultima) ?? hechas.find((m) => m.familia);

  // Las mismas frases se muestran y se leen en voz alta.
  const frases = {
    avance: `${territorio.nombre}: terminó ${encendidos} de ${faroles.length} misiones y ya tiene ${progreso.estrellas} ${progreso.estrellas === 1 ? 'calcomanía' : 'calcomanías'}.`,
    vecinos: progreso.ayudados.length ? `Ayudó a ${progreso.ayudados.length === 1 ? '1 vecino' : `${progreso.ayudados.length} vecinos`}.` : '',
    dias: dias ? `Esta semana practicó ${dias === 1 ? '1 día' : `${dias} días`}.` : '',
    repaso: repetidas.length ? `Volvió a jugar ${lista(repetidas.map((m) => `"${m.titulo}"`))}${mejoradas.length ? ' y le fue mejor que la primera vez' : ''}.` : '',
    superadas: superadas.length ? `Ahora ya le ${superadas.length === 1 ? 'sale' : 'salen'}: ${lista(superadas)}.` : '',
    sentir: `Al terminar las misiones eligió ${lista(sentir.map((n, i) => (n ? `${CARAS[i]} ${veces(n)}` : '')).filter(Boolean))}.`,
    preguntar: sentir[2] > sentir[0] ? 'Si quiere, pregúntele qué le pareció difícil.' : '',
    cierre: 'Usted no necesita saber inglés, porque él o ella le enseña, y con cinco minutos basta.',
    nota: 'Las calcomanías reconocen el esfuerzo en el cuaderno; no son la nota.',
  };
  const hayCaritas = sentir.some(Boolean);

  const leer = () => {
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
      hayCaritas ? `Al terminar las misiones dijo que se sintió ${lista(sentir.map((n, i) => (n ? `${NOMBRE_CARA[i]} ${veces(n)}` : '')).filter(Boolean))}.` : '',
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
    sonar('toque');
    setLeyendo(false);
    decir(p.en, cartilla.idiomaVoz);
  };
  const ficha = (p: Palabra) => (
    <li key={p.en}>
      <img src={base + p.icono} alt="" width="36" height="36" />
      <span>
        <strong lang="en">{p.en}</strong> <small>{p.es}</small>
      </span>
      <button type="button" className="familia__oir" onClick={() => oir(p)} aria-label={`Oír ${p.en}`}>
        🔊
      </button>
    </li>
  );

  return (
    <div className="familia">
      <div className="familia__hoja">
        <p className="familia__imprimir-solo">
          {cartilla.titulo} · {cartilla.materia}, grado {cartilla.grado} · {new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
        <header className="familia__cabeza">
          <h1>Lo que practicó en {cartilla.materia.toLowerCase()}</h1>
          <button type="button" className="familia__boton" onClick={onVolver}>
            Volver al juego
          </button>
        </header>

        {ninos.length > 1 && (
          <div className="familia__ninos" role="group" aria-label="Ver lo de">
            {ninos.map((n) => (
              <button key={n.id} type="button" className="familia__nino" aria-pressed={n.id === activo} onClick={() => (callar(), setLeyendo(false), cambiarNino(n.id))}>
                <img src={imagenDe(n.avatar)} alt="" width="48" height="48" />
                <span>{n.apodo}</span>
              </button>
            ))}
          </div>
        )}

        <div className="familia__pestanas familia__pantalla-solo" role="tablist" aria-label="Secciones para la familia">
          <button
            type="button"
            role="tab"
            className="familia__pestana"
            aria-selected={pestana === 'resumen'}
            onClick={() => (callar(), setLeyendo(false), setPestana('resumen'))}
          >
            Resumen
          </button>
          <button
            type="button"
            role="tab"
            className="familia__pestana"
            aria-selected={pestana === 'mi-dia'}
            onClick={() => (callar(), setLeyendo(false), setPestana('mi-dia'))}
          >
            Mi día
          </button>
          <button
            type="button"
            role="tab"
            className="familia__pestana"
            aria-selected={pestana === 'buzon'}
            onClick={() => (callar(), setLeyendo(false), setPestana('buzon'))}
          >
            Buzón
          </button>
        </div>

        {pestana !== 'resumen' ? (
          <Suspense fallback={<p>Cargando…</p>}>
            <VistaMiDiaBuzon
              vista={pestana}
              estudianteId={activo}
              apodo={ninos.find((n) => n.id === activo)?.apodo ?? 'Sin tarjeta'}
              cartillaId={cartilla.id}
              idiomaVoz={cartilla.idiomaHistoria}
            />
          </Suspense>
        ) : hechas.length === 0 ? (
          <p>Todavía no hay misiones completas, pero cuando termine la primera, aquí verá las palabras que practicó.</p>
        ) : (
          <div className="familia__resumen">
            <div className="familia__resumen-principal">
              <button type="button" className="familia__boton familia__boton--claro" onClick={leer} aria-pressed={leyendo}>
                {leyendo ? '⏹ Detener' : '🔊 Escuchar este resumen'}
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
                      Son palabras que todavía está aprendiendo. <span className="familia__pantalla-solo">Toque 🔊 para oírlas y pídale que las repita con usted.</span>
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
                  <p>
                    {frases.sentir} {frases.preguntar}
                  </p>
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

              <button type="button" className="familia__boton" onClick={() => window.print()}>
                Imprimir
              </button>
            </div>
          </div>
        )}

        {hayAvanceBorrado() && (
          <button type="button" className="familia__boton familia__boton--claro" onClick={() => (recuperarProgreso(), onVolver())}>
            Recuperar el avance que se borró
          </button>
        )}
        {perfiles.length > 0 && (
          <section className="familia__celular">
            <h2>En este celular</h2>
            <p>Niños que entraron con su tarjeta: quitar uno lo borra de este celular, pero no de su cuenta del colegio.</p>
            <ul className="familia__lista-ninos">
              {perfiles.map((p) => (
                <li key={p.id}>
                  <img src={imagenDe(p.avatar)} alt="" width="40" height="40" />
                  <span>
                    {p.apodo} <small>{p.grupo}</small>
                  </span>
                  <button type="button" className="familia__boton familia__boton--claro" onClick={() => quitar(p.id)}>
                    Quitar de este celular
                  </button>
                </li>
              ))}
            </ul>
            <p role="status">{aviso}</p>
            {descartando && (
              <button type="button" className="familia__boton familia__boton--peligro" onClick={() => setConfirmarDescarte(true)}>
                Quitar y descartar lo pendiente
              </button>
            )}
          </section>
        )}

        {activo === INVITADO && (hechas.length > 0 || progreso.heroe) && (
          <button type="button" className="enlace familia__borrar" onClick={() => setBorrar(true)}>
            Empezar de nuevo: borrar el avance de «Sin tarjeta»
          </button>
        )}

        <p className="familia__adultos">
          <button type="button" className="enlace" onClick={() => navegar('/adultos')}>
            ¿Es docente o directivo? Entrar
          </button>
        </p>
      </div>

      {confirmarDescarte && descartando && (
        <div className="familia__confirmar" role="alertdialog" aria-label="Quitar y descartar lo pendiente">
          <div>
            <p>
              ¿Quitar a {nombreDescartando} de este celular y descartar lo que no ha subido? Esas misiones no llegarán a su cuenta del colegio desde este celular, aunque el avance que ya está en su cuenta no se toca.
            </p>
            <button type="button" className="familia__boton familia__boton--peligro" onClick={() => (setConfirmarDescarte(false), quitar(descartando, true))}>
              Sí, quitar y descartar
            </button>
            <button type="button" className="familia__boton familia__boton--claro" onClick={() => setConfirmarDescarte(false)}>
              No quitar
            </button>
          </div>
        </div>
      )}

      {borrar && (
        <div className="familia__confirmar" role="alertdialog" aria-label="Borrar el avance">
          <div>
            <p className="familia__quien">
              <img src={imagenDe(progreso.heroe)} alt="" width="48" height="48" />
              <strong>Sin tarjeta</strong>
            </p>
            <p>¿Borrar el avance de «Sin tarjeta» en este dispositivo? Se quitan las calcomanías, el álbum y lo que lleva puesto el personaje, aunque los niños con tarjeta no se tocan y durante 7 días se puede recuperar desde esta misma pantalla.</p>
            <BotonSostenido ms={MS_BORRAR} className="familia__boton familia__boton--peligro" onListo={onBorrar}>
              Borrar (mantenga presionado 2 segundos)
            </BotonSostenido>
            <button type="button" className="familia__boton familia__boton--claro" onClick={() => setBorrar(false)}>
              No borrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
