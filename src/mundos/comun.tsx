// Lo que comparten los mundos propios de cada materia (camino de Cuadrito, biblioteca de
// Renglón): en qué estado está cada misión, cómo se agrupan por tema y cómo se entra a una
// (el guía dice su frase de "antes" y luego se abre el juego).
import { lazy, Suspense, useEffect, useState } from 'react';
import type { Escena, Heroe, Mision, Territorio } from '../tipos';
import type { Progreso } from '../progreso';
import { Dialogo } from '../Dialogo';
import type { PropsVestidor } from '../Vestidor';
import { callar, decir, fijarSilencio, sonar, useSilencio } from '../audio';
import { iconoPelota, pelotaDe } from '../pelotas';
import { periodoAbierto, periodoPorCelebrar } from '../periodos';
import { marcarVista } from '../progreso';

const Vestidor = lazy(() => import('../Vestidor').then((m) => ({ default: m.Vestidor })));

export type EstadoMision = 'hecha' | 'libre' | 'dormida';

/**
 * Estado de cada misión. En orden ('camino'), cada una despierta al terminar la anterior; si no,
 * valen sus `requiere` y `requiereAlguna` (cada estante de la biblioteca abre su primer libro).
 */
export function estados(misiones: Mision[], progreso: Progreso, enOrden: boolean): EstadoMision[] {
  const hecha = (id: string) => Boolean(progreso.misiones[id]);
  const abierto = periodoAbierto(misiones, progreso);
  return misiones.map((m, i) => {
    if (hecha(m.id)) return 'hecha';
    // Un periodo se abre cuando el anterior está completo (las Mission Stars no abren periodos).
    if ((m.periodo ?? 1) > abierto) return 'dormida';
    if (enOrden) {
      // Las misiones opcionales nunca bloquean la siguiente parada ni el periodo que sigue.
      let j = i - 1;
      while (j >= 0 && misiones[j].opcional) j--;
      return j < 0 || hecha(misiones[j].id) ? 'libre' : 'dormida';
    }
    if (m.requiere && !hecha(m.requiere)) return 'dormida';
    if (m.requiereAlguna && !m.requiereAlguna.some(hecha)) return 'dormida';
    return 'libre';
  });
}

/** Grupos de misiones seguidas que comparten tema (una zona del contenido); el repaso va aparte. */
export function porTema(misiones: Mision[]): { tema: string; indices: number[] }[] {
  const grupos: { tema: string; indices: number[] }[] = [];
  misiones.forEach((m, i) => {
    const tema = m.familia?.tema ?? 'repaso';
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.tema === tema) ultimo.indices.push(i);
    else grupos.push({ tema, indices: [i] });
  });
  return grupos;
}

interface PropsEntrada {
  territorio: Territorio;
  base: string;
  voz: string;
  onEntrar: (indice: number) => void;
}

/** Charla antes de una misión (o una frase suelta del guía) y la entrada al juego. */
export function useEntrada({ territorio, base, voz, onEntrar }: PropsEntrada) {
  const [charla, setCharla] = useState<{ lineas: Escena['lineas']; indice?: number } | null>(null);
  const guia = territorio.guia;
  const abrir = (indice: number) => {
    sonar('toque');
    callar();
    // Tocar otra vez el mismo libro o parada mientras el guía habla también entra: el niño no
    // tiene que encontrar el botón de seguir.
    if (charla?.indice === indice) {
      setCharla(null);
      onEntrar(indice);
      return;
    }
    const m = territorio.misiones[indice];
    if (m.antes.length) setCharla({ lineas: m.antes, indice });
    else onEntrar(indice);
  };
  const decirGuia = (texto: string) => {
    callar();
    setCharla({ lineas: [{ quien: guia, es: texto, en: texto }] });
  };
  const dialogo = charla && (
    <Dialogo
      lineas={charla.lineas}
      escenas={{}}
      personajes={territorio.personajes}
      base={base}
      modo="es"
      vozIngles={voz}
      vozEspanol={voz}
      onDestino={() => {}}
      onCerrar={() => {
        const indice = charla.indice;
        setCharla(null);
        if (indice !== undefined) onEntrar(indice);
      }}
    />
  );
  return { abrir, decirGuia, dialogo, hablando: Boolean(charla), decir: (t: string) => decir(t, voz) };
}

interface PropsUtiles {
  heroe: Heroe;
  base: string;
  progreso: Progreso;
  vestidor: Omit<PropsVestidor, 'heroe' | 'base' | 'onCerrar' | 'alTocarCerrada' | 'estrellas' | 'puestos' | 'vistos' | 'estela'> & { estela: string };
  alTocarCerrada: () => void;
}

/** Botón para elegir la pelota y su estela, más el botón de sonido, junto con su panel. */
export function useVestidor({ heroe, base, progreso, vestidor, alTocarCerrada }: PropsUtiles) {
  const [abierto, setAbierto] = useState(false);
  const silenciado = useSilencio();
  const diseno = pelotaDe(progreso.pelota);
  const boton = (
    <button type="button" className="utiles__vestidor" onClick={() => (sonar('toque'), setAbierto(true))} aria-label="Elegir tu pelota y tu estela">
      <img src={iconoPelota(diseno)} alt="" width="56" height="56" draggable={false} />
    </button>
  );
  const sonido = (
    <button
      type="button"
      className={silenciado ? 'utiles__silencio' : undefined}
      aria-pressed={silenciado}
      aria-label={silenciado ? 'Activar el sonido de la plataforma' : 'Apagar el sonido de la plataforma'}
      onClick={() => {
        fijarSilencio(!silenciado);
        if (silenciado) sonar('toque');
      }}
    >
      {silenciado ? '🔇' : '🔊'}
    </button>
  );
  const panel = abierto && (
    <Suspense fallback={null}>
      <Vestidor
        heroe={heroe}
        accesorios={vestidor.accesorios}
        estelas={vestidor.estelas}
        estela={vestidor.estela}
        estrellas={progreso.estrellas}
        puestos={progreso.accesorios ?? {}}
        vistos={progreso.accesoriosVistos ?? []}
        base={base}
        alTocarCerrada={alTocarCerrada}
        onCerrar={() => (callar(), setAbierto(false))}
      />
    </Suspense>
  );
  return { boton, sonido, panel, abierto };
}

/**
 * Al abrirse un periodo nuevo, el guía lo celebra una vez con la bienvenida de ese periodo.
 * Devuelve true si celebró, para que el saludo de siempre no hable encima.
 */
export function useCelebrarPeriodo(misiones: Mision[], progreso: Progreso, periodos: Territorio[], decirGuia: (t: string) => void): boolean {
  const p = periodoPorCelebrar(misiones, progreso);
  useEffect(() => {
    if (p === null) return;
    const t = window.setTimeout(() => {
      sonar('fiesta');
      decirGuia(periodos[p - 1]?.bienvenida ?? '¡Se abrió un camino nuevo!');
      marcarVista(`periodo-${p}`);
    }, 700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return p !== null;
}
