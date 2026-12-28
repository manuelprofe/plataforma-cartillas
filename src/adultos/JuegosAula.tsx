// Juegos en el aula (/docente/juegos/aula): un solo lugar para elegir grado, materia, periodo y uno o varios temas
// y lanzar cualquiera de los 7 juegos proyectables para todo el salón.
import { useEffect, useMemo, useState } from 'react';
import './ciclo.css';
import { CARTILLA_PREDETERMINADA, esIdCartilla } from '../cartillas';
import { cargarIndice, type EntradaTema, type Indice } from '../materiales/datos';
import { navegar } from '../navegacion';
import { cargarPensum, porPeriodo, type Pensum } from '../pensum/datos';
import { marcarProyectando } from '../proyectando';
import { cargarContexto, tieneMaterial, type Contexto } from '../proyectar/juegos/datos';
import { contarPreguntasNaves } from '../proyectar/juegos/preguntasNaves';
import { Boton, Enlace, HojaLateral, Vacio } from './base';
import { useCarga, useTitulo } from './comun';
import { alCerrarSesion } from './cuenta';
import { Titulo } from './Cuadros';
import { cargarGrupos, cartillaDeGrupo, hoyCo, type GrupoDoc } from './docente';
import { useGrupoElegido, usarCartilla } from './grupoElegido';
import { Icono, type NombreIcono } from './Icono';
import { proximaDelGrupo } from './proximaClaseGrupo';

export const RUTA_JUEGOS_AULA = '/docente/juegos/aula';

const LLAVE_AULA = 'pc_docente_juegos_aula_v1';

const GRADOS = [
  { valor: '0', etiqueta: 'Transición' },
  { valor: '1', etiqueta: '1.°' },
  { valor: '2', etiqueta: '2.°' },
  { valor: '3', etiqueta: '3.°' },
  { valor: '4', etiqueta: '4.°' },
  { valor: '5', etiqueta: '5.°' },
] as const;

const MATERIAS = [
  { clave: 'matematicas', nombre: 'Matemáticas' },
  { clave: 'espanol', nombre: 'Español' },
  { clave: 'ingles', nombre: 'Inglés' },
  { clave: 'artistica', nombre: 'Artística' },
] as const;

type GradoClave = (typeof GRADOS)[number]['valor'];
type MateriaClave = (typeof MATERIAS)[number]['clave'];

interface EleccionAula {
  cartilla: string;
  periodo: number;
  temas: string[];
}

type IdJuegoAula = 'ruleta' | 'bingo' | 'memoria' | 'naves' | 'intruso' | 'semaforo' | 'secuencia';

interface FichaJuego {
  id: IdJuegoAula;
  nombre: string;
  linea: string;
  imagen: string;
  icono: NombreIcono;
  pasos: readonly [string, string, string];
  necesita: string;
}

const BASE_PORTADAS = `${import.meta.env.BASE_URL}marca/juegos/portadas/`;

