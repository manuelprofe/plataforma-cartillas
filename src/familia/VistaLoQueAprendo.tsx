// Subvista infantil "Lo que aprendo": los temas del pensum de su grado, por materia y periodo. Tocar un
// tema lo lee en voz alta, y «Repasar» abre su repaso. La marca «Ya lo practiqué» sale solo de lo que el
// niño hizo de verdad: la misión del mundo o el repaso terminado.
import { useEffect, useMemo, useState } from 'react';
import { BookOpen, BookOpenText, CheckCircle, GlobeHemisphereWest, MathOperations, Palette, Play, SpeakerHigh } from '@phosphor-icons/react';
import { activarAudio, decir, sonar } from '../audio';
import { cargarIndice } from '../materiales/datos';
import { cargarPensum, MATERIAS } from '../pensum/datos';
import { useProgreso } from '../progreso';
import { temasConRepaso, vistaRepaso } from '../repaso/datos';
import type { Cartilla } from '../tipos';

interface Props {
  cartilla: Cartilla;
  idiomaVoz: string;
  /** Cartilla y periodo donde estaba al salir de un repaso. */
  volverA?: string;
}

const PERIODOS = [1, 2, 3, 4] as const;
const ICONOS = { Matemáticas: MathOperations, Español: BookOpenText, Inglés: GlobeHemisphereWest, Artística: Palette };
const CLAVES: Record<(typeof MATERIAS)[number], string> = { Matemáticas: 'matematicas', Español: 'espanol', Inglés: 'ingles', Artística: 'artistica' };

interface Tema {
  id: string;
  nombre: string;
  resumen: string;
  periodo: number;
  misiones: string[];
}

/** Los temas de la cartilla con el periodo de su unidad; los que no tienen unidad son los del comienzo del año. */
async function cargarTemas(id: string): Promise<Tema[]> {
  const [indice, pensum] = await Promise.all([cargarIndice(id), cargarPensum(id)]);
  const periodos = new Map(pensum.unidades.map((u) => [u.id, u.periodo['4']]));
  return indice.temas.map((t) => ({
    id: t.id,
    nombre: t.nombre,
    resumen: t.titulo === t.nombre ? '' : t.titulo,
    periodo: periodos.get(t.unidad ?? '') ?? 1,
    misiones: (t.misiones ?? []).map((m) => m.id),
  }));
}

export function VistaLoQueAprendo({ cartilla, idiomaVoz, volverA }: Props) {
  const progreso = useProgreso();
  const grado = cartilla.id.split('-').pop() ?? '3';
  const [inicioCartilla, inicioPeriodo] = (volverA ?? '').split('.');
  const [id, setId] = useState(inicioCartilla?.endsWith(`-${grado}`) ? inicioCartilla : cartilla.id);
  const [periodo, setPeriodo] = useState<number>(Number(inicioPeriodo) || 1);
  const [todos, setTodos] = useState<Tema[] | null | 'error'>(null);
  const [conRepaso, setConRepaso] = useState<string[]>([]);
  const voz = idiomaVoz || 'es-CO';

  useEffect(() => {
    let vivo = true;
    setTodos(null);
    setConRepaso([]);
    cargarTemas(id).then(
      (t) => vivo && setTodos(t),
      () => vivo && setTodos('error'),
    );
    void temasConRepaso(id).then((t) => vivo && setConRepaso(t));
    return () => {
      vivo = false;
    };
  }, [id]);

  const temas = useMemo(
    () =>
      (Array.isArray(todos) ? todos : [])
        .filter((t) => t.periodo === periodo)
        .map((t) => ({ ...t, practicado: progreso.vistas.includes(vistaRepaso(id, t.id)) || t.misiones.some((m) => progreso.misiones[m]) })),
    [todos, periodo, progreso, id],
  );

  const practicados = temas.filter((t) => t.practicado).length;
  const tocar = (texto: string) => {
    activarAudio();
    sonar('toque');
    decir(texto, voz);
  };

  return (
    <section className="aprendo" aria-label="Lo que aprendo">
      <div className="aprendo__materias" role="group" aria-label="Elegir materia">
        {MATERIAS.map((m) => {
          const Icono = ICONOS[m];
          return (
          <button
            key={m}
            type="button"
            className="aprendo__periodo-btn"
            aria-pressed={id === `${CLAVES[m]}-${grado}`}
            onClick={() => {
              setId(`${CLAVES[m]}-${grado}`);
              tocar(m);
            }}
          >
            <Icono size={24} weight="duotone" aria-hidden="true" />
            {m}
          </button>
          );
        })}
      </div>
      <div className="aprendo__periodos" role="group" aria-label="Elegir periodo escolar">
        {PERIODOS.map((p) => (
          <button
            key={p}
            type="button"
            className="aprendo__periodo-btn aprendo__periodo-btn--num"
            aria-label={`Periodo ${p}`}
            aria-pressed={periodo === p}
            onClick={() => {
              setPeriodo(p);
              tocar(`Periodo ${p}`);
            }}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="subvista__encabezado">
        <p className="subvista__intro">
          Periodo {periodo}{practicados > 0 ? `: ya practicaste ${practicados} de ${temas.length}` : ''}
        </p>
        <button
          type="button"
          className="casa__btn-icono casa__btn-icono--voz"
          aria-label="Escuchar lo que aprendes en este periodo"
          onClick={() => tocar(`En el periodo ${periodo} vamos a aprender: ${temas.map((t) => t.nombre).join(', ')}.`)}
        >
          <SpeakerHigh size={26} weight="duotone" aria-hidden="true" />
        </button>
      </div>

      {todos === 'error' && <p role="status">No pudimos traer los temas, así que conéctate a internet y vuelve a entrar.</p>}
      <div className="subvista__lista">
        {temas.map((t) => (
          <div key={t.id} className={`aprendo__tema${t.practicado ? ' aprendo__tema--practicado' : ''}`}>
            <button type="button" className="aprendo__tema-leer" onClick={() => tocar(`${t.nombre}. ${t.resumen}${t.practicado ? ' Este tema ya lo practicaste.' : ''}`)}>
              <span className="aprendo__tema-ico" aria-hidden="true">
                {t.practicado ? <CheckCircle size={30} weight="duotone" /> : <BookOpen size={28} weight="duotone" />}
              </span>
              <span className="aprendo__tema-cuerpo">
                <span className="aprendo__tema-titulo">{t.nombre}</span>
                {t.resumen && <span className="aprendo__tema-desc">{t.resumen}</span>}
                {t.practicado && <span className="aprendo__estado aprendo__estado--si">Ya lo practiqué</span>}
              </span>
            </button>
            {conRepaso.includes(t.id) && (
              <a className="aprendo__repasar" href={`/repasar/${id}/${encodeURIComponent(t.id)}?de=${id}.${periodo}`} aria-label={`Repasar ${t.nombre}`}>
                <Play size={24} weight="fill" aria-hidden="true" />
                Repasar
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
