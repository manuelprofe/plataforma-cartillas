import { rutaDibujo } from './dibujoColor';
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import type { Cartilla, Mision, Palabra, PropsJuego, Territorio } from './tipos';
import { olvidarMundo } from './estadoMundo';
import { antesDePagina, paginasAbiertas, unirPeriodos } from './periodos';
import { PestanasPagina } from './PestanasPagina';
import { ElegirHeroe } from './ElegirHeroe';
import { callar, configurarVoz, decir, sonar } from './audio';
import { elegirHeroe, fijarCartilla, INVITADO, marcarActividad, marcarVista, progresoDe, reconocerVoz, reiniciarProgreso, ultimaActividad, useActivo, useProgreso, usarPerfil } from './progreso';
import { cartillaDe, elegirCartillaInvitado, formatoCodigoNino, elegirMateria, volverAMateriaDelGrupo, traerAvanceDe, hayVistaPrevia, invitadoUsado, marcarTarea, materiasDe, noEsMio, perfilDe, preguntarSiEsSuyo, prepararNube, sincronizar, sumarInvitado, tareasDe, traerTareas, usePerfiles, type Cara } from './perfiles';
import { navegar, useRuta, volver } from './navegacion';
import { useContarJuego } from './tiempoJuego';
import { Quien, juegosAbiertos } from './entrada/Quien';
import { CodigoNino } from './entrada/CodigoNino';
import { TarjetaCodigo, TarjetaQuien } from './entrada/Tarjeta';
import { Clave } from './entrada/Clave';
import { Unir } from './entrada/Unir';
import { Disco, type Paquete } from './entrada/comun';
import { rutaCartilla, CARTILLA_PREDETERMINADA, prestarCartilla } from './cartillas';
import { fijarCartillasEnUso, fijarMomentoSeguro } from './sinConexion';
import { guardarMisionEnCurso, limpiarMisionEnCurso, rutaRegresoTareaHecha, URL_JUEGO_3D } from './familia/puenteJuegos';

const MS_CORTINA = 420;
/** Celular quieto este rato con más de un niño: al volver se pregunta otra vez quién juega. */
const MS_QUIETO = 10 * 60_000;
export const IMAGEN_FIESTA = 'personajes/goma-celebrar.webp';

/**
 * Qué componente juega cada plantilla del contenido. Van en la carga inicial (unos 10 kB
 * comprimidos entre los cuatro): así abrir un juego sin conexión nunca deja la pantalla en blanco.
 */
// Los de plataformas, cuento y saltar van aparte: el trabajador sin conexión lo guarda al instalar
// (todo assets/ del niño entra al armazón), así que también abre sin red.
// Las plantillas de juego se cargan al abrir una misión: la portada del niño no las trae (tope de peso de rutas.mjs).
const EscuchaToca = lazy(() => import('./juegos/EscuchaToca').then((m) => ({ default: m.EscuchaToca })));
const EscuchaAtrapa = lazy(() => import('./juegos/EscuchaAtrapa').then((m) => ({ default: m.EscuchaAtrapa })));
const DiBrilla = lazy(() => import('./juegos/DiBrilla').then((m) => ({ default: m.DiBrilla })));
const ContarToca = lazy(() => import('./juegos/ContarToca').then((m) => ({ default: m.ContarToca })));
const Ordenar = lazy(() => import('./juegos/Ordenar').then((m) => ({ default: m.Ordenar })));
const Operacion = lazy(() => import('./juegos/Operacion').then((m) => ({ default: m.Operacion })));
const Silabas = lazy(() => import('./juegos/Silabas').then((m) => ({ default: m.Silabas })));
const Memoria = lazy(() => import('./juegos/Memoria').then((m) => ({ default: m.Memoria })));
const Plataformas = lazy(() => import('./juegos/plataformas/Plataformas').then((m) => ({ default: m.Plataformas })));
const Saltar = lazy(() => import('./juegos/saltar/Saltar').then((m) => ({ default: m.Saltar })));
const Mundo = lazy(() => import('./Mundo').then((m) => ({ default: m.Mundo })));
const Camino = lazy(() => import('./mundos/Camino').then((m) => ({ default: m.Camino })));
const Biblioteca = lazy(() => import('./mundos/Biblioteca').then((m) => ({ default: m.Biblioteca })));
const Cuento = lazy(() => import('./juegos/cuento/Cuento').then((m) => ({ default: m.Cuento })));
const Canciones = lazy(() => import('./canciones/Canciones').then((m) => ({ default: m.Canciones })));
const Cinematica = lazy(() => import('./Cinematica').then((m) => ({ default: m.Cinematica })));
const Familia = lazy(() => import('./Familia').then((m) => ({ default: m.Familia })));
const BotonesMapa = lazy(() => import('./entrada/BotonesMapa').then((m) => ({ default: m.BotonesMapa })));
const Escoger = lazy(() => import('./entrada/Escoger').then((m) => ({ default: m.Escoger })));
const Puerta = lazy(() => import('./entrada/Puerta').then((m) => ({ default: m.Puerta })));

