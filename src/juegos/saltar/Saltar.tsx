// Plantilla de juego "saltar" (Saltar a la respuesta, matemáticas, transición a 2.°).
// Arriba: hoja de cuaderno con Goma, la pregunta en voz y texto y los dibujos de los objetos.
// Abajo: paisaje cafetero con la pelota real del niño y tres piedras flotantes con números.
// Al tocar una piedra, la pelota salta rebotando hasta ella con requestAnimationFrame y transform;
// si acierta, celebra con estela y pasa a la siguiente; si no, la piedra se hunde suave, la pelota
// vuelve y Goma da la pista con calma, sin vidas, sin cronómetro y sin castigo.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PropsJuego } from '../../tipos';
import { CierreMision } from '../CierreMision';
import { CuentaPensar, usePensar } from '../pensar';
import { Pelota } from '../../Pelota';
import { PISO_PELOTA, PROPORCION_PELOTA, pelotaDe } from '../../pelotas';
import { useProgreso } from '../../progreso';
import { callar, decir, sonar, sonarBum } from '../../audio';
import { DibujoObjeto, PaisajeCafetero } from './dibujos';
import {
  avanzarPregunta,
  calcularArcoSalto,
  crearEstado,
  ecuacionTexto,
  iniciarSalto,
  preguntaActual,
  puedeElegir,
  resolverAterrizaje,
  terminarRebote,
  type EstadoSaltar,
  type PuntoPlano,
} from './motor';
import './saltar.css';
import { IcBocina, IcCerrar } from '../iconos';

const TAM_PELOTA = 74;
const ALTO_PELOTA = Math.round(TAM_PELOTA * PROPORCION_PELOTA);
const MS_SALTO = 400;
const MS_REGRESO = 360;
const MS_HUNDIDO = 240;
const MS_ACIERTO = 1350;
const MS_REDUCIDO_SALTO = 60;
const MS_REDUCIDO_ACIERTO = 380;

