// Hoja de cuaderno imprimible para tareas juego (para niños sin celular en casa).
// Se muestra en pantalla como vista previa sobre "Para la familia" y, al imprimir con @media print,
// ocupa la página completa con renglones, margen de cuaderno y ejercicios adaptados a cada motor.
import { useEffect } from 'react';
import { Printer, Smiley, SmileyBlank, SmileyMeh, X } from '@phosphor-icons/react';
import { activarAudio, sonar } from '../audio';
import { fechaLargaCo } from '../horarioEscolar';
import { etiquetaMotor, type TareaJuego } from './datosFamilia';
import { FirmaHoja } from '../marca/FirmaHoja';

interface Props {
  tarea: TareaJuego;
  apodo: string;
  onCerrar: () => void;
  onImprimir?: () => void;
}

const RECTA_NUMEROS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const DECENA_CUADROS = Array.from({ length: 10 }, (_, i) => i);

function formatearOperacion(item: string): string {
  return item.replace(/\s*([+-])\s*/g, ' $1 ');
}

function EjercicioCuaderno({ motor, item, indice }: { motor: string; item: string; indice: number }) {
  if (motor === 'recta') {
    return (
      <li className="hoja-tarea__ejercicio">
        <div className="hoja-tarea__enunciado">
          <span className="hoja-tarea__num">{indice + 1}.</span>
          <strong className="hoja-tarea__op">{formatearOperacion(item)} =</strong>
          <span className="hoja-tarea__caja-resp" aria-label="Espacio para escribir la respuesta" />
        </div>
        <div className="hoja-tarea__recta" aria-hidden="true">
          {RECTA_NUMEROS.map((n) => (
            <span key={n} className="hoja-tarea__recta-marca">
              <span className="hoja-tarea__recta-raya" />
              <span>{n}</span>
            </span>
          ))}
        </div>
      </li>
    );
  }

  if (motor === 'bloques') {
    return (
      <li className="hoja-tarea__ejercicio">
        <div className="hoja-tarea__enunciado">
          <span className="hoja-tarea__num">{indice + 1}.</span>
          <strong className="hoja-tarea__op">{formatearOperacion(item)} =</strong>
          <span className="hoja-tarea__caja-resp" aria-label="Espacio para escribir el número" />
        </div>
        <div className="hoja-tarea__bloques" aria-hidden="true">
          <div className="hoja-tarea__decena">
            {DECENA_CUADROS.map((c) => (
              <span key={c} className="hoja-tarea__cuadro" />
            ))}
          </div>
          <span className="hoja-tarea__mas">+</span>
          <div className="hoja-tarea__dibujo-mini">Dibuja las unidades que faltan</div>
        </div>
      </li>
    );
  }

  if (motor === 'silabas') {
    const partes = item
      .split('-')
      .map((s) => s.trim())
      .filter(Boolean);
    const silabas = partes.length ? partes : [item];
    return (
      <li className="hoja-tarea__ejercicio">
        <div className="hoja-tarea__enunciado hoja-tarea__enunciado--silabas">
          <span className="hoja-tarea__num">{indice + 1}.</span>
          <span className="hoja-tarea__silabas">
            {silabas.map((s, idx) => (
              <span key={`${s}-${idx}`} className="hoja-tarea__silaba-caja">
                {s}
              </span>
            ))}
          </span>
          <span className="hoja-tarea__flecha" aria-hidden="true">
            →
          </span>
          <span className="hoja-tarea__renglon-corto" aria-label="Espacio para escribir la palabra completa" />
        </div>
        <div className="hoja-tarea__renglon-doble" aria-hidden="true" />
      </li>
    );
  }

  if (motor === 'memoria') {
    return (
      <li className="hoja-tarea__ejercicio hoja-tarea__ejercicio--fila">
        <div className="hoja-tarea__memoria-izq">
          <div className="hoja-tarea__enunciado">
            <span className="hoja-tarea__num">{indice + 1}.</span>
            <strong className="hoja-tarea__palabra" lang="en">
              {item}
            </strong>
          </div>
          <p className="hoja-tarea__pista">Escríbela en español y haz un dibujo pequeño:</p>
          <div className="hoja-tarea__renglon-doble" aria-hidden="true" />
        </div>
        <div className="hoja-tarea__caja-dibujo" aria-hidden="true">
          Dibujo
        </div>
      </li>
    );
  }

  return (
    <li className="hoja-tarea__ejercicio">
      <div className="hoja-tarea__enunciado">
        <span className="hoja-tarea__num">{indice + 1}.</span>
        <strong className="hoja-tarea__palabra">{item.replace(/-/g, ' ')}</strong>
      </div>
      <div className="hoja-tarea__renglon-doble" aria-hidden="true" />
      <div className="hoja-tarea__renglon-doble" aria-hidden="true" />
    </li>
  );
}