export const JUEGOS: Record<Mision['plantilla'], ComponentType<PropsJuego>> = {
  'escucha-toca': EscuchaToca,
  'escucha-atrapa': EscuchaAtrapa,
  'di-brilla': DiBrilla,
  memoria: Memoria,
  'contar-toca': ContarToca,
  ordenar: Ordenar,
  operacion: Operacion,
  silabas: Silabas,
  plataformas: Plataformas,
  cuento: Cuento,
  saltar: Saltar,
};

type Pantalla =
  | { tipo: 'inicio' }
  | { tipo: 'tarjeta' }
  | { tipo: 'caras' }
  | { tipo: 'codigoNino' }
  | { tipo: 'clave' }
  | { tipo: 'unir' }
  | { tipo: 'materias' }
  | { tipo: 'escoger' }
  | { tipo: 'elegir' }
  | { tipo: 'cine' }
  | { tipo: 'mapa' }
  | { tipo: 'familia' }
  | { tipo: 'canciones' }
  | { tipo: 'mision'; indice: number };

/** Cómo se cambia de pantalla: sumar al historial, reemplazar la actual o volver a la madre. */
type Paso = 'sumar' | 'reemplazar' | 'volver';

// Cada pantalla tiene su dirección, sin identificadores del niño (esqueleto §1.1).
const RUTAS: Record<Exclude<Pantalla['tipo'], 'mision'>, string> = {
  inicio: '/',
  tarjeta: '/tarjeta',
  caras: '/tarjeta/quien',
  codigoNino: '/tarjeta/codigo',
  clave: '/clave',
  unir: '/unir',
  materias: '/materias',
  escoger: '/escoger',
  elegir: '/elegir',
  cine: '/historia',
  mapa: '/mapa',
  familia: '/familia',
  canciones: '/canciones',
};

function pantallaDe(ruta: string, territorio: Territorio | undefined): Pantalla | null {
  const tipo = (Object.keys(RUTAS) as (keyof typeof RUTAS)[]).find((t) => RUTAS[t] === ruta);
  if (tipo) return { tipo } as Pantalla;
  // El QR de la tarjeta abre /t/CÓDIGO: es la pantalla del código, ya escrito.
  if (/^\/t\/[A-Za-z0-9-]+$/.test(ruta)) return { tipo: 'tarjeta' };
  const id = /^\/mision\/([^/]+)$/.exec(ruta)?.[1];
  if (id === undefined) return null;
  const indice = territorio?.misiones.findIndex((m) => m.id === decodeURIComponent(id)) ?? -1;
  return indice >= 0 ? { tipo: 'mision', indice } : null;
}

function rutaDe(pantalla: Pantalla, territorio: Territorio): string {
  return pantalla.tipo === 'mision' ? `/mision/${encodeURIComponent(territorio.misiones[pantalla.indice].id)}` : RUTAS[pantalla.tipo];
}