const prefiereSinMovimiento = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Saltar(props: PropsJuego) {
  const { mision, base, idiomaVoz, imagenFiesta, onTerminar, onSalir } = props;
  const preguntas = mision.saltar ?? [];
  const progreso = useProgreso();
  const disenoPelota = pelotaDe(progreso.pelota);
  const misionesHechas = Object.keys(progreso.misiones).length;

  const [estado, setEstado] = useState<EstadoSaltar>(() => crearEstado(preguntas));
  const pensar = usePensar(estado.indice);
  const [enAire, setEnAire] = useState(false);
  const [direccion, setDireccion] = useState<1 | -1>(1);

  const estadoRef = useRef(estado);
  estadoRef.current = estado;

  const campoRef = useRef<HTMLDivElement>(null);
  const inicioRef = useRef<HTMLDivElement>(null);
  const piedrasRef = useRef<(HTMLButtonElement | null)[]>([]);
  const pelotaCapaRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const esperasRef = useRef<number[]>([]);
  const posActualRef = useRef<PuntoPlano>({ x: 0, y: 0 });

  const luego = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    esperasRef.current.push(id);
    return id;
  }, []);

  const limpiarAnimacion = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    esperasRef.current.forEach(clearTimeout);
    esperasRef.current = [];
  }, []);

  useEffect(
    () => () => {
      limpiarAnimacion();
      callar();
    },
    [limpiarAnimacion],
  );

  // Sin preguntas en el contenido no hay juego: se vuelve al mapa sin errores.
  useEffect(() => {
    if (!preguntas.length) onSalir();
  }, [preguntas.length, onSalir]);

  /** Calcula la coordenada de la esquina superior izquierda de Pelota para apoyar su sombra en (cx, cy). */
  const puntoDeApoyo = useCallback((cx: number, cy: number): PuntoPlano => {
    return {
      x: Math.round(cx - TAM_PELOTA / 2),
      y: Math.round(cy - ALTO_PELOTA * PISO_PELOTA),
    };
  }, []);

  const puntoInicio = useCallback((): PuntoPlano => {
    const campo = campoRef.current;
    const inicio = inicioRef.current;
    if (!campo || !inicio) return { x: 140, y: 40 };
    const rc = campo.getBoundingClientRect();
    const ri = inicio.getBoundingClientRect();
    return puntoDeApoyo(ri.left - rc.left + ri.width / 2, ri.top - rc.top + ri.height * 0.78);
  }, [puntoDeApoyo]);

  const puntoPiedra = useCallback(
    (indiceOpcion: number): PuntoPlano => {
      const campo = campoRef.current;
      const piedra = piedrasRef.current[indiceOpcion];
      if (!campo || !piedra) return puntoInicio();
      const rc = campo.getBoundingClientRect();
      const rp = piedra.getBoundingClientRect();
      return puntoDeApoyo(rp.left - rc.left + rp.width / 2, rp.top - rc.top + rp.height * 0.34);
    },
    [puntoDeApoyo, puntoInicio],
  );

  const aplicarTransform = useCallback((x: number, y: number, sx = 1, sy = 1) => {
    posActualRef.current = { x, y };
    const capa = pelotaCapaRef.current;
    if (!capa) return;
    capa.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  }, []);

  const ubicarEnReposo = useCallback(() => {
    const destino =
      estadoRef.current.plataformaPelota === null
        ? puntoInicio()
        : puntoPiedra(estadoRef.current.plataformaPelota);
    aplicarTransform(destino.x, destino.y, 1, 1);
  }, [aplicarTransform, puntoInicio, puntoPiedra]);

  // Mantiene la pelota alineada al prado o piedra si cambia el tamaño de pantalla.
  useLayoutEffect(() => {
    if (estado.fase === 'cierre') return;
    ubicarEnReposo();
    const campo = campoRef.current;
    if (!campo || typeof ResizeObserver === 'undefined') return;
    const obs = new ResizeObserver(() => {
      if (rafRef.current === null) ubicarEnReposo();
    });
    obs.observe(campo);
    return () => obs.disconnect();
  }, [estado.fase, estado.indice, ubicarEnReposo]);

  // Al abrir cada pregunta, la voz la lee sola y la pelota espera en el prado inicial.
  const actual = preguntaActual(estado);
  useEffect(() => {
    if (estado.fase === 'cierre' || !actual) return;
    ubicarEnReposo();
    const t = window.setTimeout(() => decir(actual.texto, idiomaVoz), 260);
    return () => clearTimeout(t);
    // Solo al cambiar de pregunta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estado.indice, estado.fase === 'cierre']);

  /** Anima el salto parabólico con transform y requestAnimationFrame (sin re-render por cuadro). */
  const animarSalto = useCallback(
    (origen: PuntoPlano, destino: PuntoPlano, alturaArco: number, duracionMs: number, alTerminar: () => void) => {
      setDireccion(destino.x >= origen.x ? 1 : -1);
      if (prefiereSinMovimiento()) {
        aplicarTransform(destino.x, destino.y, 1, 1);
        luego(alTerminar, MS_REDUCIDO_SALTO);
        return;
      }

      setEnAire(true);
      const inicioMs = performance.now();

      const paso = (ahora: number) => {
        const t = Math.min(1, (ahora - inicioMs) / duracionMs);
        const cuadro = calcularArcoSalto(origen, destino, t, alturaArco);
        aplicarTransform(cuadro.x, cuadro.y, cuadro.escalaX, cuadro.escalaY);
        if (t < 1) {
          rafRef.current = requestAnimationFrame(paso);
        } else {
          rafRef.current = null;
          aplicarTransform(destino.x, destino.y, 1, 1);
          setEnAire(false);
          alTerminar();
        }
      };

      rafRef.current = requestAnimationFrame(paso);
    },
    [aplicarTransform, luego],
  );

  const tocarPiedra = (indiceOpcion: number) => {
    const actualEstado = estadoRef.current;
    if (!puedeElegir(actualEstado) || pensar.pensando) return;
    limpiarAnimacion();

    const enSalto = iniciarSalto(actualEstado, indiceOpcion);
    setEstado(enSalto);
    estadoRef.current = enSalto;
    sonarBum();

    const origen = puntoInicio();
    const destino = puntoPiedra(indiceOpcion);

    animarSalto(origen, destino, 78, MS_SALTO, () => {
      const { estado: resuelto, acierto } = resolverAterrizaje(estadoRef.current);
      setEstado(resuelto);
      estadoRef.current = resuelto;

      if (acierto) {
        sonarBum();
        sonar('acierto');
        decir(resuelto.mensaje, idiomaVoz);
        const pausa = prefiereSinMovimiento() ? MS_REDUCIDO_ACIERTO : MS_ACIERTO;
        luego(() => {
          const siguiente = avanzarPregunta(estadoRef.current);
          setEstado(siguiente);
          estadoRef.current = siguiente;
          if (siguiente.fase === 'cierre') {
            sonar('fiesta');
          } else {
            const baseInicio = puntoInicio();
            aplicarTransform(baseInicio.x, baseInicio.y, 1, 1);
          }
        }, pausa);
        return;
      }

      // Respuesta errada: la piedra se hunde suave, Goma dice la pista y la pelota vuelve sin castigo.
      sonar('intenta');
      decir(resuelto.mensaje, idiomaVoz);
      const esperaHundido = prefiereSinMovimiento() ? MS_REDUCIDO_SALTO : MS_HUNDIDO;
      luego(() => {
        const desdeHundido = { x: destino.x, y: destino.y + 12 };
        const vuelta = puntoInicio();
        animarSalto(desdeHundido, vuelta, 54, MS_REGRESO, () => {
          sonarBum();
          const listo = terminarRebote(estadoRef.current);
          setEstado(listo);
          estadoRef.current = listo;
          aplicarTransform(vuelta.x, vuelta.y, 1, 1);
        });
      }, esperaHundido);
    });
  };

  const escucharOtraVez = () => {
    sonar('toque');
    if (estado.mensaje) decir(estado.mensaje, idiomaVoz);
  };

  if (!preguntas.length) return null;

  const cierre = estado.fase === 'cierre';
  const tamObjeto = actual && Math.max(actual.a, actual.b) >= 6 ? 30 : 34;

  return (
    <div className="mision saltar">
      <header className="mision__barra saltar__barra">
        <button type="button" className="boton-salir" onClick={onSalir} aria-label="Volver al mapa">
          <IcCerrar />
        </button>
        {!cierre && (
          <div className="saltar__progreso" aria-label={`Pregunta ${estado.indice + 1} de ${preguntas.length}`}>
            <span className="saltar__contador">
              Pregunta {estado.indice + 1} de {preguntas.length}
            </span>
            <div className="saltar__barras" aria-hidden="true">
              {preguntas.map((_, i) => (
                <span
                  key={i}
                  className={`saltar__barra-paso${
                    i < estado.indice || (i === estado.indice && estado.fase === 'acierto')
                      ? ' saltar__barra-paso--hecha'
                      : i === estado.indice
                        ? ' saltar__barra-paso--ahora'
                        : ''
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </header>

      {!cierre && actual && (
        <main className="saltar__escena">
          <PaisajeCafetero />

          {/* Hoja de cuaderno arriba: Goma, pregunta en voz y texto, objetos y botón para escuchar */}
          <section className="saltar__hoja" aria-label="Pregunta">
            <div className="saltar__hoja-cabecera">
              <img
                className="saltar__goma"
                src={`${base}personajes/goma-saludar.webp`}
                alt="Goma"
                width="56"
                height="62"
                draggable={false}
              />
              <p className={`saltar__texto saltar__texto--${estado.tipoMensaje}`} data-tipo={estado.tipoMensaje} role="status" aria-live="polite">
                {estado.mensaje}
              </p>
              <button
                type="button"
                className="saltar__oir"
                onClick={escucharOtraVez}
                aria-label="Escuchar otra vez"
              >
                <span aria-hidden="true"><IcBocina /></span>
              </button>
            </div>

            <div className="saltar__visual" aria-label={ecuacionTexto(actual, estado.fase === 'acierto')}>
              {actual.operacion === 'suma' ? (
                <div className="saltar__grupos">
                  <div className="saltar__grupo">
                    {Array.from({ length: actual.a }, (_, i) => (
                      <DibujoObjeto key={`a-${i}`} tipo={actual.objeto} tam={tamObjeto} />
                    ))}
                  </div>
                  <span className="saltar__signo" aria-hidden="true">
                    +
                  </span>
                  <div className="saltar__grupo">
                    {Array.from({ length: actual.b }, (_, i) => (
                      <DibujoObjeto key={`b-${i}`} tipo={actual.objeto} tam={tamObjeto} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="saltar__grupos">
                  <div className="saltar__grupo saltar__grupo--resta">
                    {Array.from({ length: actual.a }, (_, i) => (
                      <DibujoObjeto key={`r-${i}`} tipo={actual.objeto} tachado={i >= actual.a - actual.b} tam={tamObjeto} />
                    ))}
                  </div>
                </div>
              )}

              <p className="saltar__ecuacion" aria-hidden="true">
                {ecuacionTexto(actual, estado.fase === 'acierto')}
              </p>
            </div>
          </section>

          {/* Valle con la pelota del niño y las tres piedras flotantes */}
          <section className={`saltar__campo${pensar.pensando ? ' saltar__campo--pensando' : ''}`} ref={campoRef} aria-label="Piedras con respuestas">
            <CuentaPensar p={pensar} />
            <div className="saltar__inicio" ref={inicioRef} aria-hidden="true" />

            <div
              ref={pelotaCapaRef}
              className="saltar__pelota-capa"
              data-fase={estado.fase}
              data-en={estado.plataformaPelota === null ? 'inicio' : String(estado.plataformaPelota)}
            >
              <Pelota
                diseno={disenoPelota}
                estela={progreso.estela}
                misionesHechas={misionesHechas}
                tam={TAM_PELOTA}
                rebotando={enAire || estado.fase === 'acierto'}
                sonido={enAire}
                direccion={direccion}
                mostrarEstela
                etiqueta="Tu pelota lista para saltar"
              />
            </div>

            <div className="saltar__piedras">
              {actual.opciones.map((valor, i) => {
                const esBien = estado.fase === 'acierto' && estado.elegida === i;
                const esHundida = estado.hundida === i;
                const esIntentada = estado.intentadas.includes(i) && !esBien;
                return (
                  <button
                    key={`${estado.indice}-${valor}`}
                    ref={(el) => {
                      piedrasRef.current[i] = el;
                    }}
                    type="button"
                    data-valor={valor}
                    disabled={!puedeElegir(estado)}
                    onClick={() => tocarPiedra(i)}
                    aria-label={`Saltar a la piedra ${valor}`}
                    className={`saltar__piedra saltar__piedra--pos-${i}${esBien ? ' saltar__piedra--bien' : ''}${esHundida ? ' saltar__piedra--hunde' : ''}${esIntentada ? ' saltar__piedra--intentada' : ''}`}
                  >
                    {esBien && (
                      <span className="saltar__bum" aria-hidden="true">
                        ¡BUM!
                      </span>
                    )}
                    <span className="saltar__numero">{valor}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {cierre && (
        <CierreMision
          mision={mision}
          errores={estado.errores}
          base={base}
          imagenFiesta={imagenFiesta}
          alRegistrar={() => {}}
          onTerminar={onTerminar}
        />
      )}
    </div>
  );
}
