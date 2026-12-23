// Mundo de español: la biblioteca de Renglón. Cada misión es un libro y cada tema, un estante;
// los cuentos llevan tapa ilustrada. Un libro terminado lleva su cinta y el que sigue brilla.
// Los periodos que aún no tienen libros se ven como estantes cerrados al final.
import { useEffect, useLayoutEffect, useRef } from 'react';
import '@fontsource/outfit/latin-800.css';
import type { Accesorio, Estela, Heroe, Territorio } from '../tipos';
import { useProgreso } from '../progreso';
import { estados, porTema, useCelebrarPeriodo, useEntrada, useVestidor } from './comun';
import { sonar } from '../audio';
import './biblioteca.css';
import { rutaDibujo } from '../dibujoColor';

/** Color de la tapa de cada estante, en orden. */
const TAPAS = ['#f08a5d', '#6cc3d5', '#b08bd8', '#f6c445', '#7fc97f', '#ef7aa1', '#8aa1f2'];

interface Props {
  territorio: Territorio;
  /** Un territorio por periodo: de ahí salen la bienvenida y el paisaje de cada uno. */
  periodos: Territorio[];
  heroe: Heroe;
  etapas: string[];
  estelas: Estela[];
  accesorios: Accesorio[];
  base: string;
  voz: string;
  onEntrar: (indice: number) => void;
  /** Periodo que el niño eligió al entrar: la vista arranca ahí (si no es el de la parada actual). */
  periodoVisto?: number;
}

export function Biblioteca({ territorio, periodos, heroe, etapas, estelas, accesorios, base, voz, onEntrar, periodoVisto }: Props) {
  const progreso = useProgreso();
  const misiones = territorio.misiones;
  const estado = estados(misiones, progreso, false);
  const siguiente = estado.findIndex((e) => e === 'libre');
  const grupos = porTema(misiones);
  const periodo = (i: number) => misiones[i]?.periodo ?? 1;
  const numeros = [...new Set(misiones.map((m) => m.periodo ?? 1))];
  const ultimo = numeros[numeros.length - 1] ?? 1;
  const sala = useRef<HTMLDivElement>(null);
  const { abrir, decirGuia, dialogo, hablando } = useEntrada({
    territorio,
    base,
    voz,
    onEntrar,
  });
  const estela = estelas.find((e) => e.id === progreso.estela && progreso.estrellas >= e.estrellas) ?? estelas[0];
  const vestir = useVestidor({
    heroe,
    base,
    progreso,
    vestidor: { accesorios, estelas, estela: estela?.id ?? '' },
    alTocarCerrada: () => {},
  });
  const guia = territorio.personajes[territorio.guia];

  // Al volver, el estante del libro que sigue queda a la vista.
  useLayoutEffect(() => {
    const pedido = periodoVisto && siguiente >= 0 && periodo(siguiente) !== periodoVisto ? misiones.findIndex((m) => (m.periodo ?? 1) === periodoVisto) : -1;
    const libro = pedido >= 0 ? sala.current?.querySelectorAll('.libro')[pedido] : sala.current?.querySelector('.libro--ahora');
    libro?.scrollIntoView({ block: 'center' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Al terminar un periodo, el guía celebra que se abrió el siguiente.
  useCelebrarPeriodo(misiones, progreso, periodos, decirGuia);

  useEffect(() => {
    if (!Object.keys(progreso.misiones).length) {
      const t = window.setTimeout(() => decirGuia(`¡Hola, soy ${guia?.nombre}! Esta es mi biblioteca: cada libro es un cuento o un juego, así que toca el que brilla.`), 600);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tocar = (i: number) => {
    if (estado[i] === 'dormida') {
      sonar('intenta');
      decirGuia(
        periodo(i) > 1 && misiones.every((_, k) => periodo(k) !== periodo(i) || estado[k] === 'dormida')
          ? 'Estos libros se abren cuando termines los del estante de arriba.'
          : 'Este libro todavía duerme, así que primero lee el que está antes en el estante.',
      );
      return;
    }
    abrir(i);
  };

  return (
    <div className="biblioteca" ref={sala}>
      <header className="biblioteca__cabeza">
        <img src={rutaDibujo(base, guia?.imagen)} alt="" draggable={false} />
        <div>
          <strong>{territorio.nombre}</strong>
          <span>Periodo 1 · {etapas[0]}</span>
        </div>
      </header>

      {numeros.map((p) => (
        <section key={p} className="biblioteca__periodo" aria-label={`Periodo ${p}`}>
          {p > 1 && (
            <header className="biblioteca__paisaje">
              {periodos[p - 1]?.fondo && <img src={base + periodos[p - 1].fondo} alt="" loading="lazy" draggable={false} />}
              <div>
                <strong>{periodos[p - 1]?.nombre}</strong>
                <span>
                  Periodo {p} · {etapas[p - 1]}
                </span>
              </div>
            </header>
          )}
          <div className="biblioteca__mueble">
            {grupos.map((g, k) =>
              periodo(g.indices[0]) !== p ? null : (
                <section key={k} className="estante" aria-label={g.tema === 'repaso' ? 'Repaso' : g.tema}>
                  <h2 className="estante__tema">{g.tema === 'repaso' ? 'Repaso' : g.tema}</h2>
                  <div className="estante__libros">
                    {g.indices.map((i) => {
                      const m = misiones[i];
                      const cuento = m.plantilla === 'cuento';
                      return (
                        <button
                          key={m.id}
                          type="button"
                          className={`nodo libro libro--${estado[i]}${cuento ? ' libro--cuento' : ''}${i === siguiente ? ' libro--ahora' : ''}`}
                          style={{
                            ['--tapa' as string]: TAPAS[k % TAPAS.length],
                          }}
                          onClick={() => tocar(i)}
                          aria-label={m.titulo}
                        >
                          <span className="libro__tapa">
                            <img src={rutaDibujo(base, m.icono)} alt="" draggable={false} />
                          </span>
                          <span className="libro__titulo">{m.titulo}</span>
                          {estado[i] === 'hecha' && <span className="libro__cinta" aria-hidden="true" />}
                          {estado[i] === 'dormida' && (
                            <span className="libro__candado" aria-hidden="true">
                              🔒
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>
              ),
            )}
          </div>
        </section>
      ))}

      <div className="biblioteca__pronto">
        {etapas.slice(ultimo).map((nombre, k) => (
          <div key={nombre} className="estante-cerrado">
            <span aria-hidden="true">🔒</span>
            <strong>Periodo {k + ultimo + 1}</strong>
            {nombre}
            <small>Pronto</small>
          </div>
        ))}
      </div>

      {!hablando && !vestir.abierto && (
        <div className="utiles">
          {vestir.boton}
          {vestir.sonido}
        </div>
      )}
      {vestir.panel}
      {dialogo}
    </div>
  );
}