const JUEGOS_AULA: readonly FichaJuego[] = [
  {
    id: 'ruleta',
    nombre: 'Ruleta de retos',
    linea: 'Gire la ruleta para cumplir retos.',
    imagen: `${BASE_PORTADAS}ruleta.webp`,
    icono: 'azar',
    pasos: [
      'Toque «Girar» para sacar una palabra y un reto.',
      'El salón hace el reto entre todos.',
      'Gire otra vez hasta completar seis retos.',
    ],
    necesita: 'Solo pantalla o proyector.',
  },
  {
    id: 'bingo',
    nombre: 'Bingo del salón',
    linea: 'Saque bolas para que marquen cartones.',
    imagen: `${BASE_PORTADAS}bingo.webp`,
    icono: 'lista',
    pasos: [
      'Imprima y reparta los cartones del juego.',
      'Saque una bola y léala en voz alta.',
      'Los niños marcan hasta llenar su cartón.',
    ],
    necesita: 'Pantalla y cartones impresos desde el juego.',
  },
  {
    id: 'memoria',
    nombre: 'Memoria gigante',
    linea: 'Encuentren parejas con cartas numeradas.',
    imagen: `${BASE_PORTADAS}memoria.webp`,
    icono: 'cartillas',
    pasos: [
      'El salón dice dos números en voz alta.',
      'Toque esas dos cartas para voltearlas.',
      'Si hacen pareja, siguen abiertas; si no, tápelas.',
    ],
    necesita: 'Solo pantalla o proyector.',
  },
  {
    id: 'naves',
    nombre: 'Naves por equipos',
    linea: 'Respondan juntos hasta llegar a Marte.',
    imagen: `${BASE_PORTADAS}naves.webp`,
    icono: 'juegos',
    pasos: [
      'Elija de dos a cuatro equipos para empezar.',
      'Cada equipo escoge su respuesta: sol, hoja o gota.',
      'Toque revisar y luego despegar para avanzar.',
    ],
    necesita: 'Solo pantalla o proyector.',
  },
  {
    id: 'intruso',
    nombre: 'El intruso',
    linea: 'Descubran qué cuadro sobra en el grupo.',
    imagen: `${BASE_PORTADAS}intruso.webp`,
    icono: 'buscar',
    pasos: [
      'Muestre el tema y los cuatro cuadros.',
      'Los niños señalan con los dedos cuál sobra.',
      'Toque el cuadro elegido para comprobar juntos.',
    ],
    necesita: 'Solo pantalla o proyector.',
  },
  {
    id: 'semaforo',
    nombre: 'Semáforo express',
    linea: 'Voten verdadero o falso en grupo.',
    imagen: `${BASE_PORTADAS}semaforo.webp`,
    icono: 'marca',
    pasos: [
      'Lea la pregunta y la respuesta propuesta.',
      'El salón vota si es verdadera o falsa.',
      'Toque el botón votado para revisar juntos.',
    ],
    necesita: 'Solo pantalla o proyector.',
  },
  {
    id: 'secuencia',
    nombre: '¿Qué falta en la secuencia?',
    linea: 'Encuentren la pieza faltante.',
    imagen: `${BASE_PORTADAS}secuencia.webp`,
    icono: 'siguiente',
    pasos: [
      'El salón mira las piezas y el espacio vacío.',
      'El salón escoge entre las tres opciones.',
      'Toque la opción elegida para completar la secuencia.',
    ],
    necesita: 'Solo pantalla o proyector.',
  },
];

function leerEleccionAula(): EleccionAula | null {
  try {
    const crudo = JSON.parse(localStorage.getItem(LLAVE_AULA) ?? 'null') as (Partial<EleccionAula> & { dia?: string }) | null;
    // Lo elegido vale solo por hoy: mañana manda otra vez el tema de la clase.
    if (!crudo || crudo.dia !== hoyCo() || !esIdCartilla(crudo.cartilla)) return null;
    const temas = Array.isArray(crudo.temas) ? crudo.temas.filter((x): x is string => typeof x === 'string' && x.length > 0) : [];
    const periodo = typeof crudo.periodo === 'number' && Number.isFinite(crudo.periodo) ? crudo.periodo : 1;
    return { cartilla: crudo.cartilla, periodo, temas };
  } catch {
    return null;
  }
}

function guardarEleccionAula(e: EleccionAula) {
  try {
    localStorage.setItem(LLAVE_AULA, JSON.stringify({ ...e, dia: hoyCo() }));
  } catch {
    // Sin almacenamiento solo vale durante esta visita.
  }
}

/** Sincroniza la cartilla y el tema activos (p. ej. al llegar desde Preparar > Juegos). */
export function fijarEleccionAula(cartilla: string, temaId?: string) {
  if (!esIdCartilla(cartilla)) return;
  guardarEleccionAula({ cartilla, periodo: 1, temas: temaId ? [temaId] : [] });
}

alCerrarSesion(() => {
  try {
    localStorage.removeItem(LLAVE_AULA);
  } catch {
    // Nada que borrar.
  }
});

function partirCartilla(id: string): { materia: MateriaClave; grado: GradoClave } {
  const [m, g] = id.split('-');
  return {
    materia: MATERIAS.some((x) => x.clave === m) ? (m as MateriaClave) : 'ingles',
    grado: GRADOS.some((x) => x.valor === g) ? (g as GradoClave) : '3',
  };
}

function etiquetaGrado(g: GradoClave): string {
  return GRADOS.find((x) => x.valor === g)?.etiqueta ?? `${g}.°`;
}

function etiquetaMateria(m: MateriaClave): string {
  return MATERIAS.find((x) => x.clave === m)?.nombre ?? m;
}

