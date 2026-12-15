// Herramientas de aula sin internet (Temporizador con Goma, Equipos al azar y Medidor de ruido)
// y Vista al proyectar (modo telón seguro) del Panel "Hoy" (ficha docs/fichas/panel-hoy.md).
// El medidor de ruido usa el micrófono en tiempo real solo dentro del aparato: nunca graba ni envía audio.
// Al proyectar nunca aparecen caritas de ánimo ni alertas individuales de tareas o buzón.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { dibujo, type Personaje } from '../marca';
import { elegirCartillaMateriales } from '../materiales/datos';
import { navegar } from '../navegacion';
import { iconoPelota, pelotaDe } from '../pelotas';
import { Boton } from './base';
import { Icono } from './Icono';
import type { GrupoDoc, Nino } from './docente';

export type TabProyectorHoy = 'clase' | 'timer' | 'equipos' | 'ruido' | 'turno' | 'pelotas';

const COLORES_EQUIPO = ['#1f3866', '#246346', '#7d4d05', '#513c8c', '#96294a', '#165a72'];

function fmtTiempo(seg: number): string {
  const m = Math.floor(seg / 60);
  const s = seg % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function sonarCampanaSuave() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const ahora = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ahora + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.14, ahora + i * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + i * 0.14 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ahora + i * 0.14);
      osc.stop(ahora + i * 0.14 + 0.48);
    });
    window.setTimeout(() => void ctx.close().catch(() => undefined), 1200);
  } catch {
    // Audio bloqueado por el navegador: el aviso visual igual funciona.
  }
}

