// Subvista infantil "Mis logros": pelota sin accesorios, estelas y calcomanías por conductas.
// Sin puntajes, sin rankings y sin emojis; todo suena y se dice en voz alta al tocarlo.
import { useEffect, useMemo, useState } from 'react';
import {
  Basketball,
  Confetti,
  Hash,
  LockSimple,
  Medal,
  Palette,
  PencilSimple,
  PlusMinus,
  Sparkle,
  SpeakerHigh,
  X,
} from '@phosphor-icons/react';
import { activarAudio, decir, sonar, sonarBum } from '../audio';
import { CALCOMANIAS, Calcomania } from '../Calcomania';
import { dibujo } from '../marca';
import { Pelota, PelotaSvg } from '../Pelota';
import {
  COLORES_PELOTA,
  colorPelotaDe,
  DISENOS_PELOTA,
  ESTELAS_PELOTA,
  iconoPelota,
  infoColorPelota,
  infoPelota,
  pelotaDe,
  resolverEstelaPelota,
  type ColorPelota,
  type DisenoPelota,
  type IdEstelaPelota,
} from '../pelotas';
import { elegirColorPelota, elegirEstela, elegirPelota, INVITADO, useProgreso, type Conducta } from '../progreso';
import {
  CALCOMANIAS_EJEMPLO,
  detectarCalcomaniasNuevas,
  guardarCalcomaniasVistas,
  leerCalcomaniasVistas,
  type CalcomaniaNueva,
  type ConteoCalcomanias,
} from './datosFamilia';

interface Props {
  estudianteId?: string;
  idiomaVoz: string;
}

const CONDUCTAS_VISIBLES: Exclude<Conducta, 'anterior' | 'buen_companero' | 'superacion'>[] = [
  'participar',
  'completar',
  'pronunciar',
  'colaborar',
  'mejorar',
  'autoevaluar',
];

function IconoEstela({ id, colores }: { id: IdEstelaPelota; colores: readonly string[] }) {
  if (id === 'numeros') return <Hash size={28} weight="duotone" aria-hidden="true" />;
  if (id === 'signos') return <PlusMinus size={28} weight="duotone" aria-hidden="true" />;
  if (id === 'utiles') return <PencilSimple size={28} weight="duotone" aria-hidden="true" />;
  return (
    <span
      className="logros__chispas-disco"
      style={{ background: `conic-gradient(${[...colores, colores[0]].join(', ')})` }}
      aria-hidden="true"
    />
  );
}

function MiniPelota({ diseno }: { diseno: DisenoPelota }) {
  const [sinImg, setSinImg] = useState(false);
  if (sinImg) {
    return (
      <span className="logros__pelota-mini" aria-hidden="true">
        <PelotaSvg diseno={diseno} color="original" rebotando={false} />
      </span>
    );
  }
  return (
    <img
      className="logros__pelota-img"
      src={iconoPelota(diseno)}
      alt=""
      width="42"
      height="42"
      draggable={false}
      onError={() => setSinImg(true)}
    />
  );
}