function instruccionCuaderno(motor: string): string {
  switch (motor) {
    case 'recta':
      return 'Usa un lápiz para dar los saltos sobre cada recta numérica y escribe el resultado dentro del recuadro.';
    case 'bloques':
      return 'Cuenta el grupo de diez, dibuja las unidades que faltan y escribe el número completo.';
    case 'silabas':
      return 'Lee cada sílaba en voz alta, únelas para formar la palabra y escríbela sobre el renglón.';
    case 'memoria':
      return 'Lee la palabra en inglés en voz alta, escribe su significado en español y dibújala en el recuadro.';
    default:
      return 'Resuelve cada punto en tu cuaderno o sobre los renglones de esta hoja y compártelo con tu profe en clase.';
  }
}

export function HojaTareaImprimir({ tarea, apodo, onCerrar, onImprimir }: Props) {
  useEffect(() => {
    const manejarTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', manejarTecla);
    return () => {
      window.removeEventListener('keydown', manejarTecla);
    };
  }, [onCerrar]);

  const items = tarea.contenido.items.length ? tarea.contenido.items : [tarea.tema || tarea.titulo];
  const nombreVisible = apodo && apodo !== 'Sin tarjeta' && apodo !== 'su niño' ? apodo : '';

  return (
    <div
      className="hoja-tarea-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Hoja imprimible de la tarea ${tarea.titulo}`}
    >
      <div className="hoja-tarea__barra-pantalla">
        <span className="hoja-tarea__barra-titulo">Hoja de cuaderno lista para imprimir</span>
        <div className="hoja-tarea__barra-botones">
          <button
            type="button"
            className="zfamilia__boton-colegio"
            onClick={() => {
              activarAudio();
              sonar('toque');
              if (onImprimir) onImprimir();
              else window.print();
            }}
          >
            <Printer size={20} weight="duotone" aria-hidden="true" />
            <span>Imprimir hoja</span>
          </button>
          <button
            type="button"
            className="zfamilia__volver"
            onClick={() => {
              activarAudio();
              sonar('toque');
              onCerrar();
            }}
          >
            <X size={20} weight="bold" aria-hidden="true" />
            <span>Cerrar</span>
          </button>
        </div>
      </div>

      <article className="hoja-tarea">
        <header className="hoja-tarea__encabezado">
          <div className="hoja-tarea__sello-marca">
            <strong>El Cuaderno de Goma</strong>
            <span>Hoja de tarea para trabajar en casa</span>
          </div>
          <div className="hoja-tarea__meta-chip">
            {tarea.materia} · {etiquetaMotor(tarea.contenido.motor)}
          </div>
        </header>

        <div className="hoja-tarea__datos">
          <p>
            <strong>Estudiante:</strong>{' '}
            {nombreVisible || <span className="hoja-tarea__linea-inline" />}
          </p>
          <p>
            <strong>Fecha:</strong> <span className="hoja-tarea__linea-inline" />
          </p>
          {tarea.hasta && (
            <p>
              <strong>Para entregar:</strong> {fechaLargaCo(tarea.hasta)}
            </p>
          )}
        </div>

        <section className="hoja-tarea__intro">
          <h1>{tarea.titulo}</h1>
          {tarea.tema && <p className="hoja-tarea__tema">Tema: {tarea.tema}</p>}
          <p className="hoja-tarea__instruccion">{instruccionCuaderno(tarea.contenido.motor)}</p>
        </section>

        <ol className="hoja-tarea__lista">
          {items.map((item, idx) => (
            <EjercicioCuaderno key={`${item}-${idx}`} motor={tarea.contenido.motor} item={item} indice={idx} />
          ))}
        </ol>

        <footer className="hoja-tarea__pie">
          <div className="hoja-tarea__sentir">
            <strong>¿Cómo te sentiste haciendo esta tarea? Encierra una carita:</strong>
            <div className="hoja-tarea__caritas">
              <span>
                <Smiley size={24} weight="duotone" aria-hidden="true" /> Contento
              </span>
              <span>
                <SmileyMeh size={24} weight="duotone" aria-hidden="true" /> Tranquilo
              </span>
              <span>
                <SmileyBlank size={24} weight="duotone" aria-hidden="true" /> Con dudas
              </span>
            </div>
          </div>
          <div className="hoja-tarea__firma">
            <strong>Observación o firma de la familia:</strong>
            <div className="hoja-tarea__renglon-doble" aria-hidden="true" />
          </div>
        </footer>
        {/* El nombre ya sale en la firma, una por hoja física, en el margen inferior: no se repite en el encabezado impreso. */}
        <FirmaHoja />
      </article>
    </div>
  );
}