interface GrupoPeriodo {
  numero: number;
  temas: EntradaTema[];
}

function agruparPorPeriodo(indice: Indice | null, pensum: Pensum | null): GrupoPeriodo[] {
  if (!indice) return [];
  const conArchivo = indice.temas.filter((t) => t.archivo);
  const baseTemas = conArchivo.length > 0 ? conArchivo : indice.temas;
  if (baseTemas.length === 0) return [];
  if (!pensum) return [{ numero: 1, temas: baseTemas }];

  const mapaUnidadPeriodo = new Map<string, number>();
  for (const p of porPeriodo(pensum)) {
    for (const u of p.unidades) mapaUnidadPeriodo.set(u.id, p.numero);
  }
  const grupos = new Map<number, EntradaTema[]>();
  for (const t of baseTemas) {
    const num = (t.unidad ? mapaUnidadPeriodo.get(t.unidad) : undefined) ?? 1;
    const lista = grupos.get(num) ?? [];
    lista.push(t);
    grupos.set(num, lista);
  }
  return [...grupos.entries()]
    .sort(([a], [b]) => a - b)
    .map(([numero, temas]) => ({ numero, temas }));
}

function useDatosCartilla(cartilla: string | null, intento = 0) {
  const [estado, setEstado] = useState<{
    cartilla: string;
    intento: number;
    indice: Indice | null;
    pensum: Pensum | null;
    error: boolean;
  }>({ cartilla: '', intento: -1, indice: null, pensum: null, error: false });

  useEffect(() => {
    if (!cartilla) return;
    let vivo = true;
    Promise.all([cargarIndice(cartilla), cargarPensum(cartilla).catch(() => null)]).then(
      ([indice, pensum]) => {
        if (vivo) setEstado({ cartilla, intento, indice, pensum, error: false });
      },
      () => {
        if (vivo) setEstado({ cartilla, intento, indice: null, pensum: null, error: true });
      },
    );
    return () => {
      vivo = false;
    };
  }, [cartilla, intento]);

  if (!cartilla || estado.cartilla !== cartilla || estado.intento !== intento) {
    return { cargando: Boolean(cartilla), indice: null, pensum: null, error: false };
  }
  return { cargando: false, indice: estado.indice, pensum: estado.pensum, error: estado.error };
}

/** Dos pestañas grandes en Preparar > Juegos: «Para el aula» y «Para cada niño». */
export function PestanasJuegos({ activa }: { activa: 'aula' | 'nino' }) {
  return (
    <nav className="juegos-tabs" aria-label="Tipo de juegos">
      <Enlace ruta={RUTA_JUEGOS_AULA} className="juegos-tabs__item" actual={activa === 'aula'}>
        <Icono nombre="proyectar" tam={24} />
        <span>Para el aula</span>
      </Enlace>
      <Enlace ruta="/docente/juegos" className="juegos-tabs__item" actual={activa === 'nino'}>
        <Icono nombre="juegos" tam={24} />
        <span>Para cada niño</span>
      </Enlace>
    </nav>
  );
}

function ArteJuegoAula({ imagen, icono }: { imagen: string; icono: NombreIcono }) {
  const [fallo, setFallo] = useState(false);
  return (
    <span className="aula-tarjeta__arte" aria-hidden="true">
      {!fallo ? (
        <img src={imagen} alt="" width="88" height="88" loading="lazy" decoding="async" onError={() => setFallo(true)} />
      ) : (
        <Icono nombre={icono} tam={48} />
      )}
    </span>
  );
}