export function App() {
  const ruta = useRuta();
  const [cortina, setCortina] = useState<'cierra' | 'abre' | null>(null);
  const progreso = useProgreso();
  const activo = useActivo();
  const perfiles = usePerfiles();
  // Cada niño juega la cartilla de su grupo; el invitado, la predeterminada. Mientras llega la
  // cartilla de quien entra, no se muestra la anterior.
  const cartillaId = cartillaDe(activo);
  const [cargada, setCargada] = useState<{ id: string; datos: Cartilla } | null>(null);
  const cartilla = cargada?.id === cartillaId ? cargada.datos : null;
  /** Cartilla sin juegos cortos (sin cartilla.json): sus juegos viven en el mundo 3D. Todo lo demás del niño (su casa,
   *  tareas, lo que aprende) funciona igual, con los personajes y las frases de la cartilla predeterminada. */
  const sinCortos = Boolean(cartilla?.prestada);
  const RUTA = rutaCartilla(cartillaId);
  const BASE = sinCortos ? rutaCartilla() : RUTA;
  const [fallo, setFallo] = useState(false);
  // Niño que entró con otra cartilla: se termina su entrada cuando esa cartilla llega.
  const [pendiente, setPendiente] = useState<Cara | null>(null);
  // Entrada con tarjeta: código del QR, caras del grupo y niño que va a escribir su PIN.
  const [codigoQR, setCodigoQR] = useState<string | undefined>();
  const [grupo, setGrupo] = useState<{ codigo: string; caras: Cara[] } | null>(null);
  const [elegido, setElegido] = useState<(Cara & { codigo: string }) | null>(null);
  // Código único del niño (SNJ-7K4P), del QR de su tarjeta o escrito: abre directo el PIN.
  const [codigoNino, setCodigoNino] = useState<string | null>(null);
  // Mientras Goma cuenta las estrellas del invitado ya sumado, /unir sigue en pantalla.
  const [uniendo, setUniendo] = useState(false);
  // Eligió otra materia en la puerta: al llegar esa cartilla, sigue a su mapa.
  const [aMateria, setAMateria] = useState(false);
  // Si el niño abrió una tarea desde su casa (/familia), al terminarla vuelve a /familia?tarea-hecha=<id>.
  const [tareaEnJuego, setTareaEnJuego] = useState<string | null>(null);
  // Si el adulto entró por la puerta "Familia" del inicio, /familia abre directo en ZonaFamilia una sola vez.
  const [abrirZonaFamilia, setAbrirZonaFamilia] = useState(false);
  // Evita volver a redirigir automáticamente cuando el usuario regresa manualmente a "/" desde la casa.
  const autoEntradoRef = useRef(false);
  const esperas = useRef<number[]>([]);

  const territorio = useMemo(() => (cartilla ? unirPeriodos(cartilla) : undefined), [cartilla]);
  // Página del mapa de inglés que se ve (una por periodo); sin elegir, la última que se abrió.
  const [paginaElegida, setPaginaElegida] = useState<{ cartilla: string; k: number } | null>(null);
  // Periodo que eligió el niño sin tarjeta: el camino o la biblioteca arrancan ahí.
  const [periodoVisto, setPeriodoVisto] = useState<{ cartilla: string; p: number } | null>(null);
  // Una dirección desconocida (o una misión que ya no existe) se trata como la portada.
  const pantalla: Pantalla = pantallaDe(ruta, territorio) ?? { tipo: 'inicio' };
  const misionDelContenido = pantalla.tipo === 'mision' ? territorio?.misiones[pantalla.indice] : undefined;
  // Las misiones de repaso traen sus palabras de las misiones que el niño ya completó.
  const mision = useMemo(() => {
    if (!misionDelContenido?.palabrasDe || !territorio) return misionDelContenido;
    const vistas = new Map<string, Palabra>();
    territorio.misiones
      .filter((m) => misionDelContenido.palabrasDe?.includes(m.id) && progreso.misiones[m.id])
      .forEach((m) => m.palabras.forEach((p) => vistas.set(p.en, p)));
    return { ...misionDelContenido, palabras: [...misionDelContenido.palabras, ...vistas.values()] };
    // Se calcula al entrar: si el progreso cambia al terminar, el juego no debe rearmarse.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [misionDelContenido, territorio]);
  const Juego = mision ? (JUEGOS as Partial<Record<string, ComponentType<PropsJuego>>>)[mision.plantilla] : undefined;

  // Una plantilla que este motor no conoce no se cambia por otro juego: se vuelve al mapa.
  useEffect(() => {
    if (pantalla.tipo === 'mision' && cartilla && !Juego) {
      console.warn(`Misión sin juego disponible (plantilla "${mision?.plantilla}"): se vuelve al mapa.`);
      navegar(RUTAS.mapa, true);
    }
  }, [pantalla, cartilla, Juego, mision]);

  // Dirección que no corresponde: a la portada, sin dejarla en el historial. Mapa, misión e
  // historia sin personaje elegido (recarga tras borrar el avance): también a la portada.
  const sinHeroe = cartilla && !cartilla.heroes.some((h) => h.id === progreso.heroe);
  useEffect(() => {
    if (!cartilla) return;
    const qr = /^\/t\/([A-Za-z0-9-]+)$/.exec(ruta)?.[1];
    // /t/SNJ-7K4P: el código del niño. Va directo al PIN, sin consultar nada antes.
    const delNino = qr ? formatoCodigoNino(qr) : null;
    if (delNino) {
      prepararNube();
      setElegido(null);
      setCodigoNino(delNino);
      navegar(RUTAS.clave, true);
      return;
    }
    if (qr) {
      setCodigoQR(qr);
      navegar(RUTAS.tarjeta, true);
      return;
    }
    // Pasos de la entrada que se abren sin lo que necesitan (recarga): a la portada.
    // El niño con perfil/tarjeta ya tiene grado por su grupo: nunca entra a la pantalla de escoger grado.
    const sinDatos = (pantalla.tipo === 'escoger' && activo !== INVITADO && !hayVistaPrevia) || (pantalla.tipo === 'materias' && materiasDe(activo).length < 2) || (pantalla.tipo === 'caras' && !grupo) || (pantalla.tipo === 'clave' && !elegido && !codigoNino) || (pantalla.tipo === 'unir' && !uniendo && (activo === INVITADO || !preguntarSiEsSuyo(activo)));
    if (!pantallaDe(ruta, territorio) || sinDatos || (sinHeroe && ['mapa', 'mision', 'cine'].includes(pantalla.tipo))) navegar(pantalla.tipo === 'escoger' && activo !== INVITADO ? RUTAS.familia : RUTAS.inicio, true);
  }, [ruta, cartilla, territorio, sinHeroe, pantalla.tipo, grupo, elegido, activo, uniendo]);

  // Lo jugado por los niños con tarjeta sube cuando hay red, fuera de las misiones. La cola de la
  // familia solo carga su módulo (y Supabase) si tiene algo pendiente, para no pesar en la primera carga.
  const hayColaFamilia = () => {
    try {
      const cola = localStorage.getItem('cuaderno.familia.cache.colaResultados');
      return !!cola && cola !== '[]';
    } catch {
      return false;
    }
  };
  useEffect(() => {
    if (pantalla.tipo === 'mapa' || pantalla.tipo === 'inicio' || pantalla.tipo === 'familia') {
      void sincronizar();
      void traerTareas();
      if (hayColaFamilia()) void import('./familia/datosFamilia').then((m) => m.sincronizarPendientesFamilia()).catch(() => undefined);
    }
  }, [pantalla.tipo]);
  useEffect(() => {
    const alVolverLaRed = () => {
      void sincronizar();
      if (hayColaFamilia()) void import('./familia/datosFamilia').then((m) => m.sincronizarPendientesFamilia()).catch(() => undefined);
    };
    window.addEventListener('online', alVolverLaRed);
    return () => window.removeEventListener('online', alVolverLaRed);
  }, []);

  useContarJuego(activo, ['mapa', 'cine', 'mision'].includes(pantalla.tipo));

  // Celular quieto un rato con más de un niño: al volver, "¿Quién va a jugar?".
  const varios = perfiles.length + (invitadoUsado() ? 1 : 0) > 1;
  useEffect(() => {
    const revisar = () => {
      if (document.visibilityState !== 'visible') return;
      if (varios && Date.now() - ultimaActividad() > MS_QUIETO && ['mapa', 'cine', 'mision'].includes(pantallaDe(location.pathname, territorio)?.tipo ?? '')) navegar(RUTAS.inicio, true);
      marcarActividad();
    };
    revisar();
    const tocar = () => marcarActividad();
    document.addEventListener('visibilitychange', revisar);
    window.addEventListener('pointerdown', tocar, { passive: true });
    return () => {
      document.removeEventListener('visibilitychange', revisar);
      window.removeEventListener('pointerdown', tocar);
    };
  }, [varios, territorio]);

  // Guarda la última misión abierta por el niño para retomarla si sale a medias ("Seguir donde quedé").
  useEffect(() => {
    if (pantalla.tipo === 'mision' && mision) {
      guardarMisionEnCurso(activo, { misionId: mision.id, cartillaId, titulo: mision.titulo });
    }
  }, [pantalla.tipo, mision, activo, cartillaId]);

  // Salir de una misión con el atrás del celular: que no siga sonando la voz del juego.
  const tipoAnterior = useRef(pantalla.tipo);
  useEffect(() => {
    if (tipoAnterior.current === 'mision' && pantalla.tipo !== 'mision') callar();
    tipoAnterior.current = pantalla.tipo;
  }, [pantalla.tipo]);

  useEffect(() => () => esperas.current.forEach(clearTimeout), []);

  useEffect(() => {
    let vigente = true;
    setFallo(false);
    const claveCacheCartilla = `cuaderno.familia.cache.cartilla.${cartillaId}`;
    const aplicarCartilla = (c: Cartilla) => {
      // Progreso de antes de la opción B: las misiones de voz ya hechas reciben "pronunciar".
      fijarCartilla(c.id);
      reconocerVoz(c.territorios.flatMap((t) => t.misiones.filter((m) => m.plantilla === 'di-brilla').map((m) => m.id)));
      configurarVoz(c.prestada ? rutaCartilla() : RUTA, c.voz);
      setCargada({ id: cartillaId, datos: c });
      traerAvanceDe(activo, c.id);
    };
    const traer = (base: string): Promise<Cartilla> => fetch(`${base}cartilla.json`).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    traer(RUTA)
      .catch((motivo) => {
        // Sin archivo, el servidor responde 404 o devuelve la página de inicio (no es JSON).
        if ((motivo === 404 || motivo instanceof SyntaxError) && cartillaId !== CARTILLA_PREDETERMINADA) return traer(rutaCartilla()).then((c) => prestarCartilla(c, cartillaId));
        throw motivo;
      })
      .then((c) => {
        if (!vigente) return;
        try {
          localStorage.setItem(claveCacheCartilla, JSON.stringify(c));
        } catch {
          /* sin espacio en almacenamiento local */
        }
        aplicarCartilla(c);
      })
      .catch(() => {
        if (!vigente) return;
        try {
          const guardada = localStorage.getItem(claveCacheCartilla);
          if (guardada) {
            aplicarCartilla(JSON.parse(guardada) as Cartilla);
            return;
          }
        } catch {
          /* sin caché local válida */
        }
        // Eligió en la puerta una materia que este aparato no guardó y no hay red: vuelve a la de su grupo.
        if (activo !== INVITADO && volverAMateriaDelGrupo(activo)) {
          setAMateria(true);
          return;
        }
        setFallo(true);
      });
    return () => {
      vigente = false;
    };
  }, [cartillaId, RUTA]);

  // El service worker guarda para jugar sin red solo las cartillas de los niños de este aparato.
  // Con varias materias en el grupo se guardan todas: en la puerta puede elegir cualquiera sin red.
  const enUso = [cartillaId, ...(sinCortos ? [CARTILLA_PREDETERMINADA] : []), ...perfiles.flatMap((p) => [cartillaDe(p.id), ...materiasDe(p.id)])].join();
  useEffect(() => fijarCartillasEnUso(enUso.split(',')), [enUso]);

  // Llegó la materia que eligió en la puerta: a su mapa (o a elegir personaje).
  useEffect(() => {
    if (!aMateria || !cartilla || cartillaDe(activo) !== cartillaId) return;
    setAMateria(false);
    irA(destinoDe(activo), 'reemplazar', true);
  });

  // Llegó la cartilla del niño que estaba entrando: termina su entrada.
  useEffect(() => {
    if (!pendiente || !cartilla || cartillaDe(pendiente.id) !== cartillaId) return;
    setPendiente(null);
    seguirEntrada(pendiente);
  });

  // Sesión iniciada: al abrir la app con un solo niño guardado en el celular, entra directo a su
  // casa con el saludo sin volver a pedir el PIN ni detenerse en "¿Quién va a jugar?".
  const esperandoAutoEntrada =
    Boolean(cartilla) &&
    pantalla.tipo === 'inicio' &&
    !autoEntradoRef.current &&
    perfiles.length === 1 &&
    !hayVistaPrevia;
  useEffect(() => {
    if (!cartilla || autoEntradoRef.current) return;
    if (pantalla.tipo !== 'inicio') {
      autoEntradoRef.current = true;
      return;
    }
    autoEntradoRef.current = true;
    if (perfiles.length === 1 && !hayVistaPrevia) {
      const unico = perfiles[0];
      cambiarA(unico.id);
      if (cartillaDe(unico.id) !== cartillaId) {
        setPendiente(unico);
      } else {
        if (!progresoDe(unico.id).heroe && cartilla.heroes.some((h) => h.id === unico.avatar)) {
          elegirHeroe(unico.avatar);
        }
        navegar(preguntarSiEsSuyo(unico.id) ? RUTAS.unir : RUTAS.familia, true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartilla, pantalla.tipo, perfiles.length]);

  // Solo en la portada, sin cortina, puede entrar una versión nueva de la app (recarga).
  useEffect(() => fijarMomentoSeguro(pantalla.tipo === 'inicio' && !cortina), [pantalla.tipo, cortina]);

  // Cambia de pantalla detrás de una cortina circular. Mientras la cortina se mueve no se
  // atiende otro cambio, salvo que se pida esperar: así una cinemática que falla enseguida
  // (sin red) no deja al niño en una pantalla vacía.
  const ocupada = useRef(false);
  const irARuta = (hacia: string, paso: Paso = 'sumar', esperar = false) => {
    if (ocupada.current) {
      if (esperar) esperas.current.push(window.setTimeout(() => irARuta(hacia, paso, true), MS_CORTINA));
      return;
    }
    ocupada.current = true;
    setCortina('cierra');
    esperas.current.push(
      window.setTimeout(() => {
        if (paso === 'volver') volver(hacia);
        else navegar(hacia, paso === 'reemplazar');
        setCortina('abre');
      }, MS_CORTINA),
      window.setTimeout(() => {
        ocupada.current = false;
        setCortina(null);
      }, MS_CORTINA * 2),
    );
  };

  const irA = (destino: Pantalla, paso: Paso = 'sumar', esperar = false) => {
    if (!territorio) return;
    irARuta(rutaDe(destino, territorio), paso, esperar);
  };

  // Lo que las pantallas de entrada toman del paquete: Goma, personajes y sus frases.
  const paquete = useMemo<Paquete | null>(() => {
    if (!cartilla) return null;
    const frase = (clave: string) => cartilla.ayudas?.[clave]?.es ?? '';
    return {
      base: BASE,
      titulo: cartilla.titulo,
      heroes: cartilla.heroes,
      presentador: cartilla.imagenes?.portada ?? 'personajes/goma-saludar.webp',
      presentadorFiesta: cartilla.imagenes?.fiesta ?? IMAGEN_FIESTA,
      frase,
      hablar: (clave) => {
        const texto = frase(clave);
        if (texto) decir(texto, cartilla.idiomaHistoria);
      },
    };
  }, [cartilla]);

  if (sinCortos && ['elegir', 'cine', 'mapa', 'mision', 'canciones'].includes(pantalla.tipo)) {
    return (
      <div className="inicio sin-cortos">
        <p>Los juegos de este grado están en el mundo 3D de Goma.</p>
        {URL_JUEGO_3D && juegosAbiertos() && (
          <a className="boton-jugar sin-cortos__jugar" href={URL_JUEGO_3D}>
            Jugar
          </a>
        )}
        <button type="button" className="sin-cortos__casa" onClick={() => navegar(RUTAS.familia, true)}>
          Volver a mi casa
        </button>
      </div>
    );
  }
  if (fallo) {
    return (
      <div className="inicio">
        <p>No se pudo abrir la cartilla, así que revisa la conexión y vuelve a intentar.</p>
        <button type="button" className="boton-jugar" onClick={() => location.reload()} aria-label="Reintentar">
          ↻
        </button>
      </div>
    );
  }
  if (!cartilla || !territorio || !paquete) return <div className="inicio" aria-busy="true" />;

  const heroe = cartilla.heroes.find((h) => h.id === progreso.heroe);
  const abiertas = paginasAbiertas(cartilla, progreso);
  const pagina = paginaElegida?.cartilla === cartillaId ? Math.min(paginaElegida.k, abiertas - 1) : abiertas - 1;
  const irAPagina = (k: number) => {
    olvidarMundo();
    setPaginaElegida({ cartilla: cartillaId, k });
  };
  const hechas = territorio.misiones.filter((m) => progreso.misiones[m.id]).length;
  const modo = territorio.idiomaPorAvance[Math.min(hechas, territorio.idiomaPorAvance.length - 1)];
  // La cinemática de inicio se ve sola la primera vez que se va al mapa.
  const intro = cartilla.cinematicas?.inicio;
  const alMapa = (): Pantalla => (intro && !progreso.vistas.includes(intro.vista) ? { tipo: 'cine' } : { tipo: 'mapa' });
  /** A dónde va un perfil al entrar: elegir personaje, la historia (una vez) o el mapa. */
  const destinoDe = (perfil: string): Pantalla => {
    const p = progresoDe(perfil);
    if (!cartilla.heroes.some((h) => h.id === p.heroe)) return { tipo: 'elegir' };
    return intro && !p.vistas.includes(intro.vista) ? { tipo: 'cine' } : { tipo: 'mapa' };
  };
  const cambiarA = (perfil: string) => {
    if (perfil !== activo) {
      usarPerfil(perfil);
      olvidarMundo();
      setPaginaElegida(null);
    }
  };
  /** Sin tarjeta: llega a la casa del niño (/familia) y desde ahí entra a Jugar. */
  const jugarInvitado = () => {
    cambiarA(INVITADO);
    irA({ tipo: 'familia' });
  };
  const escogido = (id: string, p: number) => {
    elegirCartillaInvitado(id);
    // En el mapa de inglés cada periodo es una página: se abren hasta la elegida.
    for (let k = 2; k <= p; k++) marcarVista(`pagina-${k}`);
    setPaginaElegida({ cartilla: id, k: p - 1 });
    setPeriodoVisto({ cartilla: id, p });
    olvidarMundo();
    if (id !== cartillaId) setAMateria(true);
    else irA(destinoDe(INVITADO), 'reemplazar');
  };
  /** Un niño con tarjeta entra: su personaje es el que le puso el docente y llega a su casa (/familia). */
  const entrarComo = (nino: Cara) => {
    cambiarA(nino.id);
    // Su grupo usa otra cartilla: se sigue cuando llegue (efecto de abajo).
    if (cartillaDe(nino.id) !== cartillaId) setPendiente(nino);
    else seguirEntrada(nino);
  };
  function seguirEntrada(nino: Cara) {
    if (!cartilla) return;
    if (!progresoDe(nino.id).heroe && cartilla.heroes.some((h) => h.id === nino.avatar)) elegirHeroe(nino.avatar);
    const destino: Pantalla = abrirZonaFamilia
      ? { tipo: 'familia' }
      : preguntarSiEsSuyo(nino.id)
        ? { tipo: 'unir' }
        : { tipo: 'familia' };
    irA(destino, pantalla.tipo === 'inicio' ? 'sumar' : 'reemplazar', true);
  }
  /** El acudiente entra desde el inicio directo a la zona "Para la familia" del niño elegido. */
  const abrirComoAcudiente = (nino: Cara) => {
    setAbrirZonaFamilia(true);
    cambiarA(nino.id);
    if (cartillaDe(nino.id) !== cartillaId) {
      setPendiente(nino);
    } else {
      if (!progresoDe(nino.id).heroe && cartilla.heroes.some((h) => h.id === nino.avatar)) elegirHeroe(nino.avatar);
      irA({ tipo: 'familia' });
    }
  };
  /** Con varias materias en su grupo, el niño pasa primero por la puerta al tocar Jugar. */
  const alEntrar = (perfil: string): Pantalla => (materiasDe(perfil).length > 1 ? { tipo: 'materias' } : destinoDe(perfil));
  /** Abre el juego local actual (mapa, puerta de materias o selector de grado) desde el puente de juegos. */
  const irAlJuegoLocal = () =>
    irA(activo === INVITADO && !hayVistaPrevia && !invitadoUsado() ? { tipo: 'escoger' } : alEntrar(activo));
  /** Abre una misión local desde la casa del niño (por tarea o para seguir donde quedó). */
  const irAMisionDesdeCasa = (misionId: string, tareaId?: string) => {
    if (!cartilla.territorios.some((t) => t.misiones.some((m) => m.id === misionId))) {
      irAlJuegoLocal();
      return;
    }
    if (sinHeroe && cartilla.heroes[0]) elegirHeroe(cartilla.heroes[0].id);
    // Se juega con el motor del repaso, que al terminar guarda el avance y vuelve a la casa.
    location.assign(`/jugar/${cartillaId}/${encodeURIComponent(misionId)}?nino=${tareaId ? `&tarea=${encodeURIComponent(tareaId)}` : ''}`);
  };
  const materias = activo === INVITADO ? [] : materiasDe(activo);
  const pendientes = activo === INVITADO ? [] : tareasDe(activo);
  const tareaAqui = pendientes.map((t) => (t.cartilla === cartillaId ? territorio.misiones.findIndex((m) => m.id === t.mision) : -1)).find((i) => i >= 0);
  const hayCanciones = (cartilla.canciones?.length ?? 0) > 0;
  const tareaEnOtra = pendientes.some((t) => t.cartilla !== cartillaId && materias.includes(t.cartilla));

  return (
    <>
      {pantalla.tipo === 'inicio' &&
        (esperandoAutoEntrada ? (
          <div className="inicio" aria-busy="true" />
        ) : (
          <Quien
            paquete={paquete}
            perfiles={perfiles}
            heroeInvitado={progresoDe(INVITADO).heroe}
            pelotaInvitado={progresoDe(INVITADO).pelota}
            colorPelotaInvitado={progresoDe(INVITADO).colorPelota}
            onPerfil={(p) => {
              // El celular recuerda a los niños que ya entraron: entran directo sin pedir el PIN otra vez.
              setAbrirZonaFamilia(false);
              entrarComo(p);
            }}
            onInvitado={() => {
              setAbrirZonaFamilia(false);
              jugarInvitado();
            }}
            onTarjeta={() => {
              setAbrirZonaFamilia(false);
              setCodigoQR(undefined);
              prepararNube();
              irA({ tipo: 'tarjeta' });
            }}
            onAcudiente={abrirComoAcudiente}
            onFamilia={() => {
              // La bandera queda puesta: al terminar de entrar con la tarjeta se abre "Para la familia".
              setAbrirZonaFamilia(true);
              setCodigoQR(undefined);
              prepararNube();
              irA({ tipo: 'tarjeta' });
            }}
          />
        ))}

      {pantalla.tipo === 'tarjeta' && (
        <TarjetaCodigo
          key={codigoQR ?? ''}
          paquete={paquete}
          inicial={codigoQR}
          onCaras={(codigo, caras) => {
            setGrupo({ codigo, caras });
            // La respuesta puede llegar con la cortina aún abriendo (QR): se espera a que termine.
            irA({ tipo: 'caras' }, 'sumar', true);
          }}
          onInvitado={jugarInvitado}
          onVolver={() => irA({ tipo: 'inicio' }, 'volver')}
          onCodigoNino={() => irA({ tipo: 'codigoNino' })}
        />
      )}

      {pantalla.tipo === 'codigoNino' && (
        <CodigoNino
          onCodigo={(c) => {
            setElegido(null);
            setCodigoNino(c);
            irA({ tipo: 'clave' });
          }}
          onVolver={() => irA({ tipo: 'tarjeta' }, 'volver')}
        />
      )}

      {pantalla.tipo === 'caras' && grupo && (
        <TarjetaQuien
          paquete={paquete}
          caras={grupo.caras}
          onCara={(c) => {
            setCodigoNino(null);
            setElegido({ ...c, codigo: grupo.codigo });
            irA({ tipo: 'clave' });
          }}
          onVolver={() => irA({ tipo: 'tarjeta' }, 'volver')}
        />
      )}

      {pantalla.tipo === 'clave' && (elegido || codigoNino) && (
        <Clave
          key={elegido?.id ?? codigoNino}
          paquete={paquete}
          nino={elegido ?? undefined}
          codigoNino={elegido ? undefined : (codigoNino ?? undefined)}
          onEntrar={(cara) => {
            const quien = cara ?? elegido;
            if (quien) entrarComo(quien);
          }}
          onInvitado={jugarInvitado}
          onQuien={() => irA({ tipo: 'inicio' }, 'reemplazar')}
          onVolver={() => history.back()}
        />
      )}

      {pantalla.tipo === 'unir' && activo !== INVITADO && (
        <Unir
          paquete={paquete}
          heroe={progresoDe(INVITADO).heroe}
          misiones={territorio.misiones.filter((m) => progresoDe(INVITADO).misiones[m.id])}
          onSi={() => {
            setUniendo(true);
            sumarInvitado(activo, new Set(territorio.misiones.map((m) => m.id)));
          }}
          onNo={() => {
            noEsMio(activo);
            irA({ tipo: 'familia' }, 'reemplazar');
          }}
          onListo={() => {
            irA({ tipo: 'familia' }, 'reemplazar');
            window.setTimeout(() => setUniendo(false), MS_CORTINA * 2);
          }}
        />
      )}

      {pantalla.tipo === 'materias' && materias.length > 1 && (
        <Suspense fallback={null}>
          <Puerta
          key={activo}
          paquete={paquete}
          materias={materias}
          actual={cartillaId}
          tareas={Object.fromEntries(materias.map((c) => [c, pendientes.filter((t) => t.cartilla === c).length]))}
          voz={cartilla.idiomaHistoria}
          onElegir={(c) => {
            elegirMateria(activo, c);
            if (cartillaDe(activo) !== cartillaId) setAMateria(true);
            else irA(destinoDe(activo), 'reemplazar');
          }}
          />
        </Suspense>
      )}

      {pantalla.tipo === 'escoger' && (
        <Suspense fallback={null}>
          <Escoger paquete={paquete} voz={cartilla.idiomaHistoria} progreso={progresoDe(INVITADO)} actual={invitadoUsado() ? cartillaId : undefined} onListo={escogido} />
        </Suspense>
      )}

      {pantalla.tipo === 'familia' && (
        <Suspense fallback={null}>
          <Familia
            cartilla={cartilla}
            territorio={territorio}
            base={BASE}
            abrirAdultoInicial={abrirZonaFamilia}
            onConsumirAdultoInicial={() => setAbrirZonaFamilia(false)}
            onVolver={() => {
              setAbrirZonaFamilia(false);
              irA({ tipo: 'inicio' }, 'volver');
            }}
            onJugar={irAlJuegoLocal}
            onAbrirMision={irAMisionDesdeCasa}
            onBorrar={() => {
              reiniciarProgreso();
              olvidarMundo();
              irA({ tipo: 'inicio' }, 'volver');
            }}
          />
        </Suspense>
      )}

      {pantalla.tipo === 'elegir' && (
        <ElegirHeroe
          heroes={cartilla.heroes}
          base={BASE}
          vozEspanol={cartilla.idiomaHistoria}
          elegido={progreso.heroe}
          pelotaElegida={progreso.pelota}
          onElegir={(id) => {
            elegirHeroe(id);
            irA(alMapa(), 'reemplazar');
          }}
        />
      )}

      {pantalla.tipo === 'cine' && intro && (
        <Suspense fallback={null}>
          <Cinematica cine={intro} base={BASE} vozEspanol={cartilla.idiomaHistoria} onTerminar={() => irA({ tipo: 'mapa' }, 'reemplazar', true)} />
        </Suspense>
      )}

      {pantalla.tipo === 'mapa' && heroe && (
        <button type="button" className="cambiar-jugador" aria-label="Volver a mi casa" onClick={() => (sonar('toque'), callar(), irA({ tipo: 'familia' }, 'volver'))}>
          <Disco paquete={paquete} avatar={activo === INVITADO ? progreso.heroe : (perfilDe(activo)?.avatar ?? progreso.heroe)} pelota={progreso.pelota} />
        </button>
      )}
      {pantalla.tipo === 'mapa' && heroe && (materias.length > 1 || tareaAqui !== undefined || hayCanciones) && (
        <Suspense fallback={null}>
          <BotonesMapa
            materias={materias.length > 1}
            tareaEnOtra={tareaEnOtra}
            tareaIcono={tareaAqui !== undefined ? rutaDibujo(BASE, territorio.misiones[tareaAqui].icono) : undefined}
            canciones={hayCanciones}
            alMaterias={() => (sonar('toque'), callar(), irA({ tipo: 'materias' }))}
            alTarea={() => tareaAqui !== undefined && (sonar('toque'), callar(), setTareaEnJuego(null), irA({ tipo: 'mision', indice: tareaAqui }))}
            alCanciones={() => (sonar('toque'), callar(), irA({ tipo: 'canciones' }))}
          />
        </Suspense>
      )}
      {pantalla.tipo === 'canciones' && hayCanciones && (
        <Suspense fallback={null}>
          <Canciones canciones={cartilla.canciones ?? []} base={BASE} onVolver={() => irA({ tipo: 'mapa' }, 'volver')} />
        </Suspense>
      )}
      {pantalla.tipo === 'mapa' && heroe && cartilla.vista && (
        <Suspense fallback={null}>
          {(() => {
            const Vista = cartilla.vista.tipo === 'camino' ? Camino : Biblioteca;
            return (
              <Vista
                territorio={territorio}
                periodos={cartilla.territorios}
                heroe={heroe}
                etapas={cartilla.vista.etapas}
                estelas={cartilla.estelas}
                accesorios={cartilla.accesorios ?? []}
                base={BASE}
                voz={cartilla.idiomaVoz}
                onEntrar={(indice) => (setPeriodoVisto(null), setTareaEnJuego(null), irA({ tipo: 'mision', indice }))}
                periodoVisto={periodoVisto?.cartilla === cartillaId ? periodoVisto.p : undefined}
              />
            );
          })()}
        </Suspense>
      )}
      {pantalla.tipo === 'mapa' && heroe && !cartilla.vista && (
        <Suspense fallback={null}>
          <Mundo
            key={pagina}
            territorio={cartilla.territorios[pagina]}
            heroe={heroe}
            estelas={cartilla.estelas}
            accesorios={cartilla.accesorios ?? []}
            cinematicas={cartilla.cinematicas ?? {}}
            ayudas={cartilla.ayudas ?? {}}
            base={BASE}
            vozIngles={cartilla.idiomaVoz}
            vozEspanol={cartilla.idiomaHistoria}
            onEntrar={(indice) => (setTareaEnJuego(null), irA({ tipo: 'mision', indice: antesDePagina(cartilla, pagina) + indice }))}
            onPasarPagina={
              pagina + 1 < cartilla.territorios.length
                ? () => {
                    marcarVista(`pagina-${pagina + 2}`);
                    irAPagina(pagina + 1);
                  }
                : undefined
            }
          />
          {abiertas > 1 && <PestanasPagina total={abiertas} actual={pagina} onElegir={(k) => (sonar('toque'), callar(), irAPagina(k))} />}
        </Suspense>
      )}

      {mision && Juego && (
        <Suspense fallback={<div className="mision" />}>
          <Juego
            key={mision.id}
            mision={mision}
            base={BASE}
            idiomaVoz={cartilla.idiomaVoz}
            imagenGuia={territorio.personajes[territorio.guia].imagen}
            imagenFiesta={cartilla.imagenes?.fiesta ?? IMAGEN_FIESTA}
            ayudas={cartilla.ayudas ?? {}}
            modo={modo}
            vozHistoria={cartilla.idiomaHistoria}
            imagenHeroe={heroe?.imagen}
            onTerminar={() => {
              limpiarMisionEnCurso(activo, mision.id);
              if (activo !== INVITADO) marcarTarea(activo, cartillaId, mision.id);
              const tareaId = tareaEnJuego;
              setTareaEnJuego(null);
              if (tareaId) {
                irARuta(rutaRegresoTareaHecha(tareaId), 'reemplazar');
              } else {
                irA({ tipo: 'familia' }, 'volver');
              }
            }}
            onSalir={() => {
              setTareaEnJuego(null);
              irA({ tipo: 'familia' }, 'volver');
            }}
          />
        </Suspense>
      )}

      {cortina && <div className={`cortina cortina--${cortina}`} aria-hidden="true" />}
    </>
  );
}