function mezclarLista<T>(lista: T[]): T[] {
  const copia = lista.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// ---------------------------------------------------------------- Temporizador con Goma

export interface EstadoTimer {
  total: number;
  restante: number;
  corriendo: boolean;
  elegir: (segundos: number) => void;
  sumar30: () => void;
  alternar: () => void;
  reiniciar: () => void;
}

export function useTemporizador(inicial = 180): EstadoTimer {
  const [total, setTotal] = useState(inicial);
  const [restante, setRestante] = useState(inicial);
  const [corriendo, setCorriendo] = useState(false);

  useEffect(() => {
    if (!corriendo) return;
    const id = window.setInterval(() => {
      setRestante((prev) => {
        if (prev <= 1) {
          setCorriendo(false);
          sonarCampanaSuave();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [corriendo]);

  return {
    total,
    restante,
    corriendo,
    elegir: (seg) => {
      setCorriendo(false);
      setTotal(seg);
      setRestante(seg);
    },
    sumar30: () => {
      setTotal((t) => t + 30);
      setRestante((r) => r + 30);
    },
    alternar: () => {
      if (corriendo) {
        setCorriendo(false);
      } else {
        setRestante((r) => (r <= 0 ? total : r));
        setCorriendo(true);
      }
    },
    reiniciar: () => {
      setCorriendo(false);
      setRestante(total);
    },
  };
}

export function TemporizadorGoma({
  timer,
  enProyector = false,
  alProyectar,
}: {
  timer: EstadoTimer;
  enProyector?: boolean;
  alProyectar?: () => void;
}) {
  const pct = timer.total > 0 ? timer.restante / timer.total : 0;
  const r = 82;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);
  const pose: Personaje = timer.restante === 0 ? 'goma-celebrar' : timer.corriendo && timer.restante <= 10 ? 'goma-senalar' : 'goma-saludar';
  const colorAro = timer.restante === 0 ? '#246346' : timer.restante <= 10 ? '#b23c5e' : '#1f3866';
  const textoEstado =
    timer.restante === 0
      ? 'Tiempo cumplido, así que Goma felicita al grupo por su trabajo.'
      : timer.corriendo
        ? 'En marcha y funcionando sin internet.'
        : 'Elija un tiempo y toque Iniciar para empezar.';

  return (
    <div className="hoy-timer" data-herramienta="temporizador">
      <div className={`hoy-timer__anillo${enProyector ? ' hoy-timer__anillo--grande' : ''}`}>
        <svg className="hoy-timer__aro" viewBox="0 0 190 190" aria-hidden="true">
          <circle cx="95" cy="95" r={r} fill="none" stroke="#e4eaf3" strokeWidth="12" />
          <circle
            cx="95"
            cy="95"
            r={r}
            fill="none"
            stroke={colorAro}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={c.toFixed(1)}
            strokeDashoffset={offset.toFixed(1)}
          />
        </svg>
        <div className="hoy-timer__centro">
          <img src={dibujo(pose)} alt="" width={enProyector ? 56 : 44} height={enProyector ? 72 : 56} />
          <span className="hoy-timer__cifra" role="timer" aria-live="off">
            {fmtTiempo(timer.restante)}
          </span>
        </div>
      </div>

      <p className="meta" role="status">
        {textoEstado}
      </p>

      <div className="hoy-presets" role="group" aria-label="Tiempos rápidos">
        {[60, 180, 300, 600].map((s) => (
          <button
            key={s}
            type="button"
            className="hoy-chip"
            aria-pressed={timer.total === s}
            onClick={() => timer.elegir(s)}
          >
            {s / 60} min
          </button>
        ))}
        <button type="button" className="hoy-chip" onClick={timer.sumar30}>
          +30 s
        </button>
      </div>

      <div className="hoy-botones-par" style={{ width: '100%' }}>
        <Boton variante="primario" onClick={timer.alternar}>
          {timer.corriendo ? 'Pausar' : 'Iniciar'}
        </Boton>
        <Boton onClick={timer.reiniciar}>Reiniciar</Boton>
      </div>

      {!enProyector && alProyectar && (
        <Boton ancho icono="proyectar" onClick={alProyectar}>
          Mostrar temporizador en proyector
        </Boton>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Equipos al azar

export function EquiposAlAzar({
  ninos,
  enProyector = false,
  alProyectar,
  alCambiarEquipos,
}: {
  ninos: Nino[];
  enProyector?: boolean;
  alProyectar?: () => void;
  alCambiarEquipos?: (grupos: Nino[][]) => void;
}) {
  const opciones = useMemo(() => {
    if (ninos.length <= 4) return [2];
    if (ninos.length <= 8) return [2, 3, 4];
    if (ninos.length <= 15) return [2, 3, 4, 5];
    return [2, 4, 5, 6];
  }, [ninos.length]);

  const [cantidad, setCantidad] = useState(() => (ninos.length >= 12 ? 4 : 2));
  const [orden, setOrden] = useState<Nino[]>(() => mezclarLista(ninos));

  // Si cambia la lista de niños, refresca el reparto manteniendo el número elegido.
  useEffect(() => {
    setOrden(mezclarLista(ninos));
  }, [ninos]);

  const cantidadEfectiva = Math.max(1, Math.min(cantidad, Math.max(1, ninos.length)));

  const grupos = useMemo(() => {
    const res: Nino[][] = Array.from({ length: cantidadEfectiva }, () => []);
    orden.forEach((n, idx) => res[idx % cantidadEfectiva].push(n));
    return res;
  }, [orden, cantidadEfectiva]);

  useEffect(() => {
    alCambiarEquipos?.(grupos);
  }, [grupos, alCambiarEquipos]);

  if (ninos.length === 0) {
    return (
      <p className="sec">
        Todavía no hay niños en este grupo, así que cuando los agregue en Grupo podrá armar equipos al azar sin internet.
      </p>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }} data-herramienta="equipos">
      <div className="hoy-presets" role="group" aria-label="Cantidad de equipos">
        {opciones.map((c) => (
          <button
            key={c}
            type="button"
            className="hoy-chip"
            aria-pressed={cantidadEfectiva === c}
            onClick={() => {
              setCantidad(c);
              setOrden(mezclarLista(ninos));
            }}
          >
            {c} equipos
          </button>
        ))}
      </div>

      <div className="hoy-botones-par">
        <Boton variante="primario" onClick={() => setOrden(mezclarLista(ninos))}>
          Mezclar al azar
        </Boton>
        {!enProyector && alProyectar ? (
          <Boton icono="proyectar" onClick={alProyectar}>
            Ver en proyector
          </Boton>
        ) : (
          <span className="hoy-etiqueta" style={{ justifyContent: 'center' }}>
            Solo apodos y pelotas
          </span>
        )}
      </div>

      <div className={`hoy-equipos-lista${enProyector ? ' hoy-equipos-lista--proyector' : ''}`}>
        {grupos.map((miembros, i) => {
          const color = COLORES_EQUIPO[i % COLORES_EQUIPO.length];
          return (
            <div key={i} className="hoy-equipo" style={{ borderLeft: `4px solid ${color}` }}>
              <div className="hoy-equipo__titulo" style={{ color }}>
                <span>Equipo {i + 1}</span>
                <span className="meta">
                  {miembros.length} {miembros.length === 1 ? 'niño' : 'niños'}
                </span>
              </div>
              <div className="hoy-equipo__miembros">
                {miembros.map((n) => (
                  <span key={n.id} className="hoy-equipo__pill">
                    <img src={iconoPelota(pelotaDe(n.pelota))} alt="" width="24" height="24" />
                    <span>{n.apodo}</span>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Medidor de ruido (sin grabar ni enviar)

function infoRuido(nivel: number): { texto: string; color: string; pose: Personaje } {
  if (nivel < 40) return { texto: 'Ambiente tranquilo', color: '#246346', pose: 'goma-saludar' };
  if (nivel < 72) return { texto: 'Conversación de trabajo', color: '#7d4d05', pose: 'goma-saludar' };
  return { texto: 'Muy alto · bajemos la voz', color: '#96294a', pose: 'goma-senalar' };
}

export function MedidorRuido({
  enProyector = false,
  alProyectar,
}: {
  enProyector?: boolean;
  alProyectar?: () => void;
}) {
  const [nivel, setNivel] = useState(22);
  const [modo, setModo] = useState<'reposo' | 'microfono' | 'simulado'>('reposo');
  const [aviso, setAviso] = useState('');
  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);

  const detener = useCallback(() => {
    window.cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (ctxRef.current) {
      void ctxRef.current.close().catch(() => undefined);
      ctxRef.current = null;
    }
    setModo('reposo');
  }, []);

  useEffect(() => detener, [detener]);

  const alternarMicrofono = async () => {
    if (modo === 'microfono') {
      detener();
      return;
    }
    detener();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setAviso('Este navegador no permite abrir el micrófono aquí, pero puede ensayar el medidor con Probar simulación o con el control deslizante.');
      return;
    }
    try {
      setAviso('');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) {
        stream.getTracks().forEach((t) => t.stop());
        setAviso('Este aparato no admite el medidor en vivo, así que puede usar Probar simulación.');
        return;
      }
      const ctx = new Ctx();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const datos = new Uint8Array(analyser.frequencyBinCount);
      streamRef.current = stream;
      ctxRef.current = ctx;
      setModo('microfono');

      const medir = () => {
        if (!streamRef.current) return;
        analyser.getByteTimeDomainData(datos);
        let sum = 0;
        for (let i = 0; i < datos.length; i++) {
          const v = (datos[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / datos.length);
        setNivel(Math.min(100, Math.round(rms * 320)));
        rafRef.current = window.requestAnimationFrame(medir);
      };
      medir();
    } catch {
      detener();
      setAviso('No se pudo activar el micrófono porque faltó permiso, así que puede probar con Probar simulación.');
    }
  };

  const alternarSimulacion = () => {
    if (modo === 'simulado') {
      detener();
      return;
    }
    detener();
    setAviso('');
    setModo('simulado');
    let fase = 0;
    const animar = () => {
      fase += 0.05;
      const v = Math.round(48 + Math.sin(fase) * 32 + Math.cos(fase * 2.3) * 14);
      setNivel(Math.max(10, Math.min(96, v)));
      rafRef.current = window.requestAnimationFrame(animar);
    };
    animar();
  };

  const info = infoRuido(nivel);

  return (
    <div className="hoy-ruido" data-herramienta="ruido">
      <img src={dibujo(info.pose)} alt="" width={enProyector ? 74 : 58} height={enProyector ? 95 : 74} />
      <p className="hoy-ruido__estado" style={{ color: info.color }} role="status">
        {info.texto}
      </p>
      <div className="hoy-ruido__barra" role="meter" aria-label="Nivel de ruido en el salón" aria-valuemin={0} aria-valuemax={100} aria-valuenow={nivel}>
        <div className="hoy-ruido__relleno" style={{ width: `${Math.max(8, nivel)}%`, background: info.color }} />
      </div>
      <div className="hoy-botones-par" style={{ width: '100%' }}>
        <Boton variante="primario" icono="microfono" onClick={() => void alternarMicrofono()}>
          {modo === 'microfono' ? 'Detener micrófono' : 'Usar micrófono'}
        </Boton>
        <Boton onClick={alternarSimulacion}>
          {modo === 'simulado' ? 'Detener prueba' : 'Probar simulación'}
        </Boton>
      </div>
      <label className="hoy-ruido__slider meta">
        Ajuste manual para ensayar sin micrófono:
        <input
          type="range"
          min={5}
          max={98}
          value={nivel}
          onChange={(e) => {
            detener();
            setNivel(Number(e.target.value));
          }}
        />
      </label>
      {aviso && (
        <p className="mensaje mensaje--error" role="alert" style={{ textAlign: 'left', width: '100%' }}>
          {aviso}
        </p>
      )}
      <p className="hoy-nota-privacidad">
        El micrófono solo mide el volumen en tiempo real dentro de este aparato, porque nunca graba, guarda ni envía ningún audio a internet.
      </p>
      {!enProyector && alProyectar && (
        <Boton ancho icono="proyectar" onClick={alProyectar}>
          Mostrar medidor en proyector
        </Boton>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Tu turno (participación motivadora, sin marcas negativas)

const FRASES_TURNO = ['¡Tú puedes!', 'Te escuchamos', 'Es tu momento', '¡Adelante con confianza!'];

export function TuTurno({
  ninos,
  pasaron,
  enProyector = false,
  alRegistrarPaso,
  alReiniciarRonda,
  alDarCalcomania,
  alProyectar,
}: {
  ninos: Nino[];
  pasaron: string[];
  enProyector?: boolean;
  alRegistrarPaso: (id: string) => void;
  alReiniciarRonda: () => void;
  alDarCalcomania?: (ids: string[], motivo: 'participar' | 'colaborar') => void;
  alProyectar?: () => void;
}) {
  const pendientes = useMemo(() => ninos.filter((n) => !pasaron.includes(n.id)), [ninos, pasaron]);
  const [actualId, setActualId] = useState<string | null>(() => {
    if (!pendientes.length) return null;
    return pendientes[Math.floor(Math.random() * pendientes.length)].id;
  });
  const [fraseIdx, setFraseIdx] = useState(0);
  const [eligiendoAmigo, setEligiendoAmigo] = useState(false);
  const [confirmacion, setConfirmacion] = useState<string | null>(null);

  const actual = useMemo(() => pendientes.find((n) => n.id === actualId) ?? null, [pendientes, actualId]);
  const companeros = useMemo(() => (actual ? ninos.filter((n) => n.id !== actual.id) : []), [ninos, actual]);

  const sortearOtro = (excluirId?: string) => {
    const base = excluirId && pendientes.length > 1 ? pendientes.filter((n) => n.id !== excluirId) : pendientes;
    if (!base.length) {
      setActualId(null);
      return;
    }
    const elegido = base[Math.floor(Math.random() * base.length)];
    setActualId(elegido.id);
    setFraseIdx((i) => (i + 1) % FRASES_TURNO.length);
    setEligiendoAmigo(false);
  };

  useEffect(() => {
    if (actualId && !pendientes.some((n) => n.id === actualId)) {
      if (pendientes.length > 0) {
        setActualId(pendientes[Math.floor(Math.random() * pendientes.length)].id);
      } else {
        setActualId(null);
      }
      setEligiendoAmigo(false);
    }
  }, [pendientes, actualId]);

  if (ninos.length === 0) {
    return (
      <p className="sec">
        No hay niños presentes en este grupo, así que agregue niños o revise la asistencia del día para usar Tu turno sin internet.
      </p>
    );
  }

  if (pendientes.length === 0) {
    return (
      <div className="hoy-turno" data-herramienta="turno">
        <img src={dibujo('goma-celebrar')} alt="" width={enProyector ? 78 : 60} height={enProyector ? 100 : 76} />
        <h3 className="hoy-turno__frase">Todos los niños presentes ya tuvieron su turno hoy</h3>
        <p className="meta">Puede empezar una nueva ronda cuando quiera para seguir practicando juntos.</p>
        <Boton
          variante="primario"
          ancho
          onClick={() => {
            alReiniciarRonda();
            setConfirmacion(null);
          }}
        >
          Empezar nueva ronda
        </Boton>
      </div>
    );
  }

  const elegirLoIntento = () => {
    if (!actual) return;
    alDarCalcomania?.([actual.id], 'participar');
    alRegistrarPaso(actual.id);
    setConfirmacion(`${actual.apodo} recibió la calcomanía de participar.`);
    setEligiendoAmigo(false);
  };

  const elegirConAmigo = (amigo: Nino) => {
    if (!actual) return;
    alDarCalcomania?.([actual.id, amigo.id], 'colaborar');
    alRegistrarPaso(actual.id);
    setConfirmacion(`${actual.apodo} y ${amigo.apodo} recibieron la calcomanía de colaborar.`);
    setEligiendoAmigo(false);
  };

  const elegirPaso = () => {
    if (!actual) return;
    setConfirmacion(null);
    // Vuelve a la lista sin ninguna marca negativa ni registro.
    sortearOtro(actual.id);
  };

  const presentesTotal = ninos.length;
  const pasaronCount = presentesTotal - pendientes.length;

  return (
    <div className="hoy-turno" data-herramienta="turno">
      {actual ? (
        <div className={`hoy-turno__escenario${enProyector ? ' hoy-turno__escenario--proyector' : ''}`}>
          <img
            className="hoy-turno__pelota"
            src={iconoPelota(pelotaDe(actual.pelota))}
            alt=""
            width={enProyector ? 116 : 84}
            height={enProyector ? 116 : 84}
          />
          <p className="hoy-turno__nombre">{actual.apodo}</p>
          <p className="hoy-turno__frase">{FRASES_TURNO[fraseIdx]}</p>
        </div>
      ) : (
        <Boton variante="primario" ancho icono="azar" onClick={() => sortearOtro()}>
          Elegir quién sigue
        </Boton>
      )}

      {!enProyector && confirmacion && (
        <p className="mensaje mensaje--ok" role="status">
          {confirmacion}
        </p>
      )}

      {enProyector ? (
        <div className="hoy-botones-par" style={{ width: '100%', maxWidth: 460 }}>
          <Boton
            variante="primario"
            icono="azar"
            onClick={() => {
              if (actual) alRegistrarPaso(actual.id);
              else sortearOtro();
            }}
          >
            Siguiente turno
          </Boton>
          <Boton onClick={() => sortearOtro(actual?.id)}>Otro compañero</Boton>
        </div>
      ) : (
        actual && (
          <>
            <div className="hoy-turno__acciones">
              <Boton variante="primario" ancho icono="marca" onClick={elegirLoIntento}>
                Lo intentó
              </Boton>
              <Boton
                ancho
                icono="companero"
                disabled={companeros.length === 0}
                onClick={() => setEligiendoAmigo((v) => !v)}
              >
                Con ayuda de un amigo
              </Boton>
              <Boton variante="texto" ancho onClick={elegirPaso}>
                Paso por ahora
              </Boton>
            </div>

            {eligiendoAmigo && companeros.length > 0 && (
              <div className="hoy-turno__amigos" role="region" aria-label="Elegir amigo que acompaña">
                <p className="meta">Elija quién acompaña a {actual.apodo}; ambos reciben la calcomanía de colaborar:</p>
                <div className="hoy-turno__amigos-grid">
                  {companeros.map((c) => (
                    <button key={c.id} type="button" className="hoy-turno__amigo" onClick={() => elegirConAmigo(c)}>
                      <img src={iconoPelota(pelotaDe(c.pelota))} alt="" width="28" height="28" />
                      <span>{c.apodo}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )
      )}

      {!enProyector && (
        <p className="meta">
          Han pasado {pasaronCount} de {presentesTotal} presentes hoy · nunca se registran fallos ni marcas negativas.
        </p>
      )}

      {!enProyector && alProyectar && (
        <Boton ancho icono="proyectar" onClick={alProyectar}>
          Mostrar Tu turno en proyector
        </Boton>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Vista al proyectar (modo telón seguro)

export interface DatosClaseProyector {
  id?: string;
  cartilla?: string;
  nombre: string;
  titulo: string;
  subtitulo?: string;
  personaje: Personaje;
}

export function ProyectorHoy({
  tabInicial,
  grupo,
  ninos,
  pasaronTurno,
  estelasPorNino,
  clase,
  otrasMaterias,
  gradoEtiqueta,
  alProyectarMateria,
  timer,
  alRegistrarPasoTurno,
  alReiniciarTurno,
  alSalir,
}: {
  tabInicial: TabProyectorHoy;
  grupo: GrupoDoc | null;
  ninos: Nino[];
  pasaronTurno: string[];
  estelasPorNino: Record<string, number>;
  clase: DatosClaseProyector | null;
  otrasMaterias?: { id: string; nombre: string }[];
  gradoEtiqueta?: string;
  alProyectarMateria?: (cartillaId: string) => void;
  timer: EstadoTimer;
  alRegistrarPasoTurno: (id: string) => void;
  alReiniciarTurno: () => void;
  alSalir: () => void;
}) {
  const [tab, setTab] = useState<TabProyectorHoy>(tabInicial);
  const [cortina, setCortina] = useState(false);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCortina(true);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, []);

  const TABS: { id: TabProyectorHoy; etiqueta: string }[] = [
    { id: 'clase', etiqueta: 'Clase de hoy' },
    { id: 'timer', etiqueta: 'Temporizador' },
    { id: 'equipos', etiqueta: 'Equipos' },
    { id: 'ruido', etiqueta: 'Ruido' },
    { id: 'turno', etiqueta: 'Tu turno' },
    { id: 'pelotas', etiqueta: 'Pelotas del salón' },
  ];

  return (
    <>
      <section className="proyector-hoy" data-proyector-hoy="si" aria-label="Vista al proyectar en el salón">
        <header className="proyector-hoy__cabeza">
          <span className="proyector-hoy__seguro">
            <Icono nombre="escudo" />
            Privacidad activa: ánimos y alertas ocultos
          </span>
          <button type="button" className="proyector-hoy__terminar" onClick={() => setCortina(true)}>
            Terminar proyección
          </button>
        </header>

        <div className="proyector-hoy__tabs" role="tablist" aria-label="Pantallas proyectables">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              className="proyector-hoy__tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
            >
              {t.etiqueta}
            </button>
          ))}
        </div>

        <div className="proyector-hoy__cuerpo">
          {tab === 'clase' && (
            <div className="proyector-hoy__tarjeta">
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <img src={dibujo('goma-saludar')} alt="" width="64" height="82" />
                {clase && <img src={dibujo(clase.personaje)} alt="" width="64" height="64" />}
              </div>
              <h2>{clase ? clase.nombre : grupo ? `Clase de ${grupo.nombre}` : 'Clase de hoy'}</h2>
              <p className="lead" style={{ maxWidth: '40ch' }}>
                {clase
                  ? `${clase.titulo}${clase.subtitulo ? ` · ${clase.subtitulo}` : ''}`
                  : 'Listos para trabajar en el salón con El Cuaderno de Goma.'}
              </p>
              <div className="hoy-botones-par" style={{ width: '100%', maxWidth: 460 }}>
                {clase?.id && (
                  <Boton
                    variante="primario"
                    icono="proyectar"
                    onClick={() => {
                      if (clase.cartilla) elegirCartillaMateriales(clase.cartilla);
                      navegar(`/proyectar/${encodeURIComponent(clase.id!)}`);
                    }}
                  >
                    Abrir láminas y juegos
                  </Boton>
                )}
                <Boton variante={clase?.id ? 'secundario' : 'primario'} onClick={() => setTab('timer')}>
                  Abrir temporizador
                </Boton>
                <Boton onClick={() => setTab('pelotas')}>Ver pelotas del salón</Boton>
              </div>
              {otrasMaterias && otrasMaterias.length > 0 && alProyectarMateria && (
                <div
                  className="hoy-otras-materias hoy-otras-materias--proyector"
                  role="group"
                  aria-label={gradoEtiqueta ? `Proyectar otra materia de ${gradoEtiqueta}` : 'Proyectar otra materia'}
                >
                  <span className="meta">
                    {gradoEtiqueta ? `Proyectar otra materia de ${gradoEtiqueta}:` : 'Proyectar otra materia:'}
                  </span>
                  {otrasMaterias.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="hoy-chip"
                      onClick={() => alProyectarMateria(m.id)}
                    >
                      {m.nombre}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'timer' && (
            <div className="proyector-hoy__tarjeta">
              <h2>Temporizador con Goma</h2>
              <TemporizadorGoma timer={timer} enProyector />
            </div>
          )}

          {tab === 'equipos' && (
            <div className="proyector-hoy__tarjeta" style={{ alignItems: 'stretch', textAlign: 'left' }}>
              <h2 style={{ textAlign: 'center' }}>{grupo ? `Equipos de ${grupo.nombre}` : 'Equipos al azar'}</h2>
              <EquiposAlAzar ninos={ninos} enProyector />
            </div>
          )}

          {tab === 'ruido' && (
            <div className="proyector-hoy__tarjeta">
              <h2>Medidor de ruido</h2>
              <MedidorRuido enProyector />
            </div>
          )}

          {tab === 'turno' && (
            <div className="proyector-hoy__tarjeta">
              <h2>Tu turno</h2>
              <TuTurno
                ninos={ninos}
                pasaron={pasaronTurno}
                enProyector
                alRegistrarPaso={alRegistrarPasoTurno}
                alReiniciarRonda={alReiniciarTurno}
              />
            </div>
          )}

          {tab === 'pelotas' && (
            <div className="proyector-hoy__tarjeta" data-proyector-pelotas="si">
              <h2>{grupo ? `Pelotas de ${grupo.nombre}` : 'Pelotas del salón'}</h2>
              <p className="meta">
                En el proyector se ven únicamente las pelotas, los apodos y las calcomanías del día, nunca caritas de ánimo ni alertas individuales.
              </p>
              {ninos.length === 0 ? (
                <p className="sec">Todavía no hay niños registrados en este grupo.</p>
              ) : (
                <div className="proyector-hoy__pelotas">
                  {ninos.map((n) => {
                    const est = estelasPorNino[n.id] ?? 0;
                    return (
                      <div key={n.id} className="proyector-hoy__pelota-item">
                        {est > 0 && (
                          <span className="nino-pelota-card__estela" title={`${est} ${est === 1 ? 'calcomanía hoy' : 'calcomanías hoy'}`}>
                            +{est}
                          </span>
                        )}
                        <img
                          className="nino-pelota-card__img"
                          src={iconoPelota(pelotaDe(n.pelota))}
                          alt=""
                          width="48"
                          height="48"
                        />
                        <span className="nino-pelota-card__nombre">{n.apodo}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {cortina && (
        <div className="cortina-hoy" role="dialog" aria-modal="true" aria-labelledby="cortina-hoy-titulo">
          <div className="cortina-hoy__caja">
            <Icono nombre="ojoTachado" />
            <h2 id="cortina-hoy-titulo">¿Su pantalla sigue en el proyector?</h2>
            <p className="sec">
              La pantalla Hoy muestra las caritas de ánimo, las tareas pendientes y los mensajes del buzón, así que confirme antes de volver para cuidar la privacidad de cada niño.
            </p>
            <Boton variante="primario" ancho onClick={alSalir}>
              Ya desconecté el proyector
            </Boton>
            <Boton ancho onClick={() => setCortina(false)}>
              Seguir proyectando
            </Boton>
          </div>
        </div>
      )}
    </>
  );
}
