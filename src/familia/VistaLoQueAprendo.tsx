// Subvista infantil "Lo que aprendo": cuenta el pensum del periodo al niño con palabras claras
// y marca visualmente lo que ya practicó. Todo suena y se lee en voz alta al tocarlo.
import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle, Compass, SpeakerHigh } from '@phosphor-icons/react';
import { activarAudio, decir, sonar } from '../audio';
import { cargarPensum, porPeriodo, type Pensum } from '../pensum/datos';
import { useProgreso } from '../progreso';
import type { Cartilla, Territorio } from '../tipos';
import { TEMAS_APRENDO_EJEMPLO, type TemaAprendo } from './datosFamilia';

interface Props {
  cartilla: Cartilla;
  territorio: Territorio;
  idiomaVoz: string;
}

const PERIODOS = [1, 2, 3, 4] as const;

function resumenParaNino(temas: readonly string[]): string {
  const primero = temas[0]?.trim();
  if (!primero) return 'Juegos y actividades para practicar en clase.';
  if (primero.length <= 58) return primero;
  return `${primero.slice(0, 55).replace(/\s+\S*$/, '')}…`;
}

function normalizarClave(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function VistaLoQueAprendo({ cartilla, territorio, idiomaVoz }: Props) {
  const progreso = useProgreso();
  const [periodo, setPeriodo] = useState<number>(1);
  const [pensum, setPensum] = useState<Pensum | null>(null);

  useEffect(() => {
    let vivo = true;
    void cargarPensum(cartilla.id).then(
      (p) => {
        if (vivo) setPensum(p);
      },
      () => {
        if (vivo) setPensum(null);
      },
    );
    return () => {
      vivo = false;
    };
  }, [cartilla.id]);

  const temasDelPeriodo = useMemo<TemaAprendo[]>(() => {
    const misionesCompletas = Object.keys(progreso.misiones).length;
    if (pensum) {
      const grupo = porPeriodo(pensum).find((g) => g.numero === periodo);
      if (grupo && grupo.unidades.length > 0) {
        return grupo.unidades.map((u, idx) => {
          const claveUnidad = normalizarClave(u.titulo);
          const misionPorIdOTitulo = territorio.misiones.find((m) => {
            if (m.id === u.id || m.id.includes(u.id)) return true;
            const claveMision = normalizarClave(m.titulo);
            return claveMision.length > 4 && (claveMision.includes(claveUnidad) || claveUnidad.includes(claveMision));
          });
          const misionRelacionada = misionPorIdOTitulo ?? (periodo === 1 ? territorio.misiones[idx] : undefined);
          const practicado = misionRelacionada
            ? Boolean(progreso.misiones[misionRelacionada.id])
            : periodo === 1 && misionesCompletas > 0 && idx < misionesCompletas;
          return {
            id: u.id,
            periodo,
            materia: pensum.materia,
            tituloNino: u.titulo,
            resumenNino: resumenParaNino(u.temas),
            practicado,
            misionId: misionRelacionada?.id,
          };
        });
      }
    }
    return TEMAS_APRENDO_EJEMPLO.filter((t) => t.periodo === periodo);
  }, [pensum, periodo, progreso.misiones, territorio.misiones]);

  const practicados = temasDelPeriodo.filter((t) => t.practicado).length;

  const leerPeriodo = () => {
    activarAudio();
    sonar('toque');
    const lista = temasDelPeriodo.map((t) => t.tituloNino).join(', ');
    decir(
      `En el periodo ${periodo} vamos a aprender: ${lista}. Ya practicaste ${practicados} de ${temasDelPeriodo.length} temas.`,
      idiomaVoz || 'es-CO',
    );
  };

  return (
    <section aria-label="Lo que aprendo" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="subvista__encabezado">
        <div>
          <h2 className="subvista__titulo">Lo que aprendo</h2>
          <p className="subvista__intro">
            Periodo {periodo}: ya practicaste {practicados} de {temasDelPeriodo.length}{' '}
            {temasDelPeriodo.length === 1 ? 'tema' : 'temas'}.
          </p>
        </div>
        <button
          type="button"
          className="casa__btn-icono casa__btn-icono--voz"
          aria-label="Escuchar lo que aprendes en este periodo"
          onClick={leerPeriodo}
        >
          <SpeakerHigh size={26} weight="duotone" aria-hidden="true" />
        </button>
      </div>

      <div className="aprendo__periodos" role="group" aria-label="Elegir periodo escolar">
        {PERIODOS.map((p) => (
          <button
            key={p}
            type="button"
            className="aprendo__periodo-btn"
            aria-pressed={periodo === p}
            onClick={() => {
              activarAudio();
              sonar('toque');
              setPeriodo(p);
              decir(`Periodo ${p}`, idiomaVoz || 'es-CO');
            }}
          >
            Periodo {p}
          </button>
        ))}
      </div>

      <div className="subvista__lista">
        {temasDelPeriodo.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`aprendo__tema${t.practicado ? ' aprendo__tema--practicado' : ''}`}
            onClick={() => {
              activarAudio();
              sonar(t.practicado ? 'acierto' : 'toque');
              const cierre = t.practicado ? 'Este tema ya lo practicaste.' : 'Este tema lo vas a explorar muy pronto.';
              decir(`${t.tituloNino}. ${t.resumenNino}. ${cierre}`, idiomaVoz || 'es-CO');
            }}
          >
            <span className="aprendo__tema-ico" aria-hidden="true">
              {t.practicado ? <CheckCircle size={30} weight="duotone" /> : <BookOpen size={28} weight="duotone" />}
            </span>
            <span className="aprendo__tema-cuerpo">
              <span className="tarea-card__motor" style={{ alignSelf: 'flex-start' }}>
                {t.materia}
              </span>
              <span className="aprendo__tema-titulo">{t.tituloNino}</span>
              <span className="aprendo__tema-desc">{t.resumenNino}</span>
              <span className={`aprendo__estado ${t.practicado ? 'aprendo__estado--si' : 'aprendo__estado--proximo'}`}>
                {t.practicado ? (
                  <>
                    <CheckCircle size={16} weight="duotone" aria-hidden="true" />
                    <span>Ya lo practiqué</span>
                  </>
                ) : (
                  <>
                    <Compass size={16} weight="duotone" aria-hidden="true" />
                    <span>Por explorar</span>
                  </>
                )}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