export function VistaLogros({ estudianteId = INVITADO, idiomaVoz }: Props) {
  const progreso = useProgreso();
  const [rebote, setRebote] = useState(0);
  const [fiestaNuevas, setFiestaNuevas] = useState<CalcomaniaNueva[]>([]);
  const [mostrarFiesta, setMostrarFiesta] = useState(false);
  const diseno: DisenoPelota = pelotaDe(progreso.pelota);
  const color: ColorPelota = colorPelotaDe(progreso.colorPelota);
  const infoColor = infoColorPelota(color);
  const misionesHechas = Object.keys(progreso.misiones).length;
  const estelaActiva = resolverEstelaPelota(progreso.estela, misionesHechas);

  const usarEjemplo = estudianteId === INVITADO && progreso.registro.length === 0;
  const conteosActuales = useMemo<ConteoCalcomanias>(() => {
    const mapa: ConteoCalcomanias = {};
    for (const conducta of CONDUCTAS_VISIBLES) {
      mapa[conducta] = usarEjemplo
        ? (CALCOMANIAS_EJEMPLO[conducta] ?? 0)
        : progreso.registro.filter((e) => e.conducta === conducta).length;
    }
    return mapa;
  }, [usarEjemplo, progreso.registro]);

  const conteoPorConducta = (conducta: Exclude<Conducta, 'anterior'>): number =>
    conteosActuales[conducta] ?? 0;
  const totalCalcomanias = CONDUCTAS_VISIBLES.reduce((acc, c) => acc + conteoPorConducta(c), 0);

  const firmaConteos = CONDUCTAS_VISIBLES.map((c) => `${c}:${conteosActuales[c] ?? 0}`).join('|');

  // Fiesta la primera vez que entra después de ganar una calcomanía; se recuerda en cuaderno.nino.<id>.calcomaniasVistas.
  useEffect(() => {
    const vistas = leerCalcomaniasVistas(estudianteId);
    const nuevas = detectarCalcomaniasNuevas(conteosActuales, vistas, usarEjemplo);
    if (nuevas.length > 0) {
      setFiestaNuevas(nuevas);
      setMostrarFiesta(true);
      guardarCalcomaniasVistas(estudianteId, conteosActuales);
      activarAudio();
      sonar('fiesta');
      const nombres = nuevas.map((n) => CALCOMANIAS[n.conducta]?.nombre ?? n.conducta);
      const frase =
        nombres.length === 1
          ? `¡Fiesta en tus logros! Ganaste una calcomanía nueva de ${nombres[0]}.`
          : `¡Fiesta en tus logros! Ganaste calcomanías nuevas de ${nombres.join(' y ')}.`;
      decir(frase, idiomaVoz || 'es-CO');
    } else if (vistas === null) {
      guardarCalcomaniasVistas(estudianteId, conteosActuales);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estudianteId, firmaConteos]);

  const conductasNuevasSet = useMemo(
    () => new Set(fiestaNuevas.map((n) => n.conducta)),
    [fiestaNuevas],
  );

  const leerResumen = () => {
    activarAudio();
    sonar('estrella');
    decir(
      `Aquí están tus logros. Tienes ${totalCalcomanias} calcomanías, y tu pelota es de ${infoPelota(diseno).nombre}. Toca una pelota, una estela o una calcomanía para escucharla.`,
      idiomaVoz || 'es-CO',
    );
  };

  const elegirDiseno = (id: DisenoPelota) => {
    activarAudio();
    elegirPelota(id);
    sonarBum();
    setRebote((n) => n + 1);
    decir(infoPelota(id).saludo, idiomaVoz || 'es-CO');
  };

  const seleccionarColor = (id: ColorPelota) => {
    activarAudio();
    elegirColorPelota(id);
    sonarBum();
    setRebote((n) => n + 1);
    const nuevoColor = infoColorPelota(id);
    decir(
      id === 'original'
        ? `Tu pelota volvió a su color clásico.`
        : `Elegiste el color ${nuevoColor.nombre} para tu pelota.`,
      idiomaVoz || 'es-CO',
    );
  };

  return (
    <section aria-label="Mis logros" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="subvista__encabezado">
        <div>
          <h2 className="subvista__titulo">Mis logros</h2>
          <p className="subvista__intro">
            Llevas {totalCalcomanias} {totalCalcomanias === 1 ? 'calcomanía' : 'calcomanías'} ganadas por tu esfuerzo en el cuaderno.
          </p>
        </div>
        <button
          type="button"
          className="casa__btn-icono casa__btn-icono--voz"
          aria-label="Escuchar tus logros"
          onClick={leerResumen}
        >
          <SpeakerHigh size={26} weight="duotone" aria-hidden="true" />
        </button>
      </div>

      {/* Pequeña fiesta cuando hay calcomanía nueva aún no vista */}
      {mostrarFiesta && fiestaNuevas.length > 0 && (
        <section className="logros__fiesta" role="status" aria-live="polite" aria-label="Celebración de calcomanía nueva">
          <div className="logros__fiesta-confeti" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="logros__fiesta-cuerpo">
            <img
              className="casa__aviso-goma-img"
              src={dibujo('goma-celebrar')}
              alt=""
              width="68"
              height="78"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="logros__fiesta-txt">
              <span className="logros__fiesta-insignia">
                <Confetti size={18} weight="duotone" aria-hidden="true" />
                <span>{fiestaNuevas.length === 1 ? '¡Calcomanía nueva!' : '¡Calcomanías nuevas!'}</span>
              </span>
              <strong>
                {fiestaNuevas.length === 1
                  ? '¡Qué alegría! Ganaste una calcomanía nueva.'
                  : `¡Qué alegría! Ganaste ${fiestaNuevas.length} calcomanías nuevas.`}
              </strong>
              <div className="logros__fiesta-items">
                {fiestaNuevas.map((item) => {
                  const info = CALCOMANIAS[item.conducta];
                  return (
                    <span key={item.conducta} className="logros__fiesta-item">
                      <Calcomania tipo={item.conducta} alto={36} />
                      <span>
                        {info?.nombre ?? item.conducta}
                        {item.cantidadNueva > 1 ? ` (+${item.cantidadNueva})` : ''}
                      </span>
                    </span>
                  );
                })}
              </div>
              <div className="casa__aviso-acciones">
                <button
                  type="button"
                  className="btn-nino-principal"
                  onClick={() => {
                    activarAudio();
                    sonar('fiesta');
                    const nombres = fiestaNuevas.map((n) => CALCOMANIAS[n.conducta]?.nombre ?? n.conducta);
                    decir(
                      nombres.length === 1
                        ? `¡Felicitaciones! Ganaste tu calcomanía nueva de ${nombres[0]}.`
                        : `¡Felicitaciones! Ganaste calcomanías nuevas de ${nombres.join(' y ')}.`,
                      idiomaVoz || 'es-CO',
                    );
                  }}
                >
                  <SpeakerHigh size={20} weight="duotone" aria-hidden="true" />
                  <span>Escuchar fiesta</span>
                </button>
                <button
                  type="button"
                  className="btn-nino-suave"
                  onClick={() => {
                    activarAudio();
                    sonar('toque');
                    setMostrarFiesta(false);
                  }}
                >
                  <X size={20} weight="bold" aria-hidden="true" />
                  <span>¡Qué alegría!</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Bloque 1: Tu pelota sin accesorios */}
      <div className="logros__bloque">
        <h3 className="logros__bloque-titulo">
          <Basketball size={26} weight="duotone" aria-hidden="true" />
          <span>Tu pelota</span>
        </h3>
        <button
          type="button"
          className="logros__escenario"
          style={{
            background: `radial-gradient(circle at 50% 35%, #ffffff 0%, ${infoColor.suave} 100%)`,
            borderColor: infoColor.borde,
          }}
          aria-label={`Tu pelota de ${infoPelota(diseno).nombre}, color ${infoColor.nombre}, tócala para hacerla rebotar y escuchar su saludo`}
          onClick={() => {
            activarAudio();
            sonarBum();
            setRebote((n) => n + 1);
            decir(infoPelota(diseno).saludo, idiomaVoz || 'es-CO');
          }}
        >
          <span className="logros__pelota-caja">
            <Pelota
              key={`${diseno}-${color}-${estelaActiva.id}-${rebote}`}
              diseno={diseno}
              color={color}
              estela={estelaActiva.id}
              misionesHechas={Math.max(misionesHechas, 4)}
              tam={88}
              rebotando
              sonido={false}
              mostrarEstela
            />
          </span>
          <span style={{ fontWeight: 700, fontSize: 16 }}>
            Pelota de {infoPelota(diseno).nombre}
            {color !== 'original' ? ` · ${infoColor.nombre}` : ''}
          </span>
        </button>

        <div className="logros__pelotas" role="group" aria-label="Elegir diseño de tu pelota">
          {DISENOS_PELOTA.map((p) => (
            <button
              key={p.id}
              type="button"
              className="logros__pelota-item"
              aria-pressed={diseno === p.id}
              onClick={() => elegirDiseno(p.id)}
            >
              <MiniPelota diseno={p.id} />
              <span>{p.nombre}</span>
            </button>
          ))}
        </div>

        <h4 className="logros__subtitulo">
          <Palette size={22} weight="duotone" aria-hidden="true" />
          <span>Color de tu pelota</span>
        </h4>
        <div className="logros__colores" role="group" aria-label="Elegir color de tu pelota">
          {COLORES_PELOTA.map((c) => (
            <button
              key={c.id}
              type="button"
              className="logros__color-item"
              aria-pressed={color === c.id}
              onClick={() => seleccionarColor(c.id)}
            >
              <span
                className="logros__color-muestra"
                style={{ background: c.hex, borderColor: c.borde }}
                aria-hidden="true"
              />
              <span>{c.nombre}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bloque 2: Tus estelas */}
      <div className="logros__bloque">
        <h3 className="logros__bloque-titulo">
          <Sparkle size={26} weight="duotone" aria-hidden="true" />
          <span>Tus estelas</span>
        </h3>
        <div className="logros__estelas" role="group" aria-label="Elegir estela de tu pelota">
          {ESTELAS_PELOTA.map((e) => {
            const abierta = usarEjemplo ? e.misiones <= 2 : misionesHechas >= e.misiones;
            const elegida = estelaActiva.id === e.id;
            return (
              <button
                key={e.id}
                type="button"
                className={`logros__estela-btn${abierta ? '' : ' logros__estela-btn--cerrada'}`}
                aria-pressed={elegida}
                onClick={() => {
                  activarAudio();
                  if (!abierta) {
                    sonar('intenta');
                    decir(
                      `La estela de ${e.nombre} se abre cuando completes ${e.misiones} actividades en Jugar.`,
                      idiomaVoz || 'es-CO',
                    );
                    return;
                  }
                  elegirEstela(e.id);
                  sonar('acierto');
                  setRebote((n) => n + 1);
                  decir(`Elegiste la estela de ${e.nombre}.`, idiomaVoz || 'es-CO');
                }}
              >
                {abierta ? (
                  <IconoEstela id={e.id} colores={e.colores} />
                ) : (
                  <LockSimple size={26} weight="duotone" aria-hidden="true" />
                )}
                <span>{e.nombre}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bloque 3: Calcomanías por conductas */}
      <div className="logros__bloque">
        <h3 className="logros__bloque-titulo">
          <Medal size={26} weight="duotone" aria-hidden="true" />
          <span>Tus calcomanías</span>
        </h3>
        <div className="logros__calcomanias">
          {CONDUCTAS_VISIBLES.map((clave) => {
            const info = CALCOMANIAS[clave];
            const cuenta = conteoPorConducta(clave);
            const esNueva = conductasNuevasSet.has(clave);
            return (
              <button
                key={clave}
                type="button"
                className={`logros__calco-btn${cuenta === 0 ? ' logros__calco-btn--pendiente' : ''}${esNueva ? ' logros__calco-btn--nueva' : ''}`}
                onClick={() => {
                  activarAudio();
                  sonar(esNueva ? 'fiesta' : cuenta > 0 ? 'estrella' : 'toque');
                  const frase =
                    cuenta > 0
                      ? `${info.nombre}. ${esNueva ? '¡Acabas de ganar una nueva! ' : ''}Tienes ${cuenta === 1 ? 'una calcomanía' : `${cuenta} calcomanías`} de esta conducta.`
                      : `${info.nombre}. Muy pronto podrás ganar tu primera calcomanía aquí.`;
                  decir(frase, idiomaVoz || 'es-CO');
                }}
              >
                {esNueva && <span className="logros__calco-nueva-tag">¡Nueva!</span>}
                <Calcomania tipo={clave} alto={40} />
                <span>{info.nombre}</span>
                <span className="logros__calco-cuenta">{cuenta}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