export function JuegosAula() {
  useTitulo('Juegos en el aula');

  const [guardada, setGuardada] = useState<EleccionAula | null>(leerEleccionAula);
  const [abiertoCambiar, setAbiertoCambiar] = useState(false);
  const [comoJuego, setComoJuego] = useState<FichaJuego | null>(null);
  const [intento, setIntento] = useState(0);

  const grupos = useCarga(() => cargarGrupos().catch(() => [] as GrupoDoc[]), 'aula-grupos');
  const grupo = useGrupoElegido(grupos.datos ?? []);
  useEffect(() => {
    setGuardada(leerEleccionAula());
  }, [grupo?.id]);
  const clase = useCarga(
    () => (grupo ? proximaDelGrupo(grupo).catch(() => null) : Promise.resolve(null)),
    `aula-clase-${grupo?.id ?? 'ninguno'}`,
  );

  // Espera al grupo elegido y su tema de hoy solo si aún no hay elección guardada en este aparato.
  const listoOrigen = Boolean(guardada) || (!grupos.cargando && (!grupo || !clase.cargando));

  const cartillaActiva = useMemo(() => {
    if (!listoOrigen) return null;
    if (guardada) return guardada.cartilla;
    return clase.datos?.cartilla ?? (grupo ? cartillaDeGrupo(grupo) : CARTILLA_PREDETERMINADA);
  }, [listoOrigen, guardada, clase.datos?.cartilla, grupo]);

  const datosCartilla = useDatosCartilla(cartillaActiva, intento);
  const periodos = useMemo(
    () => agruparPorPeriodo(datosCartilla.indice, datosCartilla.pensum),
    [datosCartilla.indice, datosCartilla.pensum],
  );

  const seleccionActiva = useMemo(() => {
    if (!cartillaActiva || periodos.length === 0) return null;
    const todos = periodos.flatMap((p) => p.temas);
    const porId = new Map(todos.map((t) => [t.id, t]));

    let ids: string[] = [];
    if (guardada && guardada.cartilla === cartillaActiva) {
      ids = guardada.temas.filter((id) => porId.has(id));
    } else if (clase.datos?.id && porId.has(clase.datos.id)) {
      ids = [clase.datos.id];
    }

    let periodoObj = periodos[0];
    if (ids.length > 0) {
      const encontrado = periodos.find((p) => p.temas.some((t) => t.id === ids[0]));
      if (encontrado) {
        periodoObj = encontrado;
        // Mantiene solo temas del mismo periodo.
        ids = ids.filter((id) => periodoObj.temas.some((t) => t.id === id));
      }
    } else if (guardada && guardada.cartilla === cartillaActiva) {
      periodoObj = periodos.find((p) => p.numero === guardada.periodo) ?? periodos[0];
    }

    const temas = ids.length > 0 ? ids.map((id) => porId.get(id)!).filter(Boolean) : [periodoObj.temas[0]];
    const todoPeriodo = periodoObj.temas.length > 1 && temas.length === periodoObj.temas.length;
    return {
      cartilla: cartillaActiva,
      periodo: periodoObj.numero,
      temasPeriodo: periodoObj.temas,
      temas,
      todoPeriodo,
      temaParam: temas.map((t) => t.id).join('+'),
    };
  }, [cartillaActiva, periodos, guardada, clase.datos?.id]);

  // Carga el contexto real de los temas elegidos para saber qué juegos tienen material suficiente.
  const [ctxEstado, setCtxEstado] = useState<{ clave: string; intento: number; ctx: Contexto | null; error: boolean }>({
    clave: '',
    intento: -1,
    ctx: null,
    error: false,
  });
  const claveCtx = seleccionActiva ? `${seleccionActiva.cartilla}/${seleccionActiva.temaParam}` : '';

  useEffect(() => {
    if (!seleccionActiva || !claveCtx) return;
    let vivo = true;
    cargarContexto(seleccionActiva.cartilla, seleccionActiva.temaParam).then(
      (ctx) => {
        if (vivo) setCtxEstado({ clave: claveCtx, intento, ctx, error: false });
      },
      () => {
        if (vivo) setCtxEstado({ clave: claveCtx, intento, ctx: null, error: true });
      },
    );
    return () => {
      vivo = false;
    };
  }, [seleccionActiva, claveCtx, intento]);

  const ctxActual = ctxEstado.clave === claveCtx && ctxEstado.intento === intento ? ctxEstado.ctx : null;
  const ctxError = ctxEstado.clave === claveCtx && ctxEstado.intento === intento && ctxEstado.error;
  const cargandoCtx = Boolean(claveCtx) && (ctxEstado.clave !== claveCtx || ctxEstado.intento !== intento);

  // Cierra cualquier hoja con Escape.
  useEffect(() => {
    if (!abiertoCambiar && !comoJuego) return;
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbiertoCambiar(false);
        setComoJuego(null);
      }
    };
    window.addEventListener('keydown', alTecla);
    return () => window.removeEventListener('keydown', alTecla);
  }, [abiertoCambiar, comoJuego]);

  const abrirJuego = (cartilla: string, ruta: string) => {
    usarCartilla(cartilla);
    marcarProyectando();
    navegar(ruta);
  };

  const resumenTexto = useMemo(() => {
    const id = seleccionActiva?.cartilla ?? cartillaActiva;
    if (!id) return 'Cargando…';
    const { grado, materia } = partirCartilla(id);
    const partes = [etiquetaGrado(grado), etiquetaMateria(materia)];
    if (seleccionActiva) {
      if (seleccionActiva.todoPeriodo) {
        partes.push(`Todo el periodo ${seleccionActiva.periodo}`);
      } else if (seleccionActiva.temas.length > 1) {
        partes.push(`${seleccionActiva.temas.length} temas (Periodo ${seleccionActiva.periodo})`);
      } else {
        partes.push(seleccionActiva.temas[0].nombre);
      }
    }
    return partes.join(' · ');
  }, [seleccionActiva, cartillaActiva]);

  return (
    <div className="aula-pagina">
      <Titulo titulo="Juegos en el aula" />
      <PestanasJuegos activa="aula" />

      <section className="aula-resumen" aria-label="Tema elegido para jugar">
        <p className="aula-resumen__linea">{resumenTexto}</p>
        <Boton
          variante="secundario"
          onClick={() => setAbiertoCambiar(true)}
          disabled={!cartillaActiva}
        >
          Cambiar
        </Boton>
      </section>

      {datosCartilla.error || ctxError ? (
        <Vacio
          titulo="No se pudieron cargar los juegos"
          texto="Revise la conexión e intente de nuevo."
        >
          <Boton variante="primario" onClick={() => setIntento((n) => n + 1)}>
            Reintentar
          </Boton>
        </Vacio>
      ) : !listoOrigen || datosCartilla.cargando || cargandoCtx ? (
        <p className="sec" role="status" aria-busy="true">
          Cargando juegos…
        </p>
      ) : !seleccionActiva || !ctxActual ? (
        <Vacio
          titulo="Este grado aún no tiene temas listos"
          texto="Toque «Cambiar» arriba para elegir otro grado o materia."
        />
      ) : (
        <ul className="aula-rejilla" aria-label="Juegos disponibles para el aula">
          {JUEGOS_AULA.map((juego) => {
            const idsElegidos = ctxActual.temas.map((t) => t.id);
            const idsPeriodo = ctxActual.temasPeriodo.map((t) => t.id);
            const cartilla = seleccionActiva.cartilla;
            const temaUrl = idsElegidos.map(encodeURIComponent).join('+');
            const periodoUrl = idsPeriodo.map(encodeURIComponent).join('+');

            let disponible = false;
            let alcanzaPeriodo = false;
            let rutaJugar = '';
            let rutaPeriodo = '';

            if (juego.id === 'naves') {
              disponible = contarPreguntasNaves(ctxActual.repasos, idsElegidos) > 0;
              alcanzaPeriodo =
                !disponible &&
                ctxActual.temasPeriodo.length > 1 &&
                contarPreguntasNaves(ctxActual.repasos, idsPeriodo) > 0;
              rutaJugar = `/proyectar/carrera-naves?cartilla=${encodeURIComponent(cartilla)}&temas=${temaUrl}&desde=aula`;
              rutaPeriodo = `/proyectar/carrera-naves?cartilla=${encodeURIComponent(cartilla)}&temas=${periodoUrl}&desde=aula`;
            } else {
              disponible = tieneMaterial(ctxActual, juego.id, 'tema');
              alcanzaPeriodo =
                !disponible &&
                ctxActual.periodo !== undefined &&
                ctxActual.temasPeriodo.length > 1 &&
                tieneMaterial(ctxActual, juego.id, 'periodo');
              rutaJugar = `/proyectar/${encodeURIComponent(cartilla)}/${temaUrl}/juego-${juego.id}?desde=aula`;
              rutaPeriodo = `/proyectar/${encodeURIComponent(cartilla)}/${temaUrl}/juego-${juego.id}.periodo?desde=aula`;
            }

            return (
              <li key={juego.id}>
                <article className={`aula-tarjeta${disponible ? '' : ' aula-tarjeta--apagada'}`}>
                  <div className="aula-tarjeta__cabeza">
                    <ArteJuegoAula imagen={juego.imagen} icono={juego.icono} />
                    <div className="aula-tarjeta__texto">
                      <h2 className="aula-tarjeta__titulo">{juego.nombre}</h2>
                      <p className="aula-tarjeta__linea">{juego.linea}</p>
                    </div>
                  </div>

                  {!disponible && (
                    <p className="aula-tarjeta__aviso">Este tema no trae material para este juego</p>
                  )}

                  <div className="aula-tarjeta__acciones">
                    {disponible ? (
                      <Boton
                        variante="primario"
                        icono="proyectar"
                        ancho
                        onClick={() => abrirJuego(cartilla, rutaJugar)}
                      >
                        Jugar
                      </Boton>
                    ) : alcanzaPeriodo ? (
                      <Boton
                        variante="primario"
                        icono="proyectar"
                        ancho
                        onClick={() => abrirJuego(cartilla, rutaPeriodo)}
                      >
                        Repasar todo el periodo
                      </Boton>
                    ) : null}
                    <Boton
                      variante="secundario"
                      icono="ayuda"
                      ancho
                      onClick={() => setComoJuego(juego)}
                    >
                      ¿Cómo se juega?
                    </Boton>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      {abiertoCambiar && cartillaActiva && (
        <HojaCambiar
          cartillaInicial={seleccionActiva?.cartilla ?? cartillaActiva}
          periodoInicial={seleccionActiva?.periodo ?? 1}
          temasIniciales={seleccionActiva?.temas.map((t) => t.id) ?? []}
          alCerrar={() => setAbiertoCambiar(false)}
          alAplicar={(nueva) => {
            setGuardada(nueva);
            guardarEleccionAula(nueva);
            usarCartilla(nueva.cartilla);
            setAbiertoCambiar(false);
          }}
        />
      )}

      {comoJuego && (
        <HojaLateral
          titulo={comoJuego.nombre}
          subtitulo="¿Cómo se juega?"
          alCerrar={() => setComoJuego(null)}
        >
          <div className="aula-como">
            <ol className="aula-como__pasos">
              {comoJuego.pasos.map((paso, idx) => (
                <li key={idx}>{paso}</li>
              ))}
            </ol>
            <p className="aula-como__necesita">
              <strong>Qué necesita:</strong> {comoJuego.necesita}
            </p>
            <Boton variante="primario" ancho onClick={() => setComoJuego(null)}>
              Entendido
            </Boton>
          </div>
        </HojaLateral>
      )}
    </div>
  );
}

function HojaCambiar({
  cartillaInicial,
  periodoInicial,
  temasIniciales,
  alCerrar,
  alAplicar,
}: {
  cartillaInicial: string;
  periodoInicial: number;
  temasIniciales: string[];
  alCerrar: () => void;
  alAplicar: (eleccion: EleccionAula) => void;
}) {
  const inicial = partirCartilla(cartillaInicial);
  const [grado, setGrado] = useState<GradoClave>(inicial.grado);
  const [materia, setMateria] = useState<MateriaClave>(inicial.materia);
  const [periodo, setPeriodo] = useState<number>(periodoInicial);
  const [temasMarcados, setTemasMarcados] = useState<string[]>(temasIniciales);

  const cartilla = `${materia}-${grado}`;
  const datos = useDatosCartilla(cartilla);
  const periodos = useMemo(() => agruparPorPeriodo(datos.indice, datos.pensum), [datos.indice, datos.pensum]);

  // Al cargar una cartilla distinta o al cambiar de periodo, ajusta la selección para que siempre sea válida.
  useEffect(() => {
    if (datos.cargando || periodos.length === 0) return;
    const pActual = periodos.find((p) => p.numero === periodo) ?? periodos[0];
    if (pActual.numero !== periodo) setPeriodo(pActual.numero);
    setTemasMarcados((prev) => {
      const validos = prev.filter((id) => pActual.temas.some((t) => t.id === id));
      return validos.length > 0 ? validos : [pActual.temas[0].id];
    });
  }, [datos.cargando, periodos, periodo]);

  const periodoActual = periodos.find((p) => p.numero === periodo) ?? periodos[0] ?? null;
  const temasDelPeriodo = periodoActual?.temas ?? [];
  const validos = temasMarcados.filter((id) => temasDelPeriodo.some((t) => t.id === id));
  const todosMarcados = temasDelPeriodo.length > 0 && validos.length === temasDelPeriodo.length;

  const cambiarCartilla = (nuevoGrado: GradoClave, nuevaMateria: MateriaClave) => {
    setGrado(nuevoGrado);
    setMateria(nuevaMateria);
    setPeriodo(1);
    setTemasMarcados([]);
  };

  const cambiarPeriodo = (num: number) => {
    setPeriodo(num);
    const p = periodos.find((x) => x.numero === num);
    setTemasMarcados(p && p.temas[0] ? [p.temas[0].id] : []);
  };

  const alternarTema = (id: string) => {
    setTemasMarcados((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const marcarTodoElPeriodo = () => {
    if (todosMarcados) {
      setTemasMarcados(temasDelPeriodo[0] ? [temasDelPeriodo[0].id] : []);
    } else {
      setTemasMarcados(temasDelPeriodo.map((t) => t.id));
    }
  };

  return (
    <HojaLateral titulo="Cambiar tema" subtitulo="Escoja uno o varios temas del mismo periodo" alCerrar={alCerrar}>
      <div className="aula-hoja">
        <div className="aula-hoja__grupo">
          <span className="aula-hoja__etiqueta">Grado</span>
          <div className="aula-hoja__chips aula-hoja__chips--grados" role="group" aria-label="Grado">
            {GRADOS.map((g) => (
              <button
                key={g.valor}
                type="button"
                className="aula-chip"
                aria-pressed={grado === g.valor}
                onClick={() => cambiarCartilla(g.valor, materia)}
              >
                {g.etiqueta}
              </button>
            ))}
          </div>
        </div>

        <div className="aula-hoja__grupo">
          <span className="aula-hoja__etiqueta">Materia</span>
          <div className="aula-hoja__chips aula-hoja__chips--materias" role="group" aria-label="Materia">
            {MATERIAS.map((m) => (
              <button
                key={m.clave}
                type="button"
                className="aula-chip"
                aria-pressed={materia === m.clave}
                onClick={() => cambiarCartilla(grado, m.clave)}
              >
                {m.nombre}
              </button>
            ))}
          </div>
        </div>

        {datos.cargando ? (
          <p className="sec" role="status" aria-busy="true">
            Cargando temas…
          </p>
        ) : datos.error || periodos.length === 0 ? (
          <p className="sec">Este grado y materia aún no tienen temas disponibles.</p>
        ) : (
          <>
            <div className="aula-hoja__grupo">
              <span className="aula-hoja__etiqueta">Periodo</span>
              <div className="aula-hoja__chips" role="group" aria-label="Periodo">
                {periodos.map((p) => (
                  <button
                    key={p.numero}
                    type="button"
                    className="aula-chip"
                    aria-pressed={periodoActual?.numero === p.numero}
                    onClick={() => cambiarPeriodo(p.numero)}
                  >
                    Periodo {p.numero}
                  </button>
                ))}
              </div>
            </div>

            <div className="aula-hoja__grupo">
              <span className="aula-hoja__etiqueta">Temas</span>
              <div className="aula-hoja__temas" role="group" aria-label="Temas del periodo">
                {temasDelPeriodo.length > 1 && (
                  <button
                    type="button"
                    className="aula-tema-check aula-tema-check--todo"
                    aria-pressed={todosMarcados}
                    onClick={marcarTodoElPeriodo}
                  >
                    <span className="aula-tema-check__caja" aria-hidden="true">
                      {todosMarcados && <Icono nombre="marca" tam={18} />}
                    </span>
                    <span>Todo el periodo ({temasDelPeriodo.length} temas)</span>
                  </button>
                )}
                {temasDelPeriodo.map((t) => {
                  const marcado = validos.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className="aula-tema-check"
                      aria-pressed={marcado}
                      onClick={() => alternarTema(t.id)}
                    >
                      <span className="aula-tema-check__caja" aria-hidden="true">
                        {marcado && <Icono nombre="marca" tam={18} />}
                      </span>
                      <span>{t.nombre}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        <div className="aula-hoja__pie">
          <Boton
            variante="primario"
            ancho
            disabled={datos.cargando || validos.length === 0}
            onClick={() =>
              alAplicar({
                cartilla,
                periodo: periodoActual?.numero ?? 1,
                temas: validos,
              })
            }
          >
            Listo
          </Boton>
        </div>
      </div>
    </HojaLateral>
  );
}
